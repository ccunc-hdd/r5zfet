const { resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createCommentVNode, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const GAP_LABELS = {
  all: '全部缺项',
  price: '缺生效价',
  addr: '缺收货地址',
  sealed: '封存库位',
  supplier: '停用供应商',
  customer: '停用客户'
};
const BAR_STATES = ['待准入', '合作中', '停用'];
const STATE_COLORS = { 待准入: '#D98A1F', 合作中: '#2E9E5B', 停用: '#C24B4B' };

function nowText() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  return '数据截至 ' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

const _sfc_main = {
  name: 'JcsjBoard',
  data() {
    return {
      kpiList: [],
      cover: {},
      supplierRows: [],
      levelList: [],
      warehouseRows: [],
      allGap: [],
      page: 1,
      pageSize: 20,
      categoryName: '',
      gapType: 'all',
      activeLevel: '',
      activeTab: 'gap',
      loadingAll: false,
      gapLoading: false,
      blockErr: { kpi: false, cover: false, supplier: false, level: false, warehouse: false, gap: false },
      asOfText: nowText(),
      charts: { ring: null, bar: null },
      seq: 0
    };
  },
  computed: {
    coverPercent() {
      const v = Number(this.cover.cover_rate || 0);
      return Math.max(0, Math.min(100, Math.round(v)));
    },
    coverRateText() {
      const raw = this.cover.cover_rate;
      if (raw === undefined || raw === null || raw === '') return '0.00';
      return Number(raw).toFixed(2);
    },
    filteredGap() {
      const type = this.gapType;
      const category = this.categoryName;
      const level = this.activeLevel;
      return (this.allGap || []).filter((r) => {
        if (type !== 'all' && r.gap_type !== type) return false;
        if (category && r.category !== category) return false;
        if (level && type === 'customer' && r.level && r.level !== level) return false;
        return true;
      });
    },
    gapRows() {
      const start = (this.page - 1) * this.pageSize;
      return this.filteredGap.slice(start, start + this.pageSize);
    },
    gapTotal() {
      return this.filteredGap.length;
    },
    warehouseGroups() {
      const map = {};
      (this.warehouseRows || []).forEach((r) => {
        const key = r.warehouse_code || r.warehouse_name;
        if (!map[key]) map[key] = { code: key, name: r.warehouse_name, cells: [] };
        if (map[key].cells.length < 10) map[key].cells.push(r);
      });
      return Object.keys(map).map((k) => map[k]);
    },
    suggestions() {
      const list = [
        { type: 'price', label: '缺生效价商品', count: Number(this.cover.miss_cnt || 0) },
        { type: 'sealed', label: '封存库位待处理', count: this.sealedCount() },
        { type: 'supplier', label: '停用供应商待核对', count: this.supplierStopCount() }
      ];
      return list.filter((i) => i.count > 0);
    }
  },
  mounted() {
    this.refreshAll();
    window.addEventListener('resize', this.resizeCharts);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCharts);
    Object.keys(this.charts).forEach((k) => {
      if (this.charts[k]) {
        this.charts[k].dispose();
        this.charts[k] = null;
      }
    });
  },
  methods: {
    num(v) {
      const n = Number(v || 0);
      return n.toLocaleString('zh-CN');
    },
    money(v) {
      return Number(v || 0).toFixed(2);
    },
    gapLabel(t) {
      return GAP_LABELS[t] || t;
    },
    sealedCount() {
      const row = (this.kpiList || []).find((r) => r.item_code === 'warehouse');
      return row ? Number(row.off_cnt || 0) : 0;
    },
    supplierStopCount() {
      return (this.supplierRows || [])
        .filter((r) => r.access_status === '停用')
        .reduce((sum, r) => sum + Number(r.supplier_cnt || 0), 0);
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
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_master_kpi', { page: 1, perPage: 20 });
        this.kpiList = r.rows;
        this.blockErr.kpi = false;
        this.$nextTick(this.renderRing);
      } catch (e) {
        this.blockErr.kpi = true;
      }
    },
    async loadCover() {
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_price_cover', { page: 1, perPage: 5 });
        this.cover = r.rows[0] || {};
        this.blockErr.cover = false;
      } catch (e) {
        this.blockErr.cover = true;
      }
    },
    async loadSupplier() {
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_supplier_dist', { page: 1, perPage: 50 });
        this.supplierRows = r.rows;
        this.blockErr.supplier = false;
        this.$nextTick(this.renderBar);
      } catch (e) {
        this.blockErr.supplier = true;
      }
    },
    async loadLevel() {
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_customer_level', { page: 1, perPage: 20 });
        this.levelList = r.rows;
        this.blockErr.level = false;
      } catch (e) {
        this.blockErr.level = true;
      }
    },
    async loadWarehouse() {
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_warehouse_matrix', { page: 1, perPage: 60 });
        this.warehouseRows = r.rows;
        this.blockErr.warehouse = false;
      } catch (e) {
        this.blockErr.warehouse = true;
      }
    },
    async loadGap() {
      if (this.allGap.length) return;
      await this.fetchGap();
    },
    async fetchGap() {
      const mySeq = ++this.seq;
      this.gapLoading = true;
      try {
        const r = await this.callService('/api/lc/data-service/jcsj_board_gap_list', { page: 1, perPage: 300 });
        if (mySeq !== this.seq) return;
        this.allGap = r.rows;
        this.blockErr.gap = false;
        if (this.page > 1 && this.filteredGap.length <= (this.page - 1) * this.pageSize) {
          this.page = 1;
        }
      } catch (e) {
        if (mySeq === this.seq) this.blockErr.gap = true;
      } finally {
        if (mySeq === this.seq) this.gapLoading = false;
      }
    },
    refreshAll() {
      this.loadingAll = true;
      Promise.all([
        this.loadKpi(),
        this.loadCover(),
        this.loadSupplier(),
        this.loadLevel(),
        this.loadWarehouse(),
        this.fetchGap()
      ]).then(() => {
        this.loadingAll = false;
        this.asOfText = nowText();
      });
    },
    renderRing() {
      const el = this.$refs.ringRef;
      if (!el) return;
      if (!this.charts.ring) this.charts.ring = echarts.init(el);
      const rows = this.kpiList || [];
      this.charts.ring.setOption(
        {
          color: ['#1B5FA8', '#2E9E5B', '#D98A1F', '#7FB6E8', '#5B6B82', '#C24B4B'],
          tooltip: { trigger: 'item', formatter: '{b}<br/>总量 {c} 条（{d}%）' },
          legend: { bottom: 0, itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 12, color: '#5B6B82' } },
          series: [
            {
              name: '总量',
              type: 'pie',
              radius: ['56%', '74%'],
              center: ['50%', '46%'],
              avoidLabelOverlap: true,
              label: { show: true, fontSize: 11, color: '#5B6B82', formatter: '{b}\n{c}' },
              labelLine: { length: 8, length2: 6 },
              data: rows.map((r) => ({ name: r.item_name, value: Number(r.total_cnt || 0), category: r.item_name }))
            },
            {
              name: '启用',
              type: 'pie',
              radius: ['36%', '50%'],
              center: ['50%', '46%'],
              label: { show: false },
              data: rows.map((r) => ({ name: r.item_name + '启用', value: Number(r.on_cnt || 0) }))
            }
          ]
        },
        true
      );
      this.charts.ring.off('click');
      this.charts.ring.on('click', (p) => {
        const name = (p && p.data && p.data.category) || '';
        const hit = (this.kpiList || []).find((r) => r.item_name === name);
        if (hit) this.drillCategory(hit);
      });
    },
    renderBar() {
      const el = this.$refs.barRef;
      if (!el) return;
      if (!this.charts.bar) this.charts.bar = echarts.init(el);
      const types = [];
      (this.supplierRows || []).forEach((r) => {
        if (types.indexOf(r.supplier_type) < 0) types.push(r.supplier_type);
      });
      const series = BAR_STATES.map((state) => ({
        name: state,
        type: 'bar',
        stack: 'access',
        barWidth: 14,
        itemStyle: { color: STATE_COLORS[state] },
        emphasis: { focus: 'series' },
        data: types.map((t) => {
          const hit = (this.supplierRows || []).find((r) => r.supplier_type === t && r.access_status === state);
          return hit ? Number(hit.supplier_cnt || 0) : 0;
        })
      }));
      this.charts.bar.setOption(
        {
          tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
          legend: { bottom: 0, itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 12, color: '#5B6B82' } },
          grid: { left: 8, right: 16, top: 16, bottom: 36, containLabel: true },
          xAxis: { type: 'category', data: types, axisLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { fontSize: 12, color: '#5B6B82' } },
          yAxis: { type: 'value', splitLine: { lineStyle: { color: '#EEF3FA' } }, axisLabel: { fontSize: 12, color: '#5B6B82' } },
          series
        },
        true
      );
      this.charts.bar.off('click');
      this.charts.bar.on('click', (p) => {
        this.supplierType = p.name;
        this.drillGap('supplier');
      });
    },
    resizeCharts() {
      if (this.charts.ring) this.charts.ring.resize();
      if (this.charts.bar) this.charts.bar.resize();
    },
    drillCategory(k) {
      this.categoryName = k.item_name;
      this.gapType = 'all';
      this.activeLevel = '';
      this.activeTab = 'category';
      this.page = 1;
      this.loadGap();
    },
    drillGap(type) {
      this.gapType = type;
      this.activeTab = 'gap';
      this.page = 1;
      if (type === 'supplier') this.categoryName = '供应商';
      if (type === 'sealed') this.categoryName = '仓库库位';
      if (type === 'price') this.categoryName = '商品';
      if (type === 'addr' || type === 'customer') this.categoryName = '客户';
      this.loadGap();
    },
    drillLevel(lv) {
      this.activeLevel = lv.price_level;
      this.categoryName = '客户';
      this.gapType = 'customer';
      this.activeTab = 'gap';
      this.page = 1;
      this.loadGap();
    },
    openWarehouse(g, c) {
      this.categoryName = '仓库库位';
      this.gapType = 'sealed';
      this.activeTab = 'gap';
      this.page = 1;
      this.loadGap();
      const query = { tab: 'warehouse', warehouse_code: g.code, location_code: c.location_code, record_id: c.record_id || '' };
      this.goto('/dynamic/lc_customer_jxc/jcsj-wh', query);
    },
    goAdjust(row) {
      this.goto('/dynamic/lc_price_rule_jxc/price-adjust', { product_id: row.record_id, product_code: row.code });
    },
    goMaintain(row) {
      const tab = row.category === '仓库库位' ? 'warehouse' : row.category === '供应商' ? 'supplier' : 'customer';
      this.goto('/dynamic/lc_customer_jxc/jcsj-wh', { tab, record_id: row.record_id });
    },
    goto(path, query) {
      if (this.$router && typeof this.$router.push === 'function') {
        this.$router.push({ path, query });
        return;
      }
      const qs = Object.keys(query || {})
        .filter((k) => query[k] !== undefined && query[k] !== '')
        .map((k) => k + '=' + encodeURIComponent(query[k]))
        .join('&');
      window.location.href = qs ? path + '?' + qs : path;
    },
    onPage(p) {
      this.page = p;
      this.loadGap();
    },
    onTabChange() {
      this.page = 1;
      this.loadGap();
    },
    clearCategory() {
      this.categoryName = '';
      this.page = 1;
      this.loadGap();
    },
    clearGap() {
      this.gapType = 'all';
      this.page = 1;
      this.loadGap();
    },
    clearLevel() {
      this.activeLevel = '';
    }
  }
};

const _hoisted_1 = {
  class: "jcsj-board",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "kb-band" };
const _hoisted_3 = { class: "kb-kpis" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "kb-kpi__name" };
const _hoisted_6 = { class: "kb-kpi__num" };
const _hoisted_7 = { class: "kb-kpi__sub" };
const _hoisted_8 = { class: "kb-cover__head" };
const _hoisted_9 = { class: "kb-cover__num" };
const _hoisted_10 = { class: "kb-cover__foot" };
const _hoisted_11 = { class: "kb-meta" };
const _hoisted_12 = { class: "kb-meta__time" };
const _hoisted_13 = { class: "kb-row kb-row--split" };
const _hoisted_14 = { class: "kb-card kb-card--ring" };
const _hoisted_15 = {
  ref: "ringRef",
  class: "kb-chart"
};
const _hoisted_16 = {
  key: 0,
  class: "kb-err"
};
const _hoisted_17 = {
  key: 1,
  class: "kb-empty"
};
const _hoisted_18 = { class: "kb-card kb-card--bar" };
const _hoisted_19 = {
  ref: "barRef",
  class: "kb-chart"
};
const _hoisted_20 = {
  key: 0,
  class: "kb-err"
};
const _hoisted_21 = {
  key: 1,
  class: "kb-empty"
};
const _hoisted_22 = { class: "kb-row kb-row--split" };
const _hoisted_23 = { class: "kb-card kb-card--level" };
const _hoisted_24 = { class: "kb-levels" };
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "kb-level__name" };
const _hoisted_27 = { class: "kb-level__num" };
const _hoisted_28 = { class: "kb-level__sub" };
const _hoisted_29 = { class: "kb-level__sub" };
const _hoisted_30 = {
  key: 0,
  class: "kb-err"
};
const _hoisted_31 = { class: "kb-card kb-card--wh" };
const _hoisted_32 = { class: "kb-wh__name" };
const _hoisted_33 = { class: "kb-wh__cells" };
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "kb-cell__code" };
const _hoisted_36 = { class: "kb-cell__state" };
const _hoisted_37 = {
  key: 0,
  class: "kb-err"
};
const _hoisted_38 = {
  key: 1,
  class: "kb-empty"
};
const _hoisted_39 = { class: "kb-row kb-row--detail" };
const _hoisted_40 = { class: "kb-card kb-card--table" };
const _hoisted_41 = { class: "kb-chips" };
const _hoisted_42 = {
  key: 0,
  class: "kb-chip"
};
const _hoisted_43 = {
  key: 1,
  class: "kb-chip"
};
const _hoisted_44 = {
  key: 2,
  class: "kb-chip"
};
const _hoisted_45 = { class: "kb-chips__count" };
const _hoisted_46 = { class: "kb-pager" };
const _hoisted_47 = {
  key: 0,
  class: "kb-empty"
};
const _hoisted_48 = {
  key: 1,
  class: "kb-loading"
};
const _hoisted_49 = { class: "kb-side" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = { class: "kb-side__num" };
const _hoisted_52 = { class: "kb-side__label" };
const _hoisted_53 = {
  key: 0,
  class: "kb-empty"
};

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($data.kpiList, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.item_code,
            type: "button",
            class: normalizeClass(["kb-kpi", { 'is-active': $data.categoryName === k.item_name }]),
            onClick: $event => ($options.drillCategory(k))
          }, [
            createElementVNode("span", _hoisted_5, toDisplayString(k.item_name), 1),
            createElementVNode("strong", _hoisted_6, toDisplayString($options.num(k.total_cnt)), 1),
            createElementVNode("span", _hoisted_7, [
              _cache[6] || (_cache[6] = createElementVNode("i", { class: "dot dot--on" }, null, -1)),
              createTextVNode("启用 " + toDisplayString($options.num(k.on_cnt)) + " · ", 1),
              _cache[7] || (_cache[7] = createElementVNode("i", { class: "dot dot--off" }, null, -1)),
              createTextVNode("停用 " + toDisplayString($options.num(k.off_cnt)), 1)
            ]),
            _cache[8] || (_cache[8] = createElementVNode("span", { class: "kb-kpi__hint" }, "点击下钻", -1))
          ], 10, _hoisted_4))
        }), 128)),
        ($data.blockErr.kpi)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "kb-kpi kb-kpi--err",
              onClick: _cache[0] || (_cache[0] = (...args) => ($options.loadKpi && $options.loadKpi(...args)))
            }, " 取数异常，点此重试 "))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", {
        class: normalizeClass(["kb-cover", { 'is-active': $data.gapType === 'price' }]),
        onClick: _cache[1] || (_cache[1] = $event => ($options.drillGap('price')))
      }, [
        createElementVNode("div", _hoisted_8, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "kb-cover__title" }, "价格规则覆盖率", -1)),
          createElementVNode("em", _hoisted_9, [
            createTextVNode(toDisplayString($options.coverRateText), 1),
            _cache[9] || (_cache[9] = createElementVNode("small", null, "%", -1))
          ])
        ]),
        createVNode(_component_el_progress, {
          percentage: $options.coverPercent,
          "stroke-width": 8,
          "show-text": false,
          color: "#1B5FA8"
        }, null, 8, ["percentage"]),
        createElementVNode("div", _hoisted_10, " 有生效规则 " + toDisplayString($options.num($data.cover.covered_cnt)) + " / 在用 " + toDisplayString($options.num($data.cover.active_cnt)) + " · 缺 " + toDisplayString($options.num($data.cover.miss_cnt)), 1)
      ], 2),
      createElementVNode("div", _hoisted_11, [
        createElementVNode("span", _hoisted_12, toDisplayString($data.asOfText), 1),
        createVNode(_component_el_button, {
          size: "small",
          loading: $data.loadingAll,
          onClick: $options.refreshAll
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "onClick"])
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        _cache[14] || (_cache[14] = createElementVNode("header", { class: "kb-card__head" }, [
          createElementVNode("span", { class: "kb-card__bar" }),
          createElementVNode("h3", { class: "kb-card__title" }, "六类主数据启停构成"),
          createElementVNode("span", { class: "kb-card__hint" }, "点扇区按类别下钻")
        ], -1)),
        createElementVNode("div", _hoisted_15, null, 512),
        ($data.blockErr.kpi)
          ? (openBlock(), createElementBlock("p", _hoisted_16, [
              _cache[13] || (_cache[13] = createTextVNode("取数异常 ", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: $options.loadKpi
              }, {
                default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]))
          : (!$data.kpiList.length)
            ? (openBlock(), createElementBlock("p", _hoisted_17, "六类主数据取数中，请稍候"))
            : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_18, [
        _cache[17] || (_cache[17] = createElementVNode("header", { class: "kb-card__head" }, [
          createElementVNode("span", { class: "kb-card__bar" }),
          createElementVNode("h3", { class: "kb-card__title" }, "供应商类别 × 准入状态"),
          createElementVNode("span", { class: "kb-card__hint" }, "点条段下钻供应商")
        ], -1)),
        createElementVNode("div", _hoisted_19, null, 512),
        ($data.blockErr.supplier)
          ? (openBlock(), createElementBlock("p", _hoisted_20, [
              _cache[16] || (_cache[16] = createTextVNode("取数异常 ", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: $options.loadSupplier
              }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]))
          : (!$data.supplierRows.length)
            ? (openBlock(), createElementBlock("p", _hoisted_21, "本期无供应商记录"))
            : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_22, [
      createElementVNode("div", _hoisted_23, [
        _cache[20] || (_cache[20] = createElementVNode("header", { class: "kb-card__head" }, [
          createElementVNode("span", { class: "kb-card__bar" }),
          createElementVNode("h3", { class: "kb-card__title" }, "客户价格等级矩阵"),
          createElementVNode("span", { class: "kb-card__hint" }, "5 档 · 点格看停用客户")
        ], -1)),
        createElementVNode("div", _hoisted_24, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($data.levelList, (lv) => {
            return (openBlock(), createElementBlock("button", {
              key: lv.price_level,
              type: "button",
              class: normalizeClass(["kb-level", { 'is-active': $data.activeLevel === lv.price_level }]),
              onClick: $event => ($options.drillLevel(lv))
            }, [
              createElementVNode("span", _hoisted_26, toDisplayString(lv.price_level), 1),
              createElementVNode("strong", _hoisted_27, toDisplayString($options.num(lv.cust_cnt)), 1),
              createElementVNode("span", _hoisted_28, "授信合计 " + toDisplayString($options.money(lv.credit_sum)), 1),
              createElementVNode("span", _hoisted_29, "停用 " + toDisplayString($options.num(lv.disabled_cnt)) + " · 户均 " + toDisplayString($options.money(lv.avg_credit)), 1)
            ], 10, _hoisted_25))
          }), 128))
        ]),
        ($data.blockErr.level)
          ? (openBlock(), createElementBlock("p", _hoisted_30, [
              _cache[19] || (_cache[19] = createTextVNode("取数异常 ", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: $options.loadLevel
              }, {
                default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_31, [
        _cache[23] || (_cache[23] = createElementVNode("header", { class: "kb-card__head" }, [
          createElementVNode("span", { class: "kb-card__bar" }),
          createElementVNode("h3", { class: "kb-card__title" }, "仓库 × 库位启用/封存"),
          createElementVNode("span", { class: "kb-card__hint" }, "封存格可去维护")
        ], -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList($options.warehouseGroups, (g) => {
          return (openBlock(), createElementBlock("div", {
            key: g.code,
            class: "kb-wh"
          }, [
            createElementVNode("div", _hoisted_32, toDisplayString(g.name), 1),
            createElementVNode("div", _hoisted_33, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(g.cells, (c) => {
                return (openBlock(), createElementBlock("button", {
                  key: c.location_code,
                  type: "button",
                  class: normalizeClass(["kb-cell", c.location_status === '封存' ? 'kb-cell--sealed' : 'kb-cell--on']),
                  onClick: $event => ($options.openWarehouse(g, c))
                }, [
                  createElementVNode("span", _hoisted_35, toDisplayString(c.location_code), 1),
                  createElementVNode("span", _hoisted_36, toDisplayString(c.location_status), 1)
                ], 10, _hoisted_34))
              }), 128))
            ])
          ]))
        }), 128)),
        ($data.blockErr.warehouse)
          ? (openBlock(), createElementBlock("p", _hoisted_37, [
              _cache[22] || (_cache[22] = createTextVNode("取数异常 ", -1)),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                onClick: $options.loadWarehouse
              }, {
                default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ]))
          : (!$data.warehouseRows.length)
            ? (openBlock(), createElementBlock("p", _hoisted_38, "本期无仓库库位记录"))
            : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_39, [
      createElementVNode("div", _hoisted_40, [
        createVNode(_component_el_tabs, {
          modelValue: $data.activeTab,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => (($data.activeTab) = $event)),
          onTabChange: $options.onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "按类别下钻",
              name: "category"
            }),
            createVNode(_component_el_tab_pane, {
              label: "按缺项类型",
              name: "gap"
            })
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"]),
        createElementVNode("div", _hoisted_41, [
          ($data.categoryName)
            ? (openBlock(), createElementBlock("span", _hoisted_42, [
                createTextVNode(toDisplayString($data.categoryName), 1),
                createElementVNode("i", {
                  class: "kb-chip__x",
                  onClick: _cache[3] || (_cache[3] = (...args) => ($options.clearCategory && $options.clearCategory(...args)))
                }, "×")
              ]))
            : createCommentVNode("", true),
          ($data.gapType !== 'all')
            ? (openBlock(), createElementBlock("span", _hoisted_43, [
                createTextVNode(toDisplayString($options.gapLabel($data.gapType)), 1),
                createElementVNode("i", {
                  class: "kb-chip__x",
                  onClick: _cache[4] || (_cache[4] = (...args) => ($options.clearGap && $options.clearGap(...args)))
                }, "×")
              ]))
            : createCommentVNode("", true),
          ($data.activeLevel)
            ? (openBlock(), createElementBlock("span", _hoisted_44, [
                createTextVNode("等级 " + toDisplayString($data.activeLevel), 1),
                createElementVNode("i", {
                  class: "kb-chip__x",
                  onClick: _cache[5] || (_cache[5] = (...args) => ($options.clearLevel && $options.clearLevel(...args)))
                }, "×")
              ]))
            : createCommentVNode("", true),
          createElementVNode("span", _hoisted_45, "共 " + toDisplayString($options.gapTotal) + " 条", 1)
        ]),
        createElementVNode("div", {
          class: normalizeClass(["kb-table-wrap", { 'is-loading': $data.gapLoading }])
        }, [
          createVNode(_component_el_table, {
            data: $options.gapRows,
            size: "small",
            border: "",
            height: "300"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "gap_label",
                label: "缺项",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "code",
                label: "编码",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "name",
                label: "名称",
                "min-width": "150"
              }),
              createVNode(_component_el_table_column, {
                prop: "category",
                label: "类别",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: "状态",
                width: "90"
              }),
              createVNode(_component_el_table_column, {
                prop: "detail",
                label: "说明",
                "min-width": "200"
              }),
              createVNode(_component_el_table_column, {
                label: "处理",
                width: "110"
              }, {
                default: withCtx((scope) => [
                  (scope.row.target_page === 'price-adjust')
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 0,
                        link: "",
                        type: "primary",
                        onClick: $event => ($options.goAdjust(scope.row))
                      }, {
                        default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                          createTextVNode("去调价", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]))
                    : (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        link: "",
                        type: "primary",
                        onClick: $event => ($options.goMaintain(scope.row))
                      }, {
                        default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                          createTextVNode("去维护", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ], 2),
        createElementVNode("div", _hoisted_46, [
          (!$options.gapRows.length && !$data.gapLoading)
            ? (openBlock(), createElementBlock("span", _hoisted_47, "当前筛选无缺项记录，可切换类别或点刷新"))
            : createCommentVNode("", true),
          ($data.gapLoading)
            ? (openBlock(), createElementBlock("span", _hoisted_48, "加载中，请稍候"))
            : createCommentVNode("", true),
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: $options.gapTotal,
            "page-size": $data.pageSize,
            "current-page": $data.page,
            onCurrentChange: $options.onPage
          }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
        ])
      ]),
      createElementVNode("aside", _hoisted_49, [
        _cache[27] || (_cache[27] = createElementVNode("header", { class: "kb-side__head" }, "维护建议", -1)),
        (openBlock(true), createElementBlock(Fragment, null, renderList($options.suggestions, (s) => {
          return (openBlock(), createElementBlock("button", {
            key: s.type,
            type: "button",
            class: "kb-side__item",
            onClick: $event => ($options.drillGap(s.type))
          }, [
            createElementVNode("span", _hoisted_51, toDisplayString($options.num(s.count)), 1),
            createElementVNode("span", _hoisted_52, toDisplayString(s.label), 1),
            _cache[26] || (_cache[26] = createElementVNode("span", { class: "kb-side__go" }, "去处理", -1))
          ], 8, _hoisted_50))
        }), 128)),
        (!$options.suggestions.length)
          ? (openBlock(), createElementBlock("p", _hoisted_53, "本期无需处理"))
          : createCommentVNode("", true)
      ])
    ])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-aee1ac25"]]);

export { Page, Page as default };
