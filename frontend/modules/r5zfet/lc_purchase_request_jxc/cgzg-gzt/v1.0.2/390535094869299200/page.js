const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "cgz-body" };
const _hoisted_2 = { class: "cgz-col cgz-col--queue" };
const _hoisted_3 = { class: "cgz-qhead" };
const _hoisted_4 = { class: "cgz-badge" };
const _hoisted_5 = ["disabled"];
const _hoisted_6 = { class: "cgz-qbody" };
const _hoisted_7 = {
  key: 0,
  class: "cgz-sk"
};
const _hoisted_8 = {
  key: 1,
  class: "cgz-state cgz-state--err"
};
const _hoisted_9 = {
  key: 2,
  class: "cgz-state"
};
const _hoisted_10 = ["aria-current", "onClick"];
const _hoisted_11 = { class: "cgz-card__top" };
const _hoisted_12 = { class: "cgz-card__no" };
const _hoisted_13 = { class: "cgz-card__line" };
const _hoisted_14 = { class: "cgz-card__meta" };
const _hoisted_15 = { class: "cgz-card__qty" };
const _hoisted_16 = { class: "cgz-qfoot" };
const _hoisted_17 = { class: "cgz-col cgz-col--detail" };
const _hoisted_18 = {
  key: 0,
  class: "cgz-state cgz-state--err"
};
const _hoisted_19 = { class: "cgz-dhead" };
const _hoisted_20 = { class: "cgz-dhead__no" };
const _hoisted_21 = { class: "cgz-dhead__urg" };
const _hoisted_22 = { class: "cgz-fields" };
const _hoisted_23 = { class: "cgz-field" };
const _hoisted_24 = { class: "cgz-field" };
const _hoisted_25 = { class: "cgz-field" };
const _hoisted_26 = { class: "cgz-field" };
const _hoisted_27 = { class: "cgz-block" };
const _hoisted_28 = { class: "cgz-prod" };
const _hoisted_29 = { class: "cgz-dim" };
const _hoisted_30 = { class: "cgz-prod__qty" };
const _hoisted_31 = { class: "cgz-block" };
const _hoisted_32 = { class: "cgz-sup" };
const _hoisted_33 = { class: "cgz-dim" };
const _hoisted_34 = { class: "cgz-block" };
const _hoisted_35 = { class: "cgz-h" };
const _hoisted_36 = { class: "cgz-dim" };
const _hoisted_37 = {
  key: 0,
  class: "cgz-dim"
};
const _hoisted_38 = { class: "cgz-sum" };
const _hoisted_39 = { class: "cgz-block" };
const _hoisted_40 = { class: "cgz-note" };
const _hoisted_41 = {
  key: 2,
  class: "cgz-state"
};
const _hoisted_42 = { class: "cgz-col cgz-col--act" };
const _hoisted_43 = { class: "cgz-act" };
const _hoisted_44 = ["disabled"];
const _hoisted_45 = ["disabled"];
const _hoisted_46 = ["disabled"];
const _hoisted_47 = { class: "cgz-kpi" };
const _hoisted_48 = { class: "cgz-kpi__item" };
const _hoisted_49 = { class: "cgz-kpi__item" };
const _hoisted_50 = { class: "cgz-tl" };
const _hoisted_51 = { class: "cgz-h" };
const _hoisted_52 = { class: "cgz-dim" };
const _hoisted_53 = {
  key: 0,
  class: "cgz-state cgz-state--err"
};
const _hoisted_54 = {
  key: 1,
  class: "cgz-tl__list"
};
const _hoisted_55 = { class: "cgz-tl__body" };
const _hoisted_56 = {
  key: 0,
  class: "cgz-tl__reason"
};
const _hoisted_57 = {
  key: 0,
  class: "cgz-err"
};
const _hoisted_58 = ["disabled"];
const _hoisted_59 = ["disabled"];
const PAGE = 6;
// 订单状态「待确认」字典值（lc_purchase_order_jxc.order_status：草稿/待确认/在途/部分到货/已关闭）
const ORDER_STATUS_CONFIRM = '390530720495439872';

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


const API = {
  queue: '/api/lc/data-service/cgzg_queue',
  done: '/api/lc/data-service/cgzg_done',
  detail: '/api/lc/data-service/cgzg_detail',
  supplier: '/api/lc/data-service/cgzg_supplier',
  price: '/api/lc/data-service/cgzg_price',
  approve: '/api/lc/data-service/cgzg_approve',
  status: '/api/lc/data-service/cgzg_status'
};

const tab = ref('pending');
const pageNo = ref(1);
const busy = ref(false);
const queueLoading = ref(false);
const queueError = ref('');
const detailError = ref('');
const timelineError = ref('');
const queueRows = ref([]);
const doneRows = ref([]);
const detailRows = ref([]);
const supplierRows = ref([]);
const priceRowsAll = ref([]);
const timelineRemote = ref([]);
const localTrail = ref([]);
const selectedId = ref('');
const statusRows = ref([]);
const rejectVisible = ref(false);
const rejectReason = ref('');
const rejectError = ref('');
const transferVisible = ref(false);
const handledCount = ref(0);
let seqDetail = 0;

function msgOf(err) {
  if (err && err.response && err.response.data && err.response.data.msg) return err.response.data.msg
  if (err && err.message) return err.message
  return '网络异常'
}
function bodyOf(res) {
  let body = res && res.data !== undefined ? res.data : res;
  if (body && body.data !== undefined) body = body.data;
  return body || {}
}
async function callService(url) {
  const res = await request({ url: url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = bodyOf(res);
  return body.rows || []
}
function pad(n) {
  return String(n).padStart(2, '0')
}
function today() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
}
function nowText() {
  const d = new Date();
  return today() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}
function statusTone(label) {
  return { 待审: 'wait', 已审: 'ok', 驳回: 'bad', 已下单: 'done', 草稿: 'mute' }[label] || 'mute'
}
function reasonOf(text) {
  const s = String(text || '');
  return s.indexOf('驳回理由：') === 0 ? s.slice(5) : ''
}
function statusId(label) {
  const hit = statusRows.value.find(item => item.status_label === label);
  return hit ? hit.status_id : ''
}

const viewRows = computed(() => {
  if (tab.value === 'done') return doneRows.value.filter(row => row.status_label === '已审' || row.status_label === '已下单')
  if (tab.value === 'mine') return doneRows.value
  return queueRows.value
});
const pagedRows = computed(() => viewRows.value.slice((pageNo.value - 1) * PAGE, pageNo.value * PAGE));
const tabCount = computed(() => viewRows.value.length);
const cur = computed(() => detailRows.value.find(row => row.id === selectedId.value) || null);
const curSupplier = computed(() => {
  if (!cur.value) return null
  return supplierRows.value.find(item => item.id === cur.value.suggest_supplier) || null
});
const curPrice = computed(() => {
  if (!cur.value) return []
  return priceRowsAll.value.filter(item => item.product_id === cur.value.product_list)
});
const priceStat = computed(() => {
  const nums = priceList.value.map(item => Number(item.unit_price)).filter(n => !isNaN(n) && n > 0);
  if (!nums.length) return { avg: 0, min: 0, max: 0 }
  const sum = nums.reduce((a, b) => a + b, 0);
  return {
    avg: Math.round(sum / nums.length * 100) / 100,
    min: Math.min.apply(null, nums),
    max: Math.max.apply(null, nums)
  }
});
const priceList = computed(() => (curPrice.value.length ? curPrice.value : priceRowsAll.value.slice(0, 8)));
const priceFallback = computed(() => curPrice.value.length === 0 && priceRowsAll.value.length > 0);
const productFallbackLabel = computed(() => '关联商品 ID ' + (cur.value ? (cur.value.product_list || '未登记') : '未登记'));
const timeline = computed(() => localTrail.value.concat(timelineRemote.value).slice(0, 24));
const canApprove = computed(() => !!cur.value && cur.value.status_label === '待审' && !busy.value);
const canTransfer = computed(() => !!cur.value && cur.value.status_label === '已审' && !busy.value);
const transferPreview = computed(() => (curPrice.value.length ? curPrice.value : priceRowsAll.value).slice(0, 10));
const estimateAmount = computed(() => {
  const avg = priceStat.value.avg;
  if (!cur.value || !avg) return 0
  return Math.round(avg * Number(cur.value.total_qty || 0) * 100) / 100
});

async function loadStatus() {
  try {
    statusRows.value = await callService(API.status);
  } catch (e) {
    ElMessage.warning('状态字典加载失败：' + msgOf(e));
  }
}
async function loadQueue() {
  queueLoading.value = true;
  queueError.value = '';
  try {
    queueRows.value = await callService(API.queue);
    const exists = queueRows.value.some(row => row.id === selectedId.value);
    if (!exists && queueRows.value.length) selectedId.value = queueRows.value[0].id;
  } catch (e) {
    queueError.value = '待审队列加载失败：' + msgOf(e);
  } finally {
    queueLoading.value = false;
  }
}
async function loadDone() {
  try {
    doneRows.value = await callService(API.done);
  } catch (e) {
    queueError.value = '已审清单加载失败：' + msgOf(e);
  }
}
async function loadDetail() {
  const mine = ++seqDetail;
  detailError.value = '';
  try {
    const rows = await callService(API.detail);
    if (mine !== seqDetail) return
    detailRows.value = rows;
  } catch (e) {
    if (mine !== seqDetail) return
    detailError.value = '申请详情加载失败：' + msgOf(e);
  }
}
async function loadSupport() {
  try {
    supplierRows.value = await callService(API.supplier);
  } catch (e) {
    ElMessage.warning('供应商准入加载失败：' + msgOf(e));
  }
  try {
    priceRowsAll.value = await callService(API.price);
  } catch (e) {
    ElMessage.warning('近三月成交价加载失败：' + msgOf(e));
  }
}
async function loadTimeline() {
  timelineError.value = '';
  try {
    const rows = await callService(API.approve);
    timelineRemote.value = rows.map(row => Object.assign({}, row, { reason: reasonOf(row.summary) }));
  } catch (e) {
    timelineError.value = '时间轴加载失败：' + msgOf(e);
  }
}
function reloadQueue() {
  loadQueue();
  loadDone();
  loadTimeline();
}
function selectRow(row) {
  if (!row) return
  selectedId.value = row.id;
  if (!detailRows.value.length) loadDetail();
}
function onTabChange() {
  pageNo.value = 1;
  if (tab.value === 'pending') {
    loadQueue();
  } else {
    loadDone();
  }
  const first = viewRows.value[0];
  if (first) selectRow(first);
}
function move(step) {
  const list = pagedRows.value;
  if (!list.length) return
  const idx = list.findIndex(row => row.id === selectedId.value);
  const next = list[Math.min(Math.max(idx + step, 0), list.length - 1)];
  if (next) selectRow(next);
}
function onKey(event) {
  if (!event.altKey) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(-1);
    }
    return
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    approve();
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    openReject();
  }
}
async function putRequest(id, data) {
  return request({ url: '/lowCode/data/lc_purchase_request_jxc/' + id, method: 'put', data: data })
}
async function advance(prevId) {
  const idx = queueRows.value.findIndex(row => row.id === prevId);
  await Promise.all([loadQueue(), loadDone(), loadTimeline(), loadDetail()]);
  const next = queueRows.value[Math.min(Math.max(idx, 0), Math.max(queueRows.value.length - 1, 0))];
  if (next) selectRow(next);
  pageNo.value = 1;
}
async function approve() {
  if (!canApprove.value) return
  const row = cur.value;
  const sid = statusId('已审');
  if (!sid) {
    ElMessage.warning('状态字典未就绪，无法提交');
    return
  }
  busy.value = true;
  try {
    await putRequest(row.id, { request_status: sid });
    handledCount.value += 1;
    localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '已审', update_time: nowText(), reason: '' });
    ElMessage.success('已通过 ' + row.request_no + '，正在推进下一条');
    await advance(row.id);
  } catch (e) {
    ElMessage.error('通过失败：' + msgOf(e) + '，可重试本条');
  } finally {
    busy.value = false;
  }
}
function openReject() {
  if (!canApprove.value) return
  rejectReason.value = '';
  rejectError.value = '';
  rejectVisible.value = true;
}
async function submitReject() {
  const reason = rejectReason.value.trim();
  if (!reason) {
    rejectError.value = '驳回理由必填：未填写不会写库';
    return
  }
  const row = cur.value;
  const sid = statusId('驳回');
  if (!row || !sid) return
  busy.value = true;
  try {
    await putRequest(row.id, { request_status: sid, summary: '驳回理由：' + reason + '（采购主管 ' + today() + '）' });
    handledCount.value += 1;
    localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '驳回', update_time: nowText(), reason: '驳回理由：' + reason });
    rejectVisible.value = false;
    ElMessage.success('已驳回 ' + row.request_no);
    await advance(row.id);
  } catch (e) {
    rejectError.value = '驳回失败：' + msgOf(e) + '，可重试本条';
  } finally {
    busy.value = false;
  }
}
function openTransfer() {
  if (!canTransfer.value) return
  transferVisible.value = true;
}
async function submitTransfer() {
  const row = cur.value;
  const amount = estimateAmount.value;
  if (!row || !amount) {
    ElMessage.warning('缺少近三月成交价，无法估算订单金额');
    return
  }
  busy.value = true;
  try {
    const orderNo = 'CGDD' + String(row.request_no || '').replace(/[^0-9]/g, '').slice(-10) + String(Date.now()).slice(-3);
    await request({
      url: '/lowCode/data/lc_purchase_order_jxc',
      method: 'post',
      data: {
        order_no: orderNo,
        supplier_id: row.suggest_supplier,
        request_id: row.id,
        order_date: today(),
        delivery_date: row.need_date,
        order_amount: amount,
        order_status: ORDER_STATUS_CONFIRM,
        summary: '由采购申请 ' + row.request_no + ' 转单（金额按近三月均价估算）'
      }
    });
    const sid = statusId('已下单');
    if (sid) await putRequest(row.id, { request_status: sid });
    handledCount.value += 1;
    localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '已下单', update_time: nowText(), reason: '转入采购订单 ' + orderNo });
    transferVisible.value = false;
    ElMessage.success('已生成采购订单 ' + orderNo);
    await advance(row.id);
  } catch (e) {
    ElMessage.error('转下单失败：' + msgOf(e) + '，可重试本条');
  } finally {
    busy.value = false;
  }
}

onMounted(() => {
  loadStatus();
  loadDetail();
  loadTimeline();
  loadSupport();
  loadQueue();
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", {
    class: "cgz",
    "data-page-archetype": "A4",
    tabindex: "0",
    onKeydown: onKey
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("aside", _hoisted_2, [
        createVNode(_component_el_tabs, {
          modelValue: tab.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tab).value = $event)),
          class: "cgz-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "待审",
              name: "pending"
            }),
            createVNode(_component_el_tab_pane, {
              label: "已审",
              name: "done"
            }),
            createVNode(_component_el_tab_pane, {
              label: "我审过",
              name: "mine"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_3, [
          createElementVNode("span", _hoisted_4, toDisplayString(tabCount.value) + " 条", 1),
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "cgz-dim" }, "按需求日期升序", -1)),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--ghost",
            disabled: queueLoading.value,
            onClick: reloadQueue
          }, "刷新", 8, _hoisted_5)
        ]),
        createElementVNode("div", _hoisted_6, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_7, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: 's' + n,
                    class: "cgz-sk__row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_8, [
                  createElementVNode("p", null, toDisplayString(queueError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "cgz-btn",
                    onClick: reloadQueue
                  }, "重试")
                ]))
              : (!pagedRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_9, [...(_cache[8] || (_cache[8] = [
                    createElementVNode("p", null, "当前页签暂无待审申请", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pagedRows.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["cgz-card", { 'is-active': row.id === selectedId.value }]),
                      "aria-current": row.id === selectedId.value ? 'true' : 'false',
                      onClick: $event => (selectRow(row))
                    }, [
                      createElementVNode("span", _hoisted_11, [
                        createElementVNode("span", _hoisted_12, toDisplayString(row.request_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["cgz-chip", 'is-' + statusTone(row.status_label)])
                        }, toDisplayString(row.status_label), 3)
                      ]),
                      createElementVNode("span", _hoisted_13, toDisplayString(row.product_name || '未关联商品') + " · " + toDisplayString(row.supplier_name || '未指定供应商'), 1),
                      createElementVNode("span", _hoisted_14, [
                        createElementVNode("span", null, "需求 " + toDisplayString(row.need_date), 1),
                        createElementVNode("span", _hoisted_15, "申请 " + toDisplayString(row.total_qty), 1)
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["cgz-card__urg", { 'is-tight': Number(row.days_left) <= 7 }])
                      }, " 剩余 " + toDisplayString(row.days_left) + " 天 ", 3)
                    ], 10, _hoisted_10))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_16, [
          createVNode(_component_el_pagination, {
            "current-page": pageNo.value,
            "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((pageNo).value = $event)),
            "page-size": PAGE,
            total: viewRows.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_17, [
        (detailError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("p", null, toDisplayString(detailError.value), 1),
              createElementVNode("button", {
                type: "button",
                class: "cgz-btn",
                onClick: loadDetail
              }, "重试")
            ]))
          : (cur.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_19, [
                  createElementVNode("span", _hoisted_20, toDisplayString(cur.value.request_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["cgz-chip", 'is-' + statusTone(cur.value.status_label)])
                  }, toDisplayString(cur.value.status_label), 3),
                  createElementVNode("span", _hoisted_21, "剩余 " + toDisplayString(cur.value.days_left) + " 天", 1)
                ]),
                createElementVNode("div", _hoisted_22, [
                  createElementVNode("div", _hoisted_23, [
                    _cache[9] || (_cache[9] = createElementVNode("label", null, "申请日期", -1)),
                    createElementVNode("b", null, toDisplayString(cur.value.apply_date), 1)
                  ]),
                  createElementVNode("div", _hoisted_24, [
                    _cache[10] || (_cache[10] = createElementVNode("label", null, "需求日期", -1)),
                    createElementVNode("b", null, toDisplayString(cur.value.need_date), 1)
                  ]),
                  createElementVNode("div", _hoisted_25, [
                    _cache[11] || (_cache[11] = createElementVNode("label", null, "申请数量", -1)),
                    createElementVNode("b", null, toDisplayString(cur.value.total_qty), 1)
                  ]),
                  createElementVNode("div", _hoisted_26, [
                    _cache[12] || (_cache[12] = createElementVNode("label", null, "申请部门", -1)),
                    createElementVNode("b", null, toDisplayString(cur.value.apply_dept), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_27, [
                  _cache[13] || (_cache[13] = createElementVNode("div", { class: "cgz-h" }, "申请商品", -1)),
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("b", null, toDisplayString(cur.value.product_name || productFallbackLabel.value), 1),
                    createElementVNode("span", _hoisted_29, toDisplayString(cur.value.product_spec || '规格未登记'), 1),
                    createElementVNode("em", _hoisted_30, "申请 " + toDisplayString(cur.value.total_qty), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_31, [
                  _cache[14] || (_cache[14] = createElementVNode("div", { class: "cgz-h" }, "建议供应商准入", -1)),
                  createElementVNode("div", _hoisted_32, [
                    createElementVNode("b", null, toDisplayString(cur.value.supplier_name || '未指定供应商'), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["cgz-chip", 'is-' + (cur.value.access_label === '合格供应商' ? 'ok' : (cur.value.access_label === '冻结' ? 'bad' : 'wait'))])
                    }, toDisplayString(cur.value.access_label || '准入未知'), 3),
                    createElementVNode("span", _hoisted_33, toDisplayString(curSupplier.value ? curSupplier.value.account_period + ' 天账期' : ''), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_34, [
                  createElementVNode("div", _hoisted_35, [
                    _cache[15] || (_cache[15] = createTextVNode("近三月成交价 ", -1)),
                    createElementVNode("span", _hoisted_36, toDisplayString(curPrice.value.length) + " 条", 1)
                  ]),
                  (priceFallback.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_37, "本商品未匹配到成交记录，显示最近成交"))
                    : createCommentVNode("", true),
                  createElementVNode("div", _hoisted_38, [
                    createElementVNode("span", null, [
                      _cache[16] || (_cache[16] = createTextVNode("均价 ", -1)),
                      createElementVNode("b", null, toDisplayString(priceStat.value.avg || '无'), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[17] || (_cache[17] = createTextVNode("最低 ", -1)),
                      createElementVNode("b", null, toDisplayString(priceStat.value.min || '无'), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[18] || (_cache[18] = createTextVNode("最高 ", -1)),
                      createElementVNode("b", null, toDisplayString(priceStat.value.max || '无'), 1)
                    ])
                  ]),
                  createVNode(_component_el_table, {
                    data: priceList.value,
                    size: "small",
                    height: "188",
                    "empty-text": "近三月无成交记录"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "trade_date",
                        label: "成交日期",
                        width: "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "unit_price",
                        label: "成交单价",
                        width: "96"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "order_qty",
                        label: "数量",
                        width: "70"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "discount_rate",
                        label: "折扣率"
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])
                ]),
                createElementVNode("div", _hoisted_39, [
                  _cache[19] || (_cache[19] = createElementVNode("div", { class: "cgz-h" }, "审批备注", -1)),
                  createElementVNode("p", _hoisted_40, toDisplayString(cur.value.summary || '无审批备注'), 1)
                ])
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[20] || (_cache[20] = [
                createElementVNode("p", null, "请选择左栏一张待审申请", -1)
              ]))]))
      ]),
      createElementVNode("aside", _hoisted_42, [
        createElementVNode("div", _hoisted_43, [
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--ok",
            disabled: !canApprove.value,
            onClick: approve
          }, "通 过", 8, _hoisted_44),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--bad",
            disabled: !canApprove.value,
            onClick: openReject
          }, "驳 回", 8, _hoisted_45),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--primary",
            disabled: !canTransfer.value,
            onClick: openTransfer
          }, "转下单", 8, _hoisted_46)
        ]),
        createElementVNode("div", _hoisted_47, [
          createElementVNode("div", _hoisted_48, [
            createElementVNode("em", null, toDisplayString(queueRows.value.length), 1),
            _cache[21] || (_cache[21] = createElementVNode("span", null, "待审", -1))
          ]),
          createElementVNode("div", _hoisted_49, [
            createElementVNode("em", null, toDisplayString(handledCount.value), 1),
            _cache[22] || (_cache[22] = createElementVNode("span", null, "本次已处理", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_50, [
          createElementVNode("div", _hoisted_51, [
            _cache[23] || (_cache[23] = createTextVNode("审批时间轴 ", -1)),
            createElementVNode("span", _hoisted_52, toDisplayString(timeline.value.length) + " 条", 1)
          ]),
          (timelineError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_53, [
                createElementVNode("p", null, toDisplayString(timelineError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "cgz-btn",
                  onClick: loadTimeline
                }, "重试")
              ]))
            : (openBlock(), createElementBlock("ol", _hoisted_54, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (item) => {
                  return (openBlock(), createElementBlock("li", {
                    key: item.id,
                    class: normalizeClass(["cgz-tl__item", 'is-' + statusTone(item.status_label)])
                  }, [
                    _cache[24] || (_cache[24] = createElementVNode("span", { class: "cgz-tl__dot" }, null, -1)),
                    createElementVNode("div", _hoisted_55, [
                      createElementVNode("b", null, toDisplayString(item.request_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["cgz-chip", 'is-' + statusTone(item.status_label)])
                      }, toDisplayString(item.status_label), 3),
                      createElementVNode("small", null, toDisplayString(item.update_time), 1),
                      (item.reason)
                        ? (openBlock(), createElementBlock("p", _hoisted_56, toDisplayString(item.reason), 1))
                        : createCommentVNode("", true)
                    ])
                  ], 2))
                }), 128))
              ]))
        ]),
        _cache[25] || (_cache[25] = createElementVNode("div", { class: "cgz-keys" }, "Alt+Enter 通过 · Alt+Backspace 驳回 · ↑↓ 切单", -1))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: rejectVisible.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((rejectVisible).value = $event)),
      title: "驳回采购申请",
      width: "460px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn",
          onClick: _cache[3] || (_cache[3] = $event => (rejectVisible.value = false))
        }, "取 消"),
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn cgz-btn--bad",
          disabled: busy.value,
          onClick: submitReject
        }, "确认驳回", 8, _hoisted_58)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, { "label-width": "88px" }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "申请单号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(cur.value ? cur.value.request_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "驳回理由",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: rejectReason.value,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((rejectReason).value = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "120",
                  "show-word-limit": "",
                  placeholder: "必填：写清不予采购的原因"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (rejectError.value)
          ? (openBlock(), createElementBlock("p", _hoisted_57, toDisplayString(rejectError.value), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: transferVisible.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((transferVisible).value = $event)),
      title: "转采购订单",
      width: "640px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn",
          onClick: _cache[5] || (_cache[5] = $event => (transferVisible.value = false))
        }, "取 消"),
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn cgz-btn--primary",
          disabled: busy.value || !estimateAmount.value,
          onClick: submitTransfer
        }, "确认生成订单", 8, _hoisted_59)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "申请单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(cur.value ? cur.value.request_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "供应商" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(cur.value ? cur.value.supplier_name : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "商品" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(cur.value ? cur.value.product_name : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请数量" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(cur.value ? cur.value.total_qty : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "交货日期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(cur.value ? cur.value.need_date : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "订单金额（估价）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(estimateAmount.value), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[26] || (_cache[26] = createElementVNode("div", { class: "cgz-h cgz-h--sub" }, "近三月同商品成交明细", -1)),
        createVNode(_component_el_table, {
          data: transferPreview.value,
          size: "small",
          height: "220",
          "empty-text": "近三月无成交记录"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品"
            }),
            createVNode(_component_el_table_column, {
              prop: "trade_date",
              label: "成交日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "unit_price",
              label: "成交单价",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_qty",
              label: "成交数量",
              width: "100"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[27] || (_cache[27] = createElementVNode("p", { class: "cgz-dim" }, "订单金额按近三月均价 × 申请数量估算，生成后可在采购订单台账调整。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 32))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-05ae3cd5"]]);

export { Page, Page as default };
