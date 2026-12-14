const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, normalizeClass, toDisplayString, createTextVNode, withKeys, createCommentVNode, withModifiers, unref  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sh-page fp-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = {
  class: "sh-bar",
  "aria-label": "我的售后工具栏"
};
const _hoisted_3 = { class: "sh-tab" };
const _hoisted_4 = { class: "sh-tab-name" };
const _hoisted_5 = { class: "sh-bar-right" };
const _hoisted_6 = { class: "sh-asof" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["disabled"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = {
  key: 0,
  class: "sh-skeleton",
  "aria-label": "加载中"
};
const _hoisted_11 = {
  key: 1,
  class: "sh-state is-error"
};
const _hoisted_12 = {
  key: 2,
  class: "sh-state is-empty"
};
const _hoisted_13 = ["href"];
const _hoisted_14 = {
  key: 3,
  class: "sh-state is-filtered"
};
const _hoisted_15 = {
  key: 4,
  class: "sh-grid",
  "aria-label": "我的售后工单卡片"
};
const _hoisted_16 = ["onClick", "onKeyup"];
const _hoisted_17 = { class: "sh-card-top" };
const _hoisted_18 = { class: "sh-no" };
const _hoisted_19 = { class: "sh-card-meta" };
const _hoisted_20 = { class: "sh-type" };
const _hoisted_21 = { class: "sh-time" };
const _hoisted_22 = {
  key: 0,
  class: "sh-attach",
  title: "有说明附件"
};
const _hoisted_23 = { class: "sh-reply" };
const _hoisted_24 = {
  key: 0,
  class: "sh-reply-text"
};
const _hoisted_25 = {
  key: 1,
  class: "sh-reply-none"
};
const _hoisted_26 = {
  key: 2,
  class: "sh-reply-time"
};
const _hoisted_27 = { class: "sh-card-foot" };
const _hoisted_28 = { class: "sh-cnt" };
const _hoisted_29 = { class: "sh-order" };
const _hoisted_30 = ["onClick"];
const _hoisted_31 = ["disabled", "onClick"];
const _hoisted_32 = ["onClick"];
const _hoisted_33 = {
  key: 5,
  class: "sh-pager"
};
const _hoisted_34 = { class: "sh-pager-info" };
const _hoisted_35 = {
  key: 0,
  class: "sh-detail"
};
const _hoisted_36 = { class: "sh-detail-head" };
const _hoisted_37 = { class: "sh-no" };
const _hoisted_38 = { class: "sh-meta" };
const _hoisted_39 = { class: "is-wide" };
const _hoisted_40 = {
  key: 0,
  class: "is-wide"
};
const _hoisted_41 = { class: "sh-tl-head" };
const _hoisted_42 = { class: "sh-tl-sub" };
const _hoisted_43 = {
  key: 0,
  class: "sh-skeleton is-tl"
};
const _hoisted_44 = {
  key: 1,
  class: "sh-tl-empty"
};
const _hoisted_45 = {
  key: 2,
  class: "sh-tl"
};
const _hoisted_46 = { class: "sh-tl-body" };
const _hoisted_47 = { class: "sh-tl-top" };
const _hoisted_48 = { class: "sh-act-tag" };
const _hoisted_49 = { class: "sh-tl-time" };
const _hoisted_50 = { class: "sh-tl-user" };
const _hoisted_51 = { class: "sh-tl-text" };
const _hoisted_52 = {
  key: 0,
  class: "sh-doubt"
};
const _hoisted_53 = { class: "sh-detail-acts" };
const _hoisted_54 = ["disabled"];
const _hoisted_55 = { class: "sh-form-tip" };
const _hoisted_56 = {
  key: 0,
  class: "sh-form-tip is-warn"
};
const _hoisted_57 = ["disabled"];
const _hoisted_58 = { class: "sh-rate-hint" };
const _hoisted_59 = { class: "sh-rate-hint" };
const _hoisted_60 = { class: "sh-rate-hint" };
const _hoisted_61 = ["disabled"];
const _hoisted_62 = { class: "sh-static" };
const _hoisted_63 = ["disabled"];
const URL_CARD = '/api/lc/data-service/kf_sh_card';
const URL_TIMELINE = '/api/lc/data-service/kf_sh_timeline';
const URL_MYORDER = '/api/lc/data-service/kf_sh_myorder';
const URL_STAT = '/api/lc/data-service/kf_sh_stat';
const T_TICKET = 'lc_aftersale_ticket_jxc';
const T_REVIEW = 'lc_service_review_jxc';

const ST_WAIT = '390641330419798016';
const ST_CONFIRM = '390641330486906880';
const ST_CLOSED = '390641330516267008';

const pageSize = 10;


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


const PROBLEM_TYPES = [
  { id: '390641329803235328', name: '价格' },
  { id: '390641329836789760', name: '发货' },
  { id: '390641329866149888', name: '数量' },
  { id: '390641329903898624', name: '质量' },
  { id: '390641329941647360', name: '对账差异' },
  { id: '390641329975201792', name: '其他' }
];
const problemTypes = PROBLEM_TYPES;

const TONES = {
  待受理: { tone: 'wait', icon: 'fa-inbox' },
  处理中: { tone: 'doing', icon: 'fa-spinner' },
  待确认: { tone: 'confirm', icon: 'fa-circle-question' },
  已关闭: { tone: 'closed', icon: 'fa-circle-check' }
};

const cards = ref([]);
const timeline = ref([]);
const orders = ref([]);
const stat = reactive({
  total_cnt: 0, wait_cnt: 0, doing_cnt: 0, confirm_cnt: 0, closed_cnt: 0,
  reviewed_cnt: 0, pending_review_cnt: 0, attach_cnt: 0, reply_cnt: 0,
  last_ticket_no: '', as_of: '', my_order_cnt: 0
});

const loading = reactive({ card: true, timeline: true, order: true, stat: true });
const errors = reactive({ card: '', stat: '' });
const booting = ref(false);
const submitting = ref(false);

const activeTab = ref('待受理');
const keyword = ref('');
const page = ref(1);
const drawer = ref(false);
const current = ref(null);
const createDialog = ref(false);
const reviewDialog = ref(false);
const closeDialog = ref(false);
const closeTarget = ref(null);

const createForm = reactive({ problem_type: '', sale_order_id: '', problem_text: '' });
const reviewForm = reactive({ resp_score: 0, result_score: 0, attitude_score: 0, review_content: '' });
const closeForm = reactive({ handle_result: '' });

const tabDefs = computed(() => ([
  { label: '待受理', count: stat.wait_cnt || 0, icon: 'fa-inbox', tone: 'wait' },
  { label: '处理中', count: stat.doing_cnt || 0, icon: 'fa-spinner', tone: 'doing' },
  { label: '待确认', count: stat.confirm_cnt || 0, icon: 'fa-circle-question', tone: 'confirm' },
  { label: '已关闭', count: stat.closed_cnt || 0, icon: 'fa-circle-check', tone: 'closed' }
]));

const helpHref = computed(() => {
  const path = typeof window !== 'undefined' ? window.location.pathname : '';
  const base = path.replace(/\/dynamic\/.*$/, '');
  return base + '/dynamic/lc_faq_jxc/help-center'
});

const nextTicketNo = computed(() => {
  const raw = String(stat.last_ticket_no || '');
  const m = raw.match(/(\d+)$/);
  const seq = m ? Number(m[1]) + 1 : 31;
  return '【测试】TEST-GD-' + String(seq).padStart(3, '0')
});

const filteredCards = computed(() => {
  const kw = keyword.value.trim();
  return cards.value.filter((c) => {
    if (c.status_label !== activeTab.value) return false
    if (!kw) return true
    return [c.ticket_no, c.type_label, c.problem_text, c.sale_no]
      .some((v) => String(v || '').indexOf(kw) >= 0)
  })
});

const pagedCards = computed(() => {
  const start = (page.value - 1) * pageSize;
  return filteredCards.value.slice(start, start + pageSize)
});

const canExport = computed(() => filteredCards.value.length > 0);

const currentReplies = computed(() => {
  if (!current.value) return []
  const id = String(current.value.ticket_id);
  return timeline.value
    .filter((r) => String(r.ticket_id) === id)
    .slice()
    .sort((a, b) => String(a.reply_time || '').localeCompare(String(b.reply_time || '')))
});

function decorate (row) {
  const conf = TONES[row.status_label] || { tone: 'wait', icon: 'fa-inbox' };
  return Object.assign({}, row, { tone: conf.tone, icon: conf.icon })
}

async function callService (url) {
  const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
  const body = res && res.data !== undefined ? res.data : res;
  const rows = (body && body.rows) || [];
  return rows
}

async function apiWrite (method, url, data) {
  return request({ url, method, data })
}

function buildCards (rows) {
  const map = new Map();
  rows.forEach((row) => {
    const key = String(row.ticket_id);
    const prev = map.get(key);
    if (!prev) {
      map.set(key, row);
      return
    }
    if (row.review_status === '已评价' && prev.review_status !== '已评价') map.set(key, row);
  });
  return Array.from(map.values())
    .map(decorate)
    .sort((a, b) => String(b.create_time || '').localeCompare(String(a.create_time || '')))
}

async function loadAll () {
  booting.value = true;
  loading.card = true;
  loading.stat = true;
  loading.timeline = true;
  loading.order = true;
  errors.card = '';
  errors.stat = '';
  try {
    const [statRows, cardRows, timeRows, orderRows] = await Promise.all([
      callService(URL_STAT).catch(() => []),
      callService(URL_CARD).catch((e) => { errors.card = '工单加载失败，请重试'; throw e }),
      callService(URL_TIMELINE).catch(() => []),
      callService(URL_MYORDER).catch(() => [])
    ]);
    const s = (statRows && statRows[0]) || {};
    Object.keys(stat).forEach((k) => {
      stat[k] = s[k] !== undefined ? s[k] : stat[k];
    });
    cards.value = buildCards(cardRows || []);
    timeline.value = timeRows || [];
    orders.value = orderRows || [];
    if (!cards.value.length) activeTab.value = '待受理';
    if (current.value) {
      const fresh = cards.value.find((c) => String(c.ticket_id) === String(current.value.ticket_id));
      if (fresh) current.value = fresh;
    }
  } catch (e) {
    if (!errors.card) errors.card = '工单加载失败，请重试';
  } finally {
    loading.card = false;
    loading.stat = false;
    loading.timeline = false;
    loading.order = false;
    booting.value = false;
  }
}

function onTabChange () {
  page.value = 1;
}

function onSearch () {
  page.value = 1;
}

function clearFilter () {
  keyword.value = '';
  activeTab.value = '待受理';
  page.value = 1;
}

function openDetail (card) {
  current.value = card;
  drawer.value = true;
}

function openCreate () {
  createForm.problem_type = '';
  createForm.problem_text = '';
  createForm.sale_order_id = orders.value.length ? orders.value[0].order_id : '';
  createDialog.value = true;
}

function openReview (card) {
  if (card.review_status === '已评价') {
    ElMessage.warning('该工单已评价，不可重复提交');
    return
  }
  reviewForm.resp_score = 0;
  reviewForm.result_score = 0;
  reviewForm.attitude_score = 0;
  reviewForm.review_content = '';
  closeTarget.value = card;
  reviewDialog.value = true;
}

function openClose (card) {
  closeTarget.value = card;
  closeForm.handle_result = card.handle_result || '';
  closeDialog.value = true;
}

async function submitCreate () {
  if (!createForm.problem_type) return ElMessage.warning('请选择问题类型')
  if (!createForm.sale_order_id) return ElMessage.warning('请选择关联订单')
  const text = (createForm.problem_text || '').trim();
  if (!text) return ElMessage.warning('请填写问题描述')
  if (text.length > 500) return ElMessage.warning('问题描述不能超过 500 字')
  if (!orders.value.length) return ElMessage.warning('本人暂无可关联订单，无法提交')
  submitting.value = true;
  let no = nextTicketNo.value;
  try {
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        await apiWrite('post', '/lowCode/data/' + T_TICKET, {
          ticket_no: no,
          problem_type: createForm.problem_type,
          ticket_status: ST_WAIT,
          problem_text: text,
          sale_order_id: createForm.sale_order_id
        });
        break
      } catch (err) {
        const msg = String((err && err.message) || '');
        if (attempt === 0 && (msg.indexOf('已存在') >= 0 || msg.indexOf('重复') >= 0)) {
          const m = no.match(/(\d+)$/);
          no = '【测试】TEST-GD-' + String(m ? Number(m[1]) + 1 : 31).padStart(3, '0');
          continue
        }
        throw err
      }
    }
    createDialog.value = false;
    ElMessage.success('已提交工单 ' + no + '，进入待受理');
    activeTab.value = '待受理';
    page.value = 1;
    await loadAll();
  } catch (e) {
    ElMessage.error('提交失败，请稍后重试');
  } finally {
    submitting.value = false;
  }
}

async function submitReview () {
  const target = closeTarget.value;
  if (!target) return
  const scores = [reviewForm.resp_score, reviewForm.result_score, reviewForm.attitude_score];
  if (scores.some((v) => !v || v < 1 || v > 5)) return ElMessage.warning('三项评分都必须选择 1～5 分')
  const content = (reviewForm.review_content || '').trim();
  if (content.length > 255) return ElMessage.warning('评价内容不能超过 255 字')
  submitting.value = true;
  try {
    await apiWrite('post', '/lowCode/data/' + T_REVIEW, {
      ticket_id: target.ticket_id,
      resp_score: reviewForm.resp_score,
      result_score: reviewForm.result_score,
      attitude_score: reviewForm.attitude_score,
      review_content: content,
      review_status: '已评价'
    });
    reviewDialog.value = false;
    ElMessage.success('评价已提交');
    await loadAll();
  } catch (e) {
    ElMessage.error('评价提交失败，请稍后重试');
  } finally {
    submitting.value = false;
  }
}

async function submitClose () {
  const target = closeTarget.value;
  if (!target) return
  const result = (closeForm.handle_result || '').trim();
  if (!result) return ElMessage.warning('请补充处理结论')
  if (result.length > 500) return ElMessage.warning('处理结论不能超过 500 字')
  submitting.value = true;
  try {
    const res = await request({ url: '/lowCode/data/' + T_TICKET + '/' + target.ticket_id, method: 'get' });
    const old = (res && res.data !== undefined ? res.data : res) || {};
    if (old.ticket_status && old.ticket_status !== ST_CONFIRM) {
      ElMessage.warning('状态已变更，请刷新后重试');
      closeDialog.value = false;
      await loadAll();
      return
    }
    const kids = timeline.value
      .filter((r) => String(r.ticket_id) === String(target.ticket_id))
      .map((r) => r.reply_id);
    await apiWrite('put', '/lowCode/data/' + T_TICKET + '/' + target.ticket_id, {
      ticket_no: old.ticket_no || target.ticket_no,
      problem_type: old.problem_type || target.type_id,
      problem_text: old.problem_text || target.problem_text,
      sale_order_id: old.sale_order_id || target.sale_order_id,
      reply_list: kids,
      ticket_status: ST_CLOSED,
      handle_result: result
    });
    closeDialog.value = false;
    ElMessage.success('工单已关闭');
    activeTab.value = '已关闭';
    page.value = 1;
    await loadAll();
  } catch (e) {
    ElMessage.error('关闭失败，请稍后重试');
  } finally {
    submitting.value = false;
  }
}

function firstReplyLabel (ticketId) {
  const rows = timeline.value
    .filter((r) => String(r.ticket_id) === String(ticketId))
    .slice()
    .sort((a, b) => String(a.reply_time || '').localeCompare(String(b.reply_time || '')));
  return rows.length ? rows[0].reply_label : '—'
}

function exportCsv () {
  const rows = filteredCards.value;
  if (!rows.length) {
    ElMessage.warning('当前筛选无数据，无法导出');
    return
  }
  const head = ['单号', '问题类型', '状态', '创建时间', '首回复', '评分', '订单号'];
  const lines = [head.join(',')];
  rows.forEach((c) => {
    const score = c.review_status === '已评价'
      ? [c.resp_score, c.result_score, c.attitude_score].join('/')
      : '未评价';
    const cells = [c.ticket_no, c.type_label, c.status_label, c.create_label, firstReplyLabel(c.ticket_id), score, c.sale_no];
    lines.push(cells.map((v) => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""') + '"').join(','));
  });
  const csv = lines.join('\r\n');
  const name = '我的售后-' + activeTab.value + '-' + new Date().toISOString().slice(0, 10) + '.csv';
  if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
    window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv), {}, name);
  } else {
    ElMessage.warning('下载器不可用，请稍后重试');
  }
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_input_number = resolveComponent("el-input-number");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
        class: "sh-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          (openBlock(true), createElementBlock(Fragment, null, renderList(tabDefs.value, (t) => {
            return (openBlock(), createBlock(_component_el_tab_pane, {
              key: t.label,
              name: t.label
            }, {
              label: withCtx(() => [
                createElementVNode("span", _hoisted_3, [
                  createElementVNode("i", {
                    class: normalizeClass(["fa-solid", t.icon])
                  }, null, 2),
                  createElementVNode("span", _hoisted_4, toDisplayString(t.label), 1),
                  createElementVNode("em", {
                    class: normalizeClass(["sh-tab-num", 'is-' + t.tone])
                  }, toDisplayString(t.count), 3)
                ])
              ]),
              _: 2
            }, 1032, ["name"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_5, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
          class: "sh-search",
          size: "small",
          clearable: "",
          placeholder: "检索单号 / 类型 / 问题描述",
          onInput: onSearch
        }, {
          prefix: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createElementVNode("i", { class: "fa-solid fa-magnifying-glass" }, null, -1)
          ]))]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(stat.as_of || '未取到'), 1),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn",
          disabled: booting.value,
          title: "刷新",
          onClick: loadAll
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid fa-rotate", { 'is-spin': booting.value }])
          }, null, 2),
          _cache[23] || (_cache[23] = createTextVNode(" 刷新 ", -1))
        ], 8, _hoisted_7),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn",
          disabled: !canExport.value || booting.value,
          title: "按当前筛选导出 7 列 CSV",
          onClick: exportCsv
        }, [...(_cache[24] || (_cache[24] = [
          createElementVNode("i", { class: "fa-solid fa-download" }, null, -1),
          createTextVNode(" 导出 ", -1)
        ]))], 8, _hoisted_8),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn sh-btn--primary",
          disabled: booting.value,
          onClick: openCreate
        }, [...(_cache[25] || (_cache[25] = [
          createElementVNode("i", { class: "fa-solid fa-plus" }, null, -1),
          createTextVNode(" 提新单 ", -1)
        ]))], 8, _hoisted_9)
      ])
    ]),
    (loading.card)
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          (openBlock(), createElementBlock(Fragment, null, renderList(6, (n) => {
            return createElementVNode("i", {
              key: 'sk' + n,
              class: "sh-sk-card"
            })
          }), 64))
        ]))
      : (errors.card)
        ? (openBlock(), createElementBlock("div", _hoisted_11, [
            _cache[26] || (_cache[26] = createElementVNode("i", { class: "fa-solid fa-circle-exclamation" }, null, -1)),
            createElementVNode("p", null, toDisplayString(errors.card), 1),
            createElementVNode("button", {
              type: "button",
              class: "sh-btn",
              onClick: loadAll
            }, "重试")
          ]))
        : (!cards.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_12, [
              _cache[28] || (_cache[28] = createElementVNode("i", { class: "fa-regular fa-life-ring" }, null, -1)),
              _cache[29] || (_cache[29] = createElementVNode("p", { class: "sh-state-title" }, "你还没有售后工单", -1)),
              _cache[30] || (_cache[30] = createElementVNode("p", { class: "sh-state-sub" }, "4 个状态页签均为 0。遇到订单或商品问题，可以先到帮助中心自助查找标准答复。", -1)),
              createElementVNode("a", {
                class: "sh-guide-link",
                href: helpHref.value
              }, [...(_cache[27] || (_cache[27] = [
                createElementVNode("i", { class: "fa-solid fa-headset" }, null, -1),
                createTextVNode(" 去帮助中心 ", -1)
              ]))], 8, _hoisted_13)
            ]))
          : (!filteredCards.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_14, [
                _cache[31] || (_cache[31] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
                _cache[32] || (_cache[32] = createElementVNode("p", null, "本状态下暂无工单", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "sh-btn",
                  onClick: clearFilter
                }, "查看全部状态")
              ]))
            : (openBlock(), createElementBlock("section", _hoisted_15, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pagedCards.value, (c) => {
                  return (openBlock(), createElementBlock("article", {
                    key: c.ticket_id,
                    class: normalizeClass(["sh-card", 'is-' + c.tone]),
                    tabindex: "0",
                    onClick: $event => (openDetail(c)),
                    onKeyup: withKeys($event => (openDetail(c)), ["enter"])
                  }, [
                    createElementVNode("header", _hoisted_17, [
                      createElementVNode("span", _hoisted_18, toDisplayString(c.ticket_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["sh-status", 'is-' + c.tone])
                      }, [
                        createElementVNode("i", {
                          class: normalizeClass(["fa-solid", c.icon])
                        }, null, 2),
                        createTextVNode(toDisplayString(c.status_label), 1)
                      ], 2)
                    ]),
                    createElementVNode("div", _hoisted_19, [
                      createElementVNode("span", _hoisted_20, toDisplayString(c.type_label), 1),
                      createElementVNode("span", _hoisted_21, [
                        _cache[33] || (_cache[33] = createElementVNode("i", { class: "fa-regular fa-clock" }, null, -1)),
                        createTextVNode(toDisplayString(c.create_label), 1)
                      ]),
                      (c.attachment)
                        ? (openBlock(), createElementBlock("span", _hoisted_22, [...(_cache[34] || (_cache[34] = [
                            createElementVNode("i", { class: "fa-solid fa-paperclip" }, null, -1),
                            createTextVNode("附件 ", -1)
                          ]))]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("p", _hoisted_23, [
                      _cache[36] || (_cache[36] = createElementVNode("span", { class: "sh-reply-tag" }, "最新回复", -1)),
                      (c.last_reply)
                        ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(c.last_reply), 1))
                        : (openBlock(), createElementBlock("span", _hoisted_25, [...(_cache[35] || (_cache[35] = [
                            createElementVNode("i", { class: "fa-regular fa-comment-dots" }, null, -1),
                            createTextVNode("客服尚未回复", -1)
                          ]))])),
                      (c.last_reply_time)
                        ? (openBlock(), createElementBlock("em", _hoisted_26, "· " + toDisplayString(c.last_reply_time), 1))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("footer", _hoisted_27, [
                      createElementVNode("span", _hoisted_28, [
                        _cache[37] || (_cache[37] = createElementVNode("i", { class: "fa-regular fa-comments" }, null, -1)),
                        createTextVNode(toDisplayString(c.reply_cnt) + " 条回复", 1)
                      ]),
                      createElementVNode("span", _hoisted_29, [
                        _cache[38] || (_cache[38] = createElementVNode("i", { class: "fa-solid fa-receipt" }, null, -1)),
                        createTextVNode(toDisplayString(c.sale_no), 1)
                      ]),
                      createElementVNode("span", {
                        class: "sh-acts",
                        onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
                      }, [
                        createElementVNode("button", {
                          type: "button",
                          class: "sh-mini",
                          onClick: $event => (openDetail(c))
                        }, "查看", 8, _hoisted_30),
                        createElementVNode("button", {
                          type: "button",
                          class: normalizeClass(["sh-mini", { 'is-done': c.review_status === '已评价' }]),
                          disabled: c.review_status === '已评价',
                          onClick: $event => (openReview(c))
                        }, toDisplayString(c.review_status === '已评价' ? '已评价' : '评价'), 11, _hoisted_31),
                        (c.status_label === '待确认')
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              type: "button",
                              class: "sh-mini sh-mini--primary",
                              onClick: $event => (openClose(c))
                            }, "确认关闭", 8, _hoisted_32))
                          : createCommentVNode("", true)
                      ])
                    ])
                  ], 42, _hoisted_16))
                }), 128))
              ])),
    (cards.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_33, [
          createElementVNode("span", _hoisted_34, "共 " + toDisplayString(filteredCards.value.length) + " 条 · 每页 " + toDisplayString(pageSize) + " 条 · 创建时间倒序", 1),
          createVNode(_component_el_pagination, {
            "current-page": page.value,
            "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((page).value = $event)),
            small: "",
            layout: "prev, pager, next",
            "page-size": pageSize,
            total: filteredCards.value.length
          }, null, 8, ["current-page", "total"])
        ]))
      : createCommentVNode("", true),
    createVNode(_component_el_drawer, {
      modelValue: drawer.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((drawer).value = $event)),
      title: "工单详情",
      size: "560px",
      class: "sh-drawer"
    }, {
      default: withCtx(() => [
        (current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_35, [
              createElementVNode("div", _hoisted_36, [
                createElementVNode("span", _hoisted_37, toDisplayString(current.value.ticket_no), 1),
                createElementVNode("span", {
                  class: normalizeClass(["sh-status", 'is-' + current.value.tone])
                }, [
                  createElementVNode("i", {
                    class: normalizeClass(["fa-solid", current.value.icon])
                  }, null, 2),
                  createTextVNode(toDisplayString(current.value.status_label), 1)
                ], 2)
              ]),
              createElementVNode("dl", _hoisted_38, [
                createElementVNode("div", null, [
                  _cache[39] || (_cache[39] = createElementVNode("dt", null, "问题类型", -1)),
                  createElementVNode("dd", null, toDisplayString(current.value.type_label), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[40] || (_cache[40] = createElementVNode("dt", null, "创建时间", -1)),
                  createElementVNode("dd", null, toDisplayString(current.value.create_label), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[41] || (_cache[41] = createElementVNode("dt", null, "关联订单", -1)),
                  createElementVNode("dd", null, toDisplayString(current.value.sale_no), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[42] || (_cache[42] = createElementVNode("dt", null, "订单金额", -1)),
                  createElementVNode("dd", null, "￥" + toDisplayString(Number(current.value.order_amount || 0).toFixed(2)), 1)
                ]),
                createElementVNode("div", _hoisted_39, [
                  _cache[43] || (_cache[43] = createElementVNode("dt", null, "问题描述", -1)),
                  createElementVNode("dd", null, toDisplayString(current.value.problem_text), 1)
                ]),
                (current.value.handle_result)
                  ? (openBlock(), createElementBlock("div", _hoisted_40, [
                      _cache[44] || (_cache[44] = createElementVNode("dt", null, "处理结论", -1)),
                      createElementVNode("dd", null, toDisplayString(current.value.handle_result), 1)
                    ]))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("div", _hoisted_41, [
                _cache[45] || (_cache[45] = createElementVNode("span", { class: "sh-tl-title" }, "回复时间轴", -1)),
                createElementVNode("span", _hoisted_42, toDisplayString(currentReplies.value.length) + " 条 · 按回复时间正序", 1)
              ]),
              (loading.timeline)
                ? (openBlock(), createElementBlock("div", _hoisted_43, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
                      return createElementVNode("i", {
                        key: 'tsk' + n,
                        class: "sh-sk-row"
                      })
                    }), 64))
                  ]))
                : (!currentReplies.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_44, [...(_cache[46] || (_cache[46] = [
                      createElementVNode("i", { class: "fa-regular fa-hourglass-half" }, null, -1),
                      createElementVNode("p", null, "暂无回复记录", -1),
                      createElementVNode("span", null, "受理后 1 个工作日内答复", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("ul", _hoisted_45, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(currentReplies.value, (r) => {
                        return (openBlock(), createElementBlock("li", {
                          key: r.reply_id,
                          class: "sh-tl-item"
                        }, [
                          _cache[48] || (_cache[48] = createElementVNode("span", { class: "sh-tl-dot" }, null, -1)),
                          createElementVNode("div", _hoisted_46, [
                            createElementVNode("div", _hoisted_47, [
                              createElementVNode("span", _hoisted_48, toDisplayString(r.action_label), 1),
                              createElementVNode("span", _hoisted_49, toDisplayString(r.reply_label), 1),
                              createElementVNode("span", _hoisted_50, toDisplayString(r.reply_user_name), 1)
                            ]),
                            createElementVNode("p", _hoisted_51, toDisplayString(r.reply_content), 1),
                            (r.time_flag)
                              ? (openBlock(), createElementBlock("span", _hoisted_52, [
                                  _cache[47] || (_cache[47] = createElementVNode("i", { class: "fa-solid fa-clock" }, null, -1)),
                                  createTextVNode(toDisplayString(r.time_flag), 1)
                                ]))
                              : createCommentVNode("", true)
                          ])
                        ]))
                      }), 128))
                    ])),
              createElementVNode("div", _hoisted_53, [
                createElementVNode("button", {
                  type: "button",
                  class: "sh-btn",
                  onClick: _cache[4] || (_cache[4] = $event => (drawer.value = false))
                }, "关闭"),
                createElementVNode("button", {
                  type: "button",
                  class: "sh-btn",
                  disabled: current.value.review_status === '已评价',
                  onClick: _cache[5] || (_cache[5] = $event => (openReview(current.value)))
                }, toDisplayString(current.value.review_status === '已评价' ? '已评价' : '评价'), 9, _hoisted_54),
                (current.value.status_label === '待确认')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      type: "button",
                      class: "sh-btn sh-btn--primary",
                      onClick: _cache[6] || (_cache[6] = $event => (openClose(current.value)))
                    }, "确认关闭"))
                  : createCommentVNode("", true)
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: createDialog.value,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((createDialog).value = $event)),
      title: "提交新售后单",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "sh-btn",
          onClick: _cache[11] || (_cache[11] = $event => (createDialog.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn sh-btn--primary",
          disabled: submitting.value || !orders.value.length,
          onClick: submitCreate
        }, toDisplayString(submitting.value ? '提交中…' : '提交'), 9, _hoisted_57)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "86px",
          "label-position": "right"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "问题类型",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: createForm.problem_type,
                  "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((createForm.problem_type) = $event)),
                  placeholder: "请选择 6 类问题之一",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(problemTypes), (t) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: t.id,
                        label: t.name,
                        value: t.id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "关联订单",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: createForm.sale_order_id,
                  "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((createForm.sale_order_id) = $event)),
                  filterable: "",
                  placeholder: "请选择本人订单",
                  style: {"width":"100%"},
                  disabled: !orders.value.length
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(orders.value, (o) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: o.order_id,
                        label: o.sale_no + ' · ￥' + Number(o.order_amount || 0).toFixed(2) + ' · ' + (o.order_date || ''),
                        value: o.order_id
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "问题描述",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: createForm.problem_text,
                  "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((createForm.problem_text) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "500",
                  "show-word-limit": "",
                  placeholder: "请描述遇到的具体问题（不超过 500 字）"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createElementVNode("p", _hoisted_55, [
              _cache[49] || (_cache[49] = createElementVNode("i", { class: "fa-regular fa-lightbulb" }, null, -1)),
              _cache[50] || (_cache[50] = createTextVNode(" 本次单号：", -1)),
              createElementVNode("b", null, toDisplayString(nextTicketNo.value), 1),
              _cache[51] || (_cache[51] = createTextVNode("；提交后进入「待受理」页签。 ", -1))
            ]),
            (!orders.value.length)
              ? (openBlock(), createElementBlock("p", _hoisted_56, [...(_cache[52] || (_cache[52] = [
                  createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1),
                  createTextVNode(" 本人暂无可关联订单，无法提交，请联系客服。 ", -1)
                ]))]))
              : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: reviewDialog.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((reviewDialog).value = $event)),
      title: "服务评价",
      width: "520px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "sh-btn",
          onClick: _cache[17] || (_cache[17] = $event => (reviewDialog.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn sh-btn--primary",
          disabled: submitting.value,
          onClick: submitReview
        }, toDisplayString(submitting.value ? '提交中…' : '提交评价'), 9, _hoisted_61)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "86px",
          "label-position": "right"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "响应速度",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: reviewForm.resp_score,
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((reviewForm.resp_score) = $event)),
                  min: 0,
                  max: 5,
                  step: 1,
                  "controls-position": "right"
                }, null, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_58, toDisplayString(reviewForm.resp_score ? reviewForm.resp_score + ' 分' : '未评分（1～5 整数）'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "处理结果",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: reviewForm.result_score,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((reviewForm.result_score) = $event)),
                  min: 0,
                  max: 5,
                  step: 1,
                  "controls-position": "right"
                }, null, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_59, toDisplayString(reviewForm.result_score ? reviewForm.result_score + ' 分' : '未评分（1～5 整数）'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "服务态度",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input_number, {
                  modelValue: reviewForm.attitude_score,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((reviewForm.attitude_score) = $event)),
                  min: 0,
                  max: 5,
                  step: 1,
                  "controls-position": "right"
                }, null, 8, ["modelValue"]),
                createElementVNode("span", _hoisted_60, toDisplayString(reviewForm.attitude_score ? reviewForm.attitude_score + ' 分' : '未评分（1～5 整数）'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "评价内容" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: reviewForm.review_content,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((reviewForm.review_content) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "255",
                  "show-word-limit": "",
                  placeholder: "可选，最多 255 字"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            _cache[53] || (_cache[53] = createElementVNode("p", { class: "sh-form-tip" }, [
              createElementVNode("i", { class: "fa-regular fa-file-lines" }),
              createTextVNode(" 待评价工单不预填评分，请逐项选择 1～5 分。")
            ], -1))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: closeDialog.value,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((closeDialog).value = $event)),
      title: "确认关闭工单",
      width: "520px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "sh-btn",
          onClick: _cache[20] || (_cache[20] = $event => (closeDialog.value = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "sh-btn sh-btn--primary",
          disabled: submitting.value,
          onClick: submitClose
        }, toDisplayString(submitting.value ? '提交中…' : '确认关闭'), 9, _hoisted_63)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "86px",
          "label-position": "right"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "工单号" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_62, toDisplayString(closeTarget.value ? closeTarget.value.ticket_no : ''), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "处理结论",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: closeForm.handle_result,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((closeForm.handle_result) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "500",
                  "show-word-limit": "",
                  placeholder: "请补充确认说明，例如：问题已解决，同意关闭"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            _cache[54] || (_cache[54] = createElementVNode("p", { class: "sh-form-tip is-warn" }, [
              createElementVNode("i", { class: "fa-solid fa-circle-info" }),
              createTextVNode(" 确认后卡片移入「已关闭」页签；如客服已变更状态，将提示刷新。 ")
            ], -1))
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0f6cb821"]]);

export { Page, Page as default };
