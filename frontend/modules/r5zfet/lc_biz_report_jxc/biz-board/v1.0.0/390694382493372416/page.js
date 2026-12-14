const { resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, createTextVNode, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const WINDOWS = [
  { value: 'ALL', label: '全年', from: '2026-01', to: '2026-12' },
  { value: 'LAST12', label: '近12月', from: '2026-01', to: '2026-12' },
  { value: 'Q1', label: 'Q1', from: '2026-01', to: '2026-03' },
  { value: 'Q2', label: 'Q2', from: '2026-04', to: '2026-06' },
  { value: 'Q3', label: 'Q3', from: '2026-07', to: '2026-09' },
  { value: 'Q4', label: 'Q4', from: '2026-10', to: '2026-12' }
];
const LADDER = [
  { key: 'b1', label: '<3', min: 0, max: 3, tone: 'red' },
  { key: 'b2', label: '3～4.5', min: 3, max: 4.5, tone: 'amber' },
  { key: 'b3', label: '4.5～6', min: 4.5, max: 6, tone: 'primary' },
  { key: 'b4', label: '≥6', min: 6, max: 999, tone: 'green' }
];
const RISK_TONE = { 高: 'high', 中高: 'midhigh', 中: 'mid', 低: 'low' };

const _sfc_main = {
  name: 'BizBoard',
  data() {
    return {
      windows: WINDOWS,
      period: 'ALL',
      asOf: '--:--',
      isFull: false,
      seq: 0,
      timer: null,
      loadingAll: false,
      loading: { kpi: true, trend: true, risk: true, rows: false },
      blockErr: { kpi: false, trend: false, risk: false, rows: false },
      kpi: {},
      trendRows: [],
      riskRows: [],
      bizRows: [],
      segRows: [],
      activeMetric: '',
      segFilter: '',
      page: 1,
      pageSize: 10,
      drillVisible: false,
      drillTab: 'period',
      drillMetric: 'income',
      drillPeriod: '',
      drillSegment: '',
      drillPage: 1,
      drillPageSize: 10,
      boardPage: 1,
      detailVisible: false,
      detailRow: {},
      charts: { trend: null, ladder: null, risk: null }
    };
  },
  computed: {
    periodLabel() {
      const w = WINDOWS.find((i) => i.value === this.period) || WINDOWS[0];
      return w.value === 'ALL' || w.value === 'LAST12' ? '2026 全年 12 期' : '2026 ' + w.label + ' 3 期';
    },
    trendHint() {
      return this.trendRows.length + ' 期 · 收入/毛利双系列';
    },
    kpiCards() {
      const k = this.kpi || {};
      return [
        { key: 'income', name: '收入', tone: 'primary', value: this.money(k.income_amount), unit: '元', note: 'M44 · ' + this.num(k.row_cnt, 0) + ' 行' },
        { key: 'gross', name: '毛利', tone: 'green', value: this.money(k.gross_profit), unit: '元', note: 'M44 · 收入合计为分母' },
        { key: 'rate', name: '毛利率', tone: 'primary', value: this.num(k.gross_rate, 2), unit: '%', note: '毛利 ÷ 收入 · 两位小数' },
        { key: 'turn', name: '库存周转', tone: 'amber', value: this.num(k.stock_turn_avg || 0, 2), unit: '次', note: 'M41 均值 · M44 均值 ' + this.num(k.turnover_avg || 0, 2) },
        { key: 'risk', name: '往来风险', tone: 'red', value: this.money(k.risk_amount), unit: '元', note: 'M44 risk_amount 合计' }
      ];
    },
    activeCardName() {
      const hit = this.kpiCards.find((c) => c.key === this.activeMetric);
      return hit ? hit.name : '综合';
    },
    ladderBuckets() {
      const map = {};
      LADDER.forEach((b) => { map[b.key] = { key: b.key, label: b.label, tone: b.tone, count: 0, sum: 0 }; });
      this.riskRows.forEach((r) => {
        const v = Number(r.stock_turn_avg || 0);
        const b = LADDER.find((i) => v >= i.min && v < i.max) || LADDER[0];
        map[b.key].count += 1;
        map[b.key].sum += v;
      });
      return LADDER.map((b) => ({
        key: b.key, label: b.label, tone: b.tone, count: map[b.key].count,
        avg: map[b.key].count ? (map[b.key].sum / map[b.key].count) : 0
      }));
    },
    segBars() {
      const sum = (key) => this.segRows.filter((r) => r.segment === key).reduce((s, r) => s + Number(r.amount || 0), 0);
      const avg = (key) => {
        const list = this.segRows.filter((r) => r.segment === key).map((r) => Number(r.amount || 0));
        return list.length ? list.reduce((s, v) => s + v, 0) / list.length : 0;
      };
      const income = Number(this.kpi.income_amount || sum('biz'));
      const purchase = sum('purchase');
      const sale = sum('sale');
      const max = Math.max(income, purchase, sale, 1);
      const pct = (v) => Math.max(4, Math.round((v / max) * 100));
      return [
        { key: 'purchase', name: '采购', tone: 'primary', value: this.money(purchase) + ' 元', pct: pct(purchase), note: '来源 M40 · ' + this.segRows.filter((r) => r.segment === 'purchase').length + ' 行' },
        { key: 'sale', name: '销售', tone: 'green', value: this.money(sale) + ' 元', pct: pct(sale), note: '来源 M42 · ' + this.segRows.filter((r) => r.segment === 'sale').length + ' 行' },
        { key: 'finance', name: '财务差异率', tone: 'amber', value: this.num(avg('finance'), 2) + '%', pct: Math.round(avg('finance') * 12), note: '来源 M43 · ' + this.segRows.filter((r) => r.segment === 'finance').length + ' 行' },
        { key: 'stock', name: '库存周转', tone: 'primary', value: this.num(avg('stock'), 2) + ' 次', pct: Math.round(avg('stock') * 10), note: '来源 M41 · ' + this.segRows.filter((r) => r.segment === 'stock').length + ' 行' },
        { key: 'biz', name: '综合收入', tone: 'green', value: this.money(income) + ' 元', pct: pct(income), note: '来源 M44 · ' + this.segRows.filter((r) => r.segment === 'biz').length + ' 行' }
      ];
    },
    listRows() {
      return this.bizRows.slice().sort((a, b) => {
        if (a.period_name === b.period_name) return String(a.name).localeCompare(String(b.name));
        return String(b.period_name).localeCompare(String(a.period_name));
      });
    },
    listTotal() {
      return this.listRows.length;
    },
    pagedRows() {
      const start = (this.page - 1) * this.pageSize;
      return this.listRows.slice(start, start + this.pageSize);
    },
    drillPeriodRows() {
      let rows = this.listRows;
      if (this.drillPeriod) rows = rows.filter((r) => r.period_name === this.drillPeriod);
      return rows.slice().sort((a, b) => String(a.period_name).localeCompare(String(b.period_name)));
    },
    drillBoardRows() {
      return this.listRows;
    },
    pagedDrillPeriod() {
      const start = (this.drillPage - 1) * this.drillPageSize;
      return this.drillPeriodRows.slice(start, start + this.drillPageSize);
    },
    pagedDrillBoard() {
      const start = (this.boardPage - 1) * this.drillPageSize;
      return this.drillBoardRows.slice(start, start + this.drillPageSize);
    }
  },
  mounted() {
    this.refreshAll();
    this.timer = setInterval(() => this.refreshAll(true), 60000);
    window.addEventListener('resize', this.resizeCharts);
    document.addEventListener('fullscreenchange', this.syncFull);
  },
  beforeUnmount() {
    if (this.timer) clearInterval(this.timer);
    window.removeEventListener('resize', this.resizeCharts);
    document.removeEventListener('fullscreenchange', this.syncFull);
    Object.keys(this.charts).forEach((k) => {
      if (this.charts[k]) { this.charts[k].dispose(); this.charts[k] = null; }
    });
  },
  methods: {
    num(v, digits) {
      const n = Number(v || 0);
      return n.toLocaleString('zh-CN', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
    },
    money(v) {
      return Number(v || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    levelTone(v) {
      const n = Number(v || 0);
      if (n >= 40000) return 'high';
      if (n >= 25000) return 'midhigh';
      if (n >= 15000) return 'mid';
      return 'low';
    },
    riskLevelText(v) {
      const tone = this.levelTone(v);
      return { high: '高', midhigh: '中高', mid: '中', low: '低' }[tone];
    },
    async callService(path, params) {
      const resp = await request.post(path, params || {});
      const body = (resp && resp.data) || resp || {};
      const data = (body && body.data) || body;
      const rows = Array.isArray(data.rows) ? data.rows : Array.isArray(data) ? data : [];
      const total = typeof data.total === 'number' ? data.total : rows.length;
      return { rows, total };
    },
    async loadKpi() {
      this.loading.kpi = true;
      this.blockErr.kpi = false;
      try {
        const r = await this.callService('/api/lc/data-service/biz_board_kpi', { period: this.period, page: 1, perPage: 1 });
        this.kpi = r.rows[0] || {};
      } catch (e) {
        this.blockErr.kpi = true;
      } finally {
        this.loading.kpi = false;
      }
    },
    async loadTrend() {
      this.loading.trend = true;
      this.blockErr.trend = false;
      try {
        const r = await this.callService('/api/lc/data-service/biz_board_trend', { period: this.period, page: 1, perPage: 50 });
        this.trendRows = r.rows || [];
        this.$nextTick(this.renderTrend);
      } catch (e) {
        this.blockErr.trend = true;
      } finally {
        this.loading.trend = false;
      }
    },
    async loadRisk() {
      this.loading.risk = true;
      this.blockErr.risk = false;
      try {
        const r = await this.callService('/api/lc/data-service/biz_board_risk', { period: this.period, buckets: 4, page: 1, perPage: 50 });
        this.riskRows = r.rows || [];
        this.$nextTick(() => { this.renderLadder(); this.renderRisk(); });
      } catch (e) {
        this.blockErr.risk = true;
      } finally {
        this.loading.risk = false;
      }
    },
    async loadRows() {
      this.loading.rows = true;
      this.blockErr.rows = false;
      try {
        const r = await this.callService('/api/lc/data-service/biz_board_rows', { period: this.period, page: 1, perPage: 500 });
        const all = r.rows || [];
        this.segRows = all;
        this.bizRows = all.filter((x) => x.segment === 'biz');
        if (this.page > 1 && (this.page - 1) * this.pageSize >= this.bizRows.length) this.page = 1;
      } catch (e) {
        this.blockErr.rows = true;
      } finally {
        this.loading.rows = false;
      }
    },
    async refreshAll(silent) {
      const my = ++this.seq;
      if (!silent) this.loadingAll = true;
      await Promise.all([this.loadKpi(), this.loadTrend(), this.loadRisk(), this.loadRows()]);
      if (my !== this.seq) return;
      if (!silent) this.loadingAll = false;
      this.asOf = new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' });
    },
    applyWindow(value) {
      if (this.period === value) return;
      this.period = value;
      this.page = 1;
      this.refreshAll();
    },
    clearWindow() {
      this.period = 'ALL';
      this.page = 1;
      this.refreshAll();
    },
    openDrill(metric, segment) {
      this.activeMetric = metric;
      this.drillMetric = metric;
      this.drillSegment = segment || '';
      this.drillPeriod = '';
      this.drillPage = 1;
      this.boardPage = 1;
      this.drillTab = metric === 'segment' ? 'board' : 'period';
      this.drillVisible = true;
    },
    closeDrill() {
      this.drillVisible = false;
    },
    openDetail(row) {
      this.detailRow = row || {};
      this.detailVisible = true;
    },
    toggleFull() {
      const el = this.$el;
      if (!document.fullscreenElement) {
        const req = el && (el.requestFullscreen || el.webkitRequestFullscreen);
        if (req) {
          Promise.resolve(req.call(el)).then(() => { this.isFull = true; }).catch(() => { this.isFull = true; });
        } else {
          this.isFull = true;
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().then(() => { this.isFull = false; }).catch(() => { this.isFull = false; });
      } else {
        this.isFull = false;
      }
      this.$nextTick(this.resizeCharts);
    },
    syncFull() {
      this.isFull = !!document.fullscreenElement;
      this.$nextTick(this.resizeCharts);
    },
    resizeCharts() {
      Object.keys(this.charts).forEach((k) => { if (this.charts[k]) this.charts[k].resize(); });
    },
    ensureChart(key, refName) {
      if (this.charts[key]) return this.charts[key];
      const el = this.$refs[refName];
      if (!el) return null;
      this.charts[key] = echarts.init(el);
      return this.charts[key];
    },
    renderTrend() {
      const chart = this.ensureChart('trend', 'trendRef');
      if (!chart) return;
      const labels = this.trendRows.map((r) => r.period_name);
      chart.setOption({
        grid: { left: 56, right: 20, top: 36, bottom: 30 },
        tooltip: { trigger: 'axis' },
        legend: { data: ['收入', '毛利'], right: 10, top: 4, textStyle: { color: '#5B6B82', fontSize: 12 } },
        xAxis: { type: 'category', data: labels, axisLabel: { color: '#5B6B82', fontSize: 12, interval: 0, rotate: labels.length > 8 ? 30 : 0 }, axisLine: { lineStyle: { color: '#B9C4D4' } } },
        yAxis: { type: 'value', axisLabel: { color: '#5B6B82', fontSize: 12 }, splitLine: { lineStyle: { color: '#E6EEF9' } } },
        series: [
          { name: '收入', type: 'line', smooth: true, symbolSize: 6, data: this.trendRows.map((r) => Number(r.income_amount || 0)), itemStyle: { color: '#1F6FEB' }, areaStyle: { color: 'rgba(31,111,235,.12)' } },
          { name: '毛利', type: 'line', smooth: true, symbolSize: 6, data: this.trendRows.map((r) => Number(r.gross_profit || 0)), itemStyle: { color: '#2E9E5B' }, areaStyle: { color: 'rgba(46,158,91,.10)' } }
        ]
      }, true);
    },
    renderLadder() {
      const chart = this.ensureChart('ladder', 'ladderRef');
      if (!chart) return;
      const colors = { red: '#C24B4B', amber: '#D98A1F', primary: '#1F6FEB', green: '#2E9E5B' };
      chart.setOption({
        grid: { left: 48, right: 16, top: 24, bottom: 28 },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: this.ladderBuckets.map((b) => b.label), axisLabel: { color: '#5B6B82', fontSize: 12 }, axisLine: { lineStyle: { color: '#B9C4D4' } } },
        yAxis: { type: 'value', name: '期数', nameTextStyle: { color: '#5B6B82', fontSize: 12 }, axisLabel: { color: '#5B6B82', fontSize: 12 }, splitLine: { lineStyle: { color: '#E6EEF9' } } },
        series: [{
          type: 'bar', barWidth: 28,
          data: this.ladderBuckets.map((b) => ({ value: b.count, itemStyle: { color: colors[b.tone] || '#1F6FEB', borderRadius: [6, 6, 0, 0] } }))
        }]
      }, true);
    },
    renderRisk() {
      const chart = this.ensureChart('risk', 'riskRef');
      if (!chart) return;
      const toneColor = { high: '#C24B4B', midhigh: '#D98A1F', mid: '#1F6FEB', low: '#2E9E5B' };
      chart.setOption({
        grid: { left: 62, right: 16, top: 24, bottom: 30 },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: this.riskRows.map((r) => r.period_name), axisLabel: { color: '#5B6B82', fontSize: 12, interval: 0, rotate: 30 }, axisLine: { lineStyle: { color: '#B9C4D4' } } },
        yAxis: { type: 'value', name: '元', nameTextStyle: { color: '#5B6B82', fontSize: 12 }, axisLabel: { color: '#5B6B82', fontSize: 12 }, splitLine: { lineStyle: { color: '#E6EEF9' } } },
        series: [{
          type: 'bar', barWidth: 18,
          data: this.riskRows.map((r) => ({
            value: Number(r.risk_amount || 0),
            itemStyle: { color: toneColor[RISK_TONE[r.risk_level]] || '#1F6FEB', borderRadius: [4, 4, 0, 0] }
          }))
        }]
      }, true);
    }
  }
};

const _hoisted_1 = {
  class: "biz-board",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "bb-top" };
const _hoisted_3 = {
  class: "bb-top__windows",
  role: "tablist",
  "aria-label": "时间窗"
};
const _hoisted_4 = ["aria-selected", "disabled", "onClick"];
const _hoisted_5 = { class: "bb-top__tools" };
const _hoisted_6 = { class: "bb-top__asof" };
const _hoisted_7 = { class: "bb-body" };
const _hoisted_8 = { class: "bb-band" };
const _hoisted_9 = ["onClick"];
const _hoisted_10 = { class: "bb-kpi__name" };
const _hoisted_11 = { class: "bb-kpi__num" };
const _hoisted_12 = { class: "bb-kpi__unit" };
const _hoisted_13 = { class: "bb-kpi__foot" };
const _hoisted_14 = {
  key: 1,
  class: "bb-kpi bb-kpi--skeleton"
};
const _hoisted_15 = { class: "bb-row bb-row--trend" };
const _hoisted_16 = { class: "bb-card bb-card--trend" };
const _hoisted_17 = { class: "bb-card__head" };
const _hoisted_18 = { class: "bb-card__hint" };
const _hoisted_19 = {
  ref: "trendRef",
  class: "bb-chart bb-chart--trend"
};
const _hoisted_20 = {
  key: 0,
  class: "bb-state bb-state--err"
};
const _hoisted_21 = {
  key: 1,
  class: "bb-state"
};
const _hoisted_22 = { class: "bb-card bb-card--ladder" };
const _hoisted_23 = { class: "bb-card__head" };
const _hoisted_24 = { class: "bb-card__hint" };
const _hoisted_25 = {
  ref: "ladderRef",
  class: "bb-chart bb-chart--ladder"
};
const _hoisted_26 = {
  key: 0,
  class: "bb-state bb-state--err"
};
const _hoisted_27 = {
  key: 1,
  class: "bb-state"
};
const _hoisted_28 = { class: "bb-row bb-row--split" };
const _hoisted_29 = { class: "bb-card bb-card--segs" };
const _hoisted_30 = { class: "bb-card__head" };
const _hoisted_31 = { class: "bb-card__hint" };
const _hoisted_32 = { class: "bb-segs" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "bb-seg__top" };
const _hoisted_35 = { class: "bb-seg__name" };
const _hoisted_36 = { class: "bb-seg__num" };
const _hoisted_37 = { class: "bb-seg__track" };
const _hoisted_38 = { class: "bb-seg__note" };
const _hoisted_39 = {
  key: 0,
  class: "bb-state bb-state--err"
};
const _hoisted_40 = { class: "bb-card bb-card--risk" };
const _hoisted_41 = {
  ref: "riskRef",
  class: "bb-chart bb-chart--risk"
};
const _hoisted_42 = {
  key: 0,
  class: "bb-state bb-state--err"
};
const _hoisted_43 = {
  key: 1,
  class: "bb-state"
};
const _hoisted_44 = { class: "bb-card bb-card--list" };
const _hoisted_45 = { class: "bb-card__head" };
const _hoisted_46 = { class: "bb-card__hint" };
const _hoisted_47 = { class: "bb-tablewrap" };
const _hoisted_48 = { class: "bb-listfoot" };
const _hoisted_49 = {
  key: 0,
  class: "bb-state bb-state--err"
};
const _hoisted_50 = {
  key: 1,
  class: "bb-state"
};
const _hoisted_51 = { class: "bb-drill__head" };
const _hoisted_52 = { class: "bb-listfoot" };
const _hoisted_53 = { class: "bb-listfoot__note" };
const _hoisted_54 = { class: "bb-listfoot" };
const _hoisted_55 = { class: "bb-listfoot__note" };

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($data.windows, (w) => {
          return (openBlock(), createElementBlock("button", {
            key: w.value,
            type: "button",
            role: "tab",
            class: normalizeClass(["bb-win", { 'is-active': $data.period === w.value }]),
            "aria-selected": $data.period === w.value ? 'true' : 'false',
            disabled: $data.loadingAll,
            onClick: $event => ($options.applyWindow(w.value))
          }, toDisplayString(w.label), 11, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString($data.asOf), 1),
        createVNode(_component_el_button, {
          size: "small",
          class: "bb-btn",
          loading: $data.loadingAll,
          onClick: $options.refreshAll
        }, {
          default: withCtx(() => [...(_cache[7] || (_cache[7] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "onClick"]),
        createVNode(_component_el_button, {
          size: "small",
          class: "bb-btn",
          onClick: $options.toggleFull
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString($data.isFull ? '退出全屏' : '全屏'), 1)
          ]),
          _: 1
        }, 8, ["onClick"])
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("section", _hoisted_8, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (card) => {
          return (openBlock(), createElementBlock("button", {
            key: card.key,
            type: "button",
            class: normalizeClass(["bb-kpi", ['bb-kpi--' + card.tone, { 'is-active': $data.activeMetric === card.key }]]),
            onClick: $event => ($options.openDrill(card.key))
          }, [
            createElementVNode("span", _hoisted_10, toDisplayString(card.name), 1),
            createElementVNode("strong", _hoisted_11, toDisplayString(card.value), 1),
            createElementVNode("span", _hoisted_12, toDisplayString(card.unit), 1),
            createElementVNode("span", _hoisted_13, toDisplayString(card.note), 1),
            _cache[8] || (_cache[8] = createElementVNode("span", { class: "bb-kpi__hint" }, "点击下钻", -1))
          ], 10, _hoisted_9))
        }), 128)),
        ($data.blockErr.kpi)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "bb-kpi bb-kpi--err",
              onClick: _cache[0] || (_cache[0] = (...args) => ($options.loadKpi && $options.loadKpi(...args)))
            }, "取数异常，点此重试"))
          : ($data.loading.kpi)
            ? (openBlock(), createElementBlock("div", _hoisted_14, [...(_cache[9] || (_cache[9] = [
                createElementVNode("i", { class: "bb-sk" }, null, -1),
                createElementVNode("i", { class: "bb-sk bb-sk--sm" }, null, -1)
              ]))]))
            : createCommentVNode("", true)
      ]),
      createElementVNode("section", _hoisted_15, [
        createElementVNode("div", _hoisted_16, [
          createElementVNode("header", _hoisted_17, [
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "bb-card__bar" }, null, -1)),
            _cache[11] || (_cache[11] = createElementVNode("h3", { class: "bb-card__title" }, "月度收入与毛利趋势", -1)),
            createElementVNode("span", _hoisted_18, toDisplayString($options.trendHint), 1)
          ]),
          createElementVNode("div", _hoisted_19, null, 512),
          ($data.blockErr.trend)
            ? (openBlock(), createElementBlock("p", _hoisted_20, [
                _cache[13] || (_cache[13] = createTextVNode("取数异常 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: $options.loadTrend
                }, {
                  default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : (!$data.trendRows.length)
              ? (openBlock(), createElementBlock("p", _hoisted_21, [
                  _cache[15] || (_cache[15] = createTextVNode("本期无经营报表 ", -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: $options.clearWindow
                  }, {
                    default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                      createTextVNode("清除时间窗", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"])
                ]))
              : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_22, [
          createElementVNode("header", _hoisted_23, [
            _cache[16] || (_cache[16] = createElementVNode("span", { class: "bb-card__bar bb-card__bar--amber" }, null, -1)),
            _cache[17] || (_cache[17] = createElementVNode("h3", { class: "bb-card__title" }, "库存周转阶梯", -1)),
            createElementVNode("span", _hoisted_24, "均值 " + toDisplayString($options.num($data.kpi.stock_turn_avg || 0, 2)), 1)
          ]),
          createElementVNode("div", _hoisted_25, null, 512),
          ($data.blockErr.risk)
            ? (openBlock(), createElementBlock("p", _hoisted_26, [
                _cache[19] || (_cache[19] = createTextVNode("取数异常 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: $options.loadRisk
                }, {
                  default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : (!$options.ladderBuckets.some((b) => b.count > 0))
              ? (openBlock(), createElementBlock("p", _hoisted_27, "本期无库存周转报表"))
              : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_28, [
        createElementVNode("div", _hoisted_29, [
          createElementVNode("header", _hoisted_30, [
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "bb-card__bar bb-card__bar--green" }, null, -1)),
            _cache[21] || (_cache[21] = createElementVNode("h3", { class: "bb-card__title" }, "四段对照", -1)),
            createElementVNode("span", _hoisted_31, "同窗同源 · " + toDisplayString($options.periodLabel), 1)
          ]),
          createElementVNode("div", _hoisted_32, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.segBars, (seg) => {
              return (openBlock(), createElementBlock("div", {
                key: seg.key,
                class: normalizeClass(["bb-seg", ['bb-seg--' + seg.tone, { 'is-active': $data.segFilter === seg.key }]]),
                onClick: $event => ($options.openDrill('segment', seg.key))
              }, [
                createElementVNode("div", _hoisted_34, [
                  createElementVNode("span", _hoisted_35, toDisplayString(seg.name), 1),
                  createElementVNode("em", _hoisted_36, toDisplayString(seg.value), 1)
                ]),
                createElementVNode("div", _hoisted_37, [
                  createElementVNode("i", {
                    class: "bb-seg__fill",
                    style: normalizeStyle({ width: seg.pct + '%' })
                  }, null, 4)
                ]),
                createElementVNode("span", _hoisted_38, toDisplayString(seg.note), 1)
              ], 10, _hoisted_33))
            }), 128))
          ]),
          ($data.blockErr.rows)
            ? (openBlock(), createElementBlock("p", _hoisted_39, [
                _cache[23] || (_cache[23] = createTextVNode("取数异常 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: $options.loadRows
                }, {
                  default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_40, [
          _cache[26] || (_cache[26] = createElementVNode("header", { class: "bb-card__head" }, [
            createElementVNode("span", { class: "bb-card__bar bb-card__bar--red" }),
            createElementVNode("h3", { class: "bb-card__title" }, "往来风险分布"),
            createElementVNode("span", { class: "bb-card__hint" }, "低 / 中 / 中高 / 高 四档")
          ], -1)),
          createElementVNode("div", _hoisted_41, null, 512),
          ($data.blockErr.risk)
            ? (openBlock(), createElementBlock("p", _hoisted_42, [
                _cache[25] || (_cache[25] = createTextVNode("取数异常 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: $options.loadRisk
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : (!$data.riskRows.length)
              ? (openBlock(), createElementBlock("p", _hoisted_43, "本期无往来风险数据"))
              : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_44, [
        createElementVNode("header", _hoisted_45, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "bb-card__bar" }, null, -1)),
          _cache[28] || (_cache[28] = createElementVNode("h3", { class: "bb-card__title" }, "经营看板下钻清单", -1)),
          createElementVNode("span", _hoisted_46, toDisplayString($options.periodLabel) + " · 共 " + toDisplayString($options.listTotal) + " 行", 1)
        ]),
        createElementVNode("div", _hoisted_47, [
          createVNode(_component_el_table, {
            data: $options.pagedRows,
            size: "small",
            border: "",
            stripe: "",
            class: "bb-table",
            "empty-text": "本期无可下钻记录"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "name",
                label: "看板名称",
                "min-width": "180",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "period_name",
                label: "统计期间",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                label: "收入",
                width: "140",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString($options.money(row.amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "毛利",
                width: "140",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString($options.money(row.gross_profit)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "库存周转",
                width: "100",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString($options.num(row.turnover_rate, 2)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "往来风险",
                width: "130",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass('bb-risk-dot bb-risk-dot--' + $options.levelTone(row.risk_amount))
                  }, toDisplayString($options.money(row.risk_amount)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "80",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: $event => ($options.openDetail(row))
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode("查看", -1)
                    ]))]),
                    _: 1
                  }, 8, ["onClick"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        createElementVNode("div", _hoisted_48, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "bb-listfoot__note" }, "排序：统计期间倒序 → 看板名称升序", -1)),
          createVNode(_component_el_pagination, {
            "current-page": $data.page,
            "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => (($data.page) = $event)),
            "page-size": $data.pageSize,
            total: $options.listTotal,
            layout: "prev, pager, next",
            background: "",
            small: ""
          }, null, 8, ["current-page", "page-size", "total"])
        ]),
        ($data.blockErr.rows)
          ? (openBlock(), createElementBlock("p", _hoisted_49, [
              _cache[32] || (_cache[32] = createTextVNode("取数异常 ", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: $options.loadRows
              }, {
                default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]))
          : (!$data.loading.rows && !$options.listTotal)
            ? (openBlock(), createElementBlock("p", _hoisted_50, [
                _cache[34] || (_cache[34] = createTextVNode("本期无可下钻记录 ", -1)),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: $options.clearWindow
                }, {
                  default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                    createTextVNode("清除时间窗", -1)
                  ]))]),
                  _: 1
                }, 8, ["onClick"])
              ]))
            : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.drillVisible,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => (($data.drillVisible) = $event)),
      title: "经营指标下钻",
      width: "90%",
      top: "5vh",
      class: "bb-dialog",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_51, [
          createElementVNode("span", null, "口径：" + toDisplayString($options.activeCardName) + " · 时间窗 " + toDisplayString($options.periodLabel), 1),
          createVNode(_component_el_button, {
            size: "small",
            class: "bb-btn",
            onClick: $options.closeDrill
          }, {
            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          }, 8, ["onClick"])
        ]),
        createVNode(_component_el_tabs, {
          modelValue: $data.drillTab,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => (($data.drillTab) = $event)),
          class: "bb-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              name: "period",
              label: '按期间（' + $options.drillPeriodRows.length + '）'
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  data: $options.pagedDrillPeriod,
                  size: "small",
                  border: "",
                  "empty-text": "本期无可下钻记录"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "period_name",
                      label: "统计期间",
                      width: "120"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "name",
                      label: "看板名称",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收入",
                      width: "150",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.amount)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "毛利",
                      width: "150",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.gross_profit)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "库存周转",
                      width: "110",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.num(row.turnover_rate, 2)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "往来风险",
                      width: "140",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.risk_amount)), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("div", _hoisted_52, [
                  createElementVNode("span", _hoisted_53, "期间升序，每页 " + toDisplayString($data.drillPageSize) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    "current-page": $data.drillPage,
                    "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => (($data.drillPage) = $event)),
                    "page-size": $data.drillPageSize,
                    total: $options.drillPeriodRows.length,
                    layout: "prev, pager, next",
                    background: "",
                    small: ""
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              name: "board",
              label: '按看板（' + $options.drillBoardRows.length + '）'
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  data: $options.pagedDrillBoard,
                  size: "small",
                  border: "",
                  "empty-text": "本期无可下钻记录"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "name",
                      label: "看板名称",
                      "min-width": "180",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "period_name",
                      label: "统计期间",
                      width: "120"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收入",
                      width: "150",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.amount)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "毛利",
                      width: "150",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.gross_profit)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "库存周转",
                      width: "110",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.num(row.turnover_rate, 2)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "往来风险",
                      width: "140",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString($options.money(row.risk_amount)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "80",
                      align: "center"
                    }, {
                      default: withCtx(({ row }) => [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          onClick: $event => ($options.openDetail(row))
                        }, {
                          default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("div", _hoisted_54, [
                  createElementVNode("span", _hoisted_55, "看板名称升序，每页 " + toDisplayString($data.drillPageSize) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    "current-page": $data.boardPage,
                    "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => (($data.boardPage) = $event)),
                    "page-size": $data.drillPageSize,
                    total: $options.drillBoardRows.length,
                    layout: "prev, pager, next",
                    background: "",
                    small: ""
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.detailVisible,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => (($data.detailVisible) = $event)),
      title: "经营看板详情",
      width: "80%",
      top: "5vh",
      class: "bb-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small",
          class: "bb-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "看板名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($data.detailRow.name || '无'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "统计期间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($data.detailRow.period_name || '无'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "收入（元）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.money($data.detailRow.amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "毛利（元）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.money($data.detailRow.gross_profit)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "库存周转" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.num($data.detailRow.turnover_rate, 2)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "往来风险（元）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.money($data.detailRow.risk_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "风险档" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($options.riskLevelText($data.detailRow.risk_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "来源模型" }, {
              default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                createTextVNode("M44 lc_biz_report_jxc", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[38] || (_cache[38] = createElementVNode("p", { class: "bb-desc__note" }, "本页只读，不提供修改入口；口径见《经营总览大屏》§四。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-eb720c2c"]]);

export { Page, Page as default };
