const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, Fragment, renderList, normalizeClass, withCtx, createTextVNode, withModifiers, createCommentVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "pad",
  "data-page-archetype": "A19"
};
const _hoisted_2 = { class: "pad-chain" };
const _hoisted_3 = { class: "pad-col pad-col--prod" };
const _hoisted_4 = { class: "pad-col__head" };
const _hoisted_5 = { class: "pad-badge" };
const _hoisted_6 = { class: "pad-col__time" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "pad-col__filter" };
const _hoisted_9 = {
  key: 0,
  class: "pad-skel"
};
const _hoisted_10 = {
  key: 1,
  class: "pad-state pad-state--error"
};
const _hoisted_11 = {
  key: 2,
  class: "pad-state"
};
const _hoisted_12 = ["aria-selected", "onClick"];
const _hoisted_13 = { class: "pad-card__top" };
const _hoisted_14 = ["title"];
const _hoisted_15 = { class: "pad-card__meta" };
const _hoisted_16 = { class: "pad-card__code" };
const _hoisted_17 = { class: "pad-card__spec" };
const _hoisted_18 = { class: "pad-col__foot" };
const _hoisted_19 = { class: "pad-col pad-col--rule" };
const _hoisted_20 = { class: "pad-col__head" };
const _hoisted_21 = { class: "pad-badge" };
const _hoisted_22 = ["title"];
const _hoisted_23 = { class: "pad-tool" };
const _hoisted_24 = { class: "pad-tool__row" };
const _hoisted_25 = ["disabled"];
const _hoisted_26 = { class: "pad-tool__row" };
const _hoisted_27 = ["disabled"];
const _hoisted_28 = { class: "pad-tool__row pad-tool__row--sub" };
const _hoisted_29 = { class: "pad-tool__hint" };
const _hoisted_30 = ["disabled"];
const _hoisted_31 = ["disabled"];
const _hoisted_32 = {
  key: 0,
  class: "pad-skel"
};
const _hoisted_33 = {
  key: 1,
  class: "pad-state pad-state--error"
};
const _hoisted_34 = {
  key: 2,
  class: "pad-state"
};
const _hoisted_35 = ["onClick"];
const _hoisted_36 = ["value", "checked", "onChange"];
const _hoisted_37 = { class: "pad-rule__mid" };
const _hoisted_38 = { class: "pad-rule__level" };
const _hoisted_39 = { class: "pad-rule__type" };
const _hoisted_40 = ["title"];
const _hoisted_41 = ["title"];
const _hoisted_42 = { class: "pad-rule__foot" };
const _hoisted_43 = {
  key: 0,
  class: "pad-rule__diff"
};
const _hoisted_44 = {
  key: 0,
  class: "pad-rule__err"
};
const _hoisted_45 = { class: "pad-col pad-col--impact" };
const _hoisted_46 = { class: "pad-col__head" };
const _hoisted_47 = { class: "pad-badge" };
const _hoisted_48 = { class: "pad-col__time" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = {
  key: 0,
  class: "pad-skel"
};
const _hoisted_51 = {
  key: 1,
  class: "pad-state pad-state--error"
};
const _hoisted_52 = {
  key: 2,
  class: "pad-state"
};
const _hoisted_53 = ["title"];
const _hoisted_54 = { class: "pad-drow__code" };
const _hoisted_55 = { class: "pad-drow__tag" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "pad-col__body pad-col__body--tab" };
const _hoisted_58 = {
  key: 0,
  class: "pad-state"
};
const _hoisted_59 = { class: "pad-drow__main" };
const _hoisted_60 = { class: "is-right" };
const _hoisted_61 = { class: "is-right is-strong" };
const _hoisted_62 = { class: "pad-drow__tag" };
const _hoisted_63 = { class: "pad-cmp__foot" };
const PAGE_SIZE = 8;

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
  product: '/api/lc/data-service/pa_product_list',
  rule: '/api/lc/data-service/pa_rule_by_product',
  customer: '/api/lc/data-service/pa_customer_by_rule',
  recheck: '/api/lc/data-service/pa_adjust_recheck',
  dict: '/api/lc/data-service/pa_dict_settle'
};
const callService = (path, body) => requestRaw('post', path, body || {});
const num = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
};
const money = (v) => (v === null || v === undefined || v === '' ? '—' : '¥' + num(v).toFixed(2));
const signed = (v) => (num(v) > 0 ? '+' + num(v).toFixed(2) : num(v).toFixed(2));
const today = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate())
};
const stamp = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes())
};

/* ---------- 第 1 栏：商品 ---------- */
const products = ref([]);
const prodLoading = ref(false);
const prodError = ref('');
const prodKw = ref('');
const pageNo = ref(1);
const curProductId = ref('');
const dataTime = ref('');
const prodBody = ref(null);

const filteredProducts = computed(() => {
  const kw = (prodKw.value || '').trim().toLowerCase();
  if (!kw) return products.value
  return products.value.filter(
    (p) => String(p.product_name || '').toLowerCase().includes(kw) || String(p.product_code || '').toLowerCase().includes(kw)
  )
});
const pagedProducts = computed(() => filteredProducts.value.slice((pageNo.value - 1) * PAGE_SIZE, pageNo.value * PAGE_SIZE));
const curProduct = computed(() => products.value.find((p) => p.id === curProductId.value) || null);
const curProductName = computed(() => (curProduct.value ? curProduct.value.product_name : ''));

async function loadProducts() {
  prodLoading.value = true;
  prodError.value = '';
  try {
    const rows = await callService(SVC.product, {});
    const list = Array.isArray(rows) ? rows : [];
    products.value = list.map((r) => ({
      id: String(r.id),
      product_name: String(r.product_name || ''),
      product_code: String(r.product_code || ''),
      product_spec: String(r.product_spec || ''),
      product_status: String(r.product_status || ''),
      rule_count: num(r.rule_count)
    }));
    dataTime.value = today();
    const keep = products.value.find((p) => p.id === curProductId.value);
    if (keep) {
      pickProduct(keep);
    } else if (products.value.length) {
      pickProduct(products.value[0]);
    } else {
      curProductId.value = '';
      rules.value = [];
      customers.value = [];
    }
  } catch (e) {
    prodError.value = e && e.message ? e.message : '网络异常';
  } finally {
    prodLoading.value = false;
  }
}

function pickProduct(item) {
  if (!item) return
  curProductId.value = item.id;
  rules.value = [];
  customers.value = [];
  custTotal.value = 0;
  checkedIds.value = [];
  scrollActive('pad-col--prod');
  loadRules(item.id);
}

function onProdKey(ev) {
  if (!pagedProducts.value.length) return
  if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return
  ev.preventDefault();
  const idx = pagedProducts.value.findIndex((p) => p.id === curProductId.value);
  const next = ev.key === 'ArrowDown' ? Math.min(idx + 1, pagedProducts.value.length - 1) : Math.max(idx - 1, 0);
  if (next !== idx) pickProduct(pagedProducts.value[next]);
}

/* ---------- 第 2 栏：价格规则 ---------- */
const rules = ref([]);
const ruleLoading = ref(false);
const ruleError = ref('');
const curRuleId = ref('');
const ruleBody = ref(null);
const checkedIds = ref([]);
const batchMode = ref('percent');
const batchValue = ref(5);
const batchStart = ref('');
const batchEnd = ref('');
const submitting = ref(false);

const toRule = (r) => ({
  id: String(r.id),
  price_type: String(r.price_type || ''),
  price_level: String(r.price_level || ''),
  customer_id: r.customer_id ? String(r.customer_id) : '',
  customer_name: String(r.customer_name || ''),
  price_value: num(r.price_value),
  floor_price: num(r.floor_price),
  start_date: String(r.start_date || ''),
  end_date: String(r.end_date || ''),
  rule_status: String(r.rule_status || ''),
  orig_price: num(r.price_value),
  orig_start: String(r.start_date || ''),
  orig_end: String(r.end_date || ''),
  orig_status: String(r.rule_status || ''),
  err: '',
  dirty: false
});

let seq2 = 0;
let seq3 = 0;

async function loadRules(productId) {
  seq2 += 1;
  const token = seq2;
  ruleLoading.value = true;
  ruleError.value = '';
  curRuleId.value = '';
  const res = await safeCall(SVC.rule, { productId });
  if (token !== seq2) return
  ruleLoading.value = false;
  if (res.error) {
    ruleError.value = res.error;
    return
  }
  rules.value = (res.rows || []).map(toRule);
  if (rules.value.length) {
    pickRule(rules.value[0]);
  } else {
    customers.value = [];
    custTotal.value = 0;
  }
}

async function safeCall(code, body) {
  try {
    const rows = await callService(code, body);
    return { rows: Array.isArray(rows) ? rows : [] }
  } catch (e) {
    return { error: e && e.message ? e.message : '网络异常' }
  }
}

function reloadRules() {
  if (curProductId.value) loadRules(curProductId.value);
}

function pickRule(row) {
  if (!row) return
  curRuleId.value = row.id;
  scrollActive('pad-col--rule');
  loadCustomers(row.id);
}

function onRuleKey(ev) {
  if (!rules.value.length) return
  if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return
  ev.preventDefault();
  const idx = rules.value.findIndex((r) => r.id === curRuleId.value);
  const next = ev.key === 'ArrowDown' ? Math.min(idx + 1, rules.value.length - 1) : Math.max(idx - 1, 0);
  if (next !== idx) pickRule(rules.value[next]);
}

function toggleCheck(id) {
  const list = checkedIds.value.slice();
  const at = list.indexOf(id);
  if (at >= 0) list.splice(at, 1);
  else list.push(id);
  checkedIds.value = list;
}
const allChecked = computed(() => rules.value.length > 0 && checkedIds.value.length === rules.value.length);
function toggleAll() {
  checkedIds.value = allChecked.value ? [] : rules.value.map((r) => r.id);
}

function markDirty(row) {
  row.dirty =
    num(row.price_value) !== num(row.orig_price) ||
    String(row.start_date || '') !== row.orig_start ||
    String(row.end_date || '') !== row.orig_end ||
    row.rule_status !== row.orig_status;
}
const changedCount = computed(() => rules.value.filter((r) => r.dirty).length);

function onPriceChange(row) {
  const val = num(row.price_value);
  if (val <= 0) {
    row.err = '单价必须大于 0';
    row.price_value = row.orig_price;
    ElMessage.error('单价必须大于 0，已恢复原值');
    return
  }
  if (val < num(row.floor_price)) {
    row.err = '单价不得低于最低成交价 ¥' + num(row.floor_price).toFixed(2);
    row.price_value = row.orig_price;
    ElMessage.error(row.err + '，已恢复原值，未写库');
    markDirty(row);
    return
  }
  row.err = '';
  markDirty(row);
}

function applyBatch() {
  if (!checkedIds.value.length) {
    ElMessage.warning('请先勾选要调价的规则行');
    return
  }
  const delta = num(batchValue.value);
  if (!delta) {
    ElMessage.warning('请填写比例或定额');
    return
  }
  let changed = 0;
  let blocked = 0;
  rules.value.forEach((row) => {
    if (!checkedIds.value.includes(row.id)) return
    const base = num(row.price_value);
    const next = batchMode.value === 'percent' ? base * (1 + delta / 100) : base + delta;
    const fixed = Math.round(next * 100) / 100;
    if (fixed < num(row.floor_price)) {
      row.err = '批量后单价 ' + money(fixed) + ' 低于最低成交价 ' + money(row.floor_price) + '，已跳过';
      blocked += 1;
      markDirty(row);
      return
    }
    row.err = '';
    row.price_value = fixed;
    markDirty(row);
    changed += 1;
  });
  if (changed) ElMessage.success('已按' + (batchMode.value === 'percent' ? '比例' : '定额') + '调整 ' + changed + ' 条草稿');
  if (blocked) ElMessage.warning(blocked + ' 条低于最低成交价，已跳过未改');
}

function parseDay(s) {
  if (!s) return null
  const t = Date.parse(String(s).replace(/-/g, '/') + ' 00:00:00');
  return Number.isFinite(t) ? t : null
}

function applyDates() {
  if (!checkedIds.value.length) {
    ElMessage.warning('请先勾选要设生效期的规则行');
    return
  }
  if (!batchStart.value) {
    ElMessage.warning('请选择生效起');
    return
  }
  const s = parseDay(batchStart.value);
  const e = batchEnd.value ? parseDay(batchEnd.value) : null;
  if (e !== null && e < s) {
    ElMessage.error('生效止不得早于生效起');
    return
  }
  const targets = rules.value.filter((r) => checkedIds.value.includes(r.id));
  for (const row of targets) {
    const clash = rules.value.find((other) => {
      if (other.id === row.id) return false
      if (String(other.price_level) !== String(row.price_level)) return false
      const os = parseDay(other.start_date);
      const oe = other.end_date ? parseDay(other.end_date) : null;
      if (os === null) return false
      const startA = s;
      const endA = e;
      if (oe !== null && endA !== null && (oe < startA || endA < os)) return false
      if (oe === null && endA !== null && endA < os) return false
      if (endA === null && oe !== null && oe < startA) return false
      return true
    });
    if (clash) {
      ElMessage.error(
        '与规则 ' + clash.price_level + '（' + (clash.start_date || '—') + '~' + (clash.end_date || '长期') + '）生效区间重叠'
      );
      return
    }
  }
  targets.forEach((row) => {
    row.start_date = batchStart.value;
    row.end_date = batchEnd.value || '';
    row.rule_status = '生效';
    row.err = '';
    markDirty(row);
  });
  ElMessage.success('已为 ' + targets.length + ' 条规则设置生效期并置为生效');
}

async function submitAdjust() {
  const targets = rules.value.filter((r) => r.dirty);
  if (!targets.length) return
  try {
    await ElMessageBox.confirm(
      '本次将写库 ' + targets.length + ' 条价格规则，写后自动回读比对，是否继续？',
      '提交调价',
      { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '取消' }
    );
  } catch (e) {
    return
  }
  submitting.value = true;
  const done = [];
  try {
    for (const row of targets) {
      await requestRaw('put', '/lowCode/data/lc_price_rule_jxc/' + row.id, {
        price_value: num(row.price_value),
        start_date: row.start_date || null,
        end_date: row.end_date || null,
        rule_status: row.rule_status
      });
      done.push(row);
    }
  } catch (e) {
    ElMessage.error('提交中断：已写 ' + done.length + ' 条，' + (e && e.message ? e.message : '网络异常'));
  }
  if (done.length) {
    const back = await safeCall(SVC.recheck, { ids: done.map((r) => r.id).join(',') });
    const map = {}
    ;(back.rows || []).forEach((r) => {
      map[String(r.id)] = r;
    });
    compareRows.value = done.map((row) => {
      const hit = map[row.id];
      const after = hit ? num(hit.price_value) : num(row.price_value);
      return {
        id: row.id,
        price_level: row.price_level,
        price_type: row.price_type,
        before: num(row.orig_price),
        after,
        diff: Math.round((after - num(row.orig_price)) * 100) / 100,
        rule_status: row.rule_status,
        mismatch: hit ? Math.abs(after - num(row.price_value)) > 0.0001 : true
      }
    });
    done.forEach((row) => {
      row.orig_price = num(row.price_value);
      row.orig_start = row.start_date;
      row.orig_end = row.end_date;
      row.orig_status = row.rule_status;
      row.dirty = false;
    });
    rightTab.value = 'cmp';
    const bad = compareRows.value.filter((c) => c.mismatch).length;
    if (bad) ElMessage.warning('已提交 ' + done.length + ' 条，回读一致 ' + (done.length - bad) + ' 条');
    else ElMessage.success('已提交 ' + done.length + ' 条调价，回读一致');
  }
  submitting.value = false;
}

/* ---------- 第 3 栏：客户影响面 + 对比 ---------- */
const customers = ref([]);
const settleMap = ref({});
const custLoading = ref(false);
const custError = ref('');
const custTotal = ref(0);
const curLevel = ref('');
const rightTab = ref('cust');
const compareRows = ref([]);
const custBody = ref(null);

const curRule = computed(() => rules.value.find((r) => r.id === curRuleId.value) || null);
const curLevelLabel = computed(() => (curRule.value ? '按 ' + curRule.value.price_level + ' 取客户' : '未选规则'));
const consistentCount = computed(() => compareRows.value.filter((c) => !c.mismatch).length);

async function loadCustomers(ruleId) {
  seq3 += 1;
  const token = seq3;
  custLoading.value = true;
  custError.value = '';
  customers.value = [];
  custTotal.value = 0;
  curLevel.value = '';
  const res = await safeCall(SVC.customer, { ruleId });
  if (token !== seq3) return
  custLoading.value = false;
  if (res.error) {
    custError.value = res.error;
    return
  }
  customers.value = (res.rows || []).map((c) => ({
    id: String(c.id),
    customer_name: String(c.customer_name || ''),
    customer_code: String(c.customer_code || ''),
    price_level: String(c.price_level || ''),
    settle_type: String(c.settle_type || ''),
    rule_level: String(c.rule_level || '')
  }));
  custTotal.value = res.rows.length ? num(res.rows[0].total) : 0;
  curLevel.value = res.rows.length ? String(res.rows[0].rule_level || '') : '';
}

function settleLabel(id) {
  if (!id) return '—'
  return settleMap.value[String(id)] || '—'
}

async function loadDict() {
  const res = await safeCall(SVC.dict, {});
  const map = {}
  ;(res.rows || []).forEach((r) => {
    const label = String(r.label || '');
    if (r.id && label && label !== '结算方式分类') map[String(r.id)] = label;
  });
  settleMap.value = map;
}

function reloadCustomers() {
  if (curRuleId.value) loadCustomers(curRuleId.value);
}

function exportCompare() {
  if (!compareRows.value.length) {
    ElMessage.warning('尚未提交本次调价，无可导出内容');
    return
  }
  const head = ['商品', '规则ID', '价格等级', '价格类型', '改前单价', '改后单价', '差额', '规则状态', '回读'];
  const lines = [head.join(',')];
  compareRows.value.forEach((c) => {
    const cells = [
      '"' + String(curProductName.value || '').replace(/"/g, '""') + '"',
      c.id,
      c.price_level,
      c.price_type,
      num(c.before).toFixed(2),
      num(c.after).toFixed(2),
      signed(c.diff),
      c.rule_status,
      c.mismatch ? '不一致' : '一致'
    ];
    lines.push(cells.join(','));
  });
  const csv = lines.join('\r\n');
  const name = '价格等级调价台-' + (curProductName.value || '本次调价') + '-' + stamp() + '.csv';
  window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
  ElMessage.success('已导出 ' + compareRows.value.length + ' 条调价记录');
}

function scrollActive(cls) {
  nextTick(() => {
    const host = document.querySelector('.' + cls + ' .is-active');
    if (host && host.scrollIntoView) host.scrollIntoView({ block: 'nearest' });
  });
}

onMounted(() => {
  loadDict();
  loadProducts();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "pad-col__title" }, "商品", -1)),
          createElementVNode("span", _hoisted_5, toDisplayString(filteredProducts.value.length) + " 个", 1),
          createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(dataTime.value || '加载中'), 1),
          createElementVNode("button", {
            type: "button",
            class: "pad-btn pad-btn--ghost",
            disabled: prodLoading.value,
            onClick: loadProducts
          }, toDisplayString(prodLoading.value ? '刷新中' : '刷新'), 9, _hoisted_7)
        ]),
        createElementVNode("div", _hoisted_8, [
          createVNode(_component_el_input, {
            modelValue: prodKw.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((prodKw).value = $event)),
            size: "small",
            clearable: "",
            placeholder: "搜索商品名称或编码"
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          ref_key: "prodBody",
          ref: prodBody,
          class: "pad-col__body",
          tabindex: "0",
          onKeydown: onProdKey
        }, [
          (prodLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_9, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: 'ps' + n,
                    class: "pad-skel__row"
                  })
                }), 64))
              ]))
            : (prodError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_10, [
                  createElementVNode("p", null, "商品加载失败：" + toDisplayString(prodError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "pad-btn pad-btn--ghost",
                    onClick: loadProducts
                  }, "重试")
                ]))
              : (!pagedProducts.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_11, [
                    createElementVNode("p", null, toDisplayString(prodKw.value ? '没有匹配的商品' : '暂无在售商品'), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "pad-btn pad-btn--ghost",
                      onClick: _cache[1] || (_cache[1] = $event => (prodKw.value = ''))
                    }, "清除搜索")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pagedProducts.value, (item) => {
                    return (openBlock(), createElementBlock("button", {
                      key: item.id,
                      type: "button",
                      class: normalizeClass(["pad-card", { 'is-active': item.id === curProductId.value, 'is-off': !item.rule_count }]),
                      "aria-selected": item.id === curProductId.value ? 'true' : 'false',
                      onClick: $event => (pickProduct(item))
                    }, [
                      createElementVNode("span", _hoisted_13, [
                        createElementVNode("span", {
                          class: "pad-card__name",
                          title: item.product_name
                        }, toDisplayString(item.product_name), 9, _hoisted_14),
                        createElementVNode("span", {
                          class: normalizeClass(["pad-card__num", { 'is-zero': !item.rule_count }])
                        }, toDisplayString(item.rule_count || 0), 3)
                      ]),
                      createElementVNode("span", _hoisted_15, [
                        createElementVNode("span", _hoisted_16, toDisplayString(item.product_code), 1),
                        createElementVNode("span", _hoisted_17, toDisplayString(item.product_spec || '—'), 1)
                      ])
                    ], 10, _hoisted_12))
                  }), 128))
        ], 544),
        createElementVNode("div", _hoisted_18, [
          createVNode(_component_el_pagination, {
            "current-page": pageNo.value,
            "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((pageNo).value = $event)),
            "page-size": PAGE_SIZE,
            total: filteredProducts.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "pad-col__title" }, "价格规则", -1)),
          createElementVNode("span", _hoisted_21, toDisplayString(rules.value.length) + " 条", 1),
          createElementVNode("span", {
            class: "pad-col__time",
            title: curProductName.value
          }, toDisplayString(curProductName.value || '未选商品'), 9, _hoisted_22)
        ]),
        createElementVNode("div", _hoisted_23, [
          createElementVNode("div", _hoisted_24, [
            createVNode(_component_el_select, {
              modelValue: batchMode.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((batchMode).value = $event)),
              size: "small",
              class: "pad-tool__mode"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "按比例 %",
                  value: "percent"
                }),
                createVNode(_component_el_option, {
                  label: "按定额 ¥",
                  value: "amount"
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input_number, {
              modelValue: batchValue.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((batchValue).value = $event)),
              size: "small",
              step: batchMode.value === 'percent' ? 1 : 0.5,
              precision: 2,
              controls: false,
              class: "pad-tool__num"
            }, null, 8, ["modelValue", "step"]),
            createElementVNode("button", {
              type: "button",
              class: "pad-btn pad-btn--primary",
              disabled: !checkedIds.value.length,
              onClick: applyBatch
            }, " 批量应用 ", 8, _hoisted_25)
          ]),
          createElementVNode("div", _hoisted_26, [
            createVNode(_component_el_date_picker, {
              modelValue: batchStart.value,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((batchStart).value = $event)),
              type: "date",
              size: "small",
              "value-format": "YYYY-MM-DD",
              placeholder: "生效起",
              class: "pad-tool__date"
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_date_picker, {
              modelValue: batchEnd.value,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((batchEnd).value = $event)),
              type: "date",
              size: "small",
              "value-format": "YYYY-MM-DD",
              placeholder: "生效止",
              class: "pad-tool__date"
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              type: "button",
              class: "pad-btn pad-btn--ghost",
              disabled: !checkedIds.value.length,
              onClick: applyDates
            }, " 批量设生效期 ", 8, _hoisted_27)
          ]),
          createElementVNode("div", _hoisted_28, [
            createElementVNode("span", _hoisted_29, [
              createTextVNode("已勾选 " + toDisplayString(checkedIds.value.length) + " 条 · 待提交 ", 1),
              createElementVNode("b", null, toDisplayString(changedCount.value), 1),
              _cache[11] || (_cache[11] = createTextVNode(" 条", -1))
            ]),
            createElementVNode("button", {
              type: "button",
              class: "pad-btn pad-btn--ghost",
              disabled: !checkedIds.value.length,
              onClick: toggleAll
            }, toDisplayString(allChecked.value ? '取消全选' : '全选本商品'), 9, _hoisted_30),
            createElementVNode("button", {
              type: "button",
              class: "pad-btn pad-btn--primary",
              disabled: !changedCount.value || submitting.value,
              onClick: submitAdjust
            }, toDisplayString(submitting.value ? '提交中…' : '提交调价'), 9, _hoisted_31)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "ruleBody",
          ref: ruleBody,
          class: "pad-col__body pad-col__body--rule",
          tabindex: "0",
          onKeydown: onRuleKey
        }, [
          (ruleLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: 'rs' + n,
                    class: "pad-skel__row"
                  })
                }), 64))
              ]))
            : (ruleError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  createElementVNode("p", null, "价格规则加载失败：" + toDisplayString(ruleError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "pad-btn pad-btn--ghost",
                    onClick: reloadRules
                  }, "重试")
                ]))
              : (!rules.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    _cache[12] || (_cache[12] = createElementVNode("p", null, "该商品暂无价格规则", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "pad-btn pad-btn--ghost",
                      onClick: reloadRules
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    _cache[13] || (_cache[13] = createElementVNode("div", { class: "pad-rulehead" }, [
                      createElementVNode("span"),
                      createElementVNode("span", null, "等级 / 类型"),
                      createElementVNode("span", { class: "is-right" }, "单价"),
                      createElementVNode("span", { class: "is-right" }, "最低成交价")
                    ], -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(rules.value, (row) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.id,
                        class: normalizeClass(["pad-rule", { 'is-active': row.id === curRuleId.value, 'is-dirty': row.dirty, 'is-err': !!row.err, 'is-dead': row.rule_status === '失效' }]),
                        onClick: $event => (pickRule(row))
                      }, [
                        createElementVNode("label", {
                          class: "pad-rule__box",
                          onClick: _cache[7] || (_cache[7] = withModifiers(() => {}, ["stop"]))
                        }, [
                          createElementVNode("input", {
                            type: "checkbox",
                            value: row.id,
                            checked: checkedIds.value.includes(row.id),
                            onChange: $event => (toggleCheck(row.id))
                          }, null, 40, _hoisted_36)
                        ]),
                        createElementVNode("div", _hoisted_37, [
                          createElementVNode("span", _hoisted_38, toDisplayString(row.price_level), 1),
                          createElementVNode("span", _hoisted_39, toDisplayString(row.price_type), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["pad-rule__status", row.rule_status === '生效' ? 'is-on' : 'is-off'])
                          }, toDisplayString(row.rule_status), 3),
                          createElementVNode("span", {
                            class: "pad-rule__cust",
                            title: row.customer_name
                          }, toDisplayString(row.customer_name || '等级价 · 全等级客户'), 9, _hoisted_40)
                        ]),
                        createVNode(_component_el_input_number, {
                          modelValue: row.price_value,
                          "onUpdate:modelValue": $event => ((row.price_value) = $event),
                          size: "small",
                          precision: 2,
                          step: 1,
                          controls: false,
                          class: "pad-rule__price",
                          onChange: $event => (onPriceChange(row))
                        }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"]),
                        createElementVNode("span", {
                          class: "pad-rule__floor",
                          title: '最低成交价 ' + money(row.floor_price)
                        }, toDisplayString(money(row.floor_price)), 9, _hoisted_41),
                        createElementVNode("div", _hoisted_42, [
                          createElementVNode("span", null, toDisplayString(row.start_date || '—') + " ~ " + toDisplayString(row.end_date || '长期'), 1),
                          (row.dirty)
                            ? (openBlock(), createElementBlock("span", _hoisted_43, "改前 " + toDisplayString(money(row.orig_price)), 1))
                            : createCommentVNode("", true)
                        ]),
                        (row.err)
                          ? (openBlock(), createElementBlock("p", _hoisted_44, toDisplayString(row.err), 1))
                          : createCommentVNode("", true)
                      ], 10, _hoisted_35))
                    }), 128))
                  ], 64))
        ], 544)
      ]),
      createElementVNode("section", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "pad-col__title" }, "调价影响面", -1)),
          createElementVNode("span", _hoisted_47, toDisplayString(custTotal.value) + " 客户", 1),
          createElementVNode("span", _hoisted_48, toDisplayString(curLevelLabel.value), 1),
          createElementVNode("button", {
            type: "button",
            class: "pad-btn pad-btn--ghost",
            disabled: !curRuleId.value,
            onClick: exportCompare
          }, "导出对比", 8, _hoisted_49)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: rightTab.value,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((rightTab).value = $event)),
          class: "pad-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "受影响客户",
              name: "cust"
            }, {
              default: withCtx(() => [
                createElementVNode("div", {
                  ref_key: "custBody",
                  ref: custBody,
                  class: "pad-col__body pad-col__body--tab"
                }, [
                  (custLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_50, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                          return createElementVNode("i", {
                            key: 'cs' + n,
                            class: "pad-skel__row"
                          })
                        }), 64))
                      ]))
                    : (custError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, [
                          createElementVNode("p", null, "受影响客户加载失败：" + toDisplayString(custError.value), 1),
                          createElementVNode("button", {
                            type: "button",
                            class: "pad-btn pad-btn--ghost",
                            onClick: reloadCustomers
                          }, "重试")
                        ]))
                      : (!customers.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_52, [
                            _cache[15] || (_cache[15] = createElementVNode("p", null, "该规则未覆盖任何客户", -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "pad-btn pad-btn--ghost",
                              onClick: reloadCustomers
                            }, "刷新")
                          ]))
                        : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                            _cache[16] || (_cache[16] = createElementVNode("div", { class: "pad-dhead" }, [
                              createElementVNode("span", null, "客户名称"),
                              createElementVNode("span", null, "编码"),
                              createElementVNode("span", null, "价格等级"),
                              createElementVNode("span", null, "结算方式")
                            ], -1)),
                            (openBlock(true), createElementBlock(Fragment, null, renderList(customers.value, (c) => {
                              return (openBlock(), createElementBlock("div", {
                                key: c.id,
                                class: "pad-drow"
                              }, [
                                createElementVNode("span", {
                                  class: "pad-drow__main",
                                  title: c.customer_name
                                }, toDisplayString(c.customer_name), 9, _hoisted_53),
                                createElementVNode("span", _hoisted_54, toDisplayString(c.customer_code), 1),
                                createElementVNode("span", _hoisted_55, toDisplayString(c.price_level), 1),
                                createElementVNode("span", {
                                  class: "pad-drow__muted",
                                  title: settleLabel(c.settle_type)
                                }, toDisplayString(settleLabel(c.settle_type)), 9, _hoisted_56)
                              ]))
                            }), 128))
                          ], 64))
                ], 512)
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: '本次调价对比（' + compareRows.value.length + '）',
              name: "cmp"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_57, [
                  (!compareRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_58, [...(_cache[17] || (_cache[17] = [
                        createElementVNode("p", null, "尚未提交本次调价", -1),
                        createElementVNode("span", { class: "pad-state__hint" }, "勾选规则行 → 批量改价 → 提交后在此成对查看改前与改后单价", -1)
                      ]))]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        _cache[19] || (_cache[19] = createElementVNode("div", { class: "pad-dhead pad-dhead--cmp" }, [
                          createElementVNode("span", null, "等级 / 类型"),
                          createElementVNode("span", { class: "is-right" }, "改前"),
                          createElementVNode("span", { class: "is-right" }, "改后"),
                          createElementVNode("span", { class: "is-right" }, "差额"),
                          createElementVNode("span", null, "状态")
                        ], -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(compareRows.value, (c) => {
                          return (openBlock(), createElementBlock("div", {
                            key: c.id,
                            class: normalizeClass(["pad-drow pad-drow--cmp", { 'is-warn': c.mismatch }])
                          }, [
                            createElementVNode("span", _hoisted_59, toDisplayString(c.price_level) + " · " + toDisplayString(c.price_type), 1),
                            createElementVNode("span", _hoisted_60, toDisplayString(money(c.before)), 1),
                            createElementVNode("span", _hoisted_61, toDisplayString(money(c.after)), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["is-right", c.diff > 0 ? 'is-up' : 'is-down'])
                            }, toDisplayString(signed(c.diff)), 3),
                            createElementVNode("span", _hoisted_62, toDisplayString(c.mismatch ? '回读不一致' : c.rule_status), 1)
                          ], 2))
                        }), 128)),
                        createElementVNode("p", _hoisted_63, [
                          _cache[18] || (_cache[18] = createTextVNode("本次共提交 ", -1)),
                          createElementVNode("b", null, toDisplayString(compareRows.value.length), 1),
                          createTextVNode(" 条，回读一致 " + toDisplayString(consistentCount.value) + " 条", 1)
                        ])
                      ], 64))
                ])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-059f8f3e"]]);

export { Page, Page as default };
