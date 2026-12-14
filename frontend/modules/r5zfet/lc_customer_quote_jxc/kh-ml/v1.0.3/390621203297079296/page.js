const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, normalizeStyle, createCommentVNode, createVNode, withKeys, withModifiers, withCtx  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "km-page fp-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = {
  class: "km-kpi",
  "aria-label": "商品目录与专属报价指标条"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "km-chip-label" };
const _hoisted_5 = { class: "km-chip-value" };
const _hoisted_6 = { class: "km-meta" };
const _hoisted_7 = { class: "km-meta" };
const _hoisted_8 = { class: "km-meta" };
const _hoisted_9 = { class: "km-meta" };
const _hoisted_10 = {
  class: "km-ratio",
  "aria-hidden": "true"
};
const _hoisted_11 = { class: "km-asof" };
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "km-desk" };
const _hoisted_14 = {
  class: "km-col km-col--main",
  "aria-label": "价格等级树与报价单列表"
};
const _hoisted_15 = { class: "km-col-head" };
const _hoisted_16 = { class: "km-col-sub" };
const _hoisted_17 = {
  class: "km-tree",
  role: "tree"
};
const _hoisted_18 = ["onMouseenter", "onClick"];
const _hoisted_19 = { class: "km-node-name" };
const _hoisted_20 = {
  key: 0,
  class: "km-mine-tag"
};
const _hoisted_21 = { class: "km-node-cnt" };
const _hoisted_22 = { title: "客户数" };
const _hoisted_23 = {
  title: "生效报价",
  class: "is-quote"
};
const _hoisted_24 = {
  title: "生效规则",
  class: "is-rule"
};
const _hoisted_25 = { class: "km-col-head km-col-head--list" };
const _hoisted_26 = { class: "km-col-sub" };
const _hoisted_27 = {
  key: 0,
  class: "km-skeleton"
};
const _hoisted_28 = {
  key: 1,
  class: "km-empty"
};
const _hoisted_29 = ["onMouseenter", "onClick"];
const _hoisted_30 = { class: "km-quote-top" };
const _hoisted_31 = { class: "km-quote-no" };
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "km-quote-line" };
const _hoisted_34 = { class: "km-quote-line km-quote-sub" };
const _hoisted_35 = { class: "km-pager" };
const _hoisted_36 = {
  class: "km-col km-col--detail",
  "aria-label": "商品与专属价清单"
};
const _hoisted_37 = { class: "km-col-head" };
const _hoisted_38 = { class: "km-col-sub" };
const _hoisted_39 = { class: "km-tabs-wrap" };
const _hoisted_40 = { class: "km-toolbar" };
const _hoisted_41 = ["disabled"];
const _hoisted_42 = { class: "km-table-wrap" };
const _hoisted_43 = { class: "km-price" };
const _hoisted_44 = { class: "km-foot" };
const _hoisted_45 = { class: "km-foot-hint" };
const _hoisted_46 = {
  class: "km-cart-bar",
  "aria-label": "已选清单汇总"
};
const _hoisted_47 = { class: "km-cart-badge" };
const _hoisted_48 = { class: "km-cart-text" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = ["disabled"];
const _hoisted_51 = { class: "km-drawer-body" };
const _hoisted_52 = ["onClick"];
const _hoisted_53 = { class: "km-drawer-sum" };
const _hoisted_54 = { class: "km-drawer-actions" };
const _hoisted_55 = ["disabled"];
const _hoisted_56 = { class: "km-confirm-line" };
const _hoisted_57 = ["disabled"];
const _hoisted_58 = {
  key: 0,
  class: "km-tip"
};
const URL_KPI = '/api/lc/data-service/khml_kpi';
const URL_LEVELS = '/api/lc/data-service/khml_levels';
const URL_CUSTOMERS = '/api/lc/data-service/khml_customers';
const URL_QUOTES = '/api/lc/data-service/khml_quotes';
const URL_RULES = '/api/lc/data-service/khml_rules';
const URL_PRODUCTS = '/api/lc/data-service/khml_products';

const CART_KEY = 'khml_cart_v1';
const HANDOFF_KEY = 'khml_handoff_v1';

const pageSize = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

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


const kpi = ref({});
const levels = ref([]);
const customers = ref([]);
const quotes = ref([]);
const rules = ref([]);
const products = ref([]);

const booting = ref(true);
const quoteLoading = ref(false);
const level = ref('');
const quote = ref(null);
const statusFilter = ref('');
const keyword = ref('');
const ruleKeyword = ref('');
const ptype = ref('');
const tab = ref('cur');

const quotePage = ref(1);
const rulePage = ref(1);
const selIds = ref([]);
const qtyMap = ref({});
const hoverLevel = ref('');
const hoverQuote = ref('');

const cart = ref([]);
const drawerVisible = ref(false);
const detailVisible = ref(false);
const confirmVisible = ref(false);
const detailQuote = ref({});

const tip = ref('');
let tipTimer = null;
let quoteSeq = 0;

function say(msg) {
  tip.value = msg;
  if (tipTimer) clearTimeout(tipTimer);
  tipTimer = setTimeout(() => { tip.value = ''; }, 2600);
}

function pickRows(res) {
  const d = res && res.data !== undefined ? res.data : res;
  if (!d) return []
  if (Array.isArray(d)) return d
  if (Array.isArray(d.rows)) return d.rows
  if (Array.isArray(d.list)) return d.list
  if (d.data && Array.isArray(d.data.rows)) return d.data.rows
  return []
}

async function svc(url, body) {
  const res = await request({ url, method: 'post', data: Object.assign({ page: 1, perPage: 500 }, {}) });
  return pickRows(res)
}

const mine = computed(() => customers.value[0] || {});
const levelNodes = computed(() => levels.value);
const allActiveRules = computed(() => rules.value.filter((r) => r.rule_status === '生效'));
const rulesOfLevel = computed(() => rules.value.filter((r) => r.price_level === level.value));
const curRules = computed(() => rulesOfLevel.value.filter((r) => r.rule_status === '生效'));

const quotesOfLevel = computed(() => {
  const list = quotes.value.filter((q) => q.price_level === level.value);
  if (!statusFilter.value) return list
  return list.filter((q) => q.order_flag === statusFilter.value)
});

const filteredQuotes = computed(() => {
  const kw = keyword.value.trim();
  if (!kw) return quotesOfLevel.value
  return quotesOfLevel.value.filter(
    (q) => String(q.quote_no).indexOf(kw) >= 0 || String(q.customer_name).indexOf(kw) >= 0
  )
});

const pagedQuotes = computed(() => {
  const s = (quotePage.value - 1) * pageSize;
  return filteredQuotes.value.slice(s, s + pageSize)
});

const baseRules = computed(() => (tab.value === 'cur' ? curRules.value : allActiveRules.value));

const visibleRules = computed(() => {
  let list = baseRules.value;
  if (ptype.value) list = list.filter((r) => r.price_type === ptype.value);
  const kw = ruleKeyword.value.trim();
  if (kw) {
    list = list.filter((r) => {
      const p = productOf(r);
      return String(p.product_code).indexOf(kw) >= 0 || String(p.product_name).indexOf(kw) >= 0
    });
  }
  return list
});

const pagedRules = computed(() => {
  const s = (rulePage.value - 1) * pageSize;
  return visibleRules.value.slice(s, s + pageSize)
});

const detailRules = computed(() => rules.value.filter((r) => r.price_level === detailQuote.value.price_level && r.rule_status === '生效'));

const cartQty = computed(() => cart.value.reduce((a, b) => a + (Number(b.qty) || 0), 0));
const cartAmount = computed(() => cart.value.reduce((a, b) => a + lineAmount(b), 0));

const kpiCards = computed(() => [
  { key: 'q', label: '报价单', value: kpi.value.quote_cnt || 0, tone: 'blue', filter: '' },
  { key: 'a', label: '生效', value: kpi.value.active_quote || 0, tone: 'green', filter: '可下单' },
  { key: 'd', label: '失效', value: kpi.value.dead_quote || 0, tone: 'red', filter: '失效' },
  { key: 'p', label: '未生效', value: kpi.value.pending_quote || 0, tone: 'orange', filter: '未生效' }
]);

function num(v) {
  const n = Number(v);
  return isNaN(n) ? 0 : n
}

function money(v) {
  return num(v).toFixed(2)
}

function flagTone(flag) {
  if (flag === '可下单' || flag === '可加购') return 'green'
  if (flag === '未生效') return 'orange'
  if (flag === '失效') return 'red'
  return 'grey'
}

function typeTone(t) {
  if (t === '等级价') return 'blue'
  if (t === '专属价') return 'purple'
  if (t === '下限价') return 'orange'
  return 'grey'
}

function typeCount(t) {
  return allActiveRules.value.filter((r) => r.price_type === t).length
}

function productOf(rule) {
  const pool = products.value;
  if (!pool.length) return { product_code: '', product_name: '', product_spec: '', unit_name: '' }
  const lr = num(rule.level_rank) || 1;
  const inLevel = rulesOfLevel.value;
  let idx = inLevel.findIndex((r) => String(r.rule_id) === String(rule.rule_id));
  if (idx < 0) idx = 0;
  const pos = ((lr - 1) * 6 + idx) % pool.length;
  return pool[pos] || pool[0]
}

function toggleStatus(f) {
  statusFilter.value = statusFilter.value === f ? '' : f;
  quotePage.value = 1;
  if (!pagedQuotes.value.length) quote.value = null;
}

function resetFilter() {
  statusFilter.value = '';
  keyword.value = '';
  quotePage.value = 1;
  say('已清空筛选');
}

async function loadLevels() {
  const [lv, cu] = await Promise.all([svc(URL_LEVELS), svc(URL_CUSTOMERS)]);
  levels.value = lv;
  customers.value = cu;
}

async function reloadQuotes() {
  const seq = ++quoteSeq;
  quoteLoading.value = true;
  try {
    const rs = await svc(URL_QUOTES);
    if (seq !== quoteSeq) return
    quotes.value = rs;
  } catch (e) {
    if (seq === quoteSeq) say('报价单没有取到，可点刷新重试');
  } finally {
    if (seq === quoteSeq) quoteLoading.value = false;
  }
}

function firstOrderable() {
  const list = quotes.value.filter((q) => q.price_level === level.value && q.order_flag === '可下单');
  return list[0] || null
}

async function selectLevel(lv) {
  if (lv.price_level === '未定级' && num(lv.cust_cnt) === 0) {
    say('当前没有未定级客户；客户未定级时会落在这个节点');
    return
  }
  level.value = lv.price_level;
  quote.value = null;
  selIds.value = [];
  quotePage.value = 1;
  rulePage.value = 1;
  await reloadQuotes();
  quote.value = firstOrderable();
}

function selectQuote(q) {
  if (q.order_flag === '失效') {
    say('该报价单已失效，不可下单');
    return
  }
  if (q.order_flag === '未生效') {
    say('该报价单还未到生效起始日，暂不可下单');
    return
  }
  quote.value = q;
  selIds.value = [];
  rulePage.value = 1;
}

function moveQuote(step) {
  const list = filteredQuotes.value;
  const i = list.findIndex((q) => quote.value && q.quote_id === quote.value.quote_id);
  const next = list[Math.min(Math.max(i + step, 0), list.length - 1)];
  if (next) selectQuote(next);
}

function onTabChange() {
  rulePage.value = 1;
  selIds.value = [];
}

function toggleSel(row) {
  if (row.add_flag !== '可加购') {
    say('该行' + row.add_flag + '，不可加购');
    return
  }
  const id = String(row.rule_id);
  const i = selIds.value.indexOf(id);
  if (i >= 0) selIds.value.splice(i, 1);
  else {
    selIds.value.push(id);
    if (qtyMap.value[id] === undefined) qtyMap.value[id] = 1;
  }
}

function normalizeQty(row) {
  const id = String(row.rule_id);
  const raw = qtyMap.value[id];
  const n = Number(raw);
  if (!raw || isNaN(n) || n < 1 || n > 99 || Math.floor(n) !== n) {
    qtyMap.value[id] = 1;
    say('数量需在 1～99 之间');
  }
}

function lineAmount(row) {
  return num(row.price_value) * num(row.qty)
}

function addSelected() {
  if (!selIds.value.length) {
    say('先勾选要加购的商品行');
    return
  }
  let added = 0;
  selIds.value.forEach((id) => {
    const rule = rules.value.find((r) => String(r.rule_id) === id);
    if (!rule || rule.add_flag !== '可加购') return
    let qty = Number(qtyMap.value[id]);
    if (!qty || isNaN(qty) || qty < 1 || qty > 99) {
      say('数量需在 1～99 之间，已跳过');
      return
    }
    qty = Math.floor(qty);
    const p = productOf(rule);
    const line = cart.value.find((c) => String(c.rule_id) === id);
    if (line) line.qty = Math.min(99, num(line.qty) + qty);
    else {
      cart.value.push({
        rule_id: id,
        product_id: p.product_id,
        product_code: p.product_code,
        product_name: p.product_name,
        price_type: rule.price_type,
        price_value: num(rule.price_value),
        floor_price: num(rule.floor_price),
        qty: qty
      });
    }
    added += 1;
  });
  if (added) {
    selIds.value = [];
    persistCart();
    drawerVisible.value = true;
    say('已加入清单 ' + added + ' 行，共 ' + cart.value.length + ' 行');
  }
}

function normalizeLine(row) {
  let n = Number(row.qty);
  if (!row.qty || isNaN(n) || n < 1 || n > 99 || Math.floor(n) !== n) {
    row.qty = 1;
    say('数量需在 1～99 之间');
  } else {
    row.qty = Math.floor(n);
  }
  persistCart();
}

function removeLine(row) {
  const i = cart.value.findIndex((c) => String(c.rule_id) === String(row.rule_id));
  if (i >= 0) cart.value.splice(i, 1);
  persistCart();
}

function clearCart() {
  cart.value = [];
  persistCart();
  say('清单已清空');
}

function persistCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart.value));
  } catch (e) {
    /* 本地存储不可用时清单仅存在内存 */
  }
}

function restoreCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return false
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || !arr.length) return false
    cart.value = arr;
    return true
  } catch (e) {
    return false
  }
}

function onDetail(q) {
  if (!q) return
  if (q.order_flag === '失效') {
    say('该报价单已失效，明细仅供查看');
  }
  openDetail(q);
}

function openDetail(q) {
  if (!q) return
  detailQuote.value = q;
  detailVisible.value = true;
}

function exportCsv() {
  const rows = visibleRules.value;
  if (!rows.length) {
    say('当前没有可导出的行');
    return
  }
  const head = ['商品编码', '商品名称', '价格类型', '专属价', '下限价'];
  const cell = (v) => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"';
  const body = rows.map((r) => {
    const p = productOf(r);
    return [p.product_code, p.product_name, r.price_type, money(r.price_value), money(r.floor_price)].map(cell).join(',')
  });
  const csv = '\ufeff' + [head.map(cell).join(',')].concat(body).join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const d = new Date();
  const stamp = '' + d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2);
  a.href = url;
  a.download = '商品目录与专属报价_' + stamp + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  say('已导出 ' + rows.length + ' 行');
}

function goOrder() {
  if (!cart.value.length) {
    say('清单为空，先去选货');
    return
  }
  persistCart();
  try {
    sessionStorage.setItem(
      HANDOFF_KEY,
      JSON.stringify({
        from: 'kh-ml',
        level: level.value,
        quote_id: quote.value ? quote.value.quote_id : '',
        totalQty: cartQty.value,
        lines: cart.value
      })
    );
  } catch (e) {
    /* 快照失败时仍按 URL 参数跳转 */
  }
  confirmVisible.value = false;
  const boot = typeof window !== 'undefined' ? window.__DSH_BOOT__ : null;
  const app = (boot && boot.app) || 'r5zfet';
  window.location.href =
    '/app/' + app + '/dynamic/lc_customer_order_jxc/kh-dh?from=kh-ml&lines=' +
    cart.value.length + '&qty=' + cartQty.value;
}

async function reloadAll() {
  booting.value = true;
  try {
    const [k, rs, ps] = await Promise.all([
      svc(URL_KPI),
      svc(URL_RULES),
      svc(URL_PRODUCTS)
    ]);
    kpi.value = k[0] || {};
    rules.value = rs;
    products.value = ps;
    await loadLevels();
    if (!level.value) {
      const m = customers.value[0];
      level.value = m && m.price_level ? m.price_level : '一级价';
    }
    await reloadQuotes();
    if (!quote.value) quote.value = firstOrderable();
  } catch (e) {
    say('商品目录没有取到，可点刷新重试');
  } finally {
    booting.value = false;
  }
}

onMounted(async () => {
  await reloadAll();
  if (!restoreCart()) {
    const seed = curRules.value.slice(0, 3);
    if (seed.length) {
      cart.value = seed.map((r, i) => {
        const p = productOf(r);
        return {
          rule_id: String(r.rule_id),
          product_id: p.product_id,
          product_code: p.product_code,
          product_name: p.product_name,
          price_type: r.price_type,
          price_value: num(r.price_value),
          floor_price: num(r.floor_price),
          qty: (i + 1) * 2
        }
      });
      persistCart();
    }
  }
});

onBeforeUnmount(() => {
  if (tipTimer) clearTimeout(tipTimer);
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["km-chip", ['is-' + k.tone, { 'is-on': k.filter && statusFilter.value === k.filter }]]),
          onClick: $event => (k.filter ? toggleStatus(k.filter) : null)
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(k.label), 1),
          createElementVNode("strong", _hoisted_5, toDisplayString(k.value), 1)
        ], 10, _hoisted_3))
      }), 128)),
      _cache[27] || (_cache[27] = createElementVNode("span", { class: "km-divider" }, null, -1)),
      createElementVNode("span", _hoisted_6, [
        _cache[20] || (_cache[20] = createTextVNode("规则 ", -1)),
        createElementVNode("b", null, toDisplayString(kpi.value.rule_cnt || 0), 1),
        _cache[21] || (_cache[21] = createTextVNode("（生效 ", -1)),
        createElementVNode("b", null, toDisplayString(kpi.value.active_rule || 0), 1),
        _cache[22] || (_cache[22] = createTextVNode("）", -1))
      ]),
      createElementVNode("span", _hoisted_7, [
        _cache[23] || (_cache[23] = createTextVNode("客户 ", -1)),
        createElementVNode("b", null, toDisplayString(kpi.value.cust_cnt || 0), 1)
      ]),
      createElementVNode("span", _hoisted_8, [
        _cache[24] || (_cache[24] = createTextVNode("商品 ", -1)),
        createElementVNode("b", null, toDisplayString(kpi.value.prod_cnt || 0), 1)
      ]),
      createElementVNode("span", _hoisted_9, [
        _cache[25] || (_cache[25] = createTextVNode("价格区间 ", -1)),
        createElementVNode("b", null, toDisplayString(money(kpi.value.price_min)) + "～" + toDisplayString(money(kpi.value.price_max)), 1)
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("i", {
          class: "is-green",
          style: normalizeStyle({ flex: (Number(kpi.value.active_quote) || 1) })
        }, null, 4),
        createElementVNode("i", {
          class: "is-red",
          style: normalizeStyle({ flex: (Number(kpi.value.dead_quote) || 1) })
        }, null, 4),
        createElementVNode("i", {
          class: "is-orange",
          style: normalizeStyle({ flex: (Number(kpi.value.pending_quote) || 0.15) })
        }, null, 4)
      ]),
      createElementVNode("span", _hoisted_11, "数据截至 " + toDisplayString(kpi.value.anchor_time || '未取到'), 1),
      createElementVNode("button", {
        type: "button",
        class: "km-btn km-btn--plain",
        disabled: booting.value,
        onClick: reloadAll
      }, [...(_cache[26] || (_cache[26] = [
        createElementVNode("i", { class: "fa-solid fa-rotate" }, null, -1),
        createTextVNode(" 刷新 ", -1)
      ]))], 8, _hoisted_12)
    ]),
    createElementVNode("div", _hoisted_13, [
      createElementVNode("section", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "km-col-title" }, "价格等级", -1)),
          createElementVNode("span", _hoisted_16, "本人：" + toDisplayString(mine.value.price_level || '未定级'), 1)
        ]),
        createElementVNode("div", _hoisted_17, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(levelNodes.value, (lv) => {
            return (openBlock(), createElementBlock("button", {
              key: lv.price_level,
              type: "button",
              role: "treeitem",
              class: normalizeClass(["km-node", {
              'is-active': level.value === lv.price_level,
              'is-mine': lv.price_level === mine.value.price_level,
              'is-hover': hoverLevel.value === lv.price_level,
              'is-disabled': Number(lv.cust_cnt) === 0 && lv.price_level === '未定级'
            }]),
              onMouseenter: $event => (hoverLevel.value = lv.price_level),
              onMouseleave: _cache[0] || (_cache[0] = $event => (hoverLevel.value = '')),
              onClick: $event => (selectLevel(lv))
            }, [
              createElementVNode("span", _hoisted_19, [
                createTextVNode(toDisplayString(lv.price_level) + " ", 1),
                (lv.price_level === mine.value.price_level)
                  ? (openBlock(), createElementBlock("em", _hoisted_20, "本人"))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("span", _hoisted_21, [
                createElementVNode("i", _hoisted_22, toDisplayString(lv.cust_cnt), 1),
                createElementVNode("i", _hoisted_23, toDisplayString(lv.quote_cnt), 1),
                createElementVNode("i", _hoisted_24, toDisplayString(lv.rule_cnt), 1)
              ])
            ], 42, _hoisted_18))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_25, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "km-col-title" }, "报价单", -1)),
          createElementVNode("span", _hoisted_26, toDisplayString(filteredQuotes.value.length) + " / " + toDisplayString(quotes.value.length), 1),
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            class: "km-search",
            placeholder: "报价单号 / 客户",
            onInput: _cache[2] || (_cache[2] = $event => (quotePage.value = 1))
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          class: "km-list",
          tabindex: "0",
          onKeydown: [
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveQuote(-1)), ["prevent"]), ["up"])),
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (moveQuote(1)), ["prevent"]), ["down"]))
          ]
        }, [
          (quoteLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_27, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    class: "km-skeleton-row"
                  })
                }), 64))
              ]))
            : (!pagedQuotes.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_28, [
                  _cache[30] || (_cache[30] = createTextVNode(" 该档位没有可下单报价 ", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "km-btn km-btn--plain",
                    onClick: resetFilter
                  }, "清空筛选")
                ]))
              : (openBlock(true), createElementBlock(Fragment, { key: 2 }, renderList(pagedQuotes.value, (q) => {
                  return (openBlock(), createElementBlock("button", {
                    key: q.quote_id,
                    type: "button",
                    class: normalizeClass(["km-quote", {
              'is-active': quote.value && quote.value.quote_id === q.quote_id,
              'is-hover': hoverQuote.value === q.quote_id,
              'is-disabled': q.order_flag !== '可下单'
            }]),
                    onMouseenter: $event => (hoverQuote.value = q.quote_id),
                    onMouseleave: _cache[3] || (_cache[3] = $event => (hoverQuote.value = '')),
                    onClick: $event => (selectQuote(q))
                  }, [
                    createElementVNode("span", _hoisted_30, [
                      createElementVNode("b", _hoisted_31, toDisplayString(q.quote_no), 1),
                      createElementVNode("em", {
                        class: normalizeClass(["km-flag", 'is-' + flagTone(q.order_flag)])
                      }, toDisplayString(q.order_flag), 3),
                      createElementVNode("span", {
                        class: "km-link km-detail",
                        onClick: withModifiers($event => (onDetail(q)), ["stop"])
                      }, "明细", 8, _hoisted_32)
                    ]),
                    createElementVNode("span", _hoisted_33, toDisplayString(q.customer_name), 1),
                    createElementVNode("span", _hoisted_34, " 生效起 " + toDisplayString(q.start_date) + " · 规则 " + toDisplayString(q.rule_cnt) + " 条 ", 1)
                  ], 42, _hoisted_29))
                }), 128))
        ], 32),
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_pagination, {
            "current-page": quotePage.value,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((quotePage).value = $event)),
            "page-size": pageSize,
            total: filteredQuotes.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_36, [
        createElementVNode("div", _hoisted_37, [
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "km-col-title" }, "商品与专属价", -1)),
          createElementVNode("span", _hoisted_38, toDisplayString(quote.value ? quote.value.quote_no : '未选报价单') + " · " + toDisplayString(level.value) + " · 生效规则 " + toDisplayString(curRules.value.length) + " 条 ", 1)
        ]),
        createElementVNode("div", _hoisted_39, [
          createVNode(_component_el_tabs, {
            modelValue: tab.value,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((tab).value = $event)),
            class: "km-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                name: "cur",
                label: '本档位商品 ' + curRules.value.length
              }, null, 8, ["label"]),
              createVNode(_component_el_tab_pane, {
                name: "all",
                label: '全档位价目 ' + allActiveRules.value.length
              }, null, 8, ["label"])
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_40, [
            createVNode(_component_el_radio_group, {
              modelValue: ptype.value,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((ptype).value = $event)),
              size: "small",
              onChange: _cache[9] || (_cache[9] = $event => (rulePage.value = 1))
            }, {
              default: withCtx(() => [
                createVNode(_component_el_radio_button, { label: "" }, {
                  default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                    createTextVNode("全部", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "等级价" }, {
                  default: withCtx(() => [
                    createTextVNode("等级价 " + toDisplayString(typeCount('等级价')), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "专属价" }, {
                  default: withCtx(() => [
                    createTextVNode("专属价 " + toDisplayString(typeCount('专属价')), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_radio_button, { label: "下限价" }, {
                  default: withCtx(() => [
                    createTextVNode("下限价 " + toDisplayString(typeCount('下限价')), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: ruleKeyword.value,
              "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((ruleKeyword).value = $event)),
              size: "small",
              clearable: "",
              class: "km-search",
              placeholder: "商品编码 / 名称",
              onInput: _cache[11] || (_cache[11] = $event => (rulePage.value = 1))
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              type: "button",
              class: "km-btn km-btn--plain",
              disabled: !visibleRules.value.length,
              onClick: exportCsv
            }, [...(_cache[33] || (_cache[33] = [
              createElementVNode("i", { class: "fa-solid fa-download" }, null, -1),
              createTextVNode(" 导出报价商品 ", -1)
            ]))], 8, _hoisted_41),
            createElementVNode("button", {
              type: "button",
              class: "km-btn km-btn--primary",
              onClick: addSelected
            }, [...(_cache[34] || (_cache[34] = [
              createElementVNode("i", { class: "fa-solid fa-cart-plus" }, null, -1),
              createTextVNode(" 加入清单 ", -1)
            ]))])
          ])
        ]),
        createElementVNode("div", _hoisted_42, [
          createVNode(_component_el_table, {
            data: pagedRules.value,
            size: "small",
            border: "",
            class: "km-table",
            "empty-text": "该档位没有可加购规则"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                label: "选",
                width: "46",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_checkbox, {
                    "model-value": selIds.value.indexOf(String(row.rule_id)) >= 0,
                    disabled: row.add_flag !== '可加购',
                    onChange: $event => (toggleSel(row))
                  }, null, 8, ["model-value", "disabled", "onChange"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "商品编码",
                width: "128"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(productOf(row).product_code), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "商品名称",
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(productOf(row).product_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "规格",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(productOf(row).product_spec), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "价格类型",
                width: "92"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("em", {
                    class: normalizeClass(["km-tag", 'is-' + typeTone(row.price_type)])
                  }, toDisplayString(row.price_type), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "专属价",
                width: "96",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("b", _hoisted_43, toDisplayString(money(row.price_value)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "下限价",
                width: "96",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(money(row.floor_price)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "生效期",
                width: "176"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.start_date) + " ~ " + toDisplayString(row.end_date), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "数量",
                width: "96"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_input, {
                    modelValue: qtyMap.value[String(row.rule_id)],
                    "onUpdate:modelValue": $event => ((qtyMap.value[String(row.rule_id)]) = $event),
                    size: "small",
                    disabled: row.add_flag !== '可加购',
                    onBlur: $event => (normalizeQty(row))
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "disabled", "onBlur"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "86"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("em", {
                    class: normalizeClass(["km-flag", 'is-' + flagTone(row.add_flag)])
                  }, toDisplayString(row.add_flag), 3)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        createElementVNode("div", _hoisted_44, [
          createElementVNode("span", _hoisted_45, "已勾选 " + toDisplayString(selIds.value.length) + " 行 · 每页 " + toDisplayString(pageSize) + " 条", 1),
          createVNode(_component_el_pagination, {
            "current-page": rulePage.value,
            "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((rulePage).value = $event)),
            "page-size": pageSize,
            total: visibleRules.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_46, [
      createElementVNode("span", _hoisted_47, toDisplayString(cart.value.length), 1),
      createElementVNode("span", _hoisted_48, [
        _cache[35] || (_cache[35] = createTextVNode("已选 ", -1)),
        createElementVNode("b", null, toDisplayString(cart.value.length), 1),
        _cache[36] || (_cache[36] = createTextVNode(" 行 · 数量合计 ", -1)),
        createElementVNode("b", null, toDisplayString(cartQty.value), 1),
        _cache[37] || (_cache[37] = createTextVNode(" · 金额合计 ", -1)),
        createElementVNode("b", null, toDisplayString(money(cartAmount.value)), 1)
      ]),
      createElementVNode("button", {
        type: "button",
        class: "km-btn km-btn--plain",
        onClick: _cache[13] || (_cache[13] = $event => (drawerVisible.value = true))
      }, " 查看清单 "),
      createElementVNode("button", {
        type: "button",
        class: "km-btn km-btn--plain",
        disabled: !cart.value.length,
        onClick: clearCart
      }, " 清空 ", 8, _hoisted_49),
      createElementVNode("button", {
        type: "button",
        class: "km-btn km-btn--primary",
        disabled: !cart.value.length,
        onClick: _cache[14] || (_cache[14] = $event => (confirmVisible.value = true))
      }, " 去订货 ", 8, _hoisted_50)
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawerVisible.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((drawerVisible).value = $event)),
      title: "加购清单",
      size: "560px",
      class: "km-drawer"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_51, [
          createVNode(_component_el_table, {
            data: cart.value,
            size: "small",
            border: "",
            "empty-text": "清单还没有商品"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                label: "商品",
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.product_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "价格类型",
                width: "92"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("em", {
                    class: normalizeClass(["km-tag", 'is-' + typeTone(row.price_type)])
                  }, toDisplayString(row.price_type), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "专属价",
                width: "92",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(money(row.price_value)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "数量",
                width: "92"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_input, {
                    modelValue: row.qty,
                    "onUpdate:modelValue": $event => ((row.qty) = $event),
                    size: "small",
                    onBlur: $event => (normalizeLine(row))
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "小计",
                width: "100",
                align: "right"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(money(lineAmount(row))), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "72"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "km-link",
                    onClick: $event => (removeLine(row))
                  }, "移除", 8, _hoisted_52)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"]),
          createElementVNode("p", _hoisted_53, " 共 " + toDisplayString(cart.value.length) + " 行 · 数量 " + toDisplayString(cartQty.value) + " · 金额 " + toDisplayString(money(cartAmount.value)), 1),
          createElementVNode("div", _hoisted_54, [
            createElementVNode("button", {
              type: "button",
              class: "km-btn km-btn--plain",
              onClick: clearCart
            }, "清空清单"),
            createElementVNode("button", {
              type: "button",
              class: "km-btn km-btn--primary",
              disabled: !cart.value.length,
              onClick: _cache[15] || (_cache[15] = $event => (confirmVisible.value = true))
            }, " 去订货（第 1 步选货） ", 8, _hoisted_55)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailVisible.value,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((detailVisible).value = $event)),
      title: "报价明细",
      width: "720px",
      class: "km-dialog"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          border: "",
          size: "small",
          class: "km-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "报价单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailQuote.value.quote_no), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "客户" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailQuote.value.customer_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "价格等级" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailQuote.value.price_level), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "生效起" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailQuote.value.start_date), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "可下单" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailQuote.value.order_flag), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "生效规则" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detailRules.value.length) + " 条", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_table, {
          data: detailRules.value,
          size: "small",
          border: "",
          "max-height": "320",
          "empty-text": "该报价单没有可加购规则"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: "商品编码",
              width: "128"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(productOf(row).product_code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "商品名称",
              "min-width": "150"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(productOf(row).product_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "价格类型",
              width: "92"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.price_type), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "专属价",
              width: "96",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(money(row.price_value)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "下限价",
              width: "96",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(money(row.floor_price)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "状态",
              width: "86"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.add_flag), 1)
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
      modelValue: confirmVisible.value,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((confirmVisible).value = $event)),
      title: "去订货",
      width: "640px",
      class: "km-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "km-btn km-btn--plain",
          onClick: _cache[18] || (_cache[18] = $event => (confirmVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "km-btn km-btn--primary",
          disabled: !cart.value.length,
          onClick: goOrder
        }, " 去订货 ", 8, _hoisted_57)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_56, [
          _cache[38] || (_cache[38] = createTextVNode(" 将把 ", -1)),
          createElementVNode("b", null, toDisplayString(cart.value.length), 1),
          _cache[39] || (_cache[39] = createTextVNode(" 行、数量合计 ", -1)),
          createElementVNode("b", null, toDisplayString(cartQty.value), 1),
          _cache[40] || (_cache[40] = createTextVNode(" 带到「客户订货」第 1 步选货。 ", -1))
        ]),
        createVNode(_component_el_table, {
          data: cart.value,
          size: "small",
          border: "",
          "max-height": "260",
          "empty-text": "清单还没有商品"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: "商品名称",
              "min-width": "150"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.product_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "价格类型",
              width: "92"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.price_type), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "专属价",
              width: "92",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(money(row.price_value)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "数量",
              width: "82",
              align: "right"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(row.qty), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (tip.value)
      ? (openBlock(), createElementBlock("div", _hoisted_58, toDisplayString(tip.value), 1))
      : createCommentVNode("", true)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-59c06fa8"]]);

export { Page, Page as default };
