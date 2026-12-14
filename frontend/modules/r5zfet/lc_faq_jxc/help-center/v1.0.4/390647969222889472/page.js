const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, createTextVNode, createCommentVNode, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "hc-page fp-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "hc-desk" };
const _hoisted_3 = {
  class: "hc-col hc-left",
  "aria-label": "问答分类与列表"
};
const _hoisted_4 = {
  class: "hc-kpi",
  "aria-label": "问答运营指标"
};
const _hoisted_5 = ["disabled", "onClick"];
const _hoisted_6 = { class: "hc-metric-label" };
const _hoisted_7 = { class: "hc-metric-value" };
const _hoisted_8 = { class: "hc-asof" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "hc-search" };
const _hoisted_11 = {
  key: 0,
  class: "hc-hit"
};
const _hoisted_12 = {
  key: 1,
  class: "hc-hit is-filter"
};
const _hoisted_13 = { class: "hc-tab-num" };
const _hoisted_14 = {
  class: "hc-tree",
  role: "tree",
  "aria-label": "问答分类树"
};
const _hoisted_15 = ["aria-selected", "onClick"];
const _hoisted_16 = { class: "hc-node-name" };
const _hoisted_17 = { class: "hc-node-cnt" };
const _hoisted_18 = {
  class: "is-pub",
  title: "已发布"
};
const _hoisted_19 = {
  class: "is-all",
  title: "全部问答"
};
const _hoisted_20 = { class: "hc-listhead" };
const _hoisted_21 = { class: "hc-listsub" };
const _hoisted_22 = {
  key: 0,
  class: "hc-skeleton",
  "aria-label": "加载中"
};
const _hoisted_23 = {
  key: 1,
  class: "hc-state is-error"
};
const _hoisted_24 = {
  key: 2,
  class: "hc-state is-empty"
};
const _hoisted_25 = {
  key: 3,
  class: "hc-list",
  role: "list"
};
const _hoisted_26 = ["disabled", "onClick"];
const _hoisted_27 = { class: "hc-row-order" };
const _hoisted_28 = { class: "hc-row-main" };
const _hoisted_29 = { class: "hc-row-title" };
const _hoisted_30 = { class: "hc-row-sub" };
const _hoisted_31 = { class: "hc-pager" };
const _hoisted_32 = { class: "hc-tab-num" };
const _hoisted_33 = {
  key: 0,
  class: "hc-skeleton",
  "aria-label": "加载中"
};
const _hoisted_34 = {
  key: 1,
  class: "hc-state is-error"
};
const _hoisted_35 = {
  key: 2,
  class: "hc-state is-empty"
};
const _hoisted_36 = {
  key: 3,
  class: "hc-groups"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "hc-group-title" };
const _hoisted_39 = { class: "hc-group-cnt" };
const _hoisted_40 = {
  key: 0,
  class: "hc-group-body"
};
const _hoisted_41 = ["disabled", "onClick"];
const _hoisted_42 = { class: "hc-row-order" };
const _hoisted_43 = { class: "hc-row-main" };
const _hoisted_44 = { class: "hc-row-title" };
const _hoisted_45 = { class: "hc-row-sub" };
const _hoisted_46 = {
  key: 4,
  class: "hc-state is-empty"
};
const _hoisted_47 = {
  key: 5,
  class: "hc-list",
  role: "list"
};
const _hoisted_48 = ["disabled", "onClick"];
const _hoisted_49 = { class: "hc-row-order" };
const _hoisted_50 = { class: "hc-row-main" };
const _hoisted_51 = { class: "hc-row-title" };
const _hoisted_52 = { class: "hc-row-sub" };
const _hoisted_53 = { class: "hc-pager" };
const _hoisted_54 = {
  class: "hc-col hc-right",
  "aria-label": "答复详情"
};
const _hoisted_55 = { class: "hc-detail-head" };
const _hoisted_56 = { class: "hc-crumb" };
const _hoisted_57 = { class: "hc-head-actions" };
const _hoisted_58 = ["disabled"];
const _hoisted_59 = ["disabled"];
const _hoisted_60 = {
  key: 0,
  class: "hc-skeleton hc-skeleton--right",
  "aria-label": "加载中"
};
const _hoisted_61 = {
  key: 1,
  class: "hc-state is-error"
};
const _hoisted_62 = {
  key: 2,
  class: "hc-state is-empty hc-state--right"
};
const _hoisted_63 = { class: "hc-title-row" };
const _hoisted_64 = { class: "hc-detail-title" };
const _hoisted_65 = {
  key: 0,
  class: "hc-watermark"
};
const _hoisted_66 = { class: "hc-meta" };
const _hoisted_67 = { class: "hc-block" };
const _hoisted_68 = { class: "hc-question" };
const _hoisted_69 = { class: "hc-block" };
const _hoisted_70 = { class: "hc-answer" };
const _hoisted_71 = { class: "hc-block" };
const _hoisted_72 = { class: "hc-block-head" };
const _hoisted_73 = { class: "hc-related" };
const _hoisted_74 = ["onClick"];
const _hoisted_75 = { class: "hc-related-title" };
const _hoisted_76 = { class: "hc-related-meta" };
const _hoisted_77 = {
  key: 0,
  class: "hc-related-none"
};
const _hoisted_78 = { class: "hc-ticket-tip" };
const _hoisted_79 = { class: "hc-form-static" };
const _hoisted_80 = ["disabled"];
const _hoisted_81 = ["disabled", "onClick"];
const _hoisted_82 = { class: "hc-ops-foot" };
const URL_FAQ = '/api/lc/data-service/kf_faq_list';
const URL_KPI = '/api/lc/data-service/kf_faq_kpi';
const URL_ORDER = '/api/lc/data-service/kf_ticket_orders';
const T_TICKET = 'lc_aftersale_ticket_jxc';
const T_FAQ = 'lc_faq_jxc';

const PUBLISHED = '390641345015975936';
const OFFLINE = '390641345045336064';
const TICKET_PENDING = '390641330419798016';

const pageSize = 10;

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


const CATEGORIES = [
  { id: '390641344441356288', name: '订单与配送' },
  { id: '390641344474910720', name: '退换货' },
  { id: '390641344504270848', name: '商品与效期' },
  { id: '390641344529436672', name: '支付与发票' },
  { id: '390641344567185408', name: '账户与登录' },
  { id: '390641344592351232', name: '售后流程' }
];
const PROBLEM_TYPES = [
  { id: '390641329803235328', name: '价格' },
  { id: '390641329836789760', name: '发货' },
  { id: '390641329866149888', name: '数量' },
  { id: '390641329903898624', name: '质量' },
  { id: '390641329941647360', name: '对账差异' },
  { id: '390641329975201792', name: '其他' }
];
const CATEGORY_TO_TYPE = {
  订单与配送: '发货',
  退换货: '质量',
  商品与效期: '质量',
  支付与发票: '价格',
  账户与登录: '其他',
  售后流程: '其他'
};

const faqs = ref([]);
const orders = ref([]);
const kpi = reactive({
  total_cnt: 0, category_cnt: 0, published_cnt: 0, offline_cnt: 0,
  admin_cnt: 0, ticket_cnt: 0, last_ticket_no: '', as_of: ''
});
const loading = reactive({ faq: true, kpi: true, order: true });
const errors = reactive({ faq: '', kpi: '', order: '' });
const booting = ref(false);

const keyword = ref('');
const statusFilter = ref('');
const activeCategory = ref('订单与配送');
const selectedId = ref('');
const page = ref(1);
const viewTab = ref('category');
const expanded = reactive({});

const opsOpen = ref(false);
const opsRows = ref([]);
const opsSaving = ref('');
const ticketOpen = ref(false);
const submitting = ref(false);
const ticketSource = ref(null);
const ticketForm = reactive({ problemType: '', problemText: '', orderId: '' });

let keywordTimer = null;

const categoryNodes = computed(() => CATEGORIES.map((c) => {
  const rows = faqs.value.filter((r) => r.category_name === c.name);
  return {
    name: c.name,
    total: rows.length,
    published: rows.filter((r) => r.status_label === '已发布').length
  }
}));

const categoryRows = computed(() => {
  const rows = faqs.value.filter((r) => r.category_name === activeCategory.value);
  return applyStatus(rows).slice(0, 5)
});
const categoryPageTotal = computed(() => categoryRows.value.length);

const allRows = computed(() => applyStatus(faqs.value));

const pagedAllRows = computed(() => {
  const start = (page.value - 1) * pageSize;
  return allRows.value.slice(start, start + pageSize)
});

const searchHits = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  if (!kw) return []
  return faqs.value.filter((r) => {
    return [r.faq_title, r.question_content, r.answer_content]
      .some((f) => String(f || '').toLowerCase().indexOf(kw) >= 0)
  })
});

const groupedHits = computed(() => {
  const map = {};
  searchHits.value.forEach((r) => {
    const key = r.category_name + '|' + r.title_short;
    if (!map[key]) map[key] = { title: r.category_name, sub: r.title_short, items: [] };
    map[key].items.push(r);
  });
  return Object.keys(map).map((k) => {
    map[k].items.sort((a, b) => Number(a.order_num) - Number(b.order_num));
    return map[k]
  })
});

const selected = computed(() => faqs.value.find((r) => r.faq_id === selectedId.value) || null);

const related = computed(() => {
  if (!selected.value) return []
  return faqs.value
    .filter((r) => r.category_name === selected.value.category_name
      && r.faq_id !== selected.value.faq_id
      && r.status_label === '已发布')
    .sort((a, b) => Number(a.order_num) - Number(b.order_num))
    .slice(0, 4)
});

const kpiCards = computed(() => [
  { key: 'total', label: '问答总数', value: kpi.total_cnt || 0, tone: 'blue', filter: '' },
  { key: 'cat', label: '问题分类', value: kpi.category_cnt || 0, tone: 'ink', filter: '' },
  { key: 'pub', label: '已发布', value: kpi.published_cnt || 0, tone: 'ok', filter: '已发布' },
  { key: 'off', label: '已下架', value: kpi.offline_cnt || 0, tone: 'off', filter: '已下架' }
]);

const nextTicketNo = computed(() => {
  const last = String(kpi.last_ticket_no || '');
  const m = last.match(/(\d+)\s*$/);
  if (!m) return 'TEST-GD-031'
  const next = String(Number(m[1]) + 1).padStart(3, '0');
  return last.slice(0, m.index) + next
});

function applyStatus (rows) {
  if (!statusFilter.value) return rows
  return rows.filter((r) => r.status_label === statusFilter.value)
}

function money (v) {
  const n = Number(v);
  if (!n && n !== 0) return '0.00'
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
function charCount (text) {
  return String(text || '').replace(/\s+/g, '').length
}
function withShort (row) {
  return Object.assign({}, row, {
    title_short: String(row.faq_title || '').replace(/^【测试】\d+\s*/, '')
  })
}

async function callService (url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '接口异常')
  if (Array.isArray(body)) return body
  return (body && body.rows) || []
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
    const rows = await callService(URL_KPI);
    const row = rows[0] || {};
    Object.keys(kpi).forEach((k) => { if (row[k] !== undefined) kpi[k] = row[k]; });
  } catch (e) {
    errors.kpi = e.message || '接口异常';
  } finally {
    loading.kpi = false;
  }
}
async function loadFaqs () {
  loading.faq = true;
  errors.faq = '';
  try {
    const rows = await callService(URL_FAQ);
    faqs.value = rows.map(withShort)
      .sort((a, b) => Number(a.order_num) - Number(b.order_num) || String(a.faq_id).localeCompare(String(b.faq_id)));
    if (!selectedId.value || !faqs.value.some((r) => r.faq_id === selectedId.value)) {
      const first = faqs.value.find((r) => r.category_name === activeCategory.value && r.status_label === '已发布')
        || faqs.value.find((r) => r.status_label === '已发布');
      selectedId.value = first ? first.faq_id : '';
    }
  } catch (e) {
    errors.faq = e.message || '接口异常';
  } finally {
    loading.faq = false;
  }
}
async function loadOrders () {
  loading.order = true;
  errors.order = '';
  try {
    orders.value = await callService(URL_ORDER);
  } catch (e) {
    errors.order = e.message || '接口异常';
  } finally {
    loading.order = false;
  }
}
async function reloadAll () {
  booting.value = true;
  await Promise.all([loadKpi(), loadFaqs(), loadOrders()]);
  booting.value = false;
  ElMessage.success('已刷新问答与指标');
}

onMounted(async () => {
  await Promise.all([loadKpi(), loadFaqs(), loadOrders()]);
});

function selectCategory (node) {
  activeCategory.value = node.name;
  viewTab.value = 'category';
  page.value = 1;
  keyword.value = '';
  const first = faqs.value.find((r) => r.category_name === node.name && r.status_label === '已发布');
  if (first) selectedId.value = first.faq_id;
}
function selectFaq (row) {
  if (!row) return
  if (row.status_label === '已下架') {
    ElMessage.warning('该问答已下架，不能展开答复或转工单');
    return
  }
  selectedId.value = row.faq_id;
  activeCategory.value = row.category_name;
}
function onTabChange () {
  page.value = 1;
}
function onKeyword () {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    if (keyword.value.trim()) {
      viewTab.value = 'all';
      page.value = 1;
    }
  }, 240);
}
function onKeywordClear () {
  keyword.value = '';
  page.value = 1;
  viewTab.value = 'category';
}
function toggleStatus (filter) {
  if (!filter) return
  statusFilter.value = statusFilter.value === filter ? '' : filter;
  page.value = 1;
}
function toggleGroup (title) {
  expanded[title] = !expanded[title];
}

function openTicket () {
  if (!selected.value) {
    ElMessage.warning('请先在左侧选择一条问答');
    return
  }
  if (selected.value.status_label === '已下架') {
    ElMessage.warning('已下架问答不能转工单');
    return
  }
  ticketSource.value = selected.value;
  const typeName = CATEGORY_TO_TYPE[selected.value.category_name] || '其他';
  const hit = PROBLEM_TYPES.find((t) => t.name === typeName) || PROBLEM_TYPES[PROBLEM_TYPES.length - 1];
  ticketForm.problemType = hit.id;
  ticketForm.problemText = '【帮助中心】' + selected.value.faq_title + '：'
    + String(selected.value.question_content || '').slice(0, 200);
  ticketForm.orderId = orders.value.length ? orders.value[0].order_id : '';
  ticketOpen.value = true;
}

async function submitTicket () {
  if (submitting.value) return
  if (!ticketForm.problemType) { ElMessage.warning('请选择问题类型'); return }
  if (!String(ticketForm.problemText || '').trim()) { ElMessage.warning('请填写问题描述'); return }
  if (!ticketForm.orderId) { ElMessage.warning('请选择关联订单'); return }
  submitting.value = true;
  const no = nextTicketNo.value;
  try {
    await apiWrite('post', '/lowCode/data/' + T_TICKET, {
      ticket_no: no,
      problem_type: ticketForm.problemType,
      problem_text: ticketForm.problemText,
      sale_order_id: String(ticketForm.orderId),
      ticket_status: TICKET_PENDING
    });
    ticketOpen.value = false;
    await loadKpi();
    ElMessage.success('已提交工单 ' + no + '，可在「我的售后」查看');
  } catch (e) {
    ElMessage.error('转单失败：' + (e.message || '接口异常'));
  } finally {
    submitting.value = false;
  }
}

function openOps () {
  opsRows.value = faqs.value
    .filter((r) => r.category_name === activeCategory.value)
    .sort((a, b) => Number(a.order_num) - Number(b.order_num))
    .map((r) => ({
      faq_id: r.faq_id,
      faq_title: r.title_short,
      published: r.status_label === '已发布',
      orderNum: Number(r.order_num) || 10
    }));
  opsOpen.value = true;
}

async function saveOps (row) {
  opsSaving.value = row.faq_id;
  try {
    const src = faqs.value.find((r) => r.faq_id === row.faq_id) || {};
    await apiWrite('put', '/lowCode/data/' + T_FAQ + '/' + row.faq_id, {
      faq_title: src.faq_title || row.faq_title,
      faq_category: src.faq_category || '',
      question_content: src.question_content || '',
      answer_content: src.answer_content || '',
      publish_status: row.published ? PUBLISHED : OFFLINE,
      order_num: Number(row.orderNum) || 10
    });
    await Promise.all([loadFaqs(), loadKpi()]);
    ElMessage.success('已保存：' + row.faq_title);
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '接口异常'));
  } finally {
    opsSaving.value = '';
  }
}

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
            return (openBlock(), createElementBlock("button", {
              key: k.key,
              type: "button",
              class: normalizeClass(["hc-metric", ['is-' + k.tone, { 'is-on': statusFilter.value === k.filter }]]),
              disabled: !k.filter,
              onClick: $event => (toggleStatus(k.filter))
            }, [
              createElementVNode("span", _hoisted_6, toDisplayString(k.label), 1),
              createElementVNode("strong", _hoisted_7, toDisplayString(k.value), 1)
            ], 10, _hoisted_5))
          }), 128)),
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "hc-divider" }, null, -1)),
          createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(kpi.as_of || '未取到'), 1),
          createElementVNode("button", {
            type: "button",
            class: "hc-icon-btn",
            disabled: booting.value,
            title: "刷新",
            onClick: reloadAll
          }, [
            createElementVNode("i", {
              class: normalizeClass(["fa-solid fa-rotate", { 'is-spin': booting.value }])
            }, null, 2)
          ], 8, _hoisted_9)
        ]),
        createElementVNode("div", _hoisted_10, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            placeholder: "检索标题 / 问题 / 答复",
            onInput: onKeyword,
            onClear: onKeywordClear
          }, {
            prefix: withCtx(() => [...(_cache[13] || (_cache[13] = [
              createElementVNode("i", { class: "fa-solid fa-magnifying-glass" }, null, -1)
            ]))]),
            _: 1
          }, 8, ["modelValue"]),
          (keyword.value)
            ? (openBlock(), createElementBlock("span", _hoisted_11, [
                _cache[14] || (_cache[14] = createTextVNode("命中 ", -1)),
                createElementVNode("b", null, toDisplayString(searchHits.value.length), 1),
                _cache[15] || (_cache[15] = createTextVNode(" 条", -1))
              ]))
            : (statusFilter.value)
              ? (openBlock(), createElementBlock("span", _hoisted_12, [
                  createTextVNode("筛选：" + toDisplayString(statusFilter.value) + " ", 1),
                  createElementVNode("b", null, toDisplayString(allRows.value.length), 1),
                  _cache[16] || (_cache[16] = createTextVNode(" 条", -1))
                ]))
              : createCommentVNode("", true)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: viewTab.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((viewTab).value = $event)),
          class: "hc-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, { name: "category" }, {
              label: withCtx(() => [
                _cache[17] || (_cache[17] = createTextVNode("按分类 ", -1)),
                createElementVNode("em", _hoisted_13, toDisplayString(categoryRows.value.length), 1)
              ]),
              default: withCtx(() => [
                createElementVNode("div", _hoisted_14, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(categoryNodes.value, (node) => {
                    return (openBlock(), createElementBlock("button", {
                      key: node.name,
                      type: "button",
                      role: "treeitem",
                      class: normalizeClass(["hc-node", { 'is-active': activeCategory.value === node.name, 'is-dim': node.published === 0 }]),
                      "aria-selected": activeCategory.value === node.name,
                      onClick: $event => (selectCategory(node))
                    }, [
                      createElementVNode("span", _hoisted_16, toDisplayString(node.name), 1),
                      createElementVNode("span", _hoisted_17, [
                        createElementVNode("i", _hoisted_18, toDisplayString(node.published), 1),
                        createElementVNode("i", _hoisted_19, "/" + toDisplayString(node.total), 1)
                      ])
                    ], 10, _hoisted_15))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_20, [
                  _cache[18] || (_cache[18] = createElementVNode("span", { class: "hc-listtitle" }, "问答列表", -1)),
                  createElementVNode("span", _hoisted_21, toDisplayString(activeCategory.value || '未选分类') + " · 排序号升序", 1)
                ]),
                (loading.faq)
                  ? (openBlock(), createElementBlock("div", _hoisted_22, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                        return createElementVNode("i", {
                          key: 'sk' + n,
                          class: "hc-sk-row"
                        })
                      }), 64))
                    ]))
                  : (errors.faq)
                    ? (openBlock(), createElementBlock("div", _hoisted_23, [
                        _cache[19] || (_cache[19] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
                        createElementVNode("p", null, toDisplayString(errors.faq), 1),
                        createElementVNode("button", {
                          type: "button",
                          class: "hc-btn hc-btn--plain",
                          onClick: loadFaqs
                        }, "重试")
                      ]))
                    : (!categoryRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[20] || (_cache[20] = [
                          createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1),
                          createElementVNode("p", null, "该类暂无问答", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("div", _hoisted_25, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(categoryRows.value, (row) => {
                            return (openBlock(), createElementBlock("button", {
                              key: row.faq_id,
                              type: "button",
                              role: "listitem",
                              class: normalizeClass(["hc-row", {
                  'is-active': selectedId.value === row.faq_id,
                  'is-off': row.status_label === '已下架'
                }]),
                              disabled: row.status_label === '已下架',
                              onClick: $event => (selectFaq(row))
                            }, [
                              createElementVNode("span", _hoisted_27, toDisplayString(row.order_num), 1),
                              createElementVNode("span", _hoisted_28, [
                                createElementVNode("span", _hoisted_29, toDisplayString(row.faq_title), 1),
                                createElementVNode("span", _hoisted_30, toDisplayString(row.question_content), 1)
                              ]),
                              createElementVNode("span", {
                                class: normalizeClass(["hc-row-badge", row.status_label === '已发布' ? 'is-ok' : 'is-off'])
                              }, toDisplayString(row.status_label), 3)
                            ], 10, _hoisted_26))
                          }), 128))
                        ])),
                createElementVNode("div", _hoisted_31, [
                  createVNode(_component_el_pagination, {
                    "current-page": page.value,
                    "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((page).value = $event)),
                    small: "",
                    layout: "prev, pager, next",
                    "page-size": pageSize,
                    total: categoryPageTotal.value
                  }, null, 8, ["current-page", "total"])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, { name: "all" }, {
              label: withCtx(() => [
                _cache[21] || (_cache[21] = createTextVNode("全部问答 ", -1)),
                createElementVNode("em", _hoisted_32, toDisplayString(allRows.value.length), 1)
              ]),
              default: withCtx(() => [
                (loading.faq)
                  ? (openBlock(), createElementBlock("div", _hoisted_33, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
                        return createElementVNode("i", {
                          key: 'sa' + n,
                          class: "hc-sk-row"
                        })
                      }), 64))
                    ]))
                  : (errors.faq)
                    ? (openBlock(), createElementBlock("div", _hoisted_34, [
                        _cache[22] || (_cache[22] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
                        createElementVNode("p", null, toDisplayString(errors.faq), 1),
                        createElementVNode("button", {
                          type: "button",
                          class: "hc-btn hc-btn--plain",
                          onClick: loadFaqs
                        }, "重试")
                      ]))
                    : (keyword.value && !searchHits.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_35, [
                          _cache[24] || (_cache[24] = createElementVNode("i", { class: "fa-regular fa-circle-question" }, null, -1)),
                          _cache[25] || (_cache[25] = createElementVNode("p", null, "没有匹配的问答", -1)),
                          createElementVNode("button", {
                            type: "button",
                            class: "hc-btn hc-btn--primary",
                            onClick: _cache[2] || (_cache[2] = $event => (openTicket()))
                          }, [...(_cache[23] || (_cache[23] = [
                            createElementVNode("i", { class: "fa-solid fa-headset" }, null, -1),
                            createTextVNode(" 转人工工单 ", -1)
                          ]))])
                        ]))
                      : (keyword.value)
                        ? (openBlock(), createElementBlock("div", _hoisted_36, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(groupedHits.value, (g) => {
                              return (openBlock(), createElementBlock("div", {
                                class: "hc-group",
                                key: g.title
                              }, [
                                createElementVNode("button", {
                                  type: "button",
                                  class: "hc-group-head",
                                  onClick: $event => (toggleGroup(g.title))
                                }, [
                                  createElementVNode("i", {
                                    class: normalizeClass(["fa-solid", expanded[g.title] ? 'fa-chevron-down' : 'fa-chevron-right'])
                                  }, null, 2),
                                  createElementVNode("span", _hoisted_38, toDisplayString(g.title), 1),
                                  createElementVNode("span", _hoisted_39, toDisplayString(g.items.length) + " 条 · 同题折叠", 1)
                                ], 8, _hoisted_37),
                                (expanded[g.title])
                                  ? (openBlock(), createElementBlock("div", _hoisted_40, [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(g.items, (row) => {
                                        return (openBlock(), createElementBlock("button", {
                                          key: 'g' + row.faq_id,
                                          type: "button",
                                          class: normalizeClass(["hc-row hc-row--group", { 'is-active': selectedId.value === row.faq_id, 'is-off': row.status_label === '已下架' }]),
                                          disabled: row.status_label === '已下架',
                                          onClick: $event => (selectFaq(row))
                                        }, [
                                          createElementVNode("span", _hoisted_42, toDisplayString(row.order_num), 1),
                                          createElementVNode("span", _hoisted_43, [
                                            createElementVNode("span", _hoisted_44, toDisplayString(row.title_short), 1),
                                            createElementVNode("span", _hoisted_45, toDisplayString(row.category_name) + " · " + toDisplayString(row.status_label), 1)
                                          ])
                                        ], 10, _hoisted_41))
                                      }), 128))
                                    ]))
                                  : createCommentVNode("", true)
                              ]))
                            }), 128))
                          ]))
                        : (!allRows.value.length)
                          ? (openBlock(), createElementBlock("div", _hoisted_46, [...(_cache[26] || (_cache[26] = [
                              createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1),
                              createElementVNode("p", null, "当前筛选下暂无问答", -1)
                            ]))]))
                          : (openBlock(), createElementBlock("div", _hoisted_47, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(pagedAllRows.value, (row) => {
                                return (openBlock(), createElementBlock("button", {
                                  key: 'all' + row.faq_id,
                                  type: "button",
                                  role: "listitem",
                                  class: normalizeClass(["hc-row", { 'is-active': selectedId.value === row.faq_id, 'is-off': row.status_label === '已下架' }]),
                                  disabled: row.status_label === '已下架',
                                  onClick: $event => (selectFaq(row))
                                }, [
                                  createElementVNode("span", _hoisted_49, toDisplayString(row.order_num), 1),
                                  createElementVNode("span", _hoisted_50, [
                                    createElementVNode("span", _hoisted_51, toDisplayString(row.faq_title), 1),
                                    createElementVNode("span", _hoisted_52, toDisplayString(row.category_name) + " · " + toDisplayString(row.question_content), 1)
                                  ]),
                                  createElementVNode("span", {
                                    class: normalizeClass(["hc-row-badge", row.status_label === '已发布' ? 'is-ok' : 'is-off'])
                                  }, toDisplayString(row.status_label), 3)
                                ], 10, _hoisted_48))
                              }), 128))
                            ])),
                createElementVNode("div", _hoisted_53, [
                  createVNode(_component_el_pagination, {
                    "current-page": page.value,
                    "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
                    small: "",
                    layout: "prev, pager, next, total",
                    "page-size": pageSize,
                    total: allRows.value.length
                  }, null, 8, ["current-page", "total"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("section", _hoisted_54, [
        createElementVNode("header", _hoisted_55, [
          createElementVNode("div", _hoisted_56, [
            _cache[27] || (_cache[27] = createElementVNode("i", { class: "fa-solid fa-book-open" }, null, -1)),
            createTextVNode(" 帮助中心 / " + toDisplayString(selected.value ? selected.value.category_name : '未选分类'), 1)
          ]),
          createElementVNode("div", _hoisted_57, [
            createElementVNode("button", {
              type: "button",
              class: "hc-btn hc-btn--plain",
              disabled: !selected.value,
              onClick: openOps
            }, [...(_cache[28] || (_cache[28] = [
              createElementVNode("i", { class: "fa-solid fa-sliders" }, null, -1),
              createTextVNode(" 问答运营 ", -1)
            ]))], 8, _hoisted_58),
            createElementVNode("button", {
              type: "button",
              class: "hc-btn hc-btn--primary",
              disabled: !selected.value || selected.value.status_label === '已下架',
              onClick: _cache[5] || (_cache[5] = $event => (openTicket()))
            }, [...(_cache[29] || (_cache[29] = [
              createElementVNode("i", { class: "fa-solid fa-headset" }, null, -1),
              createTextVNode(" 转人工工单 ", -1)
            ]))], 8, _hoisted_59)
          ])
        ]),
        (loading.faq)
          ? (openBlock(), createElementBlock("div", _hoisted_60, [...(_cache[30] || (_cache[30] = [
              createElementVNode("i", { class: "hc-sk-line" }, null, -1),
              createElementVNode("i", { class: "hc-sk-line" }, null, -1),
              createElementVNode("i", { class: "hc-sk-line is-short" }, null, -1)
            ]))]))
          : (errors.faq)
            ? (openBlock(), createElementBlock("div", _hoisted_61, [
                _cache[31] || (_cache[31] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
                createElementVNode("p", null, toDisplayString(errors.faq), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "hc-btn hc-btn--plain",
                  onClick: loadFaqs
                }, "重试")
              ]))
            : (!selected.value)
              ? (openBlock(), createElementBlock("div", _hoisted_62, [...(_cache[32] || (_cache[32] = [
                  createElementVNode("i", { class: "fa-regular fa-hand-pointer" }, null, -1),
                  createElementVNode("p", null, "请从左侧选择一条问答", -1)
                ]))]))
              : (openBlock(), createElementBlock("div", {
                  key: 3,
                  class: normalizeClass(["hc-detail", { 'is-off': selected.value.status_label === '已下架' }])
                }, [
                  createElementVNode("div", _hoisted_63, [
                    createElementVNode("h2", _hoisted_64, toDisplayString(selected.value.faq_title), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["hc-badge", selected.value.status_label === '已发布' ? 'is-ok' : 'is-off'])
                    }, toDisplayString(selected.value.status_label), 3),
                    (selected.value.status_label === '已下架')
                      ? (openBlock(), createElementBlock("span", _hoisted_65, "已下架"))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_66, [
                    createElementVNode("span", null, [
                      _cache[33] || (_cache[33] = createElementVNode("em", null, "问题分类", -1)),
                      createTextVNode(toDisplayString(selected.value.category_name), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[34] || (_cache[34] = createElementVNode("em", null, "排序号", -1)),
                      createTextVNode(toDisplayString(selected.value.order_num), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[35] || (_cache[35] = createElementVNode("em", null, "创建日期", -1)),
                      createTextVNode(toDisplayString(selected.value.create_date), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[36] || (_cache[36] = createElementVNode("em", null, "问题字数", -1)),
                      createTextVNode(toDisplayString(charCount(selected.value.question_content)) + " 字", 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[37] || (_cache[37] = createElementVNode("em", null, "答复字数", -1)),
                      createTextVNode(toDisplayString(charCount(selected.value.answer_content)) + " 字", 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_67, [
                    _cache[38] || (_cache[38] = createElementVNode("div", { class: "hc-block-head" }, [
                      createElementVNode("i", { class: "fa-regular fa-circle-question" }),
                      createTextVNode(" 客户问题")
                    ], -1)),
                    createElementVNode("p", _hoisted_68, toDisplayString(selected.value.question_content), 1)
                  ]),
                  createElementVNode("div", _hoisted_69, [
                    _cache[39] || (_cache[39] = createElementVNode("div", { class: "hc-block-head" }, [
                      createElementVNode("i", { class: "fa-solid fa-circle-check" }),
                      createTextVNode(" 标准答复 "),
                      createElementVNode("span", { class: "hc-block-hint" }, "人工维护，未解决请转人工")
                    ], -1)),
                    createElementVNode("p", _hoisted_70, toDisplayString(selected.value.answer_content), 1)
                  ]),
                  createElementVNode("div", _hoisted_71, [
                    createElementVNode("div", _hoisted_72, [
                      _cache[40] || (_cache[40] = createElementVNode("i", { class: "fa-solid fa-link" }, null, -1)),
                      createTextVNode(" 同类问答（" + toDisplayString(related.value.length) + "）", 1)
                    ]),
                    createElementVNode("div", _hoisted_73, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(related.value, (row) => {
                        return (openBlock(), createElementBlock("button", {
                          key: 'rel' + row.faq_id,
                          type: "button",
                          class: "hc-related-item",
                          onClick: $event => (selectFaq(row))
                        }, [
                          createElementVNode("span", _hoisted_75, toDisplayString(row.title_short), 1),
                          createElementVNode("span", _hoisted_76, "排序号 " + toDisplayString(row.order_num), 1)
                        ], 8, _hoisted_74))
                      }), 128)),
                      (!related.value.length)
                        ? (openBlock(), createElementBlock("span", _hoisted_77, "该类暂无其它已发布问答"))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  _cache[41] || (_cache[41] = createElementVNode("footer", { class: "hc-detail-foot" }, [
                    createElementVNode("i", { class: "fa-regular fa-lightbulb" }),
                    createTextVNode(" 答复未解决？点「转人工工单」，系统会按分类带出问题类型并附带本问答标题与问题前 200 字。 ")
                  ], -1))
                ], 2))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: ticketOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((ticketOpen).value = $event)),
      title: "转人工工单",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "hc-btn hc-btn--plain",
          onClick: _cache[9] || (_cache[9] = $event => (ticketOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "hc-btn hc-btn--primary",
          disabled: submitting.value,
          onClick: submitTicket
        }, [
          _cache[43] || (_cache[43] = createElementVNode("i", { class: "fa-solid fa-paper-plane" }, null, -1)),
          createTextVNode(" " + toDisplayString(submitting.value ? '提交中' : '提交工单'), 1)
        ], 8, _hoisted_80)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_78, [
          _cache[42] || (_cache[42] = createElementVNode("i", { class: "fa-solid fa-circle-info" }, null, -1)),
          createTextVNode(" 来源问答：" + toDisplayString(ticketSource.value ? ticketSource.value.faq_title : '未选') + "（分类映射问题类型，可手改） ", 1)
        ]),
        createVNode(_component_el_form, {
          "label-width": "88px",
          class: "hc-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "问题类型",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: ticketForm.problemType,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((ticketForm.problemType) = $event)),
                  placeholder: "请选择问题类型",
                  class: "hc-form-full"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.problemTypes, (t) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: t.id,
                        label: t.name,
                        value: t.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "问题描述",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: ticketForm.problemText,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((ticketForm.problemText) = $event)),
                  type: "textarea",
                  rows: 5,
                  maxlength: "500",
                  "show-word-limit": "",
                  placeholder: "描述你遇到的问题"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "关联订单",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: ticketForm.orderId,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((ticketForm.orderId) = $event)),
                  filterable: "",
                  placeholder: "选择关联的销售订单",
                  class: "hc-form-full"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (o) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: 'o' + o.order_id,
                        label: o.sale_no + ' · ' + o.customer_name + ' · ' + money(o.order_amount),
                        value: o.order_id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "工单号" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_79, toDisplayString(nextTicketNo.value), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: opsOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((opsOpen).value = $event)),
      title: "问答运营",
      size: "560px"
    }, {
      default: withCtx(() => [
        _cache[44] || (_cache[44] = createElementVNode("div", { class: "hc-ops-tip" }, [
          createElementVNode("i", { class: "fa-solid fa-circle-info" }),
          createTextVNode(" 修改发布状态与排序号后保存，左树计数、问答列表与检索结果同步刷新。 ")
        ], -1)),
        createVNode(_component_el_table, {
          data: opsRows.value,
          size: "small",
          class: "hc-ops-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "faq_title",
              label: "问题标题",
              "min-width": "180",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "发布状态",
              width: "110"
            }, {
              default: withCtx((scope) => [
                createVNode(_component_el_switch, {
                  modelValue: scope.row.published,
                  "onUpdate:modelValue": $event => ((scope.row.published) = $event),
                  "inline-prompt": "",
                  "active-text": "发布",
                  "inactive-text": "下架"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "排序号",
              width: "110"
            }, {
              default: withCtx((scope) => [
                createVNode(_component_el_input_number, {
                  modelValue: scope.row.orderNum,
                  "onUpdate:modelValue": $event => ((scope.row.orderNum) = $event),
                  min: 10,
                  max: 300,
                  step: 10,
                  size: "small",
                  "controls-position": "right"
                }, null, 8, ["modelValue", "onUpdate:modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "78"
            }, {
              default: withCtx((scope) => [
                createElementVNode("button", {
                  type: "button",
                  class: "hc-btn hc-btn--mini",
                  disabled: opsSaving.value === scope.row.faq_id,
                  onClick: $event => (saveOps(scope.row))
                }, " 保存 ", 8, _hoisted_81)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_82, [
          createElementVNode("span", null, "当前类：" + toDisplayString(activeCategory.value) + " · 共 " + toDisplayString(opsRows.value.length) + " 行", 1),
          createElementVNode("button", {
            type: "button",
            class: "hc-btn hc-btn--plain",
            onClick: reloadAll
          }, "回读刷新")
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8344e433"]]);

export { Page, Page as default };
