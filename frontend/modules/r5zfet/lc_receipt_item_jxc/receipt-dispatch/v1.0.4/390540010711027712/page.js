const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createBlock, createCommentVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "rdp",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "rdp-body" };
const _hoisted_3 = { class: "rdp-left" };
const _hoisted_4 = { class: "rdp-left__bar" };
const _hoisted_5 = { class: "rdp-badge" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "rdp-list" };
const _hoisted_8 = {
  key: 0,
  class: "rdp-skel"
};
const _hoisted_9 = {
  key: 1,
  class: "rdp-state rdp-state--err"
};
const _hoisted_10 = {
  key: 2,
  class: "rdp-state"
};
const _hoisted_11 = ["aria-current", "onClick"];
const _hoisted_12 = { class: "rdp-card__top" };
const _hoisted_13 = { class: "rdp-card__no" };
const _hoisted_14 = { class: "rdp-card__meta" };
const _hoisted_15 = { class: "rdp-card__foot" };
const _hoisted_16 = { class: "rdp-task" };
const _hoisted_17 = { class: "rdp-pager" };
const _hoisted_18 = { class: "rdp-right" };
const _hoisted_19 = {
  key: 0,
  class: "rdp-head"
};
const _hoisted_20 = { class: "rdp-head__main" };
const _hoisted_21 = { class: "rdp-head__no" };
const _hoisted_22 = { class: "rdp-chip rdp-chip--status" };
const _hoisted_23 = { class: "rdp-head__meta" };
const _hoisted_24 = {
  key: 1,
  class: "rdp-head rdp-head--idle"
};
const _hoisted_25 = { class: "rdp-stats" };
const _hoisted_26 = { class: "rdp-stat" };
const _hoisted_27 = { class: "rdp-stat" };
const _hoisted_28 = { class: "rdp-stat" };
const _hoisted_29 = { class: "rdp-stat" };
const _hoisted_30 = { class: "rdp-tablewrap" };
const _hoisted_31 = {
  key: 0,
  class: "rdp-skel rdp-skel--table"
};
const _hoisted_32 = {
  key: 1,
  class: "rdp-state rdp-state--err"
};
const _hoisted_33 = { class: "rdp-cell__name" };
const _hoisted_34 = { class: "rdp-cell__sub" };
const _hoisted_35 = { class: "rdp-reject" };
const _hoisted_36 = { class: "rdp-batch" };
const _hoisted_37 = { class: "rdp-batch__info" };
const _hoisted_38 = { class: "rdp-batch__count" };
const _hoisted_39 = { class: "rdp-reject" };
const _hoisted_40 = {
  key: 0,
  class: "rdp-tag"
};
const _hoisted_41 = { class: "rdp-batch__ops" };
const _hoisted_42 = ["disabled"];
const _hoisted_43 = ["disabled", "title"];
const _hoisted_44 = ["disabled"];
const _hoisted_45 = { class: "rdp-modal__lead" };
const _hoisted_46 = ["disabled"];
const PAGE = 8;
const SUSPEND_ID = '390530731153166336';
const IN_STORE_ID = '390530731115417600';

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


const DUTIES = ['供应商', '承运方', '仓储班组', '质检'];
const API = {
  receipts: '/api/lc/data-service/receipt_dispatch_receipts',
  items: '/api/lc/data-service/receipt_dispatch_items',
  tasks: '/api/lc/data-service/receipt_dispatch_tasks',
  workers: '/api/lc/data-service/receipt_dispatch_workers',
  exportRows: '/api/lc/data-service/receipt_dispatch_export'
};

const tab = ref('all');
const pageNo = ref(1);
const receipts = ref([]);
const itemsAll = ref([]);
const tasksAll = ref([]);
const workers = ref([]);
const selectedId = ref('');
const closedIds = ref([]);
const selectedRows = ref([]);
const wholeReceipt = ref(false);
const receiptsLoading = ref(false);
const itemsLoading = ref(false);
const receiptsError = ref('');
const itemsError = ref('');
const dispatchVisible = ref(false);
const workerId = ref('');
const duty = ref('供应商');
const diffAction = ref('');
const busy = ref(false);
const tableRef = ref(null);
let seqItems = 0;

function bodyOf(res) {
  let body = res && res.data !== undefined ? res.data : res;
  if (body && body.data !== undefined) body = body.data;
  return body || {}
}
function msgOf(err) {
  if (err && err.response && err.response.data && err.response.data.msg) return err.response.data.msg
  if (err && err.message) return err.message
  return '网络异常，请重试'
}
async function callService(url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = bodyOf(res);
  return body.rows || []
}
function money(v) {
  const n = Number(v || 0);
  return Number.isInteger(n) ? String(n) : n.toFixed(2)
}
function shortTime(v) {
  if (!v) return '未填'
  return String(v).replace('T', ' ').slice(0, 16)
}
function resultTone(v) {
  return { 合格: 'ok', 部分: 'warn', 不合格: 'bad' }[v] || 'mute'
}
function rowClass({ row }) {
  return Number(row.days_left) <= 90 ? 'row-expiring' : ''
}

const poolRows = computed(() => receipts.value.filter(r => !closedIds.value.includes(String(r.id))));
const filteredRows = computed(() => {
  let rows = poolRows.value;
  if (tab.value === 'suspend') rows = rows.filter(r => String(r.receipt_status) === SUSPEND_ID);
  if (tab.value === 'running') rows = rows.filter(r => Number(r.task_open) > 0);
  return rows
});
const pagedRows = computed(() => {
  const start = (pageNo.value - 1) * PAGE;
  return filteredRows.value.slice(start, start + PAGE)
});
const suspendCount = computed(() => poolRows.value.filter(r => String(r.receipt_status) === SUSPEND_ID).length);
const runningCount = computed(() => poolRows.value.filter(r => Number(r.task_open) > 0).length);
const cur = computed(() => receipts.value.find(r => String(r.id) === String(selectedId.value)) || null);
const curItems = computed(() => {
  const rows = itemsAll.value.filter(i => String(i.receipt_id) === String(selectedId.value));
  return rows.slice().sort((a, b) => Number(b.reject_qty) - Number(a.reject_qty))
});
const curReject = computed(() => curItems.value.reduce((sum, i) => sum + Number(i.reject_qty || 0), 0));
const selectedReject = computed(() => selectedRows.value.reduce((sum, i) => sum + Number(i.reject_qty || 0), 0));
const canClose = computed(() => !!cur.value && String(cur.value.receipt_status) === SUSPEND_ID && Number(cur.value.task_total) > 0);
const closeHint = computed(() => {
  if (!cur.value) return '先选到货单'
  if (String(cur.value.receipt_status) !== SUSPEND_ID) return '只有差异挂起单可结案'
  if (Number(cur.value.task_total) <= 0) return '先派单再结案'
  return '结案后该单移出差异池'
});
const openTasks = computed(() => tasksAll.value.filter(t => !t.finish_time).slice(0, 10));

async function loadReceipts() {
  receiptsLoading.value = true;
  receiptsError.value = '';
  try {
    receipts.value = await callService(API.receipts);
    const alive = receipts.value.filter(r => !closedIds.value.includes(String(r.id)));
    if (alive.length && !alive.some(r => String(r.id) === String(selectedId.value))) {
      selectRow(alive[0]);
    }
  } catch (err) {
    receiptsError.value = msgOf(err);
  } finally {
    receiptsLoading.value = false;
  }
}
async function loadItems() {
  const token = ++seqItems;
  itemsLoading.value = true;
  itemsError.value = '';
  try {
    const rows = await callService(API.items);
    if (token === seqItems) itemsAll.value = rows;
  } catch (err) {
    if (token === seqItems) itemsError.value = msgOf(err);
  } finally {
    if (token === seqItems) itemsLoading.value = false;
  }
}
async function loadTasks() {
  try {
    tasksAll.value = await callService(API.tasks);
  } catch (err) {
    tasksAll.value = [];
  }
}
async function loadWorkers() {
  try {
    workers.value = await callService(API.workers);
    if (!workerId.value && workers.value.length) workerId.value = String(workers.value[0].user_id);
  } catch (err) {
    workers.value = [];
  }
}
function selectRow(row) {
  selectedId.value = row.id;
  selectedRows.value = [];
  wholeReceipt.value = false;
  dispatchVisible.value = false;
  nextTick(() => {
    if (tableRef.value) tableRef.value.clearSelection();
  });
  loadItems();
}
function onSelect(rows) {
  selectedRows.value = rows;
  if (rows.length !== curItems.value.length) wholeReceipt.value = false;
}
function onTabChange() {
  pageNo.value = 1;
  if (filteredRows.value.length && !filteredRows.value.some(r => String(r.id) === String(selectedId.value))) {
    selectRow(filteredRows.value[0]);
  }
}
function toggleWhole() {
  wholeReceipt.value = !wholeReceipt.value;
  nextTick(() => {
    if (!tableRef.value) return
    if (wholeReceipt.value) tableRef.value.toggleAllSelection();
    else tableRef.value.clearSelection();
  });
}
function openDispatch() {
  if (!selectedRows.value.length) return
  if (!workerId.value && workers.value.length) workerId.value = String(workers.value[0].user_id);
  if (!diffAction.value) {
    diffAction.value = wholeReceipt.value ? '整单差异处理，按本单不合格量一次交作业人复核' : '勾选差异行交作业人复核';
  }
  dispatchVisible.value = true;
}
function taskNo(i) {
  return 'RWRW' + String(Date.now()).slice(-10) + String(i + 1).padStart(2, '0')
}
function nowText() {
  const d = new Date();
  const p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}
async function confirmDispatch() {
  if (!workerId.value) {
    ElMessage.warning('先选作业人');
    return
  }
  if (!selectedRows.value.length) {
    ElMessage.warning('先勾选差异行');
    return
  }
  busy.value = true;
  const rows = wholeReceipt.value ? [curItems.value[0]] : selectedRows.value.slice();
  const count = wholeReceipt.value ? 1 : rows.length;
  const dutyText = duty.value ? '责任方：' + duty.value + '；' : '';
  try {
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const body = {
        task_no: taskNo(i),
        receipt_id: selectedId.value,
        worker_user: Number(workerId.value),
        start_time: nowText(),
        diff_action: dutyText + diffAction.value + '（' + (row.batch_no || '整单') + '，不合格 ' + money(row.reject_qty) + '）'
      };
      const res = await request({ url: '/lowCode/data/lc_receipt_task_log_jxc', method: 'post', data: body });
      const r = bodyOf(res);
      if (r.code && r.code !== 200) throw new Error(r.msg || '写任务失败')
    }
    ElMessage.success('已生成 ' + count + ' 条收货任务并回写单据');
    dispatchVisible.value = false;
    wholeReceipt.value = false;
    if (tableRef.value) tableRef.value.clearSelection();
    await Promise.all([loadReceipts(), loadTasks()]);
    diffAction.value = '';
  } catch (err) {
    ElMessage.error(msgOf(err));
  } finally {
    busy.value = false;
  }
}
async function closeReceipt() {
  if (!canClose.value || busy.value) return
  busy.value = true;
  try {
    const res = await request({
      url: '/lowCode/data/lc_receipt_jxc/' + cur.value.id,
      method: 'put',
      data: {
        receipt_no: cur.value.receipt_no,
        order_id: cur.value.order_id,
        arrive_time: String(cur.value.arrive_time || '').replace('T', ' '),
        receive_user: cur.value.receive_user || 1,
        carrier_name: cur.value.carrier_name || '',
        check_result: cur.value.check_result,
        item_list: curItems.value.map(i => String(i.id)),
        receipt_status: IN_STORE_ID
      }
    });
    const r = bodyOf(res);
    if (r.code && r.code !== 200) throw new Error(r.msg || '写状态失败')
    ElMessage.success('已结案，' + cur.value.receipt_no + ' 转为已入库');
    const closedId = String(cur.value.id);
    if (!closedIds.value.includes(closedId)) closedIds.value.push(closedId);
    selectedId.value = '';
    await loadReceipts();
    await loadTasks();
  } catch (err) {
    ElMessage.error(msgOf(err));
  } finally {
    busy.value = false;
  }
}
async function exportRejects() {
  if (!cur.value) return
  try {
    const rows = (await callService(API.exportRows)).filter(r => String(r.receipt_id) === String(selectedId.value) && Number(r.reject_qty) > 0);
    if (!rows.length) {
      ElMessage.warning('本单没有不合格行可导出');
      return
    }
    const head = ['入库单号', '批次号', '商品', '规格', '到货数量', '合格数量', '不合格数量', '效期止'];
    const lines = [head.join(',')].concat(rows.map(r => [
      r.receipt_no, r.batch_no, r.product_name, r.product_spec, r.arrive_qty, r.qualified_qty, r.reject_qty, r.expire_date
    ].map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')));
    const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (cur.value.receipt_no || 'receipt') + '-不合格清单.csv';
    a.click();
    URL.revokeObjectURL(url);
    ElMessage.success('已导出 ' + rows.length + ' 行不合格清单');
  } catch (err) {
    ElMessage.error(msgOf(err));
  }
}

onMounted(async () => {
  await Promise.all([loadWorkers(), loadTasks()]);
  await loadReceipts();
  if (selectedId.value) await loadItems();
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tab).value = $event)),
          class: "rdp-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '差异池 ' + poolRows.value.length,
              name: "all"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '差异挂起 ' + suspendCount.value,
              name: "suspend"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '进行中 ' + runningCount.value,
              name: "running"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("span", _hoisted_5, toDisplayString(filteredRows.value.length) + " 单", 1),
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "rdp-dim" }, "按到货时间倒序", -1)),
          createElementVNode("button", {
            type: "button",
            class: "rdp-btn rdp-btn--ghost",
            disabled: receiptsLoading.value,
            onClick: loadReceipts
          }, "刷新", 8, _hoisted_6)
        ]),
        createElementVNode("div", _hoisted_7, [
          (receiptsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_8, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: 'sk' + n,
                    class: "rdp-skel__row"
                  })
                }), 64))
              ]))
            : (receiptsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  createElementVNode("p", null, toDisplayString(receiptsError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "rdp-btn",
                    onClick: loadReceipts
                  }, "重试")
                ]))
              : (!pagedRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_10, [...(_cache[8] || (_cache[8] = [
                    createElementVNode("p", null, "当前口径没有到货单", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pagedRows.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["rdp-card", { 'is-active': String(row.id) === String(selectedId.value) }]),
                      "aria-current": String(row.id) === String(selectedId.value) ? 'true' : 'false',
                      onClick: $event => (selectRow(row))
                    }, [
                      createElementVNode("span", _hoisted_12, [
                        createElementVNode("span", _hoisted_13, toDisplayString(row.receipt_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["rdp-chip", 'is-' + resultTone(row.check_result)])
                        }, toDisplayString(row.check_result), 3)
                      ]),
                      createElementVNode("span", _hoisted_14, [
                        createElementVNode("span", null, toDisplayString(row.status_label), 1),
                        _cache[9] || (_cache[9] = createElementVNode("span", { class: "rdp-dot" }, "·", -1)),
                        createElementVNode("span", null, toDisplayString(shortTime(row.arrive_time)), 1)
                      ]),
                      createElementVNode("span", _hoisted_15, [
                        createElementVNode("span", null, "差异 " + toDisplayString(money(row.reject_sum)), 1),
                        createElementVNode("span", _hoisted_16, "已派 " + toDisplayString(row.task_total) + " / 完成 " + toDisplayString(row.task_done), 1)
                      ])
                    ], 10, _hoisted_11))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_17, [
          createVNode(_component_el_pagination, {
            "current-page": pageNo.value,
            "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((pageNo).value = $event)),
            "page-size": PAGE,
            total: filteredRows.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_18, [
        (cur.value)
          ? (openBlock(), createElementBlock("header", _hoisted_19, [
              createElementVNode("div", _hoisted_20, [
                createElementVNode("span", _hoisted_21, toDisplayString(cur.value.receipt_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["rdp-chip", 'is-' + resultTone(cur.value.check_result)])
                }, toDisplayString(cur.value.check_result), 3),
                createElementVNode("span", _hoisted_22, toDisplayString(cur.value.status_label), 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                createElementVNode("span", null, "订单 " + toDisplayString(cur.value.order_no || cur.value.order_id), 1),
                _cache[10] || (_cache[10] = createElementVNode("span", { class: "rdp-dot" }, "·", -1)),
                createElementVNode("span", null, "到货 " + toDisplayString(shortTime(cur.value.arrive_time)), 1),
                _cache[11] || (_cache[11] = createElementVNode("span", { class: "rdp-dot" }, "·", -1)),
                createElementVNode("span", null, toDisplayString(cur.value.carrier_name || '未填承运方'), 1)
              ])
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[12] || (_cache[12] = [
              createElementVNode("span", null, "选择左侧到货单，查看差异行并派单", -1)
            ]))])),
        createElementVNode("div", _hoisted_25, [
          createElementVNode("span", _hoisted_26, [
            createElementVNode("b", null, toDisplayString(curItems.value.length), 1),
            _cache[13] || (_cache[13] = createTextVNode(" 差异行", -1))
          ]),
          createElementVNode("span", _hoisted_27, [
            createElementVNode("b", null, toDisplayString(money(curReject.value)), 1),
            _cache[14] || (_cache[14] = createTextVNode(" 合计不合格", -1))
          ]),
          createElementVNode("span", _hoisted_28, [
            createElementVNode("b", null, toDisplayString(cur.value ? cur.value.task_total : 0), 1),
            _cache[15] || (_cache[15] = createTextVNode(" 已派任务", -1))
          ]),
          createElementVNode("span", _hoisted_29, [
            createElementVNode("b", null, toDisplayString(cur.value ? cur.value.task_done : 0), 1),
            _cache[16] || (_cache[16] = createTextVNode(" 已完成", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_30, [
          (itemsLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("i", {
                    key: 'ts' + n,
                    class: "rdp-skel__row"
                  })
                }), 64))
              ]))
            : (itemsError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createElementVNode("p", null, toDisplayString(itemsError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "rdp-btn",
                    onClick: loadItems
                  }, "重试")
                ]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 2,
                  ref_key: "tableRef",
                  ref: tableRef,
                  data: curItems.value,
                  "row-key": "id",
                  class: "rdp-table",
                  height: "100%",
                  "empty-text": "本单没有差异行",
                  "row-class-name": rowClass,
                  onSelectionChange: onSelect
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "42"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "product_name",
                      label: "商品",
                      "min-width": "150"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("div", _hoisted_33, toDisplayString(scope.row.product_name || '商品 ' + scope.row.product_id), 1),
                        createElementVNode("div", _hoisted_34, toDisplayString(scope.row.product_spec || '未填规格'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "batch_no",
                      label: "批次",
                      width: "118"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "expire_date",
                      label: "效期止",
                      width: "118"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass({ 'rdp-warn': Number(scope.row.days_left) <= 90 })
                        }, toDisplayString(scope.row.expire_date || '未填'), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "days_left",
                      label: "剩余天数",
                      width: "92",
                      align: "right"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass({ 'rdp-warn': Number(scope.row.days_left) <= 90 })
                        }, toDisplayString(scope.row.days_left), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "arrive_qty",
                      label: "到货",
                      width: "78",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "qualified_qty",
                      label: "合格",
                      width: "78",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "reject_qty",
                      label: "不合格",
                      width: "84",
                      align: "right"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("b", _hoisted_35, toDisplayString(money(scope.row.reject_qty)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "location_name",
                      label: "建议库位",
                      "min-width": "110"
                    }, {
                      default: withCtx((scope) => [
                        createTextVNode(toDisplayString(scope.row.location_name || '未指定'), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]))
        ]),
        createElementVNode("footer", _hoisted_36, [
          createElementVNode("div", _hoisted_37, [
            createElementVNode("span", _hoisted_38, [
              _cache[17] || (_cache[17] = createTextVNode("已选 ", -1)),
              createElementVNode("b", null, toDisplayString(selectedRows.value.length), 1),
              _cache[18] || (_cache[18] = createTextVNode(" 行", -1))
            ]),
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "rdp-dot" }, "·", -1)),
            createElementVNode("span", null, [
              _cache[19] || (_cache[19] = createTextVNode("合计不合格 ", -1)),
              createElementVNode("b", _hoisted_39, toDisplayString(money(selectedReject.value)), 1)
            ]),
            (wholeReceipt.value)
              ? (openBlock(), createElementBlock("span", _hoisted_40, "整单勾选"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_41, [
            createElementVNode("button", {
              type: "button",
              class: "rdp-btn rdp-btn--ghost",
              onClick: toggleWhole
            }, toDisplayString(wholeReceipt.value ? '取消整单' : '整单勾选'), 1),
            createElementVNode("button", {
              type: "button",
              class: "rdp-btn rdp-btn--ghost",
              disabled: !curItems.value.length,
              onClick: exportRejects
            }, "导出", 8, _hoisted_42),
            createElementVNode("button", {
              type: "button",
              class: "rdp-btn rdp-btn--ghost",
              disabled: !canClose.value,
              title: closeHint.value,
              onClick: closeReceipt
            }, "结案", 8, _hoisted_43),
            createElementVNode("button", {
              type: "button",
              class: "rdp-btn rdp-btn--primary",
              disabled: !selectedRows.value.length,
              onClick: openDispatch
            }, " 派单 ", 8, _hoisted_44)
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dispatchVisible.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((dispatchVisible).value = $event)),
      title: "派单：生成收货任务",
      width: "760px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "rdp-btn rdp-btn--ghost",
          onClick: _cache[5] || (_cache[5] = $event => (dispatchVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "rdp-btn rdp-btn--primary",
          disabled: busy.value,
          onClick: confirmDispatch
        }, toDisplayString(busy.value ? '正在生成' : '确认派单'), 9, _hoisted_46)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_45, " 本单 " + toDisplayString(cur.value ? cur.value.receipt_no : '') + " · 已选 " + toDisplayString(selectedRows.value.length) + " 行 · 合计不合格 " + toDisplayString(money(selectedReject.value)), 1),
        createVNode(_component_el_form, {
          "label-width": "86px",
          class: "rdp-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "作业人",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: workerId.value,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((workerId).value = $event)),
                  placeholder: "选择收货作业人",
                  style: {"width":"240px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(workers.value, (w) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: w.user_id,
                        label: w.user_name,
                        value: String(w.user_id)
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "责任方" }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: duty.value,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((duty).value = $event)),
                  style: {"width":"240px"}
                }, {
                  default: withCtx(() => [
                    (openBlock(), createElementBlock(Fragment, null, renderList(DUTIES, (d) => {
                      return createVNode(_component_el_option, {
                        key: d,
                        label: d,
                        value: d
                      }, null, 8, ["label", "value"])
                    }), 64))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "差异处理" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: diffAction.value,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((diffAction).value = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "120",
                  "show-word-limit": "",
                  placeholder: "写清处理方式，如：不合格品隔离并转售后"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[21] || (_cache[21] = createElementVNode("div", { class: "rdp-modal__t" }, "待派差异行", -1)),
        createVNode(_component_el_table, {
          data: selectedRows.value,
          size: "small",
          "max-height": "150",
          "empty-text": "没有选中差异行"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "batch_no",
              label: "批次",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "reject_qty",
              label: "不合格量",
              width: "90",
              align: "right"
            }),
            createVNode(_component_el_table_column, {
              prop: "expire_date",
              label: "效期止",
              width: "110"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[22] || (_cache[22] = createElementVNode("div", { class: "rdp-modal__t" }, "在办任务（派单前核对作业人负荷）", -1)),
        createVNode(_component_el_table, {
          data: openTasks.value,
          size: "small",
          "max-height": "180",
          "empty-text": "该作业人没有在办任务"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "task_no",
              label: "任务编号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "receipt_no",
              label: "入库单",
              width: "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "start_time",
              label: "开始时间",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "task_label",
              label: "状态",
              width: "90"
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8ece9000"]]);

export { Page, Page as default };
