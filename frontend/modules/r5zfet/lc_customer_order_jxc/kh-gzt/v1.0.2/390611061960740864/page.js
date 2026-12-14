const { resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, normalizeStyle, withDirectives, vShow, createVNode, withCtx, withModifiers, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  kpi: '/api/lc/data-service/khgzt_kpi',
  orders: '/api/lc/data-service/khgzt_orders',
  quota: '/api/lc/data-service/khgzt_quota',
  trend: '/api/lc/data-service/khgzt_trend',
  action: '/api/lc/data-service/khgzt_actions',
  confirm: '/api/lc/data-service/khgzt_confirms',
  log: '/api/lc/data-service/khgzt_logs',
  line: '/api/lc/data-service/khgzt_lines'
};

const PAGE_SIZE = 8;
const CONFIRM_SIZE = 6;
const ORDER_MODEL = 'lc_customer_order_jxc';

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function money(v) {
  return num(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function rateTone(pct) {
  const v = num(pct);
  if (v > 20) return 'bad';
  if (v > 10) return 'warn';
  return 'ok';
}
function rateText(pct) {
  if (pct === null || pct === undefined) return '未设额度';
  return num(pct).toFixed(1);
}

const _sfc_main = {
  name: 'KhGztWorkbench',
  data() {
    return {
      PAGE_SIZE,
      CONFIRM_SIZE,
      kpi: {},
      ordersAll: [],
      quotaRows: [],
      trendRows: [],
      actionRows: [],
      confirmRows: [],
      logRows: [],
      lineRows: [],
      tab: 'all',
      pageNo: 1,
      confirmPage: 1,
      quotaFilter: '',
      monthFilter: '',
      curOrderId: '',
      curConfirm: null,
      curAction: { id: '', label: '' },
      dlgOrder: false,
      dlgConfirm: false,
      dlgDraft: false,
      dlgQuota: false,
      dlgAction: false,
      loading: { kpi: false, orders: false, quota: false, trend: false, action: false, confirm: false, log: false, line: false },
      errors: { kpi: '', orders: '', quota: '', trend: '', action: '', confirm: '', log: '', line: '' },
      seq: 0,
      charts: { trend: null, ring: null }
    };
  },
  computed: {
    asOf() {
      return (this.kpi && this.kpi.as_of) || '';
    },
    kpiCards() {
      return [
        { key: 'draft', label: '待提交', value: num(this.kpi.draft_cnt), sub: '可续填', tone: 'warn', tab: 'draft' },
        { key: 'submitted', label: '待受理', value: num(this.kpi.submitted_cnt), sub: '已提交待受理', tone: 'primary', tab: 'submitted' },
        { key: 'processing', label: '处理中', value: num(this.kpi.processing_cnt), sub: '已受理+已发货', tone: 'info', tab: 'processing' },
        { key: 'signed', label: '已签收', value: num(this.kpi.signed_cnt), sub: '已签收', tone: 'ok', tab: 'signed' }
      ];
    },
    draftRows() {
      return this.ordersAll.filter((r) => r.status_label === '待提交');
    },
    quotaTop() {
      return this.quotaRows.slice(0, 8).map((q) => {
        const pct = q.usage_pct === null || q.usage_pct === undefined ? 0 : num(q.usage_pct);
        return Object.assign({}, q, {
          width: Math.max(2, Math.min(100, pct)),
          rateText: rateText(q.usage_pct),
          over: pct > 100
        });
      });
    },
    quotaSummary() {
      let quota = 0;
      let used = 0;
      this.quotaRows.forEach((q) => {
        quota += num(q.credit_quota);
        used += num(q.used_amount);
      });
      const rate = quota > 0 ? Math.round((used / quota) * 1000) / 10 : 0;
      return { quota, used, rate: rate.toFixed(1) };
    },
    quotaName() {
      const hit = this.quotaRows.find((q) => q.customer_id === this.quotaFilter);
      return hit ? hit.customer_name : '';
    },
    trendSeries() {
      if (this.quotaFilter) {
        const map = {};
        this.ordersAll.forEach((r) => {
          if (r.customer_id !== this.quotaFilter) return;
          if (!map[r.ym]) map[r.ym] = { ym: r.ym, order_cnt: 0, amount: 0 };
          map[r.ym].order_cnt += 1;
          map[r.ym].amount += num(r.order_amount);
        });
        return Object.keys(map).sort().map((k) => map[k]);
      }
      return this.trendRows;
    },
    channel() {
      let pc = 0;
      let mobile = 0;
      this.actionRows.forEach((a) => {
        pc += num(a.pc_cnt);
        mobile += num(a.mobile_cnt);
      });
      return { pc, mobile };
    },
    confirmStats() {
      let ok = 0;
      let bad = 0;
      this.confirmRows.forEach((c) => {
        if (c.confirm_result === '有异议') bad += 1;
        else ok += 1;
      });
      return { ok, bad };
    },
    confirmPaged() {
      const start = (this.confirmPage - 1) * CONFIRM_SIZE;
      return this.confirmRows.slice(start, start + CONFIRM_SIZE);
    },
    filteredOrders() {
      const statusMap = {
        draft: ['待提交'],
        submitted: ['待受理'],
        processing: ['已受理', '已发货'],
        signed: ['已签收'],
        cancelled: ['已取消']
      };
      let out = this.ordersAll;
      const allow = statusMap[this.tab];
      if (allow) out = out.filter((r) => allow.indexOf(r.status_label) >= 0);
      if (this.quotaFilter) out = out.filter((r) => r.customer_id === this.quotaFilter);
      if (this.monthFilter) out = out.filter((r) => r.ym === this.monthFilter);
      return out;
    },
    pagedOrders() {
      const start = (this.pageNo - 1) * PAGE_SIZE;
      return this.filteredOrders.slice(start, start + PAGE_SIZE);
    },
    filterText() {
      const parts = [];
      if (this.quotaFilter && this.quotaName) parts.push('客户：' + this.quotaName);
      if (this.monthFilter) parts.push('月份：' + this.monthFilter);
      if (this.tab !== 'all') parts.push('状态：' + this.tabLabel(this.tab));
      return parts.join(' · ');
    },
    curOrder() {
      return this.ordersAll.find((r) => r.id === this.curOrderId) || null;
    },
    orderLines() {
      return this.lineRows.filter((l) => l.order_id === this.curOrderId);
    },
    orderLogs() {
      return this.logRows.filter((l) => l.cust_order_id === this.curOrderId);
    },
    confirmLines() {
      const oid = this.curConfirm ? this.curConfirm.order_id : '';
      return this.lineRows.filter((l) => l.order_id === oid);
    },
    sameResult() {
      const result = this.curConfirm ? this.curConfirm.confirm_result : '';
      return this.confirmRows.filter((c) => c.confirm_result === result).slice(0, 12);
    },
    actionLogs() {
      const id = this.curAction.id;
      if (!id) return [];
      return this.logRows.filter((l) => String(l.action_id) === String(id) || l.action_label === this.curAction.label);
    }
  },
  watch: {
    filteredOrders() {
      this.pageNo = 1;
      this.curOrderId = this.filteredOrders.length ? this.filteredOrders[0].id : '';
    },
    trendSeries() {
      this.$nextTick(this.renderTrend);
    },
    actionRows() {
      this.$nextTick(this.renderRing);
    }
  },
  mounted() {
    this.loadAll();
    window.addEventListener('resize', this.onResize);
  },
  activated() {
    this.loadAll();
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.onResize);
    if (this.charts.trend) this.charts.trend.dispose();
    if (this.charts.ring) this.charts.ring.dispose();
  },
  methods: {
    money,
    rateTone,
    rateText,
    async callService(url, perPage) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: perPage || 500 } });
      const body = res && res.data ? res.data : res;
      return (body && body.rows) || [];
    },
    async loadAll() {
      this.seq += 1;
      const token = this.seq;
      this.loading.kpi = true;
      this.loading.orders = true;
      this.loading.quota = true;
      this.loading.trend = true;
      this.loading.action = true;
      this.loading.confirm = true;
      this.loading.log = true;
      this.loading.line = true;
      this.errors = { kpi: '', orders: '', quota: '', trend: '', action: '', confirm: '', log: '', line: '' };
      try {
        const [kpi, orders, quota, trend, action, confirm, log, line] = await Promise.all([
          this.callService(SERVICES.kpi, 20),
          this.callService(SERVICES.orders, 500),
          this.callService(SERVICES.quota, 200),
          this.callService(SERVICES.trend, 60),
          this.callService(SERVICES.action, 50),
          this.callService(SERVICES.confirm, 500),
          this.callService(SERVICES.log, 500),
          this.callService(SERVICES.line, 500)
        ]);
        if (token !== this.seq) return;
        this.kpi = kpi[0] || {};
        this.ordersAll = orders || [];
        this.quotaRows = (quota || []).map((q) => Object.assign({}, q, {
          over: num(q.usage_pct) > 100
        }));
        this.trendRows = trend || [];
        this.actionRows = action || [];
        this.confirmRows = confirm || [];
        this.logRows = log || [];
        this.lineRows = line || [];
        this.$nextTick(() => {
          this.renderTrend();
          this.renderRing();
        });
      } catch (e) {
        if (token !== this.seq) return;
        const msg = (e && e.message) || '服务调用失败';
        this.errors = { kpi: msg, orders: msg, quota: msg, trend: msg, action: msg, confirm: msg, log: msg, line: msg };
        ElMessage.error('工作台数据加载出错：' + msg);
      } finally {
        if (token === this.seq) {
          this.loading = { kpi: false, orders: false, quota: false, trend: false, action: false, confirm: false, log: false, line: false };
        }
      }
    },
    async loadOrders() {
      this.errors.orders = '';
      this.loading.orders = true;
      try {
        this.ordersAll = await this.callService(SERVICES.orders, 500);
      } catch (e) {
        this.errors.orders = (e && e.message) || '服务调用失败';
      } finally {
        this.loading.orders = false;
      }
    },
    async loadQuota() {
      this.errors.quota = '';
      this.loading.quota = true;
      try {
        this.quotaRows = (await this.callService(SERVICES.quota, 200)).map((q) => Object.assign({}, q, {
          over: num(q.usage_pct) > 100
        }));
      } catch (e) {
        this.errors.quota = (e && e.message) || '服务调用失败';
      } finally {
        this.loading.quota = false;
      }
    },
    async loadTrend() {
      this.errors.trend = '';
      this.loading.trend = true;
      try {
        this.trendRows = await this.callService(SERVICES.trend, 60);
        this.$nextTick(this.renderTrend);
      } catch (e) {
        this.errors.trend = (e && e.message) || '服务调用失败';
      } finally {
        this.loading.trend = false;
      }
    },
    async loadActions() {
      this.errors.action = '';
      this.loading.action = true;
      try {
        this.actionRows = await this.callService(SERVICES.action, 50);
        this.$nextTick(this.renderRing);
      } catch (e) {
        this.errors.action = (e && e.message) || '服务调用失败';
      } finally {
        this.loading.action = false;
      }
    },
    async loadConfirms() {
      this.errors.confirm = '';
      this.loading.confirm = true;
      try {
        this.confirmRows = await this.callService(SERVICES.confirm, 500);
      } catch (e) {
        this.errors.confirm = (e && e.message) || '服务调用失败';
      } finally {
        this.loading.confirm = false;
      }
    },
    tabCount(key) {
      const map = {
        all: null,
        draft: ['待提交'],
        submitted: ['待受理'],
        processing: ['已受理', '已发货'],
        signed: ['已签收'],
        cancelled: ['已取消']
      };
      const allow = map[key];
      let rows = this.ordersAll;
      if (this.quotaFilter) rows = rows.filter((r) => r.customer_id === this.quotaFilter);
      if (this.monthFilter) rows = rows.filter((r) => r.ym === this.monthFilter);
      if (allow) rows = rows.filter((r) => allow.indexOf(r.status_label) >= 0);
      return rows.length;
    },
    tabLabel(key) {
      const map = { all: '全部', draft: '待提交', submitted: '待受理', processing: '处理中', signed: '已签收', cancelled: '已取消' };
      return map[key] || key;
    },
    toneOf(label) {
      if (label === '待提交') return 'warn';
      if (label === '待受理') return 'primary';
      if (label === '已受理' || label === '已发货') return 'info';
      if (label === '已签收') return 'ok';
      return 'void';
    },
    pickKpi(card) {
      this.tab = this.tab === card.tab ? 'all' : card.tab;
      this.pageNo = 1;
    },
    onTabChange() {
      this.pageNo = 1;
    },
    pickQuota(q) {
      this.quotaFilter = this.quotaFilter === q.customer_id ? '' : q.customer_id;
      this.pageNo = 1;
      this.$nextTick(this.renderTrend);
    },
    pickQuotaRow(row) {
      this.quotaFilter = row.customer_id;
      this.dlgQuota = false;
      this.pageNo = 1;
      this.$nextTick(this.renderTrend);
    },
    clearMonth() {
      this.monthFilter = '';
      this.pageNo = 1;
    },
    clearFilters() {
      this.quotaFilter = '';
      this.monthFilter = '';
      this.pageNo = 1;
      this.$nextTick(this.renderTrend);
    },
    clearAll() {
      this.quotaFilter = '';
      this.monthFilter = '';
      this.tab = 'all';
      this.pageNo = 1;
      this.$nextTick(this.renderTrend);
    },
    openOrder(row) {
      this.curOrderId = row.id;
      this.dlgOrder = true;
    },
    openConfirm(row) {
      this.curConfirm = row;
      this.dlgConfirm = true;
    },
    openDraft() {
      this.dlgDraft = true;
    },
    openQuota() {
      this.dlgQuota = true;
    },
    openAction(id, label) {
      this.curAction = { id: id, label: label };
      this.dlgAction = true;
    },
    continueFill(row) {
      if (!row || !row.cust_order_no) return;
      this.dlgOrder = false;
      this.dlgDraft = false;
      const matched = (window.location.pathname || '').match(/^\/app\/([^/]+)/);
      const appKey = matched ? matched[1] : '';
      const url = '/app/' + appKey + '/dynamic/' + ORDER_MODEL + '/kh-dh?cust_order_no='
        + encodeURIComponent(row.cust_order_no) + '&step=2';
      if (this.$router && typeof this.$router.push === 'function') {
        this.$router.push(url);
      } else {
        window.location.href = url;
      }
    },
    exportCsv() {
      const head = ['订货单号', '客户', '下单日', '订货金额', '状态', '收货人', '确认结论'];
      const body = this.filteredOrders.map((r) => [
        r.cust_order_no, r.customer_name, r.order_date, money(r.order_amount),
        r.status_label, r.receiver_name || '', r.confirm_result || '未确认'
      ]);
      const csv = [head].concat(body).map((cols) => cols.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
      const name = '购货客户订货单-' + this.filteredOrders.length + '条.csv';
      if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
        window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
      } else {
        ElMessage.warning('下载组件未就绪，请稍后重试');
      }
    },
    renderTrend() {
      const el = this.$refs.trendEl;
      if (!el) return;
      if (!this.charts.trend) this.charts.trend = echarts.init(el);
      const rows = this.trendSeries || [];
      this.charts.trend.setOption({
        grid: { left: 46, right: 42, top: 28, bottom: 26 },
        tooltip: { trigger: 'axis' },
        legend: { right: 6, top: 0, itemWidth: 10, itemHeight: 8, textStyle: { fontSize: 11, color: '#5B6B82' } },
        xAxis: { type: 'category', data: rows.map((r) => r.ym), axisLabel: { fontSize: 11, color: '#5B6B82' } },
        yAxis: [
          { type: 'value', name: '金额', nameTextStyle: { fontSize: 10, color: '#7B8BA3' }, axisLabel: { fontSize: 10, color: '#7B8BA3' }, splitLine: { lineStyle: { color: '#E3ECF7' } } },
          { type: 'value', name: '单量', nameTextStyle: { fontSize: 10, color: '#7B8BA3' }, axisLabel: { fontSize: 10, color: '#7B8BA3' }, splitLine: { show: false } }
        ],
        series: [
          {
            name: '订货金额',
            type: 'bar',
            barWidth: 18,
            data: rows.map((r) => num(r.amount)),
            itemStyle: { borderRadius: [5, 5, 0, 0], color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{ offset: 0, color: '#7FB6E8' }, { offset: 1, color: '#1B5FA8' }]) }
          },
          { name: '订货单量', type: 'line', smooth: true, yAxisIndex: 1, symbolSize: 6, data: rows.map((r) => num(r.order_cnt)), itemStyle: { color: '#D98A1F' }, lineStyle: { width: 2 } }
        ]
      });
      const me = this;
      this.charts.trend.off('click');
      this.charts.trend.on('click', (p) => {
        const ym = p && p.name;
        if (!ym) return;
        me.monthFilter = me.monthFilter === ym ? '' : ym;
        me.pageNo = 1;
        ElMessage.success(me.monthFilter ? '已按 ' + ym + ' 收窄明细' : '已恢复全部月份');
      });
      this.charts.trend.resize();
    },
    renderRing() {
      const el = this.$refs.ringEl;
      if (!el) return;
      if (!this.charts.ring) this.charts.ring = echarts.init(el);
      const rows = this.actionRows || [];
      const palette = ['#1B5FA8', '#2C7FB8', '#7FB6E8', '#D98A1F', '#C24B4B'];
      this.charts.ring.setOption({
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, itemWidth: 9, itemHeight: 8, textStyle: { fontSize: 11, color: '#5B6B82' } },
        series: [{
          type: 'pie',
          radius: ['42%', '66%'],
          center: ['50%', '44%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#FFFFFF', borderWidth: 2 },
          label: { formatter: '{b}\n{c}', fontSize: 11, color: '#0B2A52' },
          data: rows.map((r, i) => ({ name: r.action_label, value: num(r.cnt), itemStyle: { color: palette[i % palette.length] } }))
        }]
      });
      const me = this;
      this.charts.ring.off('click');
      this.charts.ring.on('click', (p) => {
        if (!p || !p.name) return;
        const hit = me.actionRows.find((r) => r.action_label === p.name);
        me.openAction(hit ? hit.action_id : '', p.name);
      });
      this.charts.ring.resize();
    },
    onResize() {
      if (this.charts.trend) this.charts.trend.resize();
      if (this.charts.ring) this.charts.ring.resize();
    }
  }
};

const _hoisted_1 = {
  class: "khg",
  "data-page-archetype": "A2"
};
const _hoisted_2 = {
  class: "khg-kpi",
  "aria-label": "购货客户订货指标"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "khg-kpi__label" };
const _hoisted_5 = { class: "khg-kpi__value" };
const _hoisted_6 = { class: "khg-kpi__sub" };
const _hoisted_7 = { class: "khg-kpi__side" };
const _hoisted_8 = { class: "khg-kpi__asof" };
const _hoisted_9 = {
  class: "khg-kpi__badge",
  title: '全量订货金额合计'
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "khg-mid" };
const _hoisted_13 = { class: "khg-card khg-quota" };
const _hoisted_14 = { class: "khg-card__head" };
const _hoisted_15 = {
  key: 0,
  class: "khg-chip"
};
const _hoisted_16 = ["disabled"];
const _hoisted_17 = { class: "khg-quota__body" };
const _hoisted_18 = {
  key: 0,
  class: "khg-state khg-state--error"
};
const _hoisted_19 = {
  key: 1,
  class: "khg-skel"
};
const _hoisted_20 = {
  key: 2,
  class: "khg-state"
};
const _hoisted_21 = { class: "khg-quota__nums" };
const _hoisted_22 = { class: "khg-quota__num" };
const _hoisted_23 = { class: "khg-quota__num" };
const _hoisted_24 = { class: "khg-quota__num" };
const _hoisted_25 = { class: "khg-quota__list" };
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = { class: "khg-qbar__name" };
const _hoisted_28 = { class: "khg-qbar__track" };
const _hoisted_29 = { class: "khg-card khg-trend" };
const _hoisted_30 = { class: "khg-card__head" };
const _hoisted_31 = { class: "khg-badge" };
const _hoisted_32 = { class: "khg-trend__body" };
const _hoisted_33 = {
  key: 0,
  class: "khg-state khg-state--error"
};
const _hoisted_34 = {
  key: 1,
  class: "khg-state"
};
const _hoisted_35 = {
  ref: "trendEl",
  class: "khg-trend__chart"
};
const _hoisted_36 = { class: "khg-mid" };
const _hoisted_37 = { class: "khg-card khg-struct" };
const _hoisted_38 = { class: "khg-card__head" };
const _hoisted_39 = { class: "khg-badge" };
const _hoisted_40 = { class: "khg-chip" };
const _hoisted_41 = { class: "khg-struct__body" };
const _hoisted_42 = {
  key: 0,
  class: "khg-state khg-state--error"
};
const _hoisted_43 = {
  key: 1,
  class: "khg-state"
};
const _hoisted_44 = {
  ref: "ringEl",
  class: "khg-struct__chart"
};
const _hoisted_45 = { class: "khg-card khg-confirm" };
const _hoisted_46 = { class: "khg-card__head" };
const _hoisted_47 = { class: "khg-badge is-ok" };
const _hoisted_48 = { class: "khg-badge is-bad" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = { class: "khg-confirm__body" };
const _hoisted_51 = {
  key: 0,
  class: "khg-state khg-state--error"
};
const _hoisted_52 = {
  key: 1,
  class: "khg-skel"
};
const _hoisted_53 = {
  key: 2,
  class: "khg-state"
};
const _hoisted_54 = ["onClick"];
const _hoisted_55 = { class: "khg-cf__no" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "khg-cf__time" };
const _hoisted_58 = { class: "khg-confirm__foot" };
const _hoisted_59 = { class: "khg-card khg-orders" };
const _hoisted_60 = { class: "khg-card__head khg-orders__head" };
const _hoisted_61 = { class: "khg-badge" };
const _hoisted_62 = ["title"];
const _hoisted_63 = ["disabled"];
const _hoisted_64 = { class: "khg-tabs__hint" };
const _hoisted_65 = { class: "khg-tabs__hint" };
const _hoisted_66 = { class: "khg-tabs__hint" };
const _hoisted_67 = { class: "khg-tabs__hint" };
const _hoisted_68 = { class: "khg-tabs__hint" };
const _hoisted_69 = { class: "khg-tabs__hint" };
const _hoisted_70 = { class: "khg-orders__body" };
const _hoisted_71 = {
  key: 0,
  class: "khg-state khg-state--error"
};
const _hoisted_72 = {
  key: 1,
  class: "khg-skel"
};
const _hoisted_73 = {
  key: 2,
  class: "khg-state"
};
const _hoisted_74 = ["onClick"];
const _hoisted_75 = { class: "khg-trow__no" };
const _hoisted_76 = ["onClick"];
const _hoisted_77 = ["title"];
const _hoisted_78 = { class: "is-right" };
const _hoisted_79 = ["title"];
const _hoisted_80 = { class: "is-right khg-trow__act" };
const _hoisted_81 = ["onClick"];
const _hoisted_82 = ["onClick"];
const _hoisted_83 = { class: "khg-orders__foot" };
const _hoisted_84 = { class: "khg-dlg__sub" };
const _hoisted_85 = { class: "khg-dlg__sub" };
const _hoisted_86 = { class: "khg-dlg__sub" };
const _hoisted_87 = { class: "khg-dlg__sub" };
const _hoisted_88 = ["onClick"];
const _hoisted_89 = { class: "khg-dlg__hint" };

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (card) => {
        return (openBlock(), createElementBlock("button", {
          key: card.key,
          type: "button",
          class: normalizeClass(["khg-kpi__card", ['is-' + card.tone, { 'is-active': $data.tab === card.tab }]]),
          onClick: $event => ($options.pickKpi(card))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_5, toDisplayString(card.value), 1),
          createElementVNode("span", _hoisted_6, toDisplayString(card.sub), 1),
          _cache[32] || (_cache[32] = createElementVNode("i", {
            class: "khg-kpi__ico",
            "aria-hidden": "true"
          }, null, -1))
        ], 10, _hoisted_3))
      }), 128)),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString($options.asOf || '今日'), 1),
        createElementVNode("span", _hoisted_9, "全量 ¥" + toDisplayString($options.money($data.kpi.amount_total)), 1),
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          disabled: $data.loading.kpi,
          onClick: _cache[0] || (_cache[0] = (...args) => ($options.loadAll && $options.loadAll(...args)))
        }, toDisplayString($data.loading.kpi ? '刷新中' : '刷新'), 9, _hoisted_10),
        createElementVNode("button", {
          type: "button",
          class: "khg-btn khg-btn--primary",
          disabled: !$options.draftRows.length,
          onClick: _cache[1] || (_cache[1] = (...args) => ($options.openDraft && $options.openDraft(...args)))
        }, " 待提交清单 ", 8, _hoisted_11)
      ])
    ]),
    createElementVNode("section", _hoisted_12, [
      createElementVNode("div", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "khg-card__title" }, "信用额度与占用", -1)),
          ($data.quotaFilter)
            ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString($options.quotaName) + " · 已按客户收窄", 1))
            : createCommentVNode("", true),
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "khg-card__hint" }, "占用率＝未取消订单金额 ÷ 信用额度", -1)),
          ($data.quotaFilter || $data.monthFilter)
            ? (openBlock(), createElementBlock("button", {
                key: 1,
                type: "button",
                class: "khg-btn khg-btn--ghost",
                onClick: _cache[2] || (_cache[2] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
              }, "恢复全量"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            type: "button",
            class: "khg-btn khg-btn--ghost",
            disabled: !$data.quotaRows.length,
            onClick: _cache[3] || (_cache[3] = (...args) => ($options.openQuota && $options.openQuota(...args)))
          }, " 额度明细 ", 8, _hoisted_16)
        ]),
        createElementVNode("div", _hoisted_17, [
          ($data.errors.quota)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                createElementVNode("p", null, "额度数据加载出错：" + toDisplayString($data.errors.quota), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "khg-btn khg-btn--ghost",
                  onClick: _cache[4] || (_cache[4] = (...args) => ($options.loadQuota && $options.loadQuota(...args)))
                }, "重试")
              ]))
            : ($data.loading.quota && !$data.quotaRows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("i", {
                      key: 'qk' + n,
                      class: "khg-skel__row"
                    })
                  }), 64))
                ]))
              : (!$data.quotaRows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    _cache[35] || (_cache[35] = createElementVNode("p", null, "额度数据为空", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "khg-btn khg-btn--ghost",
                      onClick: _cache[5] || (_cache[5] = (...args) => ($options.loadQuota && $options.loadQuota(...args)))
                    }, "重新加载")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_21, [
                      createElementVNode("div", _hoisted_22, [
                        _cache[36] || (_cache[36] = createElementVNode("em", null, "信用额度合计", -1)),
                        createElementVNode("strong", null, "¥" + toDisplayString($options.money($options.quotaSummary.quota)), 1)
                      ]),
                      createElementVNode("div", _hoisted_23, [
                        _cache[37] || (_cache[37] = createElementVNode("em", null, "已用金额", -1)),
                        createElementVNode("strong", null, "¥" + toDisplayString($options.money($options.quotaSummary.used)), 1)
                      ]),
                      createElementVNode("div", _hoisted_24, [
                        _cache[38] || (_cache[38] = createElementVNode("em", null, "占用率", -1)),
                        createElementVNode("strong", {
                          class: normalizeClass('is-' + $options.rateTone($options.quotaSummary.rate))
                        }, toDisplayString($options.quotaSummary.rate) + "%", 3)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_25, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList($options.quotaTop, (q) => {
                        return (openBlock(), createElementBlock("button", {
                          key: q.customer_id,
                          type: "button",
                          class: normalizeClass(["khg-qbar", { 'is-active': $data.quotaFilter === q.customer_id, 'is-over': q.over }]),
                          title: q.customer_name + '：已用 ' + $options.money(q.used_amount) + ' / 额度 ' + $options.money(q.credit_quota),
                          onClick: $event => ($options.pickQuota(q))
                        }, [
                          createElementVNode("span", _hoisted_27, toDisplayString(q.customer_name), 1),
                          createElementVNode("span", _hoisted_28, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: q.width + '%' }),
                              class: normalizeClass('is-' + $options.rateTone(q.usage_pct))
                            }, null, 6)
                          ]),
                          createElementVNode("span", {
                            class: normalizeClass(["khg-qbar__pct", 'is-' + $options.rateTone(q.usage_pct)])
                          }, toDisplayString(q.rateText) + "%", 3)
                        ], 10, _hoisted_26))
                      }), 128))
                    ])
                  ], 64))
        ])
      ]),
      createElementVNode("div", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          _cache[39] || (_cache[39] = createElementVNode("span", { class: "khg-card__title" }, "近 7 个月订货走势", -1)),
          createElementVNode("span", _hoisted_31, toDisplayString($options.trendSeries.length) + " 个月", 1),
          _cache[40] || (_cache[40] = createElementVNode("span", { class: "khg-card__hint" }, "柱＝月度金额 · 线＝月度单量 · 点柱下钻", -1)),
          ($data.monthFilter)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "khg-btn khg-btn--ghost",
                onClick: _cache[6] || (_cache[6] = (...args) => ($options.clearMonth && $options.clearMonth(...args)))
              }, "取消月份"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_32, [
          ($data.errors.trend)
            ? (openBlock(), createElementBlock("div", _hoisted_33, [
                createElementVNode("p", null, "趋势数据加载出错：" + toDisplayString($data.errors.trend), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "khg-btn khg-btn--ghost",
                  onClick: _cache[7] || (_cache[7] = (...args) => ($options.loadTrend && $options.loadTrend(...args)))
                }, "重试")
              ]))
            : (!$options.trendSeries.length)
              ? (openBlock(), createElementBlock("div", _hoisted_34, [
                  _cache[41] || (_cache[41] = createElementVNode("p", null, "该口径下没有月度数据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "khg-btn khg-btn--ghost",
                    onClick: _cache[8] || (_cache[8] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
                  }, "恢复全量")
                ]))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", _hoisted_35, null, 512), [
            [vShow, !$data.errors.trend && $options.trendSeries.length]
          ])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_36, [
      createElementVNode("div", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[42] || (_cache[42] = createElementVNode("span", { class: "khg-card__title" }, "选品操作结构", -1)),
          createElementVNode("span", _hoisted_39, toDisplayString($data.actionRows.length) + " 类", 1),
          createElementVNode("span", _hoisted_40, "PC " + toDisplayString($options.channel.pc) + " · 手机 " + toDisplayString($options.channel.mobile), 1)
        ]),
        createElementVNode("div", _hoisted_41, [
          ($data.errors.action)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                createElementVNode("p", null, "结构数据加载出错：" + toDisplayString($data.errors.action), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "khg-btn khg-btn--ghost",
                  onClick: _cache[9] || (_cache[9] = (...args) => ($options.loadActions && $options.loadActions(...args)))
                }, "重试")
              ]))
            : (!$data.actionRows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  _cache[43] || (_cache[43] = createElementVNode("p", null, "还没有选品操作记录", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "khg-btn khg-btn--ghost",
                    onClick: _cache[10] || (_cache[10] = (...args) => ($options.loadActions && $options.loadActions(...args)))
                  }, "重新加载")
                ]))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", _hoisted_44, null, 512), [
            [vShow, !$data.errors.action && $data.actionRows.length]
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          _cache[44] || (_cache[44] = createElementVNode("span", { class: "khg-card__title" }, "收货确认结论", -1)),
          createElementVNode("span", _hoisted_47, "已确认 " + toDisplayString($options.confirmStats.ok), 1),
          createElementVNode("span", _hoisted_48, "有异议 " + toDisplayString($options.confirmStats.bad), 1),
          createElementVNode("button", {
            type: "button",
            class: "khg-btn khg-btn--ghost",
            disabled: !$data.confirmRows.length,
            onClick: _cache[11] || (_cache[11] = (...args) => ($options.openQuota && $options.openQuota(...args)))
          }, " 查看额度 ", 8, _hoisted_49)
        ]),
        createElementVNode("div", _hoisted_50, [
          ($data.errors.confirm)
            ? (openBlock(), createElementBlock("div", _hoisted_51, [
                createElementVNode("p", null, "确认清单加载出错：" + toDisplayString($data.errors.confirm), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "khg-btn khg-btn--ghost",
                  onClick: _cache[12] || (_cache[12] = (...args) => ($options.loadConfirms && $options.loadConfirms(...args)))
                }, "重试")
              ]))
            : ($data.loading.confirm && !$data.confirmRows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_52, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("i", {
                      key: 'cf' + n,
                      class: "khg-skel__row"
                    })
                  }), 64))
                ]))
              : (!$data.confirmRows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_53, [
                    _cache[45] || (_cache[45] = createElementVNode("p", null, "待确认 0 单，已签收单均已确认", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "khg-btn khg-btn--ghost",
                      onClick: _cache[13] || (_cache[13] = (...args) => ($options.loadConfirms && $options.loadConfirms(...args)))
                    }, "重新加载")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList($options.confirmPaged, (c) => {
                      return (openBlock(), createElementBlock("button", {
                        key: c.id,
                        type: "button",
                        class: normalizeClass(["khg-cf", { 'is-bad': c.confirm_result === '有异议' }]),
                        onClick: $event => ($options.openConfirm(c))
                      }, [
                        createElementVNode("span", _hoisted_55, toDisplayString(c.confirm_no), 1),
                        createElementVNode("span", {
                          class: "khg-cf__cust",
                          title: c.customer_name
                        }, toDisplayString(c.customer_name || '未登记客户'), 9, _hoisted_56),
                        createElementVNode("span", {
                          class: normalizeClass(["khg-cf__tag", c.confirm_result === '有异议' ? 'is-bad' : 'is-ok'])
                        }, toDisplayString(c.confirm_result || '未填结论'), 3),
                        createElementVNode("span", _hoisted_57, toDisplayString(c.confirm_time), 1)
                      ], 10, _hoisted_54))
                    }), 128)),
                    createElementVNode("div", _hoisted_58, [
                      createVNode(_component_el_pagination, {
                        "current-page": $data.confirmPage,
                        "onUpdate:currentPage": _cache[14] || (_cache[14] = $event => (($data.confirmPage) = $event)),
                        "page-size": $data.CONFIRM_SIZE,
                        total: $data.confirmRows.length,
                        layout: "prev, pager, next, total",
                        small: "",
                        background: ""
                      }, null, 8, ["current-page", "page-size", "total"])
                    ])
                  ], 64))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_59, [
      createElementVNode("div", _hoisted_60, [
        _cache[46] || (_cache[46] = createElementVNode("span", { class: "khg-card__title" }, "我的订货单", -1)),
        createElementVNode("span", _hoisted_61, toDisplayString($options.filteredOrders.length) + " 单", 1),
        ($options.filterText)
          ? (openBlock(), createElementBlock("span", {
              key: 0,
              class: "khg-chip",
              title: $options.filterText
            }, toDisplayString($options.filterText), 9, _hoisted_62))
          : createCommentVNode("", true),
        ($data.quotaFilter || $data.monthFilter || $data.tab !== 'all')
          ? (openBlock(), createElementBlock("button", {
              key: 1,
              type: "button",
              class: "khg-btn khg-btn--ghost",
              onClick: _cache[15] || (_cache[15] = (...args) => ($options.clearAll && $options.clearAll(...args)))
            }, "清除筛选"))
          : createCommentVNode("", true),
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          disabled: !$options.filteredOrders.length,
          onClick: _cache[16] || (_cache[16] = (...args) => ($options.exportCsv && $options.exportCsv(...args)))
        }, " 导出筛选清单 ", 8, _hoisted_63)
      ]),
      createVNode(_component_el_tabs, {
        modelValue: $data.tab,
        "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => (($data.tab) = $event)),
        class: "khg-tabs",
        onTabChange: $options.onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: "全部",
            name: "all"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_64, "全部订货单 " + toDisplayString($options.tabCount('all')) + " 单", 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "待提交",
            name: "draft"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_65, "待提交 " + toDisplayString($options.tabCount('draft')) + " 单，可续填", 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "待受理",
            name: "submitted"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_66, "待受理 " + toDisplayString($options.tabCount('submitted')) + " 单", 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "处理中",
            name: "processing"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_67, "已受理+已发货 " + toDisplayString($options.tabCount('processing')) + " 单", 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "已签收",
            name: "signed"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_68, "已签收 " + toDisplayString($options.tabCount('signed')) + " 单", 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "已取消",
            name: "cancelled"
          }, {
            default: withCtx(() => [
              createElementVNode("span", _hoisted_69, "已取消 " + toDisplayString($options.tabCount('cancelled')) + " 单", 1)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "onTabChange"]),
      createElementVNode("div", _hoisted_70, [
        ($data.errors.orders)
          ? (openBlock(), createElementBlock("div", _hoisted_71, [
              createElementVNode("p", null, "订货单加载出错：" + toDisplayString($data.errors.orders), 1),
              createElementVNode("button", {
                type: "button",
                class: "khg-btn khg-btn--ghost",
                onClick: _cache[18] || (_cache[18] = (...args) => ($options.loadOrders && $options.loadOrders(...args)))
              }, "重试")
            ]))
          : ($data.loading.orders && !$data.ordersAll.length)
            ? (openBlock(), createElementBlock("div", _hoisted_72, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: 'ok' + n,
                    class: "khg-skel__row"
                  })
                }), 64))
              ]))
            : (!$options.filteredOrders.length)
              ? (openBlock(), createElementBlock("div", _hoisted_73, [
                  _cache[47] || (_cache[47] = createElementVNode("p", null, "当前口径没有订货单，换个页签看看", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "khg-btn khg-btn--ghost",
                    onClick: _cache[19] || (_cache[19] = (...args) => ($options.clearAll && $options.clearAll(...args)))
                  }, "清除筛选")
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  _cache[48] || (_cache[48] = createElementVNode("div", { class: "khg-thead" }, [
                    createElementVNode("span", { class: "is-link" }, "订货单号"),
                    createElementVNode("span", null, "客户"),
                    createElementVNode("span", null, "下单日"),
                    createElementVNode("span", { class: "is-right" }, "订货金额"),
                    createElementVNode("span", null, "状态"),
                    createElementVNode("span", null, "收货地址"),
                    createElementVNode("span", null, "确认结论"),
                    createElementVNode("span", { class: "is-right" }, "操作")
                  ], -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.pagedOrders, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.id,
                      class: normalizeClass(["khg-trow", { 'is-active': $data.curOrderId === row.id, 'is-void': row.status_label === '已取消' }]),
                      onClick: $event => ($data.curOrderId = row.id)
                    }, [
                      createElementVNode("span", _hoisted_75, [
                        createElementVNode("button", {
                          type: "button",
                          class: "khg-link",
                          onClick: withModifiers($event => ($options.openOrder(row)), ["stop"])
                        }, toDisplayString(row.cust_order_no), 9, _hoisted_76)
                      ]),
                      createElementVNode("span", {
                        class: "khg-trow__cust",
                        title: row.customer_name
                      }, toDisplayString(row.customer_name), 9, _hoisted_77),
                      createElementVNode("span", null, toDisplayString(row.order_date), 1),
                      createElementVNode("span", _hoisted_78, toDisplayString($options.money(row.order_amount)), 1),
                      createElementVNode("span", null, [
                        createElementVNode("em", {
                          class: normalizeClass(["khg-tag", 'is-' + $options.toneOf(row.status_label)])
                        }, toDisplayString(row.status_label), 3)
                      ]),
                      createElementVNode("span", {
                        class: "khg-trow__addr",
                        title: row.address_text
                      }, toDisplayString(row.receiver_name) + " " + toDisplayString(row.address_text), 9, _hoisted_79),
                      createElementVNode("span", {
                        class: normalizeClass(row.confirm_result === '有异议' ? 'is-bad-text' : '')
                      }, toDisplayString(row.confirm_result), 3),
                      createElementVNode("span", _hoisted_80, [
                        (row.status_label === '待提交')
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "khg-btn khg-btn--link",
                              onClick: withModifiers($event => ($options.continueFill(row)), ["stop"])
                            }, "续填", 8, _hoisted_81))
                          : createCommentVNode("", true),
                        createElementVNode("button", {
                          type: "button",
                          class: "khg-btn khg-btn--link",
                          onClick: withModifiers($event => ($options.openOrder(row)), ["stop"])
                        }, "详情", 8, _hoisted_82)
                      ])
                    ], 10, _hoisted_74))
                  }), 128)),
                  createElementVNode("div", _hoisted_83, [
                    createVNode(_component_el_pagination, {
                      "current-page": $data.pageNo,
                      "onUpdate:currentPage": _cache[20] || (_cache[20] = $event => (($data.pageNo) = $event)),
                      "page-size": $data.PAGE_SIZE,
                      total: $options.filteredOrders.length,
                      layout: "prev, pager, next, total",
                      small: "",
                      background: ""
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgOrder,
      "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => (($data.dlgOrder) = $event)),
      title: "订单详情",
      width: "90%",
      top: "5vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          onClick: _cache[21] || (_cache[21] = $event => ($data.dlgOrder = false))
        }, "关闭"),
        ($options.curOrder && $options.curOrder.status_label === '待提交')
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "khg-btn khg-btn--primary",
              onClick: _cache[22] || (_cache[22] = $event => ($options.continueFill($options.curOrder)))
            }, "继续填写"))
          : createCommentVNode("", true)
      ]),
      default: withCtx(() => [
        ($options.curOrder)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_descriptions, {
                column: 3,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "订货单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.cust_order_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "客户" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.customer_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "价格等级" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.price_level || '未定价'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "下单日" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.order_date), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "订货金额" }, {
                    default: withCtx(() => [
                      createTextVNode("¥" + toDisplayString($options.money($options.curOrder.order_amount)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.status_label), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "收货人" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.receiver_name || '未选地址'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, {
                    label: "收货地址",
                    span: 2
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($options.curOrder.address_text || '未登记'), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("p", _hoisted_84, "本单商品行（" + toDisplayString($options.orderLines.length) + "）", 1),
              createVNode(_component_el_table, {
                data: $options.orderLines,
                size: "small",
                border: "",
                "max-height": "220"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "product_name",
                    label: "商品名称",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "product_code",
                    label: "商品编码",
                    width: "130"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "product_spec",
                    label: "规格型号",
                    width: "140"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "unit_name",
                    label: "单位",
                    width: "80"
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              createElementVNode("p", _hoisted_85, "本单操作记录（" + toDisplayString($options.orderLogs.length) + "）", 1),
              createVNode(_component_el_table, {
                data: $options.orderLogs,
                size: "small",
                border: "",
                "max-height": "200"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "action_label",
                    label: "操作类型",
                    width: "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "source_channel",
                    label: "渠道",
                    width: "80"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "action_time",
                    label: "操作时间",
                    width: "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "cust_order_no",
                    label: "订货单号",
                    "min-width": "150"
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ], 64))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgConfirm,
      "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => (($data.dlgConfirm) = $event)),
      title: "收货确认详情",
      width: "80%",
      top: "8vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          onClick: _cache[24] || (_cache[24] = $event => ($data.dlgConfirm = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        ($data.curConfirm)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_descriptions, {
                column: 3,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "确认单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.curConfirm.confirm_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "订货单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.curConfirm.cust_order_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "客户" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.curConfirm.customer_name || '未登记客户'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "确认结论" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.curConfirm.confirm_result), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "确认时间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.curConfirm.confirm_time), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "订单金额" }, {
                    default: withCtx(() => [
                      createTextVNode("¥" + toDisplayString($options.money($data.curConfirm.order_amount)), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("p", _hoisted_86, "该订单商品行（" + toDisplayString($options.confirmLines.length) + "）", 1),
              createVNode(_component_el_table, {
                data: $options.confirmLines,
                size: "small",
                border: "",
                "max-height": "200"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "product_name",
                    label: "商品名称",
                    "min-width": "140"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "product_spec",
                    label: "规格型号",
                    width: "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "unit_name",
                    label: "单位",
                    width: "80"
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              createElementVNode("p", _hoisted_87, "同结论确认清单（" + toDisplayString($options.sameResult.length) + "）", 1),
              createVNode(_component_el_table, {
                data: $options.sameResult,
                size: "small",
                border: "",
                "max-height": "220"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "confirm_no",
                    label: "确认单号",
                    "min-width": "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "cust_order_no",
                    label: "订货单号",
                    "min-width": "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "customer_name",
                    label: "客户",
                    "min-width": "130"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "confirm_time",
                    label: "确认时间",
                    width: "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "confirm_result",
                    label: "结论",
                    width: "90"
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ], 64))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgDraft,
      "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => (($data.dlgDraft) = $event)),
      title: "待提交订货单",
      width: "70%",
      top: "10vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        _cache[49] || (_cache[49] = createElementVNode("span", { class: "khg-dlg__hint" }, "续填跳转客户订货向导第 2 步，保存后本页计数自动重取", -1)),
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          onClick: _cache[26] || (_cache[26] = $event => ($data.dlgDraft = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: $options.draftRows,
          size: "small",
          border: "",
          "max-height": "320"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "cust_order_no",
              label: "订货单号",
              "min-width": "160"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "130"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_date",
              label: "下单日",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              label: "订货金额",
              width: "120"
            }, {
              default: withCtx((scope) => [
                createTextVNode("¥" + toDisplayString($options.money(scope.row.order_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "status_label",
              label: "状态",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "110"
            }, {
              default: withCtx((scope) => [
                createElementVNode("button", {
                  type: "button",
                  class: "khg-btn khg-btn--link",
                  onClick: $event => ($options.continueFill(scope.row))
                }, "继续填写", 8, _hoisted_88)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgQuota,
      "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => (($data.dlgQuota) = $event)),
      title: "客户额度与占用率",
      width: "80%",
      top: "8vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          onClick: _cache[28] || (_cache[28] = $event => ($data.dlgQuota = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: $data.quotaRows,
          size: "small",
          border: "",
          "max-height": "420",
          onRowClick: $options.pickQuotaRow
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "price_level",
              label: "价格等级",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              label: "信用额度",
              width: "130"
            }, {
              default: withCtx((scope) => [
                createTextVNode("¥" + toDisplayString($options.money(scope.row.credit_quota)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "已用金额",
              width: "130"
            }, {
              default: withCtx((scope) => [
                createTextVNode("¥" + toDisplayString($options.money(scope.row.used_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "order_cnt",
              label: "单数",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              label: "占用率",
              width: "110"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass('is-' + $options.rateTone(scope.row.usage_pct))
                }, toDisplayString($options.rateText(scope.row.usage_pct)) + "%", 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "预警",
              width: "100"
            }, {
              default: withCtx((scope) => [
                createElementVNode("em", {
                  class: normalizeClass(["khg-tag", scope.row.over ? 'is-bad' : 'is-ok'])
                }, toDisplayString(scope.row.over ? '超额度' : '正常'), 3)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data", "onRowClick"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgAction,
      "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => (($data.dlgAction) = $event)),
      title: '操作记录 · ' + ($data.curAction.label || ''),
      width: "75%",
      top: "10vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_89, "共 " + toDisplayString($options.actionLogs.length) + " 条，与环图扇区取值一致", 1),
        createElementVNode("button", {
          type: "button",
          class: "khg-btn",
          onClick: _cache[30] || (_cache[30] = $event => ($data.dlgAction = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: $options.actionLogs,
          size: "small",
          border: "",
          "max-height": "380"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "cust_order_no",
              label: "订货单号",
              "min-width": "160"
            }),
            createVNode(_component_el_table_column, {
              prop: "action_label",
              label: "操作类型",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "source_channel",
              label: "渠道",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "action_time",
              label: "操作时间",
              width: "160"
            }),
            createVNode(_component_el_table_column, {
              prop: "action_id",
              label: "类型编码",
              width: "180"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-7c48b707"]]);

export { Page, Page as default };
