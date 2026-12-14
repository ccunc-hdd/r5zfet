const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createVNode, withCtx, createBlock, createCommentVNode, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ccgl-gzt-page fp-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = {
  class: "ccgl-kpi",
  "aria-label": "今日作业计数"
};
const _hoisted_3 = ["onClick"];
const _hoisted_4 = { class: "ccgl-kpi-label" };
const _hoisted_5 = { class: "ccgl-kpi-value" };
const _hoisted_6 = { class: "ccgl-kpi-hint" };
const _hoisted_7 = { class: "ccgl-kpi-strip" };
const _hoisted_8 = {
  class: "ccgl-filter",
  "aria-label": "筛选与刷新"
};
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "ccgl-filter-count" };
const _hoisted_11 = {
  key: 0,
  class: "ccgl-state"
};
const _hoisted_12 = {
  key: 1,
  class: "ccgl-state ccgl-state--error"
};
const _hoisted_13 = {
  key: 2,
  class: "ccgl-state"
};
const _hoisted_14 = {
  key: 3,
  class: "ccgl-cards"
};
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "ccgl-card-head" };
const _hoisted_17 = { class: "ccgl-card-title" };
const _hoisted_18 = { class: "ccgl-card-name" };
const _hoisted_19 = { class: "ccgl-card-no" };
const _hoisted_20 = { class: "ccgl-card-meta" };
const _hoisted_21 = { class: "ccgl-card-metrics" };
const _hoisted_22 = { class: "ccgl-metric" };
const _hoisted_23 = {
  key: 0,
  class: "ccgl-metric"
};
const _hoisted_24 = {
  key: 1,
  class: "ccgl-metric ccgl-metric--warn"
};
const _hoisted_25 = {
  key: 2,
  class: "ccgl-metric"
};
const _hoisted_26 = { class: "ccgl-card-actions" };
const _hoisted_27 = ["onClick"];
const _hoisted_28 = ["onClick"];
const _hoisted_29 = ["onClick"];
const _hoisted_30 = { class: "ccgl-card-tip" };
const _hoisted_31 = {
  key: 0,
  class: "ccgl-inline"
};
const _hoisted_32 = { class: "ccgl-inline" };
const _hoisted_33 = { class: "ccgl-pager" };
const _hoisted_34 = { class: "ccgl-form-hint" };
const _hoisted_35 = { class: "ccgl-dialog-foot" };
const _hoisted_36 = ["disabled"];
const _hoisted_37 = { class: "ccgl-dialog-foot" };
const _hoisted_38 = ["disabled"];
const _hoisted_39 = { class: "ccgl-dialog-foot" };
const _hoisted_40 = ["disabled"];
const URL_TODAY = '/api/lc/data-service/ccgl_gzt_today';
const URL_JOBS = '/api/lc/data-service/ccgl_gzt_jobs';
const URL_PUTAWAY = '/api/lc/data-service/ccgl_gzt_putaway';
const URL_TRANSFER = '/api/lc/data-service/ccgl_gzt_transfer';
const URL_STOCKTAKE = '/api/lc/data-service/ccgl_gzt_stocktake';
const URL_LOGS = '/api/lc/data-service/ccgl_gzt_logs';

const STATUS_NORMAL = '390557862641930240';
const STATUS_DONE = '390557872972500992';
const STATUS_STOCKTAKE_WAIT = '390557879515615232';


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


const tabs = [
  { key: 'putaway', label: '待上架' },
  { key: 'expiring', label: '临期批次' },
  { key: 'transfer', label: '待入账调拨' },
  { key: 'stocktake', label: '待录盘点' }
];

const tab = ref('putaway');
const keyword = ref('');
const warehouse = ref('');
const page = ref(1);
const perPage = ref(10);
const loading = ref(false);
const submitting = ref(false);
const error = ref('');
const seq = ref(0);

const today = ref({});
const jobs = ref([]);
const putawayRefs = ref([]);
const transferRows = ref([]);
const stocktakeRows = ref([]);
const logs = ref([]);
const expanded = reactive({});
const diffEntry = reactive({});

const putawayOpen = ref(false);
const transferOpen = ref(false);
const stocktakeOpen = ref(false);
const putawayRow = ref({});
const transferRow = ref({});
const stocktakeRow = ref({});
const putawayQty = ref(0);
const putawayStock = ref({});

function num (value) {
  if (value === null || value === undefined || value === '') return '0'
  const n = Number(value);
  if (Number.isNaN(n)) return String(value)
  return n.toFixed(2).replace(/\.00$/, '')
}

function formatInt (value) {
  if (value === null || value === undefined || value === '') return 0
  const n = Number(value);
  return Number.isNaN(n) ? 0 : n
}

function money (value) {
  const n = Number(value);
  return Number.isNaN(n) ? '0.00' : n.toFixed(2)
}

async function fetchRows (url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '数据读取异常')
  return (body && body.rows) || []
}

const cards = computed(() =>
  jobs.value.map((row) => ({
    ...row,
    key: row.job_type + '-' + row.job_id,
    qty: row.qty,
    days_left: row.days_left === null || row.days_left === undefined ? null : Number(row.days_left)
  }))
);

const warehouses = computed(() => {
  const set = new Set();
  cards.value.forEach((c) => {
    const name = String(c.warehouse_name || '').trim();
    if (name) set.add(name);
  });
  return Array.from(set).slice(0, 20)
});

const filteredCards = computed(() => {
  const kw = keyword.value.trim();
  const wh = warehouse.value;
  return cards.value.filter((c) => {
    if (String(c.job_type) !== tab.value) return false
    if (wh && String(c.warehouse_name || '') !== wh) return false
    if (!kw) return true
    const pool = [c.product_name, c.product_code, c.location_name, c.job_no, c.job_type].join(' ');
    return pool.indexOf(kw) >= 0
  })
});

const pagedCards = computed(() => filteredCards.value.slice((page.value - 1) * perPage.value, page.value * perPage.value));

const kpis = computed(() => [
  { key: 'putaway', tab: 'putaway', label: '待上架', value: formatInt(today.value.putaway_cnt), tone: 'ok', hint: '台账现存大于可用' },
  { key: 'expiring', tab: 'expiring', label: '临期批次', value: formatInt(today.value.expiring_cnt), tone: 'warn', hint: '30 天内到期' },
  { key: 'transfer', tab: 'transfer', label: '待入账调拨', value: formatInt(today.value.transfer_cnt), tone: 'info', hint: '调拨单待审' },
  { key: 'stocktake', tab: 'stocktake', label: '待录盘点', value: formatInt(today.value.stocktake_cnt), tone: 'muted', hint: '盘点单盘点中' }
]);

const strips = computed(() => [
  { label: '呆滞商品', value: formatInt(today.value.slow_cnt) },
  { label: '变动流水', value: formatInt(today.value.log_cnt) },
  { label: '台账 admin 归属', value: formatInt(today.value.admin_cnt) },
  { label: '批次数', value: formatInt(today.value.batch_cnt) }
]);

function countOf (key) {
  return cards.value.filter((c) => String(c.job_type) === key).length
}

function cardTitle (card) {
  if (card.job_type === 'stocktake') return (card.product_name || '盘点') + ' · ' + (card.job_no || '')
  return card.product_name || card.job_no
}

function toneOf (card) {
  if (card.job_type === 'expiring') return 'warn'
  if (card.job_type === 'transfer') return 'info'
  if (card.job_type === 'stocktake') return 'muted'
  return 'ok'
}

function stockTone (status) {
  if (status === '呆滞' || status === '冻结') return 'muted'
  if (status === '临期') return 'warn'
  return 'ok'
}

function cardClass (card) {
  return {
    'is-expiring': card.job_type === 'expiring',
    'is-slow': card.stock_status === '呆滞'
  }
}

function actionTip (card) {
  if (card.job_type === 'putaway') return '确认后现存量与可用量同步增加'
  if (card.job_type === 'transfer') return '确认后调出减、调入增并写调拨流水'
  if (card.job_type === 'stocktake') return '先逐行录实盘数，再提交待审'
  return '临期批次可先核对流水再处理'
}

function toggle (key) {
  expanded[key] = !expanded[key];
}

function pickTab (key) {
  tab.value = key;
  page.value = 1;
}

function onPage (value) {
  page.value = value;
}

function logsOf (card) {
  if (!card.product_id) return []
  return logs.value.filter((row) => String(row.product_id) === String(card.product_id)).slice(0, 10)
}

function diffRowsOf (stocktakeId) {
  const rows = stocktakeRows.value.filter((row) => String(row.stocktake_id) === String(stocktakeId));
  return rows.map((row) => {
    const key = 'diff-' + row.id;
    if (diffEntry[key] === undefined) diffEntry[key] = Number(row.real_qty || 0);
    return { ...row, real_qty: diffEntry[key] }
  })
}

function diffOf (row) {
  const real = Number(row.real_qty || 0);
  const book = Number(row.book_qty || 0);
  return real - book
}

const changedDiffRows = computed(() =>
  stocktakeRows.value.filter((row) => String(row.stocktake_id) === String(stocktakeRow.value.job_id) && Number(diffEntry['diff-' + row.id] || 0) !== Number(row.book_qty || 0))
);

const stocktakeRefs = computed(() => cards.value.filter((c) => c.job_type === 'stocktake').slice(0, 8));

async function reload () {
  loading.value = true;
  error.value = '';
  const current = ++seq.value;
  try {
    const [todayRows, jobRows, putRows, transRows, takeRows, logRows] = await Promise.all([
      fetchRows(URL_TODAY),
      fetchRows(URL_JOBS),
      fetchRows(URL_PUTAWAY),
      fetchRows(URL_TRANSFER),
      fetchRows(URL_STOCKTAKE),
      fetchRows(URL_LOGS)
    ]);
    if (current !== seq.value) return
    today.value = todayRows[0] || {};
    jobs.value = jobRows;
    putawayRefs.value = putRows;
    transferRows.value = transRows;
    stocktakeRows.value = takeRows;
    logs.value = logRows;
  } catch (err) {
    if (current === seq.value) error.value = String((err && err.message) || err);
  } finally {
    if (current === seq.value) loading.value = false;
  }
}

function openPutaway (card) {
  putawayRow.value = card;
  putawayStock.value = putawayRefs.value.find((row) => String(row.id) === String(card.job_id)) || {};
  putawayMax.value = Number(card.qty || 0);
  putawayQty.value = Number(card.qty || 0);
  putawayOpen.value = true;
}
const putawayMax = ref(0);

function openTransfer (card) {
  transferRow.value = transferRows.value.find((row) => String(row.id) === String(card.job_id)) || card;
  transferOpen.value = true;
}

function openStocktake (card) {
  stocktakeRow.value = card;
  stocktakeOpen.value = true;
}

async function writeRow (path, payload, method) {
  const res = await request({ url: path, method: method || 'put', data: payload });
  if (res && res.code !== undefined && Number(res.code) !== 200) throw new Error(res.msg || '写入未成功')
  return res
}

async function submitPutaway () {
  if (submitting.value) return
  submitting.value = true;
  try {
    const qty = Number(putawayQty.value || 0);
    const row = putawayRow.value;
    const oldStock = Number(row.stock_qty || 0);
    const oldAvail = Number(row.available_qty || 0);
    const nextStock = oldStock + qty;
    await writeRow('/lowCode/data/lc_stock_jxc/' + row.job_id, { stock_qty: nextStock, available_qty: oldAvail + qty });
    await writeRow(
      '/lowCode/data/lc_stock_log_jxc',
      {
        bill_type: '入库',
        bill_no: 'PA-' + row.job_id + '-' + Date.now(),
        product_id: row.product_id,
        change_qty: qty,
        after_qty: nextStock,
        opera_user: 1
      },
      'post'
    );
    putawayOpen.value = false;
    ElMessage.success('上架已入账，台账现存量已更新');
    await reload();
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

async function submitTransfer () {
  if (submitting.value) return
  submitting.value = true;
  try {
    const row = transferRow.value;
    const qty = Number(row.transfer_qty || 0);
    const outQty = Number(row.out_stock_qty);
    const outAvail = Number(row.out_available_qty);
    if (row.out_stock_id && !Number.isNaN(outQty)) {
      await writeRow('/lowCode/data/lc_stock_jxc/' + row.out_stock_id, {
        stock_qty: Math.max(0, outQty - qty),
        available_qty: Math.max(0, (Number.isNaN(outAvail) ? outQty : outAvail) - qty)
      });
    }
    const inQty = Number(row.in_stock_qty);
    if (row.in_stock_id && !Number.isNaN(inQty)) {
      await writeRow('/lowCode/data/lc_stock_jxc/' + row.in_stock_id, {
        stock_qty: inQty + qty,
        available_qty: Number(row.in_available_qty || inQty) + qty
      });
    } else {
      await writeRow(
        '/lowCode/data/lc_stock_jxc',
        {
          product_id: row.product_id,
          location_id: row.in_location,
          stock_qty: qty,
          available_qty: qty,
          locked_qty: 0,
          cost_price: row.cost_price || 0,
          stock_status: STATUS_NORMAL,
          user_id: 1
        },
        'post'
      );
    }
    await writeRow('/lowCode/data/lc_transfer_jxc/' + row.id, { transfer_status: STATUS_DONE });
    const stamp = Date.now();
    await writeRow(
      '/lowCode/data/lc_stock_log_jxc',
      {
        bill_type: '调拨',
        bill_no: row.transfer_no + '-OUT-' + stamp,
        product_id: row.product_id,
        change_qty: -qty,
        after_qty: Math.max(0, (Number.isNaN(outQty) ? qty : outQty) - qty),
        opera_user: 1
      },
      'post'
    );
    await writeRow(
      '/lowCode/data/lc_stock_log_jxc',
      {
        bill_type: '调拨',
        bill_no: row.transfer_no + '-IN-' + stamp,
        product_id: row.product_id,
        change_qty: qty,
        after_qty: (Number.isNaN(inQty) ? 0 : inQty) + qty,
        opera_user: 1
      },
      'post'
    );
    transferOpen.value = false;
    ElMessage.success('调拨已入账，两侧台账与流水已更新');
    await reload();
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

async function submitStocktake () {
  if (submitting.value) return
  submitting.value = true;
  try {
    const rows = changedDiffRows.value;
    for (const row of rows) {
      const real = Number(diffEntry['diff-' + row.id] || 0);
      await writeRow('/lowCode/data/lc_stocktake_diff_jxc/' + row.id, {
        real_qty: real,
        diff_qty: real - Number(row.book_qty || 0)
      });
    }
    await writeRow('/lowCode/data/lc_stocktake_jxc/' + stocktakeRow.value.job_id, {
      stocktake_status: STATUS_STOCKTAKE_WAIT
    });
    stocktakeOpen.value = false;
    ElMessage.success('盘点已提交待审，差异行 ' + rows.length + ' 行');
    await reload();
  } catch (err) {
    ElMessage.error(String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

onMounted(reload);

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_collapse_transition = resolveComponent("el-collapse-transition");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (k) => {
        return (openBlock(), createElementBlock("button", {
          key: k.key,
          type: "button",
          class: normalizeClass(["ccgl-kpi-card", 'is-' + k.tone]),
          onClick: $event => (pickTab(k.tab))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(k.label), 1),
          createElementVNode("strong", _hoisted_5, toDisplayString(k.value), 1),
          createElementVNode("em", _hoisted_6, toDisplayString(k.hint), 1)
        ], 10, _hoisted_3))
      }), 128)),
      createElementVNode("div", _hoisted_7, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(strips.value, (s) => {
          return (openBlock(), createElementBlock("span", {
            key: s.label,
            class: "ccgl-strip-item"
          }, [
            createTextVNode(toDisplayString(s.label) + " ", 1),
            createElementVNode("b", null, toDisplayString(s.value), 1)
          ]))
        }), 128))
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      createVNode(_component_el_input, {
        modelValue: keyword.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
        size: "small",
        clearable: "",
        class: "ccgl-filter-input",
        placeholder: "商品 / 库位 / 单号"
      }, null, 8, ["modelValue"]),
      createVNode(_component_el_select, {
        modelValue: warehouse.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((warehouse).value = $event)),
        size: "small",
        clearable: "",
        class: "ccgl-filter-select",
        placeholder: "全部库位"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_option, {
            label: "全部库位",
            value: ""
          }),
          (openBlock(true), createElementBlock(Fragment, null, renderList(warehouses.value, (w) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: w,
              label: w,
              value: w
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("button", {
        type: "button",
        class: "ccgl-btn ccgl-btn--plain",
        disabled: loading.value,
        onClick: reload
      }, "刷新", 8, _hoisted_9),
      createElementVNode("span", _hoisted_10, "共 " + toDisplayString(filteredCards.value.length) + " 条", 1)
    ]),
    createVNode(_component_el_tabs, {
      modelValue: tab.value,
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((tab).value = $event)),
      class: "ccgl-tabs"
    }, {
      default: withCtx(() => [
        (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (t) => {
          return createVNode(_component_el_tab_pane, {
            key: t.key,
            name: t.key,
            label: t.label + '（' + countOf(t.key) + '）'
          }, null, 8, ["name", "label"])
        }), 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    (loading.value && !cards.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createVNode(_component_el_skeleton, {
            rows: 6,
            animated: ""
          })
        ]))
      : (error.value)
        ? (openBlock(), createElementBlock("div", _hoisted_12, [
            _cache[11] || (_cache[11] = createElementVNode("p", null, "数据读取异常", -1)),
            createElementVNode("span", null, toDisplayString(error.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "ccgl-btn ccgl-btn--plain",
              onClick: reload
            }, "重试")
          ]))
        : (!pagedCards.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_13, [...(_cache[12] || (_cache[12] = [
              createElementVNode("p", null, "当前筛选下没有作业卡片", -1),
              createElementVNode("span", null, "换个页签或清空关键字再看", -1)
            ]))]))
          : (openBlock(), createElementBlock("div", _hoisted_14, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pagedCards.value, (card) => {
                return (openBlock(), createElementBlock("article", {
                  key: card.key,
                  class: normalizeClass(["ccgl-card", cardClass(card)]),
                  onClick: $event => (toggle(card.key))
                }, [
                  createElementVNode("header", _hoisted_16, [
                    createElementVNode("div", _hoisted_17, [
                      createElementVNode("span", _hoisted_18, toDisplayString(cardTitle(card)), 1),
                      createElementVNode("em", {
                        class: normalizeClass(["ccgl-tag", 'is-' + toneOf(card)])
                      }, toDisplayString(card.status_text), 3),
                      (card.stock_status)
                        ? (openBlock(), createElementBlock("em", {
                            key: 0,
                            class: normalizeClass(["ccgl-tag", 'is-' + stockTone(card.stock_status)])
                          }, toDisplayString(card.stock_status), 3))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("span", _hoisted_19, toDisplayString(card.job_no), 1)
                  ]),
                  createElementVNode("p", _hoisted_20, toDisplayString(card.location_name), 1),
                  createElementVNode("div", _hoisted_21, [
                    createElementVNode("span", _hoisted_22, [
                      _cache[13] || (_cache[13] = createElementVNode("em", null, "作业量", -1)),
                      createElementVNode("b", null, toDisplayString(num(card.qty)), 1)
                    ]),
                    (card.job_type !== 'stocktake')
                      ? (openBlock(), createElementBlock("span", _hoisted_23, [
                          _cache[14] || (_cache[14] = createElementVNode("em", null, "现存 / 可用", -1)),
                          createElementVNode("b", null, toDisplayString(num(card.stock_qty)) + " / " + toDisplayString(num(card.available_qty)), 1)
                        ]))
                      : createCommentVNode("", true),
                    (card.days_left !== null && card.days_left !== undefined)
                      ? (openBlock(), createElementBlock("span", _hoisted_24, [
                          _cache[15] || (_cache[15] = createElementVNode("em", null, "剩余天数", -1)),
                          createElementVNode("b", null, toDisplayString(card.days_left) + " 天", 1)
                        ]))
                      : createCommentVNode("", true),
                    (card.cost_price)
                      ? (openBlock(), createElementBlock("span", _hoisted_25, [
                          _cache[16] || (_cache[16] = createElementVNode("em", null, "成本单价", -1)),
                          createElementVNode("b", null, toDisplayString(money(card.cost_price)), 1)
                        ]))
                      : createCommentVNode("", true)
                  ]),
                  createVNode(_component_el_collapse_transition, null, {
                    default: withCtx(() => [
                      (expanded[card.key])
                        ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: "ccgl-card-body",
                            onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                          }, [
                            createVNode(_component_el_descriptions, {
                              column: 2,
                              size: "small",
                              border: "",
                              class: "ccgl-desc"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_descriptions_item, { label: "作业编号" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.job_no), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_el_descriptions_item, { label: "作业类型" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.status_text), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_el_descriptions_item, { label: "商品" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.product_name || '盘点任务'), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_el_descriptions_item, { label: "库位" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.location_name), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_el_descriptions_item, { label: "计量单位" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.unit_name || '件'), 1)
                                  ]),
                                  _: 2
                                }, 1024),
                                createVNode(_component_el_descriptions_item, { label: "单据日期" }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(card.sort_date || '未登记'), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 2
                            }, 1024),
                            createElementVNode("div", _hoisted_26, [
                              (card.job_type === 'putaway')
                                ? (openBlock(), createElementBlock("button", {
                                    key: 0,
                                    type: "button",
                                    class: "ccgl-btn ccgl-btn--primary",
                                    onClick: $event => (openPutaway(card))
                                  }, " 上架完成 ", 8, _hoisted_27))
                                : createCommentVNode("", true),
                              (card.job_type === 'transfer')
                                ? (openBlock(), createElementBlock("button", {
                                    key: 1,
                                    type: "button",
                                    class: "ccgl-btn ccgl-btn--primary",
                                    onClick: $event => (openTransfer(card))
                                  }, " 确认入账 ", 8, _hoisted_28))
                                : createCommentVNode("", true),
                              (card.job_type === 'stocktake')
                                ? (openBlock(), createElementBlock("button", {
                                    key: 2,
                                    type: "button",
                                    class: "ccgl-btn ccgl-btn--primary",
                                    onClick: $event => (openStocktake(card))
                                  }, " 提交盘点 ", 8, _hoisted_29))
                                : createCommentVNode("", true),
                              createElementVNode("span", _hoisted_30, toDisplayString(actionTip(card)), 1)
                            ]),
                            (card.job_type === 'stocktake')
                              ? (openBlock(), createElementBlock("div", _hoisted_31, [
                                  _cache[17] || (_cache[17] = createElementVNode("h4", null, "逐行录实盘数", -1)),
                                  createVNode(_component_el_table, {
                                    data: diffRowsOf(card.job_id),
                                    size: "small",
                                    border: "",
                                    class: "ccgl-table"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_table_column, {
                                        prop: "product_name",
                                        label: "商品",
                                        "min-width": "140"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        prop: "batch_no",
                                        label: "批次号",
                                        "min-width": "120"
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "账面数",
                                        width: "90"
                                      }, {
                                        default: withCtx((scope) => [
                                          createTextVNode(toDisplayString(num(scope.row.book_qty)), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "实盘数",
                                        width: "140"
                                      }, {
                                        default: withCtx((scope) => [
                                          createVNode(_component_el_input_number, {
                                            modelValue: scope.row.real_qty,
                                            "onUpdate:modelValue": $event => ((scope.row.real_qty) = $event),
                                            min: 0,
                                            precision: 2,
                                            size: "small",
                                            "controls-position": "right"
                                          }, null, 8, ["modelValue", "onUpdate:modelValue"])
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_table_column, {
                                        label: "差异",
                                        width: "90"
                                      }, {
                                        default: withCtx((scope) => [
                                          createTextVNode(toDisplayString(num(diffOf(scope.row))), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["data"])
                                ]))
                              : createCommentVNode("", true),
                            createElementVNode("div", _hoisted_32, [
                              _cache[18] || (_cache[18] = createElementVNode("h4", null, "变动流水（近 10 条）", -1)),
                              createVNode(_component_el_table, {
                                data: logsOf(card),
                                size: "small",
                                border: "",
                                class: "ccgl-table"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_table_column, {
                                    prop: "bill_type",
                                    label: "类型",
                                    width: "80"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "bill_no",
                                    label: "单据号",
                                    "min-width": "150"
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "变动量",
                                    width: "90"
                                  }, {
                                    default: withCtx((scope) => [
                                      createTextVNode(toDisplayString(num(scope.row.change_qty)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    label: "变动后",
                                    width: "90"
                                  }, {
                                    default: withCtx((scope) => [
                                      createTextVNode(toDisplayString(num(scope.row.after_qty)), 1)
                                    ]),
                                    _: 1
                                  }),
                                  createVNode(_component_el_table_column, {
                                    prop: "change_time",
                                    label: "时间",
                                    "min-width": "140"
                                  })
                                ]),
                                _: 1
                              }, 8, ["data"])
                            ])
                          ]))
                        : createCommentVNode("", true)
                    ]),
                    _: 2
                  }, 1024)
                ], 10, _hoisted_15))
              }), 128))
            ])),
    createElementVNode("div", _hoisted_33, [
      createVNode(_component_el_pagination, {
        small: "",
        background: "",
        layout: "total, prev, pager, next",
        total: filteredCards.value.length,
        "page-size": perPage.value,
        "current-page": page.value,
        onCurrentChange: onPage
      }, null, 8, ["total", "page-size", "current-page"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: putawayOpen.value,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((putawayOpen).value = $event)),
      title: "上架确认",
      width: "560px",
      class: "ccgl-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_35, [
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--plain",
            onClick: _cache[5] || (_cache[5] = $event => (putawayOpen.value = false))
          }, "取消"),
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--primary",
            disabled: submitting.value || putawayQty.value <= 0,
            onClick: submitPutaway
          }, "确认上架", 8, _hoisted_36)
        ])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "96px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "上架商品" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(putawayRow.value.product_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "库位" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(putawayRow.value.location_name), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "上架数量" }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: putawayQty.value,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((putawayQty).value = $event)),
                  min: 0,
                  max: putawayMax.value,
                  precision: 2,
                  size: "small",
                  "controls-position": "right"
                }, null, 8, ["modelValue", "max"]),
                createElementVNode("span", _hoisted_34, "待上架 " + toDisplayString(num(putawayMax.value)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_table, {
          data: putawayRefs.value.slice(0, 6),
          size: "small",
          border: "",
          class: "ccgl-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "待上架商品",
              "min-width": "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "location_name",
              label: "库位",
              "min-width": "160"
            }),
            createVNode(_component_el_table_column, {
              label: "待上架量",
              width: "100"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(num(scope.row.pending_qty)), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: transferOpen.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((transferOpen).value = $event)),
      title: "调拨入账确认",
      width: "620px",
      class: "ccgl-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_37, [
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--plain",
            onClick: _cache[7] || (_cache[7] = $event => (transferOpen.value = false))
          }, "取消"),
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--primary",
            disabled: submitting.value,
            onClick: submitTransfer
          }, "确认入账", 8, _hoisted_38)
        ])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "96px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "调拨单号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(transferRow.value.transfer_no), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "调出库位" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(transferRow.value.out_warehouse) + " / " + toDisplayString(transferRow.value.out_location_code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "调入库位" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(transferRow.value.in_warehouse) + " / " + toDisplayString(transferRow.value.in_location_code), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "调拨数量" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(num(transferRow.value.transfer_qty)) + " " + toDisplayString(transferRow.value.unit_name || '件'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_table, {
          data: transferRows.value,
          size: "small",
          border: "",
          class: "ccgl-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "transfer_no",
              label: "待入账单号",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品",
              "min-width": "130"
            }),
            createVNode(_component_el_table_column, {
              label: "数量",
              width: "90"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(num(scope.row.transfer_qty)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "调入库位",
              "min-width": "150"
            }, {
              default: withCtx((scope) => [
                createTextVNode(toDisplayString(scope.row.in_warehouse), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: stocktakeOpen.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((stocktakeOpen).value = $event)),
      title: "盘点提交确认",
      width: "640px",
      class: "ccgl-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("div", _hoisted_39, [
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--plain",
            onClick: _cache[9] || (_cache[9] = $event => (stocktakeOpen.value = false))
          }, "取消"),
          createElementVNode("button", {
            type: "button",
            class: "ccgl-btn ccgl-btn--primary",
            disabled: submitting.value || !changedDiffRows.value.length,
            onClick: submitStocktake
          }, "提交盘点", 8, _hoisted_40)
        ])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "96px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "盘点单号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(stocktakeRow.value.job_no), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "差异行数" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(changedDiffRows.value.length) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "提交后状态" }, {
              default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                createElementVNode("span", null, "待审（差异行随单归档，等主管核定）", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_table, {
          data: stocktakeRefs.value,
          size: "small",
          border: "",
          class: "ccgl-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "job_no",
              label: "待录盘点单",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "盘点类型",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "location_name",
              label: "仓库",
              "min-width": "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "sort_date",
              label: "开始日期",
              width: "120"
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8dc86753"]]);

export { Page, Page as default };
