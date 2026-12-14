const { ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, toDisplayString, normalizeClass, createTextVNode, createBlock, withCtx, createVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "hub-shell",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "hub-side" };
const _hoisted_3 = {
  key: 0,
  class: "hub-skeleton hub-skeleton--side"
};
const _hoisted_4 = {
  key: 1,
  class: "hub-error"
};
const _hoisted_5 = {
  key: 2,
  class: "hub-seg-list"
};
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "hub-seg__name" };
const _hoisted_8 = { class: "hub-seg__meta" };
const _hoisted_9 = { class: "hub-seg__value" };
const _hoisted_10 = { class: "hub-period" };
const _hoisted_11 = { class: "hub-period__head" };
const _hoisted_12 = { class: "hub-period__cnt" };
const _hoisted_13 = { class: "hub-period__grid" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "hub-chip__label" };
const _hoisted_16 = { class: "hub-main" };
const _hoisted_17 = { class: "hub-main__head" };
const _hoisted_18 = { class: "hub-main__title" };
const _hoisted_19 = { class: "hub-main__seg" };
const _hoisted_20 = { class: "hub-main__period" };
const _hoisted_21 = { class: "hub-main__rows" };
const _hoisted_22 = {
  key: 0,
  class: "hub-skeleton hub-skeleton--main"
};
const _hoisted_23 = {
  key: 1,
  class: "hub-error"
};
const _hoisted_24 = {
  key: 0,
  class: "hub-empty"
};
const _hoisted_25 = { class: "hub-empty__text" };
const _hoisted_26 = {
  key: 0,
  class: "hub-relate"
};
const _hoisted_27 = {
  key: 1,
  class: "hub-relate hub-relate--none"
};
const _hoisted_28 = ["onClick"];
const _hoisted_29 = {
  key: 0,
  class: "hub-relate"
};
const _hoisted_30 = {
  key: 1,
  class: "hub-relate hub-relate--none"
};
const _hoisted_31 = ["onClick"];
const _hoisted_32 = { class: "hub-pager" };
const _hoisted_33 = { class: "hub-recalc" };
const _hoisted_34 = {
  key: 0,
  class: "hub-skeleton hub-skeleton--bar"
};
const _hoisted_35 = {
  key: 1,
  class: "hub-error hub-error--inline"
};
const _hoisted_36 = { class: "hub-recalc__cells" };
const _hoisted_37 = { class: "hub-cell__label" };
const _hoisted_38 = { class: "hub-cell__value" };
const _hoisted_39 = { class: "hub-cell__src" };
const _hoisted_40 = { class: "hub-recalc__foot" };
const _hoisted_41 = { class: "hub-recalc__note" };
const _hoisted_42 = { class: "hub-recalc__actions" };
const _hoisted_43 = ["disabled"];
const _hoisted_44 = { class: "hub-view" };
const _hoisted_45 = { class: "hub-view__foot" };
const _hoisted_46 = ["href"];
const _hoisted_47 = { class: "hub-write" };
const _hoisted_48 = { class: "hub-write__hint" };
const _hoisted_49 = ["disabled"];
const pageSize = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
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


const SVC = {
  segments: '/api/lc/data-service/biz_hub_segments',
  rows: '/api/lc/data-service/biz_hub_rows',
  recalc: '/api/lc/data-service/biz_hub_recalc',
  write: '/api/lc/data-service/biz_hub_write'
};
const SEG_META = [
  { key: 'purchase', name: '采购', table: 'lc_purchase_report_jxc', metricLabel: '采购金额', kind: 'money', agg: 'SUM' },
  { key: 'stock', name: '库存', table: 'lc_stock_report_jxc', metricLabel: '周转率', kind: 'num', agg: 'AVG' },
  { key: 'sale', name: '销售', table: 'lc_sale_report_jxc', metricLabel: '销售额', kind: 'money', agg: 'SUM' },
  { key: 'finance', name: '财务', table: 'lc_finance_report_jxc', metricLabel: '对账差异率', kind: 'pct', agg: 'AVG' }
];

const segments = ref([]);
const detailRows = ref([]);
const recalcRows = ref([]);
const writeRows = ref([]);
const segKey = ref('purchase');
const period = ref('2026-01');
const tab = ref('period');
const pageNo = ref(1);
const segLoading = ref(true);
const rowsLoading = ref(true);
const recalcLoading = ref(true);
const segError = ref('');
const rowsError = ref('');
const recalcError = ref('');
const viewVisible = ref(false);
const viewRow = ref({});
const writeVisible = ref(false);
const writeBoardId = ref('');
const writeBusy = ref(false);
const writeResult = ref(null);
let rowsSeq = 0;

const apiUrl = (path) =>
  typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
const call = async (path) => {
  const res = await request({ url: apiUrl(path), method: 'post', data: { page: 1, perPage: 500 } });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '接口异常')
  return res && res.data !== undefined ? res.data : res
};
const putRow = async (id, data) => {
  const res = await request({ url: apiUrl('/lowCode/data/lc_biz_report_jxc/' + id), method: 'put', data });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '写入失败')
  return res
};
const pickRows = (payload) => {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  if (payload && payload.data && Array.isArray(payload.data.rows)) return payload.data.rows
  return []
};
const money = (v) => {
  const n = Number(v);
  return isFinite(n) ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'
};
const num2 = (v) => {
  const n = Number(v);
  return isFinite(n) ? n.toFixed(2) : '0.00'
};
const pct = (v) => num2(v) + '%';

const meta = computed(() => SEG_META.find((m) => m.key === segKey.value) || SEG_META[0]);
const segName = computed(() => meta.value.name);
const segMetricLabel = computed(() => meta.value.metricLabel);
const segTable = computed(() => meta.value.table);

const segmentCards = computed(() =>
  SEG_META.map((m) => {
    const rows = segments.value.filter((x) => x.segment_key === m.key);
    const total = rows.reduce((s, x) => s + Number(x.metric_value || 0), 0);
    const val = m.agg === 'AVG' ? (rows.length ? total / rows.length : 0) : total;
    return {
      key: m.key,
      name: m.name,
      rows: rows.reduce((s, x) => s + Number(x.row_cnt || 0), 0),
      periods: new Set(rows.map((x) => x.period_name)).size,
      metricLabel: m.metricLabel,
      display: m.kind === 'money' ? money(val) : m.kind === 'pct' ? pct(val) : num2(val)
    }
  })
);

const segRowsAll = computed(() => segments.value.filter((x) => x.segment_key === segKey.value));
const periods = computed(() => segRowsAll.value.map((x) => x.period_name).sort());
const segRowTotal = computed(() => segRowsAll.value.reduce((s, x) => s + Number(x.row_cnt || 0), 0));
const periodRows = (p) => segRowsAll.value.filter((x) => x.period_name === p).reduce((s, x) => s + Number(x.row_cnt || 0), 0);

const currentSegRows = computed(() => {
  if (period.value === 'ALL') return []
  return detailRows.value
    .filter((x) => x.segment_key === segKey.value && x.period_name === period.value)
    .sort((a, b) => String(a.row_id).localeCompare(String(b.row_id)))
});
const currentSegAll = computed(() =>
  detailRows.value
    .filter((x) => x.segment_key === segKey.value)
    .sort((a, b) => String(b.period_name).localeCompare(String(a.period_name)) ||
      String(a.row_id).localeCompare(String(b.row_id)))
);
const pagedRows = computed(() => currentSegAll.value.slice((pageNo.value - 1) * pageSize, pageNo.value * pageSize));

const periodRecalcRows = computed(() => {
  if (period.value === 'ALL') {
    const seen = {};
    const out = [];
    recalcRows.value.forEach((x) => {
      if (!seen[x.period_name]) {
        seen[x.period_name] = 1;
        out.push(x);
      }
    });
    return out
  }
  return recalcRows.value.filter((x) => x.period_name === period.value)
});
const boardRows = computed(() => (period.value === 'ALL' ? [] : periodRecalcRows.value));

const recalc = computed(() => {
  const rows = periodRecalcRows.value;
  if (!rows.length) return null
  const sum = (k) => rows.reduce((s, x) => s + Number(x[k] || 0), 0);
  const avg = (k) => (rows.length ? sum(k) / rows.length : 0);
  const all = period.value === 'ALL';
  return {
    income: all ? sum('calc_income') : Number(rows[0].calc_income || 0),
    gross: all ? rows.reduce((s, x) => s + Number(x.calc_gross_w || 0), 0) : Number(rows[0].calc_gross_w || 0),
    turnover: all ? avg('calc_turnover') : Number(rows[0].calc_turnover || 0),
    diff: all ? avg('calc_diff') : Number(rows[0].calc_diff || 0),
    risk: all ? sum('calc_risk') : Number(rows[0].calc_risk || 0),
    incomeCnt: all ? sum('cnt_income') : Number(rows[0].cnt_income || 0),
    grossCnt: all ? sum('cnt_gross') : Number(rows[0].cnt_gross || 0),
    turnoverCnt: all ? sum('cnt_turnover') : Number(rows[0].cnt_turnover || 0),
    diffCnt: all ? sum('cnt_diff') : Number(rows[0].cnt_diff || 0),
    riskCnt: all ? sum('cnt_risk') : Number(rows[0].cnt_risk || 0)
  }
});
const recalcCounts = computed(() => {
  const r = recalc.value;
  return r ? [r.incomeCnt, r.turnoverCnt, r.diffCnt, r.riskCnt].join('/') : '0/0/0/0'
});
const recalcCells = computed(() => {
  const r = recalc.value;
  if (!r) return []
  return [
    { key: 'income', label: '收入', tone: 'income', value: money(r.income), caliber: 'M42 该期 SUM', count: r.incomeCnt },
    { key: 'gross', label: '毛利', tone: 'gross', value: money(r.gross), caliber: '收入 × M44 毛利率', count: r.grossCnt },
    { key: 'turnover', label: '库存周转', tone: 'turnover', value: num2(r.turnover), caliber: 'M41 该期 AVG', count: r.turnoverCnt },
    { key: 'diff', label: '对账差异率', tone: 'diff', value: pct(r.diff), caliber: 'M43 该期 AVG', count: r.diffCnt },
    { key: 'risk', label: '往来风险', tone: 'risk', value: money(r.risk), caliber: 'M44 该期 SUM', count: r.riskCnt }
  ]
});
const writeCompare = computed(() => {
  const r = recalc.value;
  const target = writeRows.value.find((x) => String(x.id) === String(writeBoardId.value));
  const cur = target || boardRows.value.find((x) => String(x.board_id) === String(writeBoardId.value)) || {};
  if (!r) return []
  const rows = [
    ['收入', Number(cur.income_amount !== undefined ? cur.income_amount : cur.cur_income), r.income, money],
    ['毛利', Number(cur.gross_profit !== undefined ? cur.gross_profit : cur.cur_gross), r.gross, money],
    ['库存周转', Number(cur.turnover_rate !== undefined ? cur.turnover_rate : cur.cur_turnover), r.turnover, num2],
    ['往来风险', Number(cur.risk_amount !== undefined ? cur.risk_amount : cur.cur_risk), r.risk, money]
  ];
  return rows.map(([label, oldV, newV, fmt]) => {
    const o = isFinite(oldV) ? oldV : 0;
    const n = isFinite(newV) ? newV : 0;
    const d = n - o;
    return {
      label,
      oldValue: fmt(o),
      newValue: fmt(n),
      delta: (d > 0 ? '+' : '') + fmt(d)
    }
  })
});

const formatMetric = (v) => {
  const m = meta.value;
  return m.kind === 'money' ? money(v) : m.kind === 'pct' ? pct(v) : num2(v)
};
const appKey = () => {
  if (typeof window === 'undefined') return 'r5zfet'
  const m = String(window.location.pathname || '').match(/\/app\/([^/]+)\//);
  if (m && m[1]) return m[1]
  const app = window.__HC_APP__;
  return typeof app === 'string' ? app : ((app && app.appKey) || 'r5zfet')
};
const formUrl = (row) => {
  const table = segTable.value;
  return '/app/' + appKey() + '/dynamic/' + table + '/form?id=' + (row.row_id || '') + '&mode=view'
};
const openView = (row) => {
  viewRow.value = Object.assign({}, row);
  viewVisible.value = true;
};

const loadSegments = async () => {
  segLoading.value = true;
  segError.value = '';
  try {
    segments.value = pickRows(await call(SVC.segments));
  } catch (e) {
    segError.value = e.message || '请求异常';
  } finally {
    segLoading.value = false;
  }
};
const loadRecalc = async () => {
  recalcLoading.value = true;
  recalcError.value = '';
  try {
    recalcRows.value = pickRows(await call(SVC.recalc));
  } catch (e) {
    recalcError.value = e.message || '请求异常';
  } finally {
    recalcLoading.value = false;
  }
};
const loadRows = async () => {
  const token = ++rowsSeq;
  rowsLoading.value = true;
  rowsError.value = '';
  try {
    const rows = pickRows(await call(SVC.rows));
    if (token !== rowsSeq) return
    detailRows.value = rows;
  } catch (e) {
    if (token !== rowsSeq) return
    rowsError.value = e.message || '请求异常';
  } finally {
    if (token === rowsSeq) rowsLoading.value = false;
  }
};
const loadWrite = async () => {
  try {
    writeRows.value = pickRows(await call(SVC.write));
  } catch (e) {
    writeRows.value = [];
  }
};

const pickSegment = (key) => {
  if (key === segKey.value) return
  segKey.value = key;
  tab.value = 'period';
  pageNo.value = 1;
  const first = segments.value.filter((x) => x.segment_key === key).map((x) => x.period_name).sort()[0];
  period.value = first || '2026-01';
  viewVisible.value = false;
  writeVisible.value = false;
  loadRows();
};
const pickPeriod = (p) => {
  if (p === period.value) return
  period.value = p;
  tab.value = p === 'ALL' ? 'all' : 'period';
  pageNo.value = 1;
  writeVisible.value = false;
  loadRows();
};

const openWrite = () => {
  if (period.value === 'ALL') {
    ElMessage.warning('请先选具体期间再回写');
    return
  }
  if (!boardRows.value.length) {
    ElMessage.warning('该期无综合看板目标行，仅做只读复算并导出，未落库');
    return
  }
  writeBoardId.value = String(boardRows.value[0].board_id);
  writeResult.value = null;
  writeVisible.value = true;
};

const near = (a, b) => Math.abs(Number(a) - Number(b)) <= 0.01;
const confirmWrite = async () => {
  if (writeBusy.value || !writeBoardId.value) return
  const r = recalc.value;
  const target = writeRows.value.find((x) => String(x.id) === String(writeBoardId.value));
  if (!target) {
    writeResult.value = { status: 'fail', text: '目标看板行未取到，未落库；可继续只读复算与导出 48 行底稿。' };
    return
  }
  if (near(r.income, target.income_amount) && near(r.gross, target.gross_profit) &&
      near(r.turnover, target.turnover_rate) && near(r.risk, target.risk_amount)) {
    writeResult.value = { status: 'idem', text: '四值未变化，未提交（重复回写不产生变更）。' };
    ElMessage.info('四值未变化，未提交');
    return
  }
  writeBusy.value = true;
  writeResult.value = null;
  try {
    await putRow(target.id, {
      board_name: target.board_name,
      period_name: target.period_name,
      income_amount: r.income,
      gross_profit: r.gross,
      turnover_rate: r.turnover,
      risk_amount: r.risk,
      graph_json: target.graph_json || ''
    });
    await loadWrite();
    const back = writeRows.value.find((x) => String(x.id) === String(target.id));
    if (back && near(back.income_amount, r.income) && near(back.gross_profit, r.gross) &&
        near(back.turnover_rate, r.turnover) && near(back.risk_amount, r.risk)) {
      recalcRows.value = recalcRows.value.map((x) =>
        String(x.board_id) === String(target.id)
          ? Object.assign({}, x, {
            cur_income: back.income_amount,
            cur_gross: back.gross_profit,
            cur_turnover: back.turnover_rate,
            cur_risk: back.risk_amount
          })
          : x);
      writeResult.value = {
        status: 'ok',
        text: '已回写 ' + back.board_name + ' · ' + back.period_name + '，回读四值与复算条一致。'
      };
      ElMessage.success('回写成功，回读一致');
    } else {
      writeResult.value = { status: 'fail', text: '写入已提交但回读四值不一致，未落库确认，请重试或联系管理员。' };
      ElMessage.error('回读不一致');
    }
  } catch (e) {
    writeResult.value = {
      status: 'fail',
      text: '回写失败，未落库：' + (e.message || '接口异常') + '；可继续只读复算并导出 48 行底稿。'
    };
    ElMessage.error('回写失败，未落库');
  } finally {
    writeBusy.value = false;
  }
};

const exportCsv = () => {
  const rows = segments.value;
  if (!rows.length) {
    ElMessage.warning('无可导出');
    return
  }
  const head = ['段', '统计期间', '行数', '合计或均值', '来源表'];
  const lines = [head.join(',')];
  rows
    .slice()
    .sort((a, b) => String(a.segment_key).localeCompare(String(b.segment_key)) ||
      String(a.period_name).localeCompare(String(b.period_name)))
    .forEach((x) => {
      const val = x.agg_type === 'AVG' ? num2(x.metric_value) : money(x.metric_value);
      lines.push([x.segment_name, x.period_name, x.row_cnt, val, x.source_table].join(','));
    });
  const csv = '\ufeff' + lines.join('\n');
  const stamp = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const name = '经营分析-四段报表底稿-' + stamp.getFullYear() + pad(stamp.getMonth() + 1) + pad(stamp.getDate()) +
    '-' + pad(stamp.getHours()) + pad(stamp.getMinutes()) + '.csv';
  try {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    ElMessage.success('已导出 48 行底稿：' + name);
  } catch (e) {
    try {
      navigator.clipboard.writeText(csv);
      ElMessage.info('浏览器不支持下载，CSV 已复制到剪贴板');
    } catch (err) {
      ElMessage.warning('导出失败，请使用浏览器另存');
    }
  }
};

onMounted(() => {
  loadSegments();
  loadRows();
  loadRecalc();
  loadWrite();
});

return (_ctx, _cache) => {
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("aside", _hoisted_2, [
      _cache[11] || (_cache[11] = createElementVNode("div", { class: "hub-side__head" }, [
        createElementVNode("span", { class: "hub-side__title" }, "四段报表"),
        createElementVNode("span", { class: "hub-side__hint" }, "采购 · 库存 · 销售 · 财务")
      ], -1)),
      (segLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_3, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("span", {
                key: 's' + n,
                class: "hub-skeleton__bar"
              })
            }), 64))
          ]))
        : (segError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_4, [
              createElementVNode("span", null, "段卡读取失败：" + toDisplayString(segError.value), 1),
              createElementVNode("button", {
                class: "hub-retry",
                onClick: loadSegments
              }, "重试")
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_5, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(segmentCards.value, (card) => {
                return (openBlock(), createElementBlock("button", {
                  key: card.key,
                  class: normalizeClass(["hub-seg", { 'is-on': card.key === segKey.value }]),
                  onClick: $event => (pickSegment(card.key))
                }, [
                  _cache[9] || (_cache[9] = createElementVNode("span", { class: "hub-seg__bar" }, null, -1)),
                  createElementVNode("span", _hoisted_7, toDisplayString(card.name), 1),
                  createElementVNode("span", _hoisted_8, toDisplayString(card.rows) + " 行 · " + toDisplayString(card.periods) + " 期", 1),
                  createElementVNode("span", _hoisted_9, [
                    createTextVNode(toDisplayString(card.display), 1),
                    createElementVNode("em", null, toDisplayString(card.metricLabel), 1)
                  ])
                ], 10, _hoisted_6))
              }), 128))
            ])),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          createElementVNode("span", null, toDisplayString(segName.value) + "的统计期间", 1),
          createElementVNode("span", _hoisted_12, toDisplayString(periods.value.length) + " 期", 1)
        ]),
        createElementVNode("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(periods.value, (p) => {
            return (openBlock(), createElementBlock("button", {
              key: p,
              class: normalizeClass(["hub-chip", { 'is-on': p === period.value }]),
              onClick: $event => (pickPeriod(p))
            }, [
              createElementVNode("span", _hoisted_15, toDisplayString(p), 1),
              createElementVNode("em", null, toDisplayString(periodRows(p)) + " 行", 1)
            ], 10, _hoisted_14))
          }), 128)),
          createElementVNode("button", {
            class: normalizeClass(["hub-chip hub-chip--all", { 'is-on': period.value === 'ALL' }]),
            onClick: _cache[0] || (_cache[0] = $event => (pickPeriod('ALL')))
          }, [
            _cache[10] || (_cache[10] = createElementVNode("span", { class: "hub-chip__label" }, "全年", -1)),
            createElementVNode("em", null, toDisplayString(segRowTotal.value) + " 行", 1)
          ], 2)
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_16, [
      createElementVNode("div", _hoisted_17, [
        createElementVNode("div", _hoisted_18, [
          createElementVNode("span", _hoisted_19, toDisplayString(segName.value), 1),
          createElementVNode("span", _hoisted_20, toDisplayString(period.value === 'ALL' ? '全年 2026-01 至 2026-12' : period.value), 1),
          createElementVNode("span", _hoisted_21, toDisplayString(period.value === 'ALL' ? segRowTotal.value : currentSegRows.value.length) + " 行", 1)
        ]),
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "hub-main__flow" }, "四段同窗复算 · 选中段明细", -1))
      ]),
      (rowsLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
              return createElementVNode("span", {
                key: 'r' + n,
                class: "hub-skeleton__bar"
              })
            }), 64))
          ]))
        : (rowsError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              createElementVNode("span", null, "明细读取失败：" + toDisplayString(rowsError.value), 1),
              createElementVNode("button", {
                class: "hub-retry",
                onClick: loadRows
              }, "重试")
            ]))
          : (openBlock(), createBlock(_component_el_tabs, {
              key: 2,
              modelValue: tab.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((tab).value = $event)),
              class: "hub-tabs"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: '本期明细 ' + currentSegRows.value.length,
                  name: "period"
                }, {
                  default: withCtx(() => [
                    (currentSegRows.value.length === 0)
                      ? (openBlock(), createElementBlock("div", _hoisted_24, [
                          createElementVNode("span", _hoisted_25, "本期无" + toDisplayString(segName.value) + "报表", 1),
                          createElementVNode("button", {
                            class: "hub-empty__btn",
                            onClick: _cache[1] || (_cache[1] = $event => (pickPeriod('ALL')))
                          }, "切回全年")
                        ]))
                      : (openBlock(), createBlock(_component_el_table, {
                          key: 1,
                          data: currentSegRows.value,
                          size: "small",
                          class: "hub-table",
                          "row-key": "row_id"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "report_no",
                              label: "报表编号",
                              "min-width": "150"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "period_name",
                              label: "统计期间",
                              width: "96"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "关联对象",
                              "min-width": "150"
                            }, {
                              default: withCtx(({ row }) => [
                                (row.relate_name)
                                  ? (openBlock(), createElementBlock("span", _hoisted_26, toDisplayString(row.relate_name), 1))
                                  : (openBlock(), createElementBlock("span", _hoisted_27, "未关联"))
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: segMetricLabel.value,
                              "min-width": "130",
                              align: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createTextVNode(toDisplayString(formatMetric(row.metric_value)), 1)
                              ]),
                              _: 1
                            }, 8, ["label"]),
                            createVNode(_component_el_table_column, {
                              prop: "gen_time",
                              label: "生成时间",
                              "min-width": "150"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "76",
                              align: "center"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("button", {
                                  class: "hub-view",
                                  onClick: $event => (openView(row))
                                }, "查看", 8, _hoisted_28)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]))
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: '该段全部 ' + currentSegAll.value.length,
                  name: "all"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table, {
                      data: pagedRows.value,
                      size: "small",
                      class: "hub-table",
                      "row-key": "row_id"
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "report_no",
                          label: "报表编号",
                          "min-width": "150"
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "period_name",
                          label: "统计期间",
                          width: "96"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "关联对象",
                          "min-width": "150"
                        }, {
                          default: withCtx(({ row }) => [
                            (row.relate_name)
                              ? (openBlock(), createElementBlock("span", _hoisted_29, toDisplayString(row.relate_name), 1))
                              : (openBlock(), createElementBlock("span", _hoisted_30, "未关联"))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: segMetricLabel.value,
                          "min-width": "130",
                          align: "right"
                        }, {
                          default: withCtx(({ row }) => [
                            createTextVNode(toDisplayString(formatMetric(row.metric_value)), 1)
                          ]),
                          _: 1
                        }, 8, ["label"]),
                        createVNode(_component_el_table_column, {
                          prop: "gen_time",
                          label: "生成时间",
                          "min-width": "150"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "操作",
                          width: "76",
                          align: "center"
                        }, {
                          default: withCtx(({ row }) => [
                            createElementVNode("button", {
                              class: "hub-view",
                              onClick: $event => (openView(row))
                            }, "查看", 8, _hoisted_31)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"]),
                    createElementVNode("div", _hoisted_32, [
                      createVNode(_component_el_pagination, {
                        "current-page": pageNo.value,
                        "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((pageNo).value = $event)),
                        "page-size": pageSize,
                        total: currentSegAll.value.length,
                        layout: "total, prev, pager, next",
                        background: "",
                        small: ""
                      }, null, 8, ["current-page", "total"])
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"])),
      createElementVNode("div", _hoisted_33, [
        (recalcLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_34, [
              (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                return createElementVNode("span", {
                  key: 'c' + n,
                  class: "hub-skeleton__cell"
                })
              }), 64))
            ]))
          : (recalcError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_35, [
                createElementVNode("span", null, "复算读取失败：" + toDisplayString(recalcError.value), 1),
                createElementVNode("button", {
                  class: "hub-retry",
                  onClick: loadRecalc
                }, "重试")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("div", _hoisted_36, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(recalcCells.value, (cell) => {
                    return (openBlock(), createElementBlock("div", {
                      key: cell.key,
                      class: normalizeClass(["hub-cell", 'hub-cell--' + cell.tone])
                    }, [
                      createElementVNode("span", _hoisted_37, toDisplayString(cell.label), 1),
                      createElementVNode("span", _hoisted_38, toDisplayString(cell.value), 1),
                      createElementVNode("span", _hoisted_39, toDisplayString(cell.caliber) + " · " + toDisplayString(cell.count) + " 行", 1)
                    ], 2))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_40, [
                  createElementVNode("span", _hoisted_41, toDisplayString(period.value === 'ALL' ? '全年聚合' : period.value + ' 同窗复算') + " · 来源行数 " + toDisplayString(recalcCounts.value) + " · 差异率仅核对不写入 ", 1),
                  createElementVNode("div", _hoisted_42, [
                    createElementVNode("button", {
                      class: "hub-btn hub-btn--ghost",
                      onClick: exportCsv
                    }, "导出 48 行"),
                    createElementVNode("button", {
                      class: "hub-btn hub-btn--primary",
                      disabled: period.value === 'ALL' || !boardRows.value.length,
                      onClick: openWrite
                    }, "回写综合看板", 8, _hoisted_43)
                  ])
                ])
              ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: viewVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((viewVisible).value = $event)),
      title: "查看生成表单",
      width: "80%",
      top: "5vh",
      class: "hub-dialog",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_44, [
          createVNode(_component_el_descriptions, {
            column: 4,
            size: "small",
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "报表编号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(viewRow.value.report_no || ''), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "统计期间" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(viewRow.value.period_name || ''), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "关联对象" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(viewRow.value.relate_name || '未关联'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: segMetricLabel.value }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(formatMetric(viewRow.value.metric_value)), 1)
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }),
          createVNode(_component_el_descriptions, {
            column: 3,
            size: "small",
            class: "hub-view__more"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "生成时间" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(viewRow.value.gen_time || ''), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "指标口径" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(segMetricLabel.value), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "记录 ID" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(viewRow.value.row_id || ''), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[13] || (_cache[13] = createElementVNode("div", { class: "hub-view__note" }, " 生成页 form 以新窗口打开（`id` + `mode=view`）；本页不内嵌生成页，避免其重置宿主应用上下文导致回写失败。 ", -1))
        ]),
        createElementVNode("div", _hoisted_45, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "hub-view__hint" }, "该段生成页 form 以 view 模式打开，关闭后保留当前段、期、页签与分页", -1)),
          createElementVNode("a", {
            class: "hub-view__link",
            href: formUrl(viewRow.value),
            target: "_blank",
            rel: "noopener"
          }, "在生成页打开", 8, _hoisted_46),
          createElementVNode("button", {
            class: "hub-btn",
            onClick: _cache[4] || (_cache[4] = $event => (viewVisible.value = false))
          }, "关闭")
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: writeVisible.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((writeVisible).value = $event)),
      title: "回写综合看板 · 二次确认",
      width: "760px",
      class: "hub-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "hub-btn hub-btn--ghost",
          onClick: _cache[7] || (_cache[7] = $event => (writeVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          class: "hub-btn hub-btn--primary",
          disabled: writeBusy.value || !writeBoardId.value,
          onClick: confirmWrite
        }, toDisplayString(writeBusy.value ? '回写中' : '确认回写'), 9, _hoisted_49)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_47, [
          createElementVNode("div", _hoisted_48, " 将把 " + toDisplayString(period.value) + " 的四段复算值写入 M44 综合看板目标行；写入前请核对现值与新值，确认后不可撤销。 ", 1),
          createVNode(_component_el_radio_group, {
            modelValue: writeBoardId.value,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((writeBoardId).value = $event)),
            class: "hub-write__pick"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(boardRows.value, (row) => {
                return (openBlock(), createBlock(_component_el_radio, {
                  key: row.board_id,
                  value: row.board_id,
                  label: row.board_id
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.board_name), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "label"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_table, {
            data: writeCompare.value,
            size: "small",
            class: "hub-table hub-table--write"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "label",
                label: "字段",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "oldValue",
                label: "目标行现值",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "newValue",
                label: "复算新值",
                align: "right"
              }),
              createVNode(_component_el_table_column, {
                prop: "delta",
                label: "差额",
                align: "right"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (writeResult.value)
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: normalizeClass(["hub-write__result", 'is-' + writeResult.value.status])
              }, toDisplayString(writeResult.value.text), 3))
            : (openBlock(), createBlock(_component_el_descriptions, {
                key: 1,
                column: 2,
                size: "small",
                class: "hub-write__meta"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "目标期间" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(period.value), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "来源行数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(recalcCounts.value), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d4d964c9"]]);

export { Page, Page as default };
