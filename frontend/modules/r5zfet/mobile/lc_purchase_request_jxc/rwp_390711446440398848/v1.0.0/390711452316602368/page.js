const { ref, reactive, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, unref, Fragment, renderList, createElementVNode, normalizeStyle, createVNode, toDisplayString, createCommentVNode, normalizeClass, withDirectives, vShow, withCtx, createTextVNode, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};
import '/vant-proxy.js';

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-page lc-role-portal" };
const _hoisted_2 = {
  key: 0,
  class: "lc-grid"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "lc-grid-name" };
const _hoisted_5 = {
  key: 1,
  class: "lc-stat-row"
};
const _hoisted_6 = {
  class: "value",
  style: {"color":"#fff"}
};
const _hoisted_7 = {
  class: "label",
  style: {"color":"rgba(255,255,255,.9)"}
};
const _hoisted_8 = { class: "lc-tabbar-scroll" };
const _hoisted_9 = { class: "lc-list" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "lc-list-main" };
const _hoisted_12 = { class: "lc-list-title" };
const _hoisted_13 = { class: "lc-list-sub" };
const _hoisted_14 = { class: "lc-list-sub" };
const _hoisted_15 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_16 = { class: "lc-list" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "lc-list-main" };
const _hoisted_19 = { class: "lc-list-title" };
const _hoisted_20 = { class: "lc-list-sub" };
const _hoisted_21 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_22 = { class: "lc-tabbar-scroll" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = { class: "lc-list" };
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "lc-list-main" };
const _hoisted_27 = { class: "lc-list-title" };
const _hoisted_28 = {
  key: 0,
  class: "lc-empty"
};
const _hoisted_29 = {
  key: 0,
  class: "rp-more"
};
const _hoisted_30 = { class: "lc-title" };
const _hoisted_31 = {
  key: 0,
  class: "lc-empty"
};
const PAGE_SIZE = 6;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const echarts = window.__HC_ECHART__ || window.echarts;
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const router = useRouter();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const portalConfig = {"quickMenus":[{"id":"390530855744966656","label":"采购申请单管理","path":"/dynamic/lc_purchase_request_jxc/list","icon":"form"},{"id":"390538500000000001","label":"到货差异分派台","path":"/dynamic/lc_receipt_item_jxc/receipt-dispatch","icon":"documentation"},{"id":"2101190000000000006","label":"采购主管工作台","path":"/dynamic/lc_purchase_request_jxc/cgzg-gzt","icon":"money"},{"id":"390539668199968768","label":"采购到货比价看板","path":"/dynamic/lc_purchase_order_item_jxc/purchase-board","icon":"chart"}],"mainModels":[{"id":"390530707832836096","moduleName":"采购申请单","tableName":"lc_purchase_request_jxc","serviceCode":"api_rwp_390711446440398848_list_lc_purchase_request_jxc","listFields":[{"columnName":"request_no","columnComment":"申请单号","componentType":"input","optionType":null,"options":null},{"columnName":"apply_date","columnComment":"申请日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"apply_dept","columnComment":"申请部门","componentType":"relate-dept","optionType":null,"options":null},{"columnName":"suggest_supplier","columnComment":"建议供应商","componentType":"input-relate","optionType":null,"options":null},{"columnName":"total_qty","columnComment":"申请数量","componentType":"input-number","optionType":null,"options":null},{"columnName":"request_status","columnComment":"申请状态","componentType":"select","optionType":null,"options":null}],"formPath":"/dynamic/lc_purchase_request_jxc/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null},{"id":"390530714237538304","moduleName":"采购订单","tableName":"lc_purchase_order_jxc","serviceCode":"api_rwp_390711446440398848_list_lc_purchase_order_jxc","listFields":[{"columnName":"order_no","columnComment":"订单编号","componentType":"input","optionType":null,"options":null},{"columnName":"supplier_id","columnComment":"供应商","componentType":"input-relate","optionType":null,"options":null},{"columnName":"order_date","columnComment":"订单日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"delivery_date","columnComment":"交货日期","componentType":"date-picker","optionType":null,"options":null},{"columnName":"order_amount","columnComment":"订单金额","componentType":"input-number","optionType":null,"options":null},{"columnName":"order_status","columnComment":"订单状态","componentType":"select","optionType":null,"options":null}],"formPath":"/dynamic/lc_purchase_order_jxc/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null},{"id":"390499856994668544","moduleName":"供应商档案","tableName":"lc_supplier_jxc","serviceCode":"api_rwp_390711446440398848_list_lc_supplier_jxc","listFields":[{"columnName":"supplier_name","columnComment":"供应商名称","componentType":"input","optionType":null,"options":null},{"columnName":"supplier_code","columnComment":"供应商编码","componentType":"input","optionType":null,"options":null},{"columnName":"supplier_type","columnComment":"供应商类别","componentType":"select","optionType":null,"options":null},{"columnName":"settle_type","columnComment":"结算方式","componentType":"select","optionType":null,"options":null},{"columnName":"account_period","columnComment":"账期天数","componentType":"input-number","optionType":null,"options":null},{"columnName":"access_status","columnComment":"准入状态","componentType":"select","optionType":null,"options":null}],"formPath":"/dynamic/lc_supplier_jxc/form","listDisplayType":"table","displayImageField":null,"displayTimeField":null,"displayEndTimeField":null}],"stats":[{"id":"390711447539306496","name":"采购申请单申请状态统计","remark":"category 按request_status","modelId":"390530707832836096","modelName":"采购申请单","tableName":"lc_purchase_request_jxc","statType":"category","columnName":"request_status","orderNum":0,"indicatorCode":"api_rwp_390711446440398848_ind_0","chartCode":"api_rwp_390711446440398848_chart_0","chartType":"bar","componentType":"select","optionType":null,"options":null},{"id":"390711447539306497","name":"采购订单订单状态统计","remark":"category 按order_status","modelId":"390530714237538304","modelName":"采购订单","tableName":"lc_purchase_order_jxc","statType":"category","columnName":"order_status","orderNum":1,"indicatorCode":"api_rwp_390711446440398848_ind_1","chartCode":"api_rwp_390711446440398848_chart_1","chartType":"line","componentType":"select","optionType":null,"options":null},{"id":"390711447539306498","name":"采购申请单申请数量统计","remark":"number 按total_qty","modelId":"390530707832836096","modelName":"采购申请单","tableName":"lc_purchase_request_jxc","statType":"number","columnName":"total_qty","orderNum":2,"indicatorCode":"api_rwp_390711446440398848_ind_2","chartCode":"api_rwp_390711446440398848_chart_2","chartType":"pie","componentType":"input-number","optionType":null,"options":null},{"id":"390711447539306499","name":"采购订单订单金额统计","remark":"number 按order_amount","modelId":"390530714237538304","modelName":"采购订单","tableName":"lc_purchase_order_jxc","statType":"number","columnName":"order_amount","orderNum":3,"indicatorCode":"api_rwp_390711446440398848_ind_3","chartCode":"api_rwp_390711446440398848_chart_3","chartType":"bar","componentType":"input-number","optionType":null,"options":null}]};
const SELECT_TYPES = ["select","cascader","checkbox","radio","tree-select","transfer","checkbox-group","dept","select-multiple"];
const quickMenus = portalConfig.quickMenus || [];
const mainModels = portalConfig.mainModels || [];
const statsConfig = portalConfig.stats || [];
const QUICK_PALETTE = [{"bg":"#e0f2fe","iconBg":"#0ea5e9"},{"bg":"#dcfce7","iconBg":"#22c55e"},{"bg":"#fef3c7","iconBg":"#f59e0b"},{"bg":"#fce7f3","iconBg":"#ec4899"},{"bg":"#ede9fe","iconBg":"#8b5cf6"},{"bg":"#cffafe","iconBg":"#06b6d4"},{"bg":"#ffedd5","iconBg":"#f97316"},{"bg":"#e0e7ff","iconBg":"#6366f1"},{"bg":"#f1f5f9","iconBg":"#64748b"}];
const QUICK_ICONS = ["apps-o","todo-list-o","friends-o","records","chart-trending-o","orders-o","shopping-cart-o","gem-o","home-o"];
const STATS_GRADIENTS = ["linear-gradient(135deg, #667eea 0%, #764ba2 100%)","linear-gradient(135deg, #f093fb 0%, #f5576c 100%)","linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)","linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)"];
function quickIconBg(idx) {
  return QUICK_PALETTE[idx % QUICK_PALETTE.length].iconBg
}
function quickIcon(idx) {
  return QUICK_ICONS[idx % QUICK_ICONS.length]
}
function statGradient(idx) {
  return STATS_GRADIENTS[idx % STATS_GRADIENTS.length]
}

const leftTab = ref('message');
const rightTab = ref(mainModels.length ? ('m_' + mainModels[0].id) : 'stats');
const messageList = ref([]);
const noticeList = ref([]);
const indicatorCards = ref([]);
const moduleData = reactive({});
const moduleTotal = reactive({});
const modulePage = reactive({});
const fieldOptions = reactive({});
const chartMeta = (statsConfig || []).slice(0, 10).map((s, idx) => ({
  code: s.chartCode,
  title: s.name || ('统计' + (idx + 1)),
  type: s.chartType || (['bar', 'line', 'pie'][idx % 3]),
  statType: s.statType,
  tableName: s.tableName,
  columnName: s.columnName,
  componentType: s.componentType,
  optionType: s.optionType,
  options: s.options
}));
const chartRefs = [];
const chartInstances = [];
let statsLoaded = false;

function go(path) {
  if (!path) return
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('//')) {
    window.open(path, '_blank');
    return
  }
  let target = path;
  const aid = sessionStorage.getItem('App-Id');
  if (aid && target.startsWith('/') && !target.startsWith('/app/')) {
    target = '/app/' + aid + target;
  }
  router.push(target);
}
function switchRightTab(name) {
  rightTab.value = name;
}
function totalPages(mod) {
  return Math.max(1, Math.ceil((moduleTotal[mod.id] || 0) / PAGE_SIZE))
}
function setChartRef(el, idx) {
  if (el) chartRefs[idx] = el;
}
function isSelectField(f) {
  return SELECT_TYPES.includes(f?.componentType)
}
function optionsKey(tableName, columnName) {
  return String(tableName || '') + '.' + String(columnName || '')
}
function parseTextOptions(text) {
  if (text == null) return []
  const raw = String(text).trim();
  if (!raw || raw === '[]') return []
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null) return null
        if (typeof item !== 'object') {
          const id = String(item);
          return { id, label: id, name: id }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      }).filter(Boolean)
    }
  } catch (e) { /* ignore */ }
  return String(raw).split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}
function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}
function formatFieldValue(row, field, tableName) {
  if (!row || !field?.columnName) return '—'
  const raw = row[field.columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  const nameVal = row[field.columnName + 'Name'];
  if (nameVal !== null && nameVal !== undefined && nameVal !== '') return nameVal
  if (!isSelectField(field)) return raw
  const label = getLabel(fieldOptions[optionsKey(tableName, field.columnName)] || [], raw);
  return label === null || label === undefined || label === '' ? String(raw) : label
}
function cardBodyFields(mod) {
  const fields = mod.listFields || [];
  if (!fields.length) return []
  return fields.slice(1, 4)
}
/** 模块卡片点击：手机版整页跳转对应表单页（电脑版为弹窗内嵌） */
function openForm(mod, row) {
  if (!mod?.formPath || !row?.id) return
  router.push({ path: mod.formPath, query: { id: row.id, mode: 'view' } });
}
async function ensureFieldOptions(tableName, field) {
  if (!isSelectField(field) || !field?.columnName) return
  const key = optionsKey(tableName, field.columnName);
  if (Object.prototype.hasOwnProperty.call(fieldOptions, key)) return
  const optionType = String(field.optionType || '').trim().toLowerCase();
  if (optionType === 'text') {
    fieldOptions[key] = parseTextOptions(field.options || '');
    return
  }
  try {
    const data = await metadataStore.getCategoryTree(String(tableName || '') + '_' + field.columnName, appId.value);
    const ct = field.componentType || '';
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes(ct)) {
      const children = (data && data.length > 0) ? data[0].children : null;
      fieldOptions[key] = (Array.isArray(children) && children.length > 0) ? children : (data || []);
    } else {
      fieldOptions[key] = data || [];
    }
  } catch (e) {
    fieldOptions[key] = [];
  }
}
async function loadFieldOptions() {
  for (const mod of mainModels) {
    for (const f of (mod.listFields || [])) {
      await ensureFieldOptions(mod.tableName, f);
    }
  }
  for (const s of (statsConfig || [])) {
    if (s.statType === 'number' || !s.columnName) continue
    await ensureFieldOptions(s.tableName, {
      columnName: s.columnName,
      componentType: s.componentType || 'cascader',
      optionType: s.optionType,
      options: s.options
    });
  }
}
function resolveChartName(meta, rawName) {
  if (rawName === null || rawName === undefined || rawName === '') return ''
  if (meta.statType === 'number') return String(rawName)
  const opts = fieldOptions[optionsKey(meta.tableName, meta.columnName)] || [];
  if (!opts.length) return String(rawName)
  const label = getLabel(opts, rawName);
  if (label === null || label === undefined || label === '') return String(rawName)
  return String(label)
}
function listChartCategories(options) {
  let list = options || [];
  if (list.length === 1 && Array.isArray(list[0]?.children) && list[0].children.length > 0) {
    list = list[0].children;
  }
  return list.map(n => {
    if (!n || typeof n !== 'object') return null
    const id = n.id ?? n.value;
    if (id === undefined || id === null || id === '') return null
    return { id: String(id), label: n.name || n.label || String(id) }
  }).filter(Boolean)
}
function resolveTopCategoryId(options, valueId) {
  let list = options || [];
  if (list.length === 1 && Array.isArray(list[0]?.children) && list[0].children.length > 0) {
    list = list[0].children;
  }
  const target = String(valueId);
  for (const top of list) {
    if (!top || typeof top !== 'object') continue
    const topId = String(top.id ?? top.value ?? '');
    if (topId && topId === target) return topId
    const stack = Array.isArray(top.children) ? [...top.children] : [];
    while (stack.length) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value ?? '') === target) return topId
      if (Array.isArray(node.children) && node.children.length) stack.push(...node.children);
    }
  }
  return target
}
function buildCategoryChartSeries(meta, rows) {
  const opts = fieldOptions[optionsKey(meta.tableName, meta.columnName)] || [];
  const categories = listChartCategories(opts);
  const countMap = {};
  for (const r of (rows || [])) {
    const raw = r.name ?? r.NAME;
    if (raw === null || raw === undefined || raw === '') continue
    const key = categories.length ? resolveTopCategoryId(opts, raw) : String(raw);
    countMap[key] = (countMap[key] || 0) + Number(r.value ?? r.VALUE ?? 0);
  }
  if (categories.length) {
    return categories.map(c => ({ name: c.label, value: countMap[c.id] || 0 }))
  }
  return (rows || []).map(r => ({
    name: resolveChartName(meta, r.name ?? r.NAME ?? ''),
    value: Number(r.value ?? r.VALUE ?? 0)
  }))
}
async function ds(code, params) {
  const res = await request({ url: '/api/lc/data-service/' + code, method: 'post', data: {} });
  if (res && res.code === 200) {
    const data = res.data;
    if (Array.isArray(data)) return data
    if (data && Array.isArray(data.rows)) return data.rows
    if (Array.isArray(res.rows)) return res.rows
    return data ? [data] : []
  }
  return []
}
async function dsList(code, params) {
  const res = await request({ url: '/api/lc/data-service/' + code, method: 'post', data: params || {} });
  let rows = [], total = 0;
  if (res && res.code === 200) {
    const data = res.data;
    if (Array.isArray(data)) { rows = data; total = data.length; }
    else if (data && Array.isArray(data.rows)) { rows = data.rows; total = Number(data.total || 0); }
    else if (Array.isArray(res.rows)) { rows = res.rows; total = Number(res.total || 0); }
  }
  return { rows, total }
}
async function loadMessages() {
  try {
    const res = await request({ url: '/system/message/inbox', method: 'get', params: { pageNum: 1, pageSize: 100, readStatus: '0' } });
    const __portalRows = (res && (res.rows || (res.data && res.data.rows))) || [];
    messageList.value = __portalRows.filter((m) => !m.bizType || m.bizType === 'role_portal:caigouzg');
  } catch (e) { messageList.value = []; }
}
async function loadNotices() {
  try {
    const res = await request({ url: '/system/notice/list', method: 'get', params: { pageNum: 1, pageSize: 10 } });
    noticeList.value = (res && res.rows) || [];
  } catch (e) { noticeList.value = []; }
}
function openMessage(m) {
  if (!m || !m.id) return
  go('/flow/messageCenter?id=' + m.id);
}
function openNotice(n) {
  const id = n.noticeId || n.id;
  if (!id) return
  go('/flow/noticeList?id=' + id);
}
async function loadIndicators() {
  const cards = [];
  for (const s of (statsConfig || []).slice(0, 4)) {
    let value = 0;
    try {
      const rows = await ds(s.indicatorCode);
      if (rows && rows[0]) value = Number(rows[0].value ?? rows[0].VALUE ?? 0);
    } catch (e) { /* ignore */ }
    cards.push({ key: s.indicatorCode, name: s.name, value });
  }
  indicatorCards.value = cards;
}
async function loadModule(mod, pageNum) {
  const page = pageNum || 1;
  modulePage[mod.id] = page;
  const { rows, total } = await dsList(mod.serviceCode, { pageNum: page, pageSize: PAGE_SIZE });
  moduleData[mod.id] = rows;
  moduleTotal[mod.id] = total;
}
function onModulePage(mod, page) {
  loadModule(mod, page);
}
async function loadCharts() {
  await nextTick();
  for (let i = 0; i < chartMeta.length; i++) {
    const meta = chartMeta[i];
    const el = chartRefs[i];
    if (!el) continue
    if (meta.statType !== 'number' && meta.columnName) {
      await ensureFieldOptions(meta.tableName, {
        columnName: meta.columnName,
        componentType: meta.componentType || 'cascader',
        optionType: meta.optionType,
        options: meta.options
      });
    }
    let rows = [];
    try { rows = await ds(meta.code); } catch (e) { /* ignore */ }
    const series = meta.statType === 'number'
      ? (rows || []).map(r => ({ name: String(r.name ?? r.NAME ?? ''), value: Number(r.value ?? r.VALUE ?? 0) }))
      : buildCategoryChartSeries(meta, rows);
    const names = series.map(s => s.name);
    const values = series.map(s => s.value);
    if (chartInstances[i]) chartInstances[i].dispose();
    const chart = echarts.init(el);
    chartInstances[i] = chart;
    if (meta.type === 'pie') {
      chart.setOption({
        tooltip: { trigger: 'item' },
        series: [{ type: 'pie', radius: '60%', data: series }]
      });
    } else {
      chart.setOption({
        grid: { left: 40, right: 16, top: 24, bottom: 40 },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: names, axisLabel: { interval: 0, rotate: names.length > 4 ? 20 : 0, fontSize: 10 } },
        yAxis: { type: 'value', axisLabel: { fontSize: 10 } },
        series: [{ type: meta.type === 'line' ? 'line' : 'bar', data: values }]
      });
    }
  }
}
watch(rightTab, (v) => {
  if (v === 'stats' && !statsLoaded) { statsLoaded = true; loadCharts(); }
});
onMounted(async () => {
  await loadFieldOptions();
  await Promise.all([loadMessages(), loadNotices(), loadIndicators()]);
  for (const mod of mainModels) { await loadModule(mod, 1); }
  if (!mainModels.length && chartMeta.length) { statsLoaded = true; loadCharts(); }
});
onBeforeUnmount(() => { chartInstances.forEach(c => c && c.dispose()); });

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    (unref(quickMenus).length)
      ? (openBlock(), createElementBlock("div", _hoisted_2, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(quickMenus), (entry, idx) => {
            return (openBlock(), createElementBlock("div", {
              key: entry.id,
              class: "lc-grid-item",
              onClick: $event => (go(entry.path))
            }, [
              createElementVNode("div", {
                class: "lc-grid-icon",
                style: normalizeStyle({ background: quickIconBg(idx) })
              }, [
                createVNode(_component_van_icon, {
                  name: quickIcon(idx),
                  color: "#fff",
                  size: "18"
                }, null, 8, ["name"])
              ], 4),
              createElementVNode("div", _hoisted_4, toDisplayString(entry.label), 1)
            ], 8, _hoisted_3))
          }), 128))
        ]))
      : createCommentVNode("", true),
    (indicatorCards.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_5, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(indicatorCards.value, (card, idx) => {
            return (openBlock(), createElementBlock("div", {
              key: card.key,
              class: "lc-stat",
              style: normalizeStyle({ background: statGradient(idx) })
            }, [
              createElementVNode("div", null, [
                createElementVNode("div", _hoisted_6, toDisplayString(card.value), 1),
                createElementVNode("div", _hoisted_7, toDisplayString(card.name), 1)
              ]),
              createVNode(_component_van_icon, {
                name: "chart-trending-o",
                class: "lc-stat-icon",
                color: "#fff"
              })
            ], 4))
          }), 128))
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_8, [
      createElementVNode("div", {
        class: normalizeClass(['lc-tab', { 'is-active': leftTab.value === 'message' }]),
        onClick: _cache[0] || (_cache[0] = $event => (leftTab.value = 'message'))
      }, "消息提醒", 2),
      createElementVNode("div", {
        class: normalizeClass(['lc-tab', { 'is-active': leftTab.value === 'notice' }]),
        onClick: _cache[1] || (_cache[1] = $event => (leftTab.value = 'notice'))
      }, "通知公告", 2)
    ]),
    withDirectives(createElementVNode("div", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(messageList.value, (m) => {
        return (openBlock(), createElementBlock("div", {
          key: m.id,
          class: "lc-list-item",
          onClick: $event => (openMessage(m))
        }, [
          createElementVNode("div", _hoisted_11, [
            createElementVNode("div", _hoisted_12, toDisplayString(m.subject || m.title || ''), 1),
            createElementVNode("div", _hoisted_13, toDisplayString((m.sender_name || m.createBy || '') + '  ' + (m.create_time || m.createTime || '')), 1),
            createElementVNode("div", _hoisted_14, toDisplayString(m.summary || m.content || ''), 1)
          ]),
          createVNode(_component_van_icon, {
            name: "arrow",
            class: "lc-list-arrow"
          })
        ], 8, _hoisted_10))
      }), 128)),
      (!messageList.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_15, "暂无消息"))
        : createCommentVNode("", true)
    ], 512), [
      [vShow, leftTab.value === 'message']
    ]),
    withDirectives(createElementVNode("div", _hoisted_16, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(noticeList.value, (n) => {
        return (openBlock(), createElementBlock("div", {
          key: n.noticeId || n.id,
          class: "lc-list-item",
          onClick: $event => (openNotice(n))
        }, [
          createElementVNode("div", _hoisted_18, [
            createElementVNode("div", _hoisted_19, toDisplayString(n.noticeTitle || n.title || ''), 1),
            createElementVNode("div", _hoisted_20, toDisplayString((n.createBy || '') + '  ' + (n.createTime || '')), 1)
          ]),
          createVNode(_component_van_icon, {
            name: "arrow",
            class: "lc-list-arrow"
          })
        ], 8, _hoisted_17))
      }), 128)),
      (!noticeList.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_21, "暂无公告"))
        : createCommentVNode("", true)
    ], 512), [
      [vShow, leftTab.value === 'notice']
    ]),
    createElementVNode("div", _hoisted_22, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mainModels), (mod) => {
        return (openBlock(), createElementBlock("div", {
          key: mod.id,
          class: normalizeClass(['lc-tab', { 'is-active': rightTab.value === 'm_' + mod.id }]),
          onClick: $event => (switchRightTab('m_' + mod.id))
        }, toDisplayString(mod.moduleName), 11, _hoisted_23))
      }), 128)),
      (unref(chartMeta).length)
        ? (openBlock(), createElementBlock("div", {
            key: 0,
            class: normalizeClass(['lc-tab', { 'is-active': rightTab.value === 'stats' }]),
            onClick: _cache[2] || (_cache[2] = $event => (switchRightTab('stats')))
          }, "统计分析", 2))
        : createCommentVNode("", true)
    ]),
    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(mainModels), (mod) => {
      return withDirectives((openBlock(), createElementBlock("div", {
        key: 'mod-' + mod.id
      }, [
        createElementVNode("div", _hoisted_24, [
          (openBlock(true), createElementBlock(Fragment, null, renderList((moduleData[mod.id] || []), (row) => {
            return (openBlock(), createElementBlock("div", {
              key: row.id,
              class: "lc-list-item",
              onClick: $event => (openForm(mod, row))
            }, [
              createElementVNode("div", _hoisted_26, [
                createElementVNode("div", _hoisted_27, toDisplayString(formatFieldValue(row, (mod.listFields || [])[0], mod.tableName)), 1),
                (openBlock(true), createElementBlock(Fragment, null, renderList(cardBodyFields(mod), (f) => {
                  return (openBlock(), createElementBlock("div", {
                    key: f.columnName,
                    class: "lc-list-sub"
                  }, toDisplayString(f.columnComment) + "：" + toDisplayString(formatFieldValue(row, f, mod.tableName)), 1))
                }), 128))
              ]),
              createVNode(_component_van_icon, {
                name: "arrow",
                class: "lc-list-arrow"
              })
            ], 8, _hoisted_25))
          }), 128)),
          (!(moduleData[mod.id] || []).length)
            ? (openBlock(), createElementBlock("div", _hoisted_28, "暂无数据"))
            : createCommentVNode("", true)
        ]),
        ((moduleTotal[mod.id] || 0) > 6)
          ? (openBlock(), createElementBlock("div", _hoisted_29, [
              createVNode(_component_van_button, {
                size: "small",
                plain: "",
                type: "primary",
                disabled: (modulePage[mod.id] || 1) >= totalPages(mod),
                onClick: $event => (onModulePage(mod, (modulePage[mod.id] || 1) + 1))
              }, {
                default: withCtx(() => [
                  createTextVNode("加载更多（" + toDisplayString(modulePage[mod.id] || 1) + "/" + toDisplayString(totalPages(mod)) + "）", 1)
                ]),
                _: 2
              }, 1032, ["disabled", "onClick"])
            ]))
          : createCommentVNode("", true)
      ], 512)), [
        [vShow, rightTab.value === 'm_' + mod.id]
      ])
    }), 128)),
    withDirectives(createElementVNode("div", null, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(chartMeta), (c, idx) => {
        return (openBlock(), createElementBlock("div", {
          key: c.code,
          class: "lc-card"
        }, [
          createElementVNode("div", _hoisted_30, [
            createVNode(_component_van_icon, {
              name: "bar-chart-o",
              color: "#3b82f6"
            }),
            createElementVNode("span", null, toDisplayString(c.title), 1)
          ]),
          createElementVNode("div", {
            ref_for: true,
            ref: (el) => setChartRef(el, idx),
            class: "lc-chart"
          }, null, 512)
        ]))
      }), 128)),
      (!unref(chartMeta).length)
        ? (openBlock(), createElementBlock("div", _hoisted_31, "暂无统计配置"))
        : createCommentVNode("", true)
    ], 512), [
      [vShow, rightTab.value === 'stats']
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-69972915"]]);

export { Page, Page as default };
