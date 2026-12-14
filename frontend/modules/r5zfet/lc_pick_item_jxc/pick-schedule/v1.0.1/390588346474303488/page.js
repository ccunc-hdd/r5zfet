const { ref, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createVNode, withModifiers, createStaticVNode, normalizeStyle, withCtx, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ps",
  "data-page-archetype": "A8"
};
const _hoisted_2 = { class: "ps-top" };
const _hoisted_3 = { class: "ps-top__row" };
const _hoisted_4 = { class: "ps-seg" };
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "ps-counters" };
const _hoisted_7 = { class: "ps-meta" };
const _hoisted_8 = { class: "ps-meta__item" };
const _hoisted_9 = { class: "ps-meta__item" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = {
  key: 0,
  class: "ps-state ps-state--error"
};
const _hoisted_12 = { class: "ps-body" };
const _hoisted_13 = { class: "ps-queue" };
const _hoisted_14 = { class: "ps-queue__hd" };
const _hoisted_15 = { class: "ps-queue__num" };
const _hoisted_16 = { class: "ps-queue__scroll" };
const _hoisted_17 = {
  key: 0,
  class: "ps-state"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "ps-qrow__main" };
const _hoisted_20 = { class: "ps-qrow__no" };
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "ps-qrow__meta" };
const _hoisted_23 = { class: "ps-qrow__time" };
const _hoisted_24 = { class: "ps-queue__pager" };
const _hoisted_25 = { class: "ps-queue__ft" };
const _hoisted_26 = { class: "ps-queue__picked" };
const _hoisted_27 = ["disabled"];
const _hoisted_28 = { class: "ps-gantt" };
const _hoisted_29 = { class: "ps-gantt__hd" };
const _hoisted_30 = { class: "ps-gantt__num" };
const _hoisted_31 = { class: "ps-axis" };
const _hoisted_32 = {
  key: 0,
  class: "ps-state"
};
const _hoisted_33 = {
  key: 1,
  class: "ps-state"
};
const _hoisted_34 = ["title"];
const _hoisted_35 = { class: "ps-lane__track" };
const _hoisted_36 = ["title", "onMousedown", "onClick"];
const _hoisted_37 = { class: "ps-bar__txt" };
const _hoisted_38 = { class: "ps-detail" };
const _hoisted_39 = { class: "ps-detail__hd" };
const _hoisted_40 = { class: "ps-detail__num" };
const _hoisted_41 = {
  key: 0,
  class: "ps-state"
};
const _hoisted_42 = { class: "ps-detail__head" };
const _hoisted_43 = { class: "ps-detail__line" };
const _hoisted_44 = { class: "ps-detail__cust" };
const _hoisted_45 = { class: "ps-detail__dates" };
const _hoisted_46 = { class: "ps-detail__scroll" };
const _hoisted_47 = {
  key: 0,
  class: "ps-state"
};
const _hoisted_48 = {
  key: 1,
  class: "ps-table"
};
const _hoisted_49 = ["title"];
const _hoisted_50 = { class: "ps-dialog__line" };
const _hoisted_51 = ["disabled"];
const ST_WAIT = '390579444349276160';
const ST_PICK = '390579444391219200';
const ST_OUT = '390579444428967936';
const ST_VOID = '390579444466716672';
const DAY = 86400000;
const HOUR = 3600000;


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
  gantt: '/api/lc/data-service/pick_schedule_gantt',
  items: '/api/lc/data-service/pick_schedule_items',
  summary: '/api/lc/data-service/pick_schedule_summary'
};

const windows = [
  { key: 'day', label: '日（7 天）', days: 7 },
  { key: 'week', label: '周（28 天）', days: 28 },
  { key: 'month', label: '月（近 6 个月）', days: 180 }
];

const apiUrl = (path) =>
  typeof window.__HC_API_URL__ === 'function'
    ? window.__HC_API_URL__(path)
    : ((window.__HC_BASE_API__ || '') || '') + path;
const call = async (path, body) => {
  const res = await request({ url: apiUrl(path), method: 'post', data: body || {} });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '接口异常')
  return res && res.data !== undefined ? res.data : res
};
const rowsOf = (payload) => {
  if (Array.isArray(payload)) return payload
  if (payload && Array.isArray(payload.rows)) return payload.rows
  if (payload && payload.data && Array.isArray(payload.data.rows)) return payload.data.rows
  return []
};
const putRow = async (id, data) => {
  const res = await request({
    url: apiUrl('/lowCode/data/lc_pick_order_jxc/' + id),
    method: 'put',
    data
  });
  if (res && res.code !== undefined && res.code !== 200) throw new Error(res.msg || '写入失败')
  return res
};

const loading = ref(false);
const error = ref('');
const submitting = ref(false);
const dispatchVisible = ref(false);
const win = ref('month');
const statusFilter = ref('');
const activeId = ref('');
const selected = ref([]);
const queuePage = ref(1);
const rows = ref([]);
const items = ref([]);
const summary = ref({});
const anchor = ref(new Date());
const dragId = ref('');

const dragDx = ref(0);
const lanesRef = ref(null);
let dragState = null;
let seq = 0;

const parseDT = (text) => {
  if (!text) return null
  const s = String(text).replace(' ', 'T');
  const d = new Date(s.length <= 10 ? s + 'T00:00:00' : s);
  return isNaN(d.getTime()) ? null : d
};
const pad2 = (n) => String(n).padStart(2, '0');
const fmtDT = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':00';
const fmtD = (d) => (d.getMonth() + 1) + '/' + d.getDate();
const shortTime = (t) => String(t || '').slice(5, 16);
const num = (v) => (v === null || v === undefined || v === '' ? '—' : Number(v).toFixed(0));
const money = (v) => (v === null || v === undefined || v === '' ? '—' : Number(v).toFixed(2));

const statusKey = (id) => {
  if (id === ST_WAIT) return 'wait'
  if (id === ST_PICK) return 'picking'
  if (id === ST_OUT) return 'out'
  if (id === ST_VOID) return 'void'
  return 'void'
};

const anchorDate = computed(() => {
  const a = parseDT(summary.value.anchor_time) || parseDT(summary.value.max_pick_time);
  return a || anchor.value
});
const winDays = computed(() => (windows.find((w) => w.key === win.value) || windows[2]).days);
const winRange = computed(() => {
  const end = new Date(anchorDate.value.getTime());
  end.setHours(23, 59, 59, 0);
  const start = new Date(end.getTime() - winDays.value * DAY);
  return { start, end }
});
const winText = computed(() => {
  const { start, end } = winRange.value;
  return (start.getMonth() + 1) + '/' + start.getDate() + ' 至 ' + (end.getMonth() + 1) + '/' + end.getDate()
});
const anchorText = computed(() => {
  const t = summary.value.anchor_time;
  return t ? String(t).slice(0, 16).replace('T', ' ') : '取数中'
});

const waitCount = computed(() => rows.value.filter((r) => r.pick_status_id === ST_WAIT).length);
const pickingCount = computed(() => rows.value.filter((r) => r.pick_status_id === ST_PICK).length);
const queueRows = computed(() =>
  rows.value
    .filter((r) => r.pick_status_id === ST_WAIT || r.pick_status_id === ST_PICK)
    .sort((a, b) => String(a.pick_time || '').localeCompare(String(b.pick_time || '')))
);

const inWindow = (row) => {
  const t = parseDT(row.pick_time);
  if (!t) return false
  return t >= winRange.value.start && t <= winRange.value.end
};
const visibleRows = computed(() => {
  const list = rows.value.filter((r) => r.pick_status_id !== ST_VOID && inWindow(r));
  if (statusFilter.value === 'wait') return list.filter((r) => r.pick_status_id === ST_WAIT)
  if (statusFilter.value === 'picking') return list.filter((r) => r.pick_status_id === ST_PICK)
  return list
});

const conflictIds = computed(() => {
  const set = new Set();
  const active = rows.value.filter(
    (r) => r.pick_status_id === ST_WAIT || r.pick_status_id === ST_PICK
  );
  for (let i = 0; i < active.length; i += 1) {
    const a = active[i];
    const ta = parseDT(a.pick_time);
    if (!ta) continue
    for (let j = i + 1; j < active.length; j += 1) {
      const b = active[j];
      if (a.picker_user !== b.picker_user) continue
      const tb = parseDT(b.pick_time);
      if (!tb) continue
      if (Math.abs(ta.getTime() - tb.getTime()) < 2 * HOUR) {
        set.add(a.pick_id);
        set.add(b.pick_id);
      }
    }
  }
  return set
});
const conflictCount = computed(() => conflictIds.value.size);

const lanes = computed(() => {
  const map = new Map();
  visibleRows.value.forEach((row) => {
    const key = row.picker_user || row.picker_name || 'unknown';
    if (!map.has(key)) map.set(key, { key, name: row.picker_name || '未指派', bars: [] });
    map.get(key).bars.push(row);
  });
  const list = Array.from(map.values());
  list.forEach((lane) => lane.bars.sort((a, b) => String(a.pick_time).localeCompare(String(b.pick_time))));
  return list
});

const ticks = computed(() => {
  const { start, end } = winRange.value;
  const span = end.getTime() - start.getTime();
  const out = [];
  for (let i = 0; i <= 6; i += 1) {
    const t = new Date(start.getTime() + (span * i) / 6);
    out.push({ key: i, left: Math.round((i / 6) * 1000) / 10, label: fmtD(t) });
  }
  return out
});

const barStyle = (bar) => {
  const { start, end } = winRange.value;
  const t = parseDT(bar.pick_time);
  const span = end.getTime() - start.getTime();
  const left = t ? ((t.getTime() - start.getTime()) / span) * 100 : 0;
  const width = (2 * HOUR / span) * 100;
  const style = { left: Math.max(0, left) + '%', width: Math.max(width, 1.6) + '%' };
  if (dragId.value === bar.pick_id) style.transform = 'translateX(' + dragDx.value + 'px)';
  return style
};

const activeOrder = computed(() => rows.value.find((r) => r.pick_id === activeId.value) || null);
const sortedOrders = computed(() =>
  rows.value
    .slice()
    .sort((a, b) => String(a.pick_time || '').localeCompare(String(b.pick_time || '')) || String(a.pick_id).localeCompare(String(b.pick_id)))
);
const orderIndex = computed(() => sortedOrders.value.findIndex((r) => r.pick_id === activeId.value));
const detailRows = computed(() => {
  const i = orderIndex.value;
  if (i < 0) return []
  return items.value.slice(i * 2, i * 2 + 2)
});
const selectedRows = computed(() => rows.value.filter((r) => selected.value.includes(r.pick_id)));
const dispatchRows = computed(() => selectedRows.value);
const dispatchDisabled = computed(
  () => !dispatchRows.value.length || conflictCount.value > 0 || submitting.value || loading.value
);

const loadAll = async () => {
  loading.value = true;
  error.value = '';
  const mySeq = ++seq;
  try {
    const [ganttData, itemData, summaryData] = await Promise.all([
      call(SVC.gantt, { page: 1, perPage: 500 }),
      call(SVC.items, { page: 1, perPage: 500 }),
      call(SVC.summary, { page: 1, perPage: 10 })
    ]);
    if (mySeq !== seq) return
    rows.value = rowsOf(ganttData);
    items.value = rowsOf(itemData);
    const sumRows = rowsOf(summaryData);
    summary.value = sumRows[0] || {};
    if (!activeId.value && queueRows.value.length) activeId.value = queueRows.value[0].pick_id;
  } catch (err) {
    if (mySeq !== seq) return
    error.value = '取数失败：' + (err && err.message ? err.message : '接口异常');
  } finally {
    if (mySeq === seq) loading.value = false;
  }
};
const reload = () => loadAll();

const switchWin = (key) => {
  win.value = key;
};
const resetWindow = () => {
  win.value = 'month';
  statusFilter.value = '';
};
const locateToday = () => {
  anchor.value = new Date();
  win.value = 'day';
  ElMessage.success('已定位到今天（7 天窗口）');
};
const toggleStatus = (key) => {
  statusFilter.value = statusFilter.value === key ? '' : key;
};
const focusConflict = () => {
  if (!conflictCount.value) {
    ElMessage.info('当前没有时段冲突');
    return
  }
  activeId.value = Array.from(conflictIds.value)[0];
  ElMessage.warning('已定位到 ' + conflictCount.value + ' 条冲突批次，解除前不能下发');
};
const selectOrder = (row) => {
  activeId.value = row.pick_id;
};
const toggleSelect = (id) => {
  const i = selected.value.indexOf(id);
  if (i >= 0) selected.value.splice(i, 1);
  else selected.value.push(id);
};

const onBarClick = (bar) => {
  if (dragState && dragState.moved) return
  selectOrder(bar);
};

const startDrag = (evt, bar) => {
  if (bar.pick_status_id === ST_VOID) return
  const track = evt.currentTarget && evt.currentTarget.parentElement;
  if (!track) return
  dragState = { id: bar.pick_id, x0: evt.clientX, width: track.clientWidth, moved: false, bar };
  dragId.value = bar.pick_id;
  dragDx.value = 0;
  window.addEventListener('mousemove', onDrag);
  window.addEventListener('mouseup', endDrag);
  evt.preventDefault();
};
const onDrag = (evt) => {
  if (!dragState) return
  const dx = evt.clientX - dragState.x0;
  if (Math.abs(dx) > 3) dragState.moved = true;
  dragDx.value = dx;
};
const endDrag = async (evt) => {
  window.removeEventListener('mousemove', onDrag);
  window.removeEventListener('mouseup', endDrag);
  const st = dragState;
  dragState = null;
  dragId.value = '';
  dragDx.value = 0;
  if (!st || !st.moved) return
  const { start, end } = winRange.value;
  const spanHours = (end.getTime() - start.getTime()) / HOUR;
  const rawHours = ((evt.clientX - st.x0) / (st.width || 1)) * spanHours;
  const hours = Math.round(rawHours * 2) / 2;
  if (!hours) return
  const base = parseDT(st.bar.pick_time);
  if (!base) return
  const next = fmtDT(new Date(base.getTime() + hours * HOUR));
  try {
    await putRow(st.bar.pick_id, { pick_time: next });
    await loadAll();
    ElMessage.success(st.bar.pick_no + ' 已改期至 ' + next);
  } catch (err) {
    await loadAll();
    ElMessage.error('改期失败，已回退原时段：' + (err && err.message ? err.message : '接口异常'));
  }
};

const openDispatch = () => {
  if (conflictCount.value > 0) {
    ElMessage.warning('存在时段冲突，先解除冲突再下发');
    return
  }
  dispatchVisible.value = true;
};
const doDispatch = async () => {
  if (submitting.value) return
  submitting.value = true;
  let done = 0;
  let skipped = 0;
  try {
    for (const row of dispatchRows.value) {
      if (row.pick_status_id === ST_PICK) {
        skipped += 1;
        continue
      }
      if (row.pick_status_id !== ST_WAIT) {
        skipped += 1;
        continue
      }
      await putRow(row.pick_id, { pick_status: ST_PICK });
      done += 1;
    }
    dispatchVisible.value = false;
    selected.value = [];
    await loadAll();
    ElMessage.success('已下发 ' + done + ' 个批次，跳过 ' + skipped + ' 个');
  } catch (err) {
    dispatchVisible.value = false;
    await loadAll();
    ElMessage.error('下发失败：' + (err && err.message ? err.message : '接口异常'));
  } finally {
    submitting.value = false;
  }
};

onMounted(loadAll);
onBeforeUnmount(() => {
  window.removeEventListener('mousemove', onDrag);
  window.removeEventListener('mouseup', endDrag);
});

return (_ctx, _cache) => {
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          (openBlock(), createElementBlock(Fragment, null, renderList(windows, (w) => {
            return createElementVNode("button", {
              key: w.key,
              type: "button",
              class: normalizeClass(["ps-seg__btn", { 'is-on': win.value === w.key }]),
              onClick: $event => (switchWin(w.key))
            }, toDisplayString(w.label), 11, _hoisted_5)
          }), 64))
        ]),
        createElementVNode("button", {
          type: "button",
          class: "ps-btn ps-btn--ghost",
          onClick: locateToday
        }, "今日定位"),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["ps-count ps-count--wait", { 'is-on': statusFilter.value === 'wait' }]),
            onClick: _cache[0] || (_cache[0] = $event => (toggleStatus('wait')))
          }, "待拣 " + toDisplayString(waitCount.value), 3),
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["ps-count ps-count--picking", { 'is-on': statusFilter.value === 'picking' }]),
            onClick: _cache[1] || (_cache[1] = $event => (toggleStatus('picking')))
          }, "拣货中 " + toDisplayString(pickingCount.value), 3),
          createElementVNode("button", {
            type: "button",
            class: "ps-count ps-count--conflict",
            onClick: focusConflict
          }, " 冲突 " + toDisplayString(conflictCount.value), 1),
          (statusFilter.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "ps-count ps-count--all",
                onClick: _cache[2] || (_cache[2] = $event => (statusFilter.value = ''))
              }, " 全部恢复 "))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("span", _hoisted_8, "窗口 " + toDisplayString(winText.value), 1),
          createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(anchorText.value), 1),
          createElementVNode("button", {
            type: "button",
            class: "ps-btn",
            disabled: loading.value,
            onClick: reload
          }, toDisplayString(loading.value ? '取数中' : '刷新'), 9, _hoisted_10)
        ])
      ])
    ]),
    (error.value)
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("span", null, toDisplayString(error.value), 1),
          createElementVNode("button", {
            type: "button",
            class: "ps-btn ps-btn--ghost",
            onClick: reload
          }, "重试")
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("aside", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "ps-queue__title" }, "拣货批次队列", -1)),
          createElementVNode("em", _hoisted_15, toDisplayString(queueRows.value.length) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_16, [
          (!queueRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                _cache[9] || (_cache[9] = createElementVNode("span", null, "当前没有待拣或拣货中的批次", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "ps-btn ps-btn--ghost",
                  onClick: _cache[3] || (_cache[3] = $event => (statusFilter.value = ''))
                }, "清除筛选")
              ]))
            : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(queueRows.value, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: row.pick_id,
              type: "button",
              class: normalizeClass(["ps-qrow", { 'is-active': activeId.value === row.pick_id, 'is-conflict': conflictIds.value.has(row.pick_id) }]),
              onClick: $event => (selectOrder(row))
            }, [
              createVNode(_component_el_checkbox, {
                "model-value": selected.value.includes(row.pick_id),
                class: "ps-qrow__chk",
                onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"])),
                onChange: $event => (toggleSelect(row.pick_id))
              }, null, 8, ["model-value", "onChange"]),
              createElementVNode("span", _hoisted_19, [
                createElementVNode("span", _hoisted_20, toDisplayString(row.pick_no), 1),
                createElementVNode("span", {
                  class: "ps-qrow__cust",
                  title: row.customer_name
                }, toDisplayString(row.customer_name), 9, _hoisted_21)
              ]),
              createElementVNode("span", _hoisted_22, [
                createElementVNode("span", {
                  class: normalizeClass(["ps-tag", 'ps-tag--' + statusKey(row.pick_status_id)])
                }, toDisplayString(row.pick_status_label), 3),
                createElementVNode("span", _hoisted_23, toDisplayString(shortTime(row.pick_time)), 1)
              ])
            ], 10, _hoisted_18))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_24, [
          createVNode(_component_el_pagination, {
            "current-page": queuePage.value,
            "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((queuePage).value = $event)),
            "page-size": 20,
            total: queueRows.value.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "total"])
        ]),
        createElementVNode("div", _hoisted_25, [
          createElementVNode("span", _hoisted_26, "已选 " + toDisplayString(selectedRows.value.length) + " 批", 1),
          createElementVNode("button", {
            type: "button",
            class: "ps-btn ps-btn--primary",
            disabled: dispatchDisabled.value,
            onClick: openDispatch
          }, " 下发排程 ", 8, _hoisted_27)
        ])
      ]),
      createElementVNode("section", _hoisted_28, [
        createElementVNode("div", _hoisted_29, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "ps-gantt__title" }, "拣货时段排程", -1)),
          createElementVNode("em", _hoisted_30, toDisplayString(visibleRows.value.length) + " 条 / " + toDisplayString(lanes.value.length) + " 位拣货人", 1),
          _cache[11] || (_cache[11] = createStaticVNode("<div class=\"ps-legend\" data-v-66ec7ba1><span class=\"ps-legend__i ps-legend__i--wait\" data-v-66ec7ba1>待拣货</span><span class=\"ps-legend__i ps-legend__i--picking\" data-v-66ec7ba1>拣货中</span><span class=\"ps-legend__i ps-legend__i--out\" data-v-66ec7ba1>已出库</span><span class=\"ps-legend__i ps-legend__i--conflict\" data-v-66ec7ba1>时段冲突</span></div>", 1))
        ]),
        createElementVNode("div", _hoisted_31, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ticks.value, (t) => {
            return (openBlock(), createElementBlock("span", {
              key: t.key,
              class: "ps-axis__t",
              style: normalizeStyle({ left: t.left + '%' })
            }, toDisplayString(t.label), 5))
          }), 128))
        ]),
        createElementVNode("div", {
          ref_key: "lanesRef",
          ref: lanesRef,
          class: "ps-lanes"
        }, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[12] || (_cache[12] = [
                createElementVNode("span", null, "正在取数…", -1)
              ]))]))
            : (!lanes.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  _cache[13] || (_cache[13] = createElementVNode("span", null, "当前窗口内没有可排程的拣货单", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "ps-btn ps-btn--ghost",
                    onClick: resetWindow
                  }, "回到全窗口")
                ]))
              : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(lanes.value, (lane) => {
            return (openBlock(), createElementBlock("div", {
              key: lane.key,
              class: "ps-lane"
            }, [
              createElementVNode("div", {
                class: "ps-lane__name",
                title: lane.name
              }, toDisplayString(lane.name), 9, _hoisted_34),
              createElementVNode("div", _hoisted_35, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(ticks.value, (t) => {
                  return (openBlock(), createElementBlock("i", {
                    key: 'g-' + t.key,
                    class: "ps-lane__grid",
                    style: normalizeStyle({ left: t.left + '%' })
                  }, null, 4))
                }), 128)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(lane.bars, (bar) => {
                  return (openBlock(), createElementBlock("button", {
                    key: bar.pick_id,
                    type: "button",
                    class: normalizeClass(["ps-bar", [
                  'ps-bar--' + statusKey(bar.pick_status_id),
                  { 'is-conflict': conflictIds.value.has(bar.pick_id), 'is-active': activeId.value === bar.pick_id, 'is-drag': dragId.value === bar.pick_id }
                ]]),
                    style: normalizeStyle(barStyle(bar)),
                    title: bar.pick_no + ' ' + bar.customer_name + ' ' + shortTime(bar.pick_time),
                    onMousedown: $event => (startDrag($event, bar)),
                    onClick: $event => (onBarClick(bar))
                  }, [
                    createElementVNode("span", _hoisted_37, toDisplayString(bar.pick_no), 1)
                  ], 46, _hoisted_36))
                }), 128))
              ])
            ]))
          }), 128))
        ], 512),
        _cache[14] || (_cache[14] = createElementVNode("p", { class: "ps-gantt__tip" }, "拖动甘特条改拣货开始时间（按 0.5 小时吸附）；同一拣货人 2 小时内时段重叠即标红并禁下发。", -1))
      ]),
      createElementVNode("aside", _hoisted_38, [
        createElementVNode("div", _hoisted_39, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "ps-detail__title" }, "出库明细", -1)),
          createElementVNode("em", _hoisted_40, toDisplayString(detailRows.value.length) + " 行", 1)
        ]),
        (!activeOrder.value)
          ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[16] || (_cache[16] = [
              createElementVNode("span", null, "先在左栏或时间轴选一张拣货单", -1)
            ]))]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("div", _hoisted_42, [
                createElementVNode("div", _hoisted_43, [
                  createElementVNode("strong", null, toDisplayString(activeOrder.value.pick_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["ps-tag", 'ps-tag--' + statusKey(activeOrder.value.pick_status_id)])
                  }, toDisplayString(activeOrder.value.pick_status_label), 3)
                ]),
                createElementVNode("p", _hoisted_44, toDisplayString(activeOrder.value.customer_name) + " · " + toDisplayString(activeOrder.value.sale_no), 1),
                createElementVNode("p", _hoisted_45, " 拣货 " + toDisplayString(shortTime(activeOrder.value.pick_time)) + " · 交期 " + toDisplayString(activeOrder.value.delivery_date || '未登记'), 1)
              ]),
              createElementVNode("div", _hoisted_46, [
                (!detailRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_47, [...(_cache[17] || (_cache[17] = [
                      createElementVNode("span", null, "该拣货单暂无出库明细行", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("table", _hoisted_48, [
                      _cache[18] || (_cache[18] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", null, "批次"),
                          createElementVNode("th", null, "应发"),
                          createElementVNode("th", null, "实发"),
                          createElementVNode("th", null, "单价")
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(detailRows.value, (it) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: it.item_id,
                            class: normalizeClass({ 'is-diff': it.qty_flag === '应发≠实发' })
                          }, [
                            createElementVNode("td", {
                              class: "ps-table__batch",
                              title: it.batch_no
                            }, toDisplayString(it.batch_no), 9, _hoisted_49),
                            createElementVNode("td", null, toDisplayString(num(it.plan_qty)), 1),
                            createElementVNode("td", null, toDisplayString(num(it.real_qty)), 1),
                            createElementVNode("td", null, toDisplayString(money(it.cost_price)), 1)
                          ], 2))
                        }), 128))
                      ])
                    ])),
                _cache[19] || (_cache[19] = createElementVNode("p", { class: "ps-detail__note" }, " 应发≠实发行标黄；明细按拣货单在批次序中的位置配对 2 行（M22 无拣货单外键，见设计 §七边界）。 ", -1))
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: dispatchVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((dispatchVisible).value = $event)),
      title: "下发排程",
      width: "760px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "ps-btn ps-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (dispatchVisible.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "ps-btn ps-btn--primary",
          disabled: submitting.value,
          onClick: doDispatch
        }, toDisplayString(submitting.value ? '下发中…' : '确认下发'), 9, _hoisted_51)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_50, " 将 " + toDisplayString(dispatchRows.value.length) + " 个批次从「待拣货」下发为「拣货中」；已拣货中的批次自动跳过并计入跳过数。 ", 1),
        createVNode(_component_el_table, {
          data: dispatchRows.value,
          size: "small",
          border: "",
          class: "ps-dialog__table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "pick_no",
              label: "拣货单号",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "customer_name",
              label: "客户",
              "min-width": "140",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "pick_status_label",
              label: "当前状态",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              label: "拣货开始",
              width: "160"
            }, {
              default: withCtx(({ row }) => [
                createTextVNode(toDisplayString(shortTime(row.pick_time)), 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-66ec7ba1"]]);

export { Page, Page as default };
