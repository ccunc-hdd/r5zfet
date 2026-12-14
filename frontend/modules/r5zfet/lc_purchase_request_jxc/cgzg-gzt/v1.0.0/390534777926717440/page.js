const { resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const PAGE = 6;
// 订单状态「待确认」：取自 lc_purchase_order_jxc.order_status 字典值（草稿/待确认/在途/部分到货/已关闭 顺序）
const ORDER_STATUS_CONFIRM = '390530720495439872';

const _sfc_main = {
  name: 'CgzgGzt',
  setup() {
    const tab = ref('pending');
    const pageNo = ref(1);
    const busy = ref(false);
    const queueLoading = ref(false);
    const queueError = ref('');
    const detailError = ref('');
    const timelineError = ref('');
    const queueRows = ref([]);
    const doneRows = ref([]);
    const detailRows = ref([]);
    const supplierRows = ref([]);
    const priceRowsAll = ref([]);
    const timelineRemote = ref([]);
    const localTrail = ref([]);
    const selectedId = ref('');
    const statusRows = ref([]);
    const rejectVisible = ref(false);
    const rejectReason = ref('');
    const rejectError = ref('');
    const transferVisible = ref(false);
    const handledCount = ref(0);
    let seqDetail = 0;

    function msgOf(err) {
      if (err && err.response && err.response.data && err.response.data.msg) return err.response.data.msg
      if (err && err.message) return err.message
      return '网络异常'
    }
    function bodyOf(res) {
      let body = res && res.data !== undefined ? res.data : res;
      if (body && body.data !== undefined) body = body.data;
      return body || {}
    }
    async function callService(code) {
      const res = await request({ url: '/api/lc/data-service/' + code, method: 'post', data: { page: 1, perPage: 500 } });
      const body = bodyOf(res);
      return body.rows || []
    }
    function today() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
    }
    function nowText() {
      const d = new Date();
      return today() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')
    }
    function statusTone(label) {
      return { 待审: 'wait', 已审: 'ok', 驳回: 'bad', 已下单: 'done', 草稿: 'mute' }[label] || 'mute'
    }
    function reasonOf(text) {
      const s = String(text || '');
      return s.indexOf('驳回理由：') === 0 ? s.slice(5) : ''
    }
    function statusId(label) {
      const hit = statusRows.value.find(item => item.status_label === label);
      return hit ? hit.status_id : ''
    }

    const viewRows = computed(() => {
      if (tab.value === 'done') return doneRows.value.filter(row => row.status_label === '已审' || row.status_label === '已下单')
      if (tab.value === 'mine') return doneRows.value
      return queueRows.value
    });
    const pagedRows = computed(() => viewRows.value.slice((pageNo.value - 1) * PAGE, pageNo.value * PAGE));
    const tabCount = computed(() => viewRows.value.length);
    const cur = computed(() => detailRows.value.find(row => row.id === selectedId.value) || null);
    const curSupplier = computed(() => {
      if (!cur.value) return null
      return supplierRows.value.find(item => item.id === cur.value.suggest_supplier) || null
    });
    const curPrice = computed(() => {
      if (!cur.value) return []
      return priceRowsAll.value.filter(item => item.product_id === cur.value.product_list)
    });
    const priceStat = computed(() => {
      const nums = curPrice.value.map(item => Number(item.unit_price)).filter(n => !isNaN(n) && n > 0);
      if (!nums.length) return { avg: 0, min: 0, max: 0 }
      const sum = nums.reduce((a, b) => a + b, 0);
      return {
        avg: Math.round(sum / nums.length * 100) / 100,
        min: Math.min.apply(null, nums),
        max: Math.max.apply(null, nums)
      }
    });
    const timeline = computed(() => localTrail.value.concat(timelineRemote.value).slice(0, 24));
    const canApprove = computed(() => !!cur.value && cur.value.status_label === '待审' && !busy.value);
    const canTransfer = computed(() => !!cur.value && cur.value.status_label === '已审' && !busy.value);
    const transferPreview = computed(() => (curPrice.value.length ? curPrice.value : priceRowsAll.value).slice(0, 10));
    const estimateAmount = computed(() => {
      const avg = priceStat.value.avg;
      if (!cur.value || !avg) return 0
      return Math.round(avg * Number(cur.value.total_qty || 0) * 100) / 100
    });

    async function loadStatus() {
      try {
        statusRows.value = await callService('cgzg_status');
      } catch (e) {
        ElMessage.warning('状态字典加载失败：' + msgOf(e));
      }
    }
    async function loadQueue() {
      queueLoading.value = true;
      queueError.value = '';
      try {
        queueRows.value = await callService('cgzg_queue');
        const exists = queueRows.value.some(row => row.id === selectedId.value);
        if (!exists && queueRows.value.length) selectedId.value = queueRows.value[0].id;
      } catch (e) {
        queueError.value = '待审队列加载失败：' + msgOf(e);
      } finally {
        queueLoading.value = false;
      }
    }
    async function loadDone() {
      try {
        doneRows.value = await callService('cgzg_done');
      } catch (e) {
        queueError.value = '已审清单加载失败：' + msgOf(e);
      }
    }
    async function loadDetail() {
      const mine = ++seqDetail;
      detailError.value = '';
      try {
        const rows = await callService('cgzg_detail');
        if (mine !== seqDetail) return
        detailRows.value = rows;
      } catch (e) {
        if (mine !== seqDetail) return
        detailError.value = '申请详情加载失败：' + msgOf(e);
      }
    }
    async function loadSupport() {
      try {
        supplierRows.value = await callService('cgzg_supplier');
      } catch (e) {
        ElMessage.warning('供应商准入加载失败：' + msgOf(e));
      }
      try {
        priceRowsAll.value = await callService('cgzg_price');
      } catch (e) {
        ElMessage.warning('近三月成交价加载失败：' + msgOf(e));
      }
    }
    async function loadTimeline() {
      timelineError.value = '';
      try {
        const rows = await callService('cgzg_approve');
        timelineRemote.value = rows.map(row => Object.assign({}, row, { reason: reasonOf(row.summary) }));
      } catch (e) {
        timelineError.value = '时间轴加载失败：' + msgOf(e);
      }
    }
    function reloadQueue() {
      loadQueue();
      loadDone();
      loadTimeline();
    }
    function selectRow(row) {
      if (!row) return
      selectedId.value = row.id;
      if (!detailRows.value.length) loadDetail();
    }
    function onTabChange() {
      pageNo.value = 1;
      if (tab.value === 'pending') {
        loadQueue();
      } else {
        loadDone();
      }
      const first = viewRows.value[0];
      if (first) selectRow(first);
    }
    function move(step) {
      const list = pagedRows.value;
      if (!list.length) return
      const idx = list.findIndex(row => row.id === selectedId.value);
      const next = list[Math.min(Math.max(idx + step, 0), list.length - 1)];
      if (next) selectRow(next);
    }
    function onKey(event) {
      if (!event.altKey) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          move(1);
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          move(-1);
        }
        return
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        approve();
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        openReject();
      }
    }
    async function putRequest(id, data) {
      return request({ url: '/lowCode/data/lc_purchase_request_jxc/' + id, method: 'put', data })
    }
    async function advance(prevId) {
      const idx = queueRows.value.findIndex(row => row.id === prevId);
      await Promise.all([loadQueue(), loadDone(), loadTimeline(), loadDetail()]);
      const next = queueRows.value[Math.min(Math.max(idx, 0), Math.max(queueRows.value.length - 1, 0))];
      if (next) selectRow(next);
      pageNo.value = 1;
    }
    async function approve() {
      if (!canApprove.value) return
      const row = cur.value;
      const sid = statusId('已审');
      if (!sid) {
        ElMessage.warning('状态字典未就绪，无法提交');
        return
      }
      busy.value = true;
      try {
        await putRequest(row.id, { request_status: sid });
        handledCount.value += 1;
        localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '已审', update_time: nowText(), reason: '' });
        ElMessage.success('已通过 ' + row.request_no + '，正在推进下一条');
        await advance(row.id);
      } catch (e) {
        ElMessage.error('通过失败：' + msgOf(e) + '，可重试本条');
      } finally {
        busy.value = false;
      }
    }
    function openReject() {
      if (!canApprove.value) return
      rejectReason.value = '';
      rejectError.value = '';
      rejectVisible.value = true;
    }
    async function submitReject() {
      const reason = rejectReason.value.trim();
      if (!reason) {
        rejectError.value = '驳回理由必填：未填写不会写库';
        return
      }
      const row = cur.value;
      const sid = statusId('驳回');
      if (!row || !sid) return
      busy.value = true;
      try {
        await putRequest(row.id, { request_status: sid, summary: '驳回理由：' + reason + '（采购主管 ' + today() + '）' });
        handledCount.value += 1;
        localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '驳回', update_time: nowText(), reason: '驳回理由：' + reason });
        rejectVisible.value = false;
        ElMessage.success('已驳回 ' + row.request_no);
        await advance(row.id);
      } catch (e) {
        rejectError.value = '驳回失败：' + msgOf(e) + '，可重试本条';
      } finally {
        busy.value = false;
      }
    }
    function openTransfer() {
      if (!canTransfer.value) return
      transferVisible.value = true;
    }
    async function submitTransfer() {
      const row = cur.value;
      const amount = estimateAmount.value;
      if (!row || !amount) {
        ElMessage.warning('缺少近三月成交价，无法估算订单金额');
        return
      }
      busy.value = true;
      try {
        const orderNo = 'CGDD' + String(row.request_no || '').replace(/[^0-9]/g, '').slice(-10) + String(Date.now()).slice(-3);
        await request({
          url: '/lowCode/data/lc_purchase_order_jxc',
          method: 'post',
          data: {
            order_no: orderNo,
            supplier_id: row.suggest_supplier,
            request_id: row.id,
            order_date: today(),
            delivery_date: row.need_date,
            order_amount: amount,
            order_status: ORDER_STATUS_CONFIRM,
            summary: '由采购申请 ' + row.request_no + ' 转单（金额按近三月均价估算）'
          }
        });
        const sid = statusId('已下单');
        if (sid) await putRequest(row.id, { request_status: sid });
        handledCount.value += 1;
        localTrail.value.unshift({ id: 'local-' + Date.now(), request_no: row.request_no, status_label: '已下单', update_time: nowText(), reason: '转入采购订单 ' + orderNo });
        transferVisible.value = false;
        ElMessage.success('已生成采购订单 ' + orderNo);
        await advance(row.id);
      } catch (e) {
        ElMessage.error('转下单失败：' + msgOf(e) + '，可重试本条');
      } finally {
        busy.value = false;
      }
    }

    onMounted(() => {
      loadStatus();
      loadDetail();
      loadTimeline();
      loadSupport();
      loadQueue();
    });

    return {
      PAGE,
      tab,
      pageNo,
      busy,
      queueLoading,
      queueError,
      detailError,
      timelineError,
      queueRows,
      doneRows,
      detailRows,
      selectedId,
      rejectVisible,
      rejectReason,
      rejectError,
      transferVisible,
      handledCount,
      viewRows,
      pagedRows,
      tabCount,
      cur,
      curSupplier,
      curPrice,
      priceStat,
      timeline,
      canApprove,
      canTransfer,
      transferPreview,
      estimateAmount,
      statusTone,
      callService,
      loadQueue,
      loadDone,
      loadDetail,
      loadTimeline,
      reloadQueue,
      selectRow,
      onTabChange,
      onKey,
      approve,
      openReject,
      submitReject,
      openTransfer,
      submitTransfer
    }
  }
};

const _hoisted_1 = { class: "cgz-body" };
const _hoisted_2 = { class: "cgz-col cgz-col--queue" };
const _hoisted_3 = { class: "cgz-qhead" };
const _hoisted_4 = { class: "cgz-badge" };
const _hoisted_5 = ["disabled"];
const _hoisted_6 = { class: "cgz-qbody" };
const _hoisted_7 = {
  key: 0,
  class: "cgz-sk"
};
const _hoisted_8 = {
  key: 1,
  class: "cgz-state cgz-state--err"
};
const _hoisted_9 = {
  key: 2,
  class: "cgz-state"
};
const _hoisted_10 = ["aria-current", "onClick"];
const _hoisted_11 = { class: "cgz-card__top" };
const _hoisted_12 = { class: "cgz-card__no" };
const _hoisted_13 = { class: "cgz-card__line" };
const _hoisted_14 = { class: "cgz-card__meta" };
const _hoisted_15 = { class: "cgz-card__qty" };
const _hoisted_16 = { class: "cgz-qfoot" };
const _hoisted_17 = { class: "cgz-col cgz-col--detail" };
const _hoisted_18 = {
  key: 0,
  class: "cgz-state cgz-state--err"
};
const _hoisted_19 = { class: "cgz-dhead" };
const _hoisted_20 = { class: "cgz-dhead__no" };
const _hoisted_21 = { class: "cgz-dhead__urg" };
const _hoisted_22 = { class: "cgz-fields" };
const _hoisted_23 = { class: "cgz-field" };
const _hoisted_24 = { class: "cgz-field" };
const _hoisted_25 = { class: "cgz-field" };
const _hoisted_26 = { class: "cgz-field" };
const _hoisted_27 = { class: "cgz-block" };
const _hoisted_28 = { class: "cgz-prod" };
const _hoisted_29 = { class: "cgz-dim" };
const _hoisted_30 = { class: "cgz-prod__qty" };
const _hoisted_31 = { class: "cgz-block" };
const _hoisted_32 = { class: "cgz-sup" };
const _hoisted_33 = { class: "cgz-dim" };
const _hoisted_34 = { class: "cgz-block" };
const _hoisted_35 = { class: "cgz-h" };
const _hoisted_36 = { class: "cgz-dim" };
const _hoisted_37 = { class: "cgz-sum" };
const _hoisted_38 = { class: "cgz-block" };
const _hoisted_39 = { class: "cgz-note" };
const _hoisted_40 = {
  key: 2,
  class: "cgz-state"
};
const _hoisted_41 = { class: "cgz-col cgz-col--act" };
const _hoisted_42 = { class: "cgz-act" };
const _hoisted_43 = ["disabled"];
const _hoisted_44 = ["disabled"];
const _hoisted_45 = ["disabled"];
const _hoisted_46 = { class: "cgz-kpi" };
const _hoisted_47 = { class: "cgz-kpi__item" };
const _hoisted_48 = { class: "cgz-kpi__item" };
const _hoisted_49 = { class: "cgz-tl" };
const _hoisted_50 = { class: "cgz-h" };
const _hoisted_51 = { class: "cgz-dim" };
const _hoisted_52 = {
  key: 0,
  class: "cgz-state cgz-state--err"
};
const _hoisted_53 = {
  key: 1,
  class: "cgz-tl__list"
};
const _hoisted_54 = { class: "cgz-tl__body" };
const _hoisted_55 = {
  key: 0,
  class: "cgz-tl__reason"
};
const _hoisted_56 = {
  key: 0,
  class: "cgz-err"
};
const _hoisted_57 = ["disabled"];
const _hoisted_58 = ["disabled"];

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", {
    class: "cgz",
    "data-page-archetype": "A4",
    tabindex: "0",
    onKeydown: _cache[16] || (_cache[16] = (...args) => ($setup.onKey && $setup.onKey(...args)))
  }, [
    createElementVNode("div", _hoisted_1, [
      createElementVNode("aside", _hoisted_2, [
        createVNode(_component_el_tabs, {
          modelValue: $setup.tab,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($setup.tab) = $event)),
          class: "cgz-tabs",
          onTabChange: $setup.onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "待审",
              name: "pending"
            }),
            createVNode(_component_el_tab_pane, {
              label: "已审",
              name: "done"
            }),
            createVNode(_component_el_tab_pane, {
              label: "我审过",
              name: "mine"
            })
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"]),
        createElementVNode("div", _hoisted_3, [
          createElementVNode("span", _hoisted_4, toDisplayString($setup.tabCount) + " 条", 1),
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "cgz-dim" }, "按需求日期升序", -1)),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--ghost",
            disabled: $setup.queueLoading,
            onClick: _cache[1] || (_cache[1] = (...args) => ($setup.reloadQueue && $setup.reloadQueue(...args)))
          }, "刷新", 8, _hoisted_5)
        ]),
        createElementVNode("div", _hoisted_6, [
          ($setup.queueLoading)
            ? (openBlock(), createElementBlock("div", _hoisted_7, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("i", {
                    key: 's' + n,
                    class: "cgz-sk__row"
                  })
                }), 64))
              ]))
            : ($setup.queueError)
              ? (openBlock(), createElementBlock("div", _hoisted_8, [
                  createElementVNode("p", null, toDisplayString($setup.queueError), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "cgz-btn",
                    onClick: _cache[2] || (_cache[2] = (...args) => ($setup.reloadQueue && $setup.reloadQueue(...args)))
                  }, "重试")
                ]))
              : (!$setup.pagedRows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_9, [...(_cache[18] || (_cache[18] = [
                    createElementVNode("p", null, "当前页签暂无待审申请", -1)
                  ]))]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList($setup.pagedRows, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.id,
                      type: "button",
                      class: normalizeClass(["cgz-card", { 'is-active': row.id === $setup.selectedId }]),
                      "aria-current": row.id === $setup.selectedId ? 'true' : 'false',
                      onClick: $event => ($setup.selectRow(row))
                    }, [
                      createElementVNode("span", _hoisted_11, [
                        createElementVNode("span", _hoisted_12, toDisplayString(row.request_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["cgz-chip", 'is-' + $setup.statusTone(row.status_label)])
                        }, toDisplayString(row.status_label), 3)
                      ]),
                      createElementVNode("span", _hoisted_13, toDisplayString(row.product_name || '未关联商品') + " · " + toDisplayString(row.supplier_name || '未指定供应商'), 1),
                      createElementVNode("span", _hoisted_14, [
                        createElementVNode("span", null, "需求 " + toDisplayString(row.need_date), 1),
                        createElementVNode("span", _hoisted_15, "申请 " + toDisplayString(row.total_qty), 1)
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["cgz-card__urg", { 'is-tight': Number(row.days_left) <= 7 }])
                      }, " 剩余 " + toDisplayString(row.days_left) + " 天 ", 3)
                    ], 10, _hoisted_10))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_16, [
          createVNode(_component_el_pagination, {
            "current-page": $setup.pageNo,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => (($setup.pageNo) = $event)),
            "page-size": $setup.PAGE,
            total: $setup.viewRows.length,
            layout: "prev, pager, next",
            small: "",
            background: ""
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_17, [
        ($setup.detailError)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("p", null, toDisplayString($setup.detailError), 1),
              createElementVNode("button", {
                type: "button",
                class: "cgz-btn",
                onClick: _cache[4] || (_cache[4] = (...args) => ($setup.loadDetail && $setup.loadDetail(...args)))
              }, "重试")
            ]))
          : ($setup.cur)
            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_19, [
                  createElementVNode("span", _hoisted_20, toDisplayString($setup.cur.request_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["cgz-chip", 'is-' + $setup.statusTone($setup.cur.status_label)])
                  }, toDisplayString($setup.cur.status_label), 3),
                  createElementVNode("span", _hoisted_21, "剩余 " + toDisplayString($setup.cur.days_left) + " 天", 1)
                ]),
                createElementVNode("div", _hoisted_22, [
                  createElementVNode("div", _hoisted_23, [
                    _cache[19] || (_cache[19] = createElementVNode("label", null, "申请日期", -1)),
                    createElementVNode("b", null, toDisplayString($setup.cur.apply_date), 1)
                  ]),
                  createElementVNode("div", _hoisted_24, [
                    _cache[20] || (_cache[20] = createElementVNode("label", null, "需求日期", -1)),
                    createElementVNode("b", null, toDisplayString($setup.cur.need_date), 1)
                  ]),
                  createElementVNode("div", _hoisted_25, [
                    _cache[21] || (_cache[21] = createElementVNode("label", null, "申请数量", -1)),
                    createElementVNode("b", null, toDisplayString($setup.cur.total_qty), 1)
                  ]),
                  createElementVNode("div", _hoisted_26, [
                    _cache[22] || (_cache[22] = createElementVNode("label", null, "申请部门", -1)),
                    createElementVNode("b", null, toDisplayString($setup.cur.apply_dept), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_27, [
                  _cache[23] || (_cache[23] = createElementVNode("div", { class: "cgz-h" }, "申请商品", -1)),
                  createElementVNode("div", _hoisted_28, [
                    createElementVNode("b", null, toDisplayString($setup.cur.product_name || '未关联商品'), 1),
                    createElementVNode("span", _hoisted_29, toDisplayString($setup.cur.product_spec || '规格未登记'), 1),
                    createElementVNode("em", _hoisted_30, "申请 " + toDisplayString($setup.cur.total_qty), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_31, [
                  _cache[24] || (_cache[24] = createElementVNode("div", { class: "cgz-h" }, "建议供应商准入", -1)),
                  createElementVNode("div", _hoisted_32, [
                    createElementVNode("b", null, toDisplayString($setup.cur.supplier_name || '未指定供应商'), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["cgz-chip", 'is-' + ($setup.cur.access_label === '合格供应商' ? 'ok' : ($setup.cur.access_label === '冻结' ? 'bad' : 'wait'))])
                    }, toDisplayString($setup.cur.access_label || '准入未知'), 3),
                    createElementVNode("span", _hoisted_33, toDisplayString($setup.curSupplier ? $setup.curSupplier.settle_type : '') + " " + toDisplayString($setup.curSupplier ? $setup.curSupplier.account_period + ' 天账期' : ''), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_34, [
                  createElementVNode("div", _hoisted_35, [
                    _cache[25] || (_cache[25] = createTextVNode("近三月成交价 ", -1)),
                    createElementVNode("span", _hoisted_36, toDisplayString($setup.curPrice.length) + " 条", 1)
                  ]),
                  createElementVNode("div", _hoisted_37, [
                    createElementVNode("span", null, [
                      _cache[26] || (_cache[26] = createTextVNode("均价 ", -1)),
                      createElementVNode("b", null, toDisplayString($setup.priceStat.avg || '无'), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[27] || (_cache[27] = createTextVNode("最低 ", -1)),
                      createElementVNode("b", null, toDisplayString($setup.priceStat.min || '无'), 1)
                    ]),
                    createElementVNode("span", null, [
                      _cache[28] || (_cache[28] = createTextVNode("最高 ", -1)),
                      createElementVNode("b", null, toDisplayString($setup.priceStat.max || '无'), 1)
                    ])
                  ]),
                  createVNode(_component_el_table, {
                    data: $setup.curPrice,
                    size: "small",
                    height: "188",
                    "empty-text": "近三月无成交记录"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "trade_date",
                        label: "成交日期",
                        width: "100"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "unit_price",
                        label: "成交单价",
                        width: "96"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "order_qty",
                        label: "数量",
                        width: "70"
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "discount_rate",
                        label: "折扣率"
                      })
                    ]),
                    _: 1
                  }, 8, ["data"])
                ]),
                createElementVNode("div", _hoisted_38, [
                  _cache[29] || (_cache[29] = createElementVNode("div", { class: "cgz-h" }, "审批备注", -1)),
                  createElementVNode("p", _hoisted_39, toDisplayString($setup.cur.summary || '无审批备注'), 1)
                ])
              ], 64))
            : (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[30] || (_cache[30] = [
                createElementVNode("p", null, "请选择左栏一张待审申请", -1)
              ]))]))
      ]),
      createElementVNode("aside", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--ok",
            disabled: !$setup.canApprove,
            onClick: _cache[5] || (_cache[5] = (...args) => ($setup.approve && $setup.approve(...args)))
          }, "通 过", 8, _hoisted_43),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--bad",
            disabled: !$setup.canApprove,
            onClick: _cache[6] || (_cache[6] = (...args) => ($setup.openReject && $setup.openReject(...args)))
          }, "驳 回", 8, _hoisted_44),
          createElementVNode("button", {
            type: "button",
            class: "cgz-btn cgz-btn--primary",
            disabled: !$setup.canTransfer,
            onClick: _cache[7] || (_cache[7] = (...args) => ($setup.openTransfer && $setup.openTransfer(...args)))
          }, "转下单", 8, _hoisted_45)
        ]),
        createElementVNode("div", _hoisted_46, [
          createElementVNode("div", _hoisted_47, [
            createElementVNode("em", null, toDisplayString($setup.queueRows.length), 1),
            _cache[31] || (_cache[31] = createElementVNode("span", null, "待审", -1))
          ]),
          createElementVNode("div", _hoisted_48, [
            createElementVNode("em", null, toDisplayString($setup.handledCount), 1),
            _cache[32] || (_cache[32] = createElementVNode("span", null, "本次已处理", -1))
          ])
        ]),
        createElementVNode("div", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            _cache[33] || (_cache[33] = createTextVNode("审批时间轴 ", -1)),
            createElementVNode("span", _hoisted_51, toDisplayString($setup.timeline.length) + " 条", 1)
          ]),
          ($setup.timelineError)
            ? (openBlock(), createElementBlock("div", _hoisted_52, [
                createElementVNode("p", null, toDisplayString($setup.timelineError), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "cgz-btn",
                  onClick: _cache[8] || (_cache[8] = (...args) => ($setup.loadTimeline && $setup.loadTimeline(...args)))
                }, "重试")
              ]))
            : (openBlock(), createElementBlock("ol", _hoisted_53, [
                (openBlock(true), createElementBlock(Fragment, null, renderList($setup.timeline, (item) => {
                  return (openBlock(), createElementBlock("li", {
                    key: item.id,
                    class: normalizeClass(["cgz-tl__item", 'is-' + $setup.statusTone(item.status_label)])
                  }, [
                    _cache[34] || (_cache[34] = createElementVNode("span", { class: "cgz-tl__dot" }, null, -1)),
                    createElementVNode("div", _hoisted_54, [
                      createElementVNode("b", null, toDisplayString(item.request_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["cgz-chip", 'is-' + $setup.statusTone(item.status_label)])
                      }, toDisplayString(item.status_label), 3),
                      createElementVNode("small", null, toDisplayString(item.update_time), 1),
                      (item.reason)
                        ? (openBlock(), createElementBlock("p", _hoisted_55, toDisplayString(item.reason), 1))
                        : createCommentVNode("", true)
                    ])
                  ], 2))
                }), 128))
              ]))
        ]),
        _cache[35] || (_cache[35] = createElementVNode("div", { class: "cgz-keys" }, "Alt+Enter 通过 · Alt+Backspace 驳回 · ↑↓ 切单", -1))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $setup.rejectVisible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => (($setup.rejectVisible) = $event)),
      title: "驳回采购申请",
      width: "460px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn",
          onClick: _cache[10] || (_cache[10] = $event => ($setup.rejectVisible = false))
        }, "取 消"),
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn cgz-btn--bad",
          disabled: $setup.busy,
          onClick: _cache[11] || (_cache[11] = (...args) => ($setup.submitReject && $setup.submitReject(...args)))
        }, "确认驳回", 8, _hoisted_57)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, { "label-width": "88px" }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "申请单号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString($setup.cur ? $setup.cur.request_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "驳回理由",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: $setup.rejectReason,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => (($setup.rejectReason) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "120",
                  "show-word-limit": "",
                  placeholder: "必填：写清不予采购的原因"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        ($setup.rejectError)
          ? (openBlock(), createElementBlock("p", _hoisted_56, toDisplayString($setup.rejectError), 1))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $setup.transferVisible,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => (($setup.transferVisible) = $event)),
      title: "转采购订单",
      width: "640px"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn",
          onClick: _cache[13] || (_cache[13] = $event => ($setup.transferVisible = false))
        }, "取 消"),
        createElementVNode("button", {
          type: "button",
          class: "cgz-btn cgz-btn--primary",
          disabled: $setup.busy || !$setup.estimateAmount,
          onClick: _cache[14] || (_cache[14] = (...args) => ($setup.submitTransfer && $setup.submitTransfer(...args)))
        }, "确认生成订单", 8, _hoisted_58)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "申请单号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.cur ? $setup.cur.request_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "供应商" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.cur ? $setup.cur.supplier_name : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "商品" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.cur ? $setup.cur.product_name : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "申请数量" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.cur ? $setup.cur.total_qty : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "交货日期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.cur ? $setup.cur.need_date : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "订单金额（估价）" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString($setup.estimateAmount), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[36] || (_cache[36] = createElementVNode("div", { class: "cgz-h cgz-h--sub" }, "近三月同商品成交明细", -1)),
        createVNode(_component_el_table, {
          data: $setup.transferPreview,
          size: "small",
          height: "220",
          "empty-text": "近三月无成交记录"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "product_name",
              label: "商品"
            }),
            createVNode(_component_el_table_column, {
              prop: "trade_date",
              label: "成交日期",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "unit_price",
              label: "成交单价",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "order_qty",
              label: "成交数量",
              width: "100"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        _cache[37] || (_cache[37] = createElementVNode("p", { class: "cgz-dim" }, "订单金额按近三月均价 × 申请数量估算，生成后可在采购订单台账调整。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ], 32))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-f5d2454a"]]);

export { Page, Page as default };
