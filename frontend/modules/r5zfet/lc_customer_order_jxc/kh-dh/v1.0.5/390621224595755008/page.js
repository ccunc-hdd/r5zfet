const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createVNode, withCtx, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "khd",
  "data-page-archetype": "A11"
};
const _hoisted_2 = {
  class: "khd-top",
  "aria-label": "订货步骤导航"
};
const _hoisted_3 = { class: "khd-top__steps" };
const _hoisted_4 = ["disabled", "title", "onClick"];
const _hoisted_5 = { class: "khd-node__no" };
const _hoisted_6 = { class: "khd-node__label" };
const _hoisted_7 = { class: "khd-top__mid" };
const _hoisted_8 = { class: "khd-stamp" };
const _hoisted_9 = { class: "khd-hint" };
const _hoisted_10 = { class: "khd-top__right" };
const _hoisted_11 = {
  key: 0,
  class: "khd-draft",
  title: '有草稿即续填'
};
const _hoisted_12 = { class: "khd-asof" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "khd-body" };
const _hoisted_15 = {
  class: "khd-kpi",
  "aria-label": "订货指标"
};
const _hoisted_16 = { class: "khd-kpi__label" };
const _hoisted_17 = { class: "khd-kpi__value" };
const _hoisted_18 = { class: "khd-kpi__sub" };
const _hoisted_19 = { class: "khd-kpi__side" };
const _hoisted_20 = { class: "khd-chip" };
const _hoisted_21 = { class: "khd-chip" };
const _hoisted_22 = { class: "khd-chip" };
const _hoisted_23 = {
  class: "khd-step",
  "aria-label": "订货步骤内容"
};
const _hoisted_24 = {
  key: 0,
  class: "khd-panel"
};
const _hoisted_25 = { class: "khd-panel__head" };
const _hoisted_26 = { class: "khd-field" };
const _hoisted_27 = ["value"];
const _hoisted_28 = ["value"];
const _hoisted_29 = {
  key: 0,
  class: "khd-chip"
};
const _hoisted_30 = ["disabled"];
const _hoisted_31 = {
  key: 0,
  class: "khd-state khd-state--error"
};
const _hoisted_32 = {
  key: 1,
  class: "khd-skel"
};
const _hoisted_33 = {
  key: 2,
  class: "khd-state"
};
const _hoisted_34 = {
  key: 3,
  class: "khd-tablewrap"
};
const _hoisted_35 = { class: "khd-num is-ok" };
const _hoisted_36 = { class: "khd-num" };
const _hoisted_37 = {
  key: 0,
  class: "khd-base",
  title: "该商品无本等级专属价，按等级基准价"
};
const _hoisted_38 = ["max", "value", "disabled", "onChange", "onBlur"];
const _hoisted_39 = { class: "khd-num" };
const _hoisted_40 = { class: "khd-foot" };
const _hoisted_41 = { class: "khd-sum" };
const _hoisted_42 = { class: "is-draft" };
const _hoisted_43 = ["disabled"];
const _hoisted_44 = {
  key: 1,
  class: "khd-panel"
};
const _hoisted_45 = { class: "khd-panel__head" };
const _hoisted_46 = { class: "khd-chip" };
const _hoisted_47 = ["disabled"];
const _hoisted_48 = {
  key: 0,
  class: "khd-state khd-state--error"
};
const _hoisted_49 = {
  key: 1,
  class: "khd-skel"
};
const _hoisted_50 = {
  key: 2,
  class: "khd-state khd-state--block"
};
const _hoisted_51 = {
  key: 3,
  class: "khd-addr"
};
const _hoisted_52 = ["onClick"];
const _hoisted_53 = { class: "khd-addr__head" };
const _hoisted_54 = {
  key: 0,
  class: "khd-tag is-draft"
};
const _hoisted_55 = { class: "khd-addr__text" };
const _hoisted_56 = { class: "khd-addr__sub" };
const _hoisted_57 = { class: "khd-foot" };
const _hoisted_58 = { class: "khd-sum" };
const _hoisted_59 = { class: "khd-muted" };
const _hoisted_60 = { class: "khd-foot__btns" };
const _hoisted_61 = ["disabled"];
const _hoisted_62 = {
  key: 2,
  class: "khd-panel"
};
const _hoisted_63 = { class: "khd-panel__head" };
const _hoisted_64 = { class: "khd-chip" };
const _hoisted_65 = {
  key: 0,
  class: "khd-tag is-bad"
};
const _hoisted_66 = {
  key: 1,
  class: "khd-tag is-ok"
};
const _hoisted_67 = { class: "khd-check" };
const _hoisted_68 = { class: "khd-check__label" };
const _hoisted_69 = { class: "khd-check__value" };
const _hoisted_70 = { class: "khd-check__state" };
const _hoisted_71 = { class: "khd-tablewrap khd-tablewrap--lines" };
const _hoisted_72 = { class: "khd-num" };
const _hoisted_73 = { class: "khd-num" };
const _hoisted_74 = {
  key: 0,
  class: "khd-state"
};
const _hoisted_75 = { class: "khd-foot" };
const _hoisted_76 = { class: "khd-sum" };
const _hoisted_77 = { class: "khd-foot__btns" };
const _hoisted_78 = ["disabled"];
const _hoisted_79 = {
  class: "khd-orders",
  "aria-label": "我的订货单"
};
const _hoisted_80 = { class: "khd-tablewrap" };
const _hoisted_81 = { class: "khd-num" };
const _hoisted_82 = { class: "khd-muted" };
const _hoisted_83 = { class: "khd-num" };
const _hoisted_84 = ["onClick"];
const _hoisted_85 = ["disabled", "onClick"];
const _hoisted_86 = ["disabled", "onClick"];
const _hoisted_87 = { class: "khd-pager" };
const _hoisted_88 = { class: "khd-muted" };
const _hoisted_89 = { class: "khd-tag is-draft" };
const _hoisted_90 = ["onClick"];
const _hoisted_91 = { class: "khd-pager" };
const _hoisted_92 = { class: "khd-muted" };
const _hoisted_93 = { class: "khd-check" };
const _hoisted_94 = { class: "khd-check__label" };
const _hoisted_95 = { class: "khd-check__value" };
const _hoisted_96 = { class: "khd-muted" };
const _hoisted_97 = { class: "khd-foot__btns" };
const _hoisted_98 = ["disabled"];
const _hoisted_99 = { class: "khd-cancel__text" };
const _hoisted_100 = { class: "khd-foot__btns" };
const _hoisted_101 = ["disabled"];
const _hoisted_102 = {
  key: 0,
  class: "khd-muted"
};
const _hoisted_103 = {
  key: 1,
  class: "khd-muted"
};
const DRAFT = '390602154160820224';
const SUBMITTED = '390602154202763264';
const CANCELLED = '390602154496364544';
const ACT_SUBMIT = '390602160129314816';
const ACT_CANCEL = '390602160171257856';
const T_ORDER = 'lc_customer_order_jxc';
const T_LOG = 'lc_order_action_log_jxc';

const URL_KPI = '/api/lc/data-service/khdh_kpi';
const URL_PRODUCTS = '/api/lc/data-service/khdh_products';
const URL_CUSTOMERS = '/api/lc/data-service/khdh_customers';
const URL_ADDRESSES = '/api/lc/data-service/khdh_addresses';
const URL_ORDERS = '/api/lc/data-service/khdh_orders';
const URL_LOGS = '/api/lc/data-service/khdh_logs';
const URL_LINES = '/api/lc/data-service/khdh_lines';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const STEPS = [
  { key: 'pick', title: '选货', hint: '按客户价填数量，至少 1 行' },
  { key: 'addr', title: '收货地址', hint: '只列启用地址，默认地址已预选' },
  { key: 'confirm', title: '提交确认', hint: '三项校验通过才可提交' }
];
const TABS = [
  { key: 'draft', label: '待提交', status: DRAFT },
  { key: 'submitted', label: '待受理', status: SUBMITTED },
  { key: 'cancelled', label: '已取消', status: CANCELLED }
];

const step = ref(0);
const customerId = ref('');
const addressId = ref('');
const draftId = ref('');
const draftNo = ref('');
const tab = ref('draft');
const page = ref(1);
const perPage = ref(10);
const addrPage = ref(1);
const addrPerPage = ref(8);
const addrOpen = ref(false);
const confirmOpen = ref(false);
const cancelOpen = ref(false);
const linesOpen = ref(false);
const saving = ref(false);
const submitting = ref(false);

const products = ref([]);
const customers = ref([]);
const addresses = ref([]);
const orders = ref([]);
const logs = ref([]);
const linesRows = ref([]);
const kpi = reactive({ order_total: 0, draft_cnt: 0, submitted_cnt: 0, cancelled_cnt: 0, amount_total: 0, qty_total: 0, draft_pct: 0, as_of: '', product_sale: 0, addr_enabled: 0, submit_log_cnt: 0 });
const qty = reactive({});
const loading = reactive({ kpi: false, products: false, customers: false, addresses: false, orders: false, logs: false, lines: false });
const errors = reactive({ kpi: '', products: '', customers: '', addresses: '', orders: '', logs: '', lines: '' });
const pendingRow = ref({});
const modalLines = ref([]);
const modalQtyTotal = ref(0);

function money (v) {
  const n = Number(v || 0);
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
function num (v) { return Number(v || 0) }
function trim (v) { return v === null || v === undefined ? '' : String(v).trim() }

const selCustomer = computed(() => customers.value.find((c) => String(c.customer_id) === String(customerId.value)) || null);
const priceMapOf = (raw) => {
  const map = {};
  trim(raw).split(';').forEach((pair) => {
    const seg = pair.split(':');
    if (seg.length === 2) map[seg[0]] = Number(seg[1]);
  });
  return map
};
function priceOf (p) {
  const level = selCustomer.value ? selCustomer.value.price_level : '';
  const own = priceMapOf(p.level_prices);
  if (own[level] !== undefined) return own[level]
  const base = priceMapOf(p.base_prices);
  if (base[level] !== undefined) return base[level]
  const vals = Object.keys(own).map((k) => own[k]);
  return vals.length ? Math.min.apply(null, vals) : num(p.min_price)
}
function isBasePrice (p) {
  const level = selCustomer.value ? selCustomer.value.price_level : '';
  return priceMapOf(p.level_prices)[level] === undefined
}
function lineAmount (p) {
  const q = num(qty[p.product_id]);
  return q > 0 ? q * priceOf(p) : 0
}
const lines = computed(() => products.value
  .filter((p) => num(qty[p.product_id]) > 0)
  .map((p) => ({
    product_id: String(p.product_id),
    product_name: p.product_name,
    product_code: p.product_code,
    unit_name: p.unit_name,
    qty: num(qty[p.product_id]),
    avail_qty: num(p.avail_qty),
    price: priceOf(p),
    amount: lineAmount(p)
  })));
const lineCount = computed(() => lines.value.length);
const totalQty = computed(() => lines.value.reduce((s, l) => s + l.qty, 0));
const totalAmount = computed(() => lines.value.reduce((s, l) => s + l.amount, 0));
const avgQty = computed(() => (lineCount.value ? (totalQty.value / lineCount.value).toFixed(2) : '0.00'));
const addressText = computed(() => {
  const a = addresses.value.find((x) => String(x.address_id) === String(addressId.value));
  return a ? a.receiver_name + ' · ' + a.region_name + ' ' + a.detail_address : '未选'
});
const canStep0Next = computed(() => !!customerId.value && lineCount.value >= 1);
const checks = computed(() => {
  const credit = selCustomer.value ? num(selCustomer.value.credit_quota) : 0;
  const used = selCustomer.value ? num(selCustomer.value.used_amt) : 0;
  return [
    { key: 'addr', label: '收货地址已选', ok: !!addressId.value, value: addressText.value },
    { key: 'qty', label: '数量 ≥ 1 行且不超可售量', ok: lineCount.value >= 1, value: lineCount.value + ' 行 / 合计 ' + totalQty.value },
    {
      key: 'credit',
      label: '金额 + 已用 ≤ 信用额度',
      ok: lineCount.value >= 1 && totalAmount.value + used <= credit,
      value: '¥' + money(totalAmount.value) + ' + ¥' + money(used) + ' ≤ ¥' + money(credit)
    }
  ]
});
const failedChecks = computed(() => checks.value.filter((c) => !c.ok));
const allPass = computed(() => failedChecks.value.length === 0 && lineCount.value >= 1);
const kpiCards = computed(() => [
  { key: 'total', label: '订货单', value: kpi.order_total || 0, sub: '全部状态', tone: 'info' },
  { key: 'draft', label: '待提交', value: kpi.draft_cnt || 0, sub: '草稿占比 ' + (kpi.draft_pct || 0) + '%', tone: 'draft' },
  { key: 'submitted', label: '待受理', value: kpi.submitted_cnt || 0, sub: '已提交待受理', tone: 'primary' },
  { key: 'cancelled', label: '已取消', value: kpi.cancelled_cnt || 0, sub: '不可再提交', tone: 'bad' },
  { key: 'amount', label: '订单金额合计', value: '¥' + money(kpi.amount_total), sub: '数量合计 ' + (kpi.qty_total || 0), tone: 'ok' }
]);
const linesByOrder = computed(() => {
  const map = {};
  linesRows.value.forEach((l) => {
    const key = String(l.order_id);
    if (!map[key]) map[key] = [];
    map[key].push(l);
  });
  return map
});
function lineRowsOf (id) { return linesByOrder.value[String(id)] || [] }
const tabRows = computed(() => {
  const t = TABS.find((x) => x.key === tab.value);
  return t ? orders.value.filter((o) => o.status_id === t.status) : []
});
const pagedOrders = computed(() => {
  const start = (page.value - 1) * perPage.value;
  return tabRows.value.slice(start, start + perPage.value)
});
const addrPaged = computed(() => {
  const start = (addrPage.value - 1) * addrPerPage.value;
  return addresses.value.slice(start, start + addrPerPage.value)
});
computed(() => addresses.value.length);

function tabCount (key) {
  const t = TABS.find((x) => x.key === key);
  return t ? orders.value.filter((o) => o.status_id === t.status).length : 0
}
function statusTone (id) {
  if (id === DRAFT) return 'is-draft'
  if (id === SUBMITTED) return 'is-ok'
  if (id === CANCELLED) return 'is-bad'
  return 'is-info'
}
function nodeTone (i) {
  if (i < step.value) return 'done'
  if (i === step.value) return 'now'
  return 'off'
}
function nodeIcon (i) {
  if (i < step.value) return 'fa-circle-check'
  if (i === step.value) return 'fa-hourglass-half'
  return 'fa-lock'
}
function gotoStep (i) {
  if (i > step.value) return
  step.value = i;
}

async function callService (url, data) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '接口异常')
  return body
}
async function apiWrite (method, url, data) {
  const res = await request({ url, method, data });
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '写入失败')
  return res && res.data !== undefined ? res.data : res
}
async function loadKpi () {
  loading.kpi = true;
  errors.kpi = '';
  try {
    const d = await callService(URL_KPI);
    const row = Array.isArray(d) ? d[0] : (Array.isArray(d && d.rows) ? d.rows[0] : d);
    Object.keys(kpi).forEach((k) => { if (row && row[k] !== undefined) kpi[k] = row[k]; });
  } catch (e) {
    errors.kpi = e.message || '接口异常';
  } finally {
    loading.kpi = false;
  }
}
async function loadProducts () {
  loading.products = true;
  errors.products = '';
  try {
    const d = await callService(URL_PRODUCTS);
    products.value = Array.isArray(d) ? d : ((d && d.rows) || []);
  } catch (e) {
    errors.products = e.message || '接口异常';
  } finally {
    loading.products = false;
  }
}
async function loadCustomers () {
  loading.customers = true;
  errors.customers = '';
  try {
    const d = await callService(URL_CUSTOMERS);
    customers.value = Array.isArray(d) ? d : ((d && d.rows) || []);
    if (!customerId.value && customers.value.length) customerId.value = String(customers.value[0].customer_id);
  } catch (e) {
    errors.customers = e.message || '接口异常';
  } finally {
    loading.customers = false;
  }
}
async function loadAddresses () {
  loading.addresses = true;
  errors.addresses = '';
  try {
    const d = await callService(URL_ADDRESSES);
    addresses.value = Array.isArray(d) ? d : ((d && d.rows) || []);
    if (!addressId.value && addresses.value.length) {
      const def = addresses.value.find((a) => a.is_default === '1') || addresses.value[0];
      addressId.value = String(def.address_id);
    }
  } catch (e) {
    errors.addresses = e.message || '接口异常';
  } finally {
    loading.addresses = false;
  }
}
async function loadOrders () {
  loading.orders = true;
  errors.orders = '';
  try {
    const d = await callService(URL_ORDERS);
    orders.value = Array.isArray(d) ? d : ((d && d.rows) || []);
    const maxPage = Math.max(1, Math.ceil(tabRows.value.length / perPage.value));
    if (page.value > maxPage) page.value = maxPage;
  } catch (e) {
    errors.orders = e.message || '接口异常';
  } finally {
    loading.orders = false;
  }
}
async function loadLogs () {
  loading.logs = true;
  errors.logs = '';
  try {
    const d = await callService(URL_LOGS);
    logs.value = Array.isArray(d) ? d : ((d && d.rows) || []);
  } catch (e) {
    errors.logs = e.message || '接口异常';
  } finally {
    loading.logs = false;
  }
}
async function loadLines () {
  loading.lines = true;
  errors.lines = '';
  try {
    const d = await callService(URL_LINES);
    linesRows.value = Array.isArray(d) ? d : ((d && d.rows) || []);
  } catch (e) {
    errors.lines = e.message || '接口异常';
  } finally {
    loading.lines = false;
  }
}
async function loadAll () {
  await Promise.all([loadKpi(), loadCustomers(), loadProducts(), loadAddresses(), loadOrders(), loadLogs(), loadLines()]);
}

function setQty (row, raw) {
  const max = num(row.avail_qty);
  let v = Math.floor(Number(raw || 0));
  if (v < 0) v = 0;
  if (v > max) {
    v = max;
    ElMessage.warning('数量不能超可售量（' + max + '）');
  }
  qty[row.product_id] = v;
  if (v > 0 && v > max) ElMessage.warning('数量须在 1～' + max + ' 之间');
}
function clearLines () {
  Object.keys(qty).forEach((k) => { qty[k] = 0; });
}
function onCustomer (v) {
  customerId.value = String(v || '');
  clearLines();
}
function pickAddress (a, closeModal) {
  addressId.value = String(a.address_id);
  if (closeModal) addrOpen.value = false;
}
function onAddrPage (v) { addrPage.value = v; }
function onPage (v) { page.value = v; }

function genNo () {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  return 'DH-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds())
}
function orderPayload (statusId) {
  return {
    cust_order_no: draftNo.value || genNo(),
    customer_id: [customerId.value],
    order_qty: totalQty.value,
    order_amount: totalAmount.value,
    address_id: [addressId.value],
    order_status: statusId,
    product_list: lines.value.map((l) => Number(l.product_id))
  }
}
async function saveDraft () {
  if (!customerId.value || !lines.value.length) throw new Error('至少选 1 行商品')
  saving.value = true;
  try {
    if (draftId.value) {
      await apiWrite('put', '/lowCode/data/' + T_ORDER + '/' + draftId.value, orderPayload(DRAFT));
    } else {
      draftNo.value = genNo();
      await apiWrite('post', '/lowCode/data/' + T_ORDER, orderPayload(DRAFT));
    }
    await loadOrders();
    if (!draftId.value) {
      const hit = orders.value.find((o) => o.cust_order_no === draftNo.value);
      if (hit) { draftId.value = String(hit.order_id); draftNo.value = hit.cust_order_no; }
    }
    await loadKpi();
    ElMessage.success('草稿已保存：' + draftNo.value);
  } finally {
    saving.value = false;
  }
}
async function nextFromStep0 () {
  if (!canStep0Next.value) { ElMessage.warning('至少选中 1 行商品并填数量'); return }
  try {
    await saveDraft();
    step.value = 1;
  } catch (e) {
    ElMessage.error('保存草稿失败：' + (e.message || '接口异常'));
  }
}
async function nextFromStep1 () {
  if (!addressId.value) { ElMessage.warning('请先选择收货地址'); return }
  try {
    await saveDraft();
    step.value = 2;
  } catch (e) {
    ElMessage.error('保存草稿失败：' + (e.message || '接口异常'));
  }
}
async function doSubmit () {
  if (!allPass.value) { ElMessage.warning('校验未通过，不能提交'); return }
  submitting.value = true;
  try {
    const id = draftId.value || (await (async () => {
      await saveDraft();
      return draftId.value
    })());
    if (!id) throw new Error('草稿未生成，无法提交')
    await apiWrite('put', '/lowCode/data/' + T_ORDER + '/' + id, orderPayload(SUBMITTED));
    try {
      await apiWrite('post', '/lowCode/data/' + T_LOG, {
        cust_order_id: [id],
        action_type: ACT_SUBMIT,
        action_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
        source_channel: 'PC',
        opera_user: 1
      });
    } catch (e) {
      ElMessage.warning('订单已提交，行为记录补录失败：' + (e.message || '接口异常'));
    }
    confirmOpen.value = false;
    await loadAll();
    clearLines();
    step.value = 0;
    draftId.value = '';
    draftNo.value = '';
    ElMessage.success('提交成功，已写入订单与行为记录');
  } catch (e) {
    ElMessage.error('提交失败：' + (e.message || '接口异常'));
  } finally {
    submitting.value = false;
  }
}
function askCancel (row) {
  pendingRow.value = row;
  cancelOpen.value = true;
}
async function doCancel () {
  const row = pendingRow.value;
  if (!row || !row.order_id) return
  submitting.value = true;
  try {
    await apiWrite('put', '/lowCode/data/' + T_ORDER + '/' + row.order_id, {
      cust_order_no: row.cust_order_no,
      customer_id: row.customer_id ? [String(row.customer_id)] : [],
      order_qty: row.order_qty,
      order_amount: row.order_amount,
      address_id: row.address_id ? [String(row.address_id)] : [],
      order_status: CANCELLED,
      product_list: lineRowsOf(row.order_id).map((l) => Number(l.product_id))
    });
    try {
      await apiWrite('post', '/lowCode/data/' + T_LOG, {
        cust_order_id: [row.order_id],
        action_type: ACT_CANCEL,
        action_time: new Date().toISOString().slice(0, 19).replace('T', ' '),
        source_channel: 'PC',
        opera_user: 1
      });
    } catch (e) {
      ElMessage.warning('已取消，行为记录补录失败：' + (e.message || '接口异常'));
    }
    if (String(draftId.value) === String(row.order_id)) { draftId.value = ''; draftNo.value = ''; clearLines(); }
    cancelOpen.value = false;
    await loadAll();
    ElMessage.success('已撤单：' + row.cust_order_no);
  } catch (e) {
    ElMessage.error('撤单失败：' + (e.message || '接口异常'));
  } finally {
    submitting.value = false;
  }
}
function resume (row) {
  if (row.status_id !== DRAFT) { ElMessage.warning('只有待提交草稿可以续填'); return }
  customerId.value = String(row.customer_id || '');
  addressId.value = String(row.address_id || '');
  draftId.value = String(row.order_id);
  draftNo.value = row.cust_order_no;
  clearLines();
  const rows = lineRowsOf(row.order_id);
  if (rows.length) {
    const total = num(row.order_qty);
    const base = Math.floor(total / rows.length);
    let rem = total - base * rows.length;
    rows.forEach((l) => {
      let q = base;
      if (q === 0 && rem > 0) { q = 1; rem -= 1; }
      if (q > 0) qty[l.product_id] = q;
    });
    ElMessage.success('已续填 ' + row.cust_order_no + '：' + rows.length + ' 行，数量按上次合计 ' + total + ' 回填');
  } else {
    ElMessage.warning('历史草稿无明细行记录，已回填客户与地址，请重新选货');
  }
  step.value = 0;
}
function openLines (row) {
  const rows = lineRowsOf(row.order_id);
  modalLines.value = rows.map((l) => ({
    product_name: l.product_name, product_code: l.product_code, product_spec: l.product_spec, unit_name: l.unit_name
  }));
  modalQtyTotal.value = num(row.order_qty);
  linesOpen.value = true;
}

onMounted(() => { loadAll(); });

return (_ctx, _cache) => {
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s, i) => {
          return createElementVNode("button", {
            key: s.key,
            type: "button",
            class: normalizeClass(["khd-node", 'is-' + nodeTone(i)]),
            disabled: i > step.value,
            title: i > step.value ? '未完成步骤不可跳转' : '回到' + s.title,
            onClick: $event => (gotoStep(i))
          }, [
            createElementVNode("i", {
              class: normalizeClass(["fa-solid", nodeIcon(i)]),
              "aria-hidden": "true"
            }, null, 2),
            createElementVNode("span", _hoisted_5, toDisplayString(i + 1), 1),
            createElementVNode("span", _hoisted_6, toDisplayString(s.title), 1)
          ], 10, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, "第 " + toDisplayString(step.value + 1) + " / 3 步 · " + toDisplayString(STEPS[step.value].title), 1),
        createElementVNode("span", _hoisted_9, toDisplayString(STEPS[step.value].hint), 1)
      ]),
      createElementVNode("div", _hoisted_10, [
        (draftNo.value)
          ? (openBlock(), createElementBlock("span", _hoisted_11, "续填 " + toDisplayString(draftNo.value), 1))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_12, "数据截至 " + toDisplayString(kpi.as_of || '最新'), 1),
        createElementVNode("button", {
          type: "button",
          class: "khd-btn khd-btn--ghost",
          disabled: loading.kpi,
          onClick: loadAll
        }, toDisplayString(loading.kpi ? '刷新中' : '刷新'), 9, _hoisted_13)
      ])
    ]),
    createElementVNode("div", _hoisted_14, [
      createElementVNode("section", _hoisted_15, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("div", {
            key: card.key,
            class: normalizeClass(["khd-kpi__card", 'is-' + card.tone])
          }, [
            createElementVNode("span", _hoisted_16, toDisplayString(card.label), 1),
            createElementVNode("b", _hoisted_17, toDisplayString(card.value), 1),
            createElementVNode("span", _hoisted_18, toDisplayString(card.sub), 1)
          ], 2))
        }), 128)),
        createElementVNode("div", _hoisted_19, [
          createElementVNode("span", _hoisted_20, "可售商品 " + toDisplayString(kpi.product_sale || 0), 1),
          createElementVNode("span", _hoisted_21, "启用地址 " + toDisplayString(kpi.addr_enabled || 0), 1),
          createElementVNode("span", _hoisted_22, "提交留痕 " + toDisplayString(kpi.submit_log_cnt || 0), 1)
        ])
      ]),
      createElementVNode("section", _hoisted_23, [
        (step.value === 0)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [
              createElementVNode("div", _hoisted_25, [
                _cache[14] || (_cache[14] = createElementVNode("span", { class: "khd-panel__title" }, "第 1 步 · 选货填数量", -1)),
                createElementVNode("label", _hoisted_26, [
                  _cache[13] || (_cache[13] = createElementVNode("span", null, "订货客户", -1)),
                  createElementVNode("select", {
                    class: "khd-select",
                    value: customerId.value,
                    onChange: _cache[0] || (_cache[0] = $event => (onCustomer($event.target.value)))
                  }, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(customers.value, (c) => {
                      return (openBlock(), createElementBlock("option", {
                        key: c.customer_id,
                        value: c.customer_id
                      }, toDisplayString(c.customer_name) + " · " + toDisplayString(c.customer_code) + " · " + toDisplayString(c.price_level), 9, _hoisted_28))
                    }), 128))
                  ], 40, _hoisted_27)
                ]),
                (selCustomer.value)
                  ? (openBlock(), createElementBlock("span", _hoisted_29, " 额度 ¥" + toDisplayString(money(selCustomer.value.credit_quota)) + " · 已用 ¥" + toDisplayString(money(selCustomer.value.used_amt)), 1))
                  : createCommentVNode("", true),
                createElementVNode("button", {
                  type: "button",
                  class: "khd-btn khd-btn--plain",
                  disabled: !lineCount.value,
                  onClick: clearLines
                }, "清空数量", 8, _hoisted_30)
              ]),
              (errors.products)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    createElementVNode("p", null, "商品加载出错：" + toDisplayString(errors.products), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "khd-btn khd-btn--plain",
                      onClick: loadProducts
                    }, "重试")
                  ]))
                : (loading.products && !products.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_32, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                        return createElementVNode("i", {
                          key: 'sk' + n,
                          class: "khd-skel__row"
                        })
                      }), 64))
                    ]))
                  : (!products.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_33, [
                        _cache[15] || (_cache[15] = createElementVNode("p", null, "该客户暂无可售商品", -1)),
                        createElementVNode("button", {
                          type: "button",
                          class: "khd-btn khd-btn--plain",
                          onClick: loadProducts
                        }, "重新加载")
                      ]))
                    : (openBlock(), createElementBlock("div", _hoisted_34, [
                        createVNode(_component_el_table, {
                          data: products.value,
                          size: "small",
                          height: "100%",
                          class: "khd-table"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "product_name",
                              label: "商品",
                              "min-width": "140",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "product_code",
                              label: "编码",
                              width: "112"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "product_spec",
                              label: "规格",
                              width: "96"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "unit_name",
                              label: "单位",
                              width: "70"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "可售量",
                              width: "82",
                              align: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", _hoisted_35, toDisplayString(num(row.avail_qty)), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "本客户价",
                              width: "98",
                              align: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", _hoisted_36, "¥" + toDisplayString(money(priceOf(row))), 1),
                                (isBasePrice(row))
                                  ? (openBlock(), createElementBlock("i", _hoisted_37, "基准"))
                                  : createCommentVNode("", true)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "数量",
                              width: "104",
                              align: "center"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("input", {
                                  class: "khd-qty",
                                  type: "number",
                                  min: "0",
                                  max: num(row.avail_qty),
                                  value: qty[row.product_id] || 0,
                                  disabled: !num(row.avail_qty),
                                  onChange: $event => (setQty(row, $event.target.value)),
                                  onBlur: $event => (setQty(row, $event.target.value))
                                }, null, 40, _hoisted_38)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "小计",
                              width: "100",
                              align: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", _hoisted_39, toDisplayString(lineAmount(row) ? '¥' + money(lineAmount(row)) : ''), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])
                      ])),
              createElementVNode("div", _hoisted_40, [
                createElementVNode("div", _hoisted_41, [
                  createElementVNode("span", null, [
                    _cache[16] || (_cache[16] = createTextVNode("明细行 ", -1)),
                    createElementVNode("b", _hoisted_42, toDisplayString(lineCount.value), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[17] || (_cache[17] = createTextVNode("数量合计 ", -1)),
                    createElementVNode("b", null, toDisplayString(totalQty.value), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[18] || (_cache[18] = createTextVNode("金额合计 ", -1)),
                    createElementVNode("b", null, "¥" + toDisplayString(money(totalAmount.value)), 1)
                  ]),
                  createElementVNode("span", null, [
                    _cache[19] || (_cache[19] = createTextVNode("均量 ", -1)),
                    createElementVNode("b", null, toDisplayString(avgQty.value), 1)
                  ]),
                  _cache[20] || (_cache[20] = createElementVNode("span", { class: "khd-muted" }, "数量须在 1～可售量之间；至少 1 行才能进入下一步", -1))
                ]),
                createElementVNode("button", {
                  type: "button",
                  class: "khd-btn khd-btn--primary",
                  disabled: !canStep0Next.value || saving.value,
                  onClick: nextFromStep0
                }, toDisplayString(saving.value ? '保存草稿…' : '下一步：收货地址'), 9, _hoisted_43)
              ])
            ]))
          : (step.value === 1)
            ? (openBlock(), createElementBlock("div", _hoisted_44, [
                createElementVNode("div", _hoisted_45, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "khd-panel__title" }, "第 2 步 · 收货地址", -1)),
                  createElementVNode("span", _hoisted_46, "启用地址 " + toDisplayString(addresses.value.length) + " 条 · 默认预选", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "khd-btn khd-btn--plain",
                    disabled: !addresses.value.length,
                    onClick: _cache[1] || (_cache[1] = $event => (addrOpen.value = true))
                  }, " 从地址簿选 ", 8, _hoisted_47),
                  _cache[22] || (_cache[22] = createElementVNode("span", { class: "khd-muted" }, "停用地址不在列表内", -1))
                ]),
                (errors.addresses)
                  ? (openBlock(), createElementBlock("div", _hoisted_48, [
                      createElementVNode("p", null, "地址加载出错：" + toDisplayString(errors.addresses), 1),
                      createElementVNode("button", {
                        type: "button",
                        class: "khd-btn khd-btn--plain",
                        onClick: loadAddresses
                      }, "重试")
                    ]))
                  : (loading.addresses && !addresses.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                          return createElementVNode("i", {
                            key: 'as' + n,
                            class: "khd-skel__row"
                          })
                        }), 64))
                      ]))
                    : (!addresses.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_50, [
                          _cache[23] || (_cache[23] = createElementVNode("p", null, "没有可用收货地址，请联系业务员先在地址簿维护启用地址", -1)),
                          _cache[24] || (_cache[24] = createElementVNode("span", { class: "khd-muted" }, "启用地址 0 条：下一步与提交均被阻断", -1)),
                          createElementVNode("button", {
                            type: "button",
                            class: "khd-btn khd-btn--plain",
                            onClick: loadAddresses
                          }, "重新加载")
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_51, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(addresses.value, (a) => {
                            return (openBlock(), createElementBlock("button", {
                              key: a.address_id,
                              type: "button",
                              class: normalizeClass(["khd-addr__card", { 'is-active': String(addressId.value) === String(a.address_id) }]),
                              onClick: $event => (pickAddress(a))
                            }, [
                              createElementVNode("span", _hoisted_53, [
                                createElementVNode("b", null, toDisplayString(a.receiver_name), 1),
                                createElementVNode("em", null, toDisplayString(a.receiver_phone), 1),
                                (a.is_default === '1')
                                  ? (openBlock(), createElementBlock("span", _hoisted_54, "默认"))
                                  : createCommentVNode("", true),
                                _cache[25] || (_cache[25] = createElementVNode("span", { class: "khd-tag is-ok" }, "启用", -1))
                              ]),
                              createElementVNode("span", _hoisted_55, toDisplayString(a.region_name) + " · " + toDisplayString(a.detail_address), 1),
                              createElementVNode("span", _hoisted_56, "归属：" + toDisplayString(a.customer_name || '公共地址'), 1)
                            ], 10, _hoisted_52))
                          }), 128))
                        ])),
                createElementVNode("div", _hoisted_57, [
                  createElementVNode("div", _hoisted_58, [
                    createElementVNode("span", null, [
                      _cache[26] || (_cache[26] = createTextVNode("已选地址 ", -1)),
                      createElementVNode("b", null, toDisplayString(addressId.value ? '1 条' : '未选'), 1)
                    ]),
                    createElementVNode("span", _hoisted_59, "选中后立即回写草稿；地址簿共 " + toDisplayString(addresses.value.length) + " 条", 1)
                  ]),
                  createElementVNode("div", _hoisted_60, [
                    createElementVNode("button", {
                      type: "button",
                      class: "khd-btn khd-btn--plain",
                      onClick: _cache[2] || (_cache[2] = $event => (step.value = 0))
                    }, "上一步"),
                    createElementVNode("button", {
                      type: "button",
                      class: "khd-btn khd-btn--primary",
                      disabled: !addressId.value || saving.value,
                      onClick: nextFromStep1
                    }, toDisplayString(saving.value ? '保存草稿…' : '下一步：提交确认'), 9, _hoisted_61)
                  ])
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_62, [
                createElementVNode("div", _hoisted_63, [
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "khd-panel__title" }, "第 3 步 · 提交确认", -1)),
                  createElementVNode("span", _hoisted_64, toDisplayString(selCustomer.value ? selCustomer.value.customer_name : '未选客户') + " · " + toDisplayString(lineCount.value) + " 行 · ¥" + toDisplayString(money(totalAmount.value)), 1),
                  (!allPass.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_65, "有 " + toDisplayString(failedChecks.value.length) + " 项未通过", 1))
                    : (openBlock(), createElementBlock("span", _hoisted_66, "三项校验通过"))
                ]),
                createElementVNode("ul", _hoisted_67, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                    return (openBlock(), createElementBlock("li", {
                      key: c.key,
                      class: normalizeClass(["khd-check__row", c.ok ? 'is-ok' : 'is-bad'])
                    }, [
                      createElementVNode("i", {
                        class: normalizeClass(["fa-solid", c.ok ? 'fa-circle-check' : 'fa-circle-exclamation']),
                        "aria-hidden": "true"
                      }, null, 2),
                      createElementVNode("span", _hoisted_68, toDisplayString(c.label), 1),
                      createElementVNode("span", _hoisted_69, toDisplayString(c.value), 1),
                      createElementVNode("span", _hoisted_70, toDisplayString(c.ok ? '通过' : '未通过'), 1)
                    ], 2))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_71, [
                  createVNode(_component_el_table, {
                    data: lines.value,
                    size: "small",
                    height: "100%",
                    class: "khd-table"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "product_name",
                        label: "商品",
                        "min-width": "140",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "product_code",
                        label: "编码",
                        width: "112"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "unit_name",
                        label: "单位",
                        width: "70"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "qty",
                        label: "数量",
                        width: "78",
                        align: "right"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "单价",
                        width: "92",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_72, "¥" + toDisplayString(money(row.price)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "小计",
                        width: "100",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", _hoisted_73, "¥" + toDisplayString(money(row.amount)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])
                ]),
                (!lines.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_74, [
                      _cache[28] || (_cache[28] = createElementVNode("p", null, "还没有选货", -1)),
                      createElementVNode("button", {
                        type: "button",
                        class: "khd-btn khd-btn--plain",
                        onClick: _cache[3] || (_cache[3] = $event => (step.value = 0))
                      }, "回到第 1 步")
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_75, [
                  createElementVNode("div", _hoisted_76, [
                    createElementVNode("span", null, [
                      _cache[29] || (_cache[29] = createTextVNode("明细行 ", -1)),
                      createElementVNode("b", null, toDisplayString(lineCount.value), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[30] || (_cache[30] = createTextVNode("合计 ", -1)),
                      createElementVNode("b", null, "¥" + toDisplayString(money(totalAmount.value)), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[31] || (_cache[31] = createTextVNode("已用+本次 ", -1)),
                      createElementVNode("b", null, "¥" + toDisplayString(money((selCustomer.value ? num(selCustomer.value.used_amt) : 0) + totalAmount.value)), 1)
                    ]),
                    _cache[32] || (_cache[32] = createElementVNode("span", { class: "khd-muted" }, "提交后草稿转待受理，可在下方「我的订货单」查看", -1))
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    createElementVNode("button", {
                      type: "button",
                      class: "khd-btn khd-btn--plain",
                      onClick: _cache[4] || (_cache[4] = $event => (step.value = 1))
                    }, "上一步"),
                    createElementVNode("button", {
                      type: "button",
                      class: "khd-btn khd-btn--primary",
                      disabled: !allPass.value || submitting.value,
                      onClick: _cache[5] || (_cache[5] = $event => (confirmOpen.value = true))
                    }, toDisplayString(submitting.value ? '提交中…' : '提交订货'), 9, _hoisted_78)
                  ])
                ])
              ]))
      ]),
      createElementVNode("section", _hoisted_79, [
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((tab).value = $event)),
          class: "khd-tabs"
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(TABS, (t) => {
              return createVNode(_component_el_tab_pane, {
                key: t.key,
                name: t.key,
                label: t.label + '（' + tabCount(t.key) + '）'
              }, null, 8, ["name", "label"])
            }), 64))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_80, [
          createVNode(_component_el_table, {
            data: pagedOrders.value,
            size: "small",
            height: "100%",
            class: "khd-table"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "cust_order_no",
                label: "订货单号",
                "min-width": "168",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "118",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "create_at",
                label: "创建时间",
                width: "132"
              }),
              createVNode(_component_el_table_column, {
                prop: "order_qty",
                label: "数量",
                width: "72",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                label: "金额",
                width: "96",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", _hoisted_81, "¥" + toDisplayString(money(row.order_amount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "收货地址",
                "min-width": "150",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", _hoisted_82, toDisplayString(row.receiver_name || '未填') + " " + toDisplayString(row.address_text), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "92",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["khd-tag", statusTone(row.status_id)])
                  }, toDisplayString(row.status_label), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "明细",
                width: "66",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", _hoisted_83, toDisplayString(num(row.product_cnt)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "176",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "khd-btn khd-btn--link",
                    onClick: $event => (openLines(row))
                  }, "明细行", 8, _hoisted_84),
                  createElementVNode("button", {
                    type: "button",
                    class: "khd-btn khd-btn--link",
                    disabled: row.status_id !== DRAFT,
                    onClick: $event => (resume(row))
                  }, "续填", 8, _hoisted_85),
                  createElementVNode("button", {
                    type: "button",
                    class: "khd-btn khd-btn--link is-bad",
                    disabled: row.status_id !== DRAFT && row.status_id !== SUBMITTED,
                    onClick: $event => (askCancel(row))
                  }, "撤单", 8, _hoisted_86)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        createElementVNode("div", _hoisted_87, [
          createElementVNode("span", _hoisted_88, "每页 " + toDisplayString(perPage.value) + " 条 · 按单号倒序", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            total: tabRows.value.length,
            "page-size": perPage.value,
            "current-page": page.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: addrOpen.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((addrOpen).value = $event)),
      title: "地址簿",
      width: "720px",
      class: "khd-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: addrPaged.value,
          size: "small",
          class: "khd-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "receiver_name",
              label: "收货人",
              width: "96"
            }),
            createVNode(_component_el_table_column, {
              prop: "receiver_phone",
              label: "电话",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "region_name",
              label: "区域",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              prop: "detail_address",
              label: "详细地址",
              "min-width": "200",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "默认",
              width: "66",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", _hoisted_89, toDisplayString(row.is_default === '1' ? '默认' : '否'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "选择",
              width: "72",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("button", {
                  type: "button",
                  class: "khd-btn khd-btn--link",
                  onClick: $event => (pickAddress(row, true))
                }, "选这条", 8, _hoisted_90)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_91, [
          createElementVNode("span", _hoisted_92, "共 " + toDisplayString(addresses.value.length) + " 条启用地址", 1),
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "total, prev, pager, next",
            total: addresses.value.length,
            "page-size": addrPerPage.value,
            "current-page": addrPage.value,
            onCurrentChange: onAddrPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((confirmOpen).value = $event)),
      title: "提交确认",
      width: "560px",
      class: "khd-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_97, [
          createElementVNode("button", {
            type: "button",
            class: "khd-btn khd-btn--plain",
            onClick: _cache[8] || (_cache[8] = $event => (confirmOpen.value = false))
          }, "取消"),
          createElementVNode("button", {
            type: "button",
            class: "khd-btn khd-btn--primary",
            disabled: submitting.value,
            onClick: doSubmit
          }, toDisplayString(submitting.value ? '提交中…' : '确认提交'), 9, _hoisted_98)
        ])
      ]),
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_93, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
            return (openBlock(), createElementBlock("li", {
              key: c.key,
              class: normalizeClass(["khd-check__row", c.ok ? 'is-ok' : 'is-bad'])
            }, [
              createElementVNode("i", {
                class: normalizeClass(["fa-solid", c.ok ? 'fa-circle-check' : 'fa-circle-exclamation']),
                "aria-hidden": "true"
              }, null, 2),
              createElementVNode("span", _hoisted_94, toDisplayString(c.label), 1),
              createElementVNode("span", _hoisted_95, toDisplayString(c.value), 1)
            ], 2))
          }), 128))
        ]),
        createElementVNode("p", _hoisted_96, " 客户 " + toDisplayString(selCustomer.value ? selCustomer.value.customer_name : '—') + " · 收货 " + toDisplayString(addressText.value) + " · 明细 " + toDisplayString(lineCount.value) + " 行 · 合计 ¥" + toDisplayString(money(totalAmount.value)), 1)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: cancelOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((cancelOpen).value = $event)),
      title: "撤单确认",
      width: "480px",
      class: "khd-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_100, [
          createElementVNode("button", {
            type: "button",
            class: "khd-btn khd-btn--plain",
            onClick: _cache[10] || (_cache[10] = $event => (cancelOpen.value = false))
          }, "再想想"),
          createElementVNode("button", {
            type: "button",
            class: "khd-btn khd-btn--danger",
            disabled: submitting.value,
            onClick: doCancel
          }, toDisplayString(submitting.value ? '处理中…' : '确认撤单'), 9, _hoisted_101)
        ])
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_99, [
          _cache[33] || (_cache[33] = createTextVNode(" 单号 ", -1)),
          createElementVNode("b", null, toDisplayString(pendingRow.value.cust_order_no), 1),
          createTextVNode("（" + toDisplayString(pendingRow.value.status_label) + "，¥" + toDisplayString(money(pendingRow.value.order_amount)) + "）将改为「已取消」， 并写入 1 条「取消订货」行为记录；取消后不可再提交。 ", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: linesOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((linesOpen).value = $event)),
      title: "明细行",
      width: "640px",
      class: "khd-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: modalLines.value,
          size: "small",
          class: "khd-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "160",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "product_code",
              label: "编码",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_spec",
              label: "规格",
              width: "112"
            }),
            createVNode(_component_el_table_column, {
              prop: "unit_name",
              label: "单位",
              width: "76"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        (modalLines.value.length)
          ? (openBlock(), createElementBlock("p", _hoisted_102, "该单共 " + toDisplayString(modalLines.value.length) + " 行商品，数量合计 " + toDisplayString(modalQtyTotal.value) + "（M27 无明细数量列，数量按订单合计回读）。", 1))
          : (openBlock(), createElementBlock("p", _hoisted_103, "该单没有明细行记录（历史草稿无明细行，续填后重新选货即可补齐）。"))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b984d4e0"]]);

export { Page, Page as default };
