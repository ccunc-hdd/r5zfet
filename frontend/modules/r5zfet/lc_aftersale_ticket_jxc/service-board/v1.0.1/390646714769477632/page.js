const { resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  period: '/api/lc/data-service/kf_sb_period',
  status: '/api/lc/data-service/kf_sb_status',
  matrix: '/api/lc/data-service/kf_sb_matrix',
  action: '/api/lc/data-service/kf_sb_action',
  reply: '/api/lc/data-service/kf_sb_reply',
  review: '/api/lc/data-service/kf_sb_review',
  reviewDetail: '/api/lc/data-service/kf_sb_review_detail',
  ticket: '/api/lc/data-service/kf_sb_ticket'
};

const PAGE_SIZE = 10;
const STATUS_COLORS = {
  待受理: '#D98A1F',
  处理中: '#24548F',
  待确认: '#7C63C8',
  已关闭: '#5B6B82'
};
const ACTION_COLORS = ['#24548F', '#2E9E5B', '#D98A1F', '#7C63C8', '#5B6B82', '#C24B4B'];

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}
function signed(value) {
  const n = num(value);
  return n > 0 ? '+' + n : String(n)
}
function hours(row) {
  if (!row || !row.first_reply_time || !row.create_time) return null
  const first = new Date(String(row.first_reply_time).replace(' ', 'T'));
  const created = new Date(String(row.create_time).replace(' ', 'T'));
  if (Number.isNaN(first.getTime()) || Number.isNaN(created.getTime())) return null
  return (first.getTime() - created.getTime()) / 3600000
}

const _sfc_main = {
  name: 'ServiceBoard',
  data() {
    return {
      PAGE_SIZE,
      period: 'all',
      statusFilter: '',
      typeFilter: '',
      page: 1,
      loading: true,
      loadError: '',
      seq: 0,
      svc: {
        period: [],
        status: [],
        matrix: [],
        action: [],
        reply: [],
        review: [],
        reviewDetail: [],
        ticket: []
      },
      dlgStatus: false,
      dlgLatency: false,
      dlgType: false,
      dlgAction: false,
      dlgReview: false,
      dlgExport: false,
      drillStatusId: '',
      drillStatusLabel: '',
      drillPeriod: '',
      drillActionId: '',
      drillActionLabel: '',
      drillTypeId: '',
      drillTypeLabel: '',
      drillTypeStatusId: '',
      drillTypeStatusLabel: '',
      drillReviewKey: '',
      drillReviewLabel: '',
      latencyTab: 'valid',
      chart: null
    }
  },
  computed: {
    totalTickets() {
      return (this.svc.ticket || []).length
    },
    periodMap() {
      const map = {}
      ;(this.svc.period || []).forEach((row) => { map[row.period_key] = row; });
      return map
    },
    periodTabs() {
      const p1 = this.periodMap.P1 || {};
      const p2 = this.periodMap.P2 || {};
      return [
        { key: 'all', label: '全部期次', cnt: num(p1.ticket_cnt) + num(p2.ticket_cnt) },
        { key: 'P1', label: 'P1 期', cnt: num(p1.ticket_cnt) },
        { key: 'P2', label: 'P2 期', cnt: num(p2.ticket_cnt) }
      ]
    },
    kpi() {
      const p1 = this.periodMap.P1 || {};
      const p2 = this.periodMap.P2 || {};
      return {
        p1: num(p1.ticket_cnt),
        p2: num(p2.ticket_cnt),
        pending: num(p1.pending_cnt) + num(p2.pending_cnt),
        confirm: num(p1.confirm_cnt) + num(p2.confirm_cnt),
        doing: num(p1.doing_cnt) + num(p2.doing_cnt),
        closed: num(p1.closed_cnt) + num(p2.closed_cnt)
      }
    },
    kpiCards() {
      const k = this.kpi;
      return [
        { key: 'p1', tag: 'P1 期', label: '工单量', value: k.p1, foot: 'P2 单量 ' + k.p2, tone: 'p1', active: this.period === 'P1', period: 'P1' },
        { key: 'p2', tag: 'P2 期', label: '工单量', value: k.p2, foot: 'P1 单量 ' + k.p1, tone: 'p2', active: this.period === 'P2', period: 'P2' },
        { key: 'pending', tag: '全期', label: '待受理', value: k.pending, foot: 'P1 ' + num((this.periodMap.P1 || {}).pending_cnt) + ' / P2 ' + num((this.periodMap.P2 || {}).pending_cnt), tone: 'warn', active: this.statusFilter === this.statusIdOf('待受理'), status: '待受理' },
        { key: 'confirm', tag: '全期', label: '待确认', value: k.confirm, foot: 'P1 ' + num((this.periodMap.P1 || {}).confirm_cnt) + ' / P2 ' + num((this.periodMap.P2 || {}).confirm_cnt), tone: 'purple', active: this.statusFilter === this.statusIdOf('待确认'), status: '待确认' }
      ]
    },
    deltaText() {
      const k = this.kpi;
      if (!k.p1) return '不适用'
      const rate = ((k.p2 - k.p1) / k.p1) * 100;
      return signed(k.p2 - k.p1) + ' 单 / ' + (rate > 0 ? '+' : '') + rate.toFixed(1) + '%'
    },
    deltaTone() {
      return this.kpi.p2 === this.kpi.p1 ? 'is-flat' : this.kpi.p2 > this.kpi.p1 ? 'is-up' : 'is-down'
    },
    narrowText() {
      const parts = [];
      if (this.period !== 'all') parts.push('期次 ' + this.period);
      if (this.statusFilter) parts.push('状态 ' + this.statusLabelOf(this.statusFilter));
      if (this.typeFilter) parts.push('类型 ' + this.typeLabelOf(this.typeFilter));
      return parts.length ? '当前收窄：' + parts.join(' / ') : '当前为全量口径'
    },
    asOfText() {
      const p2 = this.periodMap.P2 || {};
      return p2.as_of || '今日'
    },
    statusRows() {
      const order = [];
      const map = {}
      ;(this.svc.status || []).forEach((row) => {
        const key = row.status_id;
        if (!map[key]) {
          map[key] = { status_id: key, label: row.status_label, p1: 0, p2: 0, diff: 0, color: STATUS_COLORS[row.status_label] || '#5B6B82' };
          order.push(map[key]);
        }
        if (row.period_key === 'P1') map[key].p1 = num(row.ticket_cnt);
        else map[key].p2 = num(row.ticket_cnt);
      });
      order.forEach((row) => { row.diff = row.p2 - row.p1; });
      return order
    },
    matrixStatuses() {
      const seen = {};
      const out = []
      ;(this.svc.matrix || []).forEach((row) => {
        if (!seen[row.status_id]) {
          seen[row.status_id] = 1;
          out.push({ status_id: row.status_id, label: row.status_label });
        }
      });
      return out
    },
    matrixTypes() {
      const map = {};
      const order = []
      ;(this.svc.matrix || []).forEach((row) => {
        if (!map[row.type_id]) {
          map[row.type_id] = { type_id: row.type_id, type_label: row.type_label, cells: {}, total: 0 };
          order.push(map[row.type_id]);
        }
        map[row.type_id].cells[row.status_id] = num(row.ticket_cnt);
        map[row.type_id].total += num(row.ticket_cnt);
      });
      return order
    },
    latency() {
      const rows = this.svc.ticket || [];
      const stat = { totalTickets: rows.length, validTotal: 0, negTickets: 0, p1: { valid: 0, avg: null, sum: 0 }, p2: { valid: 0, avg: null, sum: 0 } };
      rows.forEach((row) => {
        const h = hours(row);
        if (h === null) return
        if (h < 0) {
          stat.negTickets += 1;
          return
        }
        stat.validTotal += 1;
        const bucket = row.period_key === 'P1' ? stat.p1 : stat.p2;
        bucket.valid += 1;
        bucket.sum += h;
      });
      stat.p1.avg = stat.p1.valid ? stat.p1.sum / stat.p1.valid : null;
      stat.p2.avg = stat.p2.valid ? stat.p2.sum / stat.p2.valid : null;
      stat.maxAvg = Math.max(stat.p1.avg || 0, stat.p2.avg || 0, 1);
      stat.underpowered = stat.p1.valid < 10 || stat.p2.valid < 10;
      return stat
    },
    reviewRows() {
      const p1 = (this.svc.review || []).find((r) => r.period_key === 'P1') || {};
      const p2 = (this.svc.review || []).find((r) => r.period_key === 'P2') || {};
      const build = (key, label, a, b) => {
        const one = a === null || a === undefined || a === '' ? null : num(a);
        const two = b === null || b === undefined || b === '' ? null : num(b);
        return { key, label, p1: one, p2: two, diff: one === null || two === null ? null : Math.round((two - one) * 100) / 100 }
      };
      return [
        build('resp', '响应速度', p1.resp_avg, p2.resp_avg),
        build('result', '处理结果', p1.result_avg, p2.result_avg),
        build('attitude', '服务态度', p1.attitude_avg, p2.attitude_avg)
      ]
    },
    evaluatedP1() {
      return num(((this.svc.review || []).find((r) => r.period_key === 'P1') || {}).evaluated_cnt)
    },
    evaluatedP2() {
      return num(((this.svc.review || []).find((r) => r.period_key === 'P2') || {}).evaluated_cnt)
    },
    evaluatedTotal() {
      return this.evaluatedP1 + this.evaluatedP2
    },
    pendingTotal() {
      return num(((this.svc.review || []).find((r) => r.period_key === 'P1') || {}).pending_cnt) +
        num(((this.svc.review || []).find((r) => r.period_key === 'P2') || {}).pending_cnt)
    },
    actionRows() {
      return (this.svc.action || []).map((row, index) => ({
        action_id: row.action_id,
        action_label: row.action_label,
        reply_cnt: num(row.reply_cnt),
        unbound_cnt: num(row.unbound_cnt),
        color: ACTION_COLORS[index % ACTION_COLORS.length]
      }))
    },
    unboundCount() {
      return (this.svc.reply || []).filter((row) => !row.ticket_no || row.ticket_no === '未绑定').length
    },
    detailRows() {
      let rows = this.svc.ticket || [];
      if (this.period !== 'all') rows = rows.filter((row) => row.period_key === this.period);
      if (this.statusFilter) rows = rows.filter((row) => row.status_id === this.statusFilter);
      if (this.typeFilter) rows = rows.filter((row) => row.type_id === this.typeFilter);
      return rows
    },
    pageRows() {
      const start = (this.page - 1) * PAGE_SIZE;
      return this.detailRows.slice(start, start + PAGE_SIZE)
    },
    drillPeriodLabel() {
      if (this.drillPeriod === 'P1') return 'P1 期'
      if (this.drillPeriod === 'P2') return 'P2 期'
      return '全部期次'
    },
    drillStatusRows() {
      return (this.svc.ticket || []).filter((row) => {
        if (row.status_id !== this.drillStatusId) return false
        if (this.drillPeriod && row.period_key !== this.drillPeriod) return false
        return true
      })
    },
    drillTypeRows() {
      return (this.svc.ticket || []).filter((row) =>
        row.type_id === this.drillTypeId && row.status_id === this.drillTypeStatusId)
    },
    drillActionRows() {
      return (this.svc.reply || [])
        .filter((row) => row.action_id === this.drillActionId)
        .map((row) => Object.assign({}, row, {
          ticket_no: row.ticket_no || '未绑定',
          reply_time_text: String(row.reply_time || '').replace('T', ' ').slice(0, 16)
        }))
    },
    drillReviewRows() {
      const key = this.drillReviewKey;
      return (this.svc.reviewDetail || []).filter((row) => {
        if (row.review_status !== '已评价') return false
        if (this.period !== 'all' && row.period_key !== this.period) return false
        if (!key) return true
        return num(row[key + '_score']) > 0
      })
    },
    latencyDrillRows() {
      const rows = (this.svc.ticket || []).filter((row) => {
        if (this.drillPeriod && row.period_key !== this.drillPeriod) return false
        return true
      });
      return rows.filter((row) => {
        const h = hours(row);
        if (this.latencyTab === 'valid') return h !== null && h >= 0
        return h === null || h < 0
      }).map((row) => Object.assign({}, row, {
        first_reply_text: String(row.first_reply_time || '').replace('T', ' ').slice(0, 16) || '无回复'
      }))
    },
    exportRows() {
      const k = this.kpi;
      const p1 = this.periodMap.P1 || {};
      const p2 = this.periodMap.P2 || {};
      const r1 = (this.svc.review || []).find((r) => r.period_key === 'P1') || {};
      const r2 = (this.svc.review || []).find((r) => r.period_key === 'P2') || {};
      return [
        { name: '工单量', p1: k.p1, p2: k.p2, diff: signed(k.p2 - k.p1), sample: this.totalTickets },
        { name: '待受理', p1: num(p1.pending_cnt), p2: num(p2.pending_cnt), diff: signed(num(p2.pending_cnt) - num(p1.pending_cnt)), sample: k.pending },
        { name: '待确认', p1: num(p1.confirm_cnt), p2: num(p2.confirm_cnt), diff: signed(num(p2.confirm_cnt) - num(p1.confirm_cnt)), sample: k.confirm },
        { name: '首回复均值(h)', p1: this.fmtHours(this.latency.p1.avg), p2: this.fmtHours(this.latency.p2.avg), diff: this.fmtDiff(this.latency.p2.avg === null || this.latency.p1.avg === null ? null : this.latency.p2.avg - this.latency.p1.avg), sample: this.latency.validTotal },
        { name: '响应评分', p1: this.fmtScore(r1.resp_avg), p2: this.fmtScore(r2.resp_avg), diff: this.fmtDiff(num(r2.resp_avg) - num(r1.resp_avg)), sample: this.evaluatedTotal },
        { name: '结果评分', p1: this.fmtScore(r1.result_avg), p2: this.fmtScore(r2.result_avg), diff: this.fmtDiff(num(r2.result_avg) - num(r1.result_avg)), sample: this.evaluatedTotal }
      ]
    }
  },
  watch: {
    period() {
      this.page = 1;
    },
    statusFilter() {
      this.page = 1;
    },
    typeFilter() {
      this.page = 1;
    },
    actionRows() {
      this.renderRing();
    }
  },
  mounted() {
    this.loadAll();
    window.addEventListener('resize', this.onResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.onResize);
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  },
  methods: {
    signed,
    async callService(url) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
      const body = res && res.data ? res.data : res;
      return (body && body.rows) || []
    },
    async loadAll() {
      const seq = ++this.seq;
      this.loading = true;
      this.loadError = '';
      try {
        const [period, status, matrix, action, reply, review, reviewDetail, ticket] = await Promise.all([
          this.callService(SERVICES.period),
          this.callService(SERVICES.status),
          this.callService(SERVICES.matrix),
          this.callService(SERVICES.action),
          this.callService(SERVICES.reply),
          this.callService(SERVICES.review),
          this.callService(SERVICES.reviewDetail),
          this.callService(SERVICES.ticket)
        ]);
        if (seq !== this.seq) return
        this.svc = { period, status, matrix, action, reply, review, reviewDetail, ticket };
        this.loading = false;
        this.$nextTick(this.renderRing);
      } catch (err) {
        if (seq !== this.seq) return
        this.loading = false;
        this.loadError = '数据服务未就绪：' + ((err && err.message) || '请稍后重试');
      }
    },
    barW(value) {
      const rows = this.statusRows || [];
      const max = Math.max(1, ...rows.map((row) => Math.max(num(row.p1), num(row.p2))));
      return Math.max(2, Math.round((num(value) / max) * 100))
    },
    latW(period) {
      const bucket = period === 'P1' ? this.latency.p1 : this.latency.p2;
      if (!bucket.avg) return 0
      return Math.max(2, Math.round((bucket.avg / this.latency.maxAvg) * 100))
    },
    fmtHours(value) {
      if (value === null || value === undefined || value === '') return '无'
      const n = Number(value);
      return Number.isFinite(n) ? n.toFixed(1) : '无'
    },
    fmtScore(value) {
      if (value === null || value === undefined || value === '') return '无评价'
      const n = Number(value);
      return Number.isFinite(n) ? n.toFixed(2) : '无评价'
    },
    fmtDiff(value) {
      if (value === null || value === undefined || value === '') return '不适用'
      const n = Number(value);
      if (!Number.isFinite(n)) return '不适用'
      return (n > 0 ? '+' : '') + n.toFixed(2)
    },
    replyHours(row) {
      const h = hours(row);
      return h === null ? null : h
    },
    cellValue(row, statusId) {
      return num(row.cells[statusId])
    },
    cellTone(value) {
      const n = num(value);
      if (n >= 3) return 'is-high'
      if (n === 2) return 'is-mid'
      if (n === 1) return 'is-low'
      return 'is-zero'
    },
    isCellPicked(typeId, statusId) {
      return this.typeFilter === typeId && this.drillTypeStatusId === statusId
    },
    statusIdOf(label) {
      const hit = (this.statusRows || []).find((row) => row.label === label);
      return hit ? hit.status_id : ''
    },
    statusLabelOf(id) {
      const hit = (this.statusRows || []).find((row) => row.status_id === id);
      return hit ? hit.label : id
    },
    typeLabelOf(id) {
      const hit = (this.matrixTypes || []).find((row) => row.type_id === id);
      return hit ? hit.type_label : id
    },
    pickKpi(card) {
      if (card.period) {
        this.period = this.period === card.period ? 'all' : card.period;
        return
      }
      const id = this.statusIdOf(card.status);
      this.statusFilter = this.statusFilter === id ? '' : id;
    },
    onPeriodTab() {
      this.page = 1;
    },
    onPage(value) {
      this.page = value;
    },
    clearFilters() {
      this.statusFilter = '';
      this.typeFilter = '';
      this.page = 1;
    },
    openStatusDrill(row) {
      if (!row) return
      this.drillStatusId = row.status_id;
      this.drillStatusLabel = row.label;
      this.drillPeriod = this.period === 'all' ? '' : this.period;
      this.statusFilter = this.statusFilter === row.status_id ? '' : row.status_id;
      if (!this.drillStatusRows.length && !this.statusFilter) return
      this.dlgStatus = true;
    },
    openLatency(period) {
      this.drillPeriod = this.period === 'all' ? period : this.period;
      this.latencyTab = 'valid';
      this.dlgLatency = true;
    },
    openTypeDrill(row, status) {
      this.drillTypeId = row.type_id;
      this.drillTypeLabel = row.type_label;
      this.drillTypeStatusId = status.status_id;
      this.drillTypeStatusLabel = status.label;
      this.typeFilter = this.typeFilter === row.type_id ? '' : row.type_id;
      this.dlgType = true;
    },
    openActionDrill(row) {
      this.drillActionId = row.action_id;
      this.drillActionLabel = row.action_label;
      this.dlgAction = true;
    },
    openReviewDrill(row) {
      this.drillReviewKey = row.key;
      this.drillReviewLabel = row.label;
      this.dlgReview = true;
    },
    goDispatch() {
      this.dlgType = false;
      const base = window.location.pathname.split('/dynamic/')[0];
      window.history.pushState({}, '', base + '/dynamic/lc_aftersale_ticket_jxc/ticket-dispatch');
      ElMessage.success('已切至工单分派处理台');
    },
    download() {
      const rows = this.exportRows;
      if (!rows.length) {
        ElMessage.warning('无可导出数据');
        return
      }
      const head = ['指标', 'P1', 'P2', '差', '有效样本'];
      const body = rows.map((row) => [row.name, row.p1, row.p2, row.diff, row.sample]);
      const csv = [head].concat(body)
        .map((cols) => cols.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(','))
        .join('\n');
      const name = 'service-board_双期对照_P1-20260901_P2.csv';
      if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
        window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
        this.dlgExport = false;
      } else {
        ElMessage.warning('下载组件未就绪，请稍后重试');
      }
    },
    renderRing() {
      const el = this.$refs.ringEl;
      if (!el) return
      if (!this.chart) this.chart = echarts.init(el);
      const rows = this.actionRows || [];
      this.chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}：{c} 条' },
        series: [{
          type: 'pie',
          radius: ['46%', '72%'],
          center: ['50%', '52%'],
          avoidLabelOverlap: true,
          label: { show: true, formatter: '{b}\n{c}', color: '#0B2A52', fontSize: 11 },
          labelLine: { length: 8, length2: 6 },
          itemStyle: { borderColor: '#FFFFFF', borderWidth: 2 },
          data: rows.map((row) => ({
            name: row.action_label,
            value: row.reply_cnt,
            itemStyle: { color: row.color }
          }))
        }]
      }, true);
      this.chart.resize();
    },
    onResize() {
      if (this.chart) this.chart.resize();
    }
  }
};

const _hoisted_1 = {
  class: "csb",
  "data-page-archetype": "A6"
};
const _hoisted_2 = {
  class: "csb-bar",
  "aria-label": "期次与口径工具条"
};
const _hoisted_3 = { class: "csb-tabs__label" };
const _hoisted_4 = { class: "csb-tabs__count" };
const _hoisted_5 = { class: "csb-chip csb-chip--sample" };
const _hoisted_6 = { class: "csb-asof" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["disabled"];
const _hoisted_9 = {
  class: "csb-kpi",
  "aria-label": "双期 KPI"
};
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "csb-kpi__tag" };
const _hoisted_12 = { class: "csb-kpi__label" };
const _hoisted_13 = { class: "csb-kpi__value" };
const _hoisted_14 = { class: "csb-kpi__foot" };
const _hoisted_15 = { class: "csb-kpi__delta" };
const _hoisted_16 = { class: "csb-kpi__delta-note" };
const _hoisted_17 = { class: "csb-kpi__delta-note" };
const _hoisted_18 = { class: "csb-grid" };
const _hoisted_19 = { class: "csb-col" };
const _hoisted_20 = {
  class: "csb-card",
  "aria-label": "状态双期对照"
};
const _hoisted_21 = { class: "csb-card__head" };
const _hoisted_22 = { class: "csb-legend" };
const _hoisted_23 = { class: "csb-legend__item csb-legend__item--p1" };
const _hoisted_24 = { class: "csb-legend__item csb-legend__item--p2" };
const _hoisted_25 = {
  key: 0,
  class: "csb-state csb-state--loading"
};
const _hoisted_26 = {
  key: 1,
  class: "csb-state csb-state--error"
};
const _hoisted_27 = {
  key: 2,
  class: "csb-cmp"
};
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "csb-cmp__label" };
const _hoisted_30 = { class: "csb-cmp__bars" };
const _hoisted_31 = {
  key: 3,
  class: "csb-state is-empty"
};
const _hoisted_32 = {
  class: "csb-card",
  "aria-label": "首回复时效对照"
};
const _hoisted_33 = { class: "csb-card__head" };
const _hoisted_34 = { class: "csb-sample" };
const _hoisted_35 = { class: "csb-lat" };
const _hoisted_36 = { class: "csb-lat__track" };
const _hoisted_37 = { class: "csb-lat__value" };
const _hoisted_38 = { class: "csb-lat__meta" };
const _hoisted_39 = { class: "csb-lat__track" };
const _hoisted_40 = { class: "csb-lat__value" };
const _hoisted_41 = { class: "csb-lat__meta" };
const _hoisted_42 = { class: "csb-lat__note" };
const _hoisted_43 = { class: "csb-flag csb-flag--warn" };
const _hoisted_44 = {
  key: 0,
  class: "csb-flag csb-flag--warn"
};
const _hoisted_45 = {
  class: "csb-card",
  "aria-label": "三维评分双期对照"
};
const _hoisted_46 = ["onClick"];
const _hoisted_47 = { class: "csb-score__name" };
const _hoisted_48 = { class: "csb-score__cell" };
const _hoisted_49 = { class: "csb-score__cell" };
const _hoisted_50 = { class: "csb-score__foot" };
const _hoisted_51 = { class: "csb-col" };
const _hoisted_52 = {
  class: "csb-card",
  "aria-label": "问题类型与状态交叉"
};
const _hoisted_53 = { class: "csb-card__head" };
const _hoisted_54 = ["onClick"];
const _hoisted_55 = {
  key: 1,
  class: "csb-state is-empty"
};
const _hoisted_56 = {
  class: "csb-card",
  "aria-label": "处理动作结构"
};
const _hoisted_57 = { class: "csb-ring" };
const _hoisted_58 = {
  ref: "ringEl",
  class: "csb-ring__chart"
};
const _hoisted_59 = { class: "csb-ring__legend" };
const _hoisted_60 = ["onClick"];
const _hoisted_61 = { class: "csb-ring__name" };
const _hoisted_62 = { class: "csb-ring__num" };
const _hoisted_63 = {
  key: 0,
  class: "csb-ring__item is-unbound"
};
const _hoisted_64 = { class: "csb-ring__num" };
const _hoisted_65 = {
  class: "csb-card csb-detail",
  "aria-label": "工单明细"
};
const _hoisted_66 = { class: "csb-card__head" };
const _hoisted_67 = { class: "csb-card__hint" };
const _hoisted_68 = { class: "csb-detail__foot" };
const _hoisted_69 = { class: "csb-dlg" };
const _hoisted_70 = { class: "csb-dlg__head" };
const _hoisted_71 = { class: "csb-chip" };
const _hoisted_72 = { class: "csb-chip" };
const _hoisted_73 = { class: "csb-dlg__cnt" };
const _hoisted_74 = { class: "csb-dlg" };
const _hoisted_75 = { class: "csb-dlg__head" };
const _hoisted_76 = { class: "csb-chip" };
const _hoisted_77 = { class: "csb-sample" };
const _hoisted_78 = { class: "csb-dlg" };
const _hoisted_79 = { class: "csb-dlg__head" };
const _hoisted_80 = { class: "csb-chip" };
const _hoisted_81 = { class: "csb-chip" };
const _hoisted_82 = { class: "csb-dlg__cnt" };
const _hoisted_83 = { class: "csb-dlg" };
const _hoisted_84 = { class: "csb-dlg__head" };
const _hoisted_85 = { class: "csb-chip" };
const _hoisted_86 = { class: "csb-dlg__cnt" };
const _hoisted_87 = { class: "csb-dlg" };
const _hoisted_88 = { class: "csb-dlg__head" };
const _hoisted_89 = { class: "csb-chip" };
const _hoisted_90 = { class: "csb-dlg__cnt" };
const _hoisted_91 = { class: "csb-chip" };
const _hoisted_92 = { class: "csb-dlg" };
const _hoisted_93 = { class: "csb-dlg__head" };
const _hoisted_94 = { class: "csb-dlg__cnt" };
const _hoisted_95 = ["disabled"];

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createVNode(_component_el_tabs, {
        modelValue: $data.period,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.period) = $event)),
        class: "csb-tabs",
        onTabChange: $options.onPeriodTab
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.periodTabs, (tab) => {
            return (openBlock(), createBlock(_component_el_tab_pane, {
              key: tab.key,
              name: tab.key
            }, {
              label: withCtx(() => [
                createElementVNode("span", _hoisted_3, [
                  createTextVNode(toDisplayString(tab.label), 1),
                  createElementVNode("em", _hoisted_4, toDisplayString(tab.cnt), 1)
                ])
              ]),
              _: 2
            }, 1032, ["name"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "onTabChange"]),
      _cache[20] || (_cache[20] = createElementVNode("span", { class: "csb-chip" }, "P1 < 2026-09-01 / P2 ≥ 2026-09-01", -1)),
      createElementVNode("span", _hoisted_5, "有效 " + toDisplayString($options.latency.validTotal) + "/" + toDisplayString($options.latency.totalTickets), 1),
      createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString($options.asOfText), 1),
      createElementVNode("button", {
        type: "button",
        class: "csb-btn",
        disabled: $data.loading,
        onClick: _cache[1] || (_cache[1] = (...args) => ($options.loadAll && $options.loadAll(...args)))
      }, toDisplayString($data.loading ? '刷新中' : '刷新'), 9, _hoisted_7),
      createElementVNode("button", {
        type: "button",
        class: "csb-btn csb-btn--primary",
        disabled: !$options.exportRows.length,
        onClick: _cache[2] || (_cache[2] = $event => ($data.dlgExport = true))
      }, " 导出双期对照表 ", 8, _hoisted_8)
    ]),
    createElementVNode("section", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (card) => {
        return (openBlock(), createElementBlock("button", {
          key: card.key,
          type: "button",
          class: normalizeClass(["csb-kpi__card", ['is-' + card.tone, { 'is-active': card.active }]]),
          onClick: $event => ($options.pickKpi(card))
        }, [
          createElementVNode("span", _hoisted_11, toDisplayString(card.tag), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_13, toDisplayString(card.value), 1),
          createElementVNode("span", _hoisted_14, toDisplayString(card.foot), 1)
        ], 10, _hoisted_10))
      }), 128)),
      createElementVNode("div", _hoisted_15, [
        _cache[21] || (_cache[21] = createElementVNode("span", { class: "csb-kpi__delta-label" }, "P2 比 P1 单量变化", -1)),
        createElementVNode("span", {
          class: normalizeClass(["csb-kpi__delta-value", $options.deltaTone])
        }, toDisplayString($options.deltaText), 3),
        createElementVNode("span", _hoisted_16, "基数 P1 " + toDisplayString($options.kpi.p1) + " 单，合计 " + toDisplayString($options.totalTickets) + " 单", 1),
        createElementVNode("span", _hoisted_17, toDisplayString($options.narrowText), 1)
      ])
    ]),
    createElementVNode("div", _hoisted_18, [
      createElementVNode("div", _hoisted_19, [
        createElementVNode("section", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            _cache[22] || (_cache[22] = createElementVNode("span", { class: "csb-card__title" }, "状态结构双期对照", -1)),
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "csb-card__hint" }, "条长按该期最大值归一，点条看该期该状态工单", -1)),
            ($data.statusFilter)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "csb-btn csb-btn--ghost",
                  onClick: _cache[3] || (_cache[3] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
                }, " 清除收窄 "))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_22, [
            createElementVNode("span", _hoisted_23, "P1 期 " + toDisplayString($options.kpi.p1) + " 单", 1),
            createElementVNode("span", _hoisted_24, "P2 期 " + toDisplayString($options.kpi.p2) + " 单", 1)
          ]),
          ($data.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_25, "加载双期数据…"))
            : ($data.loadError)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createTextVNode(toDisplayString($data.loadError) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "csb-btn csb-btn--ghost",
                    onClick: _cache[4] || (_cache[4] = (...args) => ($options.loadAll && $options.loadAll(...args)))
                  }, "重试")
                ]))
              : ($options.statusRows.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList($options.statusRows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.status_id,
                        class: normalizeClass(["csb-cmp__row", { 'is-selected': $data.statusFilter === row.status_id }]),
                        onClick: $event => ($options.openStatusDrill(row))
                      }, [
                        createElementVNode("span", _hoisted_29, [
                          createElementVNode("em", {
                            class: "csb-dot",
                            style: normalizeStyle({ background: row.color })
                          }, null, 4),
                          createTextVNode(toDisplayString(row.label), 1)
                        ]),
                        createElementVNode("span", _hoisted_30, [
                          createElementVNode("span", {
                            class: "csb-cmp__bar csb-cmp__bar--p1",
                            style: normalizeStyle({ width: $options.barW(row.p1) + '%' })
                          }, [
                            createElementVNode("em", null, "P1 " + toDisplayString(row.p1), 1)
                          ], 4),
                          createElementVNode("span", {
                            class: "csb-cmp__bar csb-cmp__bar--p2",
                            style: normalizeStyle({ width: $options.barW(row.p2) + '%' })
                          }, [
                            createElementVNode("em", null, "P2 " + toDisplayString(row.p2), 1)
                          ], 4)
                        ]),
                        createElementVNode("span", {
                          class: normalizeClass(["csb-cmp__diff", row.diff > 0 ? 'is-up' : row.diff < 0 ? 'is-down' : 'is-flat'])
                        }, toDisplayString($options.signed(row.diff)), 3)
                      ], 10, _hoisted_28))
                    }), 128))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_31, "当前口径没有工单"))
        ]),
        createElementVNode("section", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "csb-card__title" }, "首回复时延双期对照", -1)),
            createElementVNode("span", _hoisted_34, "有效 " + toDisplayString($options.latency.validTotal) + "/" + toDisplayString($options.latency.totalTickets), 1),
            _cache[25] || (_cache[25] = createElementVNode("span", { class: "csb-card__hint" }, "口径 = 该单 MIN(reply_time) 减 create_time，负值整单剔除", -1))
          ]),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("button", {
              type: "button",
              class: "csb-lat__row",
              onClick: _cache[5] || (_cache[5] = $event => ($options.openLatency('P1')))
            }, [
              _cache[26] || (_cache[26] = createElementVNode("span", { class: "csb-lat__period" }, "P1", -1)),
              createElementVNode("span", _hoisted_36, [
                createElementVNode("span", {
                  class: "csb-lat__fill csb-lat__fill--p1",
                  style: normalizeStyle({ width: $options.latW('P1') + '%' })
                }, null, 4)
              ]),
              createElementVNode("span", _hoisted_37, toDisplayString($options.fmtHours($options.latency.p1.avg)) + " h", 1),
              createElementVNode("span", _hoisted_38, toDisplayString($options.latency.p1.valid) + " 条有效", 1)
            ]),
            createElementVNode("button", {
              type: "button",
              class: "csb-lat__row",
              onClick: _cache[6] || (_cache[6] = $event => ($options.openLatency('P2')))
            }, [
              _cache[27] || (_cache[27] = createElementVNode("span", { class: "csb-lat__period" }, "P2", -1)),
              createElementVNode("span", _hoisted_39, [
                createElementVNode("span", {
                  class: "csb-lat__fill csb-lat__fill--p2",
                  style: normalizeStyle({ width: $options.latW('P2') + '%' })
                }, null, 4)
              ]),
              createElementVNode("span", _hoisted_40, toDisplayString($options.fmtHours($options.latency.p2.avg)) + " h", 1),
              createElementVNode("span", _hoisted_41, toDisplayString($options.latency.p2.valid) + " 条有效", 1)
            ])
          ]),
          createElementVNode("div", _hoisted_42, [
            createElementVNode("span", _hoisted_43, toDisplayString($options.latency.negTickets) + " 单因首回复早于工单被剔除，未入样", 1),
            _cache[28] || (_cache[28] = createElementVNode("span", { class: "csb-flag" }, "仅列数值与样本量，不判定改善或恶化", -1)),
            ($options.latency.underpowered)
              ? (openBlock(), createElementBlock("span", _hoisted_44, "样本不足，仅供参考"))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("section", _hoisted_45, [
          _cache[29] || (_cache[29] = createElementVNode("div", { class: "csb-card__head" }, [
            createElementVNode("span", { class: "csb-card__title" }, "满意度三维双期对照"),
            createElementVNode("span", { class: "csb-card__hint" }, "均值只算已评价 24 条")
          ], -1)),
          _cache[30] || (_cache[30] = createElementVNode("div", { class: "csb-score__head" }, [
            createElementVNode("span", null, "维度"),
            createElementVNode("span", null, "P1"),
            createElementVNode("span", null, "P2"),
            createElementVNode("span", null, "差")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.reviewRows, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: row.key,
              type: "button",
              class: "csb-score__row",
              onClick: $event => ($options.openReviewDrill(row))
            }, [
              createElementVNode("span", _hoisted_47, toDisplayString(row.label), 1),
              createElementVNode("span", _hoisted_48, toDisplayString($options.fmtScore(row.p1)), 1),
              createElementVNode("span", _hoisted_49, toDisplayString($options.fmtScore(row.p2)), 1),
              createElementVNode("span", {
                class: normalizeClass(["csb-score__diff", row.diff > 0 ? 'is-up' : row.diff < 0 ? 'is-down' : 'is-flat'])
              }, toDisplayString($options.fmtDiff(row.diff)), 3)
            ], 8, _hoisted_46))
          }), 128)),
          createElementVNode("div", _hoisted_50, " 已评价 " + toDisplayString($options.evaluatedTotal) + " 条（P1 " + toDisplayString($options.evaluatedP1) + " / P2 " + toDisplayString($options.evaluatedP2) + "），待评价 " + toDisplayString($options.pendingTotal) + " 条不计入 ", 1)
        ])
      ]),
      createElementVNode("div", _hoisted_51, [
        createElementVNode("section", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "csb-card__title" }, "问题类型 × 状态交叉", -1)),
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "csb-card__hint" }, "点单元格看该类型该状态工单", -1)),
            ($data.typeFilter)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "csb-btn csb-btn--ghost",
                  onClick: _cache[7] || (_cache[7] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
                }, " 清除收窄 "))
              : createCommentVNode("", true)
          ]),
          ($options.matrixTypes.length)
            ? (openBlock(), createBlock(_component_el_table, {
                key: 0,
                data: $options.matrixTypes,
                size: "small",
                class: "csb-matrix",
                "row-key": "type_id",
                "empty-text": '当前口径没有工单'
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "type_label",
                    label: "问题类型",
                    "min-width": "96",
                    fixed: ""
                  }),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.matrixStatuses, (st) => {
                    return (openBlock(), createBlock(_component_el_table_column, {
                      key: st.status_id,
                      label: st.label,
                      width: "72",
                      align: "center"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["csb-cell", [$options.cellTone(scope.row.cells[st.status_id]), { 'is-active': $options.isCellPicked(scope.row.type_id, st.status_id) }]]),
                          onClick: $event => ($options.openTypeDrill(scope.row, st))
                        }, toDisplayString($options.cellValue(scope.row, st.status_id)), 11, _hoisted_54)
                      ]),
                      _: 2
                    }, 1032, ["label"]))
                  }), 128)),
                  createVNode(_component_el_table_column, {
                    label: "合计",
                    width: "64",
                    align: "right"
                  }, {
                    default: withCtx((scope) => [
                      createTextVNode(toDisplayString(scope.row.total), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"]))
            : (openBlock(), createElementBlock("div", _hoisted_55, "当前口径没有工单"))
        ]),
        createElementVNode("section", _hoisted_56, [
          _cache[35] || (_cache[35] = createElementVNode("div", { class: "csb-card__head" }, [
            createElementVNode("span", { class: "csb-card__title" }, "处理动作结构（回复 60 条）"),
            createElementVNode("span", { class: "csb-card__hint" }, "点扇区或图例看该动作回复")
          ], -1)),
          createElementVNode("div", _hoisted_57, [
            createElementVNode("div", _hoisted_58, null, 512),
            createElementVNode("ul", _hoisted_59, [
              (openBlock(true), createElementBlock(Fragment, null, renderList($options.actionRows, (row) => {
                return (openBlock(), createElementBlock("li", {
                  key: row.action_id,
                  class: normalizeClass(["csb-ring__item", { 'is-selected': $data.drillActionId === row.action_id }]),
                  onClick: $event => ($options.openActionDrill(row))
                }, [
                  createElementVNode("em", {
                    class: "csb-dot",
                    style: normalizeStyle({ background: row.color })
                  }, null, 4),
                  createElementVNode("span", _hoisted_61, toDisplayString(row.action_label), 1),
                  createElementVNode("span", _hoisted_62, toDisplayString(row.reply_cnt), 1)
                ], 10, _hoisted_60))
              }), 128)),
              ($options.unboundCount > 0)
                ? (openBlock(), createElementBlock("li", _hoisted_63, [
                    _cache[33] || (_cache[33] = createElementVNode("em", {
                      class: "csb-dot",
                      style: { background: '#C24B4B' }
                    }, null, -1)),
                    _cache[34] || (_cache[34] = createElementVNode("span", { class: "csb-ring__name" }, "未绑定工单", -1)),
                    createElementVNode("span", _hoisted_64, toDisplayString($options.unboundCount), 1)
                  ]))
                : createCommentVNode("", true)
            ])
          ])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_65, [
      createElementVNode("div", _hoisted_66, [
        _cache[36] || (_cache[36] = createElementVNode("span", { class: "csb-card__title" }, "工单明细", -1)),
        createElementVNode("span", _hoisted_67, toDisplayString($options.detailRows.length) + " 条 · 每页 10 条 · 按创建时间倒序", 1),
        ($data.statusFilter || $data.typeFilter)
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              type: "button",
              class: "csb-btn csb-btn--ghost",
              onClick: _cache[8] || (_cache[8] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
            }, " 清除收窄 "))
          : createCommentVNode("", true)
      ]),
      createVNode(_component_el_table, {
        data: $options.pageRows,
        size: "small",
        class: "csb-table",
        "empty-text": '当前口径没有工单'
      }, {
        default: withCtx(() => [
          createVNode(_component_el_table_column, {
            prop: "ticket_no",
            label: "单号",
            "min-width": "150",
            "show-overflow-tooltip": ""
          }),
          createVNode(_component_el_table_column, {
            prop: "period_key",
            label: "期次",
            width: "64"
          }),
          createVNode(_component_el_table_column, {
            prop: "type_label",
            label: "问题类型",
            width: "96"
          }),
          createVNode(_component_el_table_column, {
            prop: "status_label",
            label: "状态",
            width: "82"
          }),
          createVNode(_component_el_table_column, {
            prop: "create_time_text",
            label: "创建时间",
            width: "128"
          }),
          createVNode(_component_el_table_column, {
            label: "首回复(h)",
            width: "90",
            align: "right"
          }, {
            default: withCtx((scope) => [
              createTextVNode(toDisplayString($options.fmtHours($options.replyHours(scope.row))), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            prop: "accept_user",
            label: "受理人",
            width: "76"
          })
        ]),
        _: 1
      }, 8, ["data"]),
      createElementVNode("div", _hoisted_68, [
        createVNode(_component_el_pagination, {
          "current-page": $data.page,
          "page-size": $data.PAGE_SIZE,
          total: $options.detailRows.length,
          layout: "total, prev, pager, next",
          small: "",
          onCurrentChange: $options.onPage
        }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgStatus,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => (($data.dlgStatus) = $event)),
      title: "状态工单清单",
      width: "80%",
      top: "9vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_69, [
          createElementVNode("div", _hoisted_70, [
            createElementVNode("span", _hoisted_71, toDisplayString($data.drillStatusLabel), 1),
            createElementVNode("span", _hoisted_72, toDisplayString($options.drillPeriodLabel), 1),
            createElementVNode("span", _hoisted_73, toDisplayString($options.drillStatusRows.length) + " 条", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.drillStatusRows,
            size: "small",
            "empty-text": '该状态在该期没有工单'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "ticket_no",
                label: "单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "type_label",
                label: "问题类型",
                width: "96"
              }),
              createVNode(_component_el_table_column, {
                prop: "status_label",
                label: "状态",
                width: "82"
              }),
              createVNode(_component_el_table_column, {
                prop: "create_time_text",
                label: "创建时间",
                width: "128"
              }),
              createVNode(_component_el_table_column, {
                prop: "accept_user",
                label: "受理人",
                width: "80"
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgLatency,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => (($data.dlgLatency) = $event)),
      title: "首回复时效样本",
      width: "82%",
      top: "9vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_74, [
          createElementVNode("div", _hoisted_75, [
            createElementVNode("span", _hoisted_76, toDisplayString($options.drillPeriodLabel), 1),
            createElementVNode("span", _hoisted_77, "有效 " + toDisplayString($options.latency.validTotal) + "/" + toDisplayString($options.latency.totalTickets), 1),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["csb-btn", { 'is-on': $data.latencyTab === 'valid' }]),
              onClick: _cache[10] || (_cache[10] = $event => ($data.latencyTab = 'valid'))
            }, " 有效样本 " + toDisplayString($options.latency.validTotal), 3),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["csb-btn", { 'is-on': $data.latencyTab === 'excluded' }]),
              onClick: _cache[11] || (_cache[11] = $event => ($data.latencyTab = 'excluded'))
            }, " 未入样 " + toDisplayString($options.latency.negTickets), 3)
          ]),
          createVNode(_component_el_table, {
            data: $options.latencyDrillRows,
            size: "small",
            "empty-text": '该期没有样本'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "ticket_no",
                label: "单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "period_key",
                label: "期次",
                width: "64"
              }),
              createVNode(_component_el_table_column, {
                prop: "create_time_text",
                label: "工单创建",
                width: "128"
              }),
              createVNode(_component_el_table_column, {
                prop: "first_reply_text",
                label: "首回复时间",
                width: "128"
              }),
              createVNode(_component_el_table_column, {
                label: "时延(h)",
                width: "92",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString($options.fmtHours($options.replyHours(scope.row))), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "入样",
                width: "80"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass($options.replyHours(scope.row) >= 0 ? 'csb-tag is-ok' : 'csb-tag is-bad')
                  }, toDisplayString($options.replyHours(scope.row) >= 0 ? '有效' : '负值剔除'), 3)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgType,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => (($data.dlgType) = $event)),
      title: "类型工单清单",
      width: "80%",
      top: "9vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_78, [
          createElementVNode("div", _hoisted_79, [
            createElementVNode("span", _hoisted_80, toDisplayString($data.drillTypeLabel), 1),
            createElementVNode("span", _hoisted_81, toDisplayString($data.drillTypeStatusLabel), 1),
            createElementVNode("span", _hoisted_82, toDisplayString($options.drillTypeRows.length) + " 条", 1),
            createElementVNode("button", {
              type: "button",
              class: "csb-btn",
              onClick: _cache[13] || (_cache[13] = (...args) => ($options.goDispatch && $options.goDispatch(...args)))
            }, "去工单分派处理台")
          ]),
          createVNode(_component_el_table, {
            data: $options.drillTypeRows,
            size: "small",
            "empty-text": '该单元格没有工单'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "ticket_no",
                label: "单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "period_key",
                label: "期次",
                width: "64"
              }),
              createVNode(_component_el_table_column, {
                prop: "status_label",
                label: "状态",
                width: "82"
              }),
              createVNode(_component_el_table_column, {
                prop: "create_time_text",
                label: "创建时间",
                width: "128"
              }),
              createVNode(_component_el_table_column, {
                prop: "handle_result",
                label: "处理结论",
                "min-width": "200",
                "show-overflow-tooltip": ""
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgAction,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => (($data.dlgAction) = $event)),
      title: "动作回复清单",
      width: "82%",
      top: "9vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_83, [
          createElementVNode("div", _hoisted_84, [
            createElementVNode("span", _hoisted_85, toDisplayString($data.drillActionLabel), 1),
            createElementVNode("span", _hoisted_86, toDisplayString($options.drillActionRows.length) + " 条回复", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.drillActionRows,
            size: "small",
            "empty-text": '该动作没有回复'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "ticket_no",
                label: "反查工单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "reply_time_text",
                label: "回复时间",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "reply_user",
                label: "回复人",
                width: "80"
              }),
              createVNode(_component_el_table_column, {
                prop: "reply_content",
                label: "回复内容",
                "min-width": "240",
                "show-overflow-tooltip": ""
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgReview,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => (($data.dlgReview) = $event)),
      title: "评分明细",
      width: "80%",
      top: "9vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          createElementVNode("div", _hoisted_88, [
            createElementVNode("span", _hoisted_89, toDisplayString($data.drillReviewLabel), 1),
            createElementVNode("span", _hoisted_90, toDisplayString($options.drillReviewRows.length) + " 条已评价", 1),
            createElementVNode("span", _hoisted_91, "待评价 " + toDisplayString($options.pendingTotal) + " 条不计入均值", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.drillReviewRows,
            size: "small",
            "empty-text": '该维度没有已评价记录'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "ticket_no",
                label: "工单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "period_key",
                label: "期次",
                width: "64"
              }),
              createVNode(_component_el_table_column, {
                prop: "resp_score",
                label: "响应",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "result_score",
                label: "结果",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "attitude_score",
                label: "态度",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "review_content",
                label: "评价内容",
                "min-width": "240",
                "show-overflow-tooltip": ""
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgExport,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => (($data.dlgExport) = $event)),
      title: "导出双期对照表",
      width: "62%",
      top: "12vh"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "csb-btn",
          onClick: _cache[17] || (_cache[17] = $event => ($data.dlgExport = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "csb-btn csb-btn--primary",
          disabled: !$options.exportRows.length,
          onClick: _cache[18] || (_cache[18] = (...args) => ($options.download && $options.download(...args)))
        }, " 下载 CSV ", 8, _hoisted_95)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          createElementVNode("div", _hoisted_93, [
            _cache[37] || (_cache[37] = createElementVNode("span", { class: "csb-chip" }, "P1 < 2026-09-01", -1)),
            _cache[38] || (_cache[38] = createElementVNode("span", { class: "csb-chip" }, "P2 ≥ 2026-09-01", -1)),
            createElementVNode("span", _hoisted_94, toDisplayString($options.exportRows.length) + " 行 × 5 列", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.exportRows,
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "name",
                label: "指标",
                "min-width": "120"
              }),
              createVNode(_component_el_table_column, {
                prop: "p1",
                label: "P1",
                width: "88",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "p2",
                label: "P2",
                width: "88",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "diff",
                label: "差",
                width: "80",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "sample",
                label: "有效样本",
                width: "96",
                align: "right"
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-989a1294"]]);

export { Page, Page as default };
