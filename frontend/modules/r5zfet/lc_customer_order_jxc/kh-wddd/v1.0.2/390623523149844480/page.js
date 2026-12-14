const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, createTextVNode, createCommentVNode, normalizeClass  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wd",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "wd-filter" };
const _hoisted_3 = { class: "wd-filter__bar" };
const _hoisted_4 = { class: "wd-field" };
const _hoisted_5 = { class: "wd-field" };
const _hoisted_6 = { class: "wd-chip" };
const _hoisted_7 = { class: "wd-chip" };
const _hoisted_8 = { class: "wd-chip" };
const _hoisted_9 = { class: "wd-chip" };
const _hoisted_10 = { class: "wd-chip" };
const _hoisted_11 = { class: "wd-filter__ops" };
const _hoisted_12 = {
  key: 0,
  class: "wd-err"
};
const _hoisted_13 = { class: "wd-queue" };
const _hoisted_14 = { class: "wd-no" };
const _hoisted_15 = { class: "wd-timeline" };
const _hoisted_16 = { class: "wd-sec__head" };
const _hoisted_17 = {
  key: 0,
  class: "wd-orderbadge"
};
const _hoisted_18 = { class: "wd-rail" };
const _hoisted_19 = ["disabled", "onClick"];
const _hoisted_20 = { class: "wd-node__dot" };
const _hoisted_21 = { class: "wd-node__label" };
const _hoisted_22 = { class: "wd-node__count" };
const _hoisted_23 = { class: "wd-node__time" };
const _hoisted_24 = {
  key: 0,
  class: "wd-node__body"
};
const _hoisted_25 = {
  key: 0,
  class: "wd-act"
};
const _hoisted_26 = { class: "wd-act__hint" };
const _hoisted_27 = {
  key: 2,
  class: "wd-act__hint"
};
const _hoisted_28 = { class: "wd-rec" };
const _hoisted_29 = { class: "wd-rec__title" };
const _hoisted_30 = {
  key: 0,
  class: "wd-rec__list"
};
const _hoisted_31 = ["onClick"];
const _hoisted_32 = { class: "wd-rec__at" };
const _hoisted_33 = { class: "wd-rec__label" };
const _hoisted_34 = { class: "wd-rec__who" };
const _hoisted_35 = {
  key: 1,
  class: "wd-rec__empty"
};
const _hoisted_36 = { class: "wd-receipt" };
const _hoisted_37 = { class: "wd-sec__head" };
const _hoisted_38 = { class: "wd-sec__hint" };
const _hoisted_39 = { class: "wd-tag is-ok" };
const _hoisted_40 = { class: "wd-tag is-bad" };
const _hoisted_41 = {
  key: 0,
  class: "wd-err"
};
const _hoisted_42 = { class: "wd-dialog__tip" };
const URL_KPI = '/api/lc/data-service/kh_wddd_kpi';
const URL_ORDERS = '/api/lc/data-service/kh_wddd_orders';
const URL_LOGS = '/api/lc/data-service/kh_wddd_logs';
const URL_CONFIRMS = '/api/lc/data-service/kh_wddd_confirms';
const WRITE_CONFIRM = '/lowCode/data/lc_receipt_confirm_jxc';
const KH_SH_URL = '/app/r5zfet/dynamic/lc_aftersale_ticket_jxc/kh-sh';

const DRAFT = '390602154160820224';
const SUBMITTED = '390602154202763264';
const ACCEPTED = '390602154274066432';
const SHIPPED = '390602154345369600';
const SIGNED = '390602154416672768';
const CANCELLED = '390602154496364544';

const ORDER_PAGE = 8;
const RECEIPT_PAGE = 10;

const asOfFallback = '本次载入';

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
  { id: DRAFT, label: '待提交', icon: 'fa-file-pen', kpi: 'draft_cnt' },
  { id: SUBMITTED, label: '待受理', icon: 'fa-inbox', kpi: 'submitted_cnt' },
  { id: ACCEPTED, label: '已受理', icon: 'fa-clipboard-check', kpi: 'accepted_cnt' },
  { id: SHIPPED, label: '已发货', icon: 'fa-truck-fast', kpi: 'shipped_cnt' },
  { id: SIGNED, label: '已签收', icon: 'fa-box-open', kpi: 'signed_cnt' },
  { id: CANCELLED, label: '已取消', icon: 'fa-ban', kpi: 'cancelled_cnt' }
];

const orders = ref([]);
const logs = ref([]);
const confirms = ref([]);
const kpi = reactive({
  order_total: 0,
  draft_cnt: 0,
  submitted_cnt: 0,
  accepted_cnt: 0,
  shipped_cnt: 0,
  signed_cnt: 0,
  cancelled_cnt: 0,
  amount_total: 0,
  qty_total: 0,
  as_of: '',
  confirmed_cnt: 0,
  objection_cnt: 0,
  pending_confirm_cnt: 0,
  log_total: 0
});
const loading = reactive({ orders: false, confirms: false });
const errors = reactive({ orders: '', confirms: '' });
const statusFilter = ref('');
const monthFilter = ref('');
const orderPage = ref(1);
const selectedId = ref('');
const openNode = ref(-1);
const receiptTab = ref('ok');
const okPage = ref(1);
const badPage = ref(1);
const confirmOpen = ref(false);
const objectionOpen = ref(false);
const recordOpen = ref(false);
const exportOpen = ref(false);
const objectionForm = reactive({ desc: '' });
const objectionErr = ref('');
const currentRecord = ref(null);
const writing = ref(false);
let seq = 0;

function money (v) {
  const n = Number(v || 0);
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}
function pad (n) {
  return n < 10 ? '0' + n : '' + n
}
function nowText () {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function stamp () {
  return String(Date.now()) + String(Math.floor(Math.random() * 90) + 10)
}
function statusTone (id) {
  if (id === DRAFT) return 'is-warn'
  if (id === SUBMITTED || id === ACCEPTED || id === SHIPPED) return 'is-info'
  if (id === SIGNED) return 'is-ok'
  if (id === CANCELLED) return 'is-bad'
  return 'is-off'
}
function stepIndex (id) {
  const i = STEPS.findIndex((s) => s.id === id);
  return i < 0 ? 0 : i
}

const filteredOrders = computed(() => {
  const list = orders.value.filter((o) => {
    if (statusFilter.value && o.status_id !== statusFilter.value) return false
    if (monthFilter.value && o.order_month !== monthFilter.value) return false
    return true
  });
  return list.slice().sort((a, b) => String(b.create_at || '').localeCompare(String(a.create_at || '')))
});
const filteredAmount = computed(() => filteredOrders.value.reduce((s, o) => s + Number(o.order_amount || 0), 0));
const monthOptions = computed(() => {
  const map = {};
  orders.value.forEach((o) => {
    if (o.order_month) map[o.order_month] = (map[o.order_month] || 0) + 1;
  });
  return Object.keys(map).sort().map((m) => ({ value: m, label: m.replace('-', ' 年 ') + ' 月（' + map[m] + ' 单）' }))
});
const pagedOrders = computed(() => {
  const start = (orderPage.value - 1) * ORDER_PAGE;
  return filteredOrders.value.slice(start, start + ORDER_PAGE)
});
const selected = computed(() => {
  const hit = orders.value.find((o) => String(o.order_id) === String(selectedId.value));
  return hit || filteredOrders.value[0] || null
});
const currentIndex = computed(() => (selected.value ? stepIndex(selected.value.status_id) : 0));
const submitAt = computed(() => {
  if (!selected.value) return ''
  const rows = logs.value.filter((l) => String(l.cust_order_id) === String(selected.value.order_id) && String(l.action_label).indexOf('提交') >= 0);
  const list = rows.map((r) => r.action_at).filter(Boolean).sort();
  return list.length ? list[0] : ''
});
const records = computed(() => {
  if (!selected.value) return []
  return logs.value
    .filter((l) => String(l.cust_order_id) === String(selected.value.order_id))
    .slice()
    .sort((a, b) => String(b.action_at || '').localeCompare(String(a.action_at || '')))
});
const nodes = computed(() =>
  STEPS.map((s, i) => {
    let tone = 'is-off';
    if (i < currentIndex.value) tone = 'is-done';
    if (i === currentIndex.value) tone = 'is-now';
    let time = '未到达';
    if (i <= currentIndex.value) {
      if (i === 0) time = selected.value ? selected.value.create_at : '';
      else if (i === 1) time = submitAt.value || (selected.value ? selected.value.order_date : '');
      else if (i === 4) time = (selected.value && selected.value.confirm_at) || (selected.value ? selected.value.order_date : '');
      else time = selected.value ? selected.value.order_date : '';
    }
    return {
      id: s.id,
      label: s.label,
      icon: s.icon,
      count: kpi[s.kpi] || 0,
      time,
      tone
    }
  })
);
const confirmedRows = computed(() => confirms.value.filter((c) => c.confirm_result === '已确认'));
const objectionRows = computed(() => confirms.value.filter((c) => c.confirm_result === '有异议'));
const pagedConfirmed = computed(() => {
  const start = (okPage.value - 1) * RECEIPT_PAGE;
  return confirmedRows.value.slice(start, start + RECEIPT_PAGE)
});
const pagedObjection = computed(() => {
  const start = (badPage.value - 1) * RECEIPT_PAGE;
  return objectionRows.value.slice(start, start + RECEIPT_PAGE)
});

function orderRowClass ({ row }) {
  return String(row.order_id) === String(selectedId.value) ? 'is-picked' : ''
}
function pickOrder (row) {
  if (!row || !row.order_id) return
  selectedId.value = row.order_id;
  openNode.value = stepIndex(row.status_id);
}
function toggleNode (i) {
  if (nodes.value[i] && nodes.value[i].tone === 'is-off') return
  openNode.value = openNode.value === i ? -1 : i;
}
function openRecord (row) {
  currentRecord.value = row;
  recordOpen.value = true;
}
function openObjection () {
  objectionForm.desc = '';
  objectionErr.value = '';
  objectionOpen.value = true;
}

async function callService (url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '接口异常')
  return body
}
async function loadKpi () {
  try {
    const d = await callService(URL_KPI);
    const row = Array.isArray(d) ? d[0] : (Array.isArray(d && d.rows) ? d.rows[0] : d);
    Object.keys(kpi).forEach((k) => {
      if (row && row[k] !== undefined && row[k] !== null) kpi[k] = row[k];
    });
  } catch (e) {
    errors.orders = e.message || '接口异常';
  }
}
async function loadOrders (mine) {
  loading.orders = true;
  errors.orders = '';
  try {
    const d = await callService(URL_ORDERS);
    if (mine !== seq) return
    const list = Array.isArray(d) ? d : ((d && d.rows) || []);
    orders.value = list;
    if (!list.some((o) => String(o.order_id) === String(selectedId.value))) {
      const first = filteredOrders.value[0] || list[0];
      if (first) {
        selectedId.value = first.order_id;
        openNode.value = stepIndex(first.status_id);
      }
    }
  } catch (e) {
    if (mine === seq) errors.orders = e.message || '接口异常';
  } finally {
    loading.orders = false;
  }
}
async function loadLogs () {
  try {
    const d = await callService(URL_LOGS);
    logs.value = Array.isArray(d) ? d : ((d && d.rows) || []);
  } catch (e) {
    errors.orders = e.message || '接口异常';
  }
}
async function loadConfirms () {
  loading.confirms = true;
  errors.confirms = '';
  try {
    const d = await callService(URL_CONFIRMS);
    confirms.value = Array.isArray(d) ? d : ((d && d.rows) || []);
    okPage.value = 1;
    badPage.value = 1;
  } catch (e) {
    errors.confirms = e.message || '接口异常';
  } finally {
    loading.confirms = false;
  }
}
async function reloadAll () {
  seq += 1;
  const mine = seq;
  await Promise.all([loadKpi(), loadOrders(mine), loadLogs(), loadConfirms()]);
}

watch([statusFilter, monthFilter], () => {
  orderPage.value = 1;
  if (!filteredOrders.value.some((o) => String(o.order_id) === String(selectedId.value))) {
    if (filteredOrders.value.length) pickOrder(filteredOrders.value[0]);
    else openNode.value = -1;
  }
});

function buildPayload (result) {
  const o = selected.value;
  return {
    confirm_no: 'QR-' + stamp(),
    cust_order_id: String(o.order_id),
    sign_log_id: String(o.sign_log_id || ''),
    confirm_time: nowText(),
    confirm_result: result,
    confirm_status: result
  }
}
async function writeConfirm (result) {
  const o = selected.value;
  if (!o) return
  if (!o.sign_log_id) {
    ElMessage.warning('该单缺签收记录，无法发起确认');
    return
  }
  if (writing.value) return
  writing.value = true;
  try {
    const res = await request({ url: WRITE_CONFIRM, method: 'post', data: buildPayload(result) });
    if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '写入失败')
    ElMessage.success(result === '已确认' ? '已确认收货并生成回单' : '已登记异议结论');
    confirmOpen.value = false;
    objectionOpen.value = false;
    await reloadAll();
  } catch (e) {
    ElMessage.error(e.message || '写入失败，请重试');
  } finally {
    writing.value = false;
  }
}
function doConfirm () {
  writeConfirm('已确认');
}
function doObjection () {
  if (!objectionForm.desc || !objectionForm.desc.trim()) {
    objectionErr.value = '异议说明必填，请填写后再提交';
    return
  }
  objectionErr.value = '';
  writeConfirm('有异议');
}
function doExport () {
  const cols = ['单号', '客户', '下单日期', '状态', '数量', '金额', '确认结论'];
  const rows = filteredOrders.value.map((o) => [o.cust_order_no, o.customer_name, o.order_date, o.status_label, o.order_qty, o.order_amount, o.confirm_result || '未确认']);
  const text = [cols].concat(rows).map((r) => r.map((c) => '"' + String(c == null ? '' : c).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = '我的订单-时间轴-' + nowText().slice(0, 10) + '.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  exportOpen.value = false;
  ElMessage.success('已导出 ' + filteredOrders.value.length + ' 行');
}

onMounted(reloadAll);

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, [
          _cache[17] || (_cache[17] = createElementVNode("em", { class: "wd-field__label" }, "状态", -1)),
          createVNode(_component_el_select, {
            modelValue: statusFilter.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((statusFilter).value = $event)),
            size: "small",
            class: "wd-pick",
            placeholder: "全部状态"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: ""
              }),
              (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s) => {
                return createVNode(_component_el_option, {
                  key: s.id,
                  label: s.label,
                  value: s.id
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("span", _hoisted_5, [
          _cache[18] || (_cache[18] = createElementVNode("em", { class: "wd-field__label" }, "月份", -1)),
          createVNode(_component_el_select, {
            modelValue: monthFilter.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((monthFilter).value = $event)),
            size: "small",
            class: "wd-pick",
            placeholder: "全部月份"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部月份",
                value: ""
              }),
              (openBlock(true), createElementBlock(Fragment, null, renderList(monthOptions.value, (m) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: m.value,
                  label: m.label,
                  value: m.value
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("span", _hoisted_6, "命中 " + toDisplayString(filteredOrders.value.length) + " 单 / 共 " + toDisplayString(orders.value.length) + " 单", 1),
        createElementVNode("span", _hoisted_7, "金额合计 " + toDisplayString(money(filteredAmount.value)), 1),
        createElementVNode("span", _hoisted_8, "六状态 " + toDisplayString(kpi.draft_cnt) + " / " + toDisplayString(kpi.submitted_cnt) + " / " + toDisplayString(kpi.accepted_cnt) + " / " + toDisplayString(kpi.shipped_cnt) + " / " + toDisplayString(kpi.signed_cnt) + " / " + toDisplayString(kpi.cancelled_cnt), 1),
        createElementVNode("span", _hoisted_9, "已确认 " + toDisplayString(kpi.confirmed_cnt) + " · 有异议 " + toDisplayString(kpi.objection_cnt), 1),
        createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString(kpi.as_of || asOfFallback), 1),
        createElementVNode("span", _hoisted_11, [
          createVNode(_component_el_button, {
            size: "small",
            type: "primary",
            disabled: !filteredOrders.value.length,
            onClick: _cache[2] || (_cache[2] = $event => (exportOpen.value = true))
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("导出", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          createVNode(_component_el_button, {
            size: "small",
            loading: loading.orders || loading.confirms,
            onClick: reloadAll
          }, {
            default: withCtx(() => [...(_cache[20] || (_cache[20] = [
              createTextVNode("刷新", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ])
      ]),
      (errors.orders)
        ? (openBlock(), createElementBlock("p", _hoisted_12, [
            createTextVNode(" 订单载入失败：" + toDisplayString(errors.orders) + " ", 1),
            createElementVNode("button", {
              class: "wd-retry",
              type: "button",
              onClick: reloadAll
            }, "重试")
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("section", _hoisted_13, [
      _cache[22] || (_cache[22] = createElementVNode("header", { class: "wd-sec__head" }, [
        createElementVNode("h2", { class: "wd-sec__title" }, "订单队列"),
        createElementVNode("span", { class: "wd-sec__hint" }, "按状态与月份筛选后点任一单查看时间轴（每页 8 条）")
      ], -1)),
      createVNode(_component_el_table, {
        data: pagedOrders.value,
        size: "small",
        class: "wd-table",
        "row-class-name": orderRowClass,
        onRowClick: pickOrder
      }, {
        empty: withCtx(() => [...(_cache[21] || (_cache[21] = [
          createTextVNode("该筛选组合下没有订单", -1)
        ]))]),
        default: withCtx(() => [
          createVNode(_component_el_table_column, {
            label: "单号",
            "min-width": "150"
          }, {
            default: withCtx((s) => [
              createElementVNode("span", _hoisted_14, toDisplayString(s.row.cust_order_no), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "客户",
            "min-width": "108",
            prop: "customer_name"
          }),
          createVNode(_component_el_table_column, {
            label: "下单时间",
            "min-width": "128",
            prop: "create_at"
          }),
          createVNode(_component_el_table_column, {
            label: "状态",
            width: "92"
          }, {
            default: withCtx((s) => [
              createElementVNode("span", {
                class: normalizeClass(["wd-tag", statusTone(s.row.status_id)])
              }, toDisplayString(s.row.status_label), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "数量",
            width: "70",
            align: "right",
            prop: "order_qty"
          }),
          createVNode(_component_el_table_column, {
            label: "金额",
            width: "100",
            align: "right"
          }, {
            default: withCtx((s) => [
              createTextVNode(toDisplayString(money(s.row.order_amount)), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "确认结论",
            width: "98"
          }, {
            default: withCtx((s) => [
              createElementVNode("span", {
                class: normalizeClass(["wd-tag", s.row.confirm_result === '已确认' ? 'is-ok' : (s.row.confirm_result ? 'is-bad' : 'is-off')])
              }, toDisplayString(s.row.confirm_result || '未确认'), 3)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["data"]),
      createVNode(_component_el_pagination, {
        "current-page": orderPage.value,
        "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((orderPage).value = $event)),
        class: "wd-pager",
        small: "",
        layout: "total, prev, pager, next",
        "page-size": ORDER_PAGE,
        total: filteredOrders.value.length
      }, null, 8, ["current-page", "total"])
    ]),
    createElementVNode("section", _hoisted_15, [
      createElementVNode("header", _hoisted_16, [
        _cache[23] || (_cache[23] = createElementVNode("h2", { class: "wd-sec__title" }, "状态时间轴", -1)),
        (selected.value)
          ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(selected.value.cust_order_no) + " · " + toDisplayString(selected.value.customer_name), 1))
          : createCommentVNode("", true),
        _cache[24] || (_cache[24] = createElementVNode("span", { class: "wd-sec__hint" }, "当前节点默认展开，点节点切换；节点内即办事处", -1))
      ]),
      createElementVNode("ol", _hoisted_18, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(nodes.value, (node, i) => {
          return (openBlock(), createElementBlock("li", {
            key: node.id,
            class: normalizeClass(["wd-node", node.tone])
          }, [
            createElementVNode("button", {
              class: "wd-node__head",
              type: "button",
              disabled: node.tone === 'is-off',
              onClick: $event => (toggleNode(i))
            }, [
              createElementVNode("span", _hoisted_20, [
                createElementVNode("i", {
                  class: normalizeClass(["fa-solid", node.icon])
                }, null, 2)
              ]),
              createElementVNode("span", _hoisted_21, toDisplayString(node.label), 1),
              createElementVNode("span", _hoisted_22, toDisplayString(node.count) + " 单", 1),
              createElementVNode("span", _hoisted_23, toDisplayString(node.time), 1),
              createElementVNode("i", {
                class: normalizeClass(["fa-solid wd-node__caret", openNode.value === i ? 'fa-chevron-up' : 'fa-chevron-down'])
              }, null, 2)
            ], 8, _hoisted_19),
            (openNode.value === i && selected.value)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  createVNode(_component_el_descriptions, {
                    column: 4,
                    size: "small",
                    border: "",
                    class: "wd-desc"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "客户" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(selected.value.customer_name), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "数量" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(selected.value.order_qty), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "金额" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(money(selected.value.order_amount)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "下单时间" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(selected.value.create_at), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "收货人" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(selected.value.receiver_name || '未登记收货人'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, {
                        label: "收货地址",
                        span: 3
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(selected.value.address_text || '地址未登记'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "确认结论" }, {
                        default: withCtx(() => [
                          createElementVNode("span", {
                            class: normalizeClass(["wd-tag", selected.value.confirm_result === '已确认' ? 'is-ok' : (selected.value.confirm_result ? 'is-bad' : 'is-off')])
                          }, toDisplayString(selected.value.confirm_result || '未确认'), 3)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  (node.id === SIGNED)
                    ? (openBlock(), createElementBlock("div", _hoisted_25, [
                        (selected.value.confirm_result)
                          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                              createElementVNode("span", {
                                class: normalizeClass(["wd-tag", selected.value.confirm_result === '已确认' ? 'is-ok' : 'is-bad'])
                              }, " 已登记结论：" + toDisplayString(selected.value.confirm_result), 3),
                              createElementVNode("span", _hoisted_26, "确认时间 " + toDisplayString(selected.value.confirm_at || '已登记') + "，不可重复提交", 1)
                            ], 64))
                          : (selected.value.status_id === SIGNED)
                            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                createVNode(_component_el_button, {
                                  type: "primary",
                                  size: "small",
                                  disabled: writing.value,
                                  onClick: _cache[4] || (_cache[4] = $event => (confirmOpen.value = true))
                                }, {
                                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                                    createTextVNode("确认收货", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  disabled: writing.value,
                                  onClick: openObjection
                                }, {
                                  default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                                    createTextVNode("有异议", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled"]),
                                _cache[27] || (_cache[27] = createElementVNode("span", { class: "wd-act__hint" }, "本单已签收、尚无确认单，可就地确认收货或提异议", -1))
                              ], 64))
                            : (openBlock(), createElementBlock("span", _hoisted_27, "本单尚未签收，签收节点到达后才可确认收货"))
                      ]))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("p", _hoisted_29, [
                      _cache[28] || (_cache[28] = createElementVNode("span", null, "节点内记录", -1)),
                      createElementVNode("em", null, toDisplayString(records.value.length) + " 条 · 倒序", 1)
                    ]),
                    (records.value.length)
                      ? (openBlock(), createElementBlock("ul", _hoisted_30, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(records.value, (r) => {
                            return (openBlock(), createElementBlock("li", {
                              key: r.log_id,
                              class: "wd-rec__row",
                              onClick: $event => (openRecord(r))
                            }, [
                              createElementVNode("span", _hoisted_32, toDisplayString(r.action_at), 1),
                              createElementVNode("span", _hoisted_33, toDisplayString(r.action_label), 1),
                              createElementVNode("span", {
                                class: normalizeClass(["wd-tag", r.source_channel === 'PC' ? 'is-info' : 'is-warn'])
                              }, toDisplayString(r.source_channel), 3),
                              createElementVNode("span", _hoisted_34, toDisplayString(r.opera_name || '系统'), 1),
                              _cache[29] || (_cache[29] = createElementVNode("i", { class: "fa-solid fa-chevron-right wd-rec__go" }, null, -1))
                            ], 8, _hoisted_31))
                          }), 128))
                        ]))
                      : (openBlock(), createElementBlock("p", _hoisted_35, "本单没有节点内记录"))
                  ])
                ]))
              : createCommentVNode("", true)
          ], 2))
        }), 128))
      ])
    ]),
    createElementVNode("section", _hoisted_36, [
      createElementVNode("header", _hoisted_37, [
        _cache[30] || (_cache[30] = createElementVNode("h2", { class: "wd-sec__title" }, "收货确认回单", -1)),
        createElementVNode("span", _hoisted_38, "切页签换集（已确认 " + toDisplayString(confirmedRows.value.length) + " / 有异议 " + toDisplayString(objectionRows.value.length) + "），每页 10 条", 1)
      ]),
      createVNode(_component_el_tabs, {
        modelValue: receiptTab.value,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((receiptTab).value = $event)),
        class: "wd-tabs"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '已确认 ' + confirmedRows.value.length,
            name: "ok"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table, {
                data: pagedConfirmed.value,
                size: "small",
                class: "wd-table"
              }, {
                empty: withCtx(() => [...(_cache[31] || (_cache[31] = [
                  createTextVNode("暂无已确认回单", -1)
                ]))]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "确认单号",
                    "min-width": "150",
                    prop: "confirm_no"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "订货单号",
                    "min-width": "140",
                    prop: "cust_order_no"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "客户",
                    "min-width": "106",
                    prop: "customer_name"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "结论",
                    width: "92"
                  }, {
                    default: withCtx((s) => [
                      createElementVNode("span", _hoisted_39, toDisplayString(s.row.confirm_result), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "确认时间",
                    "min-width": "124",
                    prop: "confirm_time"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "签收记录",
                    "min-width": "110",
                    prop: "sign_log_id"
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              createVNode(_component_el_pagination, {
                "current-page": okPage.value,
                "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((okPage).value = $event)),
                class: "wd-pager",
                small: "",
                layout: "total, prev, pager, next",
                "page-size": RECEIPT_PAGE,
                total: confirmedRows.value.length
              }, null, 8, ["current-page", "total"])
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '有异议 ' + objectionRows.value.length,
            name: "bad"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table, {
                data: pagedObjection.value,
                size: "small",
                class: "wd-table"
              }, {
                empty: withCtx(() => [...(_cache[32] || (_cache[32] = [
                  createTextVNode("暂无有异议回单", -1)
                ]))]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    label: "确认单号",
                    "min-width": "150",
                    prop: "confirm_no"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "订货单号",
                    "min-width": "140",
                    prop: "cust_order_no"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "客户",
                    "min-width": "106",
                    prop: "customer_name"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "结论",
                    width: "92"
                  }, {
                    default: withCtx((s) => [
                      createElementVNode("span", _hoisted_40, toDisplayString(s.row.confirm_result), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "确认时间",
                    "min-width": "124",
                    prop: "confirm_time"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "签收记录",
                    "min-width": "110",
                    prop: "sign_log_id"
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              createVNode(_component_el_pagination, {
                "current-page": badPage.value,
                "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((badPage).value = $event)),
                class: "wd-pager",
                small: "",
                layout: "total, prev, pager, next",
                "page-size": RECEIPT_PAGE,
                total: objectionRows.value.length
              }, null, 8, ["current-page", "total"])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((confirmOpen).value = $event)),
      title: "确认收货",
      width: "520px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[8] || (_cache[8] = $event => (confirmOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: writing.value,
          onClick: doConfirm
        }, {
          default: withCtx(() => [...(_cache[34] || (_cache[34] = [
            createTextVNode("确认收货", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "订货单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? selected.value.cust_order_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "客户" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? selected.value.customer_name : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "订单金额" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? money(selected.value.order_amount) : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "签收记录" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? (selected.value.sign_log_id || '缺签收记录') : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "确认时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(nowText()), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[35] || (_cache[35] = createElementVNode("p", { class: "wd-dialog__tip" }, "确认后将生成 1 条收货确认单（结论=已确认），按钮随即置灰不可重复提交。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: objectionOpen.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((objectionOpen).value = $event)),
      title: "登记异议",
      width: "560px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[11] || (_cache[11] = $event => (objectionOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[38] || (_cache[38] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          loading: writing.value,
          onClick: doObjection
        }, {
          default: withCtx(() => [...(_cache[39] || (_cache[39] = [
            createTextVNode("提交异议", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: objectionForm,
          "label-width": "88px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "订货单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(selected.value ? selected.value.cust_order_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "异议说明",
              class: normalizeClass({ 'is-error': objectionErr.value })
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: objectionForm.desc,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((objectionForm.desc) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "120",
                  "show-word-limit": "",
                  placeholder: "必填：说明数量短少、包装破损或质量问题"
                }, null, 8, ["modelValue"]),
                (objectionErr.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_41, toDisplayString(objectionErr.value), 1))
                  : createCommentVNode("", true)
              ]),
              _: 1
            }, 8, ["class"])
          ]),
          _: 1
        }, 8, ["model"]),
        createElementVNode("p", { class: "wd-dialog__tip" }, [
          _cache[36] || (_cache[36] = createTextVNode(" 提交后写入确认结论=有异议；售后请在 ", -1)),
          createElementVNode("a", {
            class: "wd-link",
            href: KH_SH_URL
          }, "我的售后（kh-sh）"),
          _cache[37] || (_cache[37] = createTextVNode(" 继续提交工单。 ", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: recordOpen.value,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((recordOpen).value = $event)),
      title: "记录详情",
      width: "560px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          onClick: _cache[13] || (_cache[13] = $event => (recordOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (currentRecord.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 1,
              size: "small",
              border: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "订货单号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentRecord.value.cust_order_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "行为类型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentRecord.value.action_label), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "发生时间" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentRecord.value.action_at), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "来源渠道" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentRecord.value.source_channel), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "操作人" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(currentRecord.value.opera_name || '系统'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportOpen.value,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((exportOpen).value = $event)),
      title: "导出时间轴清单",
      width: "480px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          size: "small",
          onClick: _cache[15] || (_cache[15] = $event => (exportOpen.value = false))
        }, {
          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          size: "small",
          type: "primary",
          onClick: doExport
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("下载 CSV", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        _cache[43] || (_cache[43] = createElementVNode("p", { class: "wd-dialog__tip" }, "按当前筛选导出 7 列：单号、客户、下单日期、状态、数量、金额、确认结论。", -1)),
        createElementVNode("p", _hoisted_42, "本次导出 " + toDisplayString(filteredOrders.value.length) + " 行（全量 " + toDisplayString(orders.value.length) + " 行）；有确认的回单出结论，无确认的写「未确认」。", 1)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-257b431d"]]);

export { Page, Page as default };
