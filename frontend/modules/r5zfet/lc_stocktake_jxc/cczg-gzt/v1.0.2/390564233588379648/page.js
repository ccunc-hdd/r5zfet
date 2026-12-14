const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode, withModifiers, withDirectives, vModelSelect, normalizeStyle, vModelCheckbox  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "cczg-body" };
const _hoisted_2 = { class: "cczg-col cczg-col--queue" };
const _hoisted_3 = { class: "cczg-colhead" };
const _hoisted_4 = { class: "cczg-bar" };
const _hoisted_5 = { class: "cczg-badge" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "cczg-scroll cczg-scroll--queue" };
const _hoisted_8 = {
  key: 0,
  class: "cczg-sk"
};
const _hoisted_9 = {
  key: 1,
  class: "cczg-state cczg-state--err"
};
const _hoisted_10 = {
  key: 2,
  class: "cczg-state"
};
const _hoisted_11 = ["aria-current", "onClick"];
const _hoisted_12 = { class: "cczg-card__top" };
const _hoisted_13 = { class: "cczg-card__no" };
const _hoisted_14 = { class: "cczg-card__line" };
const _hoisted_15 = { class: "cczg-card__meta" };
const _hoisted_16 = { class: "cczg-card__days" };
const _hoisted_17 = { class: "cczg-card__diff" };
const _hoisted_18 = { class: "cczg-foot" };
const _hoisted_19 = { class: "cczg-col cczg-col--detail" };
const _hoisted_20 = { class: "cczg-colhead cczg-colhead--detail" };
const _hoisted_21 = { class: "cczg-title" };
const _hoisted_22 = {
  key: 1,
  class: "cczg-dim"
};
const _hoisted_23 = { class: "cczg-scroll cczg-scroll--detail" };
const _hoisted_24 = {
  key: 0,
  class: "cczg-state cczg-state--err"
};
const _hoisted_25 = { class: "cczg-fields" };
const _hoisted_26 = { class: "cczg-field" };
const _hoisted_27 = { class: "cczg-field" };
const _hoisted_28 = { class: "cczg-field" };
const _hoisted_29 = { class: "cczg-field" };
const _hoisted_30 = { class: "cczg-field" };
const _hoisted_31 = { class: "cczg-field" };
const _hoisted_32 = { class: "cczg-block" };
const _hoisted_33 = { class: "cczg-blockhead" };
const _hoisted_34 = { class: "cczg-dim" };
const _hoisted_35 = {
  key: 0,
  class: "cczg-state cczg-state--inline"
};
const _hoisted_36 = {
  key: 1,
  class: "cczg-table"
};
const _hoisted_37 = { class: "is-goods" };
const _hoisted_38 = { class: "cczg-dim" };
const _hoisted_39 = { class: "cczg-mono" };
const _hoisted_40 = { class: "is-num" };
const _hoisted_41 = { class: "is-num" };
const _hoisted_42 = { class: "is-num" };
const _hoisted_43 = ["onUpdate:modelValue", "onChange"];
const _hoisted_44 = ["value"];
const _hoisted_45 = ["onUpdate:modelValue", "onChange"];
const _hoisted_46 = ["value"];
const _hoisted_47 = { class: "is-op" };
const _hoisted_48 = ["disabled", "onClick"];
const _hoisted_49 = {
  key: 0,
  class: "cczg-dim cczg-saved"
};
const _hoisted_50 = {
  key: 2,
  class: "cczg-state"
};
const _hoisted_51 = { class: "cczg-col cczg-col--act" };
const _hoisted_52 = { class: "cczg-colhead" };
const _hoisted_53 = { class: "cczg-dim" };
const _hoisted_54 = { class: "cczg-scroll cczg-scroll--act" };
const _hoisted_55 = {
  key: 0,
  class: "cczg-state cczg-state--err"
};
const _hoisted_56 = { class: "cczg-kpis" };
const _hoisted_57 = { class: "cczg-kpi cczg-kpi--rate" };
const _hoisted_58 = { class: "cczg-kpi__num" };
const _hoisted_59 = { class: "cczg-kpi cczg-kpi--gain" };
const _hoisted_60 = { class: "cczg-kpi__num" };
const _hoisted_61 = { class: "cczg-kpi cczg-kpi--loss" };
const _hoisted_62 = { class: "cczg-kpi__num" };
const _hoisted_63 = { class: "cczg-block" };
const _hoisted_64 = { class: "cczg-blockhead" };
const _hoisted_65 = ["onClick"];
const _hoisted_66 = { class: "cczg-wh__name" };
const _hoisted_67 = { class: "cczg-wh__bar" };
const _hoisted_68 = { class: "cczg-wh__num" };
const _hoisted_69 = { class: "cczg-block cczg-act" };
const _hoisted_70 = { class: "cczg-blockhead" };
const _hoisted_71 = {
  key: 0,
  class: "cczg-dim"
};
const _hoisted_72 = ["disabled"];
const _hoisted_73 = ["disabled"];
const _hoisted_74 = { class: "cczg-switch" };
const _hoisted_75 = {
  key: 0,
  class: "cczg-hint cczg-hint--warn"
};
const _hoisted_76 = { class: "cczg-block" };
const _hoisted_77 = { class: "cczg-blockhead" };
const _hoisted_78 = { class: "cczg-dim" };
const _hoisted_79 = {
  key: 0,
  class: "cczg-state cczg-state--inline"
};
const _hoisted_80 = {
  key: 1,
  class: "cczg-tl"
};
const _hoisted_81 = { class: "cczg-tl__no" };
const _hoisted_82 = { class: "cczg-tl__meta" };
const _hoisted_83 = { class: "cczg-tl__time" };
const _hoisted_84 = {
  key: 0,
  class: "cczg-dlg"
};
const _hoisted_85 = { class: "cczg-dlg__line" };
const _hoisted_86 = { class: "cczg-table cczg-table--dlg" };
const _hoisted_87 = { class: "is-num" };
const _hoisted_88 = { class: "cczg-dlg__sum" };
const _hoisted_89 = ["disabled"];
const _hoisted_90 = { class: "cczg-table cczg-table--dlg" };
const _hoisted_91 = { class: "is-ck" };
const _hoisted_92 = ["checked"];
const _hoisted_93 = { class: "is-ck" };
const _hoisted_94 = ["value"];
const _hoisted_95 = { class: "cczg-mono" };
const _hoisted_96 = { class: "is-num" };
const _hoisted_97 = { class: "is-num" };
const _hoisted_98 = {
  key: 0,
  class: "cczg-hint cczg-hint--warn"
};
const _hoisted_99 = ["disabled"];
const PAGE = 5;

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
  tasks: '/api/lc/data-service/cczg_tasks',
  detail: '/api/lc/data-service/cczg_detail',
  summary: '/api/lc/data-service/cczg_summary',
  trail: '/api/lc/data-service/cczg_trail',
  stock: '/api/lc/data-service/cczg_stock',
  status: '/api/lc/data-service/cczg_status',
  billType: '/api/lc/data-service/cczg_billtype'
};

const REASONS = ['收发错漏', '损坏', '计量误差', '其他'];
const DIFF_STATUS = ['待处理', '已调整'];

const tab = ref('pending');
const pageNo = ref(1);
const selectedId = ref('');
const autoAdvance = ref(true);
const whExpanded = ref(false);
const whFocus = ref('');

const tasks = ref([]);
const diffAll = ref([]);
const summaryRows = ref([]);
const trailRows = ref([]);
const statusRows = ref([]);
const billTypes = ref([]);
const stockRows = ref([]);

const queueLoading = ref(false);
const queueError = ref('');
const detailError = ref('');
const summaryError = ref('');
const releasing = ref(false);
const releaseVisible = ref(false);
const batchVisible = ref(false);
const batchBusy = ref(false);
const batchPick = ref([]);
const batchMsg = ref('');
const localTrail = ref([]);
let seqDetail = 0;

function rowsOf(res) {
  const d = res && res.data ? res.data : res;
  return (d && d.rows) || []
}

async function callService(url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  return rowsOf(res)
}

function tone(label) {
  if (label === '待审' || label === '待处理') return 'wait'
  if (label === '已调整' || label === '结案') return 'ok'
  return 'mute'
}
function shortTime(v) {
  if (!v) return '—'
  return String(v).replace('T', ' ').slice(0, 16)
}
function signed(v) {
  const n = Number(v || 0);
  return (n > 0 ? '+' : '') + n
}
function money(v) {
  const n = Number(v || 0);
  return '¥' + n.toFixed(2)
}
function nowText() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds())
}

const viewRows = computed(() => {
  if (tab.value === 'pending') return tasks.value.filter((r) => r.status_label === '待审')
  if (tab.value === 'closed') return tasks.value.filter((r) => r.status_label === '结案')
  return tasks.value
});
const pageRows = computed(() => viewRows.value.slice((pageNo.value - 1) * PAGE, pageNo.value * PAGE));
const pendingRows = computed(() => tasks.value.filter((r) => r.status_label === '待审'));
const cur = computed(() => tasks.value.find((r) => String(r.id) === String(selectedId.value)) || null);
const diffRows = computed(() => {
  const list = diffAll.value.filter((r) => String(r.stocktake_id) === String(selectedId.value));
  return list
});
const adjustedCount = computed(() => diffRows.value.filter((r) => r.diff_status === '已调整').length);
const canRelease = computed(() => !!cur.value && cur.value.status_label === '待审' && adjustedCount.value > 0 && !releasing.value);
const releaseHint = computed(() => {
  if (!cur.value) return ''
  if (cur.value.status_label !== '待审') return '仅待审单据可放行'
  return '需先把至少一条差异行标为「已调整」'
});
const kpi = computed(() => {
  let diff = 0;
  let gain = 0;
  let loss = 0;
  summaryRows.value.forEach((w) => {
    diff += Number(w.diff_cnt || 0);
    gain += Number(w.gain_amount || 0);
    loss += Number(w.loss_amount || 0);
  });
  const stockValue = stockRows.value.reduce((sum, s) => sum + Number(s.stock_qty || 0) * Number(s.cost_price || 0), 0);
  return {
    rate: stockValue ? (((gain + loss) / stockValue) * 100).toFixed(2) : '0.00',
    gain: gain,
    loss: loss,
    diff: diff,
    stockValue: stockValue
  }
});
const whRows = computed(() => {
  const list = summaryRows.value.filter((w) => Number(w.diff_cnt) > 0 || Number(w.bill_cnt) > 0);
  return whExpanded.value ? list : list.slice(0, 5)
});
const whMax = computed(() => Math.max(1, ...summaryRows.value.map((w) => Math.abs(Number(w.net_amount || 0)))));
function whPercent(w) {
  return Math.max(4, Math.round((Math.abs(Number(w.net_amount || 0)) / whMax.value) * 100))
}
const timeline = computed(() => {
  const base = trailRows.value
    .filter((t) => t.status_label === '结案')
    .map((t) => ({ key: 't' + t.id, stocktake_no: t.stocktake_no, warehouse_name: t.warehouse_name, diff_rows: t.diff_rows, finish_time: t.finish_time, local: false }));
  return localTrail.value.concat(base).slice(0, 8)
});
const allChecked = computed(() => pendingRows.value.length > 0 && batchPick.value.length === pendingRows.value.length);

async function loadQueue() {
  queueLoading.value = true;
  queueError.value = '';
  try {
    tasks.value = await callService(API.tasks);
    if (!tasks.value.some((r) => String(r.id) === String(selectedId.value))) {
      const first = pageRows.value[0] || viewRows.value[0];
      selectedId.value = first ? first.id : '';
    }
  } catch (e) {
    queueError.value = '盘点单队列加载失败，请重试';
  } finally {
    queueLoading.value = false;
  }
}

async function loadDetail() {
  const mySeq = ++seqDetail;
  detailError.value = '';
  try {
    const rows = await callService(API.detail);
    if (mySeq !== seqDetail) return
    diffAll.value = rows.map((r) => Object.assign({}, r, { dirty: false, saving: false, savedAt: '' }));
  } catch (e) {
    if (mySeq === seqDetail) detailError.value = '差异行加载失败，请重试';
  }
}

async function loadSummary() {
  summaryError.value = '';
  try {
    summaryRows.value = await callService(API.summary);
  } catch (e) {
    summaryError.value = '盘点盈亏加载失败，请重试';
  }
}

async function loadTrail() {
  try {
    trailRows.value = await callService(API.trail);
  } catch (e) {
    trailRows.value = [];
  }
}

async function loadDictionaries() {
  try {
    statusRows.value = await callService(API.status);
    billTypes.value = await callService(API.billType);
    stockRows.value = await callService(API.stock);
  } catch (e) {
    statusRows.value = [];
  }
}

function onTabChange() {
  pageNo.value = 1;
  const first = pageRows.value[0];
  if (first) selectRow(first);
}
function onPage(p) {
  pageNo.value = p;
  const first = pageRows.value[0];
  if (first) selectRow(first);
}
function selectRow(row) {
  selectedId.value = row.id;
}
function focusWarehouse(w) {
  whFocus.value = w.warehouse_id;
  const hit = pendingRows.value.find((b) => String(b.warehouse_id) === String(w.warehouse_id));
  if (hit) {
    tab.value = 'pending';
    pageNo.value = Math.max(1, Math.floor(viewRows.value.findIndex((r) => String(r.id) === String(hit.id)) / PAGE) + 1);
    selectRow(hit);
  }
}

async function saveDiffRow(row) {
  row.saving = true;
  try {
    await request({
      url: '/lowCode/data/lc_stocktake_diff_jxc/' + row.diff_id,
      method: 'put',
      data: {
        product_id: row.product_id,
        batch_no: row.batch_no,
        book_qty: row.book_qty,
        real_qty: row.real_qty,
        diff_qty: row.diff_qty,
        diff_reason: row.diff_reason,
        diff_status: row.diff_status
      }
    });
    const fresh = await callService(API.detail);
    const hit = fresh.find((r) => String(r.diff_id) === String(row.diff_id));
    if (hit) {
      row.diff_reason = hit.diff_reason;
      row.diff_status = hit.diff_status;
    }
    row.dirty = false;
    row.savedAt = nowText().slice(11, 19);
    ElMessage.success('差异行已保存：' + (row.diff_status === '已调整' ? '已调整' : '待处理'));
  } catch (e) {
    ElMessage.error('差异行保存失败，可重试本条');
  } finally {
    row.saving = false;
  }
}

function openRelease() {
  if (!canRelease.value) {
    ElMessage.warning(releaseHint.value || '当前单据不可放行');
    return
  }
  releaseVisible.value = true;
}

async function confirmRelease() {
  const bill = cur.value;
  if (!bill) return
  releasing.value = true;
  try {
    const res = await releaseBill(bill);
    releaseVisible.value = false;
    localTrail.value.unshift({
      key: 'l' + Date.now(),
      stocktake_no: bill.stocktake_no,
      warehouse_name: bill.warehouse_name,
      diff_rows: String(res.logs),
      finish_time: nowText(),
      local: true
    });
    ElMessage.success('已放行 ' + bill.stocktake_no + '，回写 ' + res.logs + ' 行台账与流水');
    if (autoAdvance.value) advance(bill.id);
    await afterRelease();
  } catch (e) {
    ElMessage.error('放行失败：' + (e && e.message ? e.message : '请重试该单'));
  } finally {
    releasing.value = false;
  }
}

async function releaseBill(bill) {
  const rows = diffAll.value.filter((r) => String(r.stocktake_id) === String(bill.id));
  if (!rows.length) throw new Error('该单无差异行')
  const adj = rows.filter((r) => r.diff_status === '已调整');
  if (!adj.length) throw new Error('需先把至少一条差异行标为已调整')
  const billTypeId = (billTypes.value.find((b) => b.bill_type_label === '盘点调整') || {}).bill_type_id;
  const closedId = (statusRows.value.find((s) => s.status_label === '结案') || {}).status_id;
  if (!billTypeId || !closedId) throw new Error('状态字典缺失，暂不能放行')
  let logs = 0;
  let miss = 0;
  for (const row of adj) {
    const dq = Number(row.diff_qty || 0);
    const stock = stockRows.value
      .filter((s) => String(s.product_id) === String(row.product_id))
      .sort((a, b) => Number(b.stock_qty) - Number(a.stock_qty))[0];
    if (!stock) {
      miss += 1;
      continue
    }
    const newQty = Number(stock.stock_qty || 0) + dq;
    const newAvail = Number(stock.available_qty || 0) + dq;
    await request({
      url: '/lowCode/data/lc_stock_jxc/' + stock.id,
      method: 'put',
      data: {
        product_id: stock.product_id,
        location_id: stock.location_id,
        stock_qty: newQty,
        available_qty: newAvail,
        locked_qty: stock.locked_qty || 0,
        cost_price: stock.cost_price || 0,
        stock_status: stock.stock_status
      }
    });
    await request({
      url: '/lowCode/data/lc_stock_log_jxc',
      method: 'post',
      data: {
        bill_type: billTypeId,
        bill_no: bill.stocktake_no,
        product_id: row.product_id,
        change_qty: dq,
        after_qty: newQty,
        opera_user: 1,
        title: '盘点调整 ' + bill.stocktake_no
      }
    });
    logs += 1;
  }
  await request({
    url: '/lowCode/data/lc_stocktake_jxc/' + bill.id,
    method: 'put',
    data: {
      stocktake_no: bill.stocktake_no,
      stocktake_type: bill.stocktake_type,
      start_time: bill.start_time,
      stocktake_status: closedId,
      finish_time: nowText(),
      warehouse_id: bill.warehouse_id,
      diff_list: rows.map((r) => r.diff_id).join(',')
    }
  });
  if (miss) ElMessage.warning(miss + ' 行未匹配到台账，仅写流水');
  return { logs: logs, miss: miss }
}

async function afterRelease() {
  const keep = selectedId.value;
  await loadQueue();
  await loadDetail();
  await loadTrail();
  await loadSummary();
  await loadDictionaries();
  if (autoAdvance.value && !tasks.value.some((r) => String(r.id) === String(keep) && r.status_label === '待审')) {
    const first = pageRows.value[0];
    if (first) selectedId.value = first.id;
  }
}

function advance(doneId) {
  const list = pendingRows.value.filter((r) => String(r.id) !== String(doneId));
  if (list.length) {
    pageNo.value = 1;
    selectedId.value = list[0].id;
  }
}

function openBatch() {
  batchPick.value = [];
  batchMsg.value = '';
  batchVisible.value = true;
}
function toggleAll() {
  batchPick.value = allChecked.value ? [] : pendingRows.value.map((b) => b.id);
}
async function confirmBatch() {
  if (!batchPick.value.length) return
  batchBusy.value = true;
  let ok = 0;
  let fail = '';
  for (const id of batchPick.value.slice()) {
    const bill = tasks.value.find((b) => String(b.id) === String(id));
    if (!bill) continue
    try {
      const rows = diffAll.value.filter((r) => String(r.stocktake_id) === String(id));
      if (!rows.length) {
        const fresh = await callService(API.detail);
        diffAll.value = fresh.map((r) => Object.assign({}, r, { dirty: false, saving: false, savedAt: '' }));
      }
      const res = await releaseBill(bill);
      ok += 1;
      localTrail.value.unshift({
        key: 'bl' + id + Date.now(),
        stocktake_no: bill.stocktake_no,
        warehouse_name: bill.warehouse_name,
        diff_rows: String(res.logs),
        finish_time: nowText(),
        local: true
      });
    } catch (e) {
      fail = bill.stocktake_no + '：' + (e && e.message ? e.message : '放行失败');
      break
    }
  }
  batchBusy.value = false;
  if (fail) {
    batchMsg.value = '已放行 ' + ok + ' 张，' + fail + '，可单独重试';
    ElMessage.warning(batchMsg.value);
  } else {
    batchVisible.value = false;
    ElMessage.success('已连续放行 ' + ok + ' 张');
  }
  await afterRelease();
}

function openBill() {
  if (!cur.value) return
  window.open('/app/' + (window.__HC_APP__ || '') + '/dynamic/lc_stocktake_jxc/form?id=' + cur.value.id + '&mode=view', '_blank');
}

function onKey(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    const list = pageRows.value;
    const idx = list.findIndex((r) => String(r.id) === String(selectedId.value));
    const next = e.key === 'ArrowDown' ? Math.min(list.length - 1, idx + 1) : Math.max(0, idx - 1);
    if (list[next]) {
      e.preventDefault();
      selectRow(list[next]);
    }
  }
  if (e.altKey && e.key === 'Enter') {
    e.preventDefault();
    if (canRelease.value) openRelease();
  }
}

onMounted(async () => {
  await loadDictionaries();
  await loadQueue();
  await loadDetail();
  await loadTrail();
  await loadSummary();
  const first = viewRows.value[0];
  if (first) selectedId.value = first.id;
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    class: "cczg",
    "data-page-archetype": "A4",
    tabindex: "0",
    onKeydown: onKey
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("aside", _hoisted_2, [
        createElementVNode("div", _hoisted_3, [
          createVNode(_component_el_tabs, {
            modelValue: tab.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tab).value = $event)),
            class: "cczg-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "待审",
                name: "pending"
              }),
              createVNode(_component_el_tab_pane, {
                label: "已结案",
                name: "closed"
              }),
              createVNode(_component_el_tab_pane, {
                label: "全部",
                name: "all"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_4, [
            createElementVNode("span", _hoisted_5, toDisplayString(viewRows.value.length) + " 条", 1),
            _cache[8] || (_cache[8] = createElementVNode("span", { class: "cczg-dim" }, "按开始时间升序", -1)),
            createElementVNode("button", {
              type: "button",
              class: "cczg-btn cczg-btn--ghost",
              disabled: queueLoading.value,
              onClick: loadQueue
            }, " 刷新 ", 8, _hoisted_6)
          ])
        ]),
        createElementVNode("div", _hoisted_7, [
          (queueLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_8, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: 'sk' + n,
                    class: "cczg-sk__row"
                  })
                }), 64))
              ]))
            : (queueError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_9, [
                  createElementVNode("p", null, toDisplayString(queueError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "cczg-btn",
                    onClick: loadQueue
                  }, "重试")
                ]))
              : (!pageRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_10, [...(_cache[9] || (_cache[9] = [
                    createElementVNode("p", null, "当前页签暂无盘点单", -1),
                    createElementVNode("span", null, "待审队列为空时可回到盘点单台账查看已完成单据", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pageRows.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["cczg-card", { 'is-active': String(row.id) === String(selectedId.value) }]),
                      "aria-current": String(row.id) === String(selectedId.value) ? 'true' : 'false',
                      onClick: $event => (selectRow(row))
                    }, [
                      createElementVNode("span", _hoisted_12, [
                        createElementVNode("span", _hoisted_13, toDisplayString(row.stocktake_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["cczg-chip", 'is-' + tone(row.status_label)])
                        }, toDisplayString(row.status_label), 3)
                      ]),
                      createElementVNode("span", _hoisted_14, toDisplayString(row.type_label) + " · " + toDisplayString(row.warehouse_name || '仓库未登记'), 1),
                      createElementVNode("span", _hoisted_15, [
                        createElementVNode("span", null, "开始 " + toDisplayString(shortTime(row.start_time)), 1),
                        createElementVNode("span", _hoisted_16, "已开 " + toDisplayString(row.days_open) + " 天", 1)
                      ]),
                      createElementVNode("span", _hoisted_17, [
                        createTextVNode(" 差异 " + toDisplayString(row.diff_rows) + " 行 ", 1),
                        createElementVNode("em", {
                          class: normalizeClass({ 'is-loss': Number(row.diff_sum) < 0 })
                        }, toDisplayString(signed(row.diff_sum)) + " 件", 3)
                      ])
                    ], 10, _hoisted_11))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_18, [
          createVNode(_component_el_pagination, {
            "current-page": pageNo.value,
            "page-size": PAGE,
            total: viewRows.value.length,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: onPage
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_19, [
        createElementVNode("div", _hoisted_20, [
          createElementVNode("span", _hoisted_21, toDisplayString(cur.value ? cur.value.stocktake_no : '盘点差异'), 1),
          (cur.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["cczg-chip", 'is-' + tone(cur.value.status_label)])
              }, toDisplayString(cur.value.status_label), 3))
            : createCommentVNode("", true),
          (cur.value)
            ? (openBlock(), createElementBlock("span", _hoisted_22, toDisplayString(cur.value.type_label) + " · " + toDisplayString(cur.value.warehouse_name || '仓库未登记'), 1))
            : createCommentVNode("", true),
          (cur.value)
            ? (openBlock(), createElementBlock("a", {
                key: 2,
                class: "cczg-link",
                href: "#",
                onClick: withModifiers(openBill, ["prevent"])
              }, "查看原单"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_23, [
          (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createElementVNode("p", null, toDisplayString(detailError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "cczg-btn",
                  onClick: loadDetail
                }, "重试中栏")
              ]))
            : (cur.value)
              ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                  createElementVNode("div", _hoisted_25, [
                    createElementVNode("div", _hoisted_26, [
                      _cache[10] || (_cache[10] = createElementVNode("label", null, "盘点类型", -1)),
                      createElementVNode("b", null, toDisplayString(cur.value.type_label), 1)
                    ]),
                    createElementVNode("div", _hoisted_27, [
                      _cache[11] || (_cache[11] = createElementVNode("label", null, "所属仓库", -1)),
                      createElementVNode("b", null, toDisplayString(cur.value.warehouse_name || '仓库未登记'), 1)
                    ]),
                    createElementVNode("div", _hoisted_28, [
                      _cache[12] || (_cache[12] = createElementVNode("label", null, "库位编码", -1)),
                      createElementVNode("b", null, toDisplayString(cur.value.location_code || '—'), 1)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      _cache[13] || (_cache[13] = createElementVNode("label", null, "开始时间", -1)),
                      createElementVNode("b", null, toDisplayString(shortTime(cur.value.start_time)), 1)
                    ]),
                    createElementVNode("div", _hoisted_30, [
                      _cache[14] || (_cache[14] = createElementVNode("label", null, "结束时间", -1)),
                      createElementVNode("b", null, toDisplayString(cur.value.finish_time ? shortTime(cur.value.finish_time) : '未结束'), 1)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      _cache[15] || (_cache[15] = createElementVNode("label", null, "差异行 / 差异量", -1)),
                      createElementVNode("b", null, toDisplayString(cur.value.diff_rows) + " 行 / " + toDisplayString(signed(cur.value.diff_sum)), 1)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_32, [
                    createElementVNode("div", _hoisted_33, [
                      _cache[16] || (_cache[16] = createElementVNode("span", { class: "cczg-h" }, "差异行", -1)),
                      createElementVNode("span", _hoisted_34, toDisplayString(diffRows.value.length) + " 行，已调整 " + toDisplayString(adjustedCount.value) + " 行", 1)
                    ]),
                    (!diffRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_35, [...(_cache[17] || (_cache[17] = [
                          createElementVNode("p", null, "本单无差异行", -1),
                          createElementVNode("span", null, "差异行由盘点实盘录入生成，先在盘点单表单页签补录", -1)
                        ]))]))
                      : (openBlock(), createElementBlock("table", _hoisted_36, [
                          _cache[18] || (_cache[18] = createElementVNode("thead", null, [
                            createElementVNode("tr", null, [
                              createElementVNode("th", { class: "is-goods" }, "商品"),
                              createElementVNode("th", null, "批次号"),
                              createElementVNode("th", { class: "is-num" }, "账面"),
                              createElementVNode("th", { class: "is-num" }, "实盘"),
                              createElementVNode("th", { class: "is-num" }, "差异"),
                              createElementVNode("th", null, "差异原因"),
                              createElementVNode("th", null, "处理状态"),
                              createElementVNode("th", { class: "is-op" }, "操作")
                            ])
                          ], -1)),
                          createElementVNode("tbody", null, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(diffRows.value, (row) => {
                              return (openBlock(), createElementBlock("tr", {
                                key: row.diff_id,
                                class: normalizeClass({ 'is-edited': row.dirty })
                              }, [
                                createElementVNode("td", _hoisted_37, [
                                  createElementVNode("b", null, toDisplayString(row.product_name || '商品未匹配'), 1),
                                  createElementVNode("span", _hoisted_38, toDisplayString(row.product_spec || '规格未登记') + " · 台账现存 " + toDisplayString(row.stock_qty_now) + " · 成本 " + toDisplayString(row.cost_price), 1)
                                ]),
                                createElementVNode("td", _hoisted_39, toDisplayString(row.batch_no || '—'), 1),
                                createElementVNode("td", _hoisted_40, toDisplayString(row.book_qty), 1),
                                createElementVNode("td", _hoisted_41, toDisplayString(row.real_qty), 1),
                                createElementVNode("td", _hoisted_42, [
                                  createElementVNode("em", {
                                    class: normalizeClass(Number(row.diff_qty) >= 0 ? 'is-gain' : 'is-loss')
                                  }, toDisplayString(signed(row.diff_qty)), 3)
                                ]),
                                createElementVNode("td", null, [
                                  withDirectives(createElementVNode("select", {
                                    "onUpdate:modelValue": $event => ((row.diff_reason) = $event),
                                    class: "cczg-sel",
                                    onChange: $event => (row.dirty = true)
                                  }, [
                                    (openBlock(), createElementBlock(Fragment, null, renderList(REASONS, (r) => {
                                      return createElementVNode("option", {
                                        key: r,
                                        value: r
                                      }, toDisplayString(r), 9, _hoisted_44)
                                    }), 64))
                                  ], 40, _hoisted_43), [
                                    [vModelSelect, row.diff_reason]
                                  ])
                                ]),
                                createElementVNode("td", null, [
                                  withDirectives(createElementVNode("select", {
                                    "onUpdate:modelValue": $event => ((row.diff_status) = $event),
                                    class: normalizeClass(["cczg-sel", 'is-' + tone(row.diff_status)]),
                                    onChange: $event => (row.dirty = true)
                                  }, [
                                    (openBlock(), createElementBlock(Fragment, null, renderList(DIFF_STATUS, (s) => {
                                      return createElementVNode("option", {
                                        key: s,
                                        value: s
                                      }, toDisplayString(s), 9, _hoisted_46)
                                    }), 64))
                                  ], 42, _hoisted_45), [
                                    [vModelSelect, row.diff_status]
                                  ])
                                ]),
                                createElementVNode("td", _hoisted_47, [
                                  createElementVNode("button", {
                                    type: "button",
                                    class: "cczg-btn cczg-btn--mini",
                                    disabled: row.saving || !row.dirty,
                                    onClick: $event => (saveDiffRow(row))
                                  }, toDisplayString(row.saving ? '保存中' : (row.dirty ? '保存' : '已保存')), 9, _hoisted_48),
                                  (row.savedAt)
                                    ? (openBlock(), createElementBlock("span", _hoisted_49, "已保存 " + toDisplayString(row.savedAt), 1))
                                    : createCommentVNode("", true)
                                ])
                              ], 2))
                            }), 128))
                          ])
                        ]))
                  ])
                ], 64))
              : (openBlock(), createElementBlock("div", _hoisted_50, [...(_cache[19] || (_cache[19] = [
                  createElementVNode("p", null, "请选择左栏一张盘点单", -1),
                  createElementVNode("span", null, "选中后在此逐行核对账面、实盘与差异原因", -1)
                ]))]))
        ])
      ]),
      createElementVNode("aside", _hoisted_51, [
        createElementVNode("div", _hoisted_52, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "cczg-title" }, "盘点盈亏", -1)),
          createElementVNode("span", _hoisted_53, toDisplayString(summaryRows.value.length) + " 个仓库", 1)
        ]),
        createElementVNode("div", _hoisted_54, [
          (summaryError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_55, [
                createElementVNode("p", null, toDisplayString(summaryError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "cczg-btn",
                  onClick: loadSummary
                }, "重试")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_56, [
                  createElementVNode("div", _hoisted_57, [
                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "cczg-kpi__label" }, "差异率", -1)),
                    createElementVNode("b", _hoisted_58, [
                      createTextVNode(toDisplayString(kpi.value.rate), 1),
                      _cache[21] || (_cache[21] = createElementVNode("em", null, "%", -1))
                    ]),
                    _cache[23] || (_cache[23] = createElementVNode("span", { class: "cczg-kpi__hint" }, "盘盈亏金额 / 库存金额", -1))
                  ]),
                  createElementVNode("div", _hoisted_59, [
                    _cache[24] || (_cache[24] = createElementVNode("span", { class: "cczg-kpi__label" }, "盘盈金额", -1)),
                    createElementVNode("b", _hoisted_60, toDisplayString(money(kpi.value.gain)), 1),
                    _cache[25] || (_cache[25] = createElementVNode("span", { class: "cczg-kpi__hint" }, "正差异 × 成本价", -1))
                  ]),
                  createElementVNode("div", _hoisted_61, [
                    _cache[26] || (_cache[26] = createElementVNode("span", { class: "cczg-kpi__label" }, "盘亏金额", -1)),
                    createElementVNode("b", _hoisted_62, toDisplayString(money(kpi.value.loss)), 1),
                    _cache[27] || (_cache[27] = createElementVNode("span", { class: "cczg-kpi__hint" }, "负差异 × 成本价", -1))
                  ])
                ]),
                createElementVNode("div", _hoisted_63, [
                  createElementVNode("div", _hoisted_64, [
                    _cache[28] || (_cache[28] = createElementVNode("span", { class: "cczg-h" }, "按仓库分组", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "cczg-btn cczg-btn--link",
                      onClick: _cache[1] || (_cache[1] = $event => (whExpanded.value = !whExpanded.value))
                    }, toDisplayString(whExpanded.value ? '收起' : '展开全部'), 1)
                  ]),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(whRows.value, (w) => {
                    return (openBlock(), createElementBlock("button", {
                      key: w.warehouse_id,
                      type: "button",
                      class: normalizeClass(["cczg-wh", { 'is-active': w.warehouse_id === whFocus.value }]),
                      onClick: $event => (focusWarehouse(w))
                    }, [
                      createElementVNode("span", _hoisted_66, [
                        createTextVNode(toDisplayString(w.warehouse_name || '仓库未登记'), 1),
                        createElementVNode("i", null, toDisplayString(w.location_code), 1)
                      ]),
                      createElementVNode("span", _hoisted_67, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: whPercent(w) + '%' })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_68, [
                        createTextVNode(toDisplayString(w.diff_cnt) + " 行", 1),
                        createElementVNode("em", {
                          class: normalizeClass(Number(w.net_amount) < 0 ? 'is-loss' : 'is-gain')
                        }, toDisplayString(money(w.net_amount)), 3)
                      ])
                    ], 10, _hoisted_65))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_69, [
                  createElementVNode("div", _hoisted_70, [
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "cczg-h" }, "核定放行", -1)),
                    (cur.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_71, "已调整 " + toDisplayString(adjustedCount.value) + " / " + toDisplayString(diffRows.value.length) + " 行", 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("button", {
                    type: "button",
                    class: "cczg-btn cczg-btn--primary",
                    disabled: !canRelease.value || releasing.value,
                    onClick: openRelease
                  }, toDisplayString(releasing.value ? '放行中' : '核定并放行'), 9, _hoisted_72),
                  createElementVNode("button", {
                    type: "button",
                    class: "cczg-btn cczg-btn--ghost cczg-btn--block",
                    disabled: !pendingRows.value.length || batchBusy.value,
                    onClick: openBatch
                  }, " 批量核定放行（" + toDisplayString(pendingRows.value.length) + "） ", 9, _hoisted_73),
                  createElementVNode("label", _hoisted_74, [
                    createVNode(_component_el_switch, {
                      modelValue: autoAdvance.value,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((autoAdvance).value = $event)),
                      size: "small"
                    }, null, 8, ["modelValue"]),
                    _cache[30] || (_cache[30] = createElementVNode("span", null, "放行后自动推进下一张", -1))
                  ]),
                  (!canRelease.value && cur.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_75, toDisplayString(releaseHint.value), 1))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_76, [
                  createElementVNode("div", _hoisted_77, [
                    _cache[31] || (_cache[31] = createElementVNode("span", { class: "cczg-h" }, "放行时间轴", -1)),
                    createElementVNode("span", _hoisted_78, toDisplayString(timeline.value.length) + " 条", 1)
                  ]),
                  (!timeline.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_79, [...(_cache[32] || (_cache[32] = [
                        createElementVNode("p", null, "暂无放行记录", -1),
                        createElementVNode("span", null, "核定第一张盘点单后在此留痕", -1)
                      ]))]))
                    : (openBlock(), createElementBlock("ul", _hoisted_80, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (t, i) => {
                          return (openBlock(), createElementBlock("li", {
                            key: t.key,
                            class: normalizeClass({ 'is-new': t.local, 'is-first': i === 0 })
                          }, [
                            _cache[33] || (_cache[33] = createElementVNode("i", { class: "cczg-tl__dot" }, null, -1)),
                            createElementVNode("span", _hoisted_81, toDisplayString(t.stocktake_no), 1),
                            createElementVNode("span", _hoisted_82, toDisplayString(t.warehouse_name || '仓库未登记') + " · 差异 " + toDisplayString(t.diff_rows) + " 行", 1),
                            createElementVNode("span", _hoisted_83, toDisplayString(shortTime(t.finish_time)), 1)
                          ], 2))
                        }), 128))
                      ]))
                ])
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: releaseVisible.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((releaseVisible).value = $event)),
      title: "核定并放行",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cczg-btn cczg-btn--ghost",
          onClick: _cache[3] || (_cache[3] = $event => (releaseVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "cczg-btn cczg-btn--primary",
          disabled: releasing.value,
          onClick: confirmRelease
        }, toDisplayString(releasing.value ? '放行中' : '确认放行'), 9, _hoisted_89)
      ]),
      default: withCtx(() => [
        (cur.value)
          ? (openBlock(), createElementBlock("div", _hoisted_84, [
              createElementVNode("p", _hoisted_85, toDisplayString(cur.value.stocktake_no) + " · " + toDisplayString(cur.value.type_label) + " · " + toDisplayString(cur.value.warehouse_name || '仓库未登记'), 1),
              _cache[35] || (_cache[35] = createElementVNode("p", { class: "cczg-dim" }, "放行将按已调整行的差异量回写库存台账，并生成「盘点调整」流水；单据置为结案后不可再改。", -1)),
              createElementVNode("table", _hoisted_86, [
                _cache[34] || (_cache[34] = createElementVNode("thead", null, [
                  createElementVNode("tr", null, [
                    createElementVNode("th", null, "商品"),
                    createElementVNode("th", { class: "is-num" }, "差异"),
                    createElementVNode("th", null, "原因"),
                    createElementVNode("th", null, "处理状态")
                  ])
                ], -1)),
                createElementVNode("tbody", null, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(diffRows.value, (row) => {
                    return (openBlock(), createElementBlock("tr", {
                      key: 'dlg' + row.diff_id
                    }, [
                      createElementVNode("td", null, toDisplayString(row.product_name || '商品未匹配'), 1),
                      createElementVNode("td", _hoisted_87, [
                        createElementVNode("em", {
                          class: normalizeClass(Number(row.diff_qty) >= 0 ? 'is-gain' : 'is-loss')
                        }, toDisplayString(signed(row.diff_qty)), 3)
                      ]),
                      createElementVNode("td", null, toDisplayString(row.diff_reason), 1),
                      createElementVNode("td", null, toDisplayString(row.diff_status), 1)
                    ]))
                  }), 128))
                ])
              ]),
              createElementVNode("p", _hoisted_88, "将回写 " + toDisplayString(adjustedCount.value) + " 行差异，生成 " + toDisplayString(adjustedCount.value) + " 条流水。", 1)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((batchVisible).value = $event)),
      title: "批量核定放行",
      width: "720px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cczg-btn cczg-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (batchVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "cczg-btn cczg-btn--primary",
          disabled: batchBusy.value || !batchPick.value.length,
          onClick: confirmBatch
        }, toDisplayString(batchBusy.value ? '放行中' : '确认放行 ' + batchPick.value.length + ' 张'), 9, _hoisted_99)
      ]),
      default: withCtx(() => [
        _cache[42] || (_cache[42] = createElementVNode("p", { class: "cczg-dim" }, "勾选待审盘点单后逐张放行，每张独立落库；失败的只停在失败那张，不重复写流水。", -1)),
        createElementVNode("table", _hoisted_90, [
          createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              createElementVNode("th", _hoisted_91, [
                createElementVNode("input", {
                  type: "checkbox",
                  checked: allChecked.value,
                  onChange: toggleAll
                }, null, 40, _hoisted_92)
              ]),
              _cache[36] || (_cache[36] = createElementVNode("th", null, "单号", -1)),
              _cache[37] || (_cache[37] = createElementVNode("th", null, "仓库", -1)),
              _cache[38] || (_cache[38] = createElementVNode("th", null, "类型", -1)),
              _cache[39] || (_cache[39] = createElementVNode("th", { class: "is-num" }, "差异行", -1)),
              _cache[40] || (_cache[40] = createElementVNode("th", { class: "is-num" }, "差异量", -1)),
              _cache[41] || (_cache[41] = createElementVNode("th", null, "开始时间", -1))
            ])
          ]),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(pendingRows.value, (b) => {
              return (openBlock(), createElementBlock("tr", {
                key: 'b' + b.id
              }, [
                createElementVNode("td", _hoisted_93, [
                  withDirectives(createElementVNode("input", {
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((batchPick).value = $event)),
                    type: "checkbox",
                    value: b.id
                  }, null, 8, _hoisted_94), [
                    [vModelCheckbox, batchPick.value]
                  ])
                ]),
                createElementVNode("td", _hoisted_95, toDisplayString(b.stocktake_no), 1),
                createElementVNode("td", null, toDisplayString(b.warehouse_name || '仓库未登记'), 1),
                createElementVNode("td", null, toDisplayString(b.type_label), 1),
                createElementVNode("td", _hoisted_96, toDisplayString(b.diff_rows), 1),
                createElementVNode("td", _hoisted_97, [
                  createElementVNode("em", {
                    class: normalizeClass(Number(b.diff_sum) >= 0 ? 'is-gain' : 'is-loss')
                  }, toDisplayString(signed(b.diff_sum)), 3)
                ]),
                createElementVNode("td", null, toDisplayString(shortTime(b.start_time)), 1)
              ]))
            }), 128))
          ])
        ]),
        (batchMsg.value)
          ? (openBlock(), createElementBlock("p", _hoisted_98, toDisplayString(batchMsg.value), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 32))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0674fe4c"]]);

export { Page, Page as default };
