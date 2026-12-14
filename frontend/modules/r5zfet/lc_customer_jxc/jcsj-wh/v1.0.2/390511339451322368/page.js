const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, createCommentVNode, withCtx, createBlock, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wh",
  "data-page-archetype": "A3"
};
const _hoisted_2 = {
  class: "wh-cats",
  role: "tablist",
  "aria-label": "主数据类别"
};
const _hoisted_3 = ["aria-selected", "onClick"];
const _hoisted_4 = { class: "wh-cat__label" };
const _hoisted_5 = { class: "wh-cat__num" };
const _hoisted_6 = { class: "wh-cats__time" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "wh-body" };
const _hoisted_9 = { class: "wh-list" };
const _hoisted_10 = { class: "wh-list__head" };
const _hoisted_11 = { class: "wh-list__title" };
const _hoisted_12 = { class: "wh-badge" };
const _hoisted_13 = { class: "wh-list__filter" };
const _hoisted_14 = { class: "wh-list__body" };
const _hoisted_15 = {
  key: 0,
  class: "wh-skel"
};
const _hoisted_16 = {
  key: 1,
  class: "wh-state wh-state--error"
};
const _hoisted_17 = {
  key: 2,
  class: "wh-state"
};
const _hoisted_18 = ["aria-selected", "onClick"];
const _hoisted_19 = { class: "wh-card__top" };
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "wh-card__badge" };
const _hoisted_22 = { class: "wh-card__sub" };
const _hoisted_23 = { class: "wh-card__meta" };
const _hoisted_24 = { class: "wh-list__foot" };
const _hoisted_25 = {
  key: 0,
  class: "wh-detail"
};
const _hoisted_26 = { class: "wh-detail__head" };
const _hoisted_27 = { class: "wh-detail__idbox" };
const _hoisted_28 = { class: "wh-detail__name" };
const _hoisted_29 = { class: "wh-detail__code" };
const _hoisted_30 = { class: "wh-detail__acts" };
const _hoisted_31 = { class: "wh-trace" };
const _hoisted_32 = ["disabled"];
const _hoisted_33 = {
  key: 1,
  type: "button",
  class: "wh-btn",
  disabled: "",
  title: "仓库级信息只读，请在库位列表逐条维护"
};
const _hoisted_34 = { class: "wh-pane" };
const _hoisted_35 = { class: "wh-info" };
const _hoisted_36 = { class: "wh-info__item" };
const _hoisted_37 = { class: "wh-info__item" };
const _hoisted_38 = {
  key: 0,
  class: "wh-info__item"
};
const _hoisted_39 = {
  key: 1,
  class: "wh-info__item"
};
const _hoisted_40 = {
  key: 2,
  class: "wh-info__item"
};
const _hoisted_41 = {
  key: 3,
  class: "wh-info__item"
};
const _hoisted_42 = {
  key: 4,
  class: "wh-info__item"
};
const _hoisted_43 = {
  key: 5,
  class: "wh-info__item"
};
const _hoisted_44 = {
  key: 6,
  class: "wh-info__item"
};
const _hoisted_45 = {
  key: 7,
  class: "wh-info__item"
};
const _hoisted_46 = {
  key: 8,
  class: "wh-info__item"
};
const _hoisted_47 = {
  key: 9,
  class: "wh-info__item"
};
const _hoisted_48 = {
  key: 0,
  class: "wh-form"
};
const _hoisted_49 = { class: "wh-field" };
const _hoisted_50 = { class: "wh-field" };
const _hoisted_51 = { class: "wh-field" };
const _hoisted_52 = {
  key: 0,
  class: "wh-err"
};
const _hoisted_53 = {
  key: 1,
  class: "wh-tip"
};
const _hoisted_54 = {
  key: 1,
  class: "wh-form"
};
const _hoisted_55 = { class: "wh-field" };
const _hoisted_56 = { class: "wh-field" };
const _hoisted_57 = { class: "wh-field" };
const _hoisted_58 = {
  key: 2,
  class: "wh-form"
};
const _hoisted_59 = { class: "wh-field" };
const _hoisted_60 = { class: "wh-field" };
const _hoisted_61 = {
  key: 3,
  class: "wh-form wh-form--ro"
};
const _hoisted_62 = { class: "wh-pane" };
const _hoisted_63 = { class: "wh-pane__bar" };
const _hoisted_64 = { class: "wh-badge" };
const _hoisted_65 = {
  key: 0,
  class: "wh-skel"
};
const _hoisted_66 = {
  key: 1,
  class: "wh-state wh-state--error"
};
const _hoisted_67 = {
  key: 2,
  class: "wh-state"
};
const _hoisted_68 = ["onClick"];
const _hoisted_69 = ["disabled", "onClick"];
const _hoisted_70 = ["onClick"];
const _hoisted_71 = { class: "wh-pane" };
const _hoisted_72 = { class: "wh-pane__bar" };
const _hoisted_73 = { class: "wh-badge" };
const _hoisted_74 = {
  key: 0,
  class: "wh-skel"
};
const _hoisted_75 = {
  key: 1,
  class: "wh-state wh-state--error"
};
const _hoisted_76 = {
  key: 2,
  class: "wh-state"
};
const _hoisted_77 = { class: "wh-pane" };
const _hoisted_78 = { class: "wh-pane__bar" };
const _hoisted_79 = { class: "wh-badge" };
const _hoisted_80 = {
  key: 0,
  class: "wh-skel"
};
const _hoisted_81 = {
  key: 1,
  class: "wh-state wh-state--error"
};
const _hoisted_82 = {
  key: 2,
  class: "wh-state"
};
const _hoisted_83 = { class: "wh-pane" };
const _hoisted_84 = { class: "wh-pane__bar" };
const _hoisted_85 = { class: "wh-pane__title" };
const _hoisted_86 = { class: "wh-badge" };
const _hoisted_87 = ["disabled", "onClick"];
const _hoisted_88 = ["onClick"];
const _hoisted_89 = {
  key: 1,
  class: "wh-detail wh-detail--empty"
};
const _hoisted_90 = { class: "wh-modal" };
const _hoisted_91 = { class: "wh-field" };
const _hoisted_92 = { class: "wh-field" };
const _hoisted_93 = { class: "wh-field" };
const _hoisted_94 = { class: "wh-field" };
const _hoisted_95 = { class: "wh-field" };
const _hoisted_96 = { class: "wh-field" };
const _hoisted_97 = {
  key: 0,
  class: "wh-err"
};
const _hoisted_98 = ["disabled"];
const _hoisted_99 = { class: "wh-modal" };
const _hoisted_100 = { class: "wh-field" };
const _hoisted_101 = { class: "wh-field" };
const _hoisted_102 = { class: "wh-field" };
const _hoisted_103 = { class: "wh-field" };
const _hoisted_104 = { class: "wh-field" };
const _hoisted_105 = {
  key: 0,
  class: "wh-err"
};
const _hoisted_106 = {
  key: 1,
  class: "wh-tip"
};
const _hoisted_107 = ["disabled"];
const _hoisted_108 = { class: "wh-modal" };
const _hoisted_109 = { class: "wh-modal__lead" };
const _hoisted_110 = {
  key: 1,
  class: "wh-tip"
};
const _hoisted_111 = {
  key: 2,
  class: "wh-err"
};
const _hoisted_112 = ["disabled"];
const PAGE = 8;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const LEVELS = ['一级价', '二级价', '三级价', '四级价', '五级价'];
const TABS = { customer: 'base', supplier: 'base', product: 'base', warehouse: 'base' };
const CAT_LABEL = { customer: '客户', supplier: '供应商', product: '商品', warehouse: '仓库' };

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
  cust: '/api/lc/data-service/wh_customer_list',
  addr: '/api/lc/data-service/wh_addr_by_customer',
  rule: '/api/lc/data-service/wh_rule_by_customer',
  ref: '/api/lc/data-service/wh_ref_check',
  dict: '/api/lc/data-service/wh_dict'
};
const callService = (path, body) => requestRaw('post', path, body || {});
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const money = (v) => (v === null || v === undefined || v === '' ? '—' : '¥' + num(v).toFixed(2));
const pad = (n) => String(n).padStart(2, '0');
const nowTime = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
};
const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
};

/* ---------------- 状态 ---------------- */
const cat = ref('customer');
const cats = reactive([
  { key: 'customer', label: '客户', count: 0 },
  { key: 'supplier', label: '供应商', count: 0 },
  { key: 'product', label: '商品', count: 0 },
  { key: 'warehouse', label: '仓库', count: 0 }
]);
const kw = ref('');
const pageNo = ref(1);
const listLoading = ref(false);
const listError = ref('');
const dataTime = ref('');
const curId = ref('');
const detailTab = ref('base');
const tabLoading = ref(false);
const tabError = ref('');
const saving = ref(false);
const formDirty = ref(false);
const detectUser = () => {
  try {
    const boot = window.__DSH_BOOT__ || {};
    const u = boot.user || boot.currentUser || {};
    return u.nickName || u.nickname || u.userName || '当前用户'
  } catch (e) {
    return '当前用户'
  }
};
const trace = reactive({ user: detectUser(), time: '尚未修改' });

const custRows = ref([]);
const supRows = ref([]);
const prodRows = ref([]);
const whRows = ref([]);
const addrRows = ref([]);
const ruleRows = ref([]);
const pruleRows = ref([]);
const allRules = ref([]);
const dictRows = ref([]);

const form = reactive({
  price_level: '',
  credit_quota: 0,
  settle_type: '',
  account_period: 0,
  access_status: '',
  product_spec: '',
  product_status: ''
});

const addrModal = reactive({
  visible: false,
  id: '',
  saving: false,
  error: '',
  form: { receiver_name: '', receiver_phone: '', detail_address: '', region_name: '', address_status: '启用', is_default: false }
});
const ruleModal = reactive({
  visible: false,
  saving: false,
  error: '',
  floor: 0,
  form: { productId: '', price_level: '', price_value: 0, start_date: '' }
});
const refModal = reactive({
  visible: false,
  title: '',
  lead: '',
  rows: [],
  blocked: false,
  blockMsg: '',
  saving: false,
  target: null,
  kind: ''
});

/* ---------------- 字典 ---------------- */
const norm = (label) => String(label === null || label === undefined ? '' : label).split(':').pop();
const dictOptions = (frag) =>
  dictRows.value
    .filter((d) => String(d.category_type || '').includes(frag) && !String(d.label || '').includes('分类'))
    .map((d) => ({ id: String(d.id), label: norm(d.label) }));
const dictLabel = (id) => {
  const hit = dictRows.value.find((d) => String(d.id) === String(id));
  return hit ? norm(hit.label) : (id ? '未分类' : '—')
};
const dictId = (frag, label) => {
  const hit = dictRows.value.find((d) => String(d.category_type || '').includes(frag) && norm(d.label) === label);
  return hit ? String(hit.id) : ''
};
const settleOptions = computed(() => dictOptions('customer_jxc_settle_type'));
const supSettleOptions = computed(() => dictOptions('supplier_jxc_settle_type'));
const accessOptions = computed(() => dictOptions('access_status'));
const prodStatusOptions = computed(() => dictOptions('product_jxc_product_status'));
const custTypeText = computed(() => (cur.value ? dictLabel(cur.value.customer_type) : '—'));

/* ---------------- 左栏列表 ---------------- */
const whGroups = computed(() => {
  const map = new Map();
  whRows.value.forEach((r) => {
    const key = r.warehouse_code || r.id;
    if (!map.has(key)) {
      map.set(key, {
        id: key,
        warehouse_code: key,
        warehouse_name: r.warehouse_name,
        warehouse_addr: r.warehouse_addr,
        manager_user: r.manager_user,
        locations: []
      });
    }
    const loc = { ...r, _cap: num(r.capacity), _capDirty: false };
    map.get(key).locations.push(loc);
  });
  return Array.from(map.values())
});
const catLabel = computed(() => CAT_LABEL[cat.value]);
const searchHint = computed(() => '搜索' + catLabel.value + '名称或编码');
const rowsOfCat = () => {
  if (cat.value === 'customer') return custRows.value
  if (cat.value === 'supplier') return supRows.value
  if (cat.value === 'product') return prodRows.value
  return whGroups.value
};
const filteredRows = computed(() => {
  const list = rowsOfCat();
  const k = kw.value.trim().toLowerCase();
  if (!k) return list
  return list.filter((r) => {
    if (cat.value === 'customer') return String(r.customer_name || '').toLowerCase().includes(k) || String(r.customer_code || '').toLowerCase().includes(k)
    if (cat.value === 'supplier') return String(r.supplier_name || '').toLowerCase().includes(k) || String(r.supplier_code || '').toLowerCase().includes(k)
    if (cat.value === 'product') return String(r.product_name || '').toLowerCase().includes(k) || String(r.product_code || '').toLowerCase().includes(k)
    return String(r.warehouse_name || '').toLowerCase().includes(k) || String(r.warehouse_code || '').toLowerCase().includes(k)
  })
});
const pagedRows = computed(() => {
  const start = (pageNo.value - 1) * PAGE;
  return filteredRows.value.slice(start, start + PAGE)
});
const cur = computed(() => {
  if (cat.value === 'warehouse') return whGroups.value.find((g) => g.id === curId.value) || null
  return rowsOfCat().find((r) => r.id === curId.value) || null
});
const curTitle = computed(() => {
  if (!cur.value) return ''
  if (cat.value === 'customer') return cur.value.customer_name
  if (cat.value === 'supplier') return cur.value.supplier_name
  if (cat.value === 'product') return cur.value.product_name
  return cur.value.warehouse_name
});
const curCode = computed(() => {
  if (!cur.value) return ''
  if (cat.value === 'customer') return cur.value.customer_code
  if (cat.value === 'supplier') return cur.value.supplier_code
  if (cat.value === 'product') return cur.value.product_code
  return cur.value.warehouse_code
});
const isStopped = computed(() => {
  if (!cur.value) return false
  if (cat.value === 'customer') return dictLabel(cur.value.customer_status) !== '启用'
  if (cat.value === 'supplier') return dictLabel(cur.value.access_status) === '停用'
  if (cat.value === 'product') return dictLabel(cur.value.product_status) === '停售'
  return false
});
const statusText = computed(() => {
  if (!cur.value) return '—'
  if (cat.value === 'customer') return dictLabel(cur.value.customer_status)
  if (cat.value === 'supplier') return dictLabel(cur.value.access_status)
  if (cat.value === 'product') return dictLabel(cur.value.product_status)
  return '仓库 ' + (cur.value.locations || []).length + ' 个库位'
});
const statusToneClass = computed(() => {
  if (!cur.value) return 'is-idle'
  const t = statusText.value;
  if (t === '启用' || t === '合作中' || t === '可售') return 'is-on'
  if (t === '黑名单' || t === '停售' || t === '停用') return 'is-bad'
  return 'is-off'
});
const creditError = computed(() => (cat.value === 'customer' && num(form.credit_quota) <= 0 ? '信用额度须大于 0' : ''));

const cardName = (item) => {
  if (cat.value === 'customer') return item.customer_name
  if (cat.value === 'supplier') return item.supplier_name
  if (cat.value === 'product') return item.product_name
  return item.warehouse_name
};
const cardSub = (item) => {
  if (cat.value === 'customer') return item.customer_code + ' · ' + (item.price_level || '—')
  if (cat.value === 'supplier') return item.supplier_code + ' · ' + dictLabel(item.supplier_type)
  if (cat.value === 'product') return item.product_code + ' · ' + (item.product_spec || '无规格')
  return item.warehouse_code + ' · ' + (item.warehouse_addr || '无地址')
};
const cardBadge = (item) => {
  if (cat.value === 'customer') return num(item.addr_count) + ' 址 / ' + num(item.rule_count) + ' 价'
  if (cat.value === 'supplier') return num(item.account_period) + ' 天账期'
  if (cat.value === 'product') return dictLabel(item.product_status)
  return (item.locations || []).length + ' 库位'
};
const cardMeta = (item) => {
  if (cat.value === 'customer') return '授信 ' + money(item.credit_quota) + ' · ' + dictLabel(item.settle_type)
  if (cat.value === 'supplier') return dictLabel(item.access_status)
  if (cat.value === 'product') return dictLabel(item.product_category) + ' · ' + dictLabel(item.unit_name)
  return '负责人 ' + (item.manager_user || '—')
};

/* ---------------- 取数 ---------------- */
async function modelList(table) {
  const res = await requestRaw('get', '/lowCode/data/' + table + '/list?pageNum=1&pageSize=500');
  return (res && res.rows) || []
}
async function modelRow(table, id) {
  const rows = await modelList(table);
  return rows.find((r) => String(r.id) === String(id)) || null
}
async function loadDict() {
  try {
    const rows = await callService(SVC.dict, {});
    dictRows.value = Array.isArray(rows) ? rows : [];
  } catch (e) {
    dictRows.value = [];
  }
}

async function loadCat(force) {
  listLoading.value = true;
  listError.value = '';
  const seq = (loadCat.seq = (loadCat.seq || 0) + 1);
  try {
    if (cat.value === 'customer') {
      if (force || !custRows.value.length) {
        const rows = await callService(SVC.cust, {});
        custRows.value = (Array.isArray(rows) ? rows : []).sort(
          (a, b) => num(b.addr_count) + num(b.rule_count) - (num(a.addr_count) + num(a.rule_count)) || (String(a.id) < String(b.id) ? 1 : -1)
        );
      }
    } else if (cat.value === 'supplier') {
      if (force || !supRows.value.length) {
        const rows = await modelList('lc_supplier_jxc');
        supRows.value = rows.sort((a, b) => (String(a.id) < String(b.id) ? 1 : -1));
      }
    } else if (cat.value === 'product') {
      if (force || !prodRows.value.length) prodRows.value = await modelList('lc_product_jxc');
      const counts = {};
      allRules.value.forEach((r) => {
        const k = String(r.product_id || '');
        counts[k] = (counts[k] || 0) + 1;
      });
      prodRows.value = prodRows.value.slice().sort((a, b) => (counts[String(b.id)] || 0) - (counts[String(a.id)] || 0) || (String(a.id) < String(b.id) ? 1 : -1));
    } else if (force || !whRows.value.length) {
      whRows.value = await modelList('lc_warehouse_jxc');
    }
    if (seq !== loadCat.seq) return
    dataTime.value = nowTime();
    cats.forEach((c) => {
      if (c.key === 'customer') c.count = custRows.value.length;
      else if (c.key === 'supplier') c.count = supRows.value.length;
      else if (c.key === 'product') c.count = prodRows.value.length;
      else c.count = whGroups.value.length;
    });
    const list = rowsOfCat();
    if (!list.some((r) => r.id === curId.value)) {
      curId.value = list.length ? list[0].id : '';
    }
    hydrateForm();
  } catch (e) {
    if (seq !== loadCat.seq) return
    listError.value = catLabel.value + '加载失败：' + (e.message || '接口异常');
  } finally {
    if (seq === loadCat.seq) listLoading.value = false;
  }
}

async function refreshAll() {
  kw.value = '';
  pageNo.value = 1;
  try {
    allRules.value = (await callService(SVC.rule, {})) || [];
  } catch (e) {
    allRules.value = [];
  }
  await loadCat(true);
  if (cat.value === 'customer' && detailTab.value === 'addr') await loadAddr();
  if (cat.value === 'customer' && detailTab.value === 'rule') await loadRules();
  if (cat.value === 'product' && detailTab.value === 'prule') await loadPRules();
}

function hydrateForm() {
  if (!cur.value) return
  formDirty.value = false;
  if (cat.value === 'customer') {
    form.price_level = cur.value.price_level || '二级价';
    form.credit_quota = num(cur.value.credit_quota);
    form.settle_type = String(cur.value.settle_type || '');
  } else if (cat.value === 'supplier') {
    form.settle_type = String(cur.value.settle_type || '');
    form.account_period = num(cur.value.account_period);
    form.access_status = String(cur.value.access_status || '');
  } else if (cat.value === 'product') {
    form.product_spec = cur.value.product_spec || '';
    form.product_status = String(cur.value.product_status || '');
  }
}
function markDirty() {
  formDirty.value = true;
}
function onPage(p) {
  pageNo.value = p;
}
function pick(item) {
  if (item.id === curId.value) return
  curId.value = item.id;
  detailTab.value = 'base';
  tabError.value = '';
  addrRows.value = [];
  ruleRows.value = [];
  pruleRows.value = [];
  hydrateForm();
}
async function switchCat(key) {
  if (key === cat.value) return
  if (formDirty.value) {
    try {
      await ElMessageBox.confirm('当前修改未保存，切换将丢弃，是否继续？', '提示', { type: 'warning', confirmButtonText: '继续切换', cancelButtonText: '留在本类' });
    } catch (e) {
      return
    }
  }
  cat.value = key;
  kw.value = '';
  pageNo.value = 1;
  curId.value = '';
  detailTab.value = TABS[key];
  addrRows.value = [];
  ruleRows.value = [];
  pruleRows.value = [];
  loadCat(false);
}

/* ---------------- 保存主档 ---------------- */
async function saveCurrent() {
  if (!cur.value) return
  saving.value = true;
  try {
    if (cat.value === 'customer') {
      if (num(form.credit_quota) <= 0) {
        ElMessage.error('信用额度须大于 0');
        return
      }
      const full = await modelRow('lc_customer_jxc', cur.value.id);
      const body = { ...full, price_level: form.price_level, credit_quota: num(form.credit_quota), settle_type: form.settle_type };
      await requestRaw('put', '/lowCode/data/lc_customer_jxc/' + cur.value.id, body);
      const back = await modelRow('lc_customer_jxc', cur.value.id);
      const ok = back && back.price_level === body.price_level && num(back.credit_quota) === num(body.credit_quota) && String(back.settle_type) === String(body.settle_type);
      await loadCat(true);
      if (ok) {
        trace.time = nowTime();
        ElMessage.success('已保存并回读一致（修改人 ' + trace.user + '，' + trace.time + '）');
      } else {
        ElMessage.warning('已保存，但回读值与输入不一致，请核对');
      }
    } else if (cat.value === 'supplier') {
      const full = await modelRow('lc_supplier_jxc', cur.value.id);
      const body = { ...full, settle_type: form.settle_type, account_period: num(form.account_period), access_status: form.access_status };
      await requestRaw('put', '/lowCode/data/lc_supplier_jxc/' + cur.value.id, body);
      await loadCat(true);
      trace.time = nowTime();
      ElMessage.success('已保存供应商信息（修改人 ' + trace.user + '，' + trace.time + '）');
    } else if (cat.value === 'product') {
      const full = await modelRow('lc_product_jxc', cur.value.id);
      const body = { ...full, product_spec: form.product_spec, product_status: form.product_status };
      await requestRaw('put', '/lowCode/data/lc_product_jxc/' + cur.value.id, body);
      await loadCat(true);
      trace.time = nowTime();
      ElMessage.success('已保存商品信息（修改人 ' + trace.user + '，' + trace.time + '）');
    }
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '接口异常'));
  } finally {
    saving.value = false;
  }
}

/* ---------------- 页签懒加载 ---------------- */
function onTab(name) {
  tabError.value = '';
  if (name === 'addr') loadAddr();
  else if (name === 'rule') loadRules();
  else if (name === 'prule') loadPRules();
}
async function loadAddr() {
  if (!cur.value || cat.value !== 'customer') return
  tabLoading.value = true;
  tabError.value = '';
  try {
    const rows = await callService(SVC.addr, {});
    const all = Array.isArray(rows) ? rows : [];
    addrRows.value = all.filter((r) => String(r.owner_id) === String(cur.value.id));
  } catch (e) {
    tabError.value = '收货地址加载失败：' + (e.message || '接口异常');
  } finally {
    tabLoading.value = false;
  }
}
async function loadRules() {
  if (!cur.value || cat.value !== 'customer') return
  tabLoading.value = true;
  tabError.value = '';
  try {
    const rows = await callService(SVC.rule, {});
    const all = Array.isArray(rows) ? rows : [];
    ruleRows.value = all.filter((r) => String(r.owner_id) === String(cur.value.id));
  } catch (e) {
    tabError.value = '专属价加载失败：' + (e.message || '接口异常');
  } finally {
    tabLoading.value = false;
  }
}
async function loadPRules() {
  if (!cur.value || cat.value !== 'product') return
  tabLoading.value = true;
  tabError.value = '';
  try {
    if (!allRules.value.length) allRules.value = (await callService(SVC.rule, {})) || [];
    pruleRows.value = allRules.value.filter((r) => String(r.product_id) === String(cur.value.id));
  } catch (e) {
    tabError.value = '价格规则加载失败：' + (e.message || '接口异常');
  } finally {
    tabLoading.value = false;
  }
}

/* ---------------- 收货地址 ---------------- */
function openAddr(row) {
  addrModal.error = '';
  if (row) {
    addrModal.id = row.id;
    addrModal.form = {
      receiver_name: row.receiver_name || '',
      receiver_phone: row.receiver_phone || '',
      detail_address: row.detail_address || '',
      region_name: row.region_name || '',
      address_status: row.address_status || '启用',
      is_default: row.is_default === '1'
    };
  } else {
    addrModal.id = '';
    addrModal.form = { receiver_name: '', receiver_phone: '', detail_address: '', region_name: '', address_status: '启用', is_default: false };
  }
  addrModal.visible = true;
}
async function saveAddr() {
  const f = addrModal.form;
  if (!f.receiver_name.trim() || !f.receiver_phone.trim() || !f.detail_address.trim()) {
    addrModal.error = '收货人、联系电话、收货地址均为必填';
    return
  }
  if (!/^[0-9\-+ ]{6,20}$/.test(f.receiver_phone.trim())) {
    addrModal.error = '联系电话格式不正确（6～20 位数字或 - +）';
    return
  }
  addrModal.saving = true;
  addrModal.error = '';
  try {
    const body = {
      receiver_name: f.receiver_name.trim(),
      receiver_phone: f.receiver_phone.trim(),
      detail_address: f.detail_address.trim(),
      region_name: f.region_name.trim(),
      address_status: f.address_status,
      is_default: f.is_default ? '1' : '0'
    };
    let id = addrModal.id;
    if (id) {
      const full = await modelRow('lc_customer_address_jxc', id);
      await requestRaw('put', '/lowCode/data/lc_customer_address_jxc/' + id, { ...full, ...body });
    } else {
      const created = await requestRaw('post', '/lowCode/data/lc_customer_address_jxc', body);
      id = String(created || '');
      if (id) {
        try {
          await requestRaw('post', '/lowCode/data/relations/bind', {
            mainTable: 'lc_customer_jxc',
            mainId: cur.value.id,
            fieldName: 'addr_list',
            relateTable: 'lc_customer_address_jxc',
            relateId: id
          });
        } catch (e) {
          ElMessage.warning('地址已写入，但客户关联由平台建档权限决定：' + (e.message || '关联未回写'));
        }
      }
    }
    if (body.is_default === '1' && id) await applyDefault(id);
    addrModal.visible = false;
    trace.time = nowTime();
    ElMessage.success('地址已保存（修改人 ' + trace.user + '，' + trace.time + '）');
    await loadAddr();
    await loadCat(true);
  } catch (e) {
    addrModal.error = '保存失败：' + (e.message || '接口异常');
  } finally {
    addrModal.saving = false;
  }
}
async function applyDefault(targetId) {
  const rows = addrRows.value.length ? addrRows.value : await callService(SVC.addr, { mainId: cur.value.id });
  const list = Array.isArray(rows) ? rows : [];
  for (const r of list) {
    if (String(r.id) === String(targetId)) continue
    if (String(r.is_default) === '1') {
      const full = await modelRow('lc_customer_address_jxc', r.id);
      await requestRaw('put', '/lowCode/data/lc_customer_address_jxc/' + r.id, { ...full, is_default: '0' });
    }
  }
  const target = list.find((r) => String(r.id) === String(targetId));
  if (target && String(target.is_default) !== '1') {
    const full = await modelRow('lc_customer_address_jxc', targetId);
    await requestRaw('put', '/lowCode/data/lc_customer_address_jxc/' + targetId, { ...full, is_default: '1' });
  }
}
async function setDefault(row) {
  if (row.address_status !== '启用') {
    ElMessage.warning('停用地址不参与默认，请先启用');
    return
  }
  try {
    await ElMessageBox.confirm('设为默认后原默认地址将自动取消，是否继续？', '设为默认', { type: 'warning', confirmButtonText: '设默认', cancelButtonText: '取消' });
  } catch (e) {
    return
  }
  try {
    await applyDefault(row.id);
    await loadAddr();
    trace.time = nowTime();
    ElMessage.success('默认收货地址已更新（修改人 ' + trace.user + '，' + trace.time + '）');
  } catch (e) {
    ElMessage.error('设默认失败：' + (e.message || '接口异常'));
  }
}
async function toggleAddr(row) {
  const next = row.address_status === '启用' ? '停用' : '启用';
  try {
    await ElMessageBox.confirm('确认将地址「' + row.receiver_name + '」' + next + '？', '地址状态', { type: 'warning', confirmButtonText: '确认', cancelButtonText: '取消' });
  } catch (e) {
    return
  }
  try {
    const full = await modelRow('lc_customer_address_jxc', row.id);
    const body = { ...full, address_status: next };
    if (next === '停用' && String(row.is_default) === '1') body.is_default = '0';
    await requestRaw('put', '/lowCode/data/lc_customer_address_jxc/' + row.id, body);
    await loadAddr();
    trace.time = nowTime();
    ElMessage.success('地址已' + next + '（修改人 ' + trace.user + '，' + trace.time + '）');
  } catch (e) {
    ElMessage.error('状态变更失败：' + (e.message || '接口异常'));
  }
}

/* ---------------- 客户专属价 ---------------- */
async function openRule() {
  if (!prodRows.value.length) {
    try {
      prodRows.value = await modelList('lc_product_jxc');
    } catch (e) {
      ElMessage.error('商品列表加载失败：' + (e.message || '接口异常'));
    }
  }
  ruleModal.error = '';
  ruleModal.floor = 0;
  ruleModal.form = { productId: '', price_level: (cur.value && cur.value.price_level) || '二级价', price_value: 0, start_date: today() };
  ruleModal.visible = true;
}
async function onRuleProduct(pid) {
  ruleModal.error = '';
  ruleModal.floor = 0;
  if (!pid) return
  try {
    if (!allRules.value.length) allRules.value = (await callService(SVC.rule, {})) || [];
    const list = allRules.value.filter((r) => String(r.product_id) === String(pid));
    const floors = list.map((r) => num(r.floor_price)).filter((n) => n > 0);
    ruleModal.floor = floors.length ? Math.max.apply(null, floors) : 0;
    if (ruleModal.floor && num(ruleModal.form.price_value) < ruleModal.floor) {
      ruleModal.error = '专属价不得低于最低成交价 ' + money(ruleModal.floor);
    }
  } catch (e) {
    ruleModal.floor = 0;
  }
}
function checkFloor() {
  const price = num(ruleModal.form.price_value);
  if (price <= 0) {
    ruleModal.error = '专属价须大于 0';
  } else if (ruleModal.floor && price < ruleModal.floor) {
    ruleModal.error = '专属价不得低于最低成交价 ' + money(ruleModal.floor);
  } else {
    ruleModal.error = '';
  }
}
async function saveRule() {
  checkFloor();
  if (ruleModal.error) return
  if (!ruleModal.form.productId) {
    ruleModal.error = '请选择商品';
    return
  }
  if (!ruleModal.form.start_date) {
    ruleModal.error = '请选择生效起';
    return
  }
  ruleModal.saving = true;
  try {
    const body = {
      price_type: '专属价',
      price_level: ruleModal.form.price_level,
      customer_id: cur.value.id,
      price_value: num(ruleModal.form.price_value),
      floor_price: ruleModal.floor,
      start_date: ruleModal.form.start_date,
      rule_status: '生效'
    };
    const created = await requestRaw('post', '/lowCode/data/lc_price_rule_jxc', body);
    const ruleId = String(created || '');
    if (ruleId) {
      try {
        await requestRaw('post', '/lowCode/data/relations/bind', {
          mainTable: 'lc_price_rule_jxc',
          mainId: ruleId,
          fieldName: 'customer_id',
          relateTable: 'lc_customer_jxc',
          relateId: cur.value.id
        });
        await requestRaw('post', '/lowCode/data/relations/bind', {
          mainTable: 'lc_product_jxc',
          mainId: ruleModal.form.productId,
          fieldName: 'price_rule_list',
          relateTable: 'lc_price_rule_jxc',
          relateId: ruleId
        });
      } catch (e) {
        ElMessage.warning('规则已写入，客户关联回写异常：' + (e.message || '关联未回写'));
      }
    }
    ruleModal.visible = false;
    trace.time = nowTime();
    await loadRules();
    await loadPRules();
    const hit = ruleRows.value.find((r) => String(r.id) === ruleId);
    if (hit && hit.rule_status === '生效') {
      ElMessage.success('专属价已生效并回读一致（修改人 ' + trace.user + '，' + trace.time + '）');
    } else {
      ElMessage.warning('专属价已写入；列表未回读到该规则（平台明细关联回写受限），请稍后刷新');
    }
  } catch (e) {
    ruleModal.error = '保存失败：' + (e.message || '接口异常');
  } finally {
    ruleModal.saving = false;
  }
}

/* ---------------- 停用前引用检查 ---------------- */
const REF_LABEL = { customer_rule: '客户专属价规则', customer_addr: '客户收货地址', product_rule: '商品价格规则', warehouse_loc: '同仓库其它启用库位' };
async function fetchRefRows() {
  const rows = await callService(SVC.ref, {});
  return (Array.isArray(rows) ? rows : []).map((r) => ({
    ref_kind: r.ref_kind,
    main_id: String(r.main_id),
    ref_name: REF_LABEL[r.ref_kind] || r.ref_kind,
    cnt: num(r.cnt)
  }))
}
async function openStop() {
  const kind = cat.value;
  refModal.kind = kind;
  refModal.target = cur.value;
  refModal.title = '停用前引用检查 · ' + curTitle.value;
  refModal.lead = '正在核对「' + curTitle.value + '」被其它主数据引用的条数；有引用时不允许停用。';
  refModal.rows = [];
  refModal.blocked = false;
  refModal.blockMsg = '';
  refModal.visible = true;
  try {
    const list = await fetchRefRows();
    const id = String(cur.value.id);
    refModal.rows = list.filter((r) => {
      if (kind === 'customer') return (r.ref_kind === 'customer_rule' || r.ref_kind === 'customer_addr') && r.main_id === id
      if (kind === 'product') return r.ref_kind === 'product_rule' && r.main_id === id
      return false
    });
    const used = refModal.rows.reduce((s, r) => s + num(r.cnt), 0);
    if (used > 0) {
      refModal.blocked = true;
      refModal.blockMsg = '该' + CAT_LABEL[kind] + '仍被引用 ' + used + ' 条，不能停用；请先解除引用。';
    }
  } catch (e) {
    refModal.blocked = true;
    refModal.blockMsg = '引用检查未完成，暂不能停用：' + (e.message || '接口异常');
  }
}
async function openLocStop(loc) {
  refModal.kind = 'location';
  refModal.target = loc;
  refModal.title = '库位停用前引用检查 · ' + loc.location_code;
  refModal.lead = '核对库位「' + loc.location_code + '」的引用情况；有引用时不允许停用。';
  refModal.rows = [];
  refModal.blocked = false;
  refModal.blockMsg = '';
  refModal.visible = true;
  try {
    const list = await fetchRefRows();
    refModal.rows = list.filter((r) => r.ref_kind === 'warehouse_loc' && r.main_id === String(cur.value.warehouse_code));
    refModal.rows = refModal.rows.map((r) => ({ ...r, ref_name: '同仓库启用库位（仅供参考，不阻断）' }));
  } catch (e) {
    refModal.blocked = true;
    refModal.blockMsg = '引用检查未完成，暂不能停用：' + (e.message || '接口异常');
  }
}
async function confirmStop() {
  if (refModal.blocked) return
  refModal.saving = true;
  try {
    if (refModal.kind === 'location') {
      const loc = refModal.target;
      const full = await modelRow('lc_warehouse_jxc', loc.id);
      const next = loc.location_status === '启用' ? '封存' : '启用';
      await requestRaw('put', '/lowCode/data/lc_warehouse_jxc/' + loc.id, { ...full, location_status: next });
      refModal.visible = false;
      await loadCat(true);
      trace.time = nowTime();
      ElMessage.success('库位已' + (next === '封存' ? '停用' : '启用') + '（修改人 ' + trace.user + '，' + trace.time + '）');
      return
    }
    const table = refModal.kind === 'customer' ? 'lc_customer_jxc' : refModal.kind === 'supplier' ? 'lc_supplier_jxc' : 'lc_product_jxc';
    const full = await modelRow(table, cur.value.id);
    const body = { ...full };
    const stopped = isStopped.value;
    if (refModal.kind === 'customer') {
      const idOn = dictId('customer_status', '启用');
      const idOff = dictId('customer_status', '停用');
      body.customer_status = stopped ? idOn : idOff;
    } else if (refModal.kind === 'supplier') {
      const idOn = dictId('access_status', '合作中');
      const idOff = dictId('access_status', '停用');
      body.access_status = stopped ? idOn : idOff;
    } else {
      const idOn = dictId('product_status', '可售');
      const idOff = dictId('product_status', '停售');
      body.product_status = stopped ? idOn : idOff;
    }
    await requestRaw('put', '/lowCode/data/' + table + '/' + cur.value.id, body);
    refModal.visible = false;
    await loadCat(true);
    trace.time = nowTime();
    ElMessage.success((stopped ? '已启用' : '已停用') + '（修改人 ' + trace.user + '，' + trace.time + '）');
  } catch (e) {
    ElMessage.error('状态变更失败：' + (e.message || '接口异常'));
  } finally {
    refModal.saving = false;
  }
}

/* ---------------- 库位容量 ---------------- */
watch(whRows, (rows) => {
  rows.forEach((r) => {
    if (r._cap === undefined) r._cap = num(r.capacity);
  });
});
async function saveLoc(loc) {
  try {
    const full = await modelRow('lc_warehouse_jxc', loc.id);
    await requestRaw('put', '/lowCode/data/lc_warehouse_jxc/' + loc.id, { ...full, capacity: num(loc._cap) });
    loc._capDirty = false;
    await loadCat(true);
    trace.time = nowTime();
    ElMessage.success('库位容量已保存（修改人 ' + trace.user + '，' + trace.time + '）');
  } catch (e) {
    ElMessage.error('容量保存失败：' + (e.message || '接口异常'));
  }
}

onMounted(async () => {
  await loadDict();
  try {
    const [sup, prod, wh, rules] = await Promise.all([
      modelList('lc_supplier_jxc'),
      modelList('lc_product_jxc'),
      modelList('lc_warehouse_jxc'),
      callService(SVC.rule, {})
    ]);
    supRows.value = sup;
    prodRows.value = prod;
    whRows.value = wh;
    allRules.value = Array.isArray(rules) ? rules : [];
  } catch (e) {
    listError.value = '基础档案预热失败：' + (e.message || '接口异常');
  }
  await loadCat(true);
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_date_picker = resolveComponent("el-date-picker");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(cats, (c) => {
        return (openBlock(), createElementBlock("button", {
          key: c.key,
          type: "button",
          role: "tab",
          class: normalizeClass(["wh-cat", { 'is-active': c.key === cat.value }]),
          "aria-selected": c.key === cat.value ? 'true' : 'false',
          onClick: $event => (switchCat(c.key))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(c.label), 1),
          createElementVNode("span", _hoisted_5, toDisplayString(c.key === cat.value && listLoading.value ? '…' : c.count), 1)
        ], 10, _hoisted_3))
      }), 128)),
      _cache[31] || (_cache[31] = createElementVNode("span", { class: "wh-cats__fill" }, null, -1)),
      createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '加载中'), 1),
      createElementVNode("button", {
        type: "button",
        class: "wh-btn wh-btn--ghost",
        disabled: listLoading.value,
        onClick: refreshAll
      }, toDisplayString(listLoading.value ? '刷新中' : '刷新'), 9, _hoisted_7)
    ]),
    createElementVNode("div", _hoisted_8, [
      createElementVNode("aside", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          createElementVNode("span", _hoisted_11, toDisplayString(catLabel.value), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(filteredRows.value.length) + " 条", 1),
          createElementVNode("span", { class: "wh-list__hint" }, "每页 " + toDisplayString(PAGE) + " 条 · id 倒序")
        ]),
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_input, {
            modelValue: kw.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((kw).value = $event)),
            size: "small",
            clearable: "",
            placeholder: searchHint.value
          }, null, 8, ["modelValue", "placeholder"])
        ]),
        createElementVNode("div", _hoisted_14, [
          (listLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: 'sk' + n,
                    class: "wh-skel__row"
                  })
                }), 64))
              ]))
            : (listError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  createElementVNode("p", null, toDisplayString(listError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "wh-btn wh-btn--ghost",
                    onClick: _cache[1] || (_cache[1] = $event => (loadCat(true)))
                  }, "重试")
                ]))
              : (!pagedRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    createElementVNode("p", null, toDisplayString(kw.value ? '没有匹配的' + catLabel.value : '暂无' + catLabel.value), 1),
                    (kw.value)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          type: "button",
                          class: "wh-btn wh-btn--ghost",
                          onClick: _cache[2] || (_cache[2] = $event => (kw.value = ''))
                        }, "清除搜索"))
                      : createCommentVNode("", true)
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pagedRows.value, (item) => {
                    return (openBlock(), createElementBlock("button", {
                      key: item.id,
                      type: "button",
                      class: normalizeClass(["wh-card", { 'is-active': item.id === curId.value }]),
                      "aria-selected": item.id === curId.value ? 'true' : 'false',
                      onClick: $event => (pick(item))
                    }, [
                      createElementVNode("span", _hoisted_19, [
                        createElementVNode("span", {
                          class: "wh-card__name",
                          title: cardName(item)
                        }, toDisplayString(cardName(item)), 9, _hoisted_20),
                        createElementVNode("span", _hoisted_21, toDisplayString(cardBadge(item)), 1)
                      ]),
                      createElementVNode("span", _hoisted_22, toDisplayString(cardSub(item)), 1),
                      createElementVNode("span", _hoisted_23, toDisplayString(cardMeta(item)), 1)
                    ], 10, _hoisted_18))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_24, [
          createVNode(_component_el_pagination, {
            small: "",
            background: "",
            layout: "prev, pager, next",
            "page-size": PAGE,
            total: filteredRows.value.length,
            "current-page": pageNo.value,
            onCurrentChange: onPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      (cur.value)
        ? (openBlock(), createElementBlock("section", _hoisted_25, [
            createElementVNode("div", _hoisted_26, [
              createElementVNode("div", _hoisted_27, [
                createElementVNode("span", _hoisted_28, toDisplayString(curTitle.value), 1),
                createElementVNode("span", _hoisted_29, toDisplayString(curCode.value), 1),
                createElementVNode("span", {
                  class: normalizeClass(["wh-status", statusToneClass.value])
                }, toDisplayString(statusText.value), 3)
              ]),
              createElementVNode("div", _hoisted_30, [
                createElementVNode("span", _hoisted_31, "修改人 " + toDisplayString(trace.user) + " · " + toDisplayString(trace.time), 1),
                (cat.value !== 'warehouse')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "wh-btn wh-btn--main",
                      disabled: saving.value || !formDirty.value,
                      onClick: saveCurrent
                    }, toDisplayString(saving.value ? '保存中' : '保存'), 9, _hoisted_32))
                  : createCommentVNode("", true),
                (cat.value === 'warehouse')
                  ? (openBlock(), createElementBlock("button", _hoisted_33, " 仓库信息只读 "))
                  : createCommentVNode("", true),
                (cat.value !== 'warehouse')
                  ? (openBlock(), createElementBlock("button", {
                      key: 2,
                      type: "button",
                      class: "wh-btn wh-btn--danger",
                      onClick: openStop
                    }, toDisplayString(isStopped.value ? '启用' : '停用'), 1))
                  : createCommentVNode("", true)
              ])
            ]),
            createVNode(_component_el_tabs, {
              modelValue: detailTab.value,
              "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((detailTab).value = $event)),
              class: "wh-tabs",
              onTabChange: onTab
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "基本信息",
                  name: "base"
                }, {
                  default: withCtx(() => [
                    createElementVNode("div", _hoisted_34, [
                      createElementVNode("div", _hoisted_35, [
                        createElementVNode("div", _hoisted_36, [
                          _cache[32] || (_cache[32] = createElementVNode("span", null, "名称", -1)),
                          createElementVNode("b", null, toDisplayString(curTitle.value), 1)
                        ]),
                        createElementVNode("div", _hoisted_37, [
                          _cache[33] || (_cache[33] = createElementVNode("span", null, "编码", -1)),
                          createElementVNode("b", null, toDisplayString(curCode.value), 1)
                        ]),
                        (cat.value === 'customer')
                          ? (openBlock(), createElementBlock("div", _hoisted_38, [
                              _cache[34] || (_cache[34] = createElementVNode("span", null, "客户类别", -1)),
                              createElementVNode("b", null, toDisplayString(custTypeText.value), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'customer')
                          ? (openBlock(), createElementBlock("div", _hoisted_39, [
                              _cache[35] || (_cache[35] = createElementVNode("span", null, "客户状态", -1)),
                              createElementVNode("b", null, toDisplayString(statusText.value), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'customer')
                          ? (openBlock(), createElementBlock("div", _hoisted_40, [
                              _cache[36] || (_cache[36] = createElementVNode("span", null, "地址 / 专属价", -1)),
                              createElementVNode("b", null, toDisplayString(num(cur.value.addr_count)) + " 条 / " + toDisplayString(num(cur.value.rule_count)) + " 条", 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'supplier')
                          ? (openBlock(), createElementBlock("div", _hoisted_41, [
                              _cache[37] || (_cache[37] = createElementVNode("span", null, "供应商类别", -1)),
                              createElementVNode("b", null, toDisplayString(dictLabel(cur.value.supplier_type)), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'supplier')
                          ? (openBlock(), createElementBlock("div", _hoisted_42, [
                              _cache[38] || (_cache[38] = createElementVNode("span", null, "准入状态", -1)),
                              createElementVNode("b", null, toDisplayString(statusText.value), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'product')
                          ? (openBlock(), createElementBlock("div", _hoisted_43, [
                              _cache[39] || (_cache[39] = createElementVNode("span", null, "商品类别", -1)),
                              createElementVNode("b", null, toDisplayString(dictLabel(cur.value.product_category)), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'product')
                          ? (openBlock(), createElementBlock("div", _hoisted_44, [
                              _cache[40] || (_cache[40] = createElementVNode("span", null, "计量单位", -1)),
                              createElementVNode("b", null, toDisplayString(dictLabel(cur.value.unit_name)), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'product')
                          ? (openBlock(), createElementBlock("div", _hoisted_45, [
                              _cache[41] || (_cache[41] = createElementVNode("span", null, "批次管理", -1)),
                              createElementVNode("b", null, toDisplayString(cur.value.is_batch === '1' ? '是' : '否'), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'warehouse')
                          ? (openBlock(), createElementBlock("div", _hoisted_46, [
                              _cache[42] || (_cache[42] = createElementVNode("span", null, "仓库地址", -1)),
                              createElementVNode("b", null, toDisplayString(cur.value.warehouse_addr || '—'), 1)
                            ]))
                          : createCommentVNode("", true),
                        (cat.value === 'warehouse')
                          ? (openBlock(), createElementBlock("div", _hoisted_47, [
                              _cache[43] || (_cache[43] = createElementVNode("span", null, "库位数", -1)),
                              createElementVNode("b", null, toDisplayString(cur.value.locations.length) + " 个", 1)
                            ]))
                          : createCommentVNode("", true)
                      ]),
                      (cat.value === 'customer')
                        ? (openBlock(), createElementBlock("div", _hoisted_48, [
                            createElementVNode("label", _hoisted_49, [
                              _cache[44] || (_cache[44] = createElementVNode("span", null, "价格等级", -1)),
                              createVNode(_component_el_select, {
                                modelValue: form.price_level,
                                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.price_level) = $event)),
                                size: "small",
                                style: {"width":"160px"},
                                onChange: markDirty
                              }, {
                                default: withCtx(() => [
                                  (openBlock(), createElementBlock(Fragment, null, renderList(LEVELS, (lv) => {
                                    return createVNode(_component_el_option, {
                                      key: lv,
                                      label: lv,
                                      value: lv
                                    }, null, 8, ["label", "value"])
                                  }), 64))
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            createElementVNode("label", _hoisted_50, [
                              _cache[45] || (_cache[45] = createElementVNode("span", null, "信用额度（元）", -1)),
                              createVNode(_component_el_input_number, {
                                modelValue: form.credit_quota,
                                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.credit_quota) = $event)),
                                size: "small",
                                min: 0,
                                precision: 2,
                                step: 1000,
                                style: {"width":"180px"},
                                onChange: markDirty
                              }, null, 8, ["modelValue"])
                            ]),
                            createElementVNode("label", _hoisted_51, [
                              _cache[46] || (_cache[46] = createElementVNode("span", null, "结算方式", -1)),
                              createVNode(_component_el_select, {
                                modelValue: form.settle_type,
                                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.settle_type) = $event)),
                                size: "small",
                                style: {"width":"160px"},
                                onChange: markDirty
                              }, {
                                default: withCtx(() => [
                                  (openBlock(true), createElementBlock(Fragment, null, renderList(settleOptions.value, (o) => {
                                    return (openBlock(), createBlock(_component_el_option, {
                                      key: o.id,
                                      label: o.label,
                                      value: o.id
                                    }, null, 8, ["label", "value"]))
                                  }), 128))
                                ]),
                                _: 1
                              }, 8, ["modelValue"])
                            ]),
                            (creditError.value)
                              ? (openBlock(), createElementBlock("p", _hoisted_52, toDisplayString(creditError.value), 1))
                              : (formDirty.value)
                                ? (openBlock(), createElementBlock("p", _hoisted_53, "已修改未保存（价格等级 / 授信 / 结算方式）"))
                                : createCommentVNode("", true)
                          ]))
                        : (cat.value === 'supplier')
                          ? (openBlock(), createElementBlock("div", _hoisted_54, [
                              createElementVNode("label", _hoisted_55, [
                                _cache[47] || (_cache[47] = createElementVNode("span", null, "结算方式", -1)),
                                createVNode(_component_el_select, {
                                  modelValue: form.settle_type,
                                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.settle_type) = $event)),
                                  size: "small",
                                  style: {"width":"160px"},
                                  onChange: markDirty
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(supSettleOptions.value, (o) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: o.id,
                                        label: o.label,
                                        value: o.id
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ]),
                              createElementVNode("label", _hoisted_56, [
                                _cache[48] || (_cache[48] = createElementVNode("span", null, "账期天数", -1)),
                                createVNode(_component_el_input_number, {
                                  modelValue: form.account_period,
                                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.account_period) = $event)),
                                  size: "small",
                                  min: 0,
                                  max: 365,
                                  precision: 0,
                                  style: {"width":"160px"},
                                  onChange: markDirty
                                }, null, 8, ["modelValue"])
                              ]),
                              createElementVNode("label", _hoisted_57, [
                                _cache[49] || (_cache[49] = createElementVNode("span", null, "准入状态", -1)),
                                createVNode(_component_el_select, {
                                  modelValue: form.access_status,
                                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.access_status) = $event)),
                                  size: "small",
                                  style: {"width":"160px"},
                                  onChange: markDirty
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(accessOptions.value, (o) => {
                                      return (openBlock(), createBlock(_component_el_option, {
                                        key: o.id,
                                        label: o.label,
                                        value: o.id
                                      }, null, 8, ["label", "value"]))
                                    }), 128))
                                  ]),
                                  _: 1
                                }, 8, ["modelValue"])
                              ])
                            ]))
                          : (cat.value === 'product')
                            ? (openBlock(), createElementBlock("div", _hoisted_58, [
                                createElementVNode("label", _hoisted_59, [
                                  _cache[50] || (_cache[50] = createElementVNode("span", null, "规格型号", -1)),
                                  createVNode(_component_el_input, {
                                    modelValue: form.product_spec,
                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.product_spec) = $event)),
                                    size: "small",
                                    style: {"width":"220px"},
                                    onInput: markDirty
                                  }, null, 8, ["modelValue"])
                                ]),
                                createElementVNode("label", _hoisted_60, [
                                  _cache[51] || (_cache[51] = createElementVNode("span", null, "商品状态", -1)),
                                  createVNode(_component_el_select, {
                                    modelValue: form.product_status,
                                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.product_status) = $event)),
                                    size: "small",
                                    style: {"width":"160px"},
                                    onChange: markDirty
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(prodStatusOptions.value, (o) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: o.id,
                                          label: o.label,
                                          value: o.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"])
                                ])
                              ]))
                            : (openBlock(), createElementBlock("div", _hoisted_61, [...(_cache[52] || (_cache[52] = [
                                createElementVNode("p", null, "仓库名称 / 编码 / 地址为仓库级信息，由库位列表逐条维护；切到「库位列表」页签改容量或停用库位。", -1)
                              ]))]))
                    ])
                  ]),
                  _: 1
                }),
                (cat.value === 'customer')
                  ? (openBlock(), createBlock(_component_el_tab_pane, {
                      key: 0,
                      label: "收货地址",
                      name: "addr"
                    }, {
                      default: withCtx(() => [
                        createElementVNode("div", _hoisted_62, [
                          createElementVNode("div", _hoisted_63, [
                            _cache[53] || (_cache[53] = createElementVNode("span", { class: "wh-pane__title" }, "收货地址", -1)),
                            createElementVNode("span", _hoisted_64, toDisplayString(addrRows.value.length) + " 条", 1),
                            _cache[54] || (_cache[54] = createElementVNode("span", { class: "wh-pane__gap" }, null, -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "wh-btn wh-btn--main",
                              onClick: _cache[11] || (_cache[11] = $event => (openAddr()))
                            }, "新增地址")
                          ]),
                          (tabLoading.value)
                            ? (openBlock(), createElementBlock("div", _hoisted_65, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                                  return createElementVNode("i", {
                                    key: 'as' + n,
                                    class: "wh-skel__row"
                                  })
                                }), 64))
                              ]))
                            : (tabError.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_66, [
                                  createElementVNode("p", null, toDisplayString(tabError.value), 1),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "wh-btn wh-btn--ghost",
                                    onClick: loadAddr
                                  }, "重试")
                                ]))
                              : (!addrRows.value.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_67, [
                                    _cache[55] || (_cache[55] = createElementVNode("p", null, "该客户暂无收货地址", -1)),
                                    createElementVNode("button", {
                                      type: "button",
                                      class: "wh-btn wh-btn--ghost",
                                      onClick: _cache[12] || (_cache[12] = $event => (openAddr()))
                                    }, "新增地址")
                                  ]))
                                : (openBlock(), createBlock(_component_el_table, {
                                    key: 3,
                                    data: addrRows.value,
                                    size: "small",
                                    class: "wh-table",
                                    "max-height": "360"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_table_column, {
                                        prop: "receiver_name",
                                        label: "收货人",
                                        "min-width": "100"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "receiver_phone",
                                        label: "联系电话",
                                        width: "120"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "detail_address",
                                        label: "收货地址",
                                        "min-width": "200",
                                        "show-overflow-tooltip": ""
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "region_name",
                                        label: "区域",
                                        width: "80"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "默认",
                                        width: "72"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createElementVNode("span", {
                                            class: normalizeClass(["wh-status", row.is_default === '1' ? 'is-on' : 'is-idle'])
                                          }, toDisplayString(row.is_default === '1' ? '默认' : '—'), 3)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "状态",
                                        width: "72"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createElementVNode("span", {
                                            class: normalizeClass(["wh-status", row.address_status === '启用' ? 'is-on' : 'is-off'])
                                          }, toDisplayString(row.address_status), 3)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "操作",
                                        width: "220"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createElementVNode("button", {
                                            type: "button",
                                            class: "wh-link",
                                            onClick: $event => (openAddr(row))
                                          }, "编辑", 8, _hoisted_68),
                                          createElementVNode("button", {
                                            type: "button",
                                            class: "wh-link",
                                            disabled: row.is_default === '1' || row.address_status !== '启用',
                                            onClick: $event => (setDefault(row))
                                          }, "设为默认", 8, _hoisted_69),
                                          createElementVNode("button", {
                                            type: "button",
                                            class: "wh-link",
                                            onClick: $event => (toggleAddr(row))
                                          }, toDisplayString(row.address_status === '启用' ? '停用' : '启用'), 9, _hoisted_70)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["data"])),
                          _cache[56] || (_cache[56] = createElementVNode("p", { class: "wh-foot-note" }, "规则：同一客户仅 1 条默认收货地址；停用地址不参与默认。", -1))
                        ])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (cat.value === 'customer')
                  ? (openBlock(), createBlock(_component_el_tab_pane, {
                      key: 1,
                      label: "客户专属价",
                      name: "rule"
                    }, {
                      default: withCtx(() => [
                        createElementVNode("div", _hoisted_71, [
                          createElementVNode("div", _hoisted_72, [
                            _cache[57] || (_cache[57] = createElementVNode("span", { class: "wh-pane__title" }, "客户专属价", -1)),
                            createElementVNode("span", _hoisted_73, toDisplayString(ruleRows.value.length) + " 条", 1),
                            _cache[58] || (_cache[58] = createElementVNode("span", { class: "wh-pane__gap" }, null, -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "wh-btn wh-btn--main",
                              onClick: openRule
                            }, "新增专属价")
                          ]),
                          (tabLoading.value)
                            ? (openBlock(), createElementBlock("div", _hoisted_74, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                                  return createElementVNode("i", {
                                    key: 'rs' + n,
                                    class: "wh-skel__row"
                                  })
                                }), 64))
                              ]))
                            : (tabError.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_75, [
                                  createElementVNode("p", null, toDisplayString(tabError.value), 1),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "wh-btn wh-btn--ghost",
                                    onClick: loadRules
                                  }, "重试")
                                ]))
                              : (!ruleRows.value.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_76, [
                                    _cache[59] || (_cache[59] = createElementVNode("p", null, "该客户暂无专属价规则", -1)),
                                    createElementVNode("button", {
                                      type: "button",
                                      class: "wh-btn wh-btn--ghost",
                                      onClick: openRule
                                    }, "新增专属价")
                                  ]))
                                : (openBlock(), createBlock(_component_el_table, {
                                    key: 3,
                                    data: ruleRows.value,
                                    size: "small",
                                    class: "wh-table",
                                    "max-height": "360"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_table_column, {
                                        label: "商品",
                                        "min-width": "150"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createTextVNode(toDisplayString(row.product_name || '—'), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "price_type",
                                        label: "价格类型",
                                        width: "90"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "price_level",
                                        label: "价格等级",
                                        width: "90"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "单价",
                                        width: "100"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createTextVNode(toDisplayString(money(row.price_value)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "最低成交价",
                                        width: "110"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createTextVNode(toDisplayString(money(row.floor_price)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "start_date",
                                        label: "生效起",
                                        width: "110"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "状态",
                                        width: "80"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createElementVNode("span", {
                                            class: normalizeClass(["wh-status", row.rule_status === '生效' ? 'is-on' : 'is-off'])
                                          }, toDisplayString(row.rule_status), 3)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["data"]))
                        ])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (cat.value === 'product')
                  ? (openBlock(), createBlock(_component_el_tab_pane, {
                      key: 2,
                      label: "价格规则",
                      name: "prule"
                    }, {
                      default: withCtx(() => [
                        createElementVNode("div", _hoisted_77, [
                          createElementVNode("div", _hoisted_78, [
                            _cache[60] || (_cache[60] = createElementVNode("span", { class: "wh-pane__title" }, "价格规则", -1)),
                            createElementVNode("span", _hoisted_79, toDisplayString(pruleRows.value.length) + " 条", 1)
                          ]),
                          (tabLoading.value)
                            ? (openBlock(), createElementBlock("div", _hoisted_80, [
                                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                                  return createElementVNode("i", {
                                    key: 'ps' + n,
                                    class: "wh-skel__row"
                                  })
                                }), 64))
                              ]))
                            : (tabError.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_81, [
                                  createElementVNode("p", null, toDisplayString(tabError.value), 1),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "wh-btn wh-btn--ghost",
                                    onClick: loadPRules
                                  }, "重试")
                                ]))
                              : (!pruleRows.value.length)
                                ? (openBlock(), createElementBlock("div", _hoisted_82, [...(_cache[61] || (_cache[61] = [
                                    createElementVNode("p", null, "该商品暂无价格规则", -1)
                                  ]))]))
                                : (openBlock(), createBlock(_component_el_table, {
                                    key: 3,
                                    data: pruleRows.value,
                                    size: "small",
                                    class: "wh-table",
                                    "max-height": "360"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_table_column, {
                                        prop: "price_type",
                                        label: "价格类型",
                                        width: "90"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "price_level",
                                        label: "价格等级",
                                        width: "90"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "单价",
                                        width: "100"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createTextVNode(toDisplayString(money(row.price_value)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "最低成交价",
                                        width: "110"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createTextVNode(toDisplayString(money(row.floor_price)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "start_date",
                                        label: "生效起",
                                        width: "110"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "end_date",
                                        label: "生效止",
                                        width: "110"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "状态",
                                        width: "80"
                                      }, {
                                        default: withCtx(({ row }) => [
                                          createElementVNode("span", {
                                            class: normalizeClass(["wh-status", row.rule_status === '生效' ? 'is-on' : 'is-off'])
                                          }, toDisplayString(row.rule_status), 3)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["data"]))
                        ])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (cat.value === 'warehouse')
                  ? (openBlock(), createBlock(_component_el_tab_pane, {
                      key: 3,
                      label: "库位列表",
                      name: "loc"
                    }, {
                      default: withCtx(() => [
                        createElementVNode("div", _hoisted_83, [
                          createElementVNode("div", _hoisted_84, [
                            createElementVNode("span", _hoisted_85, "库位列表 · " + toDisplayString(cur.value.warehouse_name), 1),
                            createElementVNode("span", _hoisted_86, toDisplayString(cur.value.locations.length) + " 个", 1),
                            _cache[62] || (_cache[62] = createElementVNode("span", { class: "wh-pane__gap" }, null, -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "wh-btn wh-btn--ghost",
                              onClick: _cache[13] || (_cache[13] = $event => (loadCat(true)))
                            }, "刷新库位")
                          ]),
                          createVNode(_component_el_table, {
                            data: cur.value.locations,
                            size: "small",
                            class: "wh-table",
                            "max-height": "380"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                prop: "location_code",
                                label: "库位编码",
                                width: "140"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "库位容量（件）",
                                width: "160"
                              }, {
                                default: withCtx(({ row }) => [
                                  createVNode(_component_el_input_number, {
                                    modelValue: row._cap,
                                    "onUpdate:modelValue": $event => ((row._cap) = $event),
                                    size: "small",
                                    min: 0,
                                    precision: 0,
                                    style: {"width":"120px"},
                                    onChange: $event => (row._capDirty = true)
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "状态",
                                width: "90"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(["wh-status", row.location_status === '启用' ? 'is-on' : 'is-off'])
                                  }, toDisplayString(row.location_status), 3)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "操作",
                                width: "180"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "wh-link",
                                    disabled: !row._capDirty,
                                    onClick: $event => (saveLoc(row))
                                  }, "保存容量", 8, _hoisted_87),
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "wh-link",
                                    onClick: $event => (openLocStop(row))
                                  }, toDisplayString(row.location_status === '启用' ? '停用' : '启用'), 9, _hoisted_88)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"]),
                          _cache[63] || (_cache[63] = createElementVNode("p", { class: "wh-foot-note" }, "仓库按仓库编码分组列库位；停用库位前先做引用检查，无引用才写状态。", -1))
                        ])
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]))
        : (openBlock(), createElementBlock("section", _hoisted_89, [
            createElementVNode("p", null, toDisplayString(listLoading.value ? '正在加载' + catLabel.value + '…' : '请选择左侧' + catLabel.value), 1)
          ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: addrModal.visible,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((addrModal.visible) = $event)),
      title: addrModal.id ? '编辑收货地址' : '新增收货地址',
      width: "620px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--ghost",
          onClick: _cache[21] || (_cache[21] = $event => (addrModal.visible = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--main",
          disabled: addrModal.saving,
          onClick: saveAddr
        }, toDisplayString(addrModal.saving ? '保存中' : '保存'), 9, _hoisted_98)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_90, [
          createElementVNode("label", _hoisted_91, [
            _cache[64] || (_cache[64] = createElementVNode("span", null, "收货人 *", -1)),
            createVNode(_component_el_input, {
              modelValue: addrModal.form.receiver_name,
              "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((addrModal.form.receiver_name) = $event)),
              size: "small",
              maxlength: "50"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_92, [
            _cache[65] || (_cache[65] = createElementVNode("span", null, "联系电话 *", -1)),
            createVNode(_component_el_input, {
              modelValue: addrModal.form.receiver_phone,
              "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((addrModal.form.receiver_phone) = $event)),
              size: "small",
              maxlength: "20"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_93, [
            _cache[66] || (_cache[66] = createElementVNode("span", null, "收货地址 *", -1)),
            createVNode(_component_el_input, {
              modelValue: addrModal.form.detail_address,
              "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((addrModal.form.detail_address) = $event)),
              size: "small",
              maxlength: "255"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_94, [
            _cache[67] || (_cache[67] = createElementVNode("span", null, "所属区域", -1)),
            createVNode(_component_el_input, {
              modelValue: addrModal.form.region_name,
              "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((addrModal.form.region_name) = $event)),
              size: "small",
              maxlength: "100"
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_95, [
            _cache[68] || (_cache[68] = createElementVNode("span", null, "状态", -1)),
            createVNode(_component_el_select, {
              modelValue: addrModal.form.address_status,
              "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((addrModal.form.address_status) = $event)),
              size: "small",
              style: {"width":"140px"}
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "启用",
                  value: "启用"
                }),
                createVNode(_component_el_option, {
                  label: "停用",
                  value: "停用"
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_96, [
            _cache[69] || (_cache[69] = createElementVNode("span", null, "设为默认", -1)),
            createVNode(_component_el_switch, {
              modelValue: addrModal.form.is_default,
              "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((addrModal.form.is_default) = $event)),
              disabled: addrModal.form.address_status !== '启用'
            }, null, 8, ["modelValue", "disabled"])
          ]),
          (addrModal.error)
            ? (openBlock(), createElementBlock("p", _hoisted_97, toDisplayString(addrModal.error), 1))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: ruleModal.visible,
      "onUpdate:modelValue": _cache[28] || (_cache[28] = $event => ((ruleModal.visible) = $event)),
      title: "新增客户专属价",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--ghost",
          onClick: _cache[27] || (_cache[27] = $event => (ruleModal.visible = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--main",
          disabled: ruleModal.saving || !!ruleModal.error,
          onClick: saveRule
        }, toDisplayString(ruleModal.saving ? '保存中' : '保存'), 9, _hoisted_107)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          createElementVNode("label", _hoisted_100, [
            _cache[70] || (_cache[70] = createElementVNode("span", null, "商品 *", -1)),
            createVNode(_component_el_select, {
              modelValue: ruleModal.form.productId,
              "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((ruleModal.form.productId) = $event)),
              size: "small",
              filterable: "",
              style: {"width":"280px"},
              onChange: onRuleProduct
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(prodRows.value, (p) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: p.id,
                    label: p.product_name + '（' + p.product_code + '）',
                    value: p.id
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_101, [
            _cache[71] || (_cache[71] = createElementVNode("span", null, "价格等级", -1)),
            createVNode(_component_el_select, {
              modelValue: ruleModal.form.price_level,
              "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((ruleModal.form.price_level) = $event)),
              size: "small",
              style: {"width":"160px"}
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(LEVELS, (lv) => {
                  return createVNode(_component_el_option, {
                    key: lv,
                    label: lv,
                    value: lv
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_102, [
            _cache[72] || (_cache[72] = createElementVNode("span", null, "最低成交价", -1)),
            createVNode(_component_el_input, {
              "model-value": ruleModal.floor ? money(ruleModal.floor) : '—',
              size: "small",
              readonly: "",
              style: {"width":"160px"}
            }, null, 8, ["model-value"])
          ]),
          createElementVNode("label", _hoisted_103, [
            _cache[73] || (_cache[73] = createElementVNode("span", null, "专属价 *", -1)),
            createVNode(_component_el_input_number, {
              modelValue: ruleModal.form.price_value,
              "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => ((ruleModal.form.price_value) = $event)),
              size: "small",
              min: 0,
              precision: 2,
              step: 1,
              style: {"width":"180px"},
              onChange: checkFloor
            }, null, 8, ["modelValue"])
          ]),
          createElementVNode("label", _hoisted_104, [
            _cache[74] || (_cache[74] = createElementVNode("span", null, "生效起 *", -1)),
            createVNode(_component_el_date_picker, {
              modelValue: ruleModal.form.start_date,
              "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => ((ruleModal.form.start_date) = $event)),
              type: "date",
              size: "small",
              "value-format": "YYYY-MM-DD",
              style: {"width":"160px"}
            }, null, 8, ["modelValue"])
          ]),
          (ruleModal.error)
            ? (openBlock(), createElementBlock("p", _hoisted_105, toDisplayString(ruleModal.error), 1))
            : (ruleModal.floor)
              ? (openBlock(), createElementBlock("p", _hoisted_106, "专属价不得低于最低成交价 " + toDisplayString(money(ruleModal.floor)) + "；保存后规则状态为「生效」。", 1))
              : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: refModal.visible,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((refModal.visible) = $event)),
      title: refModal.title,
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--ghost",
          onClick: _cache[29] || (_cache[29] = $event => (refModal.visible = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "wh-btn wh-btn--danger",
          disabled: refModal.blocked || refModal.saving,
          onClick: confirmStop
        }, toDisplayString(refModal.saving ? '处理中' : '确认停用'), 9, _hoisted_112)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_108, [
          createElementVNode("p", _hoisted_109, toDisplayString(refModal.lead), 1),
          (refModal.rows.length)
            ? (openBlock(), createBlock(_component_el_table, {
                key: 0,
                data: refModal.rows,
                size: "small",
                class: "wh-table"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "ref_name",
                    label: "引用来源",
                    "min-width": "160"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "引用条数",
                    width: "110"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["wh-status", num(row.cnt) > 0 ? 'is-off' : 'is-idle'])
                      }, toDisplayString(num(row.cnt)), 3)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"]))
            : (openBlock(), createElementBlock("p", _hoisted_110, "未发现引用，可安全停用。")),
          (refModal.blocked)
            ? (openBlock(), createElementBlock("p", _hoisted_111, toDisplayString(refModal.blockMsg), 1))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-4d9818e9"]]);

export { Page, Page as default };
