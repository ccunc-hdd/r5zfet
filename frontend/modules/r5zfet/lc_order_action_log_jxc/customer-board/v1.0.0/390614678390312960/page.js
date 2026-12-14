const { resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  kpi: '/api/lc/data-service/customerboard_kpi',
  types: '/api/lc/data-service/customerboard_types',
  diff: '/api/lc/data-service/customerboard_diff',
  channel: '/api/lc/data-service/customerboard_channel',
  funnel: '/api/lc/data-service/customerboard_funnel',
  drill: '/api/lc/data-service/customerboard_drill',
  export: '/api/lc/data-service/customerboard_export'
};

const PAGE_SIZE = 10;
const SUBMIT_ID = '390602160129314816';
const CANCEL_ID = '390602160171257856';
const BROWSE_ID = '390602160016068608';

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function money(v) {
  return num(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function signed(v) {
  const n = num(v);
  return n > 0 ? '+' + n : String(n);
}
function diffTone(v) {
  const n = num(v);
  if (n > 0) return 'is-pos';
  if (n < 0) return 'is-neg';
  return 'is-flat';
}

const _sfc_main = {
  name: 'CustomerBoard',
  data() {
    return {
      PAGE_SIZE,
      channel: 'all',
      half: '',
      selectedType: '',
      selectedStage: '',
      page: 1,
      drillPage: 1,
      dlgType: false,
      dlgStage: false,
      dlgExport: false,
      loading: true,
      loadError: '',
      seq: 0,
      svc: { kpi: {}, types: [], diff: [], channel: [], funnel: [], export: [] },
      drillRows: [],
      charts: { funnel: null }
    };
  },
  computed: {
    channelTabs() {
      const map = {};
      (this.svc.channel || []).forEach((row) => {
        map[row.channel_key] = { key: row.channel_key, label: row.channel_label, cnt: num(row.total_cnt) };
      });
      return ['all', 'pc', 'mobile'].map((key) => map[key] || {
        key,
        label: key === 'all' ? '全部' : key === 'pc' ? 'PC' : '手机',
        cnt: 0
      });
    },
    channelLabel() {
      const hit = this.channelTabs.find((t) => t.key === this.channel);
      return hit ? hit.label : '全部';
    },
    scopeRows() {
      if (this.channel === 'all') return this.drillRows;
      return this.drillRows.filter((r) => (this.channel === 'pc' ? r.source_channel === 'PC' : r.source_channel !== 'PC'));
    },
    kpi() {
      if (this.channel === 'all' && this.svc.kpi && this.svc.kpi.total_cnt !== undefined) return this.svc.kpi;
      return this.computeKpi(this.scopeRows);
    },
    typeRows() {
      if (this.channel === 'all' && (this.svc.types || []).length) return this.svc.types;
      return this.computeTypes(this.scopeRows);
    },
    diffRows() {
      if (this.channel === 'all' && (this.svc.diff || []).length) return this.svc.diff;
      return this.computeDiff(this.typeRows, this.scopeRows);
    },
    funnelRows() {
      if (this.channel === 'all' && (this.svc.funnel || []).length) return this.svc.funnel;
      return this.computeFunnel(this.scopeRows);
    },
    exportRows() {
      if (this.channel === 'all' && (this.svc.export || []).length) return this.svc.export;
      return this.computeExport(this.scopeRows);
    },
    asOfText() {
      return (this.kpi && this.kpi.as_of) || '今日';
    },
    deltaTone() {
      return diffTone(this.kpi.delta_cnt);
    },
    kpiCards() {
      const k = this.kpi || {};
      return [
        { key: 'h1c', half: 'H1', label: '操作条数', value: num(k.h1_cnt), sub: '单量 ' + num(k.h1_ord) },
        { key: 'h1o', half: 'H1', label: '去重单量', value: num(k.h1_ord), sub: '类型 ' + num(k.h1_types) + ' 类' },
        { key: 'h1t', half: 'H1', label: '操作类型数', value: num(k.h1_types), sub: '共 5 类口径' },
        { key: 'h2c', half: 'H2', label: '操作条数', value: num(k.h2_cnt), sub: '单量 ' + num(k.h2_ord) },
        { key: 'h2o', half: 'H2', label: '去重单量', value: num(k.h2_ord), sub: '类型 ' + num(k.h2_types) + ' 类' },
        { key: 'h2t', half: 'H2', label: '操作类型数', value: num(k.h2_types), sub: '共 5 类口径' }
      ];
    },
    maxBar() {
      const rows = this.typeRows || [];
      const h1 = Math.max(1, ...rows.map((r) => num(r.h1_cnt)));
      const h2 = Math.max(1, ...rows.map((r) => num(r.h2_cnt)));
      return { h1, h2 };
    },
    detailRows() {
      let rows = this.scopeRows;
      if (this.half) rows = rows.filter((r) => r.half_key === this.half);
      if (this.selectedType) rows = rows.filter((r) => r.action_id === this.selectedType);
      return rows;
    },
    pageRows() {
      const start = (this.page - 1) * PAGE_SIZE;
      return this.detailRows.slice(start, start + PAGE_SIZE);
    },
    pickedRows() {
      let rows = this.scopeRows;
      if (this.half) rows = rows.filter((r) => r.half_key === this.half);
      if (this.selectedType) rows = rows.filter((r) => r.action_id === this.selectedType);
      return rows;
    },
    drillPageRows() {
      const start = (this.drillPage - 1) * PAGE_SIZE;
      return this.pickedRows.slice(start, start + PAGE_SIZE);
    },
    drillLabel() {
      const hit = (this.typeRows || []).find((r) => r.action_id === this.selectedType);
      return hit ? hit.action_label : '全部类型';
    },
    stageLabel() {
      const hit = (this.funnelRows || []).find((r) => r.stage_key === this.selectedStage);
      return hit ? hit.stage_label : '全部';
    },
    stageRows() {
      const key = this.selectedStage;
      const rows = this.channel === 'all' ? this.drillRows : this.scopeRows;
      const submitIds = new Set(rows.filter((r) => r.action_id === SUBMIT_ID).map((r) => r.cust_order_no));
      const cancelIds = new Set(rows.filter((r) => r.action_id === CANCEL_ID).map((r) => r.cust_order_no));
      let picked = [];
      if (key === 'submit') picked = rows.filter((r) => r.action_id === SUBMIT_ID);
      else if (key === 'cancel') picked = rows.filter((r) => r.action_id === CANCEL_ID);
      else if (key === 'both') picked = rows.filter((r) => submitIds.has(r.cust_order_no) && cancelIds.has(r.cust_order_no));
      else if (key === 'browse_only') {
        picked = rows.filter((r) => r.action_id === BROWSE_ID && !submitIds.has(r.cust_order_no));
      } else picked = rows.slice();
      const seen = {};
      const out = [];
      picked.forEach((r) => {
        if (seen[r.cust_order_no]) return;
        seen[r.cust_order_no] = 1;
        out.push(r);
      });
      return out;
    }
  },
  watch: {
    channel() {
      this.page = 1;
      this.drillPage = 1;
    },
    half() {
      this.page = 1;
      this.drillPage = 1;
    },
    selectedType() {
      this.page = 1;
      this.drillPage = 1;
    },
    funnelRows() {
      this.renderFunnel();
    }
  },
  mounted() {
    this.loadAll();
    window.addEventListener('resize', this.onResize);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.onResize);
    if (this.charts.funnel) {
      this.charts.funnel.dispose();
      this.charts.funnel = null;
    }
  },
  methods: {
    num,
    money,
    signed,
    diffTone,
    barW(value, half) {
      const max = this.maxBar[half] || 1;
      return Math.max(2, Math.round((num(value) / max) * 100));
    },
    diffRowClass({ row }) {
      return this.selectedType === row.action_id ? 'is-selected' : '';
    },
    async callService(url) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
      const body = res && res.data ? res.data : res;
      return (body && body.rows) || [];
    },
    async loadAll() {
      const seq = ++this.seq;
      this.loading = true;
      this.loadError = '';
      try {
        const [kpi, types, diff, channel, funnel, drill, exportRows] = await Promise.all([
          this.callService(SERVICES.kpi),
          this.callService(SERVICES.types),
          this.callService(SERVICES.diff),
          this.callService(SERVICES.channel),
          this.callService(SERVICES.funnel),
          this.callService(SERVICES.drill),
          this.callService(SERVICES.export)
        ]);
        if (seq !== this.seq) return;
        this.svc = {
          kpi: kpi[0] || {},
          types,
          diff,
          channel,
          funnel,
          export: exportRows
        };
        this.drillRows = drill;
        this.loading = false;
        this.$nextTick(this.renderFunnel);
      } catch (err) {
        if (seq !== this.seq) return;
        this.loading = false;
        this.loadError = '数据服务未就绪：' + ((err && err.message) || '请稍后重试');
      }
    },
    computeKpi(rows) {
      const h1 = rows.filter((r) => r.half_key === 'H1');
      const h2 = rows.filter((r) => r.half_key === 'H2');
      const orders = (list) => new Set(list.map((r) => r.cust_order_no)).size;
      const types = (list) => new Set(list.map((r) => r.action_id)).size;
      const times = rows.map((r) => r.action_time).filter(Boolean).sort();
      return {
        total_cnt: rows.length,
        h1_cnt: h1.length,
        h1_ord: orders(h1),
        h1_types: types(h1),
        h2_cnt: h2.length,
        h2_ord: orders(h2),
        h2_types: types(h2),
        base_ord: new Set(rows.map((r) => r.cust_order_no)).size,
        delta_cnt: h2.length - h1.length,
        delta_rate: h1.length ? Math.round(((h2.length - h1.length) / h1.length) * 1000) / 10 : null,
        as_of: times.length ? times[times.length - 1].slice(0, 10) : ''
      };
    },
    computeTypes(rows) {
      const map = {};
      rows.forEach((r) => {
        const key = r.action_id;
        if (!map[key]) {
          map[key] = {
            action_id: key,
            action_label: r.action_label,
            h1_cnt: 0,
            h2_cnt: 0,
            diff_cnt: 0,
            pc_cnt: 0,
            mobile_cnt: 0,
            h1_pc: 0,
            h1_mobile: 0,
            h2_pc: 0,
            h2_mobile: 0,
            ords: {}
          };
        }
        const hit = map[key];
        const isPc = r.source_channel === 'PC';
        if (r.half_key === 'H1') {
          hit.h1_cnt += 1;
          if (isPc) hit.h1_pc += 1;
          else hit.h1_mobile += 1;
        } else {
          hit.h2_cnt += 1;
          if (isPc) hit.h2_pc += 1;
          else hit.h2_mobile += 1;
        }
        if (isPc) hit.pc_cnt += 1;
        else hit.mobile_cnt += 1;
        hit.ords[r.cust_order_no] = 1;
      });
      return Object.keys(map).map((key) => {
        const hit = map[key];
        hit.diff_cnt = hit.h2_cnt - hit.h1_cnt;
        hit.ord_cnt = Object.keys(hit.ords).length;
        delete hit.ords;
        return hit;
      }).sort((a, b) => a.action_label.localeCompare(b.action_label));
    },
    computeDiff(types, rows) {
      const total = types.reduce((sum, r) => sum + Math.abs(num(r.diff_cnt)), 0) || 1;
      const ordered = types.slice().sort((a, b) => Math.abs(num(b.diff_cnt)) - Math.abs(num(a.diff_cnt)));
      return ordered.map((row, index) => ({
        rank_no: index + 1,
        action_id: row.action_id,
        action_label: row.action_label,
        h1_cnt: num(row.h1_cnt),
        h2_cnt: num(row.h2_cnt),
        diff_cnt: num(row.diff_cnt),
        ord_cnt: num(row.ord_cnt),
        h1_ord: num(row.h1_ord),
        h2_ord: num(row.h2_ord),
        abs_share: Math.round((Math.abs(num(row.diff_cnt)) / total) * 1000) / 10
      }));
    },
    computeFunnel(rows) {
      const ids = (list) => new Set(list.map((r) => r.cust_order_no));
      const submit = ids(rows.filter((r) => r.action_id === SUBMIT_ID));
      const cancel = ids(rows.filter((r) => r.action_id === CANCEL_ID));
      const browse = ids(rows.filter((r) => r.action_id === BROWSE_ID));
      let both = 0;
      submit.forEach((id) => { if (cancel.has(id)) both += 1; });
      let browseOnly = 0;
      browse.forEach((id) => { if (!submit.has(id)) browseOnly += 1; });
      const base = ids(rows).size;
      return [
        { stage_key: 'submit', stage_label: '提交订货', order_cnt: submit.size, stage_note: '已提交订货的去重订单', base_ord: base },
        { stage_key: 'cancel', stage_label: '取消订货', order_cnt: cancel.size, stage_note: '已发起取消的去重订单', base_ord: base },
        { stage_key: 'both', stage_label: '先提交后取消', order_cnt: both, stage_note: '提交与取消的交集', base_ord: base },
        { stage_key: 'browse_only', stage_label: '仅浏览未提交', order_cnt: browseOnly, stage_note: '只看过商品、从未提交', base_ord: base }
      ];
    },
    computeExport(rows) {
      return this.computeTypes(rows).map((row) => ({
        action_label: row.action_label,
        h1_cnt: row.h1_cnt,
        h2_cnt: row.h2_cnt,
        diff_cnt: row.diff_cnt,
        pc_cnt: row.pc_cnt,
        mobile_cnt: row.mobile_cnt,
        ord_cnt: row.ord_cnt
      }));
    },
    onChannel() {
      this.selectedStage = '';
      this.page = 1;
      this.drillPage = 1;
    },
    onPage(value) {
      this.page = value;
    },
    onDrillPage(value) {
      this.drillPage = value;
    },
    pickHalf(half) {
      this.half = this.half === half ? '' : half;
    },
    pickType(row) {
      if (!row || !row.action_id) return;
      this.selectedType = this.selectedType === row.action_id ? '' : row.action_id;
      if (this.selectedType) {
        this.drillPage = 1;
        this.dlgType = true;
      }
    },
    pickStage(stage) {
      if (!stage || !num(stage.order_cnt)) return;
      this.selectedStage = stage.stage_key;
      this.dlgStage = true;
    },
    clearFilters() {
      this.half = '';
      this.selectedType = '';
      this.page = 1;
    },
    openExport() {
      this.dlgExport = true;
    },
    download() {
      const head = ['类型', 'H1', 'H2', '差异', 'PC', '手机'];
      const body = this.exportRows.map((row) => [
        row.action_label,
        num(row.h1_cnt),
        num(row.h2_cnt),
        signed(row.diff_cnt),
        num(row.pc_cnt),
        num(row.mobile_cnt)
      ]);
      const csv = [head].concat(body).map((cols) => cols.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
      const name = 'customer-board_双期矩阵_H1-H2_' + this.channelLabel + '.csv';
      if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
        window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
        this.dlgExport = false;
      } else {
        ElMessage.warning('下载组件未就绪，请稍后重试');
      }
    },
    renderFunnel() {
      const el = this.$refs.funnelEl;
      if (!el) return;
      if (!this.charts.funnel) this.charts.funnel = echarts.init(el);
      const rows = this.funnelRows || [];
      this.charts.funnel.setOption({
        tooltip: { trigger: 'item', formatter: '{b}：{c} 单' },
        series: [{
          type: 'funnel',
          sort: 'none',
          left: '8%',
          right: '8%',
          top: 8,
          bottom: 8,
          minSize: '28%',
          maxSize: '100%',
          label: { show: true, position: 'inside', formatter: '{b} {c}', color: '#0B2A52', fontSize: 12 },
          itemStyle: { borderColor: '#FFFFFF', borderWidth: 2 },
          data: rows.map((row) => ({
            name: row.stage_label,
            value: num(row.order_cnt),
            itemStyle: {
              color: row.stage_key === 'browse_only' ? '#D98A1F'
                : row.stage_key === 'both' ? '#C24B4B'
                  : row.stage_key === 'cancel' ? '#8FA9C8' : '#24548F'
            }
          }))
        }]
      }, true);
      this.charts.funnel.resize();
    },
    onResize() {
      if (this.charts.funnel) this.charts.funnel.resize();
    }
  }
};

const _hoisted_1 = {
  class: "cbd",
  "data-page-archetype": "A6"
};
const _hoisted_2 = {
  class: "cbd-bar",
  "aria-label": "渠道与分期筛选"
};
const _hoisted_3 = { class: "cbd-tabs__label" };
const _hoisted_4 = { class: "cbd-tabs__cnt" };
const _hoisted_5 = { class: "cbd-bar__asof" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = ["disabled"];
const _hoisted_8 = {
  class: "cbd-kpi",
  "aria-label": "双期指标"
};
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "cbd-kpi__half" };
const _hoisted_11 = { class: "cbd-kpi__label" };
const _hoisted_12 = { class: "cbd-kpi__value" };
const _hoisted_13 = { class: "cbd-kpi__sub" };
const _hoisted_14 = { class: "cbd-kpi__delta" };
const _hoisted_15 = { class: "cbd-kpi__delta-rate" };
const _hoisted_16 = { class: "cbd-kpi__base" };
const _hoisted_17 = { class: "cbd-grid" };
const _hoisted_18 = { class: "cbd-col" };
const _hoisted_19 = { class: "cbd-card cbd-compare" };
const _hoisted_20 = { class: "cbd-compare__legend" };
const _hoisted_21 = {
  key: 0,
  class: "cbd-chip"
};
const _hoisted_22 = {
  key: 0,
  class: "cbd-state"
};
const _hoisted_23 = {
  key: 1,
  class: "cbd-state cbd-state--error"
};
const _hoisted_24 = {
  key: 2,
  class: "cbd-state"
};
const _hoisted_25 = {
  key: 3,
  class: "cbd-compare__list"
};
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "cbd-cmp__label" };
const _hoisted_28 = { class: "cbd-cmp__bars" };
const _hoisted_29 = { class: "cbd-card cbd-funnel" };
const _hoisted_30 = { class: "cbd-card__head" };
const _hoisted_31 = { class: "cbd-card__hint" };
const _hoisted_32 = {
  ref: "funnelEl",
  class: "cbd-funnel__chart"
};
const _hoisted_33 = { class: "cbd-funnel__stages" };
const _hoisted_34 = ["disabled", "onClick"];
const _hoisted_35 = { class: "cbd-stage__label" };
const _hoisted_36 = { class: "cbd-stage__value" };
const _hoisted_37 = { class: "cbd-stage__note" };
const _hoisted_38 = { class: "cbd-col" };
const _hoisted_39 = { class: "cbd-card cbd-diff" };
const _hoisted_40 = { class: "cbd-card cbd-detail" };
const _hoisted_41 = { class: "cbd-card__head" };
const _hoisted_42 = { class: "cbd-card__hint" };
const _hoisted_43 = { class: "cbd-detail__foot" };
const _hoisted_44 = { class: "cbd-dlg" };
const _hoisted_45 = { class: "cbd-dlg__head" };
const _hoisted_46 = { class: "cbd-chip" };
const _hoisted_47 = { class: "cbd-chip" };
const _hoisted_48 = {
  key: 0,
  class: "cbd-chip"
};
const _hoisted_49 = { class: "cbd-dlg__cnt" };
const _hoisted_50 = { class: "cbd-dlg__foot" };
const _hoisted_51 = { class: "cbd-dlg" };
const _hoisted_52 = { class: "cbd-dlg__head" };
const _hoisted_53 = { class: "cbd-chip" };
const _hoisted_54 = { class: "cbd-chip" };
const _hoisted_55 = { class: "cbd-dlg__cnt" };
const _hoisted_56 = { class: "cbd-dlg" };
const _hoisted_57 = { class: "cbd-dlg__head" };
const _hoisted_58 = { class: "cbd-chip" };
const _hoisted_59 = { class: "cbd-dlg__cnt" };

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
        modelValue: $data.channel,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.channel) = $event)),
        class: "cbd-tabs",
        onTabChange: $options.onChannel
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.channelTabs, (tab) => {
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
      _cache[10] || (_cache[10] = createElementVNode("span", { class: "cbd-bar__chip" }, "分期口径：自然半年 H1 / H2", -1)),
      createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString($options.asOfText), 1),
      createElementVNode("button", {
        type: "button",
        class: "cbd-btn",
        disabled: $data.loading,
        onClick: _cache[1] || (_cache[1] = (...args) => ($options.loadAll && $options.loadAll(...args)))
      }, toDisplayString($data.loading ? '刷新中' : '刷新'), 9, _hoisted_6),
      createElementVNode("button", {
        type: "button",
        class: "cbd-btn cbd-btn--primary",
        disabled: !$options.exportRows.length,
        onClick: _cache[2] || (_cache[2] = (...args) => ($options.openExport && $options.openExport(...args)))
      }, " 导出双期矩阵 ", 8, _hoisted_7)
    ]),
    createElementVNode("section", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (card) => {
        return (openBlock(), createElementBlock("button", {
          key: card.key,
          type: "button",
          class: normalizeClass(["cbd-kpi__card", ['is-' + card.half.toLowerCase(), { 'is-active': $data.half === card.half }]]),
          onClick: $event => ($options.pickHalf(card.half))
        }, [
          createElementVNode("span", _hoisted_10, toDisplayString(card.half), 1),
          createElementVNode("span", _hoisted_11, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(card.value), 1),
          createElementVNode("span", _hoisted_13, toDisplayString(card.sub), 1)
        ], 10, _hoisted_9))
      }), 128)),
      createElementVNode("div", _hoisted_14, [
        _cache[11] || (_cache[11] = createElementVNode("span", { class: "cbd-kpi__delta-label" }, "H2 − H1 条数差", -1)),
        createElementVNode("span", {
          class: normalizeClass(["cbd-kpi__delta-value", $options.deltaTone])
        }, toDisplayString($options.signed($options.kpi.delta_cnt)), 3),
        createElementVNode("span", _hoisted_15, " 变化率 " + toDisplayString($options.kpi.delta_rate === null || $options.kpi.delta_rate === undefined ? '—' : $options.num($options.kpi.delta_rate).toFixed(1) + '%'), 1),
        createElementVNode("span", _hoisted_16, "基数 " + toDisplayString($options.num($options.kpi.base_ord)) + " 单", 1)
      ])
    ]),
    createElementVNode("div", _hoisted_17, [
      createElementVNode("div", _hoisted_18, [
        createElementVNode("section", _hoisted_19, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "cbd-card__head" }, [
            createElementVNode("span", { class: "cbd-card__title" }, "双期操作结构对照"),
            createElementVNode("span", { class: "cbd-card__hint" }, "条长按当期最大值归一，条尾为差异（H2 − H1）")
          ], -1)),
          createElementVNode("div", _hoisted_20, [
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "cbd-legend cbd-legend--h1" }, "H1 期", -1)),
            _cache[13] || (_cache[13] = createElementVNode("span", { class: "cbd-legend cbd-legend--h2" }, "H2 期", -1)),
            ($data.half)
              ? (openBlock(), createElementBlock("span", _hoisted_21, "已按期收窄：" + toDisplayString($data.half), 1))
              : createCommentVNode("", true)
          ]),
          ($data.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_22, "加载双期结构…"))
            : ($data.loadError)
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  createTextVNode(toDisplayString($data.loadError) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "cbd-btn cbd-btn--ghost",
                    onClick: _cache[3] || (_cache[3] = (...args) => ($options.loadAll && $options.loadAll(...args)))
                  }, "重试")
                ]))
              : (!$options.typeRows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, "当前渠道无操作记录"))
                : (openBlock(), createElementBlock("ul", _hoisted_25, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList($options.typeRows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.action_id,
                        class: normalizeClass(["cbd-cmp", { 'is-selected': $data.selectedType === row.action_id }]),
                        onClick: $event => ($options.pickType(row))
                      }, [
                        createElementVNode("span", _hoisted_27, toDisplayString(row.action_label), 1),
                        createElementVNode("span", _hoisted_28, [
                          createElementVNode("span", {
                            class: "cbd-cmp__bar cbd-cmp__bar--h1",
                            style: normalizeStyle({ width: $options.barW(row.h1_cnt, 'h1') + '%' })
                          }, [
                            createElementVNode("em", null, "H1 " + toDisplayString(row.h1_cnt), 1)
                          ], 4),
                          createElementVNode("span", {
                            class: "cbd-cmp__bar cbd-cmp__bar--h2",
                            style: normalizeStyle({ width: $options.barW(row.h2_cnt, 'h2') + '%' })
                          }, [
                            createElementVNode("em", null, "H2 " + toDisplayString(row.h2_cnt), 1)
                          ], 4)
                        ]),
                        createElementVNode("span", {
                          class: normalizeClass(["cbd-cmp__diff", $options.diffTone(row.diff_cnt)])
                        }, toDisplayString($options.signed(row.diff_cnt)), 3)
                      ], 10, _hoisted_26))
                    }), 128))
                  ]))
        ]),
        createElementVNode("section", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            _cache[15] || (_cache[15] = createElementVNode("span", { class: "cbd-card__title" }, "转化与流失漏斗", -1)),
            createElementVNode("span", _hoisted_31, "基数 " + toDisplayString($options.num($options.kpi.base_ord)) + " 单；点段看订单", 1)
          ]),
          createElementVNode("div", _hoisted_32, null, 512),
          createElementVNode("div", _hoisted_33, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.funnelRows, (stage) => {
              return (openBlock(), createElementBlock("button", {
                key: stage.stage_key,
                type: "button",
                class: normalizeClass(["cbd-stage", ['is-' + stage.stage_key, { 'is-active': $data.selectedStage === stage.stage_key }]]),
                disabled: !$options.num(stage.order_cnt),
                onClick: $event => ($options.pickStage(stage))
              }, [
                createElementVNode("span", _hoisted_35, toDisplayString(stage.stage_label), 1),
                createElementVNode("span", _hoisted_36, toDisplayString($options.num(stage.order_cnt)), 1),
                createElementVNode("span", _hoisted_37, toDisplayString(stage.stage_note), 1)
              ], 10, _hoisted_34))
            }), 128))
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_38, [
        createElementVNode("section", _hoisted_39, [
          _cache[16] || (_cache[16] = createElementVNode("div", { class: "cbd-card__head" }, [
            createElementVNode("span", { class: "cbd-card__title" }, "差异表（按绝对差降序）"),
            createElementVNode("span", { class: "cbd-card__hint" }, "点行看该类型订单")
          ], -1)),
          createVNode(_component_el_table, {
            data: $options.diffRows,
            size: "small",
            class: "cbd-table",
            "row-key": "action_id",
            "row-class-name": $options.diffRowClass,
            onRowClick: $options.pickType
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "rank_no",
                label: "#",
                width: "46"
              }),
              createVNode(_component_el_table_column, {
                prop: "action_label",
                label: "操作类型",
                "min-width": "96"
              }),
              createVNode(_component_el_table_column, {
                prop: "h1_cnt",
                label: "H1",
                width: "56",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "h2_cnt",
                label: "H2",
                width: "56",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                label: "差异",
                width: "72",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(['cbd-diffcell', $options.diffTone(scope.row.diff_cnt)])
                  }, toDisplayString($options.signed(scope.row.diff_cnt)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "绝对差占比",
                width: "96",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString($options.num(scope.row.abs_share).toFixed(1)) + "%", 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data", "row-class-name", "onRowClick"])
        ]),
        createElementVNode("section", _hoisted_40, [
          createElementVNode("div", _hoisted_41, [
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "cbd-card__title" }, "操作流水明细", -1)),
            createElementVNode("span", _hoisted_42, toDisplayString($options.detailRows.length) + " 条 · 每页 10 条", 1),
            ($data.selectedType || $data.half)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "cbd-btn cbd-btn--ghost",
                  onClick: _cache[4] || (_cache[4] = (...args) => ($options.clearFilters && $options.clearFilters(...args)))
                }, " 清除筛选 "))
              : createCommentVNode("", true)
          ]),
          createVNode(_component_el_table, {
            data: $options.pageRows,
            size: "small",
            class: "cbd-table",
            "empty-text": '当前口径没有操作记录'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "action_time",
                label: "操作时间",
                width: "132"
              }),
              createVNode(_component_el_table_column, {
                prop: "action_label",
                label: "类型",
                width: "92"
              }),
              createVNode(_component_el_table_column, {
                prop: "source_channel",
                label: "渠道",
                width: "62"
              }),
              createVNode(_component_el_table_column, {
                prop: "cust_order_no",
                label: "订单号",
                "min-width": "140",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "110",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "金额",
                width: "92",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString($options.money(scope.row.order_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "order_status_label",
                label: "状态",
                width: "76"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          createElementVNode("div", _hoisted_43, [
            createVNode(_component_el_pagination, {
              "current-page": $data.page,
              "page-size": $data.PAGE_SIZE,
              total: $options.detailRows.length,
              layout: "total, prev, pager, next",
              small: "",
              onCurrentChange: $options.onPage
            }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgType,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => (($data.dlgType) = $event)),
      title: "类型订单下钻",
      width: "78%",
      top: "8vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_44, [
          createElementVNode("div", _hoisted_45, [
            createElementVNode("span", _hoisted_46, toDisplayString($options.drillLabel), 1),
            createElementVNode("span", _hoisted_47, "渠道 " + toDisplayString($options.channelLabel), 1),
            ($data.half)
              ? (openBlock(), createElementBlock("span", _hoisted_48, toDisplayString($data.half) + " 期", 1))
              : createCommentVNode("", true),
            createElementVNode("span", _hoisted_49, "共 " + toDisplayString($options.pickedRows.length) + " 单 · 每页 10 条", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.drillPageRows,
            size: "small",
            "empty-text": '该类型在当前筛选下没有订单'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "action_time",
                label: "操作时间",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "source_channel",
                label: "渠道",
                width: "72"
              }),
              createVNode(_component_el_table_column, {
                prop: "cust_order_no",
                label: "订单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                label: "订单金额",
                width: "110",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString($options.money(scope.row.order_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "order_status_label",
                label: "订单状态",
                width: "92"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          createElementVNode("div", _hoisted_50, [
            createVNode(_component_el_pagination, {
              "current-page": $data.drillPage,
              "page-size": $data.PAGE_SIZE,
              total: $options.pickedRows.length,
              layout: "total, prev, pager, next",
              small: "",
              onCurrentChange: $options.onDrillPage
            }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgStage,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => (($data.dlgStage) = $event)),
      title: "漏斗段订单",
      width: "72%",
      top: "10vh"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_51, [
          createElementVNode("div", _hoisted_52, [
            createElementVNode("span", _hoisted_53, toDisplayString($options.stageLabel), 1),
            createElementVNode("span", _hoisted_54, "渠道 " + toDisplayString($options.channelLabel), 1),
            createElementVNode("span", _hoisted_55, toDisplayString($options.stageRows.length) + " 单", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.stageRows,
            size: "small",
            "empty-text": '该段没有订单'
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "cust_order_no",
                label: "订单号",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "120",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "action_label",
                label: "最近动作",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "action_time",
                label: "时间",
                width: "140"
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
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => (($data.dlgExport) = $event)),
      title: "导出双期矩阵",
      width: "60%",
      top: "12vh"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cbd-btn",
          onClick: _cache[7] || (_cache[7] = $event => ($data.dlgExport = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "cbd-btn cbd-btn--primary",
          onClick: _cache[8] || (_cache[8] = (...args) => ($options.download && $options.download(...args)))
        }, "下载 CSV")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_56, [
          createElementVNode("div", _hoisted_57, [
            createElementVNode("span", _hoisted_58, "渠道 " + toDisplayString($options.channelLabel), 1),
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "cbd-chip" }, "分期 H1 / H2", -1)),
            createElementVNode("span", _hoisted_59, toDisplayString($options.exportRows.length) + " 行 × 5 列", 1)
          ]),
          createVNode(_component_el_table, {
            data: $options.exportRows,
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "action_label",
                label: "类型",
                "min-width": "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "h1_cnt",
                label: "H1",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "h2_cnt",
                label: "H2",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                label: "差异",
                width: "72",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createTextVNode(toDisplayString($options.signed(scope.row.diff_cnt)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "pc_cnt",
                label: "PC",
                width: "64",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "mobile_cnt",
                label: "手机",
                width: "64",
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-41f22e04"]]);

export { Page, Page as default };
