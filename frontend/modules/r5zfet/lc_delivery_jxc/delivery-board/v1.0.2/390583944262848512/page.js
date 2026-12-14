const { ref, computed, watch, nextTick, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, normalizeStyle, createVNode, withCtx, createBlock, createCommentVNode, createTextVNode, withModifiers  } = window.__HC_VUE__ || {};

const _hoisted_1 = {
  class: "dlv",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "dlv-filter" };
const _hoisted_3 = { class: "dlv-period" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "dlv-filter__meta" };
const _hoisted_6 = { class: "dlv-meta" };
const _hoisted_7 = { class: "dlv-meta" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = { class: "dlv-kpi" };
const _hoisted_10 = { class: "dlv-card__label" };
const _hoisted_11 = { class: "dlv-card__num" };
const _hoisted_12 = { class: "dlv-card__sub" };
const _hoisted_13 = { class: "dlv-verdict" };
const _hoisted_14 = { class: "dlv-verdict__hd" };
const _hoisted_15 = { class: "dlv-verdict__rate" };
const _hoisted_16 = { class: "dlv-verdict__line" };
const _hoisted_17 = { class: "dlv-rate" };
const _hoisted_18 = { class: "dlv-tabs" };
const _hoisted_19 = {
  key: 0,
  class: "dlv-state dlv-state--error"
};
const _hoisted_20 = { class: "dlv-compare" };
const _hoisted_21 = { class: "dlv-compare__col" };
const _hoisted_22 = { class: "dlv-compare__hd" };
const _hoisted_23 = { class: "dlv-compare__body" };
const _hoisted_24 = {
  key: 0,
  class: "dlv-state"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "dlv-row__no" };
const _hoisted_27 = ["title"];
const _hoisted_28 = { class: "dlv-row__date" };
const _hoisted_29 = { class: "dlv-compare__col" };
const _hoisted_30 = { class: "dlv-compare__hd" };
const _hoisted_31 = { class: "dlv-compare__body" };
const _hoisted_32 = {
  key: 0,
  class: "dlv-state"
};
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "dlv-row__date" };
const _hoisted_35 = { class: "dlv-row__driver" };
const _hoisted_36 = { class: "dlv-panel dlv-panel--diff" };
const _hoisted_37 = { class: "dlv-panel__hd" };
const _hoisted_38 = { class: "dlv-abn" };
const _hoisted_39 = ["onClick"];
const _hoisted_40 = { class: "dlv-panel__ops" };
const _hoisted_41 = {
  key: 0,
  class: "dlv-state"
};
const _hoisted_42 = ["onClick"];
const _hoisted_43 = { class: "dlv-pager" };
const _hoisted_44 = { class: "dlv-pager__sum" };
const _hoisted_45 = { class: "dlv-charts" };
const _hoisted_46 = { class: "dlv-panel dlv-panel--ring" };
const _hoisted_47 = { class: "dlv-legend" };
const _hoisted_48 = ["onClick"];
const _hoisted_49 = { class: "dlv-panel dlv-panel--bar" };
const _hoisted_50 = { class: "dlv-panel dlv-panel--rank" };
const _hoisted_51 = { class: "dlv-panel__hd" };
const _hoisted_52 = { class: "dlv-panel__hint" };
const _hoisted_53 = {
  key: 0,
  class: "dlv-state"
};
const _hoisted_54 = {
  key: 1,
  class: "dlv-rank"
};
const _hoisted_55 = ["onClick"];
const _hoisted_56 = { class: "dlv-rank__idx" };
const _hoisted_57 = { class: "dlv-rank__name" };
const _hoisted_58 = { class: "dlv-rank__bar" };
const _hoisted_59 = { class: "dlv-rank__late" };
const _hoisted_60 = { class: "dlv-rank__rate" };
const _hoisted_61 = {
  key: 0,
  class: "dlv-drill"
};
const _hoisted_62 = {
  key: 0,
  class: "dlv-state"
};
const _hoisted_63 = { class: "dlv-drill__note" };
const _hoisted_64 = { class: "dlv-export__line" };
const _hoisted_65 = ["disabled"];
const pageSize = 20;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const echarts = window.__HC_ECHART__ || window.echarts;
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
  summary: '/api/lc/data-service/delivery_board_summary',
  compare: '/api/lc/data-service/delivery_board_compare',
  diff: '/api/lc/data-service/delivery_board_diff',
  sign: '/api/lc/data-service/delivery_board_sign',
  exportRows: '/api/lc/data-service/delivery_board_export'
};
const CARRIERS = [
  { key: 'all', label: '全部' },
  { key: '390579454092644352', label: '自有车队' },
  { key: '390579454126198784', label: '第三方物流' },
  { key: '390579454159753216', label: '客户自提' }
];
const ABNORMAL_COLORS = {
  数量短少: '#D98A1F',
  包装破损: '#C24B4B',
  质量异议: '#7B61C9'
};
const apiUrl = (path) =>
  typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
const call = async (path, body) => {
  const res = await request({ url: apiUrl(path), method: 'post', data: body || {} });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '接口异常')
  return res && res.data !== undefined ? res.data : res
};
const pickRows = (payload) => {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  if (payload && payload.data && Array.isArray(payload.data.rows)) return payload.data.rows
  return []
};

const loading = ref(false);
const error = ref('');
const period = ref('all');
const activeCarrier = ref('all');
const abnormalFilter = ref('');
const driverFilter = ref('');
const activeRow = ref('');
const page = ref(1);
const summaryRow = ref({});
const compareRows = ref([]);
const diffSource = ref([]);
const signRows = ref([]);
const exportSource = ref([]);
const drillVisible = ref(false);
const drillRow = ref(null);
const exportVisible = ref(false);
const ringRef = ref(null);
const barRef = ref(null);
let ringChart = null;
let barChart = null;
let seq = 0;

const periods = [
  { key: 'all', label: '全部（近6个月）' },
  { key: 'd90', label: '近90天' },
  { key: 'd30', label: '近30天' }
];

const anchorText = computed(() => summaryRow.value.anchor_time || '取数中');
const compareCount = computed(() => Number(summaryRow.value.delivery_cnt || compareRows.value.length) || 0);
const cutoff = computed(() => {
  if (period.value === 'all') return ''
  const days = period.value === 'd90' ? 90 : 30;
  const anchor = summaryRow.value.anchor_time ? String(summaryRow.value.anchor_time).slice(0, 10) : '';
  const base = anchor ? new Date(anchor + 'T00:00:00') : new Date();
  base.setDate(base.getDate() - days);
  const m = String(base.getMonth() + 1).padStart(2, '0');
  const d = String(base.getDate()).padStart(2, '0');
  return base.getFullYear() + '-' + m + '-' + d
});
const periodLabel = computed(() => (periods.find((p) => p.key === period.value) || periods[0]).label);
const winRows = computed(() =>
  compareRows.value.filter((row) => !cutoff.value || String(row.create_date || '') >= cutoff.value)
);
const windowText = computed(() => {
  const start = cutoff.value || summaryRow.value.win_start || '';
  const end = anchorText.value;
  return (start || '起') + ' 至 ' + (end || '今')
});
const ratePercent = computed(() => {
  const signed = winRows.value.filter((row) => row.sign_date).length;
  const ontime = winRows.value.filter((row) => row.sign_date && Number(row.delay_days) <= 0).length;
  if (!signed) return 0
  return Math.round((ontime / signed) * 1000) / 10
});
const rateText = computed(() => {
  const signed = winRows.value.filter((row) => row.sign_date).length;
  if (!signed) return '—'
  return ratePercent.value.toFixed(1) + '%'
});
const verdictLine = computed(() => {
  const rows = winRows.value;
  const signed = rows.filter((row) => row.sign_date).length;
  const ontime = rows.filter((row) => row.sign_date && Number(row.delay_days) <= 0).length;
  const late = rows.filter((row) => row.sign_date && Number(row.delay_days) > 0).length;
  return '窗口内 ' + rows.length + ' 张配送单，已签收 ' + signed + ' 张，其中准时 ' + ontime + ' 张、迟到 ' + late + ' 张'
});
const kpiCards = computed(() => {
  const rows = winRows.value;
  const of = (label) => rows.filter((row) => row.status_label === label).length;
  const abnormal = rows.filter((row) => row.abnormal_label).length;
  const signed = rows.filter((row) => row.sign_date).length;
  const total = rows.length || 1;
  const pct = (n) => Math.round((n / total) * 100) + '% 占比';
  return [
    { key: 'wait', label: '待配送', value: of('待配送'), sub: pct(of('待配送')) },
    { key: 'during', label: '配送中', value: of('配送中'), sub: pct(of('配送中')) },
    { key: 'signed', label: '已签收', value: of('已签收'), sub: '有签收记录 ' + signed + ' 张' },
    { key: 'abnormal', label: '异常签收', value: abnormal, sub: '异常结构见环图' }
  ]
});
const carrierTabs = computed(() =>
  CARRIERS.map((c) => ({
    key: c.key,
    label: c.label,
    count: c.key === 'all' ? winRows.value.length : winRows.value.filter((row) => String(row.carrier_id) === c.key).length
  }))
);
const activeCarrierLabel = computed(() => (CARRIERS.find((c) => c.key === activeCarrier.value) || CARRIERS[0]).label);
const carrierRows = computed(() =>
  activeCarrier.value === 'all'
    ? winRows.value
    : winRows.value.filter((row) => String(row.carrier_id) === activeCarrier.value)
);
const baseRows = computed(() =>
  driverFilter.value ? carrierRows.value.filter((row) => (row.driver_name || '—') === driverFilter.value) : carrierRows.value
);
const dualRows = computed(() =>
  abnormalFilter.value ? baseRows.value.filter((row) => row.abnormal_label === abnormalFilter.value) : baseRows.value
);
const diffRows = computed(() => {
  const rows = diffSource.value.filter((row) => !cutoff.value || String(row.create_date || '') >= cutoff.value);
  return rows.filter((row) => {
    if (activeCarrier.value !== 'all' && String(row.carrier_id) !== activeCarrier.value) return false
    if (driverFilter.value && (row.driver_name || '—') !== driverFilter.value) return false
    if (abnormalFilter.value && row.abnormal_label !== abnormalFilter.value) return false
    return true
  })
});
const pagedDiff = computed(() => diffRows.value.slice((page.value - 1) * pageSize, page.value * pageSize));
const abnormalChips = computed(() => {
  const result = [{ key: '', label: '全部异常', count: baseRows.value.filter((row) => row.abnormal_label).length }]
  ;['数量短少', '包装破损', '质量异议'].forEach((label) => {
    result.push({ key: label, label: label, count: baseRows.value.filter((row) => row.abnormal_label === label).length });
  });
  return result
});
const ringData = computed(() => {
  const map = {};
  baseRows.value.forEach((row) => {
    if (!row.abnormal_label) return
    map[row.abnormal_label] = (map[row.abnormal_label] || 0) + 1;
  });
  return Object.keys(map).map((name) => ({ name: name, value: map[name], color: ABNORMAL_COLORS[name] || '#1B5FA8' }))
});
const barData = computed(() =>
  CARRIERS.filter((c) => c.key !== 'all').map((c) => ({
    name: c.label,
    value: winRows.value.filter((row) => String(row.carrier_id) === c.key).length
  }))
);
const rankData = computed(() => {
  const map = {};
  carrierRows.value.forEach((row) => {
    const name = row.driver_name || '—';
    if (name === '—') return
    if (!map[name]) map[name] = { name: name, total: 0, late: 0, ontime: 0, signed: 0 };
    map[name].total += 1;
    if (row.sign_date) {
      map[name].signed += 1;
      if (Number(row.delay_days) > 0) map[name].late += 1;
      else map[name].ontime += 1;
    }
  });
  const list = Object.keys(map).map((name) => {
    const one = map[name];
    return {
      name: name,
      total: one.total,
      late: one.late,
      rate: one.signed ? Math.round((one.ontime / one.signed) * 1000) / 10 : 0,
      percent: 0
    }
  });
  const maxLate = list.reduce((acc, one) => Math.max(acc, one.late), 0) || 1;
  list.forEach((one) => {
    one.percent = Math.max(8, Math.round((one.late / maxLate) * 100));
  });
  return list.sort((a, b) => b.late - a.late || b.total - a.total)
});
const exportRows = computed(() => {
  const rows = exportSource.value.filter((row) => !cutoff.value || String(row.create_date || '') >= cutoff.value);
  return rows.filter((row) => {
    if (activeCarrier.value !== 'all' && String(row.carrier_id) !== activeCarrier.value) return false
    if (driverFilter.value && (row.driver_name || '—') !== driverFilter.value) return false
    if (abnormalFilter.value && row.abnormal_label !== abnormalFilter.value) return false
    return true
  })
});
const exportPreview = computed(() => exportRows.value.slice(0, 8));
const drillSigns = computed(() => {
  if (!drillRow.value) return []
  return signRows.value.filter((row) => String(row.delivery_id) === String(drillRow.value.delivery_id))
});

const isLate = (row) => Boolean(row.sign_date) && Number(row.delay_days) > 0;
const statusKey = (row) => {
  if (row.status_label === '已签收') return 'ok'
  if (row.status_label === '配送中') return 'run'
  return 'wait'
};
const delayText = (row) => {
  if (!row.sign_date) return '未签收'
  const days = Number(row.delay_days);
  if (!Number.isFinite(days)) return '签收'
  if (days > 0) return '迟到 ' + days + ' 天'
  if (days < 0) return '提前 ' + Math.abs(days) + ' 天'
  return '准时'
};
const delayClass = (row) => {
  if (!row.sign_date) return 'is-miss-text'
  return Number(row.delay_days) > 0 ? 'is-late-text' : 'is-ok-text'
};

const pickRow = (row) => {
  activeRow.value = activeRow.value === row.delivery_id ? '' : row.delivery_id;
};
const switchPeriod = (key) => {
  period.value = key;
  page.value = 1;
  abnormalFilter.value = '';
};
const onCarrierChange = () => {
  page.value = 1;
  abnormalFilter.value = '';
  driverFilter.value = '';
  activeRow.value = '';
};
const toggleAbnormal = (name) => {
  abnormalFilter.value = abnormalFilter.value === name ? '' : name;
  page.value = 1;
};
const toggleDriver = (name) => {
  driverFilter.value = driverFilter.value === name ? '' : name;
  page.value = 1;
};
const clearFilters = () => {
  abnormalFilter.value = '';
  driverFilter.value = '';
  activeCarrier.value = 'all';
  period.value = 'all';
  page.value = 1;
};
const openDrill = (row) => {
  drillRow.value = row;
  drillVisible.value = true;
};
const openExport = () => {
  if (!exportRows.value.length) {
    ElMessage.warning('当前筛选下没有可导出的差异行');
    return
  }
  exportVisible.value = true;
};
const downloadCsv = () => {
  const header = ['配送单号', '客户', '承诺日', '签收日', '延误天数', '异常类型', '司机'];
  const lines = exportRows.value.map((row) =>
    [row.delivery_no, row.customer_name, row.promise_date || '', row.sign_date || '未签收', row.sign_date ? row.delay_days : '', row.abnormal_label || '无异常', row.driver_name || '—']
      .map((cell) => '"' + String(cell === null || cell === undefined ? '' : cell).replace(/"/g, '""') + '"')
      .join(',')
  );
  const csv = '\ufeff' + [header.join(','), ...lines].join('\r\n');
  const name = '出库配送履约_' + activeCarrierLabel.value + '_' + periodLabel.value + '.csv';
  if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
    window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
  } else {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = name;
    link.click();
    URL.revokeObjectURL(link.href);
  }
  exportVisible.value = false;
  ElMessage.success('已导出 ' + exportRows.value.length + ' 行');
};

const renderCharts = () => {
  if (ringRef.value) {
    if (!ringChart) ringChart = echarts.init(ringRef.value);
    const data = ringData.value.map((one) => ({ name: one.name, value: one.value, itemStyle: { color: one.color } }));
    ringChart.setOption({
      tooltip: { trigger: 'item', formatter: '{b}：{c} 单（{d}%）' },
      legend: { show: false },
      series: [{
        type: 'pie',
        radius: ['52%', '76%'],
        center: ['50%', '52%'],
        avoidLabelOverlap: true,
        label: { show: true, formatter: '{b}\n{c}单', fontSize: 11, color: '#0B2A52' },
        labelLine: { length: 8, length2: 8 },
        data: data.length ? data : [{ name: '无异常', value: 0, itemStyle: { color: '#B9C4D4' } }]
      }]
    }, true);
    ringChart.off('click');
    ringChart.on('click', (params) => {
      if (params && params.name && params.name !== '无异常') toggleAbnormal(params.name);
    });
  }
  if (barRef.value) {
    if (!barChart) barChart = echarts.init(barRef.value);
    barChart.setOption({
      grid: { left: 92, right: 24, top: 16, bottom: 24 },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: { type: 'value', splitLine: { lineStyle: { color: '#E3ECF7' } }, axisLabel: { color: '#5B6B82' } },
      yAxis: { type: 'category', data: barData.value.map((one) => one.name), axisLabel: { color: '#0B2A52', fontSize: 12 } },
      series: [{
        type: 'bar',
        barWidth: 16,
        itemStyle: { borderRadius: [0, 8, 8, 0], color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
          { offset: 0, color: '#7FB6E8' },
          { offset: 1, color: '#1B5FA8' }
        ]) },
        label: { show: true, position: 'right', formatter: '{c} 单', color: '#0B2A52', fontSize: 11 },
        data: barData.value.map((one) => one.value)
      }]
    }, true);
  }
};
const resizeCharts = () => {
  if (ringChart) ringChart.resize();
  if (barChart) barChart.resize();
};

const reload = async () => {
  loading.value = true;
  error.value = '';
  const mine = ++seq;
  try {
    const [sum, cmp, dif, sig, exp] = await Promise.all([
      call(SVC.summary, { page: 1, perPage: 10 }),
      call(SVC.compare, { page: 1, perPage: 500 }),
      call(SVC.diff, { page: 1, perPage: 500 }),
      call(SVC.sign, { page: 1, perPage: 500 }),
      call(SVC.exportRows, { page: 1, perPage: 500 })
    ]);
    if (mine !== seq) return
    summaryRow.value = pickRows(sum)[0] || {};
    compareRows.value = pickRows(cmp);
    diffSource.value = pickRows(dif);
    signRows.value = pickRows(sig);
    exportSource.value = pickRows(exp);
    page.value = 1;
    await nextTick();
    renderCharts();
  } catch (err) {
    if (mine !== seq) return
    error.value = '数据加载失败：' + ((err && err.message) || '服务异常');
  } finally {
    if (mine === seq) loading.value = false;
  }
};

watch([ringData, barData], () => {
  nextTick(renderCharts);
});
watch(activeCarrier, () => {
  nextTick(renderCharts);
});
watch(diffRows, () => {
  const maxPage = Math.max(1, Math.ceil(diffRows.value.length / pageSize));
  if (page.value > maxPage) page.value = maxPage;
});

onMounted(() => {
  reload();
  window.addEventListener('resize', resizeCharts);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (ringChart) ringChart.dispose();
  if (barChart) barChart.dispose();
  ringChart = null;
  barChart = null;
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(periods, (p) => {
          return createElementVNode("button", {
            key: p.key,
            type: "button",
            class: normalizeClass(["dlv-chip", { 'is-on': period.value === p.key }]),
            onClick: $event => (switchPeriod(p.key))
          }, toDisplayString(p.label), 11, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, "窗口 " + toDisplayString(windowText.value), 1),
        createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(anchorText.value), 1),
        createElementVNode("button", {
          type: "button",
          class: "dlv-btn dlv-btn--ghost",
          disabled: loading.value,
          onClick: reload
        }, toDisplayString(loading.value ? '取数中' : '刷新'), 9, _hoisted_8)
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
        return (openBlock(), createElementBlock("div", {
          key: card.key,
          class: normalizeClass(["dlv-card", 'dlv-card--' + card.key])
        }, [
          createElementVNode("span", _hoisted_10, toDisplayString(card.label), 1),
          createElementVNode("strong", _hoisted_11, toDisplayString(card.value), 1),
          createElementVNode("span", _hoisted_12, toDisplayString(card.sub), 1)
        ], 2))
      }), 128)),
      createElementVNode("div", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "dlv-verdict__title" }, "履约结论", -1)),
          createElementVNode("strong", _hoisted_15, toDisplayString(rateText.value), 1)
        ]),
        createElementVNode("p", _hoisted_16, toDisplayString(verdictLine.value), 1),
        createElementVNode("div", _hoisted_17, [
          createElementVNode("i", {
            class: "dlv-rate__fill",
            style: normalizeStyle({ width: ratePercent.value + '%' })
          }, null, 4)
        ]),
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "dlv-verdict__foot" }, "准入口径：按时签收单数 ÷ 有签收记录单数", -1))
      ])
    ]),
    createElementVNode("div", _hoisted_18, [
      createVNode(_component_el_tabs, {
        modelValue: activeCarrier.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeCarrier).value = $event)),
        class: "dlv-tabs__bar",
        onTabChange: onCarrierChange
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(carrierTabs.value, (t) => {
            return (openBlock(), createBlock(_component_el_tab_pane, {
              key: t.key,
              name: t.key,
              label: t.label + ' ' + t.count
            }, null, 8, ["name", "label"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    (error.value)
      ? (openBlock(), createElementBlock("div", _hoisted_19, [
          createElementVNode("span", null, toDisplayString(error.value), 1),
          createElementVNode("button", {
            type: "button",
            class: "dlv-btn",
            onClick: reload
          }, "重试")
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        createElementVNode("div", _hoisted_22, [
          _cache[10] || (_cache[10] = createElementVNode("span", null, "承诺送达（销售订单交货日）", -1)),
          createElementVNode("em", null, toDisplayString(dualRows.value.length) + " 单", 1)
        ]),
        createElementVNode("div", _hoisted_23, [
          (!dualRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                _cache[11] || (_cache[11] = createElementVNode("span", null, "该承运方式在当前窗口没有配送单", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "dlv-btn dlv-btn--ghost",
                  onClick: clearFilters
                }, "清除筛选")
              ]))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(dualRows.value, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: 'p-' + row.delivery_id,
              type: "button",
              class: normalizeClass(["dlv-row", { 'is-active': activeRow.value === row.delivery_id, 'is-late': isLate(row) }]),
              onClick: $event => (pickRow(row))
            }, [
              createElementVNode("span", _hoisted_26, toDisplayString(row.delivery_no), 1),
              createElementVNode("span", {
                class: "dlv-row__cust",
                title: row.customer_name
              }, toDisplayString(row.customer_name), 9, _hoisted_27),
              createElementVNode("span", _hoisted_28, toDisplayString(row.promise_date || '未登记交期'), 1),
              createElementVNode("span", {
                class: normalizeClass(["dlv-tag", 'st-' + statusKey(row)])
              }, toDisplayString(row.status_label), 3)
            ], 10, _hoisted_25))
          }), 128))
        ])
      ]),
      createElementVNode("div", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          _cache[12] || (_cache[12] = createElementVNode("span", null, "实际签收（回单签收时间）", -1)),
          createElementVNode("em", null, toDisplayString(dualRows.value.length) + " 单", 1)
        ]),
        createElementVNode("div", _hoisted_31, [
          (!dualRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                _cache[13] || (_cache[13] = createElementVNode("span", null, "该承运方式在当前窗口没有签收记录", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "dlv-btn dlv-btn--ghost",
                  onClick: clearFilters
                }, "清除筛选")
              ]))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(dualRows.value, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: 'a-' + row.delivery_id,
              type: "button",
              class: normalizeClass(["dlv-row", { 'is-active': activeRow.value === row.delivery_id, 'is-late': isLate(row), 'is-miss': !row.sign_date }]),
              onClick: $event => (pickRow(row))
            }, [
              createElementVNode("span", _hoisted_34, toDisplayString(row.sign_date || '未签收'), 1),
              createElementVNode("span", {
                class: normalizeClass(["dlv-row__delay", delayClass(row)])
              }, toDisplayString(delayText(row)), 3),
              createElementVNode("span", _hoisted_35, toDisplayString(row.driver_name || '—'), 1),
              createElementVNode("span", {
                class: normalizeClass(["dlv-tag", row.abnormal_label ? 'st-abnormal' : 'st-ok'])
              }, toDisplayString(row.abnormal_label || '无异常'), 3)
            ], 10, _hoisted_33))
          }), 128))
        ])
      ])
    ]),
    createElementVNode("div", _hoisted_36, [
      createElementVNode("div", _hoisted_37, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "dlv-panel__title" }, "履约差异清单", -1)),
        createElementVNode("div", _hoisted_38, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(abnormalChips.value, (a) => {
            return (openBlock(), createElementBlock("button", {
              key: 'a-' + a.key,
              type: "button",
              class: normalizeClass(["dlv-chip dlv-chip--sm", { 'is-on': abnormalFilter.value === a.key }]),
              onClick: $event => (toggleAbnormal(a.key))
            }, [
              createTextVNode(toDisplayString(a.label), 1),
              createElementVNode("em", null, toDisplayString(a.count), 1)
            ], 10, _hoisted_39))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_40, [
          (driverFilter.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: "dlv-pill",
                onClick: _cache[1] || (_cache[1] = $event => (driverFilter.value = ''))
              }, [
                createTextVNode(" 司机：" + toDisplayString(driverFilter.value) + " ", 1),
                _cache[14] || (_cache[14] = createElementVNode("i", null, "×", -1))
              ]))
            : createCommentVNode("", true),
          createElementVNode("button", {
            type: "button",
            class: "dlv-btn",
            onClick: openExport
          }, "导出 CSV")
        ])
      ]),
      (loading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[16] || (_cache[16] = [
            createElementVNode("span", null, "正在取数…", -1)
          ]))]))
        : (openBlock(), createBlock(_component_el_table, {
            key: 1,
            data: pagedDiff.value,
            size: "small",
            class: "dlv-table",
            "empty-text": "当前筛选下没有差异行",
            onRowClick: openDrill
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "delivery_no",
                label: "配送单号",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "customer_name",
                label: "客户",
                "min-width": "130",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "carrier_label",
                label: "承运方式",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                prop: "promise_date",
                label: "承诺日",
                width: "110"
              }),
              createVNode(_component_el_table_column, {
                label: "签收日",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.sign_date || '未签收'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "延误",
                width: "106"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(delayClass(row))
                  }, toDisplayString(delayText(row)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "异常类型",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.abnormal_label || '无异常'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "司机",
                width: "96"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.driver_name || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "92"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("button", {
                    type: "button",
                    class: "dlv-link",
                    onClick: withModifiers($event => (openDrill(row)), ["stop"])
                  }, "看回单", 8, _hoisted_42)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])),
      createElementVNode("div", _hoisted_43, [
        createElementVNode("span", _hoisted_44, "过滤后 " + toDisplayString(diffRows.value.length) + " 行，共 " + toDisplayString(compareCount.value) + " 张配送单", 1),
        createVNode(_component_el_pagination, {
          "current-page": page.value,
          "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((page).value = $event)),
          "page-size": pageSize,
          total: diffRows.value.length,
          layout: "prev, pager, next",
          background: "",
          small: ""
        }, null, 8, ["current-page", "total"])
      ])
    ]),
    createElementVNode("div", _hoisted_45, [
      createElementVNode("div", _hoisted_46, [
        _cache[17] || (_cache[17] = createElementVNode("div", { class: "dlv-panel__hd" }, [
          createElementVNode("span", { class: "dlv-panel__title" }, "异常结构（点扇区反向过滤差异表）")
        ], -1)),
        createElementVNode("div", {
          ref_key: "ringRef",
          ref: ringRef,
          class: "dlv-chart"
        }, null, 512),
        createElementVNode("div", _hoisted_47, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ringData.value, (seg) => {
            return (openBlock(), createElementBlock("button", {
              key: 'r-' + seg.name,
              type: "button",
              class: normalizeClass(["dlv-legend__item", { 'is-on': abnormalFilter.value === seg.name }]),
              onClick: $event => (toggleAbnormal(seg.name))
            }, [
              createElementVNode("i", {
                style: normalizeStyle({ background: seg.color })
              }, null, 4),
              createTextVNode(toDisplayString(seg.name) + " " + toDisplayString(seg.value), 1)
            ], 10, _hoisted_48))
          }), 128))
        ])
      ]),
      createElementVNode("div", _hoisted_49, [
        _cache[18] || (_cache[18] = createElementVNode("div", { class: "dlv-panel__hd" }, [
          createElementVNode("span", { class: "dlv-panel__title" }, "承运方式单量（窗口内交叉对照）")
        ], -1)),
        createElementVNode("div", {
          ref_key: "barRef",
          ref: barRef,
          class: "dlv-chart"
        }, null, 512)
      ]),
      createElementVNode("div", _hoisted_50, [
        createElementVNode("div", _hoisted_51, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "dlv-panel__title" }, "司机履约排行（点一条筛双栏）", -1)),
          createElementVNode("em", _hoisted_52, toDisplayString(rankData.value.length) + " 名司机", 1)
        ]),
        (!rankData.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_53, [...(_cache[20] || (_cache[20] = [
              createElementVNode("span", null, "该承运方式下没有可排行的司机", -1)
            ]))]))
          : (openBlock(), createElementBlock("ol", _hoisted_54, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(rankData.value, (d, i) => {
                return (openBlock(), createElementBlock("li", {
                  key: 'd-' + d.name,
                  class: normalizeClass(["dlv-rank__item", { 'is-on': driverFilter.value === d.name }]),
                  onClick: $event => (toggleDriver(d.name))
                }, [
                  createElementVNode("span", _hoisted_56, toDisplayString(i + 1), 1),
                  createElementVNode("span", _hoisted_57, toDisplayString(d.name), 1),
                  createElementVNode("span", _hoisted_58, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: d.percent + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("span", _hoisted_59, toDisplayString(d.late) + " 单延误", 1),
                  createElementVNode("span", _hoisted_60, toDisplayString(d.rate) + "%", 1)
                ], 10, _hoisted_55))
              }), 128))
            ]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: drillVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((drillVisible).value = $event)),
      title: "签收记录下钻",
      width: "960px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dlv-btn dlv-btn--ghost",
          onClick: _cache[4] || (_cache[4] = $event => (drillVisible.value = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (drillRow.value)
          ? (openBlock(), createElementBlock("div", _hoisted_61, [
              createVNode(_component_el_descriptions, {
                column: 4,
                size: "small",
                border: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "配送单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drillRow.value.delivery_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "客户" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drillRow.value.customer_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "承诺日" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drillRow.value.promise_date || '未登记交期'), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "承运方式" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(drillRow.value.carrier_label), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              (!drillSigns.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_62, [
                    _cache[21] || (_cache[21] = createElementVNode("span", null, "该配送单还没有签收记录", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "dlv-btn dlv-btn--ghost",
                      onClick: _cache[3] || (_cache[3] = $event => (drillVisible.value = false))
                    }, "关闭")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 1,
                    data: drillSigns.value,
                    size: "small",
                    border: "",
                    class: "dlv-table"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "sign_user",
                        label: "签收人",
                        width: "110"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "sign_time",
                        label: "签收时间",
                        width: "160"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "promise_date",
                        label: "承诺日",
                        width: "120"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "sign_qty",
                        label: "签收数量",
                        width: "110"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "异常类型",
                        "min-width": "120"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.abnormal_label || '无异常'), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])),
              createElementVNode("p", _hoisted_63, "共 " + toDisplayString(drillSigns.value.length) + " 条签收记录；同一配送单多次签收时，双栏与延误按最后一次签收口径。", 1)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((exportVisible).value = $event)),
      title: "导出预览",
      width: "820px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dlv-btn dlv-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (exportVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "dlv-btn",
          disabled: !exportRows.value.length,
          onClick: downloadCsv
        }, "下载 CSV", 8, _hoisted_65)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_64, " 当前页签「" + toDisplayString(activeCarrierLabel.value) + "」、统计周期「" + toDisplayString(periodLabel.value) + "」、异常过滤「" + toDisplayString(abnormalFilter.value || '全部') + "」： 共 " + toDisplayString(exportRows.value.length) + " 行，7 列（配送单号/客户/承诺日/签收日/延误天数/异常类型/司机）。 ", 1),
        createVNode(_component_el_table, {
          data: exportPreview.value,
          size: "small",
          border: "",
          class: "dlv-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "delivery_no",
              label: "配送单号",
              width: "140"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "promise_date",
              label: "承诺日",
              width: "106"
            }),
            createVNode(_component_el_table_column, {
              prop: "sign_date",
              label: "签收日",
              width: "106"
            }),
            createVNode(_component_el_table_column, {
              prop: "delay_days",
              label: "延误天数",
              width: "96"
            }),
            createVNode(_component_el_table_column, {
              prop: "abnormal_label",
              label: "异常类型",
              width: "104"
            }),
            createVNode(_component_el_table_column, {
              prop: "driver_name",
              label: "司机",
              width: "92"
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

export { _sfc_main as Page, _sfc_main as default };
