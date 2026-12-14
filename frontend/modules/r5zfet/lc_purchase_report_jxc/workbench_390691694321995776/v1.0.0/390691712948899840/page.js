const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createBlock, Fragment, createVNode, withKeys, withCtx, createTextVNode, unref  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  key: 0,
  class: "wb-header"
};
const _hoisted_2 = { class: "wb-header-bar" };
const _hoisted_3 = { class: "wb-header-title-text" };
const _hoisted_4 = { class: "wb-header-fields" };
const _hoisted_5 = { class: "wb-info-item" };
const _hoisted_6 = { class: "wb-info-value" };
const _hoisted_7 = { class: "wb-info-item" };
const _hoisted_8 = { class: "wb-info-value" };
const _hoisted_9 = { class: "wb-info-item" };
const _hoisted_10 = { class: "wb-info-value" };
const _hoisted_11 = { class: "wb-body" };
const _hoisted_12 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_13 = { class: "wb-nav-group" };
const _hoisted_14 = { class: "wb-nav-caret" };
const _hoisted_15 = { class: "wb-nav-group-body" };
const _hoisted_16 = { class: "wb-nav-group" };
const _hoisted_17 = { class: "wb-nav-caret" };
const _hoisted_18 = { class: "wb-nav-group-body" };
const _hoisted_19 = { class: "wb-content" };
const _hoisted_20 = { class: "wb-tab-content" };
const _hoisted_21 = { class: "wb-list-toolbar" };
const _hoisted_22 = { class: "wb-query-row" };
const _hoisted_23 = { class: "wb-query-item" };
const _hoisted_24 = { class: "wb-query-item" };
const _hoisted_25 = { class: "wb-btn-row" };
const _hoisted_26 = { key: 1 };
const _hoisted_27 = { class: "wb-tab-content" };
const _hoisted_28 = { class: "wb-list-toolbar" };
const _hoisted_29 = { class: "wb-query-row" };
const _hoisted_30 = { class: "wb-query-item" };
const _hoisted_31 = { class: "wb-query-item" };
const _hoisted_32 = { class: "wb-btn-row" };
const _hoisted_33 = { key: 1 };
const _hoisted_34 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_35 = { class: "wb-advanced-item" };
const _hoisted_36 = { class: "wb-advanced-item" };
const _hoisted_37 = { class: "wb-advanced-actions" };
const _hoisted_38 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_39 = { class: "wb-advanced-item" };
const _hoisted_40 = { class: "wb-advanced-item" };
const _hoisted_41 = { class: "wb-advanced-actions" };
const workbenchName = '经营分析工作台-试验';
const mainTableName = 'lc_purchase_report_jxc';
const mainModelId = '390689582347325440';
const leftTableName = "";
const rightTableName = "";

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
useMetadataStore();
ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref("lc_purchase_report_jxc");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
const subState = reactive({});
const subSelection = reactive({});
ref([]);
ref(false);
ref(0);
ref(1);
const rightRows = ref([]);
ref(false);
const rightTotal = ref(0);
ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

const headerTitle = computed(() => {
  const v = cellText("lc_purchase_report_jxc", "report_no", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_purchase_report_jxc" || k === "采购分析报表" || k === "390689582347325440") return { tableName: "lc_purchase_report_jxc", moduleName: "采购分析报表", id: "390689582347325440", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_finance_report_jxc" || k === "财务分析报表" || k === "390689595643269120") return { tableName: "lc_finance_report_jxc", moduleName: "财务分析报表", id: "390689595643269120", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_purchase_report_jxc") return "cat_390691694326190080"
  if (k === "lc_purchase_report_jxc") return "cat_390691694326190080"
  if (k === "采购分析报表") return "cat_390691694326190080"
  if (k === "采购分析报表") return "cat_390691694326190080"
  if (k === "lc_finance_report_jxc") return "cat_390691694326190081"
  if (k === "lc_finance_report_jxc") return "cat_390691694326190081"
  if (k === "财务分析报表") return "cat_390691694326190081"
  if (k === "财务分析报表") return "cat_390691694326190081"
  return ''
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("390689582347325440", "lc_purchase_report_jxc"),
    loadPermForModel("390689595643269120", "lc_finance_report_jxc")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  fieldOptions["lc_finance_report_jxc.age_bucket"] = parseTextOptions("30天以内:30天以内,31-60天:31-60天,61-90天:61-90天,90天以上:90天以上");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  // no pc-form select fields
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
  // no switch/upload fields
  return form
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

subState["lc_purchase_report_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_purchase_report_jxc"] = [];
subState["lc_finance_report_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_finance_report_jxc"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  const gk = groupKeyOf(next);
  if (gk) expandedGroups[gk] = true;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_purchase_report_jxc"
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function toggleGroup(key) {
  expandedGroups[key] = expandedGroups[key] === false;
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  return
}

async function loadRightList() {
  {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
}

async function loadLeftDetail() {
  if (!selectedLeftId.value || !leftTableName) {
    leftDetailForm.value = {};
    return
  }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + ('');
    if (!row && selectedLeftId.value) ;
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadLeftDetail();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  expandedGroups["cat_390691694326190080"] = true;
  expandedGroups["cat_390691694326190081"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    (!soloMode.value)
      ? (openBlock(), createElementBlock("div", _hoisted_1, [
          createElementVNode("div", _hoisted_2, [
            createElementVNode("div", _hoisted_3, toDisplayString(headerTitle.value), 1),
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                _cache[46] || (_cache[46] = createElementVNode("span", { class: "wb-info-label" }, "统计期间：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_purchase_report_jxc", "period_name", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[47] || (_cache[47] = createElementVNode("span", { class: "wb-info-label" }, "采购金额：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_purchase_report_jxc", "purchase_amount", "input-number", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[48] || (_cache[48] = createElementVNode("span", { class: "wb-info-label" }, "生成时间：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_purchase_report_jxc", "gen_time", "datetime-picker", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_11, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_12, [
            createElementVNode("div", _hoisted_13, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_390691694326190080'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_390691694326190080')))
              }, [
                _cache[49] || (_cache[49] = createElementVNode("span", null, "采购分析", -1)),
                createElementVNode("span", _hoisted_14, toDisplayString(expandedGroups['cat_390691694326190080'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_15, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_purchase_report_jxc' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_purchase_report_jxc')))
                }, [...(_cache[50] || (_cache[50] = [
                  createElementVNode("span", null, "采购分析报表", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_390691694326190080'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_16, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_390691694326190081'] !== false }]),
                onClick: _cache[2] || (_cache[2] = $event => (toggleGroup('cat_390691694326190081')))
              }, [
                _cache[51] || (_cache[51] = createElementVNode("span", null, "财务分析", -1)),
                createElementVNode("span", _hoisted_17, toDisplayString(expandedGroups['cat_390691694326190081'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_18, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_finance_report_jxc' }]),
                  onClick: _cache[3] || (_cache[3] = $event => (selectNavNode('lc_finance_report_jxc')))
                }, [...(_cache[52] || (_cache[52] = [
                  createElementVNode("span", null, "财务分析报表", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_390691694326190081'] !== false]
              ])
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_19, [
        withDirectives(createElementVNode("div", _hoisted_20, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_21, [
                  createElementVNode("div", _hoisted_22, [
                    createElementVNode("div", _hoisted_23, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_report_jxc'].query['report_no'],
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((subState['lc_purchase_report_jxc'].query['report_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入报表编号",
                        onKeyup: _cache[5] || (_cache[5] = withKeys($event => (runSubQuery('lc_purchase_report_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_24, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_purchase_report_jxc'].query['period_name'],
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((subState['lc_purchase_report_jxc'].query['period_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入统计期间",
                        onKeyup: _cache[7] || (_cache[7] = withKeys($event => (runSubQuery('lc_purchase_report_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_25, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[8] || (_cache[8] = $event => (runSubQuery('lc_purchase_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[9] || (_cache[9] = $event => (resetSubQuery('lc_purchase_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[10] || (_cache[10] = $event => (openAdvancedQuery('lc_purchase_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_purchase_report_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[11] || (_cache[11] = $event => (openEditor('sub', null, 'lc_purchase_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_report_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_purchase_report_jxc'),
                          onClick: _cache[12] || (_cache[12] = $event => (editSelected('lc_purchase_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_report_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_purchase_report_jxc'),
                          onClick: _cache[13] || (_cache[13] = $event => (removeSelected('lc_purchase_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_report_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_purchase_report_jxc'),
                          onClick: _cache[14] || (_cache[14] = $event => (viewSelected('lc_purchase_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_report_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[15] || (_cache[15] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_purchase_report_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[16] || (_cache[16] = $event => (exportSubList('lc_purchase_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_purchase_report_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[17] || (_cache[17] = rows => onSubSelectionChange('lc_purchase_report_jxc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "报表编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_purchase_report_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_purchase_report_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_purchase_report_jxc", "report_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(cellText("lc_purchase_report_jxc", "report_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计期间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_report_jxc", "period_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "采购金额",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_report_jxc", "purchase_amount", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生成时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_purchase_report_jxc", "gen_time", "datetime-picker", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_purchase_report_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_report_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_report_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_purchase_report_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_purchase_report_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_purchase_report_jxc', row.id, () => loadSubList('lc_purchase_report_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_purchase_report_jxc']?.loading]
                ]),
                ((subState['lc_purchase_report_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_purchase_report_jxc'].total,
                      "current-page": subState['lc_purchase_report_jxc'].page,
                      "onUpdate:currentPage": _cache[18] || (_cache[18] = $event => ((subState['lc_purchase_report_jxc'].page) = $event)),
                      "page-size": subState['lc_purchase_report_jxc'].pageSize,
                      onCurrentChange: _cache[19] || (_cache[19] = () => loadSubList('lc_purchase_report_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_purchase_report_jxc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_27, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_28, [
                  createElementVNode("div", _hoisted_29, [
                    createElementVNode("div", _hoisted_30, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_finance_report_jxc'].query['report_no'],
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_finance_report_jxc'].query['report_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入报表编号",
                        onKeyup: _cache[21] || (_cache[21] = withKeys($event => (runSubQuery('lc_finance_report_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_finance_report_jxc'].query['period_name'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_finance_report_jxc'].query['period_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入统计期间",
                        onKeyup: _cache[23] || (_cache[23] = withKeys($event => (runSubQuery('lc_finance_report_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_32, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[24] || (_cache[24] = $event => (runSubQuery('lc_finance_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[25] || (_cache[25] = $event => (resetSubQuery('lc_finance_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[26] || (_cache[26] = $event => (openAdvancedQuery('lc_finance_report_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_finance_report_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[27] || (_cache[27] = $event => (openEditor('sub', null, 'lc_finance_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_finance_report_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_finance_report_jxc'),
                          onClick: _cache[28] || (_cache[28] = $event => (editSelected('lc_finance_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_finance_report_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_finance_report_jxc'),
                          onClick: _cache[29] || (_cache[29] = $event => (removeSelected('lc_finance_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_finance_report_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_finance_report_jxc'),
                          onClick: _cache[30] || (_cache[30] = $event => (viewSelected('lc_finance_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_finance_report_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[31] || (_cache[31] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_finance_report_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[32] || (_cache[32] = $event => (exportSubList('lc_finance_report_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_finance_report_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[33] || (_cache[33] = rows => onSubSelectionChange('lc_finance_report_jxc', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "报表编号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_finance_report_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_finance_report_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_finance_report_jxc", "report_no", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(cellText("lc_finance_report_jxc", "report_no", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "统计期间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_finance_report_jxc", "period_name", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "应收账龄",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_finance_report_jxc", "age_bucket", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "对账差异率",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_finance_report_jxc", "diff_rate", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生成时间",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_finance_report_jxc", "gen_time", "datetime-picker", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_finance_report_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_finance_report_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_finance_report_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_finance_report_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[75] || (_cache[75] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_finance_report_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_finance_report_jxc', row.id, () => loadSubList('lc_finance_report_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_finance_report_jxc']?.loading]
                ]),
                ((subState['lc_finance_report_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_finance_report_jxc'].total,
                      "current-page": subState['lc_finance_report_jxc'].page,
                      "onUpdate:currentPage": _cache[34] || (_cache[34] = $event => ((subState['lc_finance_report_jxc'].page) = $event)),
                      "page-size": subState['lc_finance_report_jxc'].pageSize,
                      onCurrentChange: _cache[35] || (_cache[35] = () => loadSubList('lc_finance_report_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_finance_report_jxc']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[44] || (_cache[44] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_purchase_report_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_34, [
              createElementVNode("div", _hoisted_35, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_report_jxc'].query['report_no'],
                  "onUpdate:modelValue": _cache[36] || (_cache[36] = $event => ((subState['lc_purchase_report_jxc'].query['report_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入报表编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_36, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_purchase_report_jxc'].query['period_name'],
                  "onUpdate:modelValue": _cache[37] || (_cache[37] = $event => ((subState['lc_purchase_report_jxc'].query['period_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入统计期间"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_37, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[38] || (_cache[38] = $event => {runSubQuery('lc_purchase_report_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[39] || (_cache[39] = $event => (resetSubQuery('lc_purchase_report_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_finance_report_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              createElementVNode("div", _hoisted_39, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_finance_report_jxc'].query['report_no'],
                  "onUpdate:modelValue": _cache[40] || (_cache[40] = $event => ((subState['lc_finance_report_jxc'].query['report_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入报表编号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_40, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_finance_report_jxc'].query['period_name'],
                  "onUpdate:modelValue": _cache[41] || (_cache[41] = $event => ((subState['lc_finance_report_jxc'].query['period_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入统计期间"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_41, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[42] || (_cache[42] = $event => {runSubQuery('lc_finance_report_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[43] || (_cache[43] = $event => (resetSubQuery('lc_finance_report_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[80] || (_cache[80] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-981d59cc"]]);

export { Page, Page as default };
