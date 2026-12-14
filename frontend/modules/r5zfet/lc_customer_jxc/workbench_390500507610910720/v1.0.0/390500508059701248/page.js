const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createCommentVNode, withDirectives, vShow, createVNode, withCtx, unref, createBlock, createTextVNode, Fragment, renderList, withModifiers, withKeys  } = window.__HC_VUE__ || {};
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
const _hoisted_11 = { class: "wb-info-item" };
const _hoisted_12 = { class: "wb-info-value" };
const _hoisted_13 = { class: "wb-body" };
const _hoisted_14 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_15 = { class: "wb-nav-group" };
const _hoisted_16 = { class: "wb-nav-caret" };
const _hoisted_17 = { class: "wb-nav-group-body" };
const _hoisted_18 = { class: "wb-nav-group" };
const _hoisted_19 = { class: "wb-nav-caret" };
const _hoisted_20 = { class: "wb-nav-group-body" };
const _hoisted_21 = { class: "wb-nav-group" };
const _hoisted_22 = { class: "wb-nav-caret" };
const _hoisted_23 = { class: "wb-nav-group-body" };
const _hoisted_24 = { class: "wb-left-list-panel" };
const _hoisted_25 = { class: "wb-left-list-head" };
const _hoisted_26 = { class: "wb-left-list-title" };
const _hoisted_27 = { class: "wb-left-cards" };
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "wb-left-card-top" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "wb-left-card-mid" };
const _hoisted_32 = { class: "wb-left-card-progress" };
const _hoisted_33 = { class: "wb-left-card-meta" };
const _hoisted_34 = { class: "wb-left-card-meta" };
const _hoisted_35 = { class: "wb-left-card-meta" };
const _hoisted_36 = { class: "wb-content" };
const _hoisted_37 = { class: "wb-tab-content" };
const _hoisted_38 = { class: "wb-list-toolbar" };
const _hoisted_39 = { class: "wb-query-row" };
const _hoisted_40 = { class: "wb-query-item" };
const _hoisted_41 = { class: "wb-query-item" };
const _hoisted_42 = { class: "wb-query-item" };
const _hoisted_43 = { class: "wb-btn-row" };
const _hoisted_44 = { key: 1 };
const _hoisted_45 = { class: "wb-tab-content" };
const _hoisted_46 = { class: "wb-list-toolbar" };
const _hoisted_47 = { class: "wb-query-row" };
const _hoisted_48 = { class: "wb-query-item" };
const _hoisted_49 = { class: "wb-query-item" };
const _hoisted_50 = { class: "wb-query-item" };
const _hoisted_51 = { class: "wb-btn-row" };
const _hoisted_52 = { key: 1 };
const _hoisted_53 = { class: "wb-tab-content" };
const _hoisted_54 = { class: "wb-list-toolbar" };
const _hoisted_55 = { class: "wb-query-row" };
const _hoisted_56 = { class: "wb-query-item" };
const _hoisted_57 = { class: "wb-query-item" };
const _hoisted_58 = { class: "wb-query-item" };
const _hoisted_59 = { class: "wb-btn-row" };
const _hoisted_60 = { key: 1 };
const _hoisted_61 = { class: "wb-tab-content" };
const _hoisted_62 = { class: "wb-list-toolbar" };
const _hoisted_63 = { class: "wb-query-row" };
const _hoisted_64 = { class: "wb-query-item" };
const _hoisted_65 = { class: "wb-query-item" };
const _hoisted_66 = { class: "wb-btn-row" };
const _hoisted_67 = { key: 1 };
const _hoisted_68 = { class: "wb-tab-content" };
const _hoisted_69 = { class: "wb-list-toolbar" };
const _hoisted_70 = { class: "wb-query-row" };
const _hoisted_71 = { class: "wb-query-item" };
const _hoisted_72 = { class: "wb-query-item" };
const _hoisted_73 = { class: "wb-query-item" };
const _hoisted_74 = { class: "wb-btn-row" };
const _hoisted_75 = { key: 1 };
const _hoisted_76 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_77 = { class: "wb-lr-right-head" };
const _hoisted_78 = { key: 1 };
const _hoisted_79 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_80 = { class: "wb-advanced-item" };
const _hoisted_81 = { class: "wb-advanced-item" };
const _hoisted_82 = { class: "wb-advanced-item" };
const _hoisted_83 = { class: "wb-advanced-actions" };
const _hoisted_84 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_85 = { class: "wb-advanced-item" };
const _hoisted_86 = { class: "wb-advanced-item" };
const _hoisted_87 = { class: "wb-advanced-item" };
const _hoisted_88 = { class: "wb-advanced-actions" };
const _hoisted_89 = {
  key: 2,
  class: "wb-advanced-body"
};
const _hoisted_90 = { class: "wb-advanced-item" };
const _hoisted_91 = { class: "wb-advanced-item" };
const _hoisted_92 = { class: "wb-advanced-item" };
const _hoisted_93 = { class: "wb-advanced-actions" };
const _hoisted_94 = {
  key: 3,
  class: "wb-advanced-body"
};
const _hoisted_95 = { class: "wb-advanced-item" };
const _hoisted_96 = { class: "wb-advanced-item" };
const _hoisted_97 = { class: "wb-advanced-actions" };
const _hoisted_98 = {
  key: 4,
  class: "wb-advanced-body"
};
const _hoisted_99 = { class: "wb-advanced-item" };
const _hoisted_100 = { class: "wb-advanced-item" };
const _hoisted_101 = { class: "wb-advanced-item" };
const _hoisted_102 = { class: "wb-advanced-actions" };
const workbenchName = '基础数据工作台';
const mainTableName = 'lc_customer_jxc';
const mainModelId = '390499843975548928';
const leftTableName = "lc_supplier_jxc";
const leftModuleName = "供应商档案";
const leftListServiceCode = "";
const rightTableName = "lc_product_jxc";
const rightModuleName = "商品档案";
const rightListServiceCode = "";
const leftPageSize = 8;
const rightPageSize = 10;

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
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_supplier_jxc_supplier_typeOptions = ref([]);
const lc_supplier_jxc_settle_typeOptions = ref([]);
const lc_supplier_jxc_access_statusOptions = ref([]);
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
const activeNode = ref("lc_customer_jxc");

const mainRecord = ref({});
const mainForm = ref({});
ref(false);
const selectedLeftId = ref(null);
const expandedGroups = reactive({});
const subState = reactive({});
const subSelection = reactive({});
const leftRows = ref([]);
const leftLoading = ref(false);
const leftTotal = ref(0);
const leftPage = ref(1);
const rightRows = ref([]);
const rightLoading = ref(false);
const rightTotal = ref(0);
const rightPage = ref(1);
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
  const v = cellText("lc_customer_jxc", "customer_name", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_customer_jxc" || k === "客户档案" || k === "390499843975548928") return { tableName: "lc_customer_jxc", moduleName: "客户档案", id: "390499843975548928", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_customer_address_jxc" || k === "客户收货地址" || k === "390499850195701760") return { tableName: "lc_customer_address_jxc", moduleName: "客户收货地址", id: "390499850195701760", oneToOne: false, listServiceCode: "api_wb_390500507610910720_list_lc_customer_address_jxc", linkMode: "relation", relateFieldName: "addr_list", fkColumnName: "" }
  if (k === "lc_product_jxc" || k === "商品档案" || k === "390499864380837888") return { tableName: "lc_product_jxc", moduleName: "商品档案", id: "390499864380837888", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  if (k === "lc_price_rule_jxc" || k === "商品价格规则" || k === "390499870345138176") return { tableName: "lc_price_rule_jxc", moduleName: "商品价格规则", id: "390499870345138176", oneToOne: false, listServiceCode: "api_wb_390500507610910720_list_lc_price_rule_jxc", linkMode: "reverse", relateFieldName: "customer_id", fkColumnName: "" }
  if (k === "lc_warehouse_jxc" || k === "仓库库位" || k === "390499878230429696") return { tableName: "lc_warehouse_jxc", moduleName: "仓库库位", id: "390499878230429696", oneToOne: false, listServiceCode: "", linkMode: "none", relateFieldName: "", fkColumnName: "" }
  return null
}
function groupKeyOf(node) {
  const k = String(node || '');
  if (k === "lc_customer_jxc") return "cat_390500507610910721"
  if (k === "lc_customer_jxc") return "cat_390500507610910721"
  if (k === "客户档案") return "cat_390500507610910721"
  if (k === "客户档案") return "cat_390500507610910721"
  if (k === "lc_customer_address_jxc") return "cat_390500507610910721"
  if (k === "lc_customer_address_jxc") return "cat_390500507610910721"
  if (k === "客户收货地址") return "cat_390500507610910721"
  if (k === "客户收货地址") return "cat_390500507610910721"
  if (k === "lc_product_jxc") return "cat_390500507623493632"
  if (k === "lc_product_jxc") return "cat_390500507623493632"
  if (k === "商品档案") return "cat_390500507623493632"
  if (k === "商品档案") return "cat_390500507623493632"
  if (k === "lc_price_rule_jxc") return "cat_390500507623493632"
  if (k === "lc_price_rule_jxc") return "cat_390500507623493632"
  if (k === "商品价格规则") return "cat_390500507623493632"
  if (k === "商品价格规则") return "cat_390500507623493632"
  if (k === "lc_warehouse_jxc") return "cat_390500507623493633"
  if (k === "lc_warehouse_jxc") return "cat_390500507623493633"
  if (k === "仓库库位") return "cat_390500507623493633"
  if (k === "仓库库位") return "cat_390500507623493633"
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
    loadPermForModel("390499843975548928", "lc_customer_jxc"),
    loadPermForModel("390499850195701760", "lc_customer_address_jxc"),
    loadPermForModel("390499864380837888", "lc_product_jxc"),
    loadPermForModel("390499870345138176", "lc_price_rule_jxc"),
    loadPermForModel("390499878230429696", "lc_warehouse_jxc"),
    loadPermForModel("390499856994668544", "lc_supplier_jxc"),
    loadPermForModel("390499864380837888", "lc_product_jxc")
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
  try {
    const data = await metadataStore.getCategoryTree("lc_customer_jxc_customer_type", appId.value);
    fieldOptions["lc_customer_jxc.customer_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_customer_jxc.customer_type"] = [];
  }
  fieldOptions["lc_customer_jxc.price_level"] = parseTextOptions("一级价:一级价,二级价:二级价,三级价:三级价,四级价:四级价,五级价:五级价");
  try {
    const data = await metadataStore.getCategoryTree("lc_customer_jxc_settle_type", appId.value);
    fieldOptions["lc_customer_jxc.settle_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_customer_jxc.settle_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_customer_jxc_customer_status", appId.value);
    fieldOptions["lc_customer_jxc.customer_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_customer_jxc.customer_status"] = [];
  }
  fieldOptions["lc_customer_address_jxc.address_status"] = parseTextOptions("启用:启用,停用:停用");
  try {
    const data = await metadataStore.getCategoryTree("lc_product_jxc_product_category", appId.value);
    fieldOptions["lc_product_jxc.product_category"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_product_jxc.product_category"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_product_jxc_product_status", appId.value);
    fieldOptions["lc_product_jxc.product_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_product_jxc.product_status"] = [];
  }
  fieldOptions["lc_price_rule_jxc.price_type"] = parseTextOptions("等级价:等级价,专属价:专属价,下限价:下限价");
  fieldOptions["lc_price_rule_jxc.price_level"] = parseTextOptions("一级价:一级价,二级价:二级价,三级价:三级价,四级价:四级价,五级价:五级价");
  fieldOptions["lc_price_rule_jxc.rule_status"] = parseTextOptions("生效:生效,失效:失效");
  fieldOptions["lc_warehouse_jxc.location_status"] = parseTextOptions("启用:启用,封存:封存");
  try {
    const data = await metadataStore.getCategoryTree("lc_supplier_jxc_supplier_type", appId.value);
    fieldOptions["lc_supplier_jxc.supplier_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supplier_jxc.supplier_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_supplier_jxc_settle_type", appId.value);
    fieldOptions["lc_supplier_jxc.settle_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supplier_jxc.settle_type"] = [];
  }
  try {
    const data = await metadataStore.getCategoryTree("lc_supplier_jxc_access_status", appId.value);
    fieldOptions["lc_supplier_jxc.access_status"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_supplier_jxc.access_status"] = [];
  }
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  metadataStore.getCategoryTree('lc_supplier_jxc_supplier_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_supplier_jxc_supplier_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_supplier_jxc_supplier_typeOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_supplier_jxc_settle_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_supplier_jxc_settle_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_supplier_jxc_settle_typeOptions.value = data || [];
    }
  });
  metadataStore.getCategoryTree('lc_supplier_jxc_access_status', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_supplier_jxc_access_statusOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_supplier_jxc_access_statusOptions.value = data || [];
    }
  });
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_customer_address_jxc") {
    {
      const v = form["is_default"];
      form["is_default"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  } else   if (tableName === "lc_product_jxc") {
    {
      const v = form["is_batch"];
      form["is_batch"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }
    {
      const v = form["product_image"];
      if (typeof v === 'string' && v) {
        try { form["product_image"] = JSON.parse(v); } catch (e) { form["product_image"] = []; }
      } else if (!v) {
        form["product_image"] = [];
      }
    }
  }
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

subState["lc_customer_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_customer_jxc"] = [];
subState["lc_customer_address_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_customer_address_jxc"] = [];
subState["lc_product_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_product_jxc"] = [];
subState["lc_price_rule_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_price_rule_jxc"] = [];
subState["lc_warehouse_jxc"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_warehouse_jxc"] = [];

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
  if ((key === leftTableName || key === leftModuleName || key === 'lr_panel')) return 'lr_panel'
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return "lc_customer_jxc"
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
  const serviceCode = leftListServiceCode ;
  if (!currentId.value) {
    leftRows.value = [];
    leftTotal.value = 0;
    return
  }
  leftLoading.value = true;
  try {
    const data = await fetchListByService(serviceCode, buildListServiceParams(currentId.value, {}), leftPage.value, leftPageSize);
    leftRows.value = data.rows;
    leftTotal.value = data.total;
    // 当前就在左右列表/单子模块面板时，才自动选中第一条；否则保持分类节点选中
    const leftPanelActive = activeNode.value === 'lr_panel' || activeNode.value === 'single_sub';
    if (!selectedLeftId.value && data.rows.length && leftPanelActive) {
      onLeftRowClick(data.rows[0]);
    }
  } catch (e) {
    console.error(e);
    leftRows.value = [];
    leftTotal.value = 0;
  } finally { leftLoading.value = false; }
}

async function loadRightList() {
  if (!selectedLeftId.value) {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
  rightLoading.value = true;
  try {
    const data = await fetchListByService(
      rightListServiceCode,
      buildListServiceParams(selectedLeftId.value, {}),
      rightPage.value,
      rightPageSize
    );
    rightRows.value = data.rows;
    rightTotal.value = data.total;
  } catch (e) {
    console.error(e);
    rightRows.value = [];
    rightTotal.value = 0;
  } finally { rightLoading.value = false; }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function onLeftRowClick(row) {
  selectedLeftId.value = row?.id;
  formModes[leftTableName] = 'view';
  {
    selectNavNode('lr_panel');
    rightPage.value = 1;
    loadRightList();
  }
}

function leftCardTagClass(v) {
  const s = v == null ? '' : String(v);
  if (/高|urgent|high/i.test(s)) return 'tag-high'
  if (/中|important|medium/i.test(s)) return 'tag-mid'
  if (/低|normal|low/i.test(s)) return 'tag-low'
  return 'tag-default'
}

function leftCardProgress(v) {
  const s = v == null ? '' : String(v);
  if (!s) return ''
  if (/%$/.test(s)) return s
  if (/^\d+(\.\d+)?$/.test(s)) return s + '%'
  return s
}

async function removeLeftRow(row) {
  const id = row?.id;
  if (!id) return
  const tableName = leftTableName ;
  await removeRow(tableName, id, async () => {
    if (String(selectedLeftId.value) === String(id)) {
      selectedLeftId.value = null;
      rightRows.value = [];
      leftDetailForm.value = {};
      singleDetailForm.value = {};
    }
    await loadLeftList();
  });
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
    title = (row ? '修改' : '新增') + (leftModuleName);
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + (rightModuleName);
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
      loadRightList();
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
  await loadLeftList();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  expandedGroups["cat_390500507610910721"] = true;
  expandedGroups["cat_390500507623493632"] = true;
  expandedGroups["cat_390500507623493633"] = true;
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  await loadLeftList();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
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
                _cache[120] || (_cache[120] = createElementVNode("span", { class: "wb-info-label" }, "客户编码：", -1)),
                createElementVNode("span", _hoisted_6, toDisplayString(cellText("lc_customer_jxc", "customer_code", "input", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_7, [
                _cache[121] || (_cache[121] = createElementVNode("span", { class: "wb-info-label" }, "客户类别：", -1)),
                createElementVNode("span", _hoisted_8, toDisplayString(cellText("lc_customer_jxc", "customer_type", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_9, [
                _cache[122] || (_cache[122] = createElementVNode("span", { class: "wb-info-label" }, "价格等级：", -1)),
                createElementVNode("span", _hoisted_10, toDisplayString(cellText("lc_customer_jxc", "price_level", "select", mainRecord.value)), 1)
              ]),
              createElementVNode("div", _hoisted_11, [
                _cache[123] || (_cache[123] = createElementVNode("span", { class: "wb-info-label" }, "结算方式：", -1)),
                createElementVNode("span", _hoisted_12, toDisplayString(cellText("lc_customer_jxc", "settle_type", "select", mainRecord.value)), 1)
              ])
            ])
          ])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_13, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("div", _hoisted_15, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_390500507610910721'] !== false }]),
                onClick: _cache[0] || (_cache[0] = $event => (toggleGroup('cat_390500507610910721')))
              }, [
                _cache[124] || (_cache[124] = createElementVNode("span", null, "客户与地址", -1)),
                createElementVNode("span", _hoisted_16, toDisplayString(expandedGroups['cat_390500507610910721'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_17, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_customer_jxc' }]),
                  onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_customer_jxc')))
                }, [...(_cache[125] || (_cache[125] = [
                  createElementVNode("span", null, "客户档案", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_customer_address_jxc' }]),
                  onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_customer_address_jxc')))
                }, [...(_cache[126] || (_cache[126] = [
                  createElementVNode("span", null, "客户收货地址", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_390500507610910721'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_390500507623493632'] !== false }]),
                onClick: _cache[3] || (_cache[3] = $event => (toggleGroup('cat_390500507623493632')))
              }, [
                _cache[127] || (_cache[127] = createElementVNode("span", null, "商品与价格", -1)),
                createElementVNode("span", _hoisted_19, toDisplayString(expandedGroups['cat_390500507623493632'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_20, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_product_jxc' }]),
                  onClick: _cache[4] || (_cache[4] = $event => (selectNavNode('lc_product_jxc')))
                }, [...(_cache[128] || (_cache[128] = [
                  createElementVNode("span", null, "商品档案", -1)
                ]))], 2),
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_price_rule_jxc' }]),
                  onClick: _cache[5] || (_cache[5] = $event => (selectNavNode('lc_price_rule_jxc')))
                }, [...(_cache[129] || (_cache[129] = [
                  createElementVNode("span", null, "商品价格规则", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_390500507623493632'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_21, [
              createElementVNode("div", {
                class: normalizeClass(["wb-nav-group-title", { expanded: expandedGroups['cat_390500507623493633'] !== false }]),
                onClick: _cache[6] || (_cache[6] = $event => (toggleGroup('cat_390500507623493633')))
              }, [
                _cache[130] || (_cache[130] = createElementVNode("span", null, "仓库库位", -1)),
                createElementVNode("span", _hoisted_22, toDisplayString(expandedGroups['cat_390500507623493633'] === false ? '▸' : '▾'), 1)
              ], 2),
              withDirectives(createElementVNode("div", _hoisted_23, [
                createElementVNode("div", {
                  class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_warehouse_jxc' }]),
                  onClick: _cache[7] || (_cache[7] = $event => (selectNavNode('lc_warehouse_jxc')))
                }, [...(_cache[131] || (_cache[131] = [
                  createElementVNode("span", null, "仓库库位", -1)
                ]))], 2)
              ], 512), [
                [vShow, expandedGroups['cat_390500507623493633'] !== false]
              ])
            ]),
            createElementVNode("div", _hoisted_24, [
              createElementVNode("div", _hoisted_25, [
                createElementVNode("div", _hoisted_26, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[132] || (_cache[132] = createElementVNode("span", null, "供应商档案", -1))
                ]),
                (modelPerms['lc_supplier_jxc']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[8] || (_cache[8] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[133] || (_cache[133] = [
                        createTextVNode(" 添加供应商档案 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_27, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[9] || (_cache[9] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_supplier_jxc']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[134] || (_cache[134] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_supplier_jxc']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[135] || (_cache[135] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['supplier_name'] != null ? row['supplier_name'] : '')
                      }, toDisplayString((row && row['supplier_name'] != null ? row['supplier_name'] : '') || '-'), 9, _hoisted_30)
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['supplier_code'] != null ? row['supplier_code'] : ''))])
                      }, toDisplayString((row && row['supplier_code'] != null ? row['supplier_code'] : '')), 3),
                      createElementVNode("span", _hoisted_32, toDisplayString(leftCardProgress((row && row['supplier_type'] != null ? row['supplier_type'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_33, toDisplayString((row && row['settle_type'] != null ? row['settle_type'] : '')), 1),
                    createElementVNode("div", _hoisted_34, toDisplayString((row && row['account_period'] != null ? row['account_period'] : '')), 1),
                    createElementVNode("div", _hoisted_35, toDisplayString((row && row['access_status'] != null ? row['access_status'] : '')), 1)
                  ], 10, _hoisted_28))
                }), 128)),
                (!leftLoading.value && !(leftRows.value || []).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      "image-size": 48,
                      description: "暂无数据"
                    }))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, leftLoading.value]
              ]),
              (leftTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    class: "wb-pager",
                    small: "",
                    layout: "prev, pager, next",
                    total: leftTotal.value,
                    "current-page": leftPage.value,
                    "onUpdate:currentPage": _cache[10] || (_cache[10] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_36, [
        withDirectives(createElementVNode("div", _hoisted_37, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_38, [
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode("div", _hoisted_40, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_customer_jxc'].query['customer_name'],
                        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((subState['lc_customer_jxc'].query['customer_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入客户名称",
                        onKeyup: _cache[12] || (_cache[12] = withKeys($event => (runSubQuery('lc_customer_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_41, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_customer_jxc'].query['customer_type'],
                        "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((subState['lc_customer_jxc'].query['customer_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择客户类别",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_42, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_customer_jxc'].query['customer_status'],
                        "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((subState['lc_customer_jxc'].query['customer_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择客户状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_43, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[15] || (_cache[15] = $event => (runSubQuery('lc_customer_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[136] || (_cache[136] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[16] || (_cache[16] = $event => (resetSubQuery('lc_customer_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[137] || (_cache[137] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[17] || (_cache[17] = $event => (openAdvancedQuery('lc_customer_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[138] || (_cache[138] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_customer_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[18] || (_cache[18] = $event => (openEditor('sub', null, 'lc_customer_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[139] || (_cache[139] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_customer_jxc'),
                          onClick: _cache[19] || (_cache[19] = $event => (editSelected('lc_customer_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[140] || (_cache[140] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_customer_jxc'),
                          onClick: _cache[20] || (_cache[20] = $event => (removeSelected('lc_customer_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[141] || (_cache[141] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_customer_jxc'),
                          onClick: _cache[21] || (_cache[21] = $event => (viewSelected('lc_customer_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[142] || (_cache[142] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[22] || (_cache[22] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[143] || (_cache[143] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[23] || (_cache[23] = $event => (exportSubList('lc_customer_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[144] || (_cache[144] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_customer_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[24] || (_cache[24] = rows => onSubSelectionChange('lc_customer_jxc', rows))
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
                      label: "客户名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_customer_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_customer_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_customer_jxc", "customer_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_44, toDisplayString(cellText("lc_customer_jxc", "customer_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "客户编码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_jxc", "customer_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "客户类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_jxc", "customer_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "价格等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_jxc", "price_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "结算方式",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_jxc", "settle_type", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "客户状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_jxc", "customer_status", "select", row)), 1)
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
                        (modelPerms['lc_customer_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_customer_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[145] || (_cache[145] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_customer_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_customer_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[146] || (_cache[146] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_customer_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_customer_jxc', row.id, () => loadSubList('lc_customer_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[147] || (_cache[147] = [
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
                  [_directive_loading, subState['lc_customer_jxc']?.loading]
                ]),
                ((subState['lc_customer_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_customer_jxc'].total,
                      "current-page": subState['lc_customer_jxc'].page,
                      "onUpdate:currentPage": _cache[25] || (_cache[25] = $event => ((subState['lc_customer_jxc'].page) = $event)),
                      "page-size": subState['lc_customer_jxc'].pageSize,
                      onCurrentChange: _cache[26] || (_cache[26] = () => loadSubList('lc_customer_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_customer_jxc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_45, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_46, [
                  createElementVNode("div", _hoisted_47, [
                    createElementVNode("div", _hoisted_48, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_customer_address_jxc'].query['receiver_name'],
                        "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => ((subState['lc_customer_address_jxc'].query['receiver_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入收货人",
                        onKeyup: _cache[28] || (_cache[28] = withKeys($event => (runSubQuery('lc_customer_address_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_customer_address_jxc'].query['receiver_phone'],
                        "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((subState['lc_customer_address_jxc'].query['receiver_phone']) = $event)),
                        clearable: "",
                        placeholder: "请输入联系电话",
                        onKeyup: _cache[30] || (_cache[30] = withKeys($event => (runSubQuery('lc_customer_address_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_50, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_customer_address_jxc'].query['region_name'],
                        "onUpdate:modelValue": _cache[31] || (_cache[31] = $event => ((subState['lc_customer_address_jxc'].query['region_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入所属区域",
                        onKeyup: _cache[32] || (_cache[32] = withKeys($event => (runSubQuery('lc_customer_address_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_51, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[33] || (_cache[33] = $event => (runSubQuery('lc_customer_address_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[148] || (_cache[148] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[34] || (_cache[34] = $event => (resetSubQuery('lc_customer_address_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[149] || (_cache[149] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[35] || (_cache[35] = $event => (openAdvancedQuery('lc_customer_address_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[150] || (_cache[150] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_customer_address_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[36] || (_cache[36] = $event => (openEditor('sub', null, 'lc_customer_address_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[151] || (_cache[151] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_address_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_customer_address_jxc'),
                          onClick: _cache[37] || (_cache[37] = $event => (editSelected('lc_customer_address_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[152] || (_cache[152] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_address_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_customer_address_jxc'),
                          onClick: _cache[38] || (_cache[38] = $event => (removeSelected('lc_customer_address_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[153] || (_cache[153] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_address_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_customer_address_jxc'),
                          onClick: _cache[39] || (_cache[39] = $event => (viewSelected('lc_customer_address_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[154] || (_cache[154] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_address_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[40] || (_cache[40] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[155] || (_cache[155] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_customer_address_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[41] || (_cache[41] = $event => (exportSubList('lc_customer_address_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[156] || (_cache[156] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_customer_address_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[42] || (_cache[42] = rows => onSubSelectionChange('lc_customer_address_jxc', rows))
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
                      label: "收货人",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_customer_address_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_customer_address_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_customer_address_jxc", "receiver_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_52, toDisplayString(cellText("lc_customer_address_jxc", "receiver_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "联系电话",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_address_jxc", "receiver_phone", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "收货地址",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_address_jxc", "detail_address", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "默认标记",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_address_jxc", "is_default", "switch", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "地址状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_customer_address_jxc", "address_status", "select", row)), 1)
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
                        (modelPerms['lc_customer_address_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_customer_address_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[157] || (_cache[157] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_customer_address_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_customer_address_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[158] || (_cache[158] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_customer_address_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_customer_address_jxc', row.id, () => loadSubList('lc_customer_address_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[159] || (_cache[159] = [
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
                  [_directive_loading, subState['lc_customer_address_jxc']?.loading]
                ]),
                ((subState['lc_customer_address_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_customer_address_jxc'].total,
                      "current-page": subState['lc_customer_address_jxc'].page,
                      "onUpdate:currentPage": _cache[43] || (_cache[43] = $event => ((subState['lc_customer_address_jxc'].page) = $event)),
                      "page-size": subState['lc_customer_address_jxc'].pageSize,
                      onCurrentChange: _cache[44] || (_cache[44] = () => loadSubList('lc_customer_address_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_customer_address_jxc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_53, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_54, [
                  createElementVNode("div", _hoisted_55, [
                    createElementVNode("div", _hoisted_56, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_product_jxc'].query['product_name'],
                        "onUpdate:modelValue": _cache[45] || (_cache[45] = $event => ((subState['lc_product_jxc'].query['product_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入商品名称",
                        onKeyup: _cache[46] || (_cache[46] = withKeys($event => (runSubQuery('lc_product_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_57, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_product_jxc'].query['product_category'],
                        "onUpdate:modelValue": _cache[47] || (_cache[47] = $event => ((subState['lc_product_jxc'].query['product_category']) = $event)),
                        clearable: "",
                        placeholder: "请选择商品类别",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_58, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_product_jxc'].query['product_status'],
                        "onUpdate:modelValue": _cache[48] || (_cache[48] = $event => ((subState['lc_product_jxc'].query['product_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择商品状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_59, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[49] || (_cache[49] = $event => (runSubQuery('lc_product_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[160] || (_cache[160] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[50] || (_cache[50] = $event => (resetSubQuery('lc_product_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[161] || (_cache[161] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[51] || (_cache[51] = $event => (openAdvancedQuery('lc_product_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[162] || (_cache[162] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_product_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[52] || (_cache[52] = $event => (openEditor('sub', null, 'lc_product_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[163] || (_cache[163] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_product_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_product_jxc'),
                          onClick: _cache[53] || (_cache[53] = $event => (editSelected('lc_product_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[164] || (_cache[164] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_product_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_product_jxc'),
                          onClick: _cache[54] || (_cache[54] = $event => (removeSelected('lc_product_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[165] || (_cache[165] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_product_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_product_jxc'),
                          onClick: _cache[55] || (_cache[55] = $event => (viewSelected('lc_product_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[166] || (_cache[166] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_product_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[56] || (_cache[56] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[167] || (_cache[167] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_product_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[57] || (_cache[57] = $event => (exportSubList('lc_product_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[168] || (_cache[168] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_product_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[58] || (_cache[58] = rows => onSubSelectionChange('lc_product_jxc', rows))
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
                      label: "商品名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_product_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_product_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_60, toDisplayString(cellText("lc_product_jxc", "product_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品编码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_category", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "规格型号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_spec", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_status", "select", row)), 1)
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
                        (modelPerms['lc_product_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_product_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[169] || (_cache[169] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_product_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_product_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[170] || (_cache[170] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_product_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_product_jxc', row.id, () => loadSubList('lc_product_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[171] || (_cache[171] = [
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
                  [_directive_loading, subState['lc_product_jxc']?.loading]
                ]),
                ((subState['lc_product_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_product_jxc'].total,
                      "current-page": subState['lc_product_jxc'].page,
                      "onUpdate:currentPage": _cache[59] || (_cache[59] = $event => ((subState['lc_product_jxc'].page) = $event)),
                      "page-size": subState['lc_product_jxc'].pageSize,
                      onCurrentChange: _cache[60] || (_cache[60] = () => loadSubList('lc_product_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_product_jxc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_61, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_62, [
                  createElementVNode("div", _hoisted_63, [
                    createElementVNode("div", _hoisted_64, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_price_rule_jxc'].query['price_type'],
                        "onUpdate:modelValue": _cache[61] || (_cache[61] = $event => ((subState['lc_price_rule_jxc'].query['price_type']) = $event)),
                        clearable: "",
                        placeholder: "请选择价格类型",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_65, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_price_rule_jxc'].query['rule_status'],
                        "onUpdate:modelValue": _cache[62] || (_cache[62] = $event => ((subState['lc_price_rule_jxc'].query['rule_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择规则状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_66, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[63] || (_cache[63] = $event => (runSubQuery('lc_price_rule_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[172] || (_cache[172] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[64] || (_cache[64] = $event => (resetSubQuery('lc_price_rule_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[173] || (_cache[173] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[65] || (_cache[65] = $event => (openAdvancedQuery('lc_price_rule_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[174] || (_cache[174] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_price_rule_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[66] || (_cache[66] = $event => (openEditor('sub', null, 'lc_price_rule_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[175] || (_cache[175] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_price_rule_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_price_rule_jxc'),
                          onClick: _cache[67] || (_cache[67] = $event => (editSelected('lc_price_rule_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[176] || (_cache[176] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_price_rule_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_price_rule_jxc'),
                          onClick: _cache[68] || (_cache[68] = $event => (removeSelected('lc_price_rule_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[177] || (_cache[177] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_price_rule_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_price_rule_jxc'),
                          onClick: _cache[69] || (_cache[69] = $event => (viewSelected('lc_price_rule_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[178] || (_cache[178] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_price_rule_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[70] || (_cache[70] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[179] || (_cache[179] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_price_rule_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[71] || (_cache[71] = $event => (exportSubList('lc_price_rule_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[180] || (_cache[180] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_price_rule_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[72] || (_cache[72] = rows => onSubSelectionChange('lc_price_rule_jxc', rows))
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
                      label: "价格类型",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_price_rule_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_price_rule_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_price_rule_jxc", "price_type", "select", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_67, toDisplayString(cellText("lc_price_rule_jxc", "price_type", "select", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "价格等级",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_price_rule_jxc", "price_level", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "单价",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_price_rule_jxc", "price_value", "number", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "生效起",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_price_rule_jxc", "start_date", "date", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "规则状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_price_rule_jxc", "rule_status", "select", row)), 1)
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
                        (modelPerms['lc_price_rule_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_price_rule_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[181] || (_cache[181] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_price_rule_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_price_rule_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[182] || (_cache[182] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_price_rule_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_price_rule_jxc', row.id, () => loadSubList('lc_price_rule_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[183] || (_cache[183] = [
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
                  [_directive_loading, subState['lc_price_rule_jxc']?.loading]
                ]),
                ((subState['lc_price_rule_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_price_rule_jxc'].total,
                      "current-page": subState['lc_price_rule_jxc'].page,
                      "onUpdate:currentPage": _cache[73] || (_cache[73] = $event => ((subState['lc_price_rule_jxc'].page) = $event)),
                      "page-size": subState['lc_price_rule_jxc'].pageSize,
                      onCurrentChange: _cache[74] || (_cache[74] = () => loadSubList('lc_price_rule_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_price_rule_jxc']
        ]),
        withDirectives(createElementVNode("div", _hoisted_68, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_69, [
                  createElementVNode("div", _hoisted_70, [
                    createElementVNode("div", _hoisted_71, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_warehouse_jxc'].query['warehouse_name'],
                        "onUpdate:modelValue": _cache[75] || (_cache[75] = $event => ((subState['lc_warehouse_jxc'].query['warehouse_name']) = $event)),
                        clearable: "",
                        placeholder: "请输入仓库名称",
                        onKeyup: _cache[76] || (_cache[76] = withKeys($event => (runSubQuery('lc_warehouse_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_72, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_warehouse_jxc'].query['location_code'],
                        "onUpdate:modelValue": _cache[77] || (_cache[77] = $event => ((subState['lc_warehouse_jxc'].query['location_code']) = $event)),
                        clearable: "",
                        placeholder: "请输入库位编码",
                        onKeyup: _cache[78] || (_cache[78] = withKeys($event => (runSubQuery('lc_warehouse_jxc')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_73, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_warehouse_jxc'].query['location_status'],
                        "onUpdate:modelValue": _cache[79] || (_cache[79] = $event => ((subState['lc_warehouse_jxc'].query['location_status']) = $event)),
                        clearable: "",
                        placeholder: "请选择库位状态",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_74, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[80] || (_cache[80] = $event => (runSubQuery('lc_warehouse_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[184] || (_cache[184] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[81] || (_cache[81] = $event => (resetSubQuery('lc_warehouse_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[185] || (_cache[185] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[82] || (_cache[82] = $event => (openAdvancedQuery('lc_warehouse_jxc')))
                    }, {
                      default: withCtx(() => [...(_cache[186] || (_cache[186] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_warehouse_jxc']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[83] || (_cache[83] = $event => (openEditor('sub', null, 'lc_warehouse_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[187] || (_cache[187] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_warehouse_jxc']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_warehouse_jxc'),
                          onClick: _cache[84] || (_cache[84] = $event => (editSelected('lc_warehouse_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[188] || (_cache[188] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_warehouse_jxc']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_warehouse_jxc'),
                          onClick: _cache[85] || (_cache[85] = $event => (removeSelected('lc_warehouse_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[189] || (_cache[189] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_warehouse_jxc']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_warehouse_jxc'),
                          onClick: _cache[86] || (_cache[86] = $event => (viewSelected('lc_warehouse_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[190] || (_cache[190] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_warehouse_jxc']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[87] || (_cache[87] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[191] || (_cache[191] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_warehouse_jxc']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[88] || (_cache[88] = $event => (exportSubList('lc_warehouse_jxc')))
                        }, {
                          default: withCtx(() => [...(_cache[192] || (_cache[192] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_warehouse_jxc']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[89] || (_cache[89] = rows => onSubSelectionChange('lc_warehouse_jxc', rows))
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
                      label: "仓库名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_warehouse_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_warehouse_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_warehouse_jxc", "warehouse_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_75, toDisplayString(cellText("lc_warehouse_jxc", "warehouse_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "仓库编码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_warehouse_jxc", "warehouse_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "库位编码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_warehouse_jxc", "location_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "库位状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_warehouse_jxc", "location_status", "select", row)), 1)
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
                        (modelPerms['lc_warehouse_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_warehouse_jxc', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[193] || (_cache[193] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_warehouse_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_warehouse_jxc', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[194] || (_cache[194] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_warehouse_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_warehouse_jxc', row.id, () => loadSubList('lc_warehouse_jxc')))
                            }, {
                              default: withCtx(() => [...(_cache[195] || (_cache[195] = [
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
                  [_directive_loading, subState['lc_warehouse_jxc']?.loading]
                ]),
                ((subState['lc_warehouse_jxc']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_warehouse_jxc'].total,
                      "current-page": subState['lc_warehouse_jxc'].page,
                      "onUpdate:currentPage": _cache[90] || (_cache[90] = $event => ((subState['lc_warehouse_jxc'].page) = $event)),
                      "page-size": subState['lc_warehouse_jxc'].pageSize,
                      onCurrentChange: _cache[91] || (_cache[91] = () => loadSubList('lc_warehouse_jxc'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_warehouse_jxc']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_76, [
          createElementVNode("div", _hoisted_77, [
            _cache[197] || (_cache[197] = createElementVNode("span", null, "商品档案", -1)),
            (selectedLeftId.value && modelPerms['lc_product_jxc']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[92] || (_cache[92] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[196] || (_cache[196] = [
                    createTextVNode("添加", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          (selectedLeftId.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: rightRows.value,
                  style: {"width":"100%"},
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "商品名称",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_product_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_product_jxc', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_name", "input", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_78, toDisplayString(cellText("lc_product_jxc", "product_name", "input", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品编码",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_code", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品类别",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_category", "select", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "规格型号",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_spec", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "商品状态",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_product_jxc", "product_status", "select", row)), 1)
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
                        (modelPerms['lc_product_jxc']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[198] || (_cache[198] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_product_jxc']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[199] || (_cache[199] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_product_jxc']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_product_jxc', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[200] || (_cache[200] = [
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
                  [_directive_loading, rightLoading.value]
                ]),
                (rightTotal.value > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: rightTotal.value,
                      "current-page": rightPage.value,
                      "onUpdate:currentPage": _cache[93] || (_cache[93] = $event => ((rightPage).value = $event)),
                      "page-size": rightPageSize,
                      onCurrentChange: loadRightList
                    }, null, 8, ["total", "current-page"]))
                  : createCommentVNode("", true)
              ], 64))
            : createCommentVNode("", true),
          (!selectedLeftId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "请在左侧选择一条数据",
                "image-size": 72
              }))
            : createCommentVNode("", true)
        ], 512), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[118] || (_cache[118] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_customer_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_79, [
              createElementVNode("div", _hoisted_80, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_customer_jxc'].query['customer_name'],
                  "onUpdate:modelValue": _cache[94] || (_cache[94] = $event => ((subState['lc_customer_jxc'].query['customer_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入客户名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_81, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_customer_jxc'].query['customer_type'],
                  "onUpdate:modelValue": _cache[95] || (_cache[95] = $event => ((subState['lc_customer_jxc'].query['customer_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择客户类别",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_82, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_customer_jxc'].query['customer_status'],
                  "onUpdate:modelValue": _cache[96] || (_cache[96] = $event => ((subState['lc_customer_jxc'].query['customer_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择客户状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_83, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[97] || (_cache[97] = $event => {runSubQuery('lc_customer_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[201] || (_cache[201] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[98] || (_cache[98] = $event => (resetSubQuery('lc_customer_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[202] || (_cache[202] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_customer_address_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_84, [
              createElementVNode("div", _hoisted_85, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_customer_address_jxc'].query['receiver_name'],
                  "onUpdate:modelValue": _cache[99] || (_cache[99] = $event => ((subState['lc_customer_address_jxc'].query['receiver_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入收货人"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_86, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_customer_address_jxc'].query['receiver_phone'],
                  "onUpdate:modelValue": _cache[100] || (_cache[100] = $event => ((subState['lc_customer_address_jxc'].query['receiver_phone']) = $event)),
                  clearable: "",
                  placeholder: "请输入联系电话"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_87, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_customer_address_jxc'].query['region_name'],
                  "onUpdate:modelValue": _cache[101] || (_cache[101] = $event => ((subState['lc_customer_address_jxc'].query['region_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入所属区域"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_88, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[102] || (_cache[102] = $event => {runSubQuery('lc_customer_address_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[203] || (_cache[203] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[103] || (_cache[103] = $event => (resetSubQuery('lc_customer_address_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[204] || (_cache[204] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_product_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_89, [
              createElementVNode("div", _hoisted_90, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_product_jxc'].query['product_name'],
                  "onUpdate:modelValue": _cache[104] || (_cache[104] = $event => ((subState['lc_product_jxc'].query['product_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入商品名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_91, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_product_jxc'].query['product_category'],
                  "onUpdate:modelValue": _cache[105] || (_cache[105] = $event => ((subState['lc_product_jxc'].query['product_category']) = $event)),
                  clearable: "",
                  placeholder: "请选择商品类别",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_92, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_product_jxc'].query['product_status'],
                  "onUpdate:modelValue": _cache[106] || (_cache[106] = $event => ((subState['lc_product_jxc'].query['product_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择商品状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_93, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[107] || (_cache[107] = $event => {runSubQuery('lc_product_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[205] || (_cache[205] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[108] || (_cache[108] = $event => (resetSubQuery('lc_product_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[206] || (_cache[206] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_price_rule_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_94, [
              createElementVNode("div", _hoisted_95, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_price_rule_jxc'].query['price_type'],
                  "onUpdate:modelValue": _cache[109] || (_cache[109] = $event => ((subState['lc_price_rule_jxc'].query['price_type']) = $event)),
                  clearable: "",
                  placeholder: "请选择价格类型",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_96, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_price_rule_jxc'].query['rule_status'],
                  "onUpdate:modelValue": _cache[110] || (_cache[110] = $event => ((subState['lc_price_rule_jxc'].query['rule_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择规则状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_97, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[111] || (_cache[111] = $event => {runSubQuery('lc_price_rule_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[207] || (_cache[207] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[112] || (_cache[112] = $event => (resetSubQuery('lc_price_rule_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[208] || (_cache[208] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_warehouse_jxc')
          ? (openBlock(), createElementBlock("div", _hoisted_98, [
              createElementVNode("div", _hoisted_99, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_warehouse_jxc'].query['warehouse_name'],
                  "onUpdate:modelValue": _cache[113] || (_cache[113] = $event => ((subState['lc_warehouse_jxc'].query['warehouse_name']) = $event)),
                  clearable: "",
                  placeholder: "请输入仓库名称"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_100, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_warehouse_jxc'].query['location_code'],
                  "onUpdate:modelValue": _cache[114] || (_cache[114] = $event => ((subState['lc_warehouse_jxc'].query['location_code']) = $event)),
                  clearable: "",
                  placeholder: "请输入库位编码"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_101, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_warehouse_jxc'].query['location_status'],
                  "onUpdate:modelValue": _cache[115] || (_cache[115] = $event => ((subState['lc_warehouse_jxc'].query['location_status']) = $event)),
                  clearable: "",
                  placeholder: "请选择库位状态",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_102, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[116] || (_cache[116] = $event => {runSubQuery('lc_warehouse_jxc'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[209] || (_cache[209] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[117] || (_cache[117] = $event => (resetSubQuery('lc_warehouse_jxc')))
                }, {
                  default: withCtx(() => [...(_cache[210] || (_cache[210] = [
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
      "onUpdate:modelValue": _cache[119] || (_cache[119] = $event => ((formOpen).value = $event)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8fa03429"]]);

export { Page, Page as default };
