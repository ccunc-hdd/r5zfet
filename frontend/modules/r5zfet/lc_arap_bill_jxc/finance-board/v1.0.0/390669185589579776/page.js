const { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, normalizeClass, toDisplayString, createTextVNode, Fragment, renderList, normalizeStyle, createVNode, unref, createCommentVNode, withCtx, withModifiers, getCurrentInstance  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "fbd",
  "data-page-archetype": "A6"
};
const _hoisted_2 = {
  class: "fbd-bar",
  "aria-label": "账龄口径与刷新"
};
const _hoisted_3 = { class: "fbd-bar__left" };
const _hoisted_4 = {
  class: "fbd-seg",
  role: "group",
  "aria-label": "全部单据与仅逾期"
};
const _hoisted_5 = ["disabled"];
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "fbd-bar__hint" };
const _hoisted_8 = { class: "fbd-bar__right" };
const _hoisted_9 = { class: "fbd-bar__count" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "fbd-main" };
const _hoisted_12 = {
  key: 0,
  class: "fbd-state fbd-state--loading"
};
const _hoisted_13 = {
  key: 1,
  class: "fbd-state fbd-state--error"
};
const _hoisted_14 = {
  class: "fbd-kpi",
  "aria-label": "应收应付总览"
};
const _hoisted_15 = { class: "fbd-kpi__label" };
const _hoisted_16 = { class: "fbd-kpi__value" };
const _hoisted_17 = { class: "fbd-kpi__sub" };
const _hoisted_18 = {
  class: "fbd-kpi__badge",
  "aria-hidden": "true"
};
const _hoisted_19 = {
  class: "fbd-pair",
  "aria-label": "应收与应付账龄双栏对照"
};
const _hoisted_20 = { class: "fbd-card" };
const _hoisted_21 = { class: "fbd-card__head" };
const _hoisted_22 = { class: "fbd-badge fbd-badge--ar" };
const _hoisted_23 = { class: "fbd-legend" };
const _hoisted_24 = { class: "fbd-card" };
const _hoisted_25 = { class: "fbd-card__head" };
const _hoisted_26 = { class: "fbd-badge fbd-badge--ap" };
const _hoisted_27 = { class: "fbd-legend" };
const _hoisted_28 = {
  class: "fbd-card fbd-matrix",
  "aria-label": "账龄段与往来类型矩阵"
};
const _hoisted_29 = { class: "fbd-card__head" };
const _hoisted_30 = { class: "fbd-badge fbd-badge--matrix" };
const _hoisted_31 = {
  class: "fbd-matrix__grid",
  role: "grid",
  "aria-label": "应收应付乘账龄段"
};
const _hoisted_32 = {
  class: "fbd-matrix__rowhead",
  role: "rowheader"
};
const _hoisted_33 = ["aria-label", "onClick"];
const _hoisted_34 = { class: "fbd-cell__cnt" };
const _hoisted_35 = { class: "fbd-cell__amt" };
const _hoisted_36 = { class: "fbd-cell__tip" };
const _hoisted_37 = { class: "fbd-matrix__foot" };
const _hoisted_38 = {
  class: "fbd-pair",
  "aria-label": "核销进度与开票结构"
};
const _hoisted_39 = { class: "fbd-card" };
const _hoisted_40 = { class: "fbd-card__head" };
const _hoisted_41 = { class: "fbd-badge" };
const _hoisted_42 = { class: "fbd-wo__head" };
const _hoisted_43 = { class: "fbd-wo__name" };
const _hoisted_44 = { class: "fbd-wo__amt" };
const _hoisted_45 = { class: "fbd-wo__rates" };
const _hoisted_46 = { class: "fbd-wo__segs" };
const _hoisted_47 = ["onClick"];
const _hoisted_48 = { class: "fbd-card" };
const _hoisted_49 = { class: "fbd-card__head" };
const _hoisted_50 = { class: "fbd-badge" };
const _hoisted_51 = { class: "fbd-inv" };
const _hoisted_52 = { class: "fbd-inv__name" };
const _hoisted_53 = { class: "fbd-stack" };
const _hoisted_54 = ["disabled", "onClick"];
const _hoisted_55 = { class: "fbd-inv__amt" };
const _hoisted_56 = { class: "fbd-donut" };
const _hoisted_57 = { class: "fbd-donut__center" };
const _hoisted_58 = { class: "fbd-legend" };
const _hoisted_59 = { class: "fbd-foot" };
const _hoisted_60 = {
  class: "fbd-card fbd-stmt",
  "aria-label": "对账状态与差异清单"
};
const _hoisted_61 = { class: "fbd-card__head" };
const _hoisted_62 = { class: "fbd-badge" };
const _hoisted_63 = { class: "fbd-stmtcards" };
const _hoisted_64 = ["onClick"];
const _hoisted_65 = { class: "fbd-stmtcard__label" };
const _hoisted_66 = { class: "fbd-stmtcard__cnt" };
const _hoisted_67 = { class: "fbd-stmtcard__amt" };
const _hoisted_68 = {
  key: 0,
  class: "fbd-stmtcard__miss"
};
const _hoisted_69 = ["onClick"];
const _hoisted_70 = {
  key: 1,
  class: "fbd-muted"
};
const _hoisted_71 = { class: "fbd-pager" };
const _hoisted_72 = { class: "fbd-modal" };
const _hoisted_73 = { class: "fbd-modal__hint" };
const _hoisted_74 = ["onClick"];
const _hoisted_75 = {
  key: 0,
  class: "fbd-modal__empty"
};
const _hoisted_76 = { class: "fbd-modal__sub" };
const _hoisted_77 = { class: "fbd-modal" };
const _hoisted_78 = { class: "fbd-modal__hint" };
const _hoisted_79 = { class: "fbd-modal" };
const _hoisted_80 = { class: "fbd-modal__hint" };

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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
  aging: '/api/lc/data-service/finance_board_aging',
  bills: '/api/lc/data-service/finance_board_bills',
  writeoff: '/api/lc/data-service/finance_board_writeoff',
  writeoffRows: '/api/lc/data-service/finance_board_writeoff_rows',
  invoice: '/api/lc/data-service/finance_board_invoice',
  invoices: '/api/lc/data-service/finance_board_invoices',
  statement: '/api/lc/data-service/finance_board_statement',
  statements: '/api/lc/data-service/finance_board_statements'
};

const SEGS = [
  { key: 'due', label: '未到期' },
  { key: 'd1_30', label: '1-30天' },
  { key: 'd31_60', label: '31-60天' },
  { key: 'd61_90', label: '61-90天' },
  { key: 'd91_180', label: '91-180天' },
  { key: 'd180', label: '180天以上' }
];
const TYPES = [
  { key: '应收', label: '应收', tone: 'ar' },
  { key: '应付', label: '应付', tone: 'ap' }
];
const SEG_COLORS = ['#2E9E5B', '#D98A1F', '#E08A3C', '#C24B4B', '#A93F3F', '#7A2E2E'];
const INVOICE_STATUS_DEFS = [
  { label: '已开票', tone: 'ok', color: '#2E9E5B' },
  { label: '待开票', tone: 'warn', color: '#D98A1F' },
  { label: '已红冲', tone: 'bad', color: '#C24B4B' }
];
const WO_STATUS_DEFS = [
  { key: 'pending', label: '待核销', tone: 'warn', cnt: 'pending_cnt', amount: 'pending_amount' },
  { key: 'done', label: '已核销', tone: 'ok', cnt: 'done_cnt', amount: 'done_amount' },
  { key: 'void', label: '已作废', tone: 'off', cnt: 'void_cnt', amount: 'void_amount' }
];

const loading = ref(false);
const error = ref('');
const scope = ref('all');
const aging = ref([]);
const bills = ref([]);
const writeoff = ref([]);
const writeoffRows = ref([]);
const invoice = ref([]);
const invoices = ref([]);
const statementSummary = ref([]);
const statements = ref([]);
const statementFilter = ref('');
const statementPage = ref(1);

const billOpen = ref(false);
const billDrillType = ref('应收');
const billDrillSeg = ref('due');
const writeoffOpen = ref(false);
const writeoffSide = ref('receipt');
const writeoffStatus = ref('pending');
const invoiceOpen = ref(false);
const invoiceType = ref('销项');
const invoiceStatusFocus = ref('');

const arEl = ref(null);
const apEl = ref(null);
const invEl = ref(null);
let arChart = null;
let apChart = null;
let invChart = null;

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
const money = (v) => '¥' + num(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const shortMoney = (v) => {
  const n = num(v);
  if (Math.abs(n) >= 10000) return '¥' + (n / 10000).toFixed(1) + '万'
  return '¥' + n.toFixed(0)
};
const pct = (a, b) => (b ? (a / b) * 100 : 0);

const segs = computed(() => {
  const labels = new Map(SEGS.map((s) => [s.key, s.label]));
  const seen = new Set(aging.value.map((r) => r.seg_key));
  return SEGS.filter((s) => seen.size === 0 || seen.has(s.key) || s.key === 'due').map((s) => ({ ...s, label: labels.get(s.key) || s.label }))
});
const types = computed(() => TYPES);
const scopeLabel = computed(() => (scope.value === 'overdue' ? '仅逾期' : '全部单据'));
const asOf = computed(() => aging.value[0]?.as_of || writeoff.value[0]?.data_as_of || '未取到');

const agingRow = (type, seg) => aging.value.find((r) => r.bill_type === type && r.seg_key === seg) || {};
const cellOf = (type, seg) => {
  const r = agingRow(type, seg);
  return {
    cnt: scope.value === 'overdue' ? num(r.overdue_cnt) : num(r.bill_cnt),
    amount: scope.value === 'overdue' ? num(r.overdue_amount) : num(r.bill_amount)
  }
};
const totalsOf = (type) => {
  let cnt = 0;
  let amount = 0;
  let overdueCnt = 0;
  let overdueAmount = 0;
  for (const s of SEGS) {
    const r = agingRow(type, s.key);
    cnt += num(r.bill_cnt);
    amount += num(r.bill_amount);
    overdueCnt += num(r.overdue_cnt);
    overdueAmount += num(r.overdue_amount);
  }
  return { cnt, amount, overdueCnt, overdueAmount }
};
const arAll = computed(() => totalsOf('应收'));
const apAll = computed(() => totalsOf('应付'));
const arScope = computed(() =>
  scope.value === 'overdue'
    ? { cnt: arAll.value.overdueCnt, amount: arAll.value.overdueAmount }
    : { cnt: arAll.value.cnt, amount: arAll.value.amount }
);
const apScope = computed(() =>
  scope.value === 'overdue'
    ? { cnt: apAll.value.overdueCnt, amount: apAll.value.overdueAmount }
    : { cnt: apAll.value.cnt, amount: apAll.value.amount }
);
const matrixCount = computed(() => {
  let n = 0;
  for (const t of TYPES) for (const s of SEGS) n += cellOf(t.key, s.key).cnt;
  return n
});
const matrixAmount = computed(() => {
  let n = 0;
  for (const t of TYPES) for (const s of SEGS) n += cellOf(t.key, s.key).amount;
  return n
});

const kpiCards = computed(() => {
  const ar = arAll.value;
  const ap = apAll.value;
  return [
    {
      key: 'ar',
      label: '应收总额',
      tone: 'ar',
      badge: '全量',
      value: money(ar.amount),
      sub: `${ar.cnt} 单 · 逾期 ${ar.overdueCnt} 单`
    },
    {
      key: 'ap',
      label: '应付总额',
      tone: 'ap',
      badge: '全量',
      value: money(ap.amount),
      sub: `${ap.cnt} 单 · 逾期 ${ap.overdueCnt} 单`
    },
    {
      key: 'ar-overdue',
      label: '逾期应收',
      tone: 'risk',
      badge: '风险',
      value: money(ar.overdueAmount),
      sub: `占应收 ${pct(ar.overdueAmount, ar.amount).toFixed(1)}% · ${ar.overdueCnt} 单`
    },
    {
      key: 'ap-overdue',
      label: '逾期应付',
      tone: 'warn',
      badge: '关注',
      value: money(ap.overdueAmount),
      sub: `占应付 ${pct(ap.overdueAmount, ap.amount).toFixed(1)}% · ${ap.overdueCnt} 单`
    }
  ]
});

const woRate = (row, effective) => {
  const total = num(row.bill_cnt);
  const done = num(row.done_cnt);
  const denom = effective ? total - num(row.void_cnt) : total;
  return denom > 0 ? Number(((done / denom) * 100).toFixed(1)) : 0
};
const woSegments = (row) =>
  WO_STATUS_DEFS.map((d) => ({
    key: d.key,
    label: d.label,
    tone: d.tone,
    cnt: num(row[d.cnt]),
    amount: num(row[d.amount])
  }));
const writeoffTotal = computed(() => ({
  cnt: writeoff.value.reduce((n, r) => n + num(r.bill_cnt), 0),
  amount: writeoff.value.reduce((n, r) => n + num(r.total_amount), 0)
}));

const invoiceTypeStats = computed(() =>
  ['销项', '进项'].map((type) => {
    const rows = invoice.value.filter((r) => r.invoice_type === type);
    const statuses = INVOICE_STATUS_DEFS.map((s) => {
      const hit = rows.find((r) => r.invoice_status === s.label) || {};
      return { label: s.label, tone: s.tone, color: s.color, cnt: num(hit.bill_cnt), amount: num(hit.total_amount) }
    });
    return {
      type,
      cnt: rows.reduce((n, r) => n + num(r.bill_cnt), 0),
      amount: rows.reduce((n, r) => n + num(r.total_amount), 0),
      statuses
    }
  })
);
const invoiceTotal = computed(() => ({
  cnt: invoiceTypeStats.value.reduce((n, t) => n + t.cnt, 0),
  amount: invoiceTypeStats.value.reduce((n, t) => n + t.amount, 0)
}));
const invoiceStatusDefs = INVOICE_STATUS_DEFS;

const statementRows = computed(() => {
  const rows = statements.value.slice();
  rows.sort((a, b) => {
    const p = String(b.period_name || '').localeCompare(String(a.period_name || ''), 'zh-Hans-CN');
    if (p !== 0) return p
    return String(a.statement_no || '').localeCompare(String(b.statement_no || ''), 'zh-Hans-CN')
  });
  return statementFilter.value ? rows.filter((r) => r.state_status === statementFilter.value) : rows
});
const statementPageRows = computed(() => statementRows.value.slice((statementPage.value - 1) * 10, statementPage.value * 10));
const statementTotal = computed(() => ({
  cnt: statementSummary.value.reduce((n, r) => n + num(r.bill_cnt), 0),
  amount: statementSummary.value.reduce((n, r) => n + num(r.total_amount), 0)
}));
const statementCards = computed(() => {
  const tones = { 待确认: 'warn', 已确认: 'ok', 有差异: 'bad' };
  return statementSummary.value.map((r) => ({
    label: r.state_status,
    tone: tones[r.state_status] || 'off',
    cnt: num(r.bill_cnt),
    amount: num(r.total_amount),
    missing: num(r.missing_cnt)
  }))
});
const toggleStatementFilter = (label) => {
  statementFilter.value = statementFilter.value === label ? '' : label;
  statementPage.value = 1;
};
const onStatementPage = (p) => {
  statementPage.value = p;
};
const statementRowClass = ({ row }) => (row.state_status === '有差异' ? 'is-jump' : '');
const stmtTag = (s) => ({ 待确认: 'warning', 已确认: 'success', 有差异: 'danger' }[s] || 'info');
const woTag = (s) => ({ 待核销: 'warning', 已核销: 'success', 已作废: 'info' }[s] || 'info');
const invTag = (s) => ({ 待开票: 'warning', 已开票: 'success', 已红冲: 'danger' }[s] || 'info');

const billRows = computed(() => {
  const rows = bills.value.filter(
    (r) =>
      r.bill_type === billDrillType.value &&
      r.seg_key === billDrillSeg.value &&
      (scope.value !== 'overdue' || num(r.overdue_days) > 0)
  );
  return rows.slice().sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)))
});
const sameTypeRows = computed(() => {
  const rows = bills.value.filter(
    (r) => r.bill_type === billDrillType.value && (scope.value !== 'overdue' || num(r.overdue_days) > 0)
  );
  return rows.slice().sort((a, b) => String(a.due_date).localeCompare(String(b.due_date)))
});
const billAmount = computed(() => billRows.value.reduce((n, r) => n + num(r.bill_amount), 0));
const billTitle = computed(() => {
  const seg = SEGS.find((s) => s.key === billDrillSeg.value);
  return `${billDrillType.value} · ${seg ? seg.label : '账龄'} · 账龄段单据`
});
const billRowClass = ({ row }) => (row.seg_key === billDrillSeg.value ? 'is-focus' : '');

const writeoffDrillRows = computed(() =>
  writeoffRows.value.filter((r) => {
    if (r.side_key !== writeoffSide.value) return false
    const def = WO_STATUS_DEFS.find((d) => d.key === writeoffStatus.value);
    return !def || r.writeoff_status === def.label
  })
);
const writeoffDrillAmount = computed(() => writeoffDrillRows.value.reduce((n, r) => n + num(r.amount), 0));
const writeoffSideLabel = computed(() => (writeoffSide.value === 'receipt' ? '收款核销' : '付款核销'));
const writeoffStatusLabel = computed(() => WO_STATUS_DEFS.find((d) => d.key === writeoffStatus.value)?.label || '全部状态');
const writeoffTitle = computed(() => `${writeoffSideLabel.value} · ${writeoffStatusLabel.value}`);

const invoiceDrillRows = computed(() => {
  const rows = invoices.value.filter((r) => r.invoice_type === invoiceType.value);
  return rows.slice().sort((a, b) => {
    const sa = INVOICE_STATUS_DEFS.findIndex((s) => s.label === a.invoice_status);
    const sb = INVOICE_STATUS_DEFS.findIndex((s) => s.label === b.invoice_status);
    if (sa !== sb) return sa - sb
    return num(b.invoice_amount) - num(a.invoice_amount)
  })
});
const invoiceDrillAmount = computed(() => invoiceDrillRows.value.reduce((n, r) => n + num(r.invoice_amount), 0));
const invoiceTitle = computed(() => `${invoiceType.value}发票清单`);
const invoiceRowClass = ({ row }) => (invoiceStatusFocus.value && row.invoice_status === invoiceStatusFocus.value ? 'is-focus' : '');

const openBills = (type, seg) => {
  billDrillType.value = type;
  billDrillSeg.value = seg;
  billOpen.value = true;
};
const openWriteoff = (side, status) => {
  writeoffSide.value = side;
  writeoffStatus.value = status;
  writeoffOpen.value = true;
};
const openInvoices = (type, status) => {
  invoiceType.value = type;
  invoiceStatusFocus.value = status || '';
  invoiceOpen.value = true;
};

const currentRouter = () => {
  const inst = getCurrentInstance();
  return inst && inst.proxy ? inst.proxy.$router : null
};
const goPage = (path, query) => {
  const router = currentRouter();
  if (router && typeof router.push === 'function') {
    router.push({ path, query });
    return
  }
  const qs = new URLSearchParams(query || {}).toString();
  window.location.assign(path + (qs ? '?' + qs : ''));
};
const goWriteoff = (row) => {
  goPage('/dynamic/lc_receipt_writeoff_jxc/writeoff-drag', {
    billNo: row.bill_no || '',
    billType: row.bill_type || ''
  });
};
const goKhdz = (row) => {
  goPage('/dynamic/lc_statement_jxc/kh-dz', { statementNo: row.statement_no || '' });
};
const onStatementRow = (row) => {
  if (row.state_status === '有差异') goKhdz(row);
};

const chartText = { color: '#5B6B82', fontSize: 11 };
const renderAging = (el, chart, type) => {
  if (!el) return null
  const inst = chart || echarts.init(el);
  const rows = SEGS.map((s) => ({ ...cellOf(type, s.key), label: s.label }));
  inst.setOption(
    {
      animationDuration: 180,
      grid: { left: 68, right: 118, top: 10, bottom: 10 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (ps) => {
          const p = ps[0];
          return `${p.name}<br/>单量 ${p.data.cnt} 单<br/>金额 ${money(p.value)}`
        }
      },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: chartText
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: rows.map((r) => r.label),
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { color: '#0B2A52', fontSize: 12 }
      },
      series: [
        {
          type: 'bar',
          barWidth: 14,
          data: rows.map((r, i) => ({
            value: r.amount,
            cnt: r.cnt,
            itemStyle: { color: SEG_COLORS[i], borderRadius: [0, 4, 4, 0] }
          })),
          label: {
            show: true,
            position: 'right',
            color: '#5B6B82',
            fontSize: 11,
            formatter: (p) => `${p.data.cnt}单 ${shortMoney(p.value)}`
          }
        }
      ]
    },
    true
  );
  inst.off('click');
  inst.on('click', (p) => {
    const seg = SEGS[p.dataIndex];
    if (seg) openBills(type, seg.key);
  });
  return inst
};
const renderCharts = () => {
  if (arEl.value) arChart = renderAging(arEl.value, arChart, '应收');
  if (apEl.value) apChart = renderAging(apEl.value, apChart, '应付');
  if (invEl.value) {
    invChart = invChart || echarts.init(invEl.value);
    invChart.setOption(
      {
        animationDuration: 180,
        tooltip: {
          trigger: 'item',
          formatter: (p) => `${p.name}<br/>${p.data.cnt} 单<br/>${money(p.value)}`
        },
        series: [
          {
            type: 'pie',
            radius: ['54%', '78%'],
            center: ['50%', '50%'],
            avoidLabelOverlap: true,
            itemStyle: { borderColor: '#FFFFFF', borderWidth: 2 },
            label: { color: '#0B2A52', fontSize: 11, formatter: '{b} {d}%' },
            labelLine: { length: 8, length2: 8 },
            data: invoiceTypeStats.value.map((t, i) => ({
              name: t.type,
              value: t.amount,
              cnt: t.cnt,
              itemStyle: { color: i === 0 ? '#1B5FA8' : '#7FB6E8' }
            }))
          }
        ]
      },
      true
    );
    invChart.off('click');
    invChart.on('click', (p) => openInvoices(p.name, ''));
  }
};

const loadAll = async () => {
  loading.value = true;
  error.value = '';
  try {
    const [a, b, w, wr, inv, invs, st, sts] = await Promise.all([
      requestRaw('post', SVC.aging, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.bills, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.writeoff, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.writeoffRows, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.invoice, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.invoices, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.statement, { page: 1, perPage: 500 }),
      requestRaw('post', SVC.statements, { page: 1, perPage: 500 })
    ]);
    aging.value = pickRows(a);
    bills.value = pickRows(b);
    writeoff.value = pickRows(w);
    writeoffRows.value = pickRows(wr);
    invoice.value = pickRows(inv);
    invoices.value = pickRows(invs);
    statementSummary.value = pickRows(st);
    statements.value = pickRows(sts);
    statementPage.value = 1;
    if (!aging.value.length) throw new Error('账龄服务没有返回数据')
  } catch (e) {
    error.value = (e && e.message) || '数据读取失败';
  } finally {
    loading.value = false;
  }
  await nextTick();
  if (!error.value) renderCharts();
};

const onResize = () => {
  if (arChart) arChart.resize();
  if (apChart) apChart.resize();
  if (invChart) invChart.resize();
};

watch(scope, () => {
  nextTick(renderCharts);
});
watch(statementFilter, () => {
  statementPage.value = 1;
});

onMounted(() => {
  window.addEventListener('resize', onResize);
  loadAll();
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (arChart) arChart.dispose();
  if (apChart) apChart.dispose();
  if (invChart) invChart.dispose();
  arChart = null;
  apChart = null;
  invChart = null;
});

return (_ctx, _cache) => {
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "fbd-bar__label" }, "账龄口径", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["fbd-seg__btn", { 'is-on': scope.value === 'all' }]),
            disabled: loading.value,
            onClick: _cache[0] || (_cache[0] = $event => (scope.value = 'all'))
          }, "全部单据", 10, _hoisted_5),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["fbd-seg__btn", { 'is-on': scope.value === 'overdue' }]),
            disabled: loading.value,
            onClick: _cache[1] || (_cache[1] = $event => (scope.value = 'overdue'))
          }, "仅逾期", 10, _hoisted_6)
        ]),
        createElementVNode("span", _hoisted_7, "基准日 " + toDisplayString(asOf.value) + " · 逾期=到期日早于基准日 · 当前口径 " + toDisplayString(scopeLabel.value), 1)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "应收 " + toDisplayString(arAll.value.cnt) + " 单 / 应付 " + toDisplayString(apAll.value.cnt) + " 单", 1),
        _cache[10] || (_cache[10] = createElementVNode("span", {
          class: "fbd-bar__dot",
          "aria-hidden": "true"
        }, null, -1)),
        createElementVNode("button", {
          type: "button",
          class: "fbd-btn",
          disabled: loading.value,
          onClick: loadAll
        }, toDisplayString(loading.value ? '刷新中' : '刷新'), 9, _hoisted_10)
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      (loading.value)
        ? (openBlock(), createElementBlock("p", _hoisted_12, [...(_cache[11] || (_cache[11] = [
            createElementVNode("span", {
              class: "fbd-state__dot",
              "aria-hidden": "true"
            }, null, -1),
            createTextVNode(" 正在读取账龄、核销、开票与对账数据 ", -1)
          ]))]))
        : (error.value)
          ? (openBlock(), createElementBlock("p", _hoisted_13, [
              createElementVNode("span", null, toDisplayString(error.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "fbd-btn fbd-btn--ghost",
                onClick: loadAll
              }, "重试")
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createElementVNode("section", _hoisted_14, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
                  return (openBlock(), createElementBlock("div", {
                    key: card.key,
                    class: normalizeClass(["fbd-kpi__card", 'is-' + card.tone])
                  }, [
                    createElementVNode("span", _hoisted_15, toDisplayString(card.label), 1),
                    createElementVNode("strong", _hoisted_16, toDisplayString(card.value), 1),
                    createElementVNode("span", _hoisted_17, toDisplayString(card.sub), 1),
                    createElementVNode("i", _hoisted_18, toDisplayString(card.badge), 1)
                  ], 2))
                }), 128))
              ]),
              createElementVNode("section", _hoisted_19, [
                createElementVNode("div", _hoisted_20, [
                  createElementVNode("div", _hoisted_21, [
                    _cache[12] || (_cache[12] = createElementVNode("span", { class: "fbd-card__title" }, "应收账龄 · 6 段", -1)),
                    createElementVNode("span", _hoisted_22, toDisplayString(arScope.value.cnt) + " 单 / " + toDisplayString(money(arScope.value.amount)), 1),
                    _cache[13] || (_cache[13] = createElementVNode("span", { class: "fbd-card__hint" }, "点条下钻该段单据", -1))
                  ]),
                  createElementVNode("div", {
                    ref_key: "arEl",
                    ref: arEl,
                    class: "fbd-chart"
                  }, null, 512),
                  createElementVNode("div", _hoisted_23, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(segs.value, (s, i) => {
                      return (openBlock(), createElementBlock("span", {
                        key: s.key,
                        class: "fbd-legend__item"
                      }, [
                        createElementVNode("i", {
                          style: normalizeStyle({ background: SEG_COLORS[i] }),
                          "aria-hidden": "true"
                        }, null, 4),
                        createTextVNode(toDisplayString(s.label), 1)
                      ]))
                    }), 128))
                  ])
                ]),
                createElementVNode("div", _hoisted_24, [
                  createElementVNode("div", _hoisted_25, [
                    _cache[14] || (_cache[14] = createElementVNode("span", { class: "fbd-card__title" }, "应付账龄 · 6 段", -1)),
                    createElementVNode("span", _hoisted_26, toDisplayString(apScope.value.cnt) + " 单 / " + toDisplayString(money(apScope.value.amount)), 1),
                    _cache[15] || (_cache[15] = createElementVNode("span", { class: "fbd-card__hint" }, "与应收同段横向比较", -1))
                  ]),
                  createElementVNode("div", {
                    ref_key: "apEl",
                    ref: apEl,
                    class: "fbd-chart"
                  }, null, 512),
                  createElementVNode("div", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(segs.value, (s, i) => {
                      return (openBlock(), createElementBlock("span", {
                        key: s.key,
                        class: "fbd-legend__item"
                      }, [
                        createElementVNode("i", {
                          style: normalizeStyle({ background: SEG_COLORS[i] }),
                          "aria-hidden": "true"
                        }, null, 4),
                        createTextVNode(toDisplayString(s.label), 1)
                      ]))
                    }), 128))
                  ])
                ])
              ]),
              createElementVNode("section", _hoisted_28, [
                createElementVNode("div", _hoisted_29, [
                  _cache[16] || (_cache[16] = createElementVNode("span", { class: "fbd-card__title" }, "账龄段 × 往来类型矩阵", -1)),
                  createElementVNode("span", _hoisted_30, toDisplayString(matrixCount.value) + " 单 / " + toDisplayString(money(matrixAmount.value)), 1),
                  _cache[17] || (_cache[17] = createElementVNode("span", { class: "fbd-card__hint" }, "12 格合计等于双栏 6 段合计；点格列该段单据", -1))
                ]),
                createElementVNode("div", _hoisted_31, [
                  _cache[18] || (_cache[18] = createElementVNode("div", {
                    class: "fbd-matrix__corner",
                    role: "columnheader"
                  }, "段 / 类型", -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(segs.value, (s) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'h-' + s.key,
                      class: "fbd-matrix__head",
                      role: "columnheader"
                    }, toDisplayString(s.label), 1))
                  }), 128)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(types.value, (t) => {
                    return (openBlock(), createElementBlock(Fragment, {
                      key: 'r-' + t.key
                    }, [
                      createElementVNode("div", _hoisted_32, toDisplayString(t.label), 1),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(segs.value, (s) => {
                        return (openBlock(), createElementBlock("button", {
                          key: t.key + '-' + s.key,
                          type: "button",
                          class: normalizeClass(["fbd-cell", ['is-' + t.tone, { 'is-zero': cellOf(t.key, s.key).cnt === 0, 'is-overdue': s.key !== 'due' }]]),
                          role: "gridcell",
                          "aria-label": t.label + s.label + ' ' + cellOf(t.key, s.key).cnt + ' 单',
                          onClick: $event => (openBills(t.key, s.key))
                        }, [
                          createElementVNode("b", _hoisted_34, toDisplayString(cellOf(t.key, s.key).cnt), 1),
                          createElementVNode("span", _hoisted_35, toDisplayString(shortMoney(cellOf(t.key, s.key).amount)), 1),
                          createElementVNode("span", _hoisted_36, toDisplayString(t.label) + " · " + toDisplayString(s.label), 1)
                        ], 10, _hoisted_33))
                      }), 128))
                    ], 64))
                  }), 128))
                ]),
                createElementVNode("p", _hoisted_37, " 当前口径 " + toDisplayString(scopeLabel.value) + "：应收 " + toDisplayString(arScope.value.cnt) + " 单、应付 " + toDisplayString(apScope.value.cnt) + " 单，共 " + toDisplayString(matrixCount.value) + " 单； 金额 " + toDisplayString(money(matrixAmount.value)) + "；格内上方为单量、下方为金额，0 单格保留不隐藏。 ", 1)
              ]),
              createElementVNode("section", _hoisted_38, [
                createElementVNode("div", _hoisted_39, [
                  createElementVNode("div", _hoisted_40, [
                    _cache[19] || (_cache[19] = createElementVNode("span", { class: "fbd-card__title" }, "核销进度 · 收款与付款", -1)),
                    createElementVNode("span", _hoisted_41, toDisplayString(writeoffTotal.value.cnt) + " 单 / " + toDisplayString(money(writeoffTotal.value.amount)), 1),
                    _cache[20] || (_cache[20] = createElementVNode("span", { class: "fbd-card__hint" }, "点状态胶囊列单", -1))
                  ]),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(writeoff.value, (w) => {
                    return (openBlock(), createElementBlock("div", {
                      key: w.side_key,
                      class: "fbd-wo"
                    }, [
                      createElementVNode("div", _hoisted_42, [
                        createElementVNode("span", _hoisted_43, toDisplayString(w.side_name), 1),
                        createElementVNode("span", _hoisted_44, toDisplayString(w.bill_cnt) + " 单 / " + toDisplayString(money(w.total_amount)), 1)
                      ]),
                      createVNode(_component_el_progress, {
                        percentage: woRate(w, false),
                        "stroke-width": 10,
                        "show-text": false,
                        color: w.side_key === 'receipt' ? '#1B5FA8' : '#7FB6E8'
                      }, null, 8, ["percentage", "color"]),
                      createElementVNode("div", _hoisted_45, [
                        createElementVNode("span", null, [
                          _cache[21] || (_cache[21] = createTextVNode("全量核销率 ", -1)),
                          createElementVNode("b", null, toDisplayString(woRate(w, false).toFixed(1)) + "%", 1)
                        ]),
                        createElementVNode("span", null, [
                          _cache[22] || (_cache[22] = createTextVNode("有效口径 ", -1)),
                          createElementVNode("b", null, toDisplayString(woRate(w, true).toFixed(1)) + "%", 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_46, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(woSegments(w), (s) => {
                          return (openBlock(), createElementBlock("button", {
                            key: w.side_key + '-' + s.key,
                            type: "button",
                            class: normalizeClass(["fbd-segchip", 'is-' + s.tone]),
                            onClick: $event => (openWriteoff(w.side_key, s.key))
                          }, [
                            createElementVNode("span", null, toDisplayString(s.label), 1),
                            createElementVNode("b", null, toDisplayString(s.cnt) + " 单", 1),
                            createElementVNode("em", null, toDisplayString(money(s.amount)), 1)
                          ], 10, _hoisted_47))
                        }), 128))
                      ])
                    ]))
                  }), 128)),
                  _cache[23] || (_cache[23] = createElementVNode("p", { class: "fbd-foot" }, " 口径：全量核销率=已核销单量/全部单量；有效口径=已核销单量/(全部单量−已作废单量)。 已作废单不计入有效口径，但仍计入全量单量与金额。 ", -1))
                ]),
                createElementVNode("div", _hoisted_48, [
                  createElementVNode("div", _hoisted_49, [
                    _cache[24] || (_cache[24] = createElementVNode("span", { class: "fbd-card__title" }, "开票结构 · 销项与进项", -1)),
                    createElementVNode("span", _hoisted_50, toDisplayString(invoiceTotal.value.cnt) + " 单 / " + toDisplayString(money(invoiceTotal.value.amount)), 1),
                    _cache[25] || (_cache[25] = createElementVNode("span", { class: "fbd-card__hint" }, "点环扇区或堆叠段列单", -1))
                  ]),
                  createElementVNode("div", _hoisted_51, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(invoiceTypeStats.value, (t) => {
                      return (openBlock(), createElementBlock("div", {
                        key: t.type,
                        class: "fbd-inv__row"
                      }, [
                        createElementVNode("span", _hoisted_52, toDisplayString(t.type), 1),
                        createElementVNode("div", _hoisted_53, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(t.statuses, (s) => {
                            return (openBlock(), createElementBlock("button", {
                              key: t.type + '-' + s.label,
                              type: "button",
                              class: normalizeClass(["fbd-stack__seg", 'is-' + s.tone]),
                              style: normalizeStyle({ flexGrow: s.cnt }),
                              disabled: s.cnt === 0,
                              onClick: $event => (openInvoices(t.type, s.label))
                            }, toDisplayString(s.label) + " " + toDisplayString(s.cnt), 15, _hoisted_54))
                          }), 128))
                        ]),
                        createElementVNode("span", _hoisted_55, toDisplayString(t.cnt) + " 单 / " + toDisplayString(shortMoney(t.amount)), 1)
                      ]))
                    }), 128))
                  ]),
                  createElementVNode("div", _hoisted_56, [
                    createElementVNode("div", {
                      ref_key: "invEl",
                      ref: invEl,
                      class: "fbd-donut__chart"
                    }, null, 512),
                    createElementVNode("div", _hoisted_57, [
                      createElementVNode("b", null, toDisplayString(invoiceTotal.value.cnt), 1),
                      createElementVNode("span", null, "单 · " + toDisplayString(shortMoney(invoiceTotal.value.amount)), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_58, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(invoiceStatusDefs), (s) => {
                      return (openBlock(), createElementBlock("span", {
                        key: s.label,
                        class: "fbd-legend__item"
                      }, [
                        createElementVNode("i", {
                          style: normalizeStyle({ background: s.color }),
                          "aria-hidden": "true"
                        }, null, 4),
                        createTextVNode(toDisplayString(s.label), 1)
                      ]))
                    }), 128))
                  ]),
                  createElementVNode("p", _hoisted_59, " 销项 " + toDisplayString(invoiceTypeStats.value[0].cnt) + " 单、进项 " + toDisplayString(invoiceTypeStats.value[1].cnt) + " 单；状态合计 " + toDisplayString(invoiceTotal.value.cnt) + " 单 / " + toDisplayString(money(invoiceTotal.value.amount)) + "；已红冲不计入已开票。 ", 1)
                ])
              ]),
              createElementVNode("section", _hoisted_60, [
                createElementVNode("div", _hoisted_61, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "fbd-card__title" }, "对账状态与差异清单", -1)),
                  createElementVNode("span", _hoisted_62, toDisplayString(statementTotal.value.cnt) + " 单 / " + toDisplayString(money(statementTotal.value.amount)), 1),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "fbd-card__hint" }, "有差异行可进入 kh-dz 核对；明细缺失不补 0", -1)),
                  (statementFilter.value)
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "fbd-btn fbd-btn--ghost fbd-btn--small",
                        onClick: _cache[2] || (_cache[2] = $event => (statementFilter.value = ''))
                      }, "清除筛选"))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_63, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(statementCards.value, (c) => {
                    return (openBlock(), createElementBlock("button", {
                      key: c.label,
                      type: "button",
                      class: normalizeClass(["fbd-stmtcard", ['is-' + c.tone, { 'is-on': statementFilter.value === c.label }]]),
                      onClick: $event => (toggleStatementFilter(c.label))
                    }, [
                      createElementVNode("span", _hoisted_65, toDisplayString(c.label), 1),
                      createElementVNode("strong", _hoisted_66, toDisplayString(c.cnt) + " 单", 1),
                      createElementVNode("span", _hoisted_67, toDisplayString(money(c.amount)), 1),
                      (c.missing)
                        ? (openBlock(), createElementBlock("span", _hoisted_68, "明细缺失 " + toDisplayString(c.missing) + " 单", 1))
                        : createCommentVNode("", true)
                    ], 10, _hoisted_64))
                  }), 128))
                ]),
                createVNode(_component_el_table, {
                  data: statementPageRows.value,
                  size: "small",
                  class: "fbd-table",
                  "row-class-name": statementRowClass,
                  onRowClick: onStatementRow
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "period_name",
                      label: "对账期间",
                      width: "92"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "statement_no",
                      label: "对账单号",
                      "min-width": "168",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "customer_name",
                      label: "客户",
                      "min-width": "130",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "receivable",
                      label: "应收金额",
                      width: "132",
                      align: "right"
                    }, {
                      default: withCtx((s) => [
                        createTextVNode(toDisplayString(money(s.row.receivable)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "state_status",
                      label: "对账状态",
                      width: "102"
                    }, {
                      default: withCtx((s) => [
                        createVNode(_component_el_tag, {
                          type: stmtTag(s.row.state_status),
                          effect: "light",
                          size: "small"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(s.row.state_status), 1)
                          ]),
                          _: 2
                        }, 1032, ["type"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "关联明细",
                      width: "118"
                    }, {
                      default: withCtx((s) => [
                        createElementVNode("span", {
                          class: normalizeClass(s.row.detail_flag === '明细缺失' ? 'fbd-miss' : 'fbd-ok')
                        }, toDisplayString(s.row.detail_flag === '明细缺失' ? '明细缺失' : s.row.linked_cnt + ' 条'), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "88",
                      align: "center"
                    }, {
                      default: withCtx((s) => [
                        (s.row.state_status === '有差异')
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "fbd-link",
                              onClick: withModifiers($event => (goKhdz(s.row)), ["stop"])
                            }, "去核账", 8, _hoisted_69))
                          : (openBlock(), createElementBlock("span", _hoisted_70, "只读"))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]),
                createElementVNode("div", _hoisted_71, [
                  _cache[28] || (_cache[28] = createElementVNode("span", { class: "fbd-pager__hint" }, "按对账期间倒序；有差异行点击进入 kh-dz，其余行只读。", -1)),
                  createVNode(_component_el_pagination, {
                    "current-page": statementPage.value,
                    "page-size": 10,
                    total: statementRows.value.length,
                    layout: "total, prev, pager, next",
                    background: "",
                    small: "",
                    onCurrentChange: onStatementPage
                  }, null, 8, ["current-page", "total"])
                ])
              ])
            ], 64))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: billOpen.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((billOpen).value = $event)),
      title: billTitle.value,
      width: "960px",
      top: "5vh",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[3] || (_cache[3] = $event => (billOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_72, [
          createElementVNode("p", _hoisted_73, " 本格 " + toDisplayString(billRows.value.length) + " 单 / " + toDisplayString(money(billAmount.value)) + "；口径：" + toDisplayString(scopeLabel.value) + "。下方「同类全部单据」用于同类型对照，本格行高亮。 ", 1),
          createVNode(_component_el_table, {
            data: billRows.value,
            size: "small",
            "max-height": "260",
            class: "fbd-table"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "bill_no",
                label: "单据编号",
                "min-width": "170",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "bill_type",
                label: "类型",
                width: "70"
              }),
              createVNode(_component_el_table_column, {
                prop: "bill_amount",
                label: "金额",
                width: "124",
                align: "right"
              }, {
                default: withCtx((s) => [
                  createTextVNode(toDisplayString(money(s.row.bill_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "due_date",
                label: "到期日",
                width: "104"
              }),
              createVNode(_component_el_table_column, {
                prop: "overdue_days",
                label: "逾期天数",
                width: "90",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "settle_status",
                label: "结算状态",
                width: "92"
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "86",
                align: "center"
              }, {
                default: withCtx((s) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "fbd-link",
                    onClick: $event => (goWriteoff(s.row))
                  }, "去核销", 8, _hoisted_74)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (!billRows.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_75, "本格当前口径没有单据，下方列出该类型全部单据供对照。"))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_76, "同类全部单据（" + toDisplayString(sameTypeRows.value.length) + " 单，本格行高亮）", 1),
          createVNode(_component_el_table, {
            data: sameTypeRows.value,
            size: "small",
            "max-height": "240",
            class: "fbd-table",
            "row-class-name": billRowClass
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "bill_no",
                label: "单据编号",
                "min-width": "170",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "bill_amount",
                label: "金额",
                width: "124",
                align: "right"
              }, {
                default: withCtx((s) => [
                  createTextVNode(toDisplayString(money(s.row.bill_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "due_date",
                label: "到期日",
                width: "104"
              }),
              createVNode(_component_el_table_column, {
                prop: "seg_label",
                label: "账龄段",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "settle_status",
                label: "结算状态",
                width: "92"
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "130",
                "show-overflow-tooltip": ""
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: writeoffOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((writeoffOpen).value = $event)),
      title: writeoffTitle.value,
      width: "920px",
      top: "6vh",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[5] || (_cache[5] = $event => (writeoffOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("p", _hoisted_78, toDisplayString(writeoffSideLabel.value) + " · " + toDisplayString(writeoffStatusLabel.value) + "：" + toDisplayString(writeoffDrillRows.value.length) + " 单 / " + toDisplayString(money(writeoffDrillAmount.value)), 1),
          createVNode(_component_el_table, {
            data: writeoffDrillRows.value,
            size: "small",
            "max-height": "420",
            class: "fbd-table"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "doc_no",
                label: "核销单号",
                "min-width": "170",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "doc_date",
                label: "日期",
                width: "106"
              }),
              createVNode(_component_el_table_column, {
                prop: "pay_method",
                label: "方式",
                width: "100"
              }),
              createVNode(_component_el_table_column, {
                prop: "amount",
                label: "金额",
                width: "126",
                align: "right"
              }, {
                default: withCtx((s) => [
                  createTextVNode(toDisplayString(money(s.row.amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "writeoff_status",
                label: "核销状态",
                width: "100"
              }, {
                default: withCtx((s) => [
                  createVNode(_component_el_tag, {
                    type: woTag(s.row.writeoff_status),
                    effect: "light",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(s.row.writeoff_status), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "party_name",
                label: "客户/供应商",
                "min-width": "150",
                "show-overflow-tooltip": ""
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: invoiceOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((invoiceOpen).value = $event)),
      title: invoiceTitle.value,
      width: "920px",
      top: "6vh",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[7] || (_cache[7] = $event => (invoiceOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_79, [
          createElementVNode("p", _hoisted_80, toDisplayString(invoiceType.value) + "：" + toDisplayString(invoiceDrillRows.value.length) + " 单 / " + toDisplayString(money(invoiceDrillAmount.value)) + "；状态高亮：" + toDisplayString(invoiceStatusFocus.value || '全部状态'), 1),
          createVNode(_component_el_table, {
            data: invoiceDrillRows.value,
            size: "small",
            "max-height": "420",
            class: "fbd-table",
            "row-class-name": invoiceRowClass
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "invoice_no",
                label: "发票号码",
                "min-width": "170",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "invoice_type",
                label: "类型",
                width: "70"
              }),
              createVNode(_component_el_table_column, {
                prop: "invoice_amount",
                label: "开票金额",
                width: "126",
                align: "right"
              }, {
                default: withCtx((s) => [
                  createTextVNode(toDisplayString(money(s.row.invoice_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "invoice_status",
                label: "开票状态",
                width: "100"
              }, {
                default: withCtx((s) => [
                  createVNode(_component_el_tag, {
                    type: invTag(s.row.invoice_status),
                    effect: "light",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(s.row.invoice_status), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "130",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "supplier_name",
                label: "供应商",
                "min-width": "130",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "create_date",
                label: "登记日期",
                width: "104"
              })
            ]),
            _: 1
          }, 8, ["data"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9aef4dac"]]);

export { Page, Page as default };
