const { resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, normalizeClass, createCommentVNode, createTextVNode, withKeys, withModifiers, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  kpi: '/api/lc/data-service/stock_board_kpi',
  aging: '/api/lc/data-service/stock_board_aging',
  slow: '/api/lc/data-service/stock_board_slow',
  expiring: '/api/lc/data-service/stock_board_expiring',
  trend: '/api/lc/data-service/stock_board_trend',
  location: '/api/lc/data-service/stock_board_location',
  layer: '/api/lc/data-service/stock_board_layer'
};

const LAYERS = [
  { key: '0-30', label: '0–30 天', color: '#1B5FA8' },
  { key: '31-90', label: '31–90 天', color: '#7FB6E8' },
  { key: '91-180', label: '91–180 天', color: '#D98A1F' },
  { key: '180+', label: '180 天以上', color: '#C24B4B' }
];

const PAGE_SIZE = 8;

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}
function ymd(d) {
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}
function nowText() {
  const d = new Date();
  return ymd(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}
function dayDiff(fromYmd, toYmd) {
  if (!fromYmd) return 0;
  const a = new Date(String(fromYmd).slice(0, 10).replace(/-/g, '/'));
  const b = new Date(String(toYmd).slice(0, 10).replace(/-/g, '/'));
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return 0;
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

const _sfc_main = {
  name: 'StockBoard',
  data() {
    return {
      baseDate: ymd(new Date()),
      whKey: 'ALL',
      tab: 'slow',
      pageNo: 1,
      PAGE_SIZE,
      activeLayer: '',
      slowOnly: false,
      tier: 0,
      asOfText: '',
      loadingAll: false,
      agingLoading: false,
      expLoading: false,
      err: { kpi: false, aging: false, expiring: false, trend: false, location: false },
      kpiRows: [],
      agingRows: [],
      slowRowsRaw: [],
      expiringRows: [],
      trendRows: [],
      locationRows: [],
      layerRows: [],
      drillVisible: false,
      drillRow: null,
      charts: { aging: null, trend: null }
    };
  },
  computed: {
    whOptions() {
      const seen = [];
      (this.kpiRows || []).forEach((r) => {
        const key = String(r.warehouse_name || '未登记仓库');
        if (seen.indexOf(key) < 0) seen.push(key);
      });
      return seen.map((k) => ({ key: k, name: k }));
    },
    whName() {
      if (this.whKey === 'ALL') return '全部仓库';
      return this.whKey === 'ALL' ? '全部仓库' : String(this.whKey);
    },
    scopeText() {
      return LAYERS.map((l) => l.label).join(' / ') + ' · 批次生产日期起算，无批次回退建账日';
    },
    scopeAging() {
      const rows = this.agingRows || [];
      if (this.whKey === 'ALL') return rows;
      return rows.filter((r) => String(r.warehouse_name || '') === String(this.whKey));
    },
    kpiCards() {
      const rows = this.kpiRows || [];
      const scoped = this.whKey === 'ALL' ? rows : rows.filter((r) => String(r.warehouse_name || '') === String(this.whKey));
      const totalQty = scoped.reduce((s, r) => s + num(r.stock_qty), 0);
      const amount = scoped.reduce((s, r) => s + num(r.amount), 0);
      const avail = scoped.reduce((s, r) => s + num(r.available_qty), 0);
      const slowAmt = scoped.reduce((s, r) => s + num(r.slow_amount), 0);
      const sku = scoped.reduce((s, r) => s + num(r.sku_cnt), 0);
      const slowCnt = scoped.reduce((s, r) => s + num(r.slow_cnt), 0);
      const slowPct = amount > 0 ? ((slowAmt / amount) * 100).toFixed(1) : '0.0';
      return [
        { key: 'qty', name: '库存总量', text: this.num(totalQty) + ' 件', sub: sku + ' 个台账仓位（SKU×库位）', hint: 'Σ 现存数量' },
        { key: 'amount', name: '库存金额', text: '¥' + this.money(amount), sub: '成本单价 × 现存数量', hint: '与库龄四层金额合计一致' },
        { key: 'avail', name: '可用量', text: this.num(avail) + ' 件', sub: '锁定 ' + this.num(totalQty - avail) + ' 件', hint: 'Σ 可用数量' },
        { key: 'slow', name: '呆滞金额', text: '¥' + this.money(slowAmt), sub: '占库存金额 ' + slowPct + '% · ' + slowCnt + ' 个仓位', hint: '点此只看呆滞' }
      ];
    },
    layers() {
      const totals = LAYERS.map((l) => ({ ...l, amount: 0, skuSet: {} }));
      const groups = {};
      (this.layerRows || []).forEach((b) => {
        const k = String(b.stock_id);
        if (!groups[k]) groups[k] = [];
        groups[k].push(b);
      });
      const pick = (d) => (d <= 30 ? 0 : d <= 90 ? 1 : d <= 180 ? 2 : 3);
      this.scopeAging.forEach((row) => {
        const list = groups[String(row.id)] || [];
        const amt = num(row.amount);
        if (!list.length) {
          const i = pick(this.ageDays(row));
          totals[i].amount += amt;
          totals[i].skuSet[String(row.id)] = 1;
          return;
        }
        let qtySum = 0;
        list.forEach((b) => {
          qtySum += num(b.batch_qty);
        });
        list.forEach((b) => {
          const i = pick(this.ageDays({ age_date: b.produce_date }));
          totals[i].amount += qtySum > 0 ? (amt * num(b.batch_qty)) / qtySum : 0;
          totals[i].skuSet[String(row.id)] = 1;
        });
      });
      const totalAmt = totals.reduce((a, l) => a + l.amount, 0);
      let acc = 0;
      return totals.map((l, i) => {
        const pct = i === totals.length - 1 ? Number((100 - acc).toFixed(1)) : Number((totalAmt > 0 ? (l.amount / totalAmt) * 100 : 0).toFixed(1));
        acc = Number((acc + pct).toFixed(1));
        return { ...l, amount: Number(l.amount.toFixed(2)), pct: totalAmt > 0 ? pct : 0, sku: Object.keys(l.skuSet).length };
      });
    },
    tiers() {
      const base = this.baseDate;
      const rows = (this.expiringRows || []).filter((r) => this.whKey === 'ALL' || String(r.warehouse_name || '') === String(this.whKey));
      const t30 = { cnt: 0, amount: 0 };
      const t90 = { cnt: 0, amount: 0 };
      rows.forEach((r) => {
        const d = dayDiff(base, r.expire_date);
        if (d < 0) return;
        if (d <= 30) {
          t30.cnt += 1;
          t30.amount += num(r.amount);
        } else if (d <= 90) {
          t90.cnt += 1;
          t90.amount += num(r.amount);
        }
      });
      return { t30, t90 };
    },
    trendMonths() {
      return (this.trendRows || []).map((r) => r.ym);
    },
    locationRanks() {
      const rows = (this.locationRows || []).filter((r) => this.whKey === 'ALL' || String(r.warehouse_name || '') === String(this.whKey));
      const sorted = rows.slice().sort((a, b) => num(b.amount) - num(a.amount));
      const top = sorted.slice(0, 8);
      const max = top.length ? num(top[0].amount) : 0;
      return top.map((r) => ({ ...r, barW: max > 0 ? Math.max(4, Math.round((num(r.amount) / max) * 100)) : 4 }));
    },
    slowRows() {
      const rows = this.scopeAging.filter((r) => String(r.stock_status || '') === '呆滞');
      const filtered = this.activeLayer ? rows.filter((r) => this.layerOf(r) === this.activeLayer) : rows;
      const base = filtered.slice();
      if (this.slowRowsRaw.length) {
        const map = {};
        this.slowRowsRaw.forEach((r) => {
          map[String(r.id)] = r;
        });
        base.forEach((r) => {
          if (!r.last_move_date && map[String(r.id)]) r.last_move_date = map[String(r.id)].last_move_date;
        });
      }
      return base.sort((a, b) => {
        const d = this.ageDays(b) - this.ageDays(a);
        return d !== 0 ? d : num(b.amount) - num(a.amount);
      });
    },
    expRows() {
      const base = this.baseDate;
      const rows = (this.expiringRows || []).filter((r) => this.whKey === 'ALL' || String(r.warehouse_name || '') === String(this.whKey));
      let list = rows
        .map((r) => ({ ...r, daysLeft: dayDiff(base, r.expire_date) }))
        .filter((r) => r.daysLeft >= 0);
      if (this.tier === 30) list = list.filter((r) => r.daysLeft <= 30);
      if (this.tier === 90) list = list.filter((r) => r.daysLeft > 30 && r.daysLeft <= 90);
      return list.sort((a, b) => {
        if (a.daysLeft !== b.daysLeft) return a.daysLeft - b.daysLeft;
        return String(a.batch_no).localeCompare(String(b.batch_no));
      });
    },
    currentRows() {
      return this.tab === 'slow' ? this.slowRows : this.expRows;
    },
    pageRows() {
      const start = (this.pageNo - 1) * PAGE_SIZE;
      return this.currentRows.slice(start, start + PAGE_SIZE);
    },
    tabMeta() {
      if (this.tab === 'slow') {
        const layer = this.activeLayer ? '库龄层 ' + this.layerLabel(this.activeLayer) : '全部库龄层';
        return '按库龄天数降序 · ' + layer + ' · 每页 ' + PAGE_SIZE + ' 条';
      }
      const tierText = this.tier === 30 ? '≤30 天' : this.tier === 90 ? '31–90 天' : '全部临期档';
      return '按有效期升序 · ' + tierText + ' · 每页 ' + PAGE_SIZE + ' 条';
    },
    drillBatches() {
      if (!this.drillRow) return [];
      const base = this.baseDate;
      const id = String(this.drillRow.id || '');
      return (this.expiringRows || [])
        .filter((b) => String(b.stock_id) === id)
        .map((b) => ({ ...b, daysLeft: dayDiff(base, b.expire_date) }))
        .sort((a, b) => a.daysLeft - b.daysLeft);
    }
  },
  mounted() {
    this.loadAll();
    window.addEventListener('resize', this.resizeCharts);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCharts);
    if (this.charts.aging) this.charts.aging.dispose();
    if (this.charts.trend) this.charts.trend.dispose();
  },
  methods: {
    num(v) {
      return num(v).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
    },
    money(v) {
      return num(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    ageDays(row) {
      if (!row) return 0;
      if (row.age_date) return Math.max(0, dayDiff(row.age_date, this.baseDate));
      return Math.max(0, num(row.aging_days));
    },
    layerOf(row) {
      const d = this.ageDays(row);
      if (d <= 30) return '0-30';
      if (d <= 90) return '31-90';
      if (d <= 180) return '91-180';
      return '180+';
    },
    layerLabel(key) {
      const hit = LAYERS.find((l) => l.key === key);
      return hit ? hit.label : key;
    },
    ageTone(d) {
      if (d > 180) return 'is-danger';
      if (d > 90) return 'is-warn';
      return '';
    },
    expTone(d) {
      if (d <= 30) return 'is-danger';
      if (d <= 90) return 'is-warn';
      return '';
    },
    async callService(url, perPage) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: perPage || 500 } });
      const body = res && res.data ? res.data : res;
      return (body && body.rows) || [];
    },
    onBaseChange() {
      this.pageNo = 1;
      this.$nextTick(this.renderAging);
    },
    onWhChange() {
      this.pageNo = 1;
      this.$nextTick(this.renderAging);
    },
    setWh(key) {
      this.whKey = key;
      this.pageNo = 1;
      this.$nextTick(this.renderAging);
    },
    postWh(r) {
      if (!r || !r.warehouse_name) return;
      this.whKey = String(r.warehouse_name);
      this.pageNo = 1;
      ElMessage.success('已按库位所属仓库筛选：' + (r.warehouse_name || '未登记仓库'));
      this.$nextTick(this.renderAging);
    },
    pickLayer(key) {
      this.activeLayer = this.activeLayer === key ? '' : key;
      this.pageNo = 1;
      this.$nextTick(this.renderAging);
    },
    onKpiClick(k) {
      if (k.key !== 'slow') return;
      this.slowOnly = !this.slowOnly;
      this.activeLayer = '';
      this.tab = 'slow';
      this.pageNo = 1;
      this.$nextTick(this.renderAging);
    },
    pickTier(t) {
      this.tier = this.tier === t ? 0 : t;
      this.tab = 'expiring';
      this.pageNo = 1;
      this.$nextTick(this.renderTrend);
    },
    onTabChange() {
      this.tier = this.tab === 'expiring' ? this.tier : 0;
      this.pageNo = 1;
    },
    onPage(p) {
      this.pageNo = p;
    },
    async loadKpi() {
      try {
        this.kpiRows = await this.callService(SERVICES.kpi, 200);
        this.err.kpi = false;
      } catch (e) {
        this.err.kpi = true;
      }
    },
    async loadAging() {
      this.agingLoading = true;
      try {
        this.agingRows = await this.callService(SERVICES.aging, 500);
        this.err.aging = false;
      } catch (e) {
        this.err.aging = true;
      } finally {
        this.agingLoading = false;
        this.$nextTick(this.renderAging);
      }
    },
    async loadSlow() {
      try {
        this.slowRowsRaw = await this.callService(SERVICES.slow, 100);
      } catch (e) {
        this.slowRowsRaw = [];
      }
    },
    async loadExpiring() {
      this.expLoading = true;
      try {
        this.expiringRows = await this.callService(SERVICES.expiring, 500);
        this.err.expiring = false;
      } catch (e) {
        this.err.expiring = true;
      } finally {
        this.expLoading = false;
      }
    },
    async loadTrend() {
      try {
        this.trendRows = await this.callService(SERVICES.trend, 60);
        this.err.trend = false;
        this.$nextTick(this.renderTrend);
      } catch (e) {
        this.err.trend = true;
      }
    },
    async loadLayer() {
      try {
        this.layerRows = await this.callService(SERVICES.layer, 500);
      } catch (e) {
        this.layerRows = [];
      }
    },
    async loadLocation() {
      try {
        this.locationRows = await this.callService(SERVICES.location, 200);
        this.err.location = false;
      } catch (e) {
        this.err.location = true;
      }
    },
    async loadAll() {
      this.loadingAll = true;
      await Promise.all([this.loadKpi(), this.loadAging(), this.loadSlow(), this.loadExpiring(), this.loadTrend(), this.loadLocation(), this.loadLayer()]);
      this.loadingAll = false;
      this.asOfText = nowText();
      this.$nextTick(() => {
        this.renderAging();
        this.renderTrend();
      });
    },
    refreshAll() {
      this.loadAll();
    },
    renderAging() {
      const el = this.$refs.agingRef;
      if (!el) return;
      if (!this.charts.aging) this.charts.aging = echarts.init(el);
      const layers = this.layers;
      const total = layers.reduce((s, l) => s + num(l.amount), 0);
      const data = layers.map((l) => ({
        name: l.label,
        value: Number(num(l.amount).toFixed(2)),
        key: l.key,
        itemStyle: { opacity: this.activeLayer && this.activeLayer !== l.key ? 0.32 : 1 }
      }));
      this.charts.aging.setOption(
        {
          color: LAYERS.map((l) => l.color),
          tooltip: {
            trigger: 'item',
            formatter: (p) =>
              p.name + '<br/>金额 ¥' + this.money(p.value) + '<br/>占库存金额 ' + (p.percent != null ? p.percent.toFixed(1) : '0.0') + '%'
          },
          graphic:
            total > 0
              ? [{ type: 'text', left: 'center', top: '42%', style: { text: '库存金额', fill: '#7B8BA3', fontSize: 12 }, silent: true },
                 { type: 'text', left: 'center', top: '50%', style: { text: '¥' + this.money(total), fill: '#12386E', fontSize: 16, fontWeight: 700 }, silent: true }]
              : [{ type: 'text', left: 'center', top: '48%', style: { text: '暂无台账金额', fill: '#7B8BA3', fontSize: 13 }, silent: true }],
          series: [
            {
              name: '库龄分层',
              type: 'pie',
              radius: ['52%', '74%'],
              center: ['50%', '50%'],
              avoidLabelOverlap: true,
              itemStyle: { borderColor: '#fff', borderWidth: 2 },
              label: { show: true, fontSize: 11, color: '#5B6B82', formatter: '{b}\n{d}%' },
              labelLine: { length: 8, length2: 6 },
              data
            }
          ]
        },
        true
      );
      this.charts.aging.off('click');
      this.charts.aging.on('click', (p) => {
        const key = p && p.data && p.data.key;
        if (key) this.pickLayer(key);
      });
    },
    renderTrend() {
      const el = this.$refs.trendRef;
      if (!el) return;
      if (!this.charts.trend) this.charts.trend = echarts.init(el);
      const months = this.trendMonths;
      const s = [
        { name: '入库', key: 'in_qty', color: '#2E9E5B' },
        { name: '出库', key: 'out_qty', color: '#1B5FA8' },
        { name: '调拨', key: 'move_qty', color: '#7FB6E8' },
        { name: '盘点调整', key: 'check_qty', color: '#D98A1F' }
      ];
      this.charts.trend.setOption(
        {
          tooltip: { trigger: 'axis', axisPointer: { type: 'line' } },
          legend: { bottom: 0, itemWidth: 10, itemHeight: 10, textStyle: { fontSize: 12, color: '#5B6B82' } },
          grid: { left: 8, right: 16, top: 16, bottom: 40, containLabel: true },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: months,
            axisLine: { lineStyle: { color: '#E3ECF7' } },
            axisLabel: { fontSize: 11, color: '#5B6B82' }
          },
          yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: '#EEF3FA' } },
            axisLabel: { fontSize: 11, color: '#5B6B82' }
          },
          series: s.map((x) => ({
            name: x.name,
            type: 'line',
            smooth: true,
            symbolSize: 5,
            itemStyle: { color: x.color },
            lineStyle: { width: 2, color: x.color },
            areaStyle: { opacity: 0.14, color: x.color },
            data: (this.trendRows || []).map((r) => Number(num(r[x.key]).toFixed(2)))
          }))
        },
        true
      );
    },
    resizeCharts() {
      if (this.charts.aging) this.charts.aging.resize();
      if (this.charts.trend) this.charts.trend.resize();
    },
    openDrill(row) {
      if (!row) return;
      this.drillRow = { ...row, aging_days: this.ageDays(row) };
      this.drillVisible = true;
    },
    openDrillBatch(batch) {
      if (!batch) return;
      const hit = (this.agingRows || []).find((r) => String(r.id) === String(batch.stock_id));
      this.drillRow = hit
        ? { ...hit, aging_days: this.ageDays(hit) }
        : {
            id: batch.stock_id,
            product_name: batch.product_name,
            product_code: batch.product_code,
            warehouse_name: batch.warehouse_name,
            location_code: batch.location_code,
            stock_qty: batch.batch_qty,
            available_qty: num(batch.batch_qty) - num(batch.frozen_qty),
            cost_price: batch.cost_price,
            amount: batch.amount,
            stock_status: (batch.batch_status || '') + '批次',
            batch_cnt: 0,
            last_move_date: ''
          };
      this.drillVisible = true;
    },
    openForm() {
      const id = this.drillRow && this.drillRow.id;
      if (!id) {
        ElMessage.warning('该批次未关联台账，无法打开原单');
        return;
      }
      const href = this.$router.resolve({ path: '/dynamic/lc_stock_jxc/form', query: { id: String(id), mode: 'view' } }).href;
      window.open(href, '_blank');
    },
    exportDetail() {
      const rows = this.currentRows;
      if (!rows.length) {
        ElMessage.warning('当前筛选无可导出明细');
        return;
      }
      let head;
      let lines;
      if (this.tab === 'slow') {
        head = ['库龄基准日', '仓库', '商品名称', '商品编码', '库位', '现存数量', '可用数量', '库存金额', '库龄天数', '库存状态', '最近变动'];
        lines = rows.map((r) => [
          this.baseDate,
          r.warehouse_name || '',
          r.product_name || '',
          r.product_code || '',
          (r.warehouse_name || '') + ' / ' + (r.location_code || ''),
          num(r.stock_qty).toFixed(2),
          num(r.available_qty).toFixed(2),
          num(r.amount).toFixed(2),
          String(this.ageDays(r)),
          r.stock_status || '',
          r.last_move_date || ''
        ]);
      } else {
        head = ['库龄基准日', '仓库', '批次号', '商品名称', '库位', '有效期', '剩余天数', '批次量', '冻结量', '涉及金额', '批次状态'];
        lines = rows.map((r) => [
          this.baseDate,
          r.warehouse_name || '',
          r.batch_no || '',
          r.product_name || '',
          (r.warehouse_name || '') + ' / ' + (r.location_code || ''),
          r.expire_date || '',
          String(r.daysLeft),
          num(r.batch_qty).toFixed(2),
          num(r.frozen_qty).toFixed(2),
          num(r.amount).toFixed(2),
          r.batch_status || ''
        ]);
      }
      const csv = [head.join(',')]
        .concat(
          lines.map((cells) =>
            cells
              .map((c) => {
                const v = String(c == null ? '' : c);
                return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
              })
              .join(',')
          )
        )
        .join('\r\n');
      const name = '库存健康库龄_' + (this.tab === 'slow' ? '呆滞明细' : '临期批次') + '_' + this.baseDate + '_' + (this.whKey === 'ALL' ? '全部仓库' : this.whName) + '.csv';
      if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
        window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
        ElMessage.success('已导出 ' + rows.length + ' 行：' + name);
      } else {
        ElMessage.warning('下载器未就绪，请刷新页面后重试');
      }
    }
  }
};

const _hoisted_1 = {
  class: "sb",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "sb-top" };
const _hoisted_3 = { class: "sb-top__row" };
const _hoisted_4 = { class: "sb-top__ctrl" };
const _hoisted_5 = { class: "sb-field" };
const _hoisted_6 = { class: "sb-field" };
const _hoisted_7 = { class: "sb-scope" };
const _hoisted_8 = { class: "sb-scope__v" };
const _hoisted_9 = { class: "sb-top__meta" };
const _hoisted_10 = { class: "sb-cut" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "sb-band" };
const _hoisted_14 = { class: "sb-kpis" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "sb-kpi__name" };
const _hoisted_17 = { class: "sb-kpi__num" };
const _hoisted_18 = { class: "sb-kpi__sub" };
const _hoisted_19 = { class: "sb-kpi__hint" };
const _hoisted_20 = {
  key: 0,
  class: "sb-chips"
};
const _hoisted_21 = {
  key: 0,
  class: "sb-chip"
};
const _hoisted_22 = {
  key: 1,
  class: "sb-chip"
};
const _hoisted_23 = {
  key: 2,
  class: "sb-chip"
};
const _hoisted_24 = { class: "sb-grid sb-grid--charts" };
const _hoisted_25 = { class: "sb-card sb-card--aging" };
const _hoisted_26 = { class: "sb-cardhead" };
const _hoisted_27 = { class: "sb-agingbody" };
const _hoisted_28 = {
  ref: "agingRef",
  class: "sb-chart sb-chart--ring"
};
const _hoisted_29 = { class: "sb-layers" };
const _hoisted_30 = ["onClick", "onKeydown"];
const _hoisted_31 = { class: "sb-layer__name" };
const _hoisted_32 = { class: "sb-layer__amt" };
const _hoisted_33 = { class: "sb-layer__pct" };
const _hoisted_34 = { class: "sb-layer__sku" };
const _hoisted_35 = {
  key: 1,
  class: "sb-skl"
};
const _hoisted_36 = {
  key: 2,
  class: "sb-empty"
};
const _hoisted_37 = { class: "sb-card sb-card--trend" };
const _hoisted_38 = {
  ref: "trendRef",
  class: "sb-chart sb-chart--trend"
};
const _hoisted_39 = {
  key: 1,
  class: "sb-empty"
};
const _hoisted_40 = { class: "sb-grid sb-grid--mid" };
const _hoisted_41 = { class: "sb-card sb-card--exp" };
const _hoisted_42 = { class: "sb-tiers" };
const _hoisted_43 = { class: "sb-tier__n" };
const _hoisted_44 = { class: "sb-tier__v" };
const _hoisted_45 = { class: "sb-tier__n" };
const _hoisted_46 = { class: "sb-tier__v" };
const _hoisted_47 = { class: "sb-card sb-card--rank" };
const _hoisted_48 = { class: "sb-rank" };
const _hoisted_49 = ["onClick", "onKeydown"];
const _hoisted_50 = ["title"];
const _hoisted_51 = { class: "sb-rank__bar" };
const _hoisted_52 = { class: "sb-rank__amt" };
const _hoisted_53 = { class: "sb-rank__sku" };
const _hoisted_54 = {
  key: 1,
  class: "sb-empty"
};
const _hoisted_55 = { class: "sb-card sb-card--detail" };
const _hoisted_56 = { class: "sb-cardhead sb-cardhead--detail" };
const _hoisted_57 = { class: "sb-badge" };
const _hoisted_58 = { class: "sb-dim" };
const _hoisted_59 = ["disabled"];
const _hoisted_60 = {
  key: 0,
  class: "sb-tablewrap"
};
const _hoisted_61 = {
  key: 1,
  class: "sb-tablewrap"
};
const _hoisted_62 = { class: "sb-pager" };
const _hoisted_63 = {
  key: 0,
  class: "sb-drill"
};
const _hoisted_64 = { class: "sb-drill__hd" };
const _hoisted_65 = { class: "sb-drill__code" };
const _hoisted_66 = { class: "sb-tag" };
const _hoisted_67 = { class: "sb-drill__grid" };
const _hoisted_68 = { class: "sb-drill__sec" };

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, [
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "sb-field__label" }, "库龄基准日", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: $data.baseDate,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.baseDate) = $event)),
              type: "date",
              size: "small",
              "value-format": "YYYY-MM-DD",
              clearable: false,
              class: "sb-date",
              onChange: $options.onBaseChange
            }, null, 8, ["modelValue", "onChange"])
          ]),
          createElementVNode("span", _hoisted_6, [
            _cache[21] || (_cache[21] = createElementVNode("span", { class: "sb-field__label" }, "仓库范围", -1)),
            createVNode(_component_el_select, {
              modelValue: $data.whKey,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => (($data.whKey) = $event)),
              size: "small",
              class: "sb-select",
              onChange: $options.onWhChange
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部仓库",
                  value: "ALL"
                }),
                (openBlock(true), createElementBlock(Fragment, null, renderList($options.whOptions, (w) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: w.key,
                    label: w.name,
                    value: w.key
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue", "onChange"])
          ]),
          createElementVNode("span", _hoisted_7, [
            _cache[22] || (_cache[22] = createElementVNode("em", { class: "sb-scope__k" }, "库龄口径", -1)),
            createElementVNode("span", _hoisted_8, toDisplayString($options.scopeText), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString($data.asOfText || '—'), 1),
          createElementVNode("button", {
            type: "button",
            class: "sb-btn",
            disabled: $data.loadingAll,
            onClick: _cache[2] || (_cache[2] = (...args) => ($options.refreshAll && $options.refreshAll(...args)))
          }, toDisplayString($data.loadingAll ? '刷新中' : '刷新'), 9, _hoisted_11),
          createElementVNode("button", {
            type: "button",
            class: "sb-btn sb-btn--ghost",
            disabled: !$options.currentRows.length,
            onClick: _cache[3] || (_cache[3] = (...args) => ($options.exportDetail && $options.exportDetail(...args)))
          }, " 导出明细 ", 8, _hoisted_12)
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["sb-kpi", { 'is-active': k.key === 'slow' && $data.slowOnly }]),
            onClick: $event => ($options.onKpiClick(k))
          }, [
            createElementVNode("span", _hoisted_16, toDisplayString(k.name), 1),
            createElementVNode("strong", _hoisted_17, toDisplayString(k.text), 1),
            createElementVNode("span", _hoisted_18, toDisplayString(k.sub), 1),
            createElementVNode("span", _hoisted_19, toDisplayString(k.hint), 1)
          ], 10, _hoisted_15))
        }), 128)),
        ($data.err.kpi)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "sb-kpi sb-kpi--err",
              onClick: _cache[4] || (_cache[4] = (...args) => ($options.loadKpi && $options.loadKpi(...args)))
            }, "取数异常，点此重试"))
          : createCommentVNode("", true)
      ]),
      ($data.activeLayer || $data.whKey !== 'ALL' || $data.slowOnly)
        ? (openBlock(), createElementBlock("div", _hoisted_20, [
            ($data.whKey !== 'ALL')
              ? (openBlock(), createElementBlock("span", _hoisted_21, [
                  createTextVNode(" 仓库：" + toDisplayString($options.whName), 1),
                  createElementVNode("i", {
                    class: "sb-chip__x",
                    onClick: _cache[5] || (_cache[5] = $event => ($options.setWh('ALL')))
                  }, "×")
                ]))
              : createCommentVNode("", true),
            ($data.activeLayer)
              ? (openBlock(), createElementBlock("span", _hoisted_22, [
                  createTextVNode(" 库龄层：" + toDisplayString($options.layerLabel($data.activeLayer)), 1),
                  createElementVNode("i", {
                    class: "sb-chip__x",
                    onClick: _cache[6] || (_cache[6] = $event => ($options.pickLayer($data.activeLayer)))
                  }, "×")
                ]))
              : createCommentVNode("", true),
            ($data.slowOnly)
              ? (openBlock(), createElementBlock("span", _hoisted_23, [
                  _cache[23] || (_cache[23] = createTextVNode(" 只看呆滞", -1)),
                  createElementVNode("i", {
                    class: "sb-chip__x",
                    onClick: _cache[7] || (_cache[7] = $event => ($data.slowOnly = false))
                  }, "×")
                ]))
              : createCommentVNode("", true),
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "sb-chips__tip" }, "筛选已作用于分层、临期与明细", -1))
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("section", _hoisted_24, [
      createElementVNode("div", _hoisted_25, [
        createElementVNode("div", _hoisted_26, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "sb-cardtitle" }, "库龄分层", -1)),
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "sb-dim" }, "四层金额占比 · 按基准日算", -1)),
          ($data.activeLayer)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: "sb-tag",
                onClick: _cache[8] || (_cache[8] = $event => ($options.pickLayer($data.activeLayer)))
              }, "已过滤 " + toDisplayString($options.layerLabel($data.activeLayer)) + " ×", 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, null, 512),
          createElementVNode("ul", _hoisted_29, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.layers, (l) => {
              return (openBlock(), createElementBlock("li", {
                key: l.key,
                class: normalizeClass(["sb-layer", { 'is-active': $data.activeLayer === l.key }]),
                role: "button",
                tabindex: "0",
                onClick: $event => ($options.pickLayer(l.key)),
                onKeydown: withKeys(withModifiers($event => ($options.pickLayer(l.key)), ["prevent"]), ["enter"])
              }, [
                createElementVNode("i", {
                  class: "sb-layer__dot",
                  style: normalizeStyle({ background: l.color })
                }, null, 4),
                createElementVNode("span", _hoisted_31, toDisplayString(l.label), 1),
                createElementVNode("span", _hoisted_32, toDisplayString($options.money(l.amount)), 1),
                createElementVNode("span", _hoisted_33, toDisplayString(l.pct) + "%", 1),
                createElementVNode("span", _hoisted_34, toDisplayString(l.sku) + " SKU", 1)
              ], 42, _hoisted_30))
            }), 128))
          ])
        ]),
        ($data.err.aging)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "sb-inlineerr",
              onClick: _cache[9] || (_cache[9] = (...args) => ($options.loadAging && $options.loadAging(...args)))
            }, "库龄数据取数异常，点此重试"))
          : ($data.agingLoading)
            ? (openBlock(), createElementBlock("p", _hoisted_35, "库龄数据加载中…"))
            : (!$options.scopeAging.length)
              ? (openBlock(), createElementBlock("p", _hoisted_36, "当前仓库范围暂无台账数据"))
              : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_37, [
        _cache[27] || (_cache[27] = createElementVNode("div", { class: "sb-cardhead" }, [
          createElementVNode("span", { class: "sb-cardtitle" }, "库存变动趋势"),
          createElementVNode("span", { class: "sb-dim" }, "近 6 个月以上 · 四类单据（图例可切系列）")
        ], -1)),
        createElementVNode("div", _hoisted_38, null, 512),
        ($data.err.trend)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "sb-inlineerr",
              onClick: _cache[10] || (_cache[10] = (...args) => ($options.loadTrend && $options.loadTrend(...args)))
            }, "趋势数据取数异常，点此重试"))
          : (!$data.trendRows.length)
            ? (openBlock(), createElementBlock("p", _hoisted_39, "暂无库存变动流水"))
            : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_40, [
      createElementVNode("div", _hoisted_41, [
        _cache[30] || (_cache[30] = createElementVNode("div", { class: "sb-cardhead" }, [
          createElementVNode("span", { class: "sb-cardtitle" }, "临期批次"),
          createElementVNode("span", { class: "sb-dim" }, "效期距基准日 · 两档")
        ], -1)),
        createElementVNode("div", _hoisted_42, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["sb-tier is-danger", { 'is-active': $data.tier === 30 }]),
            onClick: _cache[11] || (_cache[11] = $event => ($options.pickTier(30)))
          }, [
            _cache[28] || (_cache[28] = createElementVNode("span", { class: "sb-tier__k" }, "≤30 天", -1)),
            createElementVNode("strong", _hoisted_43, toDisplayString($options.tiers.t30.cnt) + " 批", 1),
            createElementVNode("span", _hoisted_44, toDisplayString($options.money($options.tiers.t30.amount)), 1)
          ], 2),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["sb-tier is-warn", { 'is-active': $data.tier === 90 }]),
            onClick: _cache[12] || (_cache[12] = $event => ($options.pickTier(90)))
          }, [
            _cache[29] || (_cache[29] = createElementVNode("span", { class: "sb-tier__k" }, "31–90 天", -1)),
            createElementVNode("strong", _hoisted_45, toDisplayString($options.tiers.t90.cnt) + " 批", 1),
            createElementVNode("span", _hoisted_46, toDisplayString($options.money($options.tiers.t90.amount)), 1)
          ], 2)
        ]),
        _cache[31] || (_cache[31] = createElementVNode("p", { class: "sb-note" }, "点档位切到「临期批次」页签并只显示该档；再点取消。", -1)),
        ($data.err.expiring)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "sb-inlineerr",
              onClick: _cache[13] || (_cache[13] = (...args) => ($options.loadExpiring && $options.loadExpiring(...args)))
            }, "临期数据取数异常，点此重试"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_47, [
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "sb-cardhead" }, [
          createElementVNode("span", { class: "sb-cardtitle" }, "库位占用排名"),
          createElementVNode("span", { class: "sb-dim" }, "按库存金额降序 · 前 8")
        ], -1)),
        createElementVNode("ol", _hoisted_48, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.locationRanks, (r, i) => {
            return (openBlock(), createElementBlock("li", {
              key: r.location_id + '-' + i,
              class: "sb-rank__item",
              role: "button",
              tabindex: "0",
              onClick: $event => ($options.postWh(r)),
              onKeydown: withKeys(withModifiers($event => ($options.postWh(r)), ["prevent"]), ["enter"])
            }, [
              createElementVNode("span", {
                class: normalizeClass(["sb-rank__no", { 'is-top': i < 3 }])
              }, toDisplayString(i + 1), 3),
              createElementVNode("span", {
                class: "sb-rank__name",
                title: r.warehouse_name + ' / ' + r.location_code
              }, toDisplayString(r.warehouse_name) + " / " + toDisplayString(r.location_code), 9, _hoisted_50),
              createElementVNode("span", _hoisted_51, [
                createElementVNode("i", {
                  style: normalizeStyle({ width: r.barW + '%' })
                }, null, 4)
              ]),
              createElementVNode("span", _hoisted_52, toDisplayString($options.money(r.amount)), 1),
              createElementVNode("span", _hoisted_53, toDisplayString(r.sku_cnt) + " SKU", 1)
            ], 40, _hoisted_49))
          }), 128))
        ]),
        ($data.err.location)
          ? (openBlock(), createElementBlock("p", {
              key: 0,
              class: "sb-inlineerr",
              onClick: _cache[14] || (_cache[14] = (...args) => ($options.loadLocation && $options.loadLocation(...args)))
            }, "库位数据取数异常，点此重试"))
          : (!$options.locationRanks.length)
            ? (openBlock(), createElementBlock("p", _hoisted_54, "当前仓库范围暂无库位占用"))
            : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_55, [
      createElementVNode("div", _hoisted_56, [
        createVNode(_component_el_tabs, {
          modelValue: $data.tab,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => (($data.tab) = $event)),
          class: "sb-tabs",
          onTabChange: $options.onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "呆滞明细",
              name: "slow"
            }),
            createVNode(_component_el_tab_pane, {
              label: "临期批次",
              name: "expiring"
            })
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"]),
        createElementVNode("span", _hoisted_57, toDisplayString($options.currentRows.length) + " 条", 1),
        createElementVNode("span", _hoisted_58, toDisplayString($options.tabMeta), 1),
        createElementVNode("button", {
          type: "button",
          class: "sb-btn sb-btn--ghost",
          disabled: !$options.currentRows.length,
          onClick: _cache[16] || (_cache[16] = (...args) => ($options.exportDetail && $options.exportDetail(...args)))
        }, " 导出当前明细 ", 8, _hoisted_59)
      ]),
      ($data.tab === 'slow')
        ? (openBlock(), createElementBlock("div", _hoisted_60, [
            createVNode(_component_el_table, {
              data: $options.pageRows,
              size: "small",
              border: "",
              class: "sb-table",
              "empty-text": "当前筛选无呆滞记录，可清空库龄层或切换仓库范围",
              onRowClick: $options.openDrill
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "product_name",
                  label: "商品名称",
                  "min-width": "150",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  label: "库位",
                  "min-width": "160",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.warehouse_name) + " / " + toDisplayString(row.location_code), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "现存数量",
                  width: "100",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString($options.num(row.stock_qty)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "库存金额",
                  width: "120",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString($options.money(row.amount)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "库龄天数",
                  width: "110",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["sb-age", $options.ageTone($options.ageDays(row))])
                    }, toDisplayString($options.ageDays(row)) + " 天", 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "stock_status",
                  label: "库存状态",
                  width: "96"
                }),
                createVNode(_component_el_table_column, {
                  label: "最近变动",
                  width: "118"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.last_move_date || '无流水'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作",
                  width: "96",
                  fixed: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: withModifiers($event => ($options.openDrill(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                        createTextVNode("看台账", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data", "onRowClick"])
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_61, [
            createVNode(_component_el_table, {
              data: $options.pageRows,
              size: "small",
              border: "",
              class: "sb-table",
              "empty-text": "当前筛选无临期批次，可清空档位或切换仓库范围",
              onRowClick: $options.openDrillBatch
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "batch_no",
                  label: "批次号",
                  "min-width": "130"
                }),
                createVNode(_component_el_table_column, {
                  prop: "product_name",
                  label: "商品名称",
                  "min-width": "140",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  label: "库位",
                  "min-width": "150",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString(row.warehouse_name) + " / " + toDisplayString(row.location_code), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "expire_date",
                  label: "有效期",
                  width: "112"
                }),
                createVNode(_component_el_table_column, {
                  label: "剩余天数",
                  width: "100",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["sb-age", $options.expTone(row.daysLeft)])
                    }, toDisplayString(row.daysLeft) + " 天", 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "批次量",
                  width: "96",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString($options.num(row.batch_qty)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "涉及金额",
                  width: "112",
                  align: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createTextVNode(toDisplayString($options.money(row.amount)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作",
                  width: "96",
                  fixed: "right"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: withModifiers($event => ($options.openDrillBatch(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                        createTextVNode("看台账", -1)
                      ]))]),
                      _: 1
                    }, 8, ["onClick"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data", "onRowClick"])
          ])),
      createElementVNode("div", _hoisted_62, [
        createVNode(_component_el_pagination, {
          small: "",
          layout: "total, prev, pager, next",
          total: $options.currentRows.length,
          "page-size": $data.PAGE_SIZE,
          "current-page": $data.pageNo,
          onCurrentChange: $options.onPage
        }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.drillVisible,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => (($data.drillVisible) = $event)),
      title: "台账下钻",
      width: "720px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "sb-btn sb-btn--ghost",
          onClick: _cache[17] || (_cache[17] = $event => ($data.drillVisible = false))
        }, "关闭"),
        createElementVNode("button", {
          type: "button",
          class: "sb-btn",
          onClick: _cache[18] || (_cache[18] = (...args) => ($options.openForm && $options.openForm(...args)))
        }, "打开台账原单")
      ]),
      default: withCtx(() => [
        ($data.drillRow)
          ? (openBlock(), createElementBlock("div", _hoisted_63, [
              createElementVNode("div", _hoisted_64, [
                createElementVNode("strong", null, toDisplayString($data.drillRow.product_name || '商品未登记'), 1),
                createElementVNode("span", _hoisted_65, toDisplayString($data.drillRow.product_code || '—'), 1),
                createElementVNode("span", _hoisted_66, toDisplayString($data.drillRow.stock_status || '状态未知'), 1)
              ]),
              createElementVNode("dl", _hoisted_67, [
                createElementVNode("div", null, [
                  _cache[35] || (_cache[35] = createElementVNode("dt", null, "库位", -1)),
                  createElementVNode("dd", null, toDisplayString($data.drillRow.warehouse_name) + " / " + toDisplayString($data.drillRow.location_code), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[36] || (_cache[36] = createElementVNode("dt", null, "现存 / 可用", -1)),
                  createElementVNode("dd", null, toDisplayString($options.num($data.drillRow.stock_qty)) + " / " + toDisplayString($options.num($data.drillRow.available_qty)), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[37] || (_cache[37] = createElementVNode("dt", null, "成本单价", -1)),
                  createElementVNode("dd", null, toDisplayString($data.drillRow.cost_price === null ? '—' : $options.money($data.drillRow.cost_price)), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[38] || (_cache[38] = createElementVNode("dt", null, "库存金额", -1)),
                  createElementVNode("dd", null, toDisplayString($options.money($data.drillRow.amount)), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[39] || (_cache[39] = createElementVNode("dt", null, "库龄天数", -1)),
                  createElementVNode("dd", null, toDisplayString($options.ageDays($data.drillRow)) + " 天（源 " + toDisplayString($data.drillRow.age_date || '建账日') + "）", 1)
                ]),
                createElementVNode("div", null, [
                  _cache[40] || (_cache[40] = createElementVNode("dt", null, "批次数", -1)),
                  createElementVNode("dd", null, toDisplayString($data.drillRow.batch_cnt || 0) + " 个", 1)
                ]),
                createElementVNode("div", null, [
                  _cache[41] || (_cache[41] = createElementVNode("dt", null, "最近变动", -1)),
                  createElementVNode("dd", null, toDisplayString($data.drillRow.last_move_date || '无流水记录'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[42] || (_cache[42] = createElementVNode("dt", null, "基准日 / 仓库", -1)),
                  createElementVNode("dd", null, toDisplayString($data.baseDate) + " · " + toDisplayString($options.whName), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_68, "该台账批次（" + toDisplayString($options.drillBatches.length) + "）", 1),
              createVNode(_component_el_table, {
                data: $options.drillBatches,
                size: "small",
                border: "",
                "empty-text": "该台账暂无批次记录，库龄按建账日回退计算"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "batch_no",
                    label: "批次号",
                    "min-width": "120"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "produce_date",
                    label: "生产日期",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "expire_date",
                    label: "有效期",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "剩余天数",
                    width: "96",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString(row.daysLeft) + " 天", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "批次量",
                    width: "92",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString($options.num(row.batch_qty)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "batch_status",
                    label: "批次状态",
                    width: "96"
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-8f7289c4"]]);

export { Page, Page as default };
