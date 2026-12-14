const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, createBlock, withKeys, withModifiers, createCommentVNode, createTextVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "xsjl-gzt-page fp-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = {
  class: "xsjl-kpi",
  "aria-label": "分配单三组计数与额度概况"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "xsjl-kpi-label" };
const _hoisted_5 = { class: "xsjl-kpi-value" };
const _hoisted_6 = { class: "xsjl-kpi-hint" };
const _hoisted_7 = { class: "xsjl-kpi-meta" };
const _hoisted_8 = { class: "xsjl-chip" };
const _hoisted_9 = { class: "xsjl-asof" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "xsjl-desk" };
const _hoisted_12 = {
  class: "xsjl-col xsjl-col--queue",
  "aria-label": "分配单队列"
};
const _hoisted_13 = { class: "xsjl-col-head" };
const _hoisted_14 = { class: "xsjl-col-body" };
const _hoisted_15 = {
  key: 0,
  class: "xsjl-state"
};
const _hoisted_16 = {
  key: 1,
  class: "xsjl-state xsjl-state--error"
};
const _hoisted_17 = {
  key: 2,
  class: "xsjl-state xsjl-state--empty"
};
const _hoisted_18 = {
  key: 3,
  class: "xsjl-queue",
  role: "listbox"
};
const _hoisted_19 = ["aria-selected", "onClick", "onKeydown"];
const _hoisted_20 = { class: "xsjl-card-head" };
const _hoisted_21 = { class: "xsjl-card-no" };
const _hoisted_22 = { class: "xsjl-card-cust" };
const _hoisted_23 = { class: "xsjl-card-metrics" };
const _hoisted_24 = { class: "xsjl-card-foot" };
const _hoisted_25 = { class: "xsjl-mini" };
const _hoisted_26 = {
  key: 0,
  class: "xsjl-mini is-danger"
};
const _hoisted_27 = {
  key: 1,
  class: "xsjl-mini is-danger"
};
const _hoisted_28 = { class: "xsjl-col-foot" };
const _hoisted_29 = { class: "xsjl-foot-hint" };
const _hoisted_30 = {
  class: "xsjl-col xsjl-col--detail",
  "aria-label": "分配单详情"
};
const _hoisted_31 = { class: "xsjl-col-head xsjl-detail-head" };
const _hoisted_32 = {
  key: 1,
  class: "xsjl-tag is-audited"
};
const _hoisted_33 = { class: "xsjl-col-body" };
const _hoisted_34 = {
  key: 0,
  class: "xsjl-state xsjl-state--empty"
};
const _hoisted_35 = { class: "xsjl-block" };
const _hoisted_36 = { class: "xsjl-block-head" };
const _hoisted_37 = { class: "xsjl-doc-no" };
const _hoisted_38 = { class: "xsjl-mono" };
const _hoisted_39 = {
  key: 0,
  class: "xsjl-warn-line"
};
const _hoisted_40 = { class: "xsjl-block" };
const _hoisted_41 = { class: "xsjl-mini-table" };
const _hoisted_42 = { class: "xsjl-block" };
const _hoisted_43 = { class: "xsjl-block-title" };
const _hoisted_44 = { class: "xsjl-block-note" };
const _hoisted_45 = { class: "xsjl-bar-meta" };
const _hoisted_46 = {
  key: 0,
  class: "xsjl-mini is-danger"
};
const _hoisted_47 = {
  key: 1,
  class: "xsjl-mini"
};
const _hoisted_48 = { class: "xsjl-block" };
const _hoisted_49 = { class: "xsjl-block" };
const _hoisted_50 = { class: "xsjl-block-title" };
const _hoisted_51 = { class: "xsjl-block-note" };
const _hoisted_52 = {
  key: 0,
  class: "xsjl-state"
};
const _hoisted_53 = {
  key: 1,
  class: "xsjl-state xsjl-state--error"
};
const _hoisted_54 = {
  key: 2,
  class: "xsjl-state xsjl-state--empty"
};
const _hoisted_55 = {
  key: 3,
  class: "xsjl-mini-table"
};
const _hoisted_56 = { class: "xsjl-mono" };
const _hoisted_57 = { class: "xsjl-block" };
const _hoisted_58 = { class: "xsjl-timeline" };
const _hoisted_59 = { class: "xsjl-node-body" };
const _hoisted_60 = {
  class: "xsjl-col xsjl-col--act",
  "aria-label": "处置动作与待办"
};
const _hoisted_61 = { class: "xsjl-col-head" };
const _hoisted_62 = { class: "xsjl-act-count" };
const _hoisted_63 = { class: "xsjl-col-body" };
const _hoisted_64 = { class: "xsjl-actions" };
const _hoisted_65 = ["disabled", "title"];
const _hoisted_66 = ["disabled"];
const _hoisted_67 = ["disabled"];
const _hoisted_68 = { class: "xsjl-act-hint" };
const _hoisted_69 = { class: "xsjl-block xsjl-block--flat" };
const _hoisted_70 = { class: "xsjl-block-title" };
const _hoisted_71 = { class: "xsjl-block-note" };
const _hoisted_72 = {
  key: 0,
  class: "xsjl-todo"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "xsjl-todo-main" };
const _hoisted_75 = { class: "xsjl-todo-sub" };
const _hoisted_76 = {
  key: 1,
  class: "xsjl-state xsjl-state--empty"
};
const _hoisted_77 = { class: "xsjl-modal-title" };
const _hoisted_78 = { class: "xsjl-modal-title" };
const _hoisted_79 = ["disabled"];
const _hoisted_80 = { class: "xsjl-modal-note" };
const _hoisted_81 = {
  key: 0,
  class: "xsjl-fails"
};
const _hoisted_82 = ["disabled"];
const _hoisted_83 = { class: "xsjl-modal-title" };
const _hoisted_84 = ["disabled"];
const URL_KPI = '/api/lc/data-service/xsjl_gzt_kpi';
const URL_QUEUE = '/api/lc/data-service/xsjl_gzt_queue';
const URL_LEVELS = '/api/lc/data-service/xsjl_gzt_levels';
const URL_PRODUCTS = '/api/lc/data-service/xsjl_gzt_products';

const ST_WAIT = '390602147672231936';
const ST_ACTIVE = '390602147705786368';
const ST_STOP = '390602147730952192';
const AUDIT_DONE = '1';

const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const echarts = window.__HC_ECHART__ || window.echarts;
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
const rows = ref([]);
const levels = ref([]);
const products = ref([]);
const tab = ref('wait');
const keyword = ref('');
const selectedId = ref(null);
const selectedIds = ref([]);
const page = ref(1);
const loading = ref(false);
const error = ref('');
const productLoading = ref(false);
const productError = ref('');
const submitting = ref(false);
const seqToken = ref(0);
const chartEl = ref(null);
let chart = null;

const approveOpen = ref(false);
const batchOpen = ref(false);
const stopOpen = ref(false);
const approveRow = ref(null);
const stopRow = ref(null);
const batchFails = ref([]);

function num (v) { const n = Number(v); return Number.isFinite(n) ? n : 0 }
function money (v) {
  if (v === null || v === undefined || v === '') return '未设置'
  return '¥' + num(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}
function pct (v) {
  if (v === null || v === undefined || v === '') return '未设置'
  return num(v).toFixed(1) + '%'
}
function quotaText (v) {
  if (v === null || v === undefined || num(v) === 0) return '—'
  return money(v)
}
function barPct (v) {
  const n = num(v);
  if (n <= 0) return 0
  return n > 100 ? 100 : Math.round(n * 10) / 10
}
function barColor (v) {
  return num(v) > 100 ? '#C24B4B' : (num(v) >= 60 ? '#D98A1F' : '#2E9E5B')
}
function isOver (row) {
  return row && row.used_pct !== null && row.used_pct !== undefined && num(row.used_pct) > 100
}
function statusKey (id) {
  if (String(id) === ST_WAIT) return 'wait'
  if (String(id) === ST_ACTIVE) return 'active'
  if (String(id) === ST_STOP) return 'stop'
  return 'unknown'
}
function statusText (id) {
  return { wait: '待审', active: '已生效', stop: '已停用', unknown: '状态未登记' }[statusKey(id)]
}
function statusIdOf (key) {
  return { wait: ST_WAIT, active: ST_ACTIVE, stop: ST_STOP }[key] || ''
}

function countOf (statusId) {
  return rows.value.filter((r) => String(r.alloc_status) === String(statusId)).length
}

const tabs = computed(() => [
  { key: 'wait', label: '待审', count: countOf(ST_WAIT) },
  { key: 'active', label: '已生效', count: countOf(ST_ACTIVE) },
  { key: 'stop', label: '已停用', count: countOf(ST_STOP) }
]);
const tabLabel = computed(() => ({ wait: '待审', active: '已生效', stop: '已停用' }[tab.value] || '待审'));
function tabCount (key) { return countOf(statusIdOf(key)) }

const kpiCards = computed(() => [
  { key: 'wait', label: '待审分配单', value: num(kpi.value.wait_cnt) || countOf(ST_WAIT), hint: '勾选后批量生效' },
  { key: 'active', label: '已生效', value: num(kpi.value.active_cnt) || countOf(ST_ACTIVE), hint: '可停用冻结可售' },
  { key: 'stop', label: '已停用', value: num(kpi.value.stop_cnt) || countOf(ST_STOP), hint: '黑名单客户已冻结' },
  { key: 'quota', label: '平均信用额度', value: Math.round(num(kpi.value.avg_quota)), hint: '30 张分配单均值' }
]);
const overCount = computed(() => num(kpi.value.over_cnt));

const filtered = computed(() => {
  const kw = keyword.value.trim();
  return rows.value.filter((r) => {
    if (String(r.alloc_status) !== statusIdOf(tab.value)) return false
    if (!kw) return true
    return String(r.alloc_no || '').indexOf(kw) >= 0 || String(r.customer_name || '').indexOf(kw) >= 0
  })
});
const paged = computed(() => filtered.value.slice((page.value - 1) * perPage, page.value * perPage));
const current = computed(() => rows.value.find((r) => String(r.id) === String(selectedId.value)) || null);
const currentProducts = computed(() => products.value.filter((p) => String(p.alloc_id) === String(selectedId.value)));
const levelRows = computed(() => levels.value.map((l) => ({
  level_label: l.level_label,
  alloc_cnt: l.alloc_cnt,
  wait_cnt: l.wait_cnt,
  active_cnt: l.active_cnt,
  conflict_cnt: l.conflict_cnt
})));
const activeRows = computed(() => rows.value.filter((r) => String(r.alloc_status) === ST_ACTIVE));
const batchRows = computed(() => {
  const picked = rows.value.filter((r) => selectedIds.value.indexOf(r.id) >= 0);
  const rest = rows.value.filter((r) => String(r.alloc_status) === ST_WAIT && selectedIds.value.indexOf(r.id) < 0);
  return picked.map((r) => Object.assign({}, r, { picked: true, result: '待写入' }))
    .concat(rest.map((r) => Object.assign({}, r, { picked: false, result: '本次不写入' })))
});
const approveProducts = computed(() => {
  const row = approveRow.value;
  if (!row) return []
  return products.value.filter((p) => String(p.alloc_id) === String(row.id))
});
const todoRows = computed(() => {
  const wait = rows.value.filter((r) => String(r.alloc_status) === ST_WAIT);
  const top = wait.slice().sort((a, b) => num(b.used_pct) - num(a.used_pct)).slice(0, 3);
  const soon = wait.slice().sort((a, b) => String(a.effect_date).localeCompare(String(b.effect_date))).slice(0, 2);
  const picked = [];
  top.forEach((r) => picked.push({
    key: 'pct-' + r.id,
    id: r.id,
    tab: 'wait',
    tag: '额度',
    tone: isOver(r) ? 'over' : 'wait',
    title: r.alloc_no + ' · ' + r.customer_name,
    sub: '占用 ' + pct(r.used_pct)
  }));
  soon.forEach((r) => {
    if (picked.some((x) => String(x.id) === String(r.id))) return
    picked.push({
      key: 'soon-' + r.id,
      id: r.id,
      tab: 'wait',
      tag: '最急',
      tone: 'soon',
      title: r.alloc_no + ' · ' + r.customer_name,
      sub: '生效 ' + r.effect_date
    });
  });
  return picked.slice(0, 5)
});
const timeline = computed(() => {
  const r = current.value;
  if (!r) return []
  const nodes = [
    { key: 'create', title: '建单', text: r.create_time || '建单时间未记录', tone: 'done' },
    { key: 'effect', title: '生效日期', text: r.effect_date, tone: 'done' }
  ];
  if (String(r.audit_status) === AUDIT_DONE) {
    nodes.push({ key: 'audit', title: '审批通过', text: r.update_time || '已审核', tone: 'done' });
  } else {
    nodes.push({ key: 'audit', title: '待审批', text: '等待销售经理放行', tone: 'wait' });
  }
  if (String(r.alloc_status) === ST_STOP) {
    nodes.push({ key: 'stop', title: '已停用', text: '可售范围已冻结', tone: 'stop' });
  }
  return nodes
});

const canApprove = computed(() => {
  const r = current.value;
  if (!r) return false
  if (String(r.alloc_status) !== ST_WAIT) return false
  if (Number(r.level_conflict) === 1) return false
  if (isOver(r)) return false
  return true
});
const canStop = computed(() => {
  const r = current.value;
  return !!r && String(r.alloc_status) === ST_ACTIVE
});
const approveHint = computed(() => {
  const r = current.value;
  if (!r) return '先在左栏选择一张分配单'
  if (String(r.alloc_status) !== ST_WAIT) return '该单已' + statusText(r.alloc_status) + '，不可重复审批'
  if (Number(r.level_conflict) === 1) return '客户等级与报价等级不一致，审批已锁定'
  if (isOver(r)) return '额度占用已超过信用额度，需先提额'
  return '当前单据可审批生效'
});
const allSelected = computed(() => {
  const ids = paged.value.map((r) => r.id);
  return ids.length > 0 && ids.every((id) => selectedIds.value.indexOf(id) >= 0)
});
const someSelected = computed(() => {
  const ids = paged.value.map((r) => r.id);
  const hit = ids.filter((id) => selectedIds.value.indexOf(id) >= 0);
  return hit.length > 0 && hit.length < ids.length
});

async function callService (url, body) {
  const res = await request({
    url,
    method: 'post',
    data: Object.assign({ page: 1, perPage: 500 }, {})
  });
  if (!res || Number(res.code) !== 200) throw new Error((res && res.msg) || '数据服务未返回 200')
  const data = res.data || {};
  const list = Array.isArray(data) ? data : (data.rows || []);
  return { rows: list, total: Number((data && data.total) || list.length || 0) }
}

function renderChart () {
  if (!chartEl.value) return
  if (!chart) chart = echarts.init(chartEl.value);
  const labels = levelRows.value.map((l) => l.level_label);
  chart.setOption({
    grid: { left: 34, right: 10, top: 26, bottom: 22 },
    tooltip: { trigger: 'axis' },
    legend: { top: 0, itemWidth: 8, itemHeight: 8, textStyle: { fontSize: 11, color: '#5B6B82' } },
    xAxis: {
      type: 'category',
      data: labels,
      axisLabel: { fontSize: 10, color: '#5B6B82' },
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      minInterval: 1,
      axisLabel: { fontSize: 10, color: '#7B8BA3' },
      splitLine: { lineStyle: { color: '#EEF3FA' } }
    },
    series: [
      {
        name: '待审',
        type: 'bar',
        barWidth: 10,
        itemStyle: { color: '#D98A1F', borderRadius: [3, 3, 0, 0] },
        data: levelRows.value.map((l) => num(l.wait_cnt))
      },
      {
        name: '已生效',
        type: 'bar',
        barWidth: 10,
        itemStyle: { color: '#2E9E5B', borderRadius: [3, 3, 0, 0] },
        data: levelRows.value.map((l) => num(l.active_cnt))
      }
    ]
  });
  chart.resize();
}

function resizeChart () { if (chart) chart.resize(); }

async function loadProducts (row) {
  const target = row || current.value;
  if (!target) return
  const token = ++seqToken.value;
  productLoading.value = true;
  productError.value = '';
  try {
    const res = await callService(URL_PRODUCTS);
    if (token !== seqToken.value) return
    products.value = res.rows;
  } catch (err) {
    if (token !== seqToken.value) return
    productError.value = String((err && err.message) || err);
  } finally {
    if (token === seqToken.value) productLoading.value = false;
  }
}

async function reload () {
  loading.value = true;
  error.value = '';
  try {
    const [k, q, l, p] = await Promise.all([
      callService(URL_KPI),
      callService(URL_QUEUE),
      callService(URL_LEVELS),
      callService(URL_PRODUCTS)
    ]);
    kpi.value = (k.rows && k.rows[0]) || {};
    rows.value = q.rows;
    levels.value = l.rows;
    products.value = p.rows;
    if (selectedIds.value.length) {
      selectedIds.value = selectedIds.value.filter((id) => rows.value.some((r) => String(r.id) === String(id)));
    }
    selectFirst();
    await nextTick();
    renderChart();
  } catch (err) {
    error.value = String((err && err.message) || err);
  } finally {
    loading.value = false;
  }
}

function selectFirst () {
  const list = filtered.value;
  if (!list.length) {
    selectedId.value = null;
    return
  }
  const keep = list.find((r) => String(r.id) === String(selectedId.value));
  selectRow(keep || list[0]);
}

function selectRow (row) {
  if (!row) return
  selectedId.value = row.id;
  page.value = Math.max(1, Math.min(page.value, Math.max(1, Math.ceil(filtered.value.length / perPage))));
  loadProducts(row);
}

function onTabChange () {
  page.value = 1;
  selectedId.value = null;
  selectedIds.value = [];
  selectFirst();
}

function pickTab (key) {
  if (key === 'quota') return
  if (tab.value !== key) {
    tab.value = key;
    onTabChange();
  }
}

function clearFilter () {
  keyword.value = '';
  page.value = 1;
  selectFirst();
}

function toggleSelect (row) {
  const idx = selectedIds.value.indexOf(row.id);
  if (idx >= 0) selectedIds.value.splice(idx, 1);
  else selectedIds.value.push(row.id);
}

function toggleAll (checked) {
  const ids = paged.value.map((r) => r.id);
  if (checked) {
    const next = selectedIds.value.slice();
    ids.forEach((id) => { if (next.indexOf(id) < 0) next.push(id); });
    selectedIds.value = next;
  } else {
    selectedIds.value = selectedIds.value.filter((id) => ids.indexOf(id) < 0);
  }
}

function focusRow (id, targetTab) {
  if (targetTab && targetTab !== tab.value) {
    tab.value = targetTab;
    page.value = 1;
  }
  const row = rows.value.find((r) => String(r.id) === String(id));
  if (row) selectRow(row);
}

function productsOf (row) {
  return products.value.filter((p) => String(p.alloc_id) === String(row.id)).map((p) => num(p.product_id))
}

async function writeAlloc (row, statusId) {
  const body = {
    alloc_no: row.alloc_no,
    customer_id: num(row.customer_id),
    credit_quota: num(row.credit_quota),
    effect_date: row.effect_date,
    alloc_status: statusId,
    audit_status: AUDIT_DONE,
    product_list: productsOf(row)
  };
  const res = await request({ url: '/lowCode/data/lc_customer_alloc_jxc/' + row.id, method: 'put', data: body });
  if (!res || Number(res.code) !== 200) throw new Error((res && res.msg) || '写入未成功')
  const back = await callService(URL_QUEUE);
  rows.value = back.rows;
  const fresh = rows.value.find((r) => String(r.id) === String(row.id));
  if (!fresh) throw new Error('回读未找到该分配单')
  if (String(fresh.alloc_status) !== String(statusId)) {
    throw new Error('回读状态为「' + statusText(fresh.alloc_status) + '」，与写入不一致')
  }
  if (String(fresh.audit_status) !== AUDIT_DONE) throw new Error('回读审核状态未置为已审')
  const k = await callService(URL_KPI);
  kpi.value = (k.rows && k.rows[0]) || {};
  const l = await callService(URL_LEVELS);
  levels.value = l.rows;
  await nextTick();
  renderChart();
  return fresh
}

function openApprove () {
  if (!canApprove.value) return
  approveRow.value = current.value;
  approveOpen.value = true;
}

async function confirmApprove () {
  if (submitting.value) return
  submitting.value = true;
  try {
    await writeAlloc(approveRow.value, ST_ACTIVE);
    approveOpen.value = false;
    const row = rows.value.find((r) => String(r.id) === String(approveRow.value.id));
    if (row) selectedId.value = row.id;
    ElMessage.success('分配单已审批生效');
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

function openBatch () {
  if (tab.value !== 'wait' || selectedIds.value.length === 0) return
  batchFails.value = [];
  batchOpen.value = true;
}

async function confirmBatch () {
  if (submitting.value) return
  submitting.value = true;
  batchFails.value = [];
  const picked = rows.value.filter((r) => selectedIds.value.indexOf(r.id) >= 0).slice();
  let done = 0;
  for (const row of picked) {
    try {
      await writeAlloc(row, ST_ACTIVE);
      done += 1;
    } catch (err) {
      batchFails.value.push(row.alloc_no + '：' + String((err && err.message) || err));
    }
  }
  submitting.value = false;
  selectedIds.value = [];
  if (batchFails.value.length === 0) {
    batchOpen.value = false;
    ElMessage.success('已批量生效 ' + done + ' 张分配单');
  } else {
    ElMessage.error('成功 ' + done + ' 张，失败 ' + batchFails.value.length + ' 张');
  }
  selectFirst();
  await nextTick();
  renderChart();
}

function openStop () {
  if (!canStop.value) return
  stopRow.value = current.value;
  stopOpen.value = true;
}

async function confirmStop () {
  if (submitting.value) return
  submitting.value = true;
  try {
    await writeAlloc(stopRow.value, ST_STOP);
    stopOpen.value = false;
    tab.value = 'stop';
    page.value = 1;
    selectFirst();
    ElMessage.success('分配单已停用，已移入已停用组');
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

function openProductList () {
  ElMessage.info('可售商品由商品台账维护：' + (current.value ? current.value.alloc_no : ''));
}

onMounted(() => {
  reload();
  window.addEventListener('resize', resizeChart);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart);
  if (chart) { chart.dispose(); chart = null; }
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["xsjl-kpi-card", 'is-' + k.key]),
          onClick: $event => (pickTab(k.key))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(k.label), 1),
          createElementVNode("strong", _hoisted_5, toDisplayString(k.value), 1),
          createElementVNode("em", _hoisted_6, toDisplayString(k.hint), 1)
        ], 10, _hoisted_3))
      }), 128)),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", {
          class: normalizeClass(["xsjl-chip", { 'is-warn': overCount.value > 0 }])
        }, "超额 " + toDisplayString(overCount.value) + " 单", 3),
        createElementVNode("span", _hoisted_8, "额度占用均值 " + toDisplayString(pct(kpi.value.avg_pct)), 1),
        createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(kpi.value.anchor_time || '未取到'), 1),
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--plain",
          disabled: loading.value,
          onClick: reload
        }, "刷新", 8, _hoisted_10)
      ])
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_tabs, {
            modelValue: tab.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tab).value = $event)),
            class: "xsjl-tabs",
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
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            class: "xsjl-search",
            placeholder: "单号 / 客户"
          }, null, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_14, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                createVNode(_component_el_skeleton, {
                  rows: 4,
                  animated: ""
                })
              ]))
            : (error.value)
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  createElementVNode("p", null, "队列读取异常：" + toDisplayString(error.value), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "xsjl-btn xsjl-btn--plain",
                    onClick: reload
                  }, "重试")
                ]))
              : (paged.value.length === 0)
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    createElementVNode("p", null, toDisplayString(tabLabel.value) + " 页签没有分配单", 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "xsjl-btn xsjl-btn--plain",
                      onClick: clearFilter
                    }, "清空筛选")
                  ]))
                : (openBlock(), createElementBlock("ul", _hoisted_18, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(paged.value, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.id,
                        class: normalizeClass(["xsjl-card", ['is-st-' + statusKey(row.alloc_status), { 'is-active': String(selectedId.value) === String(row.id), 'is-conflict': Number(row.level_conflict) === 1 }]]),
                        role: "option",
                        "aria-selected": String(selectedId.value) === String(row.id),
                        tabindex: "0",
                        onClick: $event => (selectRow(row)),
                        onKeydown: withKeys($event => (selectRow(row)), ["enter"])
                      }, [
                        createElementVNode("div", _hoisted_20, [
                          (row.alloc_status === ST_WAIT)
                            ? (openBlock(), createBlock(_component_el_checkbox, {
                                key: 0,
                                "model-value": selectedIds.value.indexOf(row.id) >= 0,
                                class: "xsjl-card-check",
                                onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"])),
                                onChange: $event => (toggleSelect(row))
                              }, null, 8, ["model-value", "onChange"]))
                            : createCommentVNode("", true),
                          createElementVNode("span", _hoisted_21, toDisplayString(row.alloc_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["xsjl-tag", 'is-' + statusKey(row.alloc_status)])
                          }, toDisplayString(statusText(row.alloc_status)), 3)
                        ]),
                        createElementVNode("div", _hoisted_22, toDisplayString(row.customer_name), 1),
                        createElementVNode("div", _hoisted_23, [
                          createElementVNode("span", null, [
                            _cache[11] || (_cache[11] = createElementVNode("em", null, "客户等级", -1)),
                            createElementVNode("b", null, toDisplayString(row.cust_level), 1)
                          ]),
                          createElementVNode("span", null, [
                            _cache[12] || (_cache[12] = createElementVNode("em", null, "额度", -1)),
                            createElementVNode("b", null, toDisplayString(money(row.credit_quota)), 1)
                          ]),
                          createElementVNode("span", null, [
                            _cache[13] || (_cache[13] = createElementVNode("em", null, "生效", -1)),
                            createElementVNode("b", null, toDisplayString(row.effect_date), 1)
                          ]),
                          createElementVNode("span", null, [
                            _cache[14] || (_cache[14] = createElementVNode("em", null, "占用", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-over': isOver(row) })
                            }, toDisplayString(pct(row.used_pct)), 3)
                          ])
                        ]),
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("span", _hoisted_25, "可售 " + toDisplayString(row.product_cnt) + " 件", 1),
                          (Number(row.level_conflict) === 1)
                            ? (openBlock(), createElementBlock("span", _hoisted_26, "等级不一致"))
                            : createCommentVNode("", true),
                          (isOver(row))
                            ? (openBlock(), createElementBlock("span", _hoisted_27, "超额"))
                            : createCommentVNode("", true)
                        ])
                      ], 42, _hoisted_19))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_28, [
          (tab.value === 'wait')
            ? (openBlock(), createBlock(_component_el_checkbox, {
                key: 0,
                "model-value": allSelected.value,
                indeterminate: someSelected.value,
                onChange: toggleAll
              }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("全选本页", -1)
                ]))]),
                _: 1
              }, 8, ["model-value", "indeterminate"]))
            : createCommentVNode("", true),
          createElementVNode("span", _hoisted_29, "每页 " + toDisplayString(perPage) + " 条 · 已选 " + toDisplayString(selectedIds.value.length), 1),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            "page-size": perPage,
            total: filtered.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_30, [
        createElementVNode("div", _hoisted_31, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "xsjl-col-title" }, "单据与客户证据", -1)),
          (current.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["xsjl-tag", 'is-' + statusKey(current.value.alloc_status)])
              }, toDisplayString(statusText(current.value.alloc_status)), 3))
            : createCommentVNode("", true),
          (current.value && String(current.value.audit_status) === AUDIT_DONE)
            ? (openBlock(), createElementBlock("span", _hoisted_32, "已审核"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_33, [
          (!current.value)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                _cache[17] || (_cache[17] = createElementVNode("p", null, "左侧没有选中分配单", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "xsjl-btn xsjl-btn--plain",
                  onClick: reload
                }, "刷新")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("span", _hoisted_37, toDisplayString(current.value.alloc_no), 1),
                    createElementVNode("span", _hoisted_38, toDisplayString(current.value.customer_code), 1)
                  ]),
                  createVNode(_component_el_descriptions, {
                    column: 2,
                    border: "",
                    size: "small",
                    class: "xsjl-desc"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "客户" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(current.value.customer_name), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "客户等级" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(current.value.cust_level), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "报价等级" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(current.value.quote_level), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "生效日期" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(current.value.effect_date), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "信用额度" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(money(current.value.credit_quota)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "订单金额" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(money(current.value.order_amt)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  (Number(current.value.level_conflict) === 1)
                    ? (openBlock(), createElementBlock("p", _hoisted_39, " 客户等级与报价等级不一致，审批已锁定：先核对报价单等级再放行。 "))
                    : createCommentVNode("", true)
                ]),
                createElementVNode("div", _hoisted_40, [
                  _cache[22] || (_cache[22] = createElementVNode("div", { class: "xsjl-block-title" }, "等级对照", -1)),
                  createElementVNode("table", _hoisted_41, [
                    _cache[21] || (_cache[21] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "口径"),
                        createElementVNode("th", null, "等级"),
                        createElementVNode("th", null, "结论")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      createElementVNode("tr", null, [
                        _cache[18] || (_cache[18] = createElementVNode("td", null, "客户主数据", -1)),
                        createElementVNode("td", null, toDisplayString(current.value.cust_level), 1),
                        _cache[19] || (_cache[19] = createElementVNode("td", null, "已登记", -1))
                      ]),
                      createElementVNode("tr", {
                        class: normalizeClass({ 'is-bad': Number(current.value.level_conflict) === 1 })
                      }, [
                        _cache[20] || (_cache[20] = createElementVNode("td", null, "客户专属报价", -1)),
                        createElementVNode("td", null, toDisplayString(current.value.quote_level), 1),
                        createElementVNode("td", null, toDisplayString(Number(current.value.level_conflict) === 1 ? '不一致' : '一致'), 1)
                      ], 2)
                    ])
                  ])
                ]),
                createElementVNode("div", _hoisted_42, [
                  createElementVNode("div", _hoisted_43, [
                    _cache[23] || (_cache[23] = createTextVNode(" 额度占用 ", -1)),
                    createElementVNode("span", _hoisted_44, toDisplayString(money(current.value.order_amt)) + " / " + toDisplayString(quotaText(current.value.credit_quota)), 1)
                  ]),
                  createVNode(_component_el_progress, {
                    percentage: barPct(current.value.used_pct),
                    "stroke-width": 12,
                    color: barColor(current.value.used_pct),
                    "show-text": false
                  }, null, 8, ["percentage", "color"]),
                  createElementVNode("div", _hoisted_45, [
                    createElementVNode("b", {
                      class: normalizeClass({ 'is-over': isOver(current.value) })
                    }, "占用率 " + toDisplayString(pct(current.value.used_pct)), 3),
                    (isOver(current.value))
                      ? (openBlock(), createElementBlock("span", _hoisted_46, "已超过信用额度，审批需先提额"))
                      : (openBlock(), createElementBlock("span", _hoisted_47, "额度内可放行"))
                  ])
                ]),
                createElementVNode("div", _hoisted_48, [
                  _cache[24] || (_cache[24] = createElementVNode("div", { class: "xsjl-block-title" }, "五档等级分布（当前分配单）", -1)),
                  createElementVNode("div", {
                    ref_key: "chartEl",
                    ref: chartEl,
                    class: "xsjl-chart"
                  }, null, 512)
                ]),
                createElementVNode("div", _hoisted_49, [
                  createElementVNode("div", _hoisted_50, [
                    _cache[25] || (_cache[25] = createTextVNode(" 可售商品 ", -1)),
                    createElementVNode("span", _hoisted_51, toDisplayString(currentProducts.value.length) + " 件", 1)
                  ]),
                  (productLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_52, [
                        createVNode(_component_el_skeleton, {
                          rows: 2,
                          animated: ""
                        })
                      ]))
                    : (productError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_53, [
                          createElementVNode("p", null, "可售商品读取异常：" + toDisplayString(productError.value), 1),
                          createElementVNode("button", {
                            type: "button",
                            class: "xsjl-btn xsjl-btn--plain",
                            onClick: _cache[4] || (_cache[4] = $event => (loadProducts()))
                          }, "重试")
                        ]))
                      : (currentProducts.value.length === 0)
                        ? (openBlock(), createElementBlock("div", _hoisted_54, [
                            _cache[26] || (_cache[26] = createElementVNode("p", null, "该分配单的可售商品未维护", -1)),
                            createElementVNode("button", {
                              type: "button",
                              class: "xsjl-btn xsjl-btn--plain",
                              onClick: openProductList
                            }, "打开商品台账")
                          ]))
                        : (openBlock(), createElementBlock("table", _hoisted_55, [
                            _cache[27] || (_cache[27] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, "商品"),
                                createElementVNode("th", null, "编码"),
                                createElementVNode("th", null, "规格"),
                                createElementVNode("th", null, "单位")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(currentProducts.value, (p) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: p.product_id
                                }, [
                                  createElementVNode("td", null, toDisplayString(p.product_name), 1),
                                  createElementVNode("td", _hoisted_56, toDisplayString(p.product_code), 1),
                                  createElementVNode("td", null, toDisplayString(p.product_spec), 1),
                                  createElementVNode("td", null, toDisplayString(p.unit_name), 1)
                                ]))
                              }), 128))
                            ])
                          ]))
                ]),
                createElementVNode("div", _hoisted_57, [
                  _cache[29] || (_cache[29] = createElementVNode("div", { class: "xsjl-block-title" }, "审批时间轴", -1)),
                  createElementVNode("ul", _hoisted_58, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.value, (n) => {
                      return (openBlock(), createElementBlock("li", {
                        key: n.key,
                        class: normalizeClass(["xsjl-node", 'is-' + n.tone])
                      }, [
                        _cache[28] || (_cache[28] = createElementVNode("span", { class: "xsjl-dot" }, null, -1)),
                        createElementVNode("div", _hoisted_59, [
                          createElementVNode("b", null, toDisplayString(n.title), 1),
                          createElementVNode("em", null, toDisplayString(n.text), 1)
                        ])
                      ], 2))
                    }), 128))
                  ])
                ])
              ], 64))
        ])
      ]),
      createElementVNode("aside", _hoisted_60, [
        createElementVNode("div", _hoisted_61, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "xsjl-col-title" }, "处置", -1)),
          createElementVNode("span", _hoisted_62, "待审 " + toDisplayString(tabCount('wait')) + " · 已生效 " + toDisplayString(tabCount('active')), 1)
        ]),
        createElementVNode("div", _hoisted_63, [
          createElementVNode("div", _hoisted_64, [
            createElementVNode("button", {
              type: "button",
              class: "xsjl-btn xsjl-btn--primary",
              disabled: !canApprove.value,
              title: approveHint.value,
              onClick: openApprove
            }, "审批生效", 8, _hoisted_65),
            createElementVNode("button", {
              type: "button",
              class: "xsjl-btn xsjl-btn--primary",
              disabled: tab.value !== 'wait' || selectedIds.value.length === 0 || submitting.value,
              onClick: openBatch
            }, "批量生效" + toDisplayString(selectedIds.value.length ? '（' + selectedIds.value.length + '）' : ''), 9, _hoisted_66),
            createElementVNode("button", {
              type: "button",
              class: "xsjl-btn xsjl-btn--danger",
              disabled: !canStop.value,
              onClick: openStop
            }, "停用", 8, _hoisted_67)
          ]),
          createElementVNode("p", _hoisted_68, toDisplayString(approveHint.value), 1),
          createElementVNode("div", _hoisted_69, [
            createElementVNode("div", _hoisted_70, [
              _cache[31] || (_cache[31] = createTextVNode("今日必办 ", -1)),
              createElementVNode("span", _hoisted_71, toDisplayString(todoRows.value.length) + " 条", 1)
            ]),
            (todoRows.value.length)
              ? (openBlock(), createElementBlock("ul", _hoisted_72, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(todoRows.value, (item) => {
                    return (openBlock(), createElementBlock("li", {
                      key: item.key
                    }, [
                      createElementVNode("button", {
                        type: "button",
                        class: "xsjl-todo-item",
                        onClick: $event => (focusRow(item.id, item.tab))
                      }, [
                        createElementVNode("span", {
                          class: normalizeClass(["xsjl-todo-tag", 'is-' + item.tone])
                        }, toDisplayString(item.tag), 3),
                        createElementVNode("span", _hoisted_74, toDisplayString(item.title), 1),
                        createElementVNode("em", _hoisted_75, toDisplayString(item.sub), 1)
                      ], 8, _hoisted_73)
                    ]))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_76, [
                  _cache[32] || (_cache[32] = createElementVNode("p", null, "没有到期或超额的分配单", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "xsjl-btn xsjl-btn--plain",
                    onClick: reload
                  }, "刷新")
                ]))
          ]),
          createElementVNode("div", { class: "xsjl-block xsjl-block--flat" }, [
            _cache[35] || (_cache[35] = createElementVNode("div", { class: "xsjl-block-title" }, "本页口径", -1)),
            createElementVNode("ul", { class: "xsjl-rules" }, [
              createElementVNode("li", null, "队列按生效日期倒序，每页 " + toDisplayString(perPage) + " 条。"),
              _cache[33] || (_cache[33] = createElementVNode("li", null, "等级不一致或额度超额的单不自动放行。", -1)),
              _cache[34] || (_cache[34] = createElementVNode("li", null, "停用只冻结可售范围，已生效记录保留。", -1))
            ])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: approveOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((approveOpen).value = $event)),
      title: "审批生效确认",
      width: "560px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--plain",
          onClick: _cache[5] || (_cache[5] = $event => (approveOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--primary",
          disabled: submitting.value,
          onClick: confirmApprove
        }, "确认生效", 8, _hoisted_79)
      ]),
      default: withCtx(() => [
        (approveRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "分配单号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(approveRow.value.alloc_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "客户" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(approveRow.value.customer_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "信用额度" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(money(approveRow.value.credit_quota)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "额度占用" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(pct(approveRow.value.used_pct)), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_77, "五档等级对照（当前客户 " + toDisplayString(approveRow.value ? approveRow.value.cust_level : '') + "）", 1),
        createVNode(_component_el_table, {
          data: levelRows.value,
          size: "small",
          border: "",
          "max-height": "220"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "level_label",
              label: "等级",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "alloc_cnt",
              label: "分配单数",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "wait_cnt",
              label: "待审",
              width: "70"
            }),
            createVNode(_component_el_table_column, {
              prop: "active_cnt",
              label: "已生效",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              label: "结论",
              width: "90"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass({ 'xsjl-bad-text': Number(scope.row.conflict_cnt) > 0 })
                }, toDisplayString(Number(scope.row.conflict_cnt) > 0 ? '有冲突' : '一致'), 3)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_78, "该单可售商品（" + toDisplayString(approveProducts.value.length) + " 件）", 1),
        createVNode(_component_el_table, {
          data: approveProducts.value,
          size: "small",
          border: "",
          "max-height": "200"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_code",
              label: "编码",
              width: "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "unit_name",
              label: "单位",
              width: "80"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: batchOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((batchOpen).value = $event)),
      title: "批量生效确认",
      width: "720px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--plain",
          onClick: _cache[7] || (_cache[7] = $event => (batchOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--primary",
          disabled: submitting.value,
          onClick: confirmBatch
        }, "确认批量生效", 8, _hoisted_82)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_80, " 已勾选 " + toDisplayString(selectedIds.value.length) + " 张，共列出 " + toDisplayString(batchRows.value.length) + " 张待审分配单；逐条写状态，单条失败保留原状态并提示单号。 ", 1),
        createVNode(_component_el_table, {
          data: batchRows.value,
          size: "small",
          border: "",
          "max-height": "320"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: "勾选",
              width: "70"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(scope.row.picked ? '已选' : '未选'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "alloc_no",
              label: "分配单号",
              width: "180"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户"
            }),
            createVNode(_component_el_table_column, {
              prop: "credit_quota",
              label: "额度",
              width: "110"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(money(scope.row.credit_quota)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "used_pct",
              label: "占用率",
              width: "90"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(pct(scope.row.used_pct)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "result",
              label: "结果",
              width: "150"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        (batchFails.value.length)
          ? (openBlock(), createElementBlock("ul", _hoisted_81, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(batchFails.value, (f, i) => {
                return (openBlock(), createElementBlock("li", {
                  key: 'f-' + i
                }, toDisplayString(f), 1))
              }), 128))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: stopOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((stopOpen).value = $event)),
      title: "停用确认",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--plain",
          onClick: _cache[9] || (_cache[9] = $event => (stopOpen.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "xsjl-btn xsjl-btn--danger",
          disabled: submitting.value,
          onClick: confirmStop
        }, "确认停用", 8, _hoisted_84)
      ]),
      default: withCtx(() => [
        (stopRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 2,
              border: "",
              size: "small"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "分配单号" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(stopRow.value.alloc_no), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "客户" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(stopRow.value.customer_name), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "额度占用" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(pct(stopRow.value.used_pct)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "生效日期" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(stopRow.value.effect_date), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        _cache[36] || (_cache[36] = createElementVNode("p", { class: "xsjl-modal-note" }, "停用后该客户的可售范围冻结、不可再下单；本页已生效记录保留并可查。", -1)),
        createElementVNode("div", _hoisted_83, "当前已生效分配单（" + toDisplayString(activeRows.value.length) + " 张）", 1),
        createVNode(_component_el_table, {
          data: activeRows.value,
          size: "small",
          border: "",
          "max-height": "260"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "alloc_no",
              label: "分配单号",
              width: "180"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户"
            }),
            createVNode(_component_el_table_column, {
              prop: "effect_date",
              label: "生效日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "used_pct",
              label: "占用率",
              width: "90"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(pct(scope.row.used_pct)), 1)
              ]),
              _: 1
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-92fb385f"]]);

export { Page, Page as default };
