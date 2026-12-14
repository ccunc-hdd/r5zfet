const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, createCommentVNode, withCtx, createBlock, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "xsywy-gzt-page fp-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "xsywy-body" };
const _hoisted_3 = { class: "xsywy-main" };
const _hoisted_4 = {
  class: "xsywy-kpi",
  "aria-label": "订单状态计数"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "xsywy-kpi-label" };
const _hoisted_7 = { class: "xsywy-kpi-value" };
const _hoisted_8 = { class: "xsywy-kpi-hint" };
const _hoisted_9 = { class: "xsywy-kpi-meta" };
const _hoisted_10 = {
  class: "xsywy-chip xsywy-chip--warn",
  title: '交期已过仍未签收的订单数'
};
const _hoisted_11 = { class: "xsywy-asof" };
const _hoisted_12 = {
  class: "xsywy-filter",
  "aria-label": "筛选与刷新"
};
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "xsywy-filter-count" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = {
  class: "xsywy-flow",
  "aria-label": "订单卡片流"
};
const _hoisted_17 = { class: "xsywy-flow-bar" };
const _hoisted_18 = {
  key: 1,
  class: "xsywy-flow-hint"
};
const _hoisted_19 = { class: "xsywy-flow-hint" };
const _hoisted_20 = {
  key: 0,
  class: "xsywy-state"
};
const _hoisted_21 = {
  key: 1,
  class: "xsywy-state xsywy-state--error"
};
const _hoisted_22 = {
  key: 2,
  class: "xsywy-state xsywy-state--empty"
};
const _hoisted_23 = {
  key: 3,
  class: "xsywy-cards"
};
const _hoisted_24 = { class: "xsywy-card-head" };
const _hoisted_25 = { class: "xsywy-sale-no" };
const _hoisted_26 = {
  key: 1,
  class: "xsywy-tag is-overdue"
};
const _hoisted_27 = { class: "xsywy-card-cust" };
const _hoisted_28 = { class: "xsywy-card-metrics" };
const _hoisted_29 = { class: "xsywy-metric" };
const _hoisted_30 = { class: "xsywy-metric" };
const _hoisted_31 = { class: "xsywy-metric" };
const _hoisted_32 = { class: "xsywy-metric" };
const _hoisted_33 = {
  class: "xsywy-nodes",
  "aria-label": "履约四节点"
};
const _hoisted_34 = { class: "xsywy-card-foot" };
const _hoisted_35 = ["disabled", "onClick"];
const _hoisted_36 = ["onClick"];
const _hoisted_37 = { class: "xsywy-card-owner" };
const _hoisted_38 = { class: "xsywy-pager" };
const _hoisted_39 = {
  class: "xsywy-rail",
  "aria-label": "今日必办"
};
const _hoisted_40 = { class: "xsywy-rail-head" };
const _hoisted_41 = { class: "xsywy-rail-body" };
const _hoisted_42 = {
  key: 0,
  class: "xsywy-rail-empty"
};
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "xsywy-todo-no" };
const _hoisted_45 = { class: "xsywy-todo-cust" };
const _hoisted_46 = { class: "xsywy-todo-meta" };
const _hoisted_47 = { key: 0 };
const _hoisted_48 = { key: 1 };
const _hoisted_49 = { class: "xsywy-sub" };
const _hoisted_50 = ["disabled"];
const _hoisted_51 = { class: "xsywy-modal-hint" };
const _hoisted_52 = {
  key: 0,
  class: "xsywy-fails"
};
const _hoisted_53 = ["disabled"];
const _hoisted_54 = { class: "xsywy-sub" };
const _hoisted_55 = ["disabled"];
const URL_KPI = '/api/lc/data-service/xsywy_gzt_kpi';
const URL_ORDERS = '/api/lc/data-service/xsywy_gzt_orders';
const URL_TODO = '/api/lc/data-service/xsywy_gzt_todo';
const URL_TRACE = '/api/lc/data-service/xsywy_gzt_trace';
const URL_ITEMS = '/api/lc/data-service/xsywy_gzt_items';

const ST_PEND = '390579434501050368';
const ST_WAIT = '390579434534604800';
const PICK_WAIT = '390579444349276160';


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


const STATUS_MAP = {
  pending: '待确认',
  waiting: '待发货',
  shipped: '已发货',
  signed: '已签收',
  closed: '已关闭'
};
const PICK_MAP = { wait: '待拣货', picking: '拣货中', out: '已出库', void: '已作废' };
const DELIVERY_MAP = { wait: '待配送', running: '配送中', signed: '已签收', none: '待安排配送' };

const tab = ref('pending');
const keyword = ref('');
const page = ref(1);
const perPage = ref(10);
const loading = ref(false);
const error = ref('');
const submitting = ref(false);
const batchRunning = ref(false);
const seq = ref(0);

const kpi = ref({});
const orders = ref([]);
const todoRows = ref([]);
const traces = ref([]);
const itemRows = ref([]);
const focusId = ref(null);
const selectedIds = ref([]);

const acceptOpen = ref(false);
const acceptRow = ref({});
const scheduleOpen = ref(false);
const scheduleRow = ref({});
const scheduleDate = ref('');
const batchOpen = ref(false);
const batchFails = ref([]);

function num (value) {
  if (value === null || value === undefined || value === '') return '0'
  const n = Number(value);
  if (Number.isNaN(n)) return String(value)
  return n.toFixed(2).replace(/\.00$/, '')
}

function money (value) {
  const n = Number(value);
  return Number.isNaN(n) ? '0.00' : n.toFixed(2)
}

function int (value) {
  const n = Number(value);
  return Number.isNaN(n) ? 0 : n
}

function statusLabel (key) {
  return STATUS_MAP[key] || '未知'
}

function ownerName (id) {
  return String(id) === '1' ? 'admin' : '#' + id
}

function isOverdue (row) {
  const days = Number(row.overdue_days);
  if (Number.isNaN(days) || days <= 0) return false
  return row.status_key !== 'signed' && row.status_key !== 'closed'
}

function nowStr () {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
    ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}

function disableDate (date) {
  if (!scheduleRow.value.order_date) return false
  const begin = new Date(scheduleRow.value.order_date + 'T00:00:00');
  return date.getTime() < begin.getTime()
}

async function fetchRows (url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '数据读取异常')
  return (body && body.rows) || []
}

async function reload () {
  loading.value = true;
  error.value = '';
  const current = ++seq.value;
  try {
    const [kpiRows, orderRows, todoList, traceRows, items] = await Promise.all([
      fetchRows(URL_KPI),
      fetchRows(URL_ORDERS),
      fetchRows(URL_TODO),
      fetchRows(URL_TRACE),
      fetchRows(URL_ITEMS)
    ]);
    if (current !== seq.value) return
    kpi.value = kpiRows[0] || {};
    orders.value = orderRows;
    todoRows.value = todoList;
    traces.value = traceRows;
    itemRows.value = items;
  } catch (err) {
    if (current === seq.value) error.value = String((err && err.message) || err);
  } finally {
    if (current === seq.value) loading.value = false;
  }
}

const traceMap = computed(() => {
  const map = {};
  traces.value.forEach((row) => {
    const key = String(row.sale_order_id);
    const old = map[key];
    if (!old || Number(row.pick_id) > Number(old.pick_id)) map[key] = row;
  });
  return map
});

const itemsByOrder = computed(() => {
  const map = {};
  itemRows.value.forEach((row) => {
    const key = String(row.order_id);
    if (!map[key]) map[key] = [];
    map[key].push(row);
  });
  return map
});

const tabs = computed(() => [
  { key: 'pending', label: '待确认', count: int(kpi.value.pending_cnt) },
  { key: 'waiting', label: '待发货', count: int(kpi.value.waiting_cnt) },
  { key: 'shipped', label: '已发货', count: int(kpi.value.shipped_cnt) },
  { key: 'signed', label: '已签收', count: int(kpi.value.signed_cnt) },
  { key: 'closed', label: '已关闭', count: int(kpi.value.closed_cnt) }
]);

const kpiCards = computed(() => [
  { key: 'pending', label: '待确认', value: int(kpi.value.pending_cnt), hint: '待受理转单' },
  { key: 'waiting', label: '待发货', value: int(kpi.value.waiting_cnt), hint: '已转单待出库' },
  { key: 'shipped', label: '已发货', value: int(kpi.value.shipped_cnt), hint: '在途跟配送' },
  { key: 'signed', label: '已签收', value: int(kpi.value.signed_cnt), hint: '待对账' }
]);

const tabLabel = computed(() => {
  const hit = tabs.value.find((t) => t.key === tab.value);
  return hit ? hit.label : '订单'
});

const focusCode = computed(() => {
  const hit = orders.value.find((row) => String(row.id) === String(focusId.value));
  return hit ? hit.sale_no : ''
});

const filteredOrders = computed(() => {
  const kw = keyword.value.trim();
  return orders.value.filter((row) => {
    if (focusId.value !== null && String(row.id) !== String(focusId.value)) return false
    if (focusId.value === null && row.status_key !== tab.value) return false
    if (!kw) return true
    return (String(row.sale_no || '') + ' ' + String(row.customer_name || '')).indexOf(kw) >= 0
  })
});

const pagedOrders = computed(() => {
  const start = (page.value - 1) * perPage.value;
  return filteredOrders.value.slice(start, start + perPage.value)
});

const selectedRows = computed(() =>
  orders.value.filter((row) => selectedIds.value.indexOf(row.id) >= 0)
);

const allSelected = computed(() =>
  pagedOrders.value.length > 0 && pagedOrders.value.every((row) => selectedIds.value.indexOf(row.id) >= 0)
);

const someSelected = computed(() => !allSelected.value && pagedOrders.value.some((row) => selectedIds.value.indexOf(row.id) >= 0));

const pendingRefs = computed(() => orders.value.filter((row) => row.status_key === 'pending').slice(0, 8));

const statusByOrder = computed(() => {
  const map = {};
  orders.value.forEach((row) => { map[String(row.id)] = row.status_key; });
  return map
});

function ownItemCount (row) {
  return (itemsByOrder.value[String(row ? row.id : '')] || []).length
}

function refItemsOf (row, limit) {
  const ownId = String(row ? row.id : '');
  const statusKey = row ? row.status_key : '';
  return itemRows.value.filter((item) =>
    String(item.order_id) !== ownId && statusByOrder.value[String(item.order_id)] === statusKey
  ).slice(0, limit)
}

const acceptLines = computed(() => {
  const own = (itemsByOrder.value[String(acceptRow.value.id)] || []).map((item) => Object.assign({}, item, { source: '本单' }));
  const refs = refItemsOf(acceptRow.value, 8).map((item) => Object.assign({}, item, { source: '参考' }));
  return own.concat(refs)
});

const scheduleLines = computed(() => {
  const own = (itemsByOrder.value[String(scheduleRow.value.id)] || []).map((item) => Object.assign({}, item, { source: '本单' }));
  const refs = refItemsOf(scheduleRow.value, 10).map((item) => Object.assign({}, item, { source: '参考' }));
  return own.concat(refs)
});

const batchRows = computed(() => selectedRows.value);
const batchRefs = computed(() => {
  const picked = new Set(selectedIds.value.map((id) => String(id)));
  return orders.value.filter((row) => row.status_key === 'pending' && !picked.has(String(row.id))).slice(0, 8)
});

function nodesOf (row) {
  const trace = traceMap.value[String(row.id)];
  const pickKey = trace ? trace.pick_key : '';
  const deliveryKey = trace ? trace.delivery_key : '';
  const signed = !!(trace && trace.sign_time);
  return [
    { key: 'pick', label: '拣货', done: !!pickKey && pickKey !== 'wait', text: pickKey ? PICK_MAP[pickKey] || pickKey : '未生成' },
    { key: 'out', label: '出库', done: pickKey === 'out', text: pickKey === 'out' ? '已出库' : pickKey === 'picking' ? '拣货中' : '待出库' },
    { key: 'delivery', label: '配送', done: !!deliveryKey, text: deliveryKey ? DELIVERY_MAP[deliveryKey] || deliveryKey : '待安排配送' },
    { key: 'sign', label: '签收', done: signed, text: signed ? '已签收' : '未签收', warn: signed && !!trace.abnormal_type }
  ]
}

function pickTab (key) {
  tab.value = key;
  focusId.value = null;
  selectedIds.value = [];
  page.value = 1;
}

function onTabChange () {
  focusId.value = null;
  selectedIds.value = [];
  page.value = 1;
}

function focusRow (row) {
  if (focusId.value !== null && String(focusId.value) === String(row.id)) {
    focusId.value = null;
  } else {
    focusId.value = row.id;
  }
  page.value = 1;
}

function clearFocus () {
  focusId.value = null;
  page.value = 1;
}

function toggleSelect (row) {
  const idx = selectedIds.value.indexOf(row.id);
  if (idx >= 0) selectedIds.value.splice(idx, 1);
  else selectedIds.value.push(row.id);
}

function toggleSelectAll (checked) {
  const ids = pagedOrders.value.map((row) => row.id);
  if (checked) {
    const next = selectedIds.value.slice();
    ids.forEach((id) => { if (next.indexOf(id) < 0) next.push(id); });
    selectedIds.value = next;
  } else {
    selectedIds.value = selectedIds.value.filter((id) => ids.indexOf(id) < 0);
  }
}

async function writeRow (path, payload, method) {
  const res = await request({ url: path, method: method || 'put', data: payload });
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '写入未成功')
  return res
}

function applyAccepted (row) {
  const target = orders.value.find((item) => String(item.id) === String(row.id));
  if (target) target.status_key = 'waiting';
  kpi.value.pending_cnt = Math.max(0, int(kpi.value.pending_cnt) - 1);
  kpi.value.waiting_cnt = int(kpi.value.waiting_cnt) + 1;
  selectedIds.value = selectedIds.value.filter((id) => String(id) !== String(row.id));
}

function requiredOrderBody (row, patch) {
  const children = (itemsByOrder.value[String(row.id)] || []).map((item) => Number(item.id));
  return Object.assign({
    sale_no: row.sale_no,
    customer_id: Number(row.customer_id),
    order_date: row.order_date,
    delivery_date: row.delivery_date,
    order_amount: Number(row.order_amount),
    order_status: row.status_id || ST_PEND,
    item_list: children
  }, patch || {})
}

async function acceptOne (row) {
  if (String(row.status_key) !== 'pending') throw new Error('该单已受理或已关闭')
  const fresh = await fetchRows(URL_ORDERS);
  const hit = fresh.find((item) => String(item.id) === String(row.id));
  if (!hit) throw new Error('该单已不存在或已关闭')
  if (String(hit.status_key) !== 'pending') throw new Error('该单已受理或已关闭')
  const outQty = Number(hit.total_qty || 0);
  const source = Object.assign({}, row, { customer_id: hit.customer_id, status_id: hit.status_id });
  await writeRow('/lowCode/data/lc_sale_order_jxc/' + row.id, requiredOrderBody(source, { order_status: ST_WAIT }));
  const created = await writeRow('/lowCode/data/lc_pick_order_jxc', {
    title: '拣货出库单 ' + row.sale_no,
    pick_no: 'PO-' + row.sale_no,
    sale_order_id: Number(row.id),
    picker_user: 1,
    pick_time: nowStr(),
    out_qty: outQty,
    pick_status: PICK_WAIT,
    user_id: 1
  }, 'post');
  const pickId = created && created.data ? String(created.data) : '';
  if (pickId) {
    await writeRow('/lowCode/data/relations/bind', {
      mainTable: 'lc_pick_order_jxc',
      mainId: Number(pickId),
      fieldName: 'sale_order_id',
      relateTable: 'lc_sale_order_jxc',
      relateId: Number(row.id)
    }, 'post');
  }
  applyAccepted(row);
}

function openAccept (row) {
  acceptRow.value = row;
  acceptOpen.value = true;
}

async function confirmAccept () {
  if (submitting.value) return
  submitting.value = true;
  try {
    await acceptOne(acceptRow.value);
    acceptOpen.value = false;
    ElMessage.success('已受理并生成拣货出库单');
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

function openBatch () {
  if (selectedIds.value.length === 0) return
  batchFails.value = [];
  batchOpen.value = true;
}

async function confirmBatch () {
  if (batchRunning.value) return
  batchRunning.value = true;
  batchFails.value = [];
  const list = batchRows.value.slice();
  try {
    for (const row of list) {
      try {
        await acceptOne(row);
      } catch (err) {
        batchFails.value.push(row.sale_no + '：' + String((err && err.message) || err));
      }
    }
    if (batchFails.value.length) ElMessage.warning('部分订单未受理，见失败清单');
    else ElMessage.success('批量转单完成：' + list.length + ' 张');
    selectedIds.value = [];
    if (batchFails.value.length === 0) batchOpen.value = false;
  } finally {
    batchRunning.value = false;
  }
}

function openSchedule (row) {
  scheduleRow.value = row;
  scheduleDate.value = row.delivery_date || '';
  scheduleOpen.value = true;
}

async function saveSchedule () {
  if (submitting.value) return
  if (!scheduleDate.value) {
    ElMessage.error('交货日期不能为空');
    return
  }
  if (scheduleRow.value.order_date && scheduleDate.value < scheduleRow.value.order_date) {
    ElMessage.error('交货日期不得早于下单日期');
    return
  }
  submitting.value = true;
  try {
    await writeRow('/lowCode/data/lc_sale_order_jxc/' + scheduleRow.value.id, requiredOrderBody(scheduleRow.value, { delivery_date: scheduleDate.value }));
    const target = orders.value.find((row) => String(row.id) === String(scheduleRow.value.id));
    if (target) target.delivery_date = scheduleDate.value;
    scheduleOpen.value = false;
    ElMessage.success('交货日期已保存');
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

onMounted(reload);

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("section", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
            return (openBlock(), createElementBlock("button", {
              key: k.key,
              type: "button",
              class: normalizeClass(["xsywy-kpi-card", 'is-' + k.key]),
              onClick: $event => (pickTab(k.key))
            }, [
              createElementVNode("span", _hoisted_6, toDisplayString(k.label), 1),
              createElementVNode("strong", _hoisted_7, toDisplayString(k.value), 1),
              createElementVNode("em", _hoisted_8, toDisplayString(k.hint), 1)
            ], 10, _hoisted_5))
          }), 128)),
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", _hoisted_10, "逾期 " + toDisplayString(kpi.value.overdue_cnt || 0), 1),
            createElementVNode("span", _hoisted_11, "数据截至 " + toDisplayString(kpi.value.data_time || '—'), 1)
          ])
        ]),
        createElementVNode("section", _hoisted_12, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            class: "xsywy-filter-input",
            placeholder: "订单号 / 客户"
          }, null, 8, ["modelValue"]),
          createElementVNode("button", {
            type: "button",
            class: "xsywy-btn xsywy-btn--plain",
            disabled: loading.value,
            onClick: reload
          }, "刷新", 8, _hoisted_13),
          (focusId.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "xsywy-chip xsywy-chip--focus",
                onClick: clearFocus
              }, "只看 " + toDisplayString(focusCode.value) + " ✕", 1))
            : createCommentVNode("", true),
          createElementVNode("span", _hoisted_14, "共 " + toDisplayString(filteredOrders.value.length) + " 条", 1),
          createElementVNode("button", {
            type: "button",
            class: "xsywy-btn xsywy-btn--primary xsywy-batch-btn",
            disabled: tab.value !== 'pending' || selectedIds.value.length === 0 || batchRunning.value,
            onClick: openBatch
          }, "批量转单" + toDisplayString(selectedIds.value.length ? '（' + selectedIds.value.length + '）' : ''), 9, _hoisted_15)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((tab).value = $event)),
          class: "xsywy-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (t) => {
              return (openBlock(), createBlock(_component_el_tab_pane, {
                key: t.key,
                name: t.key,
                label: t.label + '（' + t.count + '）'
              }, null, 8, ["name", "label"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("section", _hoisted_16, [
          createElementVNode("div", _hoisted_17, [
            (tab.value === 'pending' && !focusId.value)
              ? (openBlock(), createBlock(_component_el_checkbox, {
                  key: 0,
                  "model-value": allSelected.value,
                  indeterminate: someSelected.value,
                  onChange: toggleSelectAll
                }, {
                  default: withCtx(() => [
                    createTextVNode("全选本页（" + toDisplayString(pagedOrders.value.length) + "）", 1)
                  ]),
                  _: 1
                }, 8, ["model-value", "indeterminate"]))
              : (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(tabLabel.value) + " · 按订单日期倒序", 1)),
            createElementVNode("span", _hoisted_19, "每页 " + toDisplayString(perPage.value) + " 条", 1)
          ]),
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_20, [
                createVNode(_component_el_skeleton, {
                  rows: 4,
                  animated: ""
                })
              ]))
            : (error.value)
              ? (openBlock(), createElementBlock("div", _hoisted_21, [
                  createElementVNode("p", null, "数据读取异常：" + toDisplayString(error.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "xsywy-btn xsywy-btn--plain",
                    onClick: reload
                  }, "重试")
                ]))
              : (pagedOrders.value.length === 0)
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    _cache[10] || (_cache[10] = createElementVNode("p", null, "当前页签没有订单卡片", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "xsywy-btn xsywy-btn--plain",
                      onClick: reload
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_23, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pagedOrders.value, (row) => {
                      return (openBlock(), createElementBlock("article", {
                        key: row.id,
                        class: normalizeClass(["xsywy-card", ['is-' + row.status_key, { 'is-focus': String(focusId.value) === String(row.id), 'is-overdue': isOverdue(row) }]])
                      }, [
                        createElementVNode("header", _hoisted_24, [
                          (row.status_key === 'pending')
                            ? (openBlock(), createBlock(_component_el_checkbox, {
                                key: 0,
                                "model-value": selectedIds.value.indexOf(row.id) >= 0,
                                class: "xsywy-card-check",
                                onChange: $event => (toggleSelect(row))
                              }, null, 8, ["model-value", "onChange"]))
                            : createCommentVNode("", true),
                          createElementVNode("span", _hoisted_25, toDisplayString(row.sale_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["xsywy-tag", 'is-' + row.status_key])
                          }, toDisplayString(statusLabel(row.status_key)), 3),
                          (isOverdue(row))
                            ? (openBlock(), createElementBlock("span", _hoisted_26, "逾期 " + toDisplayString(row.overdue_days) + " 天", 1))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_27, toDisplayString(row.customer_name || '未填客户'), 1),
                        createElementVNode("div", _hoisted_28, [
                          createElementVNode("span", _hoisted_29, [
                            _cache[11] || (_cache[11] = createElementVNode("em", null, "订单金额", -1)),
                            createElementVNode("b", null, toDisplayString(money(row.order_amount)), 1)
                          ]),
                          createElementVNode("span", _hoisted_30, [
                            _cache[12] || (_cache[12] = createElementVNode("em", null, "交货日期", -1)),
                            createElementVNode("b", null, toDisplayString(row.delivery_date || '—'), 1)
                          ]),
                          createElementVNode("span", _hoisted_31, [
                            _cache[13] || (_cache[13] = createElementVNode("em", null, "明细/应发", -1)),
                            createElementVNode("b", null, toDisplayString(row.item_cnt) + " 行 · " + toDisplayString(num(row.total_qty)), 1)
                          ]),
                          createElementVNode("span", _hoisted_32, [
                            _cache[14] || (_cache[14] = createElementVNode("em", null, "下单日期", -1)),
                            createElementVNode("b", null, toDisplayString(row.order_date || '—'), 1)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_33, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(nodesOf(row), (n) => {
                            return (openBlock(), createElementBlock("span", {
                              key: n.key,
                              class: normalizeClass(["xsywy-node", { 'is-done': n.done, 'is-warn': n.warn }])
                            }, toDisplayString(n.label) + "·" + toDisplayString(n.text), 3))
                          }), 128))
                        ]),
                        createElementVNode("footer", _hoisted_34, [
                          (row.status_key === 'pending')
                            ? (openBlock(), createElementBlock("button", {
                                key: 0,
                                type: "button",
                                class: "xsywy-btn xsywy-btn--primary",
                                disabled: submitting.value,
                                onClick: $event => (openAccept(row))
                              }, "受理转单", 8, _hoisted_35))
                            : createCommentVNode("", true),
                          createElementVNode("button", {
                            type: "button",
                            class: "xsywy-btn xsywy-btn--plain",
                            onClick: $event => (openSchedule(row))
                          }, "交期与明细", 8, _hoisted_36),
                          createElementVNode("span", _hoisted_37, "业务员 " + toDisplayString(ownerName(row.user_id)), 1)
                        ])
                      ], 2))
                    }), 128))
                  ])),
          createElementVNode("div", _hoisted_38, [
            createVNode(_component_el_pagination, {
              "current-page": page.value,
              "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
              "page-size": perPage.value,
              total: filteredOrders.value.length,
              layout: "total, prev, pager, next",
              background: ""
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ])
      ]),
      createElementVNode("aside", _hoisted_39, [
        createElementVNode("div", _hoisted_40, [
          _cache[15] || (_cache[15] = createElementVNode("span", null, "今日必办", -1)),
          createElementVNode("b", null, toDisplayString(todoRows.value.length), 1),
          createElementVNode("em", null, "逾期 " + toDisplayString(kpi.value.overdue_cnt || 0), 1)
        ]),
        createElementVNode("div", _hoisted_41, [
          (todoRows.value.length === 0)
            ? (openBlock(), createElementBlock("p", _hoisted_42, "近三日无到期订单"))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(todoRows.value, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: 'todo-' + row.id,
              type: "button",
              class: normalizeClass(["xsywy-todo", { 'is-active': String(focusId.value) === String(row.id), 'is-overdue': Number(row.overdue_days || 0) > 0 }]),
              onClick: $event => (focusRow(row))
            }, [
              createElementVNode("span", _hoisted_44, toDisplayString(row.sale_no), 1),
              createElementVNode("span", _hoisted_45, toDisplayString(row.customer_name || '未填客户'), 1),
              createElementVNode("span", _hoisted_46, [
                createTextVNode(" 交期 " + toDisplayString(row.delivery_date || '—') + " ", 1),
                (Number(row.overdue_days || 0) > 0)
                  ? (openBlock(), createElementBlock("b", _hoisted_47, "逾期 " + toDisplayString(row.overdue_days) + " 天", 1))
                  : (openBlock(), createElementBlock("b", _hoisted_48, "剩 " + toDisplayString(-Number(row.overdue_days || 0)) + " 天", 1))
              ])
            ], 10, _hoisted_43))
          }), 128))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: acceptOpen.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((acceptOpen).value = $event)),
      title: "受理转单确认",
      width: "760px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--plain",
          onClick: _cache[3] || (_cache[3] = $event => (acceptOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--primary",
          disabled: submitting.value,
          onClick: confirmAccept
        }, toDisplayString(submitting.value ? '提交中…' : '确认受理'), 9, _hoisted_50)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 3,
          border: "",
          size: "small",
          class: "xsywy-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "订单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(acceptRow.value.sale_no), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "客户" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(acceptRow.value.customer_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "订单金额" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(money(acceptRow.value.order_amount)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "交货日期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(acceptRow.value.delivery_date), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "应发合计" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(num(acceptRow.value.total_qty)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "明细行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(acceptRow.value.item_cnt), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[16] || (_cache[16] = createElementVNode("p", { class: "xsywy-modal-hint" }, "确认后：订单状态 待确认 → 待发货，并生成 1 张拣货出库单（拣货人 admin）。", -1)),
        createElementVNode("h4", _hoisted_49, "本单明细 + 同状态参考明细（本单 " + toDisplayString(ownItemCount(acceptRow.value)) + " 行）", 1),
        createVNode(_component_el_table, {
          data: acceptLines.value,
          size: "small",
          border: "",
          "max-height": "200"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "source",
              label: "来源",
              width: "66"
            }),
            createVNode(_component_el_table_column, {
              prop: "sale_no",
              label: "订单号",
              width: "146"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "130",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "sale_qty",
              label: "数量",
              width: "74"
            }),
            createVNode(_component_el_table_column, {
              prop: "deal_price",
              label: "单价",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              prop: "discount_rate",
              label: "折扣%",
              width: "74"
            }),
            createVNode(_component_el_table_column, {
              prop: "line_amount",
              label: "行金额",
              width: "92"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[17] || (_cache[17] = createElementVNode("h4", { class: "xsywy-sub" }, "待确认参考清单", -1)),
        createVNode(_component_el_table, {
          data: pendingRefs.value,
          size: "small",
          border: "",
          "max-height": "180"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "sale_no",
              label: "订单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "140",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "delivery_date",
              label: "交货日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_amount",
              label: "金额",
              width: "100"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((batchOpen).value = $event)),
      title: "批量转单确认",
      width: "820px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--plain",
          onClick: _cache[5] || (_cache[5] = $event => (batchOpen.value = false))
        }, "关闭"),
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--primary",
          disabled: batchRunning.value || batchRows.value.length === 0,
          onClick: confirmBatch
        }, toDisplayString(batchRunning.value ? '转单中…' : '确认批量转单'), 9, _hoisted_53)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_51, "逐条受理：共 " + toDisplayString(batchRows.value.length) + " 张待确认订单，逐条写订单状态并各生成 1 张拣货出库单；单条失败不回滚已成功项。", 1),
        _cache[18] || (_cache[18] = createElementVNode("h4", { class: "xsywy-sub" }, "本次勾选", -1)),
        createVNode(_component_el_table, {
          data: batchRows.value,
          size: "small",
          border: "",
          "max-height": "200"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "sale_no",
              label: "订单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "140",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "delivery_date",
              label: "交货日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "total_qty",
              label: "应发合计",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_amount",
              label: "金额",
              width: "100"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[19] || (_cache[19] = createElementVNode("h4", { class: "xsywy-sub" }, "其余待确认（参考）", -1)),
        createVNode(_component_el_table, {
          data: batchRefs.value,
          size: "small",
          border: "",
          "max-height": "180"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "sale_no",
              label: "订单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "140",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "delivery_date",
              label: "交货日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "total_qty",
              label: "应发合计",
              width: "100"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        (batchFails.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_52, [
              createElementVNode("b", null, "失败 " + toDisplayString(batchFails.value.length) + " 条", 1),
              (openBlock(true), createElementBlock(Fragment, null, renderList(batchFails.value, (msg, idx) => {
                return (openBlock(), createElementBlock("p", {
                  key: 'fail-' + idx
                }, toDisplayString(msg), 1))
              }), 128))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: scheduleOpen.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((scheduleOpen).value = $event)),
      title: "交期与明细",
      width: "820px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--plain",
          onClick: _cache[8] || (_cache[8] = $event => (scheduleOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "xsywy-btn xsywy-btn--primary",
          disabled: submitting.value,
          onClick: saveSchedule
        }, toDisplayString(submitting.value ? '保存中…' : '保存交期'), 9, _hoisted_55)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "92px",
          size: "small",
          class: "xsywy-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "订单号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(scheduleRow.value.sale_no) + "（" + toDisplayString(scheduleRow.value.customer_name) + "）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "交货日期",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: scheduleDate.value,
                  "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((scheduleDate).value = $event)),
                  type: "date",
                  "value-format": "YYYY-MM-DD",
                  placeholder: "选择交货日期",
                  "disabled-date": disableDate
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("h4", _hoisted_54, "本单明细 + 同状态参考明细（本单 " + toDisplayString(ownItemCount(scheduleRow.value)) + " 行）", 1),
        createVNode(_component_el_table, {
          data: scheduleLines.value,
          size: "small",
          border: "",
          "max-height": "220"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "source",
              label: "来源",
              width: "66"
            }),
            createVNode(_component_el_table_column, {
              prop: "sale_no",
              label: "订单号",
              width: "146"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "130",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "sale_qty",
              label: "数量",
              width: "74"
            }),
            createVNode(_component_el_table_column, {
              prop: "deal_price",
              label: "单价",
              width: "86"
            }),
            createVNode(_component_el_table_column, {
              prop: "discount_rate",
              label: "折扣%",
              width: "74"
            }),
            createVNode(_component_el_table_column, {
              prop: "line_amount",
              label: "行金额",
              width: "92"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7af50f1b"]]);

export { Page, Page as default };
