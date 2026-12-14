const { ref, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, toDisplayString, createVNode, withCtx, createCommentVNode, Fragment, renderList, createTextVNode, createBlock, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pbd",
  "data-page-archetype": "A6"
};
const _hoisted_2 = {
  class: "pbd-top",
  "aria-label": "比价期间与数据截至"
};
const _hoisted_3 = {
  class: "pbd-periods",
  role: "group",
  "aria-label": "本期与上期"
};
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "pbd-chip__val" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "pbd-chip__val" };
const _hoisted_8 = { class: "pbd-top__right" };
const _hoisted_9 = { class: "pbd-asof" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "pbd-main" };
const _hoisted_12 = {
  key: 0,
  class: "pbd-state pbd-state--error"
};
const _hoisted_13 = {
  class: "pbd-kpi",
  "aria-label": "双期合计"
};
const _hoisted_14 = { class: "pbd-kpi__label" };
const _hoisted_15 = { class: "pbd-kpi__value" };
const _hoisted_16 = { class: "pbd-kpi__sub" };
const _hoisted_17 = {
  class: "pbd-kpi__badge",
  "aria-hidden": "true"
};
const _hoisted_18 = { class: "pbd-grid" };
const _hoisted_19 = { class: "pbd-card pbd-card--chart" };
const _hoisted_20 = { class: "pbd-chartbox" };
const _hoisted_21 = {
  key: 0,
  class: "pbd-chart__empty"
};
const _hoisted_22 = { class: "pbd-card pbd-card--chart" };
const _hoisted_23 = { class: "pbd-card__head" };
const _hoisted_24 = { class: "pbd-badge" };
const _hoisted_25 = { class: "pbd-chartbox" };
const _hoisted_26 = {
  key: 0,
  class: "pbd-chart__empty"
};
const _hoisted_27 = {
  class: "pbd-quadbtns",
  role: "group",
  "aria-label": "四象限过滤"
};
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "pbd-quadbtn__name" };
const _hoisted_30 = { class: "pbd-quadbtn__cnt" };
const _hoisted_31 = { class: "pbd-filter" };
const _hoisted_32 = { class: "pbd-filter__group" };
const _hoisted_33 = { class: "pbd-filter__slider" };
const _hoisted_34 = { class: "pbd-filter__label" };
const _hoisted_35 = { class: "pbd-noncompare" };
const _hoisted_36 = { class: "pbd-filter__actions" };
const _hoisted_37 = ["disabled"];
const _hoisted_38 = ["disabled"];
const _hoisted_39 = {
  key: 0,
  class: "pbd-note"
};
const _hoisted_40 = { class: "pbd-card" };
const _hoisted_41 = { class: "pbd-card__head" };
const _hoisted_42 = { class: "pbd-badge" };
const _hoisted_43 = {
  key: 0,
  class: "pbd-state"
};
const _hoisted_44 = {
  key: 1,
  class: "pbd-state pbd-state--error"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = ["onClick"];
const _hoisted_47 = ["onClick"];
const _hoisted_48 = { class: "pbd-pager" };
const _hoisted_49 = { class: "pbd-card" };
const _hoisted_50 = { class: "pbd-card__head" };
const _hoisted_51 = { class: "pbd-badge" };
const _hoisted_52 = ["onClick"];
const _hoisted_53 = { class: "pbd-dialog__tip" };
const _hoisted_54 = ["disabled"];
const _hoisted_55 = { class: "pbd-dialog__head" };
const _hoisted_56 = { class: "pbd-dialog__kpi" };
const _hoisted_57 = { class: "pbd-dialog__kpi" };
const _hoisted_58 = { class: "pbd-dialog__kpi" };
const PAGE_SIZE = 20;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const apiUrl = (path) =>
  typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;

const requestRaw = async (method, path, data) => {
  const res = await request({ url: apiUrl(path), method, data });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '接口异常')
  return res && res.data !== undefined ? res.data : res
};
const SVC = {
  metrics: '/api/lc/data-service/purchase_board_metrics',
  compare: '/api/lc/data-service/purchase_board_compare',
  diff: '/api/lc/data-service/purchase_board_diff',
  quadrant: '/api/lc/data-service/purchase_board_quadrant',
  detail: '/api/lc/data-service/purchase_board_detail',
  receipts: '/api/lc/data-service/purchase_board_receipts',
  exportRows: '/api/lc/data-service/purchase_board_export'
};
const call = (path, body) => requestRaw('post', path, body || {});
const pickRows = (payload) => {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  if (payload && payload.data && Array.isArray(payload.data.rows)) return payload.data.rows
  return []
};
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const money = (v) => '¥' + num(v).toFixed(2);
const signedMoney = (v) => (num(v) >= 0 ? '+' : '-') + '¥' + Math.abs(num(v)).toFixed(2);
const rateText = (v) => (num(v) > 0 ? '+' : '') + num(v).toFixed(2) + '%';
const priceText = (v) => (v === null || v === undefined || v === '' ? '-' : money(v));
const cmpName = (a, b) => String(a || '').localeCompare(String(b || ''), 'zh-Hans-CN');

const loading = ref(false);
const error = ref('');
const tab = ref('overview');
const months = ref([]);
const curMonth = ref('');
const prevMonth = ref('');
const asOf = ref('');
const metrics = ref([]);
const compare = ref([]);
const diff = ref([]);
const quad = ref([]);
const detail = ref([]);
const receipts = ref([]);
const threshold = ref(0);
const groupBy = ref('product');
const quadrantKey = ref('');
const diffPage = ref(1);
const exportOpen = ref(false);
const exportRows = ref([]);
const drillOpen = ref(false);
const drillTitle = ref('差异下钻');
const drillRows = ref([]);
const drillReceipts = ref([]);
let seq = 0;

const curMetrics = computed(() => metrics.value.find((r) => r.period_label === '本期') || metrics.value[0] || {});
const prevMetrics = computed(() => metrics.value.find((r) => r.period_label === '上期') || metrics.value[1] || {});
const kpiCards = computed(() => {
  const c = curMetrics.value;
  const p = prevMetrics.value;
  const ca = num(c.amount);
  const pa = num(p.amount);
  const gap = ca - pa;
  const priceGap = num(c.avg_price) - num(p.avg_price);
  return [
    { key: 'cur', label: '本期采购金额', tone: 'blue', badge: '本次', value: money(ca), sub: curMonth.value + ' · ' + num(c.order_cnt) + ' 单 / ' + num(c.line_cnt) + ' 行' },
    { key: 'prev', label: '上期采购金额', tone: 'gray', badge: '对照', value: money(pa), sub: prevMonth.value + ' · ' + num(p.order_cnt) + ' 单 / ' + num(p.line_cnt) + ' 行' },
    { key: 'gap', label: '金额差异', tone: gap >= 0 ? 'red' : 'green', badge: '本期-上期', value: signedMoney(gap), sub: '占上期 ' + (pa ? ((gap / pa) * 100).toFixed(1) + '%' : '0%') },
    { key: 'avg', label: '本期加权均价', tone: 'orange', badge: '单价', value: money(c.avg_price), sub: '上期 ' + money(p.avg_price) + ' · 单价差 ' + (priceGap >= 0 ? '+' : '') + priceGap.toFixed(2) }
  ]
});
const supplierRows = computed(() =>
  quad.value.map((r) => ({
    ...r,
    line_cnt: num(r.line_cnt),
    discount_gap: null
  }))
);

const comparedRows = computed(() => diff.value.filter((r) => r.diff_rate !== null && r.diff_rate !== undefined));
const comparableCount = computed(() => comparedRows.value.length);
const nonComparableCount = computed(() => diff.value.length - comparableCount.value);

const quadrantAvg = computed(() => {
  const list = quad.value.filter((r) => num(r.receipt_cnt) > 0);
  if (!list.length) return 0
  return list.reduce((s, r) => s + num(r.on_time_rate), 0) / list.length
});
const quadrantOf = (r) => {
  if (r.price_diff_rate === null || r.price_diff_rate === undefined) return ''
  const low = num(r.price_diff_rate) < 0;
  const ontime = num(r.on_time_rate) >= quadrantAvg.value;
  return (low ? 'low' : 'high') + (ontime ? 'ontime' : 'late')
};
const quadrantSupplierIds = computed(() => {
  const set = new Set();
  if (!quadrantKey.value) return set
  quad.value.forEach((r) => {
    if (quadrantOf(r) === quadrantKey.value) set.add(String(r.supplier_id));
  });
  return set
});
const quadRows = computed(() => quad.value.map((r) => ({ ...r, qkey: quadrantOf(r) })));
const quadButtons = computed(() => {
  const defs = [
    { key: 'lowontime', label: '价低准时', tone: 'green' },
    { key: 'lowlate', label: '价低迟到', tone: 'orange' },
    { key: 'highontime', label: '价高准时', tone: 'blue' },
    { key: 'highlate', label: '价高迟到', tone: 'red' }
  ];
  return defs.map((d) => ({ ...d, count: quad.value.filter((r) => quadrantOf(r) === d.key).length }))
});
const quadrantLabel = (key) => {
  const hit = quadButtons.value.find((q) => q.key === key);
  return hit ? hit.label : ''
};

const filteredDiff = computed(() => {
  let rows = diff.value.slice();
  if (quadrantKey.value) {
    rows = rows.filter((r) => quadrantSupplierIds.value.has(String(r.supplier_id)));
  }
  if (threshold.value > 0) {
    rows = rows.filter((r) => r.diff_rate !== null && r.diff_rate !== undefined && Math.abs(num(r.diff_rate)) >= threshold.value);
  }
  rows.sort((a, b) => {
    const ca = a.diff_rate === null || a.diff_rate === undefined ? 1 : 0;
    const cb = b.diff_rate === null || b.diff_rate === undefined ? 1 : 0;
    if (ca !== cb) return ca - cb
    const g = groupBy.value === 'supplier' ? cmpName(a.supplier_name, b.supplier_name) : cmpName(a.product_name, b.product_name);
    if (g !== 0) return g
    return Math.abs(num(b.diff_rate)) - Math.abs(num(a.diff_rate))
  });
  return rows
});
const pagedDiff = computed(() => filteredDiff.value.slice((diffPage.value - 1) * PAGE_SIZE, diffPage.value * PAGE_SIZE));
const barRows = computed(() =>
  filteredDiff.value
    .slice()
    .sort((a, b) => Math.abs(num(b.amount_impact)) - Math.abs(num(a.amount_impact)))
    .slice(0, 12)
);
const quadPoints = computed(() =>
  quadRows.value
    .filter((r) => r.price_diff_rate !== null && r.price_diff_rate !== undefined && num(r.receipt_cnt) > 0)
    .map((r) => ({
      name: r.supplier_name,
      value: [num(r.price_diff_rate), num(r.on_time_rate), Math.max(8, Math.min(34, Math.sqrt(num(r.cur_amount) + num(r.prev_amount)) / 4))],
      qkey: r.qkey
    }))
);

const rateClass = (r) => {
  if (!r || r.diff_rate === null || r.diff_rate === undefined) {
    return r && r.price_diff_rate !== null && r.price_diff_rate !== undefined ? (num(r.price_diff_rate) >= 0 ? 'pbd-up' : 'pbd-down') : 'pbd-flat'
  }
  return num(r.diff_rate) > 0 ? 'pbd-up' : num(r.diff_rate) < 0 ? 'pbd-down' : 'pbd-flat'
};
const impactClass = (v) => (num(v) > 0 ? 'pbd-up' : num(v) < 0 ? 'pbd-down' : 'pbd-flat');
const onlyOneText = (r) => (r && num(r.cur_cnt) > 0 ? '仅本期' : r && num(r.prev_cnt) > 0 ? '仅上期' : '仅单期');
const onTimeText = (r) => (num(r.receipt_cnt) > 0 ? num(r.on_time_rate).toFixed(1) + '%' : '未到货');
const discountGapText = (r) => {
  const cur = detail.value.filter((d) => String(d.supplier_id) === String(r.supplier_id) && d.ym === curMonth.value);
  const prev = detail.value.filter((d) => String(d.supplier_id) === String(r.supplier_id) && d.ym === prevMonth.value);
  if (!cur.length || !prev.length) return '仅单期'
  const avg = (rows) => {
    const base = rows.reduce((s, d) => s + num(d.order_qty) * num(d.unit_price), 0);
    if (!base) return null
    return rows.reduce((s, d) => s + (1 - num(d.line_amount) / base) * 100, 0) / rows.length
  };
  const a = avg(cur);
  const b = avg(prev);
  if (a === null || b === null) return '-'
  const gap = a - b;
  return Math.abs(gap) < 0.005 ? '无变动' : (gap > 0 ? '+' : '') + gap.toFixed(2) + 'pt'
};

/* ---------- 数据加载 ---------- */
const loadDetail = async () => {
  const rows = pickRows(await call(SVC.detail, { page: 1, perPage: 400 }));
  detail.value = (rows || []).map((r) => ({ ...r, period_tag: r.ym === curMonth.value ? '本期' : r.ym === prevMonth.value ? '上期' : '历史' }));
  const ms = Array.from(new Set((rows || []).map((r) => String(r.ym || '')).filter(Boolean))).sort().reverse();
  months.value = ms;
  if (!curMonth.value && ms.length) {
    curMonth.value = ms[0];
    prevMonth.value = ms[1] || ms[0];
  }
};
const loadReceipts = async () => {
  receipts.value = pickRows(await call(SVC.receipts, { page: 1, perPage: 300 }));
};
const loadPeriod = async () => {
  if (!curMonth.value || !prevMonth.value) return
  const my = ++seq;
  loading.value = true;
  error.value = '';
  try {
    const body = { curMonth: curMonth.value, prevMonth: prevMonth.value, page: 1, perPage: 300 };
    const [m, c, d, q] = (await Promise.all([
      call(SVC.metrics, body),
      call(SVC.compare, body),
      call(SVC.diff, body),
      call(SVC.quadrant, body)
    ])).map(pickRows);
    if (my !== seq) return
    metrics.value = m || [];
    asOf.value = (m && m[0] && m[0].anchor_date) || '';
    compare.value = (c || []).map((r) => ({
      ...r,
      cur_amount: num(r.cur_amount),
      prev_amount: num(r.prev_amount),
      diff_amount: num(r.diff_amount)
    }));
    diff.value = (d || []).map((r) => ({
      ...r,
      cur_amount: num(r.cur_amount),
      prev_amount: num(r.prev_amount),
      cur_price: r.cur_price === null ? null : num(r.cur_price),
      prev_price: r.prev_price === null ? null : num(r.prev_price),
      diff_rate: r.diff_rate === null ? null : num(r.diff_rate),
      amount_impact: num(r.cur_amount) - num(r.prev_amount)
    }));
    quad.value = (q || []).map((r) => ({
      ...r,
      cur_price: r.cur_price === null ? null : num(r.cur_price),
      prev_price: r.prev_price === null ? null : num(r.prev_price),
      price_diff_rate: r.price_diff_rate === null ? null : num(r.price_diff_rate),
      on_time_rate: num(r.on_time_rate),
      receipt_cnt: num(r.receipt_cnt)
    }));
    diffPage.value = 1;
    await nextTick();
    renderCharts();
  } catch (e) {
    if (my === seq) error.value = (e && e.message ? e.message : '网络异常') + '，可点重试';
  } finally {
    if (my === seq) loading.value = false;
  }
};
const reload = async () => {
  await loadPeriod();
  ElMessage.success('已按当前期间重取双期数据');
};
const shiftPeriod = async (which) => {
  const list = months.value;
  if (which === 'cur') {
    const i = list.indexOf(curMonth.value);
    const next = list[i + 1];
    if (!next || next === prevMonth.value) {
      ElMessage.warning('再往前没有可比月份了');
      return
    }
    curMonth.value = next;
  } else {
    const i = list.indexOf(prevMonth.value);
    const next = list[i + 1];
    if (!next || next === curMonth.value) {
      ElMessage.warning('再往前没有可比月份了');
      return
    }
    prevMonth.value = next;
  }
  await loadPeriod();
};
const onThresholdChange = () => {
  diffPage.value = 1;
  renderCharts();
};
const setGroup = (g) => {
  groupBy.value = g;
  diffPage.value = 1;
};
const toggleQuadrant = (key) => {
  quadrantKey.value = quadrantKey.value === key ? '' : key;
  diffPage.value = 1;
};
const onTabChange = async () => {
  await nextTick();
  renderCharts();
  resizeCharts();
};

/* ---------- 图表 ---------- */
const barEl = ref(null);
const quadEl = ref(null);
let barChart = null;
let quadChart = null;
const renderCharts = () => {
  if (barEl.value && barRows.value.length) {
    if (!barChart) barChart = echarts.init(barEl.value);
    const rows = barRows.value;
    barChart.setOption(
      {
        grid: { left: 8, right: 14, top: 34, bottom: 6, containLabel: true },
        tooltip: { trigger: 'axis' },
        legend: { right: 0, top: 0, itemHeight: 8, textStyle: { fontSize: 11, color: '#5B6B82' } },
        xAxis: {
          type: 'category',
          data: rows.map((r) => String(r.product_name || '未命名').slice(0, 6)),
          axisLine: { lineStyle: { color: '#E3ECF7' } },
          axisLabel: { fontSize: 10, color: '#5B6B82', interval: 0, rotate: 24 }
        },
        yAxis: [
          { type: 'value', name: '金额', nameTextStyle: { fontSize: 10, color: '#5B6B82' }, axisLabel: { fontSize: 10, color: '#5B6B82' }, splitLine: { lineStyle: { color: '#EEF3FA' } } },
          { type: 'value', name: '差异率%', nameTextStyle: { fontSize: 10, color: '#5B6B82' }, axisLabel: { fontSize: 10, color: '#5B6B82' }, splitLine: { show: false } }
        ],
        series: [
          { name: '本期金额', type: 'bar', barWidth: 12, itemStyle: { color: '#1B5FA8', borderRadius: [3, 3, 0, 0] }, data: rows.map((r) => r.cur_amount) },
          { name: '上期金额', type: 'bar', barWidth: 12, itemStyle: { color: '#7FB6E8', borderRadius: [3, 3, 0, 0] }, data: rows.map((r) => r.prev_amount) },
          { name: '差异率', type: 'line', yAxisIndex: 1, smooth: true, symbolSize: 5, lineStyle: { color: '#D98A1F' }, itemStyle: { color: '#D98A1F' }, data: rows.map((r) => (r.diff_rate === null ? null : r.diff_rate)) }
        ]
      },
      true
    );
  }
  if (quadEl.value) {
    if (!quadChart) quadChart = echarts.init(quadEl.value);
    const pts = quadPoints.value;
    if (pts.length) {
      quadChart.setOption(
        {
          grid: { left: 8, right: 16, top: 18, bottom: 6, containLabel: true },
          tooltip: {
            formatter: (p) => p.data.name + '<br/>价差率 ' + p.data.value[0].toFixed(2) + '%<br/>准时率 ' + p.data.value[1].toFixed(1) + '%'
          },
          xAxis: { type: 'value', name: '价差率%', nameTextStyle: { fontSize: 10, color: '#5B6B82' }, axisLabel: { fontSize: 10, color: '#5B6B82' }, splitLine: { lineStyle: { color: '#EEF3FA' } } },
          yAxis: { type: 'value', name: '准时率%', min: 0, max: 100, nameTextStyle: { fontSize: 10, color: '#5B6B82' }, axisLabel: { fontSize: 10, color: '#5B6B82' }, splitLine: { lineStyle: { color: '#EEF3FA' } } },
          series: [
            {
              type: 'scatter',
              data: pts,
              symbolSize: (v) => v[2],
              itemStyle: {
                color: (p) => (p.data.value[0] < 0 ? '#2E9E5B' : '#C24B4B'),
                opacity: 0.82
              },
              markLine: {
                silent: true,
                symbol: 'none',
                lineStyle: { color: '#B9C4D4', type: 'dashed' },
                data: [{ xAxis: 0 }, { yAxis: quadrantAvg.value }]
              },
              label: { show: true, position: 'top', fontSize: 9, color: '#5B6B82', formatter: (p) => String(p.data.name || '').slice(0, 5) }
            }
          ]
        },
        true
      );
    }
  }
};
const resizeCharts = () => {
  if (barChart) barChart.resize();
  if (quadChart) quadChart.resize();
};

/* ---------- 下钻与导出 ---------- */
const periodTag = (ym) => (ym === curMonth.value ? '本期' : ym === prevMonth.value ? '上期' : '历史');
const openDrill = (row, mode) => {
  if (!row) return
  const bySupplier = mode === 'supplier';
  const key = bySupplier ? String(row.supplier_id) : String(row.product_id);
  drillRows.value = detail.value
    .filter((d) => (bySupplier ? String(d.supplier_id) === key : String(d.product_id) === key))
    .map((d) => ({ ...d, period_tag: periodTag(d.ym) }));
  drillReceipts.value = receipts.value.filter((r) => String(r.supplier_id) === String(row.supplier_id));
  drillTitle.value = bySupplier
    ? '供应商下钻 · ' + (row.supplier_name || '未命名供应商')
    : '商品下钻 · ' + (row.product_name || '未命名商品');
  drillOpen.value = true;
};
const openExport = async () => {
  try {
    const rows = await call(SVC.exportRows, {
      curMonth: curMonth.value,
      prevMonth: prevMonth.value,
      page: 1,
      perPage: 500
    });
    let list = pickRows(rows).map((r) => ({
      ...r,
      cur_price: r.cur_price === null ? null : num(r.cur_price),
      prev_price: r.prev_price === null ? null : num(r.prev_price),
      diff_rate: r.diff_rate === null ? null : num(r.diff_rate),
      cur_amount: num(r.cur_amount),
      prev_amount: num(r.prev_amount),
      amount_impact: num(r.cur_amount) - num(r.prev_amount)
    }));
    if (quadrantKey.value) list = list.filter((r) => quadrantSupplierIds.value.has(String(r.supplier_id)));
    if (threshold.value > 0) list = list.filter((r) => r.diff_rate !== null && Math.abs(num(r.diff_rate)) >= threshold.value);
    list.sort((a, b) => {
      const ca = a.diff_rate === null ? 1 : 0;
      const cb = b.diff_rate === null ? 1 : 0;
      if (ca !== cb) return ca - cb
      return Math.abs(num(b.diff_rate)) - Math.abs(num(a.diff_rate))
    });
    exportRows.value = list;
    exportOpen.value = true;
  } catch (e) {
    ElMessage.error((e && e.message ? e.message : '网络异常') + '，导出未执行');
  }
};
const downloadCsv = () => {
  const header = ['商品', '供应商', '本期价', '上期价', '差异率%', '本期金额', '上期金额', '金额影响'];
  const lines = exportRows.value.map((r) =>
    [
      r.product_name || '',
      r.supplier_name || '',
      r.cur_price === null ? '' : num(r.cur_price).toFixed(4),
      r.prev_price === null ? '' : num(r.prev_price).toFixed(4),
      r.diff_rate === null ? '' : num(r.diff_rate).toFixed(2),
      num(r.cur_amount).toFixed(2),
      num(r.prev_amount).toFixed(2),
      num(r.amount_impact).toFixed(2)
    ]
      .map((v) => '"' + String(v).replace(/"/g, '""') + '"')
      .join(',')
  );
  const blob = new Blob(['\ufeff' + [header.join(','), ...lines].join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '采购比价_' + curMonth.value + '_对比_' + prevMonth.value + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  exportOpen.value = false;
  ElMessage.success('已导出 ' + exportRows.value.length + ' 行差异清单');
};

watch(threshold, () => {
  diffPage.value = 1;
});
watch(quadrantKey, () => {
  renderCharts();
});

onMounted(async () => {
  window.addEventListener('resize', resizeCharts);
  try {
    await loadDetail();
    await loadReceipts();
    await loadPeriod();
  } catch (e) {
    error.value = (e && e.message ? e.message : '网络异常') + '，可点重试';
    loading.value = false;
  }
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (barChart) barChart.dispose();
  if (quadChart) quadChart.dispose();
  barChart = null;
  quadChart = null;
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[18] || (_cache[18] = createElementVNode("div", { class: "pbd-top__left" }, [
        createElementVNode("div", { class: "pbd-top__title" }, "采购到货比价看板"),
        createElementVNode("div", { class: "pbd-top__hint" }, "双期对照 · 差异率收窄 · 只读分析")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["pbd-chip", { 'is-on': true }]),
          disabled: loading.value || months.value.length < 2,
          onClick: _cache[0] || (_cache[0] = $event => (shiftPeriod('cur')))
        }, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "pbd-chip__tag" }, "本期", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(curMonth.value || '读取中'), 1)
        ], 8, _hoisted_4),
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "pbd-periods__vs" }, "对比", -1)),
        createElementVNode("button", {
          type: "button",
          class: "pbd-chip pbd-chip--prev",
          disabled: loading.value || months.value.length < 3,
          onClick: _cache[1] || (_cache[1] = $event => (shiftPeriod('prev')))
        }, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "pbd-chip__tag" }, "上期", -1)),
          createElementVNode("span", _hoisted_7, toDisplayString(prevMonth.value || '读取中'), 1)
        ], 8, _hoisted_6)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(asOf.value || curMonth.value), 1),
        _cache[16] || (_cache[16] = createElementVNode("span", {
          class: "pbd-dot",
          "aria-hidden": "true"
        }, null, -1)),
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "pbd-asof" }, "差异率基准：加权均价", -1)),
        createElementVNode("button", {
          type: "button",
          class: "pbd-btn",
          disabled: loading.value,
          onClick: reload
        }, toDisplayString(loading.value ? '刷新中' : '刷新'), 9, _hoisted_10)
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createVNode(_component_el_tabs, {
        modelValue: tab.value,
        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((tab).value = $event)),
        class: "pbd-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: "比价总览",
            name: "overview"
          }, {
            default: withCtx(() => [
              (error.value)
                ? (openBlock(), createElementBlock("p", _hoisted_12, [
                    createElementVNode("span", null, toDisplayString(error.value), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "pbd-btn pbd-btn--ghost",
                      onClick: reload
                    }, "重试")
                  ]))
                : createCommentVNode("", true),
              createElementVNode("section", _hoisted_13, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                  return (openBlock(), createElementBlock("div", {
                    key: card.key,
                    class: normalizeClass(["pbd-kpi__card", 'is-' + card.tone])
                  }, [
                    createElementVNode("span", _hoisted_14, toDisplayString(card.label), 1),
                    createElementVNode("span", _hoisted_15, toDisplayString(card.value), 1),
                    createElementVNode("span", _hoisted_16, toDisplayString(card.sub), 1),
                    createElementVNode("i", _hoisted_17, toDisplayString(card.badge), 1)
                  ], 2))
                }), 128))
              ]),
              createElementVNode("section", _hoisted_18, [
                createElementVNode("div", _hoisted_19, [
                  _cache[19] || (_cache[19] = createElementVNode("div", { class: "pbd-card__head" }, [
                    createElementVNode("span", { class: "pbd-card__title" }, "双柱对照 · 金额影响前 12 商品"),
                    createElementVNode("span", { class: "pbd-badge" }, "3 系列"),
                    createElementVNode("span", { class: "pbd-card__hint" }, "柱=本期/上期金额，线=差异率")
                  ], -1)),
                  createElementVNode("div", _hoisted_20, [
                    createElementVNode("div", {
                      ref_key: "barEl",
                      ref: barEl,
                      class: "pbd-chart"
                    }, null, 512),
                    (!barRows.value.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_21, "当前阈值与期间下没有可绘制的双柱数据"))
                      : createCommentVNode("", true)
                  ])
                ]),
                createElementVNode("div", _hoisted_22, [
                  createElementVNode("div", _hoisted_23, [
                    _cache[20] || (_cache[20] = createElementVNode("span", { class: "pbd-card__title" }, "价差 × 准时率四象限", -1)),
                    createElementVNode("span", _hoisted_24, toDisplayString(quadRows.value.length) + " 家供应商", 1),
                    _cache[21] || (_cache[21] = createElementVNode("span", { class: "pbd-card__hint" }, "x=两期价差率，y=准时率", -1))
                  ]),
                  createElementVNode("div", _hoisted_25, [
                    createElementVNode("div", {
                      ref_key: "quadEl",
                      ref: quadEl,
                      class: "pbd-chart pbd-chart--short"
                    }, null, 512),
                    (!quadPoints.value.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_26, "当前双期没有价格可比的供应商，四象限仅显示计数"))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(quadButtons.value, (q) => {
                      return (openBlock(), createElementBlock("button", {
                        key: q.key,
                        type: "button",
                        class: normalizeClass(["pbd-quadbtn", ['is-' + q.tone, { 'is-on': quadrantKey.value === q.key }]]),
                        onClick: $event => (toggleQuadrant(q.key))
                      }, [
                        createElementVNode("span", _hoisted_29, toDisplayString(q.label), 1),
                        createElementVNode("span", _hoisted_30, toDisplayString(q.count) + " 家", 1)
                      ], 10, _hoisted_28))
                    }), 128))
                  ])
                ])
              ]),
              _cache[22] || (_cache[22] = createElementVNode("p", { class: "pbd-foot" }, " 口径：期间归订单日期，金额取明细行金额合计，单价按数量加权；准时率取入库时间不晚于交货日。本页只读，不写任何业务字段。 ", -1))
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, {
            label: "差异明细",
            name: "detail"
          }, {
            default: withCtx(() => [
              createElementVNode("section", _hoisted_31, [
                createElementVNode("div", _hoisted_32, [
                  _cache[23] || (_cache[23] = createElementVNode("span", { class: "pbd-filter__label" }, "分组", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: normalizeClass(["pbd-seg", { 'is-on': groupBy.value === 'product' }]),
                    onClick: _cache[2] || (_cache[2] = $event => (setGroup('product')))
                  }, "按商品", 2),
                  createElementVNode("button", {
                    type: "button",
                    class: normalizeClass(["pbd-seg", { 'is-on': groupBy.value === 'supplier' }]),
                    onClick: _cache[3] || (_cache[3] = $event => (setGroup('supplier')))
                  }, "按供应商", 2)
                ]),
                createElementVNode("div", _hoisted_33, [
                  createElementVNode("span", _hoisted_34, "差异率阈值 ±" + toDisplayString(threshold.value) + "%", 1),
                  createVNode(_component_el_slider, {
                    modelValue: threshold.value,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((threshold).value = $event)),
                    min: 0,
                    max: 20,
                    step: 1,
                    "show-tooltip": false,
                    class: "pbd-slider",
                    onChange: onThresholdChange
                  }, null, 8, ["modelValue"]),
                  createElementVNode("span", {
                    class: normalizeClass(["pbd-threshold", { 'is-on': threshold.value > 0 }])
                  }, "可比 " + toDisplayString(comparableCount.value) + " 行", 3),
                  createElementVNode("span", _hoisted_35, "非可比 " + toDisplayString(nonComparableCount.value) + " 行", 1)
                ]),
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("button", {
                    type: "button",
                    class: "pbd-btn pbd-btn--ghost",
                    disabled: loading.value,
                    onClick: reload
                  }, "重取", 8, _hoisted_37),
                  createElementVNode("button", {
                    type: "button",
                    class: "pbd-btn",
                    disabled: !filteredDiff.value.length,
                    onClick: openExport
                  }, "导出", 8, _hoisted_38)
                ])
              ]),
              (quadrantKey.value)
                ? (openBlock(), createElementBlock("p", _hoisted_39, [
                    createTextVNode(" 已按四象限「" + toDisplayString(quadrantLabel(quadrantKey.value)) + "」过滤，差异表只保留该象限供应商的行。 ", 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "pbd-link",
                      onClick: _cache[5] || (_cache[5] = $event => (toggleQuadrant('')))
                    }, "清除象限过滤")
                  ]))
                : createCommentVNode("", true),
              createElementVNode("section", _hoisted_40, [
                createElementVNode("div", _hoisted_41, [
                  _cache[24] || (_cache[24] = createElementVNode("span", { class: "pbd-card__title" }, "双期差异表", -1)),
                  createElementVNode("span", _hoisted_42, toDisplayString(filteredDiff.value.length) + " 行", 1),
                  _cache[25] || (_cache[25] = createElementVNode("span", { class: "pbd-card__hint" }, "按差异率降序，不可比行置底；每页 20 条", -1))
                ]),
                (loading.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_43, "正在读取双期差异…"))
                  : (error.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_44, toDisplayString(error.value), 1))
                    : (openBlock(), createBlock(_component_el_table, {
                        key: 2,
                        data: pagedDiff.value,
                        size: "small",
                        border: "",
                        "empty-text": "当前阈值与期间下没有差异行",
                        class: "pbd-table",
                        onRowClick: _cache[6] || (_cache[6] = (row) => openDrill(row, 'product'))
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            prop: "product_name",
                            label: "商品",
                            "min-width": "150"
                          }, {
                            default: withCtx((s) => [
                              createElementVNode("button", {
                                type: "button",
                                class: "pbd-link",
                                onClick: withModifiers($event => (openDrill(s.row, 'product')), ["stop"])
                              }, toDisplayString(s.row.product_name || '未命名商品'), 9, _hoisted_45)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "supplier_name",
                            label: "供应商",
                            "min-width": "150"
                          }, {
                            default: withCtx((s) => [
                              createElementVNode("button", {
                                type: "button",
                                class: "pbd-link",
                                onClick: withModifiers($event => (openDrill(s.row, 'supplier')), ["stop"])
                              }, toDisplayString(s.row.supplier_name || '未命名供应商'), 9, _hoisted_46)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "cur_price",
                            label: "本期价",
                            width: "96",
                            align: "right"
                          }, {
                            default: withCtx((s) => [
                              createTextVNode(toDisplayString(priceText(s.row.cur_price)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "prev_price",
                            label: "上期价",
                            width: "96",
                            align: "right"
                          }, {
                            default: withCtx((s) => [
                              createTextVNode(toDisplayString(priceText(s.row.prev_price)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "diff_rate",
                            label: "差异率",
                            width: "112",
                            align: "right"
                          }, {
                            default: withCtx((s) => [
                              createElementVNode("span", {
                                class: normalizeClass(rateClass(s.row))
                              }, toDisplayString(s.row.diff_rate === null ? onlyOneText(s.row) : rateText(s.row.diff_rate)), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "cur_amount",
                            label: "本期金额",
                            width: "110",
                            align: "right"
                          }, {
                            default: withCtx((s) => [
                              createTextVNode(toDisplayString(money(s.row.cur_amount)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "amount_impact",
                            label: "金额影响",
                            width: "110",
                            align: "right"
                          }, {
                            default: withCtx((s) => [
                              createElementVNode("span", {
                                class: normalizeClass(impactClass(s.row.amount_impact))
                              }, toDisplayString(signedMoney(s.row.amount_impact)), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "cur_cnt",
                            label: "本期行数",
                            width: "88",
                            align: "center"
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "prev_cnt",
                            label: "上期行数",
                            width: "88",
                            align: "center"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "操作",
                            width: "76",
                            align: "center"
                          }, {
                            default: withCtx((s) => [
                              createElementVNode("button", {
                                type: "button",
                                class: "pbd-link",
                                onClick: withModifiers($event => (openDrill(s.row, 'product')), ["stop"])
                              }, "下钻", 8, _hoisted_47)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"])),
                createElementVNode("div", _hoisted_48, [
                  createVNode(_component_el_pagination, {
                    "current-page": diffPage.value,
                    "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((diffPage).value = $event)),
                    "page-size": PAGE_SIZE,
                    total: filteredDiff.value.length,
                    layout: "total, prev, pager, next",
                    background: "",
                    small: ""
                  }, null, 8, ["current-page", "total"])
                ])
              ]),
              createElementVNode("section", _hoisted_49, [
                createElementVNode("div", _hoisted_50, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "pbd-card__title" }, "供应商对照 · 两期均价与准时率", -1)),
                  createElementVNode("span", _hoisted_51, toDisplayString(supplierRows.value.length) + " 家", 1),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "pbd-card__hint" }, "折扣率差为 0 标「无变动」，仅单期成交标「仅单期」", -1))
                ]),
                createVNode(_component_el_table, {
                  data: supplierRows.value,
                  size: "small",
                  border: "",
                  "empty-text": "当前期间没有供应商对照行",
                  class: "pbd-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "supplier_name",
                      label: "供应商",
                      "min-width": "160"
                    }, {
                      default: withCtx((s) => [
                        createElementVNode("button", {
                          type: "button",
                          class: "pbd-link",
                          onClick: $event => (openDrill(s.row, 'supplier'))
                        }, toDisplayString(s.row.supplier_name || '未命名供应商'), 9, _hoisted_52)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "cur_price",
                      label: "本期均价",
                      width: "100",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createTextVNode(toDisplayString(priceText(s.row.cur_price)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "prev_price",
                      label: "上期均价",
                      width: "100",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createTextVNode(toDisplayString(priceText(s.row.prev_price)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "price_diff_rate",
                      label: "价差率",
                      width: "100",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createElementVNode("span", {
                          class: normalizeClass(rateClass(s.row))
                        }, toDisplayString(s.row.price_diff_rate === null ? onlyOneText(s.row) : rateText(s.row.price_diff_rate)), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "discount_gap",
                      label: "折扣率差",
                      width: "100",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createTextVNode(toDisplayString(discountGapText(s.row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "line_cnt",
                      label: "本期行数",
                      width: "88",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "receipt_cnt",
                      label: "入库单",
                      width: "80",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "on_time_rate",
                      label: "准时率",
                      width: "96",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createTextVNode(toDisplayString(onTimeText(s.row)), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: exportOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((exportOpen).value = $event)),
      title: "导出预览 · 当前筛选差异清单",
      width: "820px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "pbd-btn pbd-btn--ghost",
          onClick: _cache[9] || (_cache[9] = $event => (exportOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "pbd-btn",
          disabled: !exportRows.value.length,
          onClick: downloadCsv
        }, "下载 CSV", 8, _hoisted_54)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_53, " 本次将导出 " + toDisplayString(exportRows.value.length) + " 行：期间 " + toDisplayString(curMonth.value) + " 对比 " + toDisplayString(prevMonth.value) + "，阈值 ±" + toDisplayString(threshold.value) + "%， 分组 " + toDisplayString(groupBy.value === 'product' ? '按商品' : '按供应商') + "。文件行数与下方预览一致。 ", 1),
        createVNode(_component_el_table, {
          data: exportRows.value,
          size: "small",
          border: "",
          "max-height": "360",
          "empty-text": "当前筛选下没有可导出行"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "supplier_name",
              label: "供应商",
              "min-width": "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "cur_price",
              label: "本期价",
              width: "90",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(priceText(s.row.cur_price)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "prev_price",
              label: "上期价",
              width: "90",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(priceText(s.row.prev_price)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "diff_rate",
              label: "差异率",
              width: "100",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(s.row.diff_rate === null ? onlyOneText(s.row) : rateText(s.row.diff_rate)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "amount_impact",
              label: "金额影响",
              width: "110",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(signedMoney(s.row.amount_impact)), 1)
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
      modelValue: drillOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((drillOpen).value = $event)),
      title: drillTitle.value,
      width: "960px",
      top: "6vh",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "pbd-btn pbd-btn--ghost",
          onClick: _cache[11] || (_cache[11] = $event => (drillOpen.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_55, [
          createElementVNode("span", _hoisted_56, "明细 " + toDisplayString(drillRows.value.length) + " 行", 1),
          createElementVNode("span", _hoisted_57, "到货核验 " + toDisplayString(drillReceipts.value.length) + " 条", 1),
          createElementVNode("span", _hoisted_58, "本期 " + toDisplayString(curMonth.value) + " / 上期 " + toDisplayString(prevMonth.value), 1)
        ]),
        createVNode(_component_el_table, {
          data: drillRows.value,
          size: "small",
          border: "",
          "max-height": "300",
          "empty-text": "该对象在所选期间没有采购明细"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "ym",
              label: "期间",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_no",
              label: "订单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "130"
            }),
            createVNode(_component_el_table_column, {
              prop: "supplier_name",
              label: "供应商",
              "min-width": "130"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_qty",
              label: "数量",
              width: "90",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "unit_price",
              label: "单价",
              width: "90",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(priceText(s.row.unit_price)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "discount_rate",
              label: "折扣率",
              width: "90",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(s.row.discount_rate === null ? '-' : s.row.discount_rate + '%'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "line_amount",
              label: "行金额",
              width: "110",
              align: "right"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(money(s.row.line_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "period_tag",
              label: "来源",
              width: "76",
              align: "center"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[28] || (_cache[28] = createElementVNode("div", { class: "pbd-dialog__sub" }, "供应商到货核验", -1)),
        createVNode(_component_el_table, {
          data: drillReceipts.value,
          size: "small",
          border: "",
          "max-height": "220",
          "empty-text": "该供应商期间内没有入库记录"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "receipt_no",
              label: "入库单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_no",
              label: "订单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "arrive_time",
              label: "到货时间",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "delivery_date",
              label: "交货日",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "check_result",
              label: "验收结论",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "on_time",
              label: "准时",
              width: "80",
              align: "center"
            }, {
              default: withCtx((s) => [
                createTextVNode(toDisplayString(Number(s.row.on_time) === 1 ? '准时' : '迟到'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-ba38851e"]]);

export { Page, Page as default };
