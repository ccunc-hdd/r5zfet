const { ref, computed, watch, reactive, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, unref, createCommentVNode, withDirectives, vShow, createTextVNode, normalizeStyle, withModifiers, createVNode, withCtx  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wbt",
  "data-page-archetype": "A2"
};
const _hoisted_2 = {
  class: "wbt-kpi",
  "aria-label": "在途跟单指标"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "wbt-kpi__label" };
const _hoisted_5 = { class: "wbt-kpi__value" };
const _hoisted_6 = { class: "wbt-kpi__sub" };
const _hoisted_7 = { class: "wbt-kpi__side" };
const _hoisted_8 = { class: "wbt-kpi__asof" };
const _hoisted_9 = {
  class: "wbt-scope",
  role: "group",
  "aria-label": "数据范围"
};
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "wbt-mid" };
const _hoisted_12 = { class: "wbt-card wbt-trend" };
const _hoisted_13 = { class: "wbt-card__head" };
const _hoisted_14 = { class: "wbt-badge" };
const _hoisted_15 = { class: "wbt-trend__body" };
const _hoisted_16 = {
  key: 0,
  class: "wbt-state wbt-state--error"
};
const _hoisted_17 = {
  key: 1,
  class: "wbt-state"
};
const _hoisted_18 = { class: "wbt-card wbt-remind" };
const _hoisted_19 = { class: "wbt-card__head" };
const _hoisted_20 = { class: "wbt-badge" };
const _hoisted_21 = { class: "wbt-remind__body" };
const _hoisted_22 = {
  key: 0,
  class: "wbt-state wbt-state--error"
};
const _hoisted_23 = {
  key: 1,
  class: "wbt-skel"
};
const _hoisted_24 = {
  key: 2,
  class: "wbt-state"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = ["title"];
const _hoisted_27 = { class: "wbt-remind__meta" };
const _hoisted_28 = { class: "wbt-remind__tag" };
const _hoisted_29 = { class: "wbt-main" };
const _hoisted_30 = { class: "wbt-card wbt-orders" };
const _hoisted_31 = { class: "wbt-card__head" };
const _hoisted_32 = { class: "wbt-badge" };
const _hoisted_33 = ["title"];
const _hoisted_34 = ["disabled"];
const _hoisted_35 = { class: "wbt-orders__body" };
const _hoisted_36 = {
  key: 0,
  class: "wbt-state wbt-state--error"
};
const _hoisted_37 = {
  key: 1,
  class: "wbt-skel"
};
const _hoisted_38 = {
  key: 2,
  class: "wbt-state"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = { class: "wbt-trow__no" };
const _hoisted_41 = ["title"];
const _hoisted_42 = { class: "wbt-trow__date" };
const _hoisted_43 = {
  key: 0,
  class: "wbt-over"
};
const _hoisted_44 = {
  key: 1,
  class: "wbt-today"
};
const _hoisted_45 = { class: "wbt-trow__money is-right" };
const _hoisted_46 = { class: "wbt-trow__prog" };
const _hoisted_47 = { class: "wbt-bar" };
const _hoisted_48 = { class: "wbt-trow__act is-right" };
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "wbt-orders__foot" };
const _hoisted_51 = { class: "wbt-side" };
const _hoisted_52 = { class: "wbt-card wbt-items" };
const _hoisted_53 = { class: "wbt-card__head" };
const _hoisted_54 = { class: "wbt-badge" };
const _hoisted_55 = ["title"];
const _hoisted_56 = { class: "wbt-items__body" };
const _hoisted_57 = {
  key: 0,
  class: "wbt-state wbt-state--error"
};
const _hoisted_58 = {
  key: 1,
  class: "wbt-skel"
};
const _hoisted_59 = {
  key: 2,
  class: "wbt-state"
};
const _hoisted_60 = { class: "wbt-item__top" };
const _hoisted_61 = ["title"];
const _hoisted_62 = { class: "wbt-item__spec" };
const _hoisted_63 = { class: "wbt-item__amt" };
const _hoisted_64 = { class: "wbt-item__mid" };
const _hoisted_65 = { class: "wbt-item__qty" };
const _hoisted_66 = { class: "wbt-item__pct" };
const _hoisted_67 = { class: "wbt-card wbt-rank" };
const _hoisted_68 = { class: "wbt-card__head" };
const _hoisted_69 = { class: "wbt-badge" };
const _hoisted_70 = { class: "wbt-rank__body" };
const _hoisted_71 = {
  key: 0,
  class: "wbt-state wbt-state--error"
};
const _hoisted_72 = {
  key: 1,
  class: "wbt-state"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = ["title"];
const _hoisted_75 = { class: "wbt-rank__cnt" };
const _hoisted_76 = { class: "wbt-form" };
const _hoisted_77 = { class: "wbt-form__head" };
const _hoisted_78 = { class: "wbt-form__no" };
const _hoisted_79 = { class: "wbt-form__sup" };
const _hoisted_80 = { class: "wbt-form__status" };
const _hoisted_81 = { class: "wbt-ftable" };
const _hoisted_82 = ["title"];
const _hoisted_83 = { class: "is-right" };
const _hoisted_84 = { class: "is-right" };
const _hoisted_85 = ["onClick"];
const _hoisted_86 = {
  key: 0,
  class: "wbt-state"
};
const _hoisted_87 = { class: "wbt-form__sec" };
const _hoisted_88 = { class: "wbt-form__sec-title" };
const _hoisted_89 = { class: "wbt-ftable wbt-ftable--ref" };
const _hoisted_90 = ["title"];
const _hoisted_91 = { class: "is-right" };
const _hoisted_92 = { class: "is-right" };
const _hoisted_93 = { class: "is-right" };
const _hoisted_94 = ["onClick"];
const _hoisted_95 = {
  key: 0,
  class: "wbt-state"
};
const _hoisted_96 = ["disabled"];
const PAGE_SIZE = 8;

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
  orders: '/api/lc/data-service/cgyw_orders',
  items: '/api/lc/data-service/cgyw_items',
  rank: '/api/lc/data-service/cgyw_supplier_rank',
  trend: '/api/lc/data-service/cgyw_trend',
  dict: '/api/lc/data-service/cgyw_dict_order'
};
const call = (path, body) => requestRaw('post', path, body || {});
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const money = (v) => '¥' + num(v).toFixed(2);
const pad = (n) => String(n).padStart(2, '0');
const todayStr = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
};
const monthStr = () => todayStr().slice(0, 7);
const dayDiff = (late, early) => {
  const a = Date.parse(String(late).replace(/-/g, '/') + ' 00:00:00');
  const b = Date.parse(String(early).replace(/-/g, '/') + ' 00:00:00');
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0
  return Math.round((a - b) / 86400000)
};

const loading = ref(false);
const ordersError = ref('');
const itemsError = ref('');
const rankError = ref('');
const trendError = ref('');
const itemsLoading = ref(false);
const dataAsOf = todayStr();
const scope = ref('all');
const pageNo = ref(1);

const orders = ref([]);
const items = ref([]);
const rank = ref([]);
const trend = ref([]);
const dict = ref({});
const kpiFilter = ref('');
const reminderKey = ref('');
const rankSupplier = ref('');
const monthYm = ref('');
const curOrderId = ref('');

const labelOf = (id) => dict.value[String(id)] || '';
const toneOf = (label) => {
  if (label === '在途') return 'blue'
  if (label === '部分到货') return 'orange'
  if (label === '已关闭') return 'gray'
  if (label === '草稿' || label === '待确认') return 'mute'
  return 'blue'
};
const isTransit = (row) => ['在途', '部分到货'].indexOf(row.statusLabel) >= 0;

const transitCount = computed(() => orders.value.filter(isTransit).length);
const todayDueCount = computed(
  () => orders.value.filter((o) => isTransit(o) && o.delivery_date === dataAsOf).length
);
const overdueList = computed(
  () => orders.value.filter((o) => isTransit(o) && o.delivery_date && o.delivery_date < dataAsOf)
);
const monthAmount = computed(() => {
  const hit = trend.value.find((t) => String(t.ym) === monthStr());
  return hit ? num(hit.arrive_amount) : 0
});
const kpiCards = computed(() => [
  {
    key: 'transit',
    label: '在途订单',
    value: String(transitCount.value),
    sub: '在途 ' + orders.value.filter((o) => o.statusLabel === '在途').length + ' · 部分到货 ' + orders.value.filter((o) => o.statusLabel === '部分到货').length,
    tone: 'blue',
    icon: 'fa-solid fa-truck-fast'
  },
  {
    key: 'today',
    label: '今日应到',
    value: String(todayDueCount.value),
    sub: '交期 ' + dataAsOf + ' 且未关闭',
    tone: 'cyan',
    icon: 'fa-solid fa-calendar-day'
  },
  {
    key: 'overdue',
    label: '逾期未到',
    value: String(overdueList.value.length),
    sub: '交期已过、仍未到齐',
    tone: 'red',
    icon: 'fa-solid fa-triangle-exclamation'
  },
  {
    key: 'month',
    label: '本月到货金额',
    value: money(monthAmount.value),
    sub: monthStr() + ' 到货入库合计',
    tone: 'amber',
    icon: 'fa-solid fa-sack-dollar'
  }
]);

const baseOrders = computed(() =>
  scope.value === 'mine' ? orders.value.filter((o) => String(o.user_id) === String((orders.value[0] || {}).user_id)) : orders.value
);

const filterText = computed(() => {
  const parts = [];
  if (kpiFilter.value) {
    const card = kpiCards.value.find((c) => c.key === kpiFilter.value);
    if (card) parts.push(card.label);
  }
  if (reminderKey.value) {
    const hit = reminders.value.find((r) => r.key === reminderKey.value);
    if (hit) parts.push('催货：' + hit.supplier_name);
  }
  if (rankSupplier.value) {
    const hit = rank.value.find((r) => String(r.supplier_id) === rankSupplier.value);
    parts.push('供应商：' + (hit ? hit.supplier_name : rankSupplier.value));
  }
  if (monthYm.value) parts.push('到货月：' + monthYm.value);
  return parts.join(' / ')
});

const ordersView = computed(() => {
  let list = baseOrders.value.slice();
  if (kpiFilter.value === 'transit') list = list.filter(isTransit);
  else if (kpiFilter.value === 'today') list = list.filter((o) => isTransit(o) && o.delivery_date === dataAsOf);
  else if (kpiFilter.value === 'overdue') list = list.filter((o) => isTransit(o) && o.delivery_date && o.delivery_date < dataAsOf);
  else if (kpiFilter.value === 'month') list = list.filter((o) => String(o.delivery_date || '').slice(0, 7) === monthStr());
  if (reminderKey.value) list = list.filter((o) => String(o.supplier_id) === reminderKey.value);
  if (rankSupplier.value) list = list.filter((o) => String(o.supplier_id) === rankSupplier.value);
  if (monthYm.value) list = list.filter((o) => String(o.delivery_date || '').slice(0, 7) === monthYm.value);
  list.sort((a, b) => {
    if (a.delivery_date === b.delivery_date) return String(a.order_no).localeCompare(String(b.order_no))
    return String(a.delivery_date) < String(b.delivery_date) ? -1 : 1
  });
  return list
});
const pagedOrders = computed(() => ordersView.value.slice((pageNo.value - 1) * PAGE_SIZE, pageNo.value * PAGE_SIZE));

watch(
  () => ordersView.value.length,
  (n) => {
    const maxPage = Math.max(1, Math.ceil(n / PAGE_SIZE));
    if (pageNo.value > maxPage) pageNo.value = maxPage;
  }
);

const currentOrder = computed(() => orders.value.find((o) => o.id === curOrderId.value) || null);
const curOrderNo = computed(() => (currentOrder.value ? currentOrder.value.order_no : ''));
const curItems = computed(() => items.value.filter((it) => String(it.order_id) === String(curOrderId.value)));

const reminders = computed(() => {
  const groups = {};
  orders.value.filter(isTransit).forEach((o) => {
    const key = String(o.supplier_id);
    if (!groups[key]) {
      groups[key] = {
        key,
        supplier_id: o.supplier_id,
        supplier_name: o.supplier_name || '未命名供应商',
        cnt: 0,
        minDate: o.delivery_date,
        overdue: 0
      };
    }
    const g = groups[key];
    g.cnt += 1;
    if (String(o.delivery_date) < g.minDate) g.minDate = o.delivery_date;
    if (o.delivery_date && o.delivery_date < dataAsOf) g.overdue += 1;
  });
  return Object.keys(groups)
    .map((k) => {
      const g = groups[k];
      const near = dayDiff(g.minDate, dataAsOf);
      const tone = g.overdue > 0 ? 'red' : near <= 7 ? 'orange' : 'blue';
      const tag = g.overdue > 0 ? '逾期 ' + g.overdue + ' 笔' : near <= 7 ? near + ' 天内应到' : '在途';
      return { ...g, tone, tag, near }
    })
    .sort((a, b) => {
      if (a.overdue !== b.overdue) return b.overdue - a.overdue
      return String(a.minDate) < String(b.minDate) ? -1 : 1
    })
    .slice(0, 6)
});

const rankView = computed(() =>
  rank.value.slice().sort((a, b) => {
    const d = num(b.in_transit_cnt) - num(a.in_transit_cnt);
    if (d !== 0) return d
    return num(b.avg_delay_days) - num(a.avg_delay_days)
  })
);

/* ---------- 取数 ---------- */
const decorateOrder = (o) => {
  const label = labelOf(o.order_status);
  return {
    id: String(o.id),
    order_no: String(o.order_no || ''),
    supplier_id: String(o.supplier_id || ''),
    supplier_name: String(o.supplier_name || ''),
    order_date: String(o.order_date || ''),
    delivery_date: String(o.delivery_date || '').slice(0, 10),
    order_amount: num(o.order_amount),
    order_status: String(o.order_status || ''),
    statusLabel: label || '未定',
    tone: toneOf(label),
    arrive_qty: num(o.arrive_qty),
    user_id: o.user_id,
    overdueDays: label && ['在途', '部分到货'].indexOf(label) >= 0 && o.delivery_date && String(o.delivery_date).slice(0, 10) < dataAsOf
      ? dayDiff(dataAsOf, String(o.delivery_date).slice(0, 10))
      : 0
  }
};

const loadDict = async () => {
  try {
    const rows = await call(SVC.dict, {});
    const map = {}
    ;(Array.isArray(rows) ? rows : []).forEach((r) => {
      const label = String(r.label || '');
      if (r.id && label && label !== '订单状态分类') map[String(r.id)] = label;
    });
    dict.value = map;
  } catch (e) {
    dict.value = {};
  }
};

const loadOrders = async () => {
  ordersError.value = '';
  try {
    const rows = await call(SVC.orders, {});
    const list = (Array.isArray(rows) ? rows : []).map(decorateOrder);
    const totals = {};
    items.value.forEach((it) => {
      const k = String(it.order_id);
      totals[k] = totals[k] || { qty: 0, arrived: 0 };
      totals[k].qty += num(it.order_qty);
      totals[k].arrived += num(it.arrive_qty);
    });
    orders.value = list.map((o) => {
      const t = totals[o.id];
      const pct = t && t.qty > 0 ? Math.min(100, Math.round((t.arrived / t.qty) * 100)) : 0;
      return { ...o, arrivedPct: pct }
    });
    if (!curOrderId.value && orders.value.length) curOrderId.value = orders.value[0].id;
  } catch (e) {
    ordersError.value = e && e.message ? e.message : '网络异常';
  }
};

let seqItems = 0;
const loadItems = async () => {
  seqItems += 1;
  const token = seqItems;
  itemsLoading.value = true;
  itemsError.value = '';
  try {
    const rows = await call(SVC.items, {});
    if (token !== seqItems) return
    items.value = (Array.isArray(rows) ? rows : []).map((it) => ({
      id: String(it.id),
      order_id: String(it.order_id || ''),
      order_no: String(it.order_no || ''),
      supplier_id: String(it.supplier_id || ''),
      product_id: String(it.product_id || ''),
      product_name: String(it.product_name || ''),
      product_spec: String(it.product_spec || ''),
      order_qty: num(it.order_qty),
      unit_price: num(it.unit_price),
      line_amount: num(it.line_amount),
      arrive_qty: num(it.arrive_qty),
      pct: num(it.order_qty) > 0 ? Math.min(100, Math.round((num(it.arrive_qty) / num(it.order_qty)) * 100)) : 0
    }));
  } catch (e) {
    if (token === seqItems) itemsError.value = e && e.message ? e.message : '网络异常';
  } finally {
    if (token === seqItems) itemsLoading.value = false;
  }
};

const loadRank = async () => {
  rankError.value = '';
  try {
    const rows = await call(SVC.rank, {});
    rank.value = (Array.isArray(rows) ? rows : []).map((r) => ({
      supplier_id: String(r.supplier_id || ''),
      supplier_name: String(r.supplier_name || ''),
      in_transit_cnt: num(r.in_transit_cnt),
      avg_delay_days: num(r.avg_delay_days),
      overdue_cnt: num(r.overdue_cnt)
    }));
  } catch (e) {
    rankError.value = e && e.message ? e.message : '网络异常';
  }
};

const loadTrend = async () => {
  trendError.value = '';
  try {
    const rows = await call(SVC.trend, {});
    trend.value = (Array.isArray(rows) ? rows : []).map((r) => ({
      ym: String(r.ym || ''),
      receipt_cnt: num(r.receipt_cnt),
      arrive_amount: num(r.arrive_amount)
    }));
    await nextTick();
    renderChart();
  } catch (e) {
    trendError.value = e && e.message ? e.message : '网络异常';
  }
};

/* ---------- 图表 ---------- */
const chartEl = ref(null);
let chart = null;
const renderChart = () => {
  if (!chartEl.value || !trend.value.length) return
  if (!chart) chart = echarts.init(chartEl.value);
  const months = trend.value.map((t) => t.ym);
  const amounts = trend.value.map((t) => Number(t.arrive_amount.toFixed(2)));
  const counts = trend.value.map((t) => t.receipt_cnt);
  chart.setOption({
    grid: { left: 8, right: 8, top: 26, bottom: 4, containLabel: true },
    tooltip: { trigger: 'axis' },
    legend: { right: 0, top: 0, itemHeight: 8, textStyle: { fontSize: 11, color: '#5B6B82' } },
    xAxis: {
      type: 'category',
      data: months,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { fontSize: 11, color: '#5B6B82' }
    },
    yAxis: [
      { type: 'value', name: '金额', nameTextStyle: { fontSize: 11, color: '#5B6B82' }, splitLine: { lineStyle: { color: '#EEF3FA' } }, axisLabel: { fontSize: 10, color: '#5B6B82' } },
      { type: 'value', name: '单数', nameTextStyle: { fontSize: 11, color: '#5B6B82' }, splitLine: { show: false }, axisLabel: { fontSize: 10, color: '#5B6B82' } }
    ],
    series: [
      {
        name: '到货金额',
        type: 'bar',
        barWidth: 16,
        data: amounts,
        itemStyle: { borderRadius: [4, 4, 0, 0], color: '#1B5FA8' }
      },
      {
        name: '到货单数',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbolSize: 6,
        data: counts,
        lineStyle: { width: 2, color: '#D98A1F' },
        itemStyle: { color: '#D98A1F' }
      }
    ]
  });
  chart.off('click');
  chart.on('click', (p) => {
    if (p && p.componentType === 'series' && months[p.dataIndex]) {
      monthYm.value = monthYm.value === months[p.dataIndex] ? '' : months[p.dataIndex];
      kpiFilter.value = '';
      reminderKey.value = '';
      pageNo.value = 1;
    }
  });
};
const onResize = () => {
  if (chart) chart.resize();
};

/* ---------- 交互 ---------- */
const toggleKpi = (key) => {
  kpiFilter.value = kpiFilter.value === key ? '' : key;
  reminderKey.value = '';
  rankSupplier.value = '';
  monthYm.value = '';
  pageNo.value = 1;
};
const pickReminder = (r) => {
  reminderKey.value = reminderKey.value === r.key ? '' : r.key;
  rankSupplier.value = '';
  monthYm.value = '';
  kpiFilter.value = '';
  pageNo.value = 1;
  loadItems();
};
const clearReminder = () => {
  reminderKey.value = '';
  pageNo.value = 1;
};
const pickRank = (r) => {
  rankSupplier.value = rankSupplier.value === r.supplier_id ? '' : r.supplier_id;
  reminderKey.value = '';
  monthYm.value = '';
  kpiFilter.value = '';
  pageNo.value = 1;
};
const clearAllFilters = () => {
  kpiFilter.value = '';
  reminderKey.value = '';
  rankSupplier.value = '';
  monthYm.value = '';
  pageNo.value = 1;
};
const pickOrder = (row) => {
  curOrderId.value = row.id;
  loadItems();
};

/* ---------- 模态办理 ---------- */
const formVisible = ref(false);
const saving = ref(false);
const formMsg = ref('');
const formBad = ref(false);
const form = reactive({
  id: '',
  isNew: false,
  order_no: '',
  supplier_name: '',
  supplier_id: '',
  order_date: '',
  delivery_date: '',
  amountText: '',
  statusLabel: '',
  rows: []
});
const refRows = ref([]);

const openForm = (row) => {
  if (!row) return
  curOrderId.value = row.id;
  form.id = row.id;
  form.isNew = false;
  form.order_no = row.order_no;
  form.supplier_id = row.supplier_id;
  form.supplier_name = row.supplier_name;
  form.order_date = row.order_date;
  form.delivery_date = row.delivery_date;
  form.amountText = money(row.order_amount);
  form.statusLabel = row.statusLabel;
  formBad.value = false;
  formMsg.value = '';
  const mine = items.value.filter((it) => String(it.order_id) === String(row.id));
  form.rows = mine.map((it) => ({
    _k: 'i' + it.id,
    id: it.id,
    product_id: it.product_id,
    product_name: it.product_name,
    product_spec: it.product_spec,
    order_qty: num(it.order_qty),
    unit_price: num(it.unit_price),
    isNew: false
  }));
  refRows.value = items.value
    .filter((it) => String(it.order_id) !== String(row.id))
    .sort((a, b) => {
      const aSame = String(a.supplier_id) === String(row.supplier_id) ? 0 : 1;
      const bSame = String(b.supplier_id) === String(row.supplier_id) ? 0 : 1;
      return aSame - bSame
    })
    .slice(0, 8);
  formVisible.value = true;
};

const copyRef = (r) => {
  form.rows.push({
    _k: 'n' + Date.now() + Math.random(),
    id: '',
    product_id: r.product_id,
    product_name: r.product_name,
    product_spec: r.product_spec,
    order_qty: num(r.order_qty),
    unit_price: num(r.unit_price),
    isNew: true
  });
};
const addRow = (r) => {
  copyRef(r);
  ElMessage.success('已复制一行到本单明细，保存后补入');
};

const saveForm = async () => {
  if (!form.delivery_date) {
    formBad.value = true;
    formMsg.value = '交货日期不能为空';
    return
  }
  saving.value = true;
  formBad.value = false;
  formMsg.value = '';
  let wrote = 0;
  let added = 0;
  try {
    const before = orders.value.find((o) => o.id === form.id);
    await requestRaw('put', '/lowCode/data/lc_purchase_order_jxc/' + form.id, {
      delivery_date: form.delivery_date
    });
    wrote += 1;
    for (const r of form.rows) {
      if (!r.id) {
        try {
          const created = await requestRaw('post', '/lowCode/data/lc_purchase_order_item_jxc', {
            product_id: r.product_id,
            product_spec: r.product_spec,
            order_qty: num(r.order_qty),
            unit_price: num(r.unit_price),
            line_amount: Number((num(r.order_qty) * num(r.unit_price)).toFixed(2))
          });
          const newId = String((created && (created.id || (created.data && created.data.id))) || '');
          if (newId) {
            await requestRaw('post', '/lowCode/data/relations/bind', {
              mainTable: 'lc_purchase_order_jxc',
              mainId: Number(form.id),
              fieldName: 'item_list',
              relateTable: 'lc_purchase_order_item_jxc',
              relateId: Number(newId)
            });
          }
          added += 1;
        } catch (e) {
          formBad.value = true;
          formMsg.value = '补明细降级：新增明细行未写入（' + (e && e.message ? e.message : '接口限制') + '），已写入的订单头与改行保留';
        }
      } else {
        const old = items.value.find((it) => it.id === r.id);
        if (old && (num(old.order_qty) !== num(r.order_qty) || num(old.unit_price) !== num(r.unit_price))) {
          await requestRaw('put', '/lowCode/data/lc_purchase_order_item_jxc/' + r.id, {
            order_qty: num(r.order_qty),
            unit_price: num(r.unit_price),
            line_amount: Number((num(r.order_qty) * num(r.unit_price)).toFixed(2))
          });
          wrote += 1;
        }
      }
    }
    await loadItems();
    await loadOrders();
    const after = orders.value.find((o) => o.id === form.id);
    const same = after && after.delivery_date === form.delivery_date;
    if (same) {
      formMsg.value = '保存成功：订单头 ' + wrote + ' 处、补明细 ' + added + ' 行；回读交期 ' + after.delivery_date + ' 与提交一致';
      if (before && before.delivery_date !== after.delivery_date) {
        formMsg.value += '（原 ' + before.delivery_date + '）';
      }
      formBad.value = false;
      ElMessage.success('已保存并回读一致');
      formVisible.value = false;
    } else {
      formBad.value = true;
      formMsg.value = '回读不一致：提交 ' + form.delivery_date + '，服务返回 ' + (after ? after.delivery_date : '无此单');
    }
  } catch (e) {
    formBad.value = true;
    formMsg.value = '保存失败：' + (e && e.message ? e.message : '网络异常');
  } finally {
    saving.value = false;
    await loadRank();
  }
};

/* ---------- 导出 ---------- */
const exportOrders = () => {
  if (!ordersView.value.length) {
    ElMessage.warning('当前没有可导出的订单');
    return
  }
  const head = ['订单号', '供应商', '订单日期', '交货日期', '金额', '状态', '到货进度'];
  const lines = [head.join(',')];
  ordersView.value.forEach((o) => {
    lines.push([o.order_no, '"' + String(o.supplier_name).replace(/"/g, '""') + '"', o.order_date, o.delivery_date, o.order_amount.toFixed(2), o.statusLabel, o.arrivedPct + '%'].join(','));
  });
  const name = '我的在途订单-' + dataAsOf + '.csv';
  window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + lines.join('\r\n')), {}, name);
  ElMessage.success('已导出 ' + ordersView.value.length + ' 笔');
};

const reload = async () => {
  loading.value = true;
  await Promise.all([loadDict(), loadItems()]);
  await Promise.all([loadOrders(), loadRank(), loadTrend()]);
  if (!remarksReady()) await nextTick(renderChart);
  loading.value = false;
};
const remarksReady = () => !trend.value.length;

onMounted(async () => {
  window.addEventListener('resize', onResize);
  loading.value = true;
  await loadDict();
  await loadItems();
  await loadOrders();
  await Promise.all([loadRank(), loadTrend()]);
  loading.value = false;
  await nextTick(renderChart);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (chart) chart.dispose();
  chart = null;
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (c) => {
        return (openBlock(), createElementBlock("button", {
          key: c.key,
          type: "button",
          class: normalizeClass(["wbt-kpi__card", ['is-' + c.tone, { 'is-active': kpiFilter.value === c.key }]]),
          onClick: $event => (toggleKpi(c.key))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(c.label), 1),
          createElementVNode("span", _hoisted_5, toDisplayString(c.value), 1),
          createElementVNode("span", _hoisted_6, toDisplayString(c.sub), 1),
          createElementVNode("i", {
            class: normalizeClass(["wbt-kpi__ico", c.icon]),
            "aria-hidden": "true"
          }, null, 2)
        ], 10, _hoisted_3))
      }), 128)),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(unref(dataAsOf)), 1),
        createElementVNode("div", _hoisted_9, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["wbt-scope__btn", { 'is-on': scope.value === 'mine' }]),
            onClick: _cache[0] || (_cache[0] = $event => (scope.value = 'mine'))
          }, "我负责的", 2),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["wbt-scope__btn", { 'is-on': scope.value === 'all' }]),
            onClick: _cache[1] || (_cache[1] = $event => (scope.value = 'all'))
          }, "本部门", 2)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "wbt-btn",
          disabled: loading.value,
          onClick: reload
        }, toDisplayString(loading.value ? '刷新中' : '刷新'), 9, _hoisted_10)
      ])
    ]),
    createElementVNode("section", _hoisted_11, [
      createElementVNode("div", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "wbt-card__title" }, "近 7 个月到货趋势", -1)),
          createElementVNode("span", _hoisted_14, toDisplayString(trend.value.length) + " 个月", 1),
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "wbt-card__hint" }, "柱=到货金额 · 线=到货单数 · 点柱下钻", -1))
        ]),
        createElementVNode("div", _hoisted_15, [
          (trendError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                createElementVNode("p", null, "趋势数据加载失败：" + toDisplayString(trendError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "wbt-btn wbt-btn--ghost",
                  onClick: loadTrend
                }, "重试")
              ]))
            : (!trend.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  createElementVNode("p", null, toDisplayString(loading.value ? '趋势加载中…' : '暂无到货记录'), 1),
                  (!loading.value)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "wbt-btn wbt-btn--ghost",
                        onClick: loadTrend
                      }, "重新加载"))
                    : createCommentVNode("", true)
                ]))
              : createCommentVNode("", true),
          withDirectives(createElementVNode("div", {
            ref_key: "chartEl",
            ref: chartEl,
            class: "wbt-trend__chart"
          }, null, 512), [
            [vShow, !trendError.value && trend.value.length]
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "wbt-card__title" }, "催货提醒", -1)),
          createElementVNode("span", _hoisted_20, toDisplayString(reminders.value.length) + " 批", 1),
          (reminderKey.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "wbt-btn wbt-btn--ghost",
                onClick: clearReminder
              }, "恢复全量"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_21, [
          (ordersError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_22, [
                createElementVNode("p", null, "提醒加载失败：" + toDisplayString(ordersError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "wbt-btn wbt-btn--ghost",
                  onClick: loadOrders
                }, "重试")
              ]))
            : (loading.value && !orders.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                    return createElementVNode("i", {
                      key: 'rk' + n,
                      class: "wbt-skel__row"
                    })
                  }), 64))
                ]))
              : (!reminders.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[14] || (_cache[14] = [
                    createElementVNode("p", null, "当前没有需要催的批次", -1),
                    createElementVNode("span", { class: "wbt-state__hint" }, "在途订单交期进入 7 天或被催后在此出现", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(reminders.value, (r) => {
                    return (openBlock(), createElementBlock("button", {
                      key: r.key,
                      type: "button",
                      class: normalizeClass(["wbt-remind__item", ['is-' + r.tone, { 'is-active': reminderKey.value === r.key }]]),
                      onClick: $event => (pickReminder(r))
                    }, [
                      _cache[15] || (_cache[15] = createElementVNode("span", {
                        class: "wbt-remind__dot",
                        "aria-hidden": "true"
                      }, null, -1)),
                      createElementVNode("span", {
                        class: "wbt-remind__name",
                        title: r.supplier_name
                      }, toDisplayString(r.supplier_name), 9, _hoisted_26),
                      createElementVNode("span", _hoisted_27, toDisplayString(r.cnt) + " 笔 · 最迟 " + toDisplayString(r.minDate), 1),
                      createElementVNode("span", _hoisted_28, toDisplayString(r.tag), 1)
                    ], 10, _hoisted_25))
                  }), 128))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_29, [
      createElementVNode("div", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "wbt-card__title" }, "我的订单", -1)),
          createElementVNode("span", _hoisted_32, toDisplayString(ordersView.value.length) + " 笔", 1),
          (filterText.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: "wbt-chip",
                title: filterText.value
              }, toDisplayString(filterText.value), 9, _hoisted_33))
            : createCommentVNode("", true),
          (kpiFilter.value || reminderKey.value || rankSupplier.value || monthYm.value)
            ? (openBlock(), createElementBlock("button", {
                key: 1,
                type: "button",
                class: "wbt-btn wbt-btn--ghost",
                onClick: clearAllFilters
              }, "清除筛选"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            type: "button",
            class: "wbt-btn",
            disabled: !ordersView.value.length,
            onClick: exportOrders
          }, "导出当前", 8, _hoisted_34)
        ]),
        createElementVNode("div", _hoisted_35, [
          (ordersError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                createElementVNode("p", null, "订单加载失败：" + toDisplayString(ordersError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "wbt-btn wbt-btn--ghost",
                  onClick: loadOrders
                }, "重试")
              ]))
            : (loading.value && !orders.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                    return createElementVNode("i", {
                      key: 'ok' + n,
                      class: "wbt-skel__row"
                    })
                  }), 64))
                ]))
              : (!ordersView.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_38, [
                    _cache[17] || (_cache[17] = createElementVNode("p", null, "当前口径下没有订单", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "wbt-btn wbt-btn--ghost",
                      onClick: clearAllFilters
                    }, "清除筛选")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    _cache[18] || (_cache[18] = createElementVNode("div", { class: "wbt-thead" }, [
                      createElementVNode("span", { class: "is-link" }, "订单号"),
                      createElementVNode("span", null, "供应商"),
                      createElementVNode("span", null, "交期"),
                      createElementVNode("span", { class: "is-right" }, "金额"),
                      createElementVNode("span", null, "状态"),
                      createElementVNode("span", null, "到货进度"),
                      createElementVNode("span", { class: "is-right" }, "操作")
                    ], -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedOrders.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        class: normalizeClass(["wbt-trow", { 'is-active': row.id === curOrderId.value, 'is-over': row.overdueDays > 0 }]),
                        onClick: $event => (pickOrder(row))
                      }, [
                        createElementVNode("span", _hoisted_40, toDisplayString(row.order_no), 1),
                        createElementVNode("span", {
                          class: "wbt-trow__sup",
                          title: row.supplier_name
                        }, toDisplayString(row.supplier_name || '未登记供应商'), 9, _hoisted_41),
                        createElementVNode("span", _hoisted_42, [
                          createTextVNode(toDisplayString(row.delivery_date) + " ", 1),
                          (row.overdueDays > 0)
                            ? (openBlock(), createElementBlock("em", _hoisted_43, "逾期 " + toDisplayString(row.overdueDays) + " 天", 1))
                            : (row.delivery_date === unref(dataAsOf))
                              ? (openBlock(), createElementBlock("em", _hoisted_44, "今日应到"))
                              : createCommentVNode("", true)
                        ]),
                        createElementVNode("span", _hoisted_45, toDisplayString(money(row.order_amount)), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["wbt-trow__status", 'is-' + row.tone])
                        }, toDisplayString(row.statusLabel), 3),
                        createElementVNode("span", _hoisted_46, [
                          createElementVNode("span", _hoisted_47, [
                            createElementVNode("i", {
                              style: normalizeStyle({ width: row.arrivedPct + '%' })
                            }, null, 4)
                          ]),
                          createElementVNode("em", null, toDisplayString(row.arrivedPct) + "%", 1)
                        ]),
                        createElementVNode("span", _hoisted_48, [
                          createElementVNode("button", {
                            type: "button",
                            class: "wbt-btn wbt-btn--link",
                            onClick: withModifiers($event => (openForm(row)), ["stop"])
                          }, "去办理", 8, _hoisted_49)
                        ])
                      ], 10, _hoisted_39))
                    }), 128)),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_pagination, {
                        "current-page": pageNo.value,
                        "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((pageNo).value = $event)),
                        "page-size": PAGE_SIZE,
                        total: ordersView.value.length,
                        layout: "prev, pager, next, total",
                        small: "",
                        background: ""
                      }, null, 8, ["current-page", "total"])
                    ])
                  ], 64))
        ])
      ]),
      createElementVNode("div", _hoisted_51, [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "wbt-card__title" }, "明细到货进度", -1)),
            createElementVNode("span", _hoisted_54, toDisplayString(curItems.value.length) + " 行", 1),
            createElementVNode("span", {
              class: "wbt-card__hint",
              title: curOrderNo.value
            }, toDisplayString(curOrderNo.value || '未选订单'), 9, _hoisted_55)
          ]),
          createElementVNode("div", _hoisted_56, [
            (itemsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  createElementVNode("p", null, "明细加载失败：" + toDisplayString(itemsError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "wbt-btn wbt-btn--ghost",
                    onClick: loadItems
                  }, "重试")
                ]))
              : (itemsLoading.value)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                      return createElementVNode("i", {
                        key: 'ik' + n,
                        class: "wbt-skel__row"
                      })
                    }), 64))
                  ]))
                : (!curItems.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_59, [
                      createElementVNode("p", null, toDisplayString(curOrderNo.value ? '该单还没有明细行' : '请选择一笔订单'), 1),
                      (curOrderNo.value)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            type: "button",
                            class: "wbt-btn wbt-btn--ghost",
                            onClick: _cache[3] || (_cache[3] = $event => (openForm(currentOrder.value)))
                          }, "补明细"))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(curItems.value, (it) => {
                      return (openBlock(), createElementBlock("div", {
                        key: it.id,
                        class: "wbt-item"
                      }, [
                        createElementVNode("div", _hoisted_60, [
                          createElementVNode("span", {
                            class: "wbt-item__name",
                            title: it.product_name
                          }, toDisplayString(it.product_name || '未命名商品'), 9, _hoisted_61),
                          createElementVNode("span", _hoisted_62, toDisplayString(it.product_spec || '未填规格'), 1),
                          createElementVNode("span", _hoisted_63, toDisplayString(money(it.line_amount)), 1)
                        ]),
                        createElementVNode("div", _hoisted_64, [
                          createElementVNode("span", _hoisted_65, [
                            createTextVNode("订购 " + toDisplayString(num(it.order_qty)) + " · 已到 ", 1),
                            createElementVNode("b", null, toDisplayString(num(it.arrive_qty)), 1)
                          ]),
                          createElementVNode("span", _hoisted_66, toDisplayString(it.pct) + "%", 1)
                        ]),
                        createVNode(_component_el_progress, {
                          percentage: it.pct,
                          "stroke-width": 6,
                          "show-text": false,
                          color: it.pct >= 100 ? '#2E9E5B' : it.pct > 0 ? '#D98A1F' : '#B9C4D4'
                        }, null, 8, ["percentage", "color"])
                      ]))
                    }), 128))
          ])
        ]),
        createElementVNode("div", _hoisted_67, [
          createElementVNode("div", _hoisted_68, [
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "wbt-card__title" }, "供应商延误排行", -1)),
            createElementVNode("span", _hoisted_69, toDisplayString(rankView.value.length) + " 家", 1),
            (rankSupplier.value)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "wbt-btn wbt-btn--ghost",
                  onClick: _cache[4] || (_cache[4] = $event => (rankSupplier.value = ''))
                }, "取消下钻"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_70, [
            (rankError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_71, [
                  createElementVNode("p", null, "排行加载失败：" + toDisplayString(rankError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "wbt-btn wbt-btn--ghost",
                    onClick: loadRank
                  }, "重试")
                ]))
              : (!rankView.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_72, [
                    createElementVNode("p", null, toDisplayString(loading.value ? '排行加载中…' : '暂无在途供应商'), 1)
                  ]))
                : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(rankView.value, (r, i) => {
              return (openBlock(), createElementBlock("button", {
                key: r.supplier_id,
                type: "button",
                class: normalizeClass(["wbt-rank__row", { 'is-active': rankSupplier.value === r.supplier_id }]),
                onClick: $event => (pickRank(r))
              }, [
                createElementVNode("span", {
                  class: normalizeClass(["wbt-rank__no", { 'is-bad': i < 2 }])
                }, toDisplayString(i + 1), 3),
                createElementVNode("span", {
                  class: "wbt-rank__name",
                  title: r.supplier_name
                }, toDisplayString(r.supplier_name || '未登记供应商'), 9, _hoisted_74),
                createElementVNode("span", _hoisted_75, toDisplayString(num(r.in_transit_cnt)) + " 笔", 1),
                createElementVNode("span", {
                  class: normalizeClass(["wbt-rank__delay", { 'is-bad': num(r.avg_delay_days) > 0 }])
                }, "延误 " + toDisplayString(num(r.avg_delay_days)) + " 天", 3)
              ], 10, _hoisted_73))
            }), 128))
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formVisible.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formVisible).value = $event)),
      title: form.isNew ? '补明细' : '办理订单 ' + form.order_no,
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wbt-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wbt-btn",
          onClick: _cache[9] || (_cache[9] = $event => (formVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "wbt-btn wbt-btn--primary",
          disabled: saving.value,
          onClick: saveForm
        }, toDisplayString(saving.value ? '保存中…' : '保存并回读'), 9, _hoisted_96)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_76, [
          createElementVNode("div", _hoisted_77, [
            createElementVNode("span", _hoisted_78, toDisplayString(form.order_no), 1),
            createElementVNode("span", _hoisted_79, toDisplayString(form.supplier_name), 1),
            createElementVNode("span", _hoisted_80, toDisplayString(form.statusLabel), 1)
          ]),
          createVNode(_component_el_form, {
            "label-width": "88px",
            size: "small",
            class: "wbt-form__grid"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, { label: "交货日期" }, {
                default: withCtx(() => [
                  createVNode(_component_el_date_picker, {
                    modelValue: form.delivery_date,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.delivery_date) = $event)),
                    type: "date",
                    "value-format": "YYYY-MM-DD",
                    placeholder: "选择交货日期",
                    style: {"width":"180px"}
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "订单金额" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.amountText,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.amountText) = $event)),
                    disabled: "",
                    style: {"width":"160px"}
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "供应商" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.supplier_name,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.supplier_name) = $event)),
                    disabled: "",
                    style: {"width":"220px"}
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "订单日期" }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.order_date,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.order_date) = $event)),
                    disabled: "",
                    style: {"width":"160px"}
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[25] || (_cache[25] = createElementVNode("div", { class: "wbt-form__sec" }, [
            createElementVNode("span", { class: "wbt-form__sec-title" }, "本单明细（可直接改数量/单价，或复制参照行补明细）")
          ], -1)),
          createElementVNode("div", _hoisted_81, [
            _cache[22] || (_cache[22] = createElementVNode("div", { class: "wbt-ftable__head" }, [
              createElementVNode("span", null, "商品"),
              createElementVNode("span", null, "规格"),
              createElementVNode("span", null, "采购数量"),
              createElementVNode("span", null, "含税单价"),
              createElementVNode("span", { class: "is-right" }, "行金额"),
              createElementVNode("span")
            ], -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(form.rows, (r, idx) => {
              return (openBlock(), createElementBlock("div", {
                key: r._k,
                class: normalizeClass(["wbt-ftable__row", { 'is-new': r.isNew }])
              }, [
                createElementVNode("span", {
                  title: r.product_name
                }, toDisplayString(r.product_name || '待填商品'), 9, _hoisted_82),
                createElementVNode("span", null, toDisplayString(r.product_spec || '未填规格'), 1),
                createVNode(_component_el_input_number, {
                  modelValue: r.order_qty,
                  "onUpdate:modelValue": $event => ((r.order_qty) = $event),
                  min: 0,
                  precision: 2,
                  controls: false,
                  size: "small",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createVNode(_component_el_input_number, {
                  modelValue: r.unit_price,
                  "onUpdate:modelValue": $event => ((r.unit_price) = $event),
                  min: 0,
                  precision: 4,
                  controls: false,
                  size: "small",
                  style: {"width":"100%"}
                }, null, 8, ["modelValue", "onUpdate:modelValue"]),
                createElementVNode("span", _hoisted_83, toDisplayString(money(r.order_qty * r.unit_price)), 1),
                createElementVNode("span", _hoisted_84, [
                  createElementVNode("button", {
                    type: "button",
                    class: "wbt-btn wbt-btn--link",
                    onClick: $event => (addRow(r))
                  }, "复制", 8, _hoisted_85)
                ])
              ], 2))
            }), 128)),
            (!form.rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_86, [...(_cache[21] || (_cache[21] = [
                  createElementVNode("p", null, "该单还没有明细行", -1)
                ]))]))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_87, [
            createElementVNode("span", _hoisted_88, "同供应商在途明细（参照 " + toDisplayString(refRows.value.length) + " 行，可复制为本单行）", 1)
          ]),
          createElementVNode("div", _hoisted_89, [
            _cache[24] || (_cache[24] = createElementVNode("div", { class: "wbt-ftable__head" }, [
              createElementVNode("span", null, "订单"),
              createElementVNode("span", null, "商品"),
              createElementVNode("span", null, "规格"),
              createElementVNode("span", { class: "is-right" }, "数量"),
              createElementVNode("span", { class: "is-right" }, "单价"),
              createElementVNode("span")
            ], -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(refRows.value, (r) => {
              return (openBlock(), createElementBlock("div", {
                key: r.id,
                class: "wbt-ftable__row"
              }, [
                createElementVNode("span", null, toDisplayString(r.order_no), 1),
                createElementVNode("span", {
                  title: r.product_name
                }, toDisplayString(r.product_name || '未填商品'), 9, _hoisted_90),
                createElementVNode("span", null, toDisplayString(r.product_spec || '未填规格'), 1),
                createElementVNode("span", _hoisted_91, toDisplayString(num(r.order_qty)), 1),
                createElementVNode("span", _hoisted_92, toDisplayString(num(r.unit_price)), 1),
                createElementVNode("span", _hoisted_93, [
                  createElementVNode("button", {
                    type: "button",
                    class: "wbt-btn wbt-btn--link",
                    onClick: $event => (copyRef(r))
                  }, "补一行", 8, _hoisted_94)
                ])
              ]))
            }), 128)),
            (!refRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_95, [...(_cache[23] || (_cache[23] = [
                  createElementVNode("p", null, "同供应商暂无其它在途明细", -1)
                ]))]))
              : createCommentVNode("", true)
          ]),
          (formMsg.value)
            ? (openBlock(), createElementBlock("p", {
                key: 0,
                class: normalizeClass(["wbt-form__msg", { 'is-bad': formBad.value }])
              }, toDisplayString(formMsg.value), 3))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-27d01e1e"]]);

export { Page, Page as default };
