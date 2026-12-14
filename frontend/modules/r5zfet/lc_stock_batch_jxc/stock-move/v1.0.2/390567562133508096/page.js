const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createVNode, withCtx, withDirectives, vModelText  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "sm-col sm-col--stock" };
const _hoisted_2 = { class: "sm-head" };
const _hoisted_3 = { class: "sm-badge" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "sm-scroll" };
const _hoisted_6 = {
  key: 0,
  class: "sm-sk"
};
const _hoisted_7 = {
  key: 1,
  class: "sm-state sm-state--err"
};
const _hoisted_8 = {
  key: 2,
  class: "sm-state"
};
const _hoisted_9 = ["aria-current", "onClick"];
const _hoisted_10 = { class: "sm-card__top" };
const _hoisted_11 = { class: "sm-card__name" };
const _hoisted_12 = { class: "sm-card__line" };
const _hoisted_13 = { class: "sm-card__meta" };
const _hoisted_14 = { class: "sm-card__foot" };
const _hoisted_15 = { class: "sm-count" };
const _hoisted_16 = {
  key: 0,
  class: "sm-idle"
};
const _hoisted_17 = {
  key: 1,
  class: "sm-dim"
};
const _hoisted_18 = { class: "sm-foot" };
const _hoisted_19 = { class: "sm-col sm-col--batch" };
const _hoisted_20 = { class: "sm-head" };
const _hoisted_21 = { class: "sm-badge" };
const _hoisted_22 = ["disabled"];
const _hoisted_23 = { class: "sm-scroll" };
const _hoisted_24 = {
  key: 0,
  class: "sm-sk"
};
const _hoisted_25 = {
  key: 1,
  class: "sm-state sm-state--err"
};
const _hoisted_26 = {
  key: 2,
  class: "sm-state"
};
const _hoisted_27 = {
  key: 3,
  class: "sm-state"
};
const _hoisted_28 = ["aria-current", "onClick"];
const _hoisted_29 = { class: "sm-card__top" };
const _hoisted_30 = { class: "sm-card__name sm-mono" };
const _hoisted_31 = { class: "sm-card__line" };
const _hoisted_32 = { class: "sm-card__meta" };
const _hoisted_33 = { class: "sm-card__foot" };
const _hoisted_34 = { class: "sm-move" };
const _hoisted_35 = { class: "sm-dim" };
const _hoisted_36 = { class: "sm-foot sm-foot--hint" };
const _hoisted_37 = { class: "sm-col sm-col--work" };
const _hoisted_38 = { class: "sm-head sm-head--work" };
const _hoisted_39 = { class: "sm-head__title" };
const _hoisted_40 = { class: "sm-dim sm-ellipsis" };
const _hoisted_41 = { class: "sm-dim sm-now" };
const _hoisted_42 = {
  key: 0,
  class: "sm-scroll sm-scroll--work"
};
const _hoisted_43 = {
  key: 0,
  class: "sm-state sm-state--err"
};
const _hoisted_44 = {
  key: 1,
  class: "sm-state"
};
const _hoisted_45 = {
  key: 2,
  class: "sm-table"
};
const _hoisted_46 = ["onClick"];
const _hoisted_47 = { class: "is-pick" };
const _hoisted_48 = { class: "sm-ellipsis" };
const _hoisted_49 = { class: "sm-mono" };
const _hoisted_50 = { class: "is-num" };
const _hoisted_51 = { class: "is-num" };
const _hoisted_52 = { class: "is-num" };
const _hoisted_53 = { class: "is-state" };
const _hoisted_54 = {
  key: 0,
  class: "sm-deny"
};
const _hoisted_55 = {
  key: 1,
  class: "sm-ok"
};
const _hoisted_56 = {
  key: 1,
  class: "sm-scroll sm-scroll--work"
};
const _hoisted_57 = {
  key: 0,
  class: "sm-state sm-state--err"
};
const _hoisted_58 = {
  key: 1,
  class: "sm-state"
};
const _hoisted_59 = { class: "sm-table" };
const _hoisted_60 = { class: "sm-mono" };
const _hoisted_61 = { class: "is-num" };
const _hoisted_62 = { class: "is-num" };
const _hoisted_63 = { class: "sm-dim" };
const _hoisted_64 = { class: "sm-note" };
const _hoisted_65 = { class: "sm-act" };
const _hoisted_66 = { class: "sm-act__row" };
const _hoisted_67 = { class: "sm-move" };
const _hoisted_68 = { class: "sm-act__row" };
const _hoisted_69 = ["disabled"];
const _hoisted_70 = ["disabled"];
const _hoisted_71 = { class: "sm-table sm-table--modal" };
const _hoisted_72 = ["disabled"];
const _hoisted_73 = ["disabled"];
const DATA = '/lowCode/data';
const STOCK_PAGE = 8;
const TARGET_PAGE = 8;
const LOG_LIMIT = 10;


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
  stocks: '/api/lc/data-service/stock_move_stocks',
  batches: '/api/lc/data-service/stock_move_batches',
  targets: '/api/lc/data-service/stock_move_targets',
  logs: '/api/lc/data-service/stock_move_logs',
  dicts: '/api/lc/data-service/stock_move_dicts'
};
const stocks = ref([]);
const batches = ref([]);
const targets = ref([]);
const logs = ref([]);
const dicts = ref([]);

const stockLoading = ref(false);
const batchLoading = ref(false);
const stockError = ref('');
const batchError = ref('');
const targetError = ref('');
const logError = ref('');

const selectedStockId = ref('');
const selectedBatchId = ref('');
const pickedTargetId = ref('');
const stockPageNo = ref(1);
const targetPageNo = ref(1);
const moveQtyText = ref('');
const tab = ref('target');
const busy = ref(false);
const confirmVisible = ref(false);
const lastMoveNo = ref('');

let seqStock = 0;
let seqBatch = 0;

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0
}
function fmtQty(v) {
  const n = num(v);
  return String(Math.round(n * 100) / 100)
}
function signed(v) {
  const n = num(v);
  return (n > 0 ? '+' : '') + fmtQty(n)
}
function rowsOf(res) {
  const d = res && res.data ? res.data : res;
  return (d && d.rows) || []
}
async function callService(url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  return rowsOf(res)
}
function toneOf(label) {
  if (label === '正常') return 'ok'
  if (label === '呆滞') return 'slow'
  if (label === '冻结') return 'deny'
  return 'mute'
}
function chipOfBatch(row) {
  if (isFrozen(row)) return 'is-deny'
  return num(row.days_left) <= 30 ? 'is-warn' : 'is-ok'
}
function isFrozen(row) {
  return !!row && (num(row.frozen_qty) > 0 || row.batch_status === '冻结')
}
function expireText(row) {
  if (!row || row.expire_date === null || row.expire_date === undefined || row.expire_date === '') return '效期未登记'
  const left = num(row.days_left);
  if (left < 0) return '已过期 ' + Math.abs(left) + ' 天'
  return '剩 ' + left + ' 天'
}
function nowText() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes())
}
function dictId(label) {
  const hit = dicts.value.find((d) => d.node_name === label);
  return hit ? hit.id : ''
}

const curStock = computed(() => stocks.value.find((s) => String(s.id) === String(selectedStockId.value)) || null);
const stockBatches = computed(() => {
  const list = batches.value.filter((b) => String(b.stock_id) === String(selectedStockId.value));
  return list.slice().sort((a, b) => String(a.expire_date || '').localeCompare(String(b.expire_date || '')))
});
const curBatch = computed(() => stockBatches.value.find((b) => String(b.batch_id) === String(selectedBatchId.value)) || null);
const stockPage = computed(() => stocks.value.slice((stockPageNo.value - 1) * STOCK_PAGE, stockPageNo.value * STOCK_PAGE));
const movable = computed(() => (curBatch.value ? num(curBatch.value.movable_qty) : 0));
const batchFootHint = computed(() => {
  if (!curStock.value) return '先选台账再选批次'
  if (!stockBatches.value.length) return '该台账无批次，无法移库'
  return '选中批次后可看候选目标库位'
});
const targetRows = computed(() => {
  curBatch.value;
  const fromLocation = curStock.value ? String(curStock.value.location_ref) : '';
  return targets.value.map((row) => {
    const free = row.capacity === null || row.capacity === undefined ? null : num(row.capacity) - num(row.occupied_qty);
    let denyReason = '';
    if (String(row.location_ref) === fromLocation) denyReason = '当前库位，不能移入自身';
    else if (row.location_status !== '启用') denyReason = '库位已封存';
    else if (free !== null && free < movable.value) denyReason = '容量不足，余 ' + fmtQty(free) + ' 件';
    return { ...row, freeQty: free === null ? num(row.capacity) : free, denyReason }
  })
});
const targetPage = computed(() => targetRows.value.slice((targetPageNo.value - 1) * TARGET_PAGE, targetPageNo.value * TARGET_PAGE));
const pickedTarget = computed(() => targetRows.value.find((r) => String(r.location_ref) === String(pickedTargetId.value)) || null);
const productLogs = computed(() => {
  if (!curStock.value) return []
  const pid = String(curStock.value.product_ref);
  return logs.value.filter((l) => String(l.product_ref) === pid).slice(0, LOG_LIMIT)
});
const logNote = computed(() => {
  if (!curStock.value) return '近 10 条变动记录：未选中台账'
  return '近 ' + productLogs.value.length + ' 条变动记录，商品 ' + (curStock.value.pname || '未登记') + '；变动后数量与两侧台账现存量应一致'
});
const guard = computed(() => {
  if (!curStock.value) return { ok: false, reason: '先在第 1 栏选中台账' }
  if (!curBatch.value) return { ok: false, reason: '先在第 2 栏选中批次' }
  if (isFrozen(curBatch.value)) return { ok: false, reason: '批次已冻结或含冻结量，解冻后才能移库' }
  if (!pickedTarget.value) return { ok: false, reason: '先在第 3 栏选中目标库位' }
  if (pickedTarget.value.denyReason) return { ok: false, reason: pickedTarget.value.denyReason }
  if (movable.value <= 0) return { ok: false, reason: '该批次可移量为 0' }
  const q = num(moveQtyText.value);
  if (q <= 0) return { ok: false, reason: '移库量需大于 0' }
  if (q !== movable.value) return { ok: false, reason: '整批移库口径：移库量需等于可移量 ' + fmtQty(movable.value) }
  if (q > num(curStock.value.available_qty)) return { ok: false, reason: '超出该台账可用量 ' + fmtQty(curStock.value.available_qty) }
  return { ok: true, reason: '校验通过，可提交移库' }
});
const confirmLines = computed(() => {
  const q = num(moveQtyText.value);
  return [
    { label: '商品', value: curStock.value ? (curStock.value.pname || '未登记') : '未选' },
    { label: '批次号', value: curBatch.value ? curBatch.value.batch_no : '未选' },
    { label: '源库位', value: curStock.value ? curStock.value.locname : '未选' },
    { label: '目标库位', value: pickedTarget.value ? (pickedTarget.value.whname + ' · ' + pickedTarget.value.loccode) : '未选' },
    { label: '移库量（件）', value: fmtQty(q) },
    { label: '校验结果', value: guard.value.ok ? ('通过：可移量 ' + fmtQty(movable.value) + '，目标余量充足') : guard.value.reason }
  ]
});

async function loadDicts() {
  try {
    dicts.value = await callService(API.dicts);
  } catch (e) {
    dicts.value = [];
  }
}
async function loadStocks(keep) {
  const token = ++seqStock;
  stockLoading.value = true;
  stockError.value = '';
  try {
    const list = await callService(API.stocks);
    if (token !== seqStock) return
    stocks.value = list;
    const still = keep && list.some((r) => String(r.id) === String(selectedStockId.value));
    if (!still && list.length) {
      stockPageNo.value = 1;
      selectStock(list[0]);
    }
  } catch (e) {
    if (token !== seqStock) return
    stockError.value = '台账取数失败，请重试';
  } finally {
    if (token === seqStock) stockLoading.value = false;
  }
}
async function loadBatches(keep) {
  if (!curStock.value) return
  const token = ++seqBatch;
  batchLoading.value = true;
  batchError.value = '';
  try {
    const list = await callService(API.batches);
    if (token !== seqBatch) return
    batches.value = list;
    const mine = list.filter((b) => String(b.stock_id) === String(selectedStockId.value));
    const still = keep && mine.some((b) => String(b.batch_id) === String(selectedBatchId.value));
    if (!still) {
      selectedBatchId.value = mine.length ? mine[0].batch_id : '';
      pickedTargetId.value = '';
      moveQtyText.value = mine.length ? String(num(mine[0].movable_qty)) : '';
    }
  } catch (e) {
    if (token !== seqBatch) return
    batchError.value = '批次取数失败，请重试';
  } finally {
    if (token === seqBatch) batchLoading.value = false;
  }
}
async function loadTargets() {
  targetError.value = '';
  try {
    targets.value = await callService(API.targets);
  } catch (e) {
    targetError.value = '候选目标库位取数失败，请重试';
  }
}
async function loadLogs() {
  logError.value = '';
  try {
    logs.value = await callService(API.logs);
  } catch (e) {
    logError.value = '流水取数失败，请重试';
  }
}
function selectStock(row) {
  if (!row) return
  selectedStockId.value = row.id;
  selectedBatchId.value = '';
  pickedTargetId.value = '';
  moveQtyText.value = '';
  loadBatches(false);
}
function selectBatch(row) {
  if (!row) return
  selectedBatchId.value = row.batch_id;
  pickedTargetId.value = '';
  moveQtyText.value = String(num(row.movable_qty));
  targetPageNo.value = 1;
}
function pickTarget(row) {
  if (!row || row.denyReason) return
  pickedTargetId.value = row.location_ref;
  if (!moveQtyText.value) moveQtyText.value = String(movable.value);
}
function onStockPage(p) {
  stockPageNo.value = p;
}
function onTabChange() {
  pickedTargetId.value = '';
}
function onKey(e) {
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
  const list = stocks.value;
  if (!list.length) return
  const idx = list.findIndex((r) => String(r.id) === String(selectedStockId.value));
  const next = e.key === 'ArrowDown' ? Math.min(list.length - 1, idx + 1) : Math.max(0, idx - 1);
  if (next === idx) return
  e.preventDefault();
  stockPageNo.value = Math.floor(next / STOCK_PAGE) + 1;
  selectStock(list[next]);
}
function openConfirm() {
  if (!guard.value.ok) {
    ElMessage.warning(guard.value.reason);
    return
  }
  confirmVisible.value = true;
}
function isNewLog(row) {
  return !!lastMoveNo.value && row.bill_no === lastMoveNo.value
}
function makeTransferNo() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return 'YJ' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds())
}
function stockStatusRef(row) {
  const byLabel = dictId(row.stock_status);
  return byLabel || dictId('正常')
}
async function putBatch(row, targetRef) {
  return request({
    url: DATA + '/lc_stock_batch_jxc/' + row.batch_id,
    method: 'put',
    data: {
      batch_no: row.batch_no,
      produce_date: row.produce_date,
      expire_date: row.expire_date,
      batch_qty: num(row.batch_qty),
      frozen_qty: num(row.frozen_qty),
      batch_status: row.batch_status,
      location_id: targetRef
    }
  })
}
function batchIdsOf(stockId) {
  return batches.value.filter((b) => String(b.stock_id) === String(stockId)).map((b) => b.batch_id)
}
async function putStock(row, newStockQty, newAvailableQty, batchIds) {
  return request({
    url: DATA + '/lc_stock_jxc/' + row.id,
    method: 'put',
    data: {
      product_id: row.product_ref,
      location_id: row.location_ref,
      stock_qty: newStockQty,
      available_qty: newAvailableQty,
      cost_price: num(row.cost_price),
      stock_status: stockStatusRef(row),
      batch_list: (batchIds || []).join(','),
      user_id: 1
    }
  })
}
async function bindBatchLocation(batchId, targetRef) {
  return request({
    url: DATA + '/relations/bind',
    method: 'post',
    data: {
      mainTable: 'lc_stock_batch_jxc',
      mainId: batchId,
      fieldName: 'location_id',
      relateTable: 'lc_warehouse_jxc',
      relateId: targetRef
    }
  })
}
async function bindBatchToStock(stockId, batchId) {
  return request({
    url: DATA + '/relations/bind',
    method: 'post',
    data: {
      mainTable: 'lc_stock_jxc',
      mainId: stockId,
      fieldName: 'batch_list',
      relateTable: 'lc_stock_batch_jxc',
      relateId: batchId
    }
  })
}
function createdId(res) {
  const d = res && res.data ? res.data : res;
  if (d === null || d === undefined) return ''
  if (typeof d === 'string' || typeof d === 'number') return String(d)
  return String(d.id || '')
}
async function createStock(src, target, qty) {
  return request({
    url: DATA + '/lc_stock_jxc',
    method: 'post',
    data: {
      product_id: src.product_ref,
      location_id: target.location_ref,
      stock_qty: qty,
      available_qty: qty,
      locked_qty: 0,
      cost_price: num(src.cost_price),
      stock_status: dictId('正常'),
      user_id: 1
    }
  })
}
async function submitMove() {
  if (!guard.value.ok || busy.value) return
  const q = num(moveQtyText.value);
  const src = curStock.value;
  const batch = curBatch.value;
  const target = pickedTarget.value;
  const srcAfter = num(src.stock_qty) - q;
  const srcAvailAfter = num(src.available_qty) - q;
  const exist = stocks.value.find(
    (s) => String(s.product_ref) === String(src.product_ref) && String(s.location_ref) === String(target.location_ref)
  );
  let tgtAfter = q;
  if (exist) tgtAfter = num(exist.stock_qty) + q;
  busy.value = true;
  let step = '批次库位';
  try {
    await putBatch(batch, target.location_ref);
    await bindBatchLocation(batch.batch_id, target.location_ref);
    step = '目标台账';
    if (exist) {
      const tgtIds = batchIdsOf(exist.id).concat([batch.batch_id]);
      await putStock(exist, tgtAfter, num(exist.available_qty) + q, tgtIds);
    } else {
      const created = await createStock(src, target, q);
      let tgtStockId = createdId(created);
      if (!tgtStockId) {
        const fresh = await callService(API.stocks);
        const hit = fresh.find(
          (s) => String(s.product_ref) === String(src.product_ref) && String(s.location_ref) === String(target.location_ref)
        );
        tgtStockId = hit ? String(hit.id) : '';
      }
      if (!tgtStockId) throw new Error('目标台账未取到 id')
      await bindBatchToStock(tgtStockId, batch.batch_id);
    }
    step = '源台账';
    const srcRest = batchIdsOf(src.id).filter((x) => String(x) !== String(batch.batch_id));
    await putStock(src, srcAfter, srcAvailAfter, srcRest);
    step = '调拨单';
    const transferNo = makeTransferNo();
    await request({
      url: DATA + '/lc_transfer_jxc',
      method: 'post',
      data: {
        transfer_no: transferNo,
        product_id: src.product_ref,
        out_location: src.location_ref,
        in_location: target.location_ref,
        transfer_qty: q,
        apply_date: nowText().slice(0, 10),
        transfer_status: dictId('已入账'),
        user_id: 1
      }
    });
    step = '库存流水';
    const billType = dictId('调拨');
    await request({
      url: DATA + '/lc_stock_log_jxc',
      method: 'post',
      data: {
        bill_type: billType,
        bill_no: transferNo,
        product_id: src.product_ref,
        change_qty: -q,
        after_qty: srcAfter,
        opera_user: 1,
        user_id: 1
      }
    });
    await request({
      url: DATA + '/lc_stock_log_jxc',
      method: 'post',
      data: {
        bill_type: billType,
        bill_no: transferNo,
        product_id: src.product_ref,
        change_qty: q,
        after_qty: tgtAfter,
        opera_user: 1,
        user_id: 1
      }
    });
    lastMoveNo.value = transferNo;
    ElMessage.success('移库完成：' + transferNo + '，' + (batch.batch_no || '批次') + ' 移入 ' + (target.loccode || '目标库位') + '，数量 ' + fmtQty(q));
    confirmVisible.value = false;
    await loadStocks(true);
    await loadTargets();
    await loadLogs();
    tab.value = 'logs';
  } catch (e) {
    ElMessage.error('移库未完成，停在「' + step + '」这一步，请刷新核对后再试');
  } finally {
    busy.value = false;
  }
}
onMounted(async () => {
  await loadDicts();
  await loadStocks(false);
  await loadTargets();
  await loadLogs();
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", {
    class: "sm",
    "data-page-archetype": "A19",
    tabindex: "0",
    onKeydown: onKey
  }, [
    createElementVNode("aside", _hoisted_1, [
      createElementVNode("div", _hoisted_2, [
        _cache[8] || (_cache[8] = createElementVNode("span", { class: "sm-head__title" }, "库存台账", -1)),
        createElementVNode("span", _hoisted_3, toDisplayString(stocks.value.length) + " 条", 1),
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "sm-dim" }, "有批次优先", -1)),
        createElementVNode("button", {
          type: "button",
          class: "sm-btn sm-btn--ghost",
          disabled: busy.value,
          onClick: _cache[0] || (_cache[0] = $event => (loadStocks(true)))
        }, "刷新", 8, _hoisted_4)
      ]),
      createElementVNode("div", _hoisted_5, [
        (stockLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_6, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("i", {
                  key: 'sk' + n,
                  class: "sm-sk__row"
                })
              }), 64))
            ]))
          : (stockError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_7, [
                createElementVNode("p", null, toDisplayString(stockError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "sm-btn",
                  onClick: _cache[1] || (_cache[1] = $event => (loadStocks(true)))
                }, "重试")
              ]))
            : (!stockPage.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_8, [...(_cache[10] || (_cache[10] = [
                  createElementVNode("p", null, "当前筛选无可移台账", -1),
                  createElementVNode("span", null, "台账由库存入库生成，先确认商品与库位已建账", -1)
                ]))]))
              : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(stockPage.value, (row) => {
                  return (openBlock(), createElementBlock("button", {
                    key: row.id,
                    type: "button",
                    class: normalizeClass(["sm-card", { 'is-active': String(row.id) === String(selectedStockId.value), 'is-idle': Number(row.batch_cnt) === 0 }]),
                    "aria-current": String(row.id) === String(selectedStockId.value) ? 'true' : 'false',
                    onClick: $event => (selectStock(row))
                  }, [
                    createElementVNode("span", _hoisted_10, [
                      createElementVNode("span", _hoisted_11, toDisplayString(row.pname || '商品未登记'), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["sm-chip", 'is-' + toneOf(row.stock_status)])
                      }, toDisplayString(row.stock_status), 3)
                    ]),
                    createElementVNode("span", _hoisted_12, toDisplayString(row.locname), 1),
                    createElementVNode("span", _hoisted_13, [
                      createElementVNode("span", null, [
                        _cache[11] || (_cache[11] = createTextVNode("现存 ", -1)),
                        createElementVNode("b", null, toDisplayString(fmtQty(row.stock_qty)), 1)
                      ]),
                      createElementVNode("span", null, [
                        _cache[12] || (_cache[12] = createTextVNode("可用 ", -1)),
                        createElementVNode("b", null, toDisplayString(fmtQty(row.available_qty)), 1)
                      ]),
                      createElementVNode("span", null, toDisplayString(row.uname || '单位未登记'), 1)
                    ]),
                    createElementVNode("span", _hoisted_14, [
                      createElementVNode("span", _hoisted_15, toDisplayString(row.batch_cnt) + " 批次", 1),
                      (Number(row.batch_cnt) === 0)
                        ? (openBlock(), createElementBlock("span", _hoisted_16, "无批次"))
                        : (openBlock(), createElementBlock("span", _hoisted_17, "批次量 " + toDisplayString(fmtQty(row.batch_qty_sum)), 1))
                    ])
                  ], 10, _hoisted_9))
                }), 128))
      ]),
      createElementVNode("div", _hoisted_18, [
        createVNode(_component_el_pagination, {
          "current-page": stockPageNo.value,
          "page-size": STOCK_PAGE,
          total: stocks.value.length,
          layout: "prev, pager, next",
          small: "",
          background: "",
          onCurrentChange: onStockPage
        }, null, 8, ["current-page", "total"])
      ])
    ]),
    createElementVNode("section", _hoisted_19, [
      createElementVNode("div", _hoisted_20, [
        _cache[13] || (_cache[13] = createElementVNode("span", { class: "sm-head__title" }, "库存批次", -1)),
        createElementVNode("span", _hoisted_21, toDisplayString(stockBatches.value.length) + " 条", 1),
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "sm-dim" }, "先进先出", -1)),
        createElementVNode("button", {
          type: "button",
          class: "sm-btn sm-btn--ghost",
          disabled: busy.value,
          onClick: _cache[2] || (_cache[2] = $event => (loadBatches(true)))
        }, "刷新", 8, _hoisted_22)
      ]),
      createElementVNode("div", _hoisted_23, [
        (batchLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_24, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("i", {
                  key: 'bk' + n,
                  class: "sm-sk__row"
                })
              }), 64))
            ]))
          : (batchError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_25, [
                createElementVNode("p", null, toDisplayString(batchError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "sm-btn",
                  onClick: _cache[3] || (_cache[3] = $event => (loadBatches(true)))
                }, "重试")
              ]))
            : (!curStock.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [...(_cache[15] || (_cache[15] = [
                  createElementVNode("p", null, "先选第 1 栏台账", -1),
                  createElementVNode("span", null, "选中台账后按 batch_list 关系取该台账的批次", -1)
                ]))]))
              : (!stockBatches.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [...(_cache[16] || (_cache[16] = [
                    createElementVNode("p", null, "当前台账暂无相关批次", -1),
                    createElementVNode("span", null, "该台账未登记批次，可在库存批次台账补录后再移库", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 4 }, renderList(stockBatches.value, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.batch_id,
                      type: "button",
                      class: normalizeClass(["sm-card sm-card--batch", { 'is-active': String(row.batch_id) === String(selectedBatchId.value), 'is-frozen': isFrozen(row) }]),
                      "aria-current": String(row.batch_id) === String(selectedBatchId.value) ? 'true' : 'false',
                      onClick: $event => (selectBatch(row))
                    }, [
                      createElementVNode("span", _hoisted_29, [
                        createElementVNode("span", _hoisted_30, toDisplayString(row.batch_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["sm-chip", chipOfBatch(row)])
                        }, toDisplayString(row.batch_status), 3)
                      ]),
                      createElementVNode("span", _hoisted_31, toDisplayString(row.whname || '仓库未登记') + " · " + toDisplayString(row.loccode || '库位未登记'), 1),
                      createElementVNode("span", _hoisted_32, [
                        createElementVNode("span", null, [
                          _cache[17] || (_cache[17] = createTextVNode("批次量 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtQty(row.batch_qty)), 1)
                        ]),
                        createElementVNode("span", null, [
                          _cache[18] || (_cache[18] = createTextVNode("冻结 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtQty(row.frozen_qty)), 1)
                        ])
                      ]),
                      createElementVNode("span", _hoisted_33, [
                        createElementVNode("span", _hoisted_34, "可移 " + toDisplayString(fmtQty(row.movable_qty)), 1),
                        createElementVNode("span", _hoisted_35, toDisplayString(expireText(row)), 1)
                      ])
                    ], 10, _hoisted_28))
                  }), 128))
      ]),
      createElementVNode("div", _hoisted_36, [
        createElementVNode("span", null, toDisplayString(batchFootHint.value), 1)
      ])
    ]),
    createElementVNode("section", _hoisted_37, [
      createElementVNode("div", _hoisted_38, [
        createElementVNode("span", _hoisted_39, toDisplayString(curBatch.value ? curBatch.value.batch_no : '未选批次'), 1),
        createElementVNode("span", _hoisted_40, toDisplayString(curStock.value ? curStock.value.locname : '未选台账'), 1),
        createElementVNode("span", _hoisted_41, "数据截至 " + toDisplayString(nowText()), 1)
      ]),
      createVNode(_component_el_tabs, {
        modelValue: tab.value,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((tab).value = $event)),
        class: "sm-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: "目标库位",
            name: "target"
          }),
          createVNode(_component_el_tab_pane, {
            label: "变动流水",
            name: "logs"
          })
        ]),
        _: 1
      }, 8, ["modelValue"]),
      (tab.value === 'target')
        ? (openBlock(), createElementBlock("div", _hoisted_42, [
            (targetError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  createElementVNode("p", null, toDisplayString(targetError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "sm-btn",
                    onClick: loadTargets
                  }, "重试")
                ]))
              : (!targetRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [...(_cache[19] || (_cache[19] = [
                    createElementVNode("p", null, "当前无候选目标库位", -1),
                    createElementVNode("span", null, "仓库库位主数据为空，先维护库位容量", -1)
                  ]))]))
                : (openBlock(), createElementBlock("table", _hoisted_45, [
                    _cache[20] || (_cache[20] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", { class: "is-pick" }, "选择"),
                        createElementVNode("th", null, "仓库"),
                        createElementVNode("th", null, "库位编码"),
                        createElementVNode("th", { class: "is-num" }, "容量"),
                        createElementVNode("th", { class: "is-num" }, "在库量"),
                        createElementVNode("th", { class: "is-num" }, "批次数"),
                        createElementVNode("th", { class: "is-state" }, "状态 / 原因")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(targetPage.value, (row) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: row.location_ref,
                          class: normalizeClass({ 'is-picked': String(row.location_ref) === String(pickedTargetId.value), 'is-off': !!row.denyReason }),
                          onClick: $event => (pickTarget(row))
                        }, [
                          createElementVNode("td", _hoisted_47, [
                            createElementVNode("span", {
                              class: normalizeClass(["sm-radio", { 'is-on': String(row.location_ref) === String(pickedTargetId.value) }])
                            }, null, 2)
                          ]),
                          createElementVNode("td", _hoisted_48, toDisplayString(row.whname || '仓库未登记'), 1),
                          createElementVNode("td", _hoisted_49, toDisplayString(row.loccode || '库位未登记'), 1),
                          createElementVNode("td", _hoisted_50, toDisplayString(row.capacity === null || row.capacity === undefined ? '不限' : row.capacity), 1),
                          createElementVNode("td", _hoisted_51, toDisplayString(fmtQty(row.occupied_qty)), 1),
                          createElementVNode("td", _hoisted_52, toDisplayString(row.batch_cnt), 1),
                          createElementVNode("td", _hoisted_53, [
                            (row.denyReason)
                              ? (openBlock(), createElementBlock("span", _hoisted_54, toDisplayString(row.denyReason), 1))
                              : (openBlock(), createElementBlock("span", _hoisted_55, "可移入 · 余 " + toDisplayString(fmtQty(row.freeQty)), 1))
                          ])
                        ], 10, _hoisted_46))
                      }), 128))
                    ])
                  ]))
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_56, [
            (logError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_57, [
                  createElementVNode("p", null, toDisplayString(logError.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "sm-btn",
                    onClick: loadLogs
                  }, "重试")
                ]))
              : (!productLogs.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_58, [...(_cache[21] || (_cache[21] = [
                    createElementVNode("p", null, "该商品暂无变动流水", -1),
                    createElementVNode("span", null, "移库成功后这里会出现调出与调入两条记录", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                    createElementVNode("table", _hoisted_59, [
                      _cache[22] || (_cache[22] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", null, "单据类型"),
                          createElementVNode("th", null, "单据编号"),
                          createElementVNode("th", { class: "is-num" }, "变动"),
                          createElementVNode("th", { class: "is-num" }, "变动后"),
                          createElementVNode("th", null, "操作人"),
                          createElementVNode("th", null, "时间")
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(productLogs.value, (row) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: row.id,
                            class: normalizeClass({ 'is-new': isNewLog(row) })
                          }, [
                            createElementVNode("td", null, toDisplayString(row.bill_type_label || '类型未登记'), 1),
                            createElementVNode("td", _hoisted_60, toDisplayString(row.bill_no || '单号未登记'), 1),
                            createElementVNode("td", _hoisted_61, [
                              createElementVNode("em", {
                                class: normalizeClass(Number(row.change_qty) >= 0 ? 'is-gain' : 'is-loss')
                              }, toDisplayString(signed(row.change_qty)), 3)
                            ]),
                            createElementVNode("td", _hoisted_62, toDisplayString(fmtQty(row.after_qty)), 1),
                            createElementVNode("td", null, toDisplayString(row.opera_user_name || '操作人未登记'), 1),
                            createElementVNode("td", _hoisted_63, toDisplayString(row.change_time || '时间未登记'), 1)
                          ], 2))
                        }), 128))
                      ])
                    ]),
                    createElementVNode("p", _hoisted_64, toDisplayString(logNote.value), 1)
                  ], 64))
          ])),
      createElementVNode("div", _hoisted_65, [
        createElementVNode("div", _hoisted_66, [
          _cache[23] || (_cache[23] = createElementVNode("span", { class: "sm-act__label" }, "当前批次", -1)),
          createElementVNode("b", null, toDisplayString(curBatch.value ? curBatch.value.batch_no : '未选批次'), 1),
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "sm-act__label" }, "可移量", -1)),
          createElementVNode("b", _hoisted_67, toDisplayString(fmtQty(movable.value)), 1),
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "sm-act__label" }, "目标库位", -1)),
          createElementVNode("b", null, toDisplayString(pickedTarget.value ? (pickedTarget.value.whname + ' · ' + pickedTarget.value.loccode) : '未选中'), 1)
        ]),
        createElementVNode("div", _hoisted_68, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "sm-act__label" }, "移库量", -1)),
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((moveQtyText).value = $event)),
            type: "number",
            min: "0",
            step: "1",
            class: "sm-input",
            disabled: busy.value || !curBatch.value
          }, null, 8, _hoisted_69), [
            [vModelText, moveQtyText.value]
          ]),
          createElementVNode("span", {
            class: normalizeClass(["sm-hint", { 'is-deny': !guard.value.ok }])
          }, toDisplayString(guard.value.reason), 3),
          createElementVNode("button", {
            type: "button",
            class: "sm-btn sm-btn--primary",
            disabled: !guard.value.ok || busy.value,
            onClick: openConfirm
          }, "移库", 8, _hoisted_70)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((confirmVisible).value = $event)),
      title: "移库确认",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "sm-btn",
          disabled: busy.value,
          onClick: _cache[6] || (_cache[6] = $event => (confirmVisible.value = false))
        }, "取消", 8, _hoisted_72),
        createElementVNode("button", {
          type: "button",
          class: "sm-btn sm-btn--primary",
          disabled: busy.value,
          onClick: submitMove
        }, toDisplayString(busy.value ? '写入中' : '确认移库'), 9, _hoisted_73)
      ]),
      default: withCtx(() => [
        createElementVNode("table", _hoisted_71, [
          _cache[27] || (_cache[27] = createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              createElementVNode("th", null, "校验项"),
              createElementVNode("th", null, "取值")
            ])
          ], -1)),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(confirmLines.value, (line) => {
              return (openBlock(), createElementBlock("tr", {
                key: line.label
              }, [
                createElementVNode("td", null, toDisplayString(line.label), 1),
                createElementVNode("td", null, toDisplayString(line.value), 1)
              ]))
            }), 128))
          ])
        ]),
        _cache[28] || (_cache[28] = createElementVNode("p", { class: "sm-note" }, "确认后依次写批次库位、目标台账、源台账、调拨单与两条流水；取消不写任何数据。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 32))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7d20fffd"]]);

export { Page, Page as default };
