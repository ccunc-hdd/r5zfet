const { resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, withDirectives, vModelText, toDisplayString, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  statement: '/api/lc/data-service/khdz_statement',
  bill: '/api/lc/data-service/khdz_bill',
  log: '/api/lc/data-service/khdz_log',
  order: '/api/lc/data-service/khdz_order'
};
const LOG_API = '/lowCode/data/lc_statement_view_log_jxc';
const STMT_API = '/lowCode/data/lc_statement_jxc';
const TICKET_API = '/lowCode/data/lc_aftersale_ticket_jxc';
const TK_WAIT = '390641330419798016';
const PROBLEM_TYPE = '390641329803235328';
const PAGE_SIZE = 10;

function msg(text, type) {
  const ep = typeof window !== 'undefined' ? window.ElementPlus : null;
  const m = ep && ep.ElMessage;
  if (m && typeof m[type || 'info'] === 'function') m[type || 'info'](text);
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}
function bodyOf(res) {
  return res && res.data !== undefined ? res.data : res
}
function num(v) {
  const n = parseFloat(v);
  return isNaN(n) ? 0 : n
}
const _sfc_main = {
  name: 'MyStatement',
  data() {
    return {
      PAGE_SIZE,
      loading: true,
      error: '',
      saving: false,
      statements: [],
      bills: [],
      logs: [],
      orders: [],
      selectedId: '',
      tab: 'wait',
      page: 1,
      period: 'ALL',
      keyword: '',
      drawerOpen: false,
      diffOpen: false,
      diffText: '',
      diffErr: '',
      ticketTip: '',
      viewed: {},
      ticketNo: '',
      logUser: 1
    }
  },
  computed: {
    tabs() {
      const base = [
        { key: 'wait', label: '待确认' },
        { key: 'done', label: '已确认' },
        { key: 'diff', label: '有差异' }
      ];
      return base.map(t => ({ ...t, count: this.statements.filter(s => s.state_key === t.key && this.matchFilter(s)).length }))
    },
    periodOptions() {
      const set = [];
      this.statements.forEach(s => {
        if (s.period_name && set.indexOf(s.period_name) < 0) set.push(s.period_name);
      });
      return set.sort().reverse()
    },
    tabRows() {
      return this.statements
        .filter(s => s.state_key === this.tab && this.matchFilter(s))
        .sort((a, b) => {
          const p = String(b.period_name || '').localeCompare(String(a.period_name || ''));
          return p !== 0 ? p : String(b.statement_no || '').localeCompare(String(a.statement_no || ''))
        })
    },
    pageRows() {
      const start = (this.page - 1) * PAGE_SIZE;
      return this.tabRows.slice(start, start + PAGE_SIZE)
    },
    current() {
      return this.statements.find(s => String(s.statement_id) === String(this.selectedId)) || null
    },
    curBills() {
      if (!this.current) return []
      return this.bills.filter(b => String(b.statement_id) === String(this.current.statement_id))
    },
    billsSum() {
      return this.curBills.reduce((a, b) => a + num(b.bill_amount), 0)
    },
    diffAmount() {
      return num(this.current && this.current.amount) - this.billsSum
    },
    diffText() {
      if (!this.current) return ''
      if (!this.curBills.length) return '明细缺失'
      return Math.abs(this.diffAmount) < 0.005 ? '合计一致（差额 ¥0.00）' : '差额 ¥' + this.money(this.diffAmount)
    },
    checkTone() {
      if (!this.current) return 'is-idle'
      if (!this.curBills.length) return 'is-miss'
      return Math.abs(this.diffAmount) < 0.005 ? 'is-ok' : 'is-warn'
    },
    curLogs() {
      if (!this.current) return []
      return this.logs.filter(l => String(l.statement_id) === String(this.current.statement_id))
    },
    khShUrl() {
      const t = this.ticketNo ? '?ticket_no=' + encodeURIComponent(this.ticketNo) : '';
      return '/dynamic/lc_aftersale_ticket_jxc/kh-sh' + t
    }
  },
  created() {
    this.load();
  },
  methods: {
    money(v) {
      return num(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    },
    isOverdue(d) {
      if (!d) return false
      return String(d).slice(0, 10) < nowText().slice(0, 10)
    },
    actionTone(a) {
      if (a === '确认') return 'ok'
      if (a === '下载') return 'warn'
      return 'info'
    },
    matchFilter(s) {
      if (this.period !== 'ALL' && s.period_name !== this.period) return false
      if (this.keyword && String(s.statement_no || '').indexOf(this.keyword.trim()) < 0) return false
      return true
    },
    async callService(url) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
      const d = bodyOf(res) || {};
      return d.rows || []
    },
    async load() {
      this.loading = true;
      this.error = '';
      try {
        const [st, bl, lg] = await Promise.all([
          this.callService(SERVICES.statement),
          this.callService(SERVICES.bill),
          this.callService(SERVICES.log)
        ]);
        this.statements = st;
        this.bills = bl;
        this.logs = lg;
        this.logUser = (lg[0] && lg[0].view_user) || 1;
        if (!this.selectedId || !this.statements.some(s => String(s.statement_id) === String(this.selectedId))) {
          const first = this.statements.find(s => s.state_key === this.tab) || this.statements[0];
          this.selectedId = first ? first.statement_id : '';
        }
        if (!this.statements.length) this.error = '';
      } catch (e) {
        this.error = '取数异常（' + ((e && e.message) || '服务不可用') + '），点此重试';
      } finally {
        this.loading = false;
      }
    },
    onFilter() {
      this.page = 1;
      if (this.tabRows.length && !this.tabRows.some(s => String(s.statement_id) === String(this.selectedId))) {
        this.selectedId = this.tabRows[0].statement_id;
      }
    },
    onTab() {
      this.page = 1;
      const first = this.tabRows[0];
      if (first) this.selectedId = first.statement_id;
    },
    onPage() {},
    select(row) {
      const changed = String(row.statement_id) !== String(this.selectedId);
      this.selectedId = row.statement_id;
      this.ticketTip = '';
      if (changed) this.viewOnce(true);
    },
    recheck() {
      msg('已按最新明细重算差额：' + this.diffText, 'success');
    },
    openBill(row) {
      window.open('/dynamic/lc_arap_bill_jxc/form?id=' + row.bill_id + '&mode=view', '_blank');
    },
    async writeLog(action, feedback) {
      const payload = {
        statement_id: this.current.statement_id,
        view_user: this.logUser,
        view_time: nowText(),
        confirm_action: action
      };
      if (feedback) payload.diff_feedback = String(feedback).slice(0, 255);
      const res = await request({ url: LOG_API, method: 'post', data: payload });
      if ((res && res.code && res.code !== 200) || (res && res.data && res.data.code && res.data.code !== 200)) {
        throw new Error('留痕写入失败')
      }
      const lg = await this.callService(SERVICES.log);
      this.logs = lg;
      return res
    },
    async viewOnce(silent) {
      if (!this.current) return
      const key = String(this.current.statement_id);
      if (this.viewed[key]) {
        if (!silent) msg('本单本次会话已记录「查看」留痕');
        return
      }
      try {
        await this.writeLog('查看');
        this.viewed[key] = 1;
        if (!silent) msg('已写「查看」留痕，本单 +1 条', 'success');
      } catch (e) {
        msg((e && e.message) || '留痕写入失败');
      }
    },
    async putState(value) {
      const one = await request({ url: STMT_API + '/' + this.current.statement_id, method: 'get' });
      const full = { ...(bodyOf(one) || {}) };
      delete full.id;
      full.state_status = value;
      const res = await request({ url: STMT_API + '/' + this.current.statement_id, method: 'put', data: full });
      return res
    },
    async confirmAll() {
      if (!this.current || this.current.state_key !== 'wait') {
        msg('该单已确认或有差异，不可重复确认');
        return
      }
      this.saving = true;
      try {
        await this.writeLog('确认');
        await this.putState('390663119237681152');
        await this.load();
        msg('已整单确认：待确认 −1、已确认 +1，留痕 +1 条', 'success');
      } catch (e) {
        msg('确认失败：' + ((e && e.message) || '平台写入异常，请重试'));
      } finally {
        this.saving = false;
      }
    },
    download() {
      if (!this.current) return
      this.writeLog('下载').catch(() => {});
      const rows = [['对账单号', '期间', '客户', '应收金额', '明细条数', '明细合计', '差额']];
      rows.push([this.current.statement_no, this.current.period_name, this.current.party_name || '',
        this.money(this.current.amount), String(this.curBills.length), this.money(this.billsSum), this.money(this.diffAmount)]);
      this.curBills.forEach(b => rows.push([b.bill_no, b.due_date || '', '', this.money(b.bill_amount), '', '', '']));
      const csv = rows.map(r => r.map(c => '"' + String(c).replace(/"/g, '""') + '"').join(',')).join('\n');
      const name = '对账单-' + this.current.statement_no + '.csv';
      if (typeof window !== 'undefined' && typeof window.saveAs === 'function') {
        window.saveAs(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }), name);
        msg('已写入「下载」留痕并导出 ' + name, 'success');
      } else {
        msg('已写入「下载」留痕；当前宿主不支持文件落盘');
      }
    },
    openDiff() {
      if (!this.current) return
      this.diffText = '';
      this.diffErr = '';
      this.diffOpen = true;
      if (!this.orders.length) {
        this.callService(SERVICES.order).then(rows => { this.orders = rows; }).catch(() => {});
      }
    },
    resetDiff() {
      this.diffErr = '';
    },
    async submitDiff() {
      const text = (this.diffText || '').trim();
      if (!text) {
        this.diffErr = '差异说明必填，请写清差异原因';
        return
      }
      if (text.length < 5) {
        this.diffErr = '差异说明至少 5 个字，便于财务核对';
        return
      }
      if (text.length > 255) {
        this.diffErr = '差异说明不超过 255 字';
        return
      }
      this.saving = true;
      try {
        if (!this.orders.length) this.orders = await this.callService(SERVICES.order);
        const order = this.orders[0] || {};
        const tno = 'DZ' + String(this.current.statement_no || '').replace(/[^0-9A-Za-z]/g, '').slice(-6) + '-' + Date.now().toString().slice(-6);
        await this.writeLog('确认', text);
        await this.putState('390663119300595712');
        const tRes = await request({
          url: TICKET_API,
          method: 'post',
          data: {
            ticket_no: tno,
            ticket_status: TK_WAIT,
            problem_type: PROBLEM_TYPE,
            sale_order_id: order.order_id,
            user_id: 1,
            problem_text: '对账单 ' + this.current.statement_no + ' 差异反馈：' + text
          }
        });
        const tBody = bodyOf(tRes) || {};
        if (tBody.code && tBody.code !== 200) throw new Error(tBody.msg || '工单创建失败')
        this.ticketNo = tno;
        this.diffOpen = false;
        await this.load();
        this.ticketTip = '已转单：工单号 ' + tno + '（待受理），对账单状态→有差异';
        msg('差异反馈已提交，工单 ' + tno + ' 待受理', 'success');
      } catch (e) {
        this.diffErr = '提交失败：' + ((e && e.message) || '平台写入异常');
      } finally {
        this.saving = false;
      }
    }
  }
};

const _hoisted_1 = {
  class: "dz",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "dz-grid" };
const _hoisted_3 = { class: "dz-left" };
const _hoisted_4 = { class: "dz-tools" };
const _hoisted_5 = { class: "dz-field" };
const _hoisted_6 = { class: "dz-field dz-field--grow" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "dz-tab" };
const _hoisted_9 = { class: "dz-tab__num" };
const _hoisted_10 = { class: "dz-list" };
const _hoisted_11 = {
  key: 0,
  class: "dz-state dz-state--loading"
};
const _hoisted_12 = {
  key: 1,
  class: "dz-state dz-state--err"
};
const _hoisted_13 = {
  key: 2,
  class: "dz-state"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "dz-row__top" };
const _hoisted_16 = { class: "dz-row__no" };
const _hoisted_17 = { class: "dz-row__mid" };
const _hoisted_18 = { class: "dz-row__period" };
const _hoisted_19 = { class: "dz-row__amount" };
const _hoisted_20 = { class: "dz-row__foot" };
const _hoisted_21 = { class: "dz-row__party" };
const _hoisted_22 = { class: "dz-pager" };
const _hoisted_23 = { class: "dz-pager__hint" };
const _hoisted_24 = { class: "dz-right" };
const _hoisted_25 = {
  key: 0,
  class: "dz-empty"
};
const _hoisted_26 = { class: "dz-head" };
const _hoisted_27 = { class: "dz-head__main" };
const _hoisted_28 = { class: "dz-head__no" };
const _hoisted_29 = { class: "dz-head__period" };
const _hoisted_30 = { class: "dz-head__side" };
const _hoisted_31 = { class: "dz-head__party" };
const _hoisted_32 = { class: "dz-head__amount" };
const _hoisted_33 = { class: "dz-card" };
const _hoisted_34 = { class: "dz-card__head" };
const _hoisted_35 = { class: "dz-card__badge" };
const _hoisted_36 = {
  key: 0,
  class: "dz-miss"
};
const _hoisted_37 = { class: "dz-num" };
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "dz-check__num" };
const _hoisted_40 = { class: "dz-check__num" };
const _hoisted_41 = { class: "dz-check__diff" };
const _hoisted_42 = { class: "dz-card" };
const _hoisted_43 = { class: "dz-card__head" };
const _hoisted_44 = { class: "dz-card__badge" };
const _hoisted_45 = { class: "dz-acts" };
const _hoisted_46 = ["disabled"];
const _hoisted_47 = ["disabled"];
const _hoisted_48 = ["disabled"];
const _hoisted_49 = ["disabled"];
const _hoisted_50 = {
  key: 0,
  class: "dz-hint"
};
const _hoisted_51 = {
  key: 0,
  class: "dz-tip"
};
const _hoisted_52 = ["href"];
const _hoisted_53 = { class: "dz-timeline" };
const _hoisted_54 = { class: "dz-timeline__act" };
const _hoisted_55 = { class: "dz-timeline__time" };
const _hoisted_56 = {
  key: 0,
  class: "dz-timeline__fb"
};
const _hoisted_57 = {
  key: 0,
  class: "dz-timeline__empty"
};
const _hoisted_58 = { class: "dz-diff" };
const _hoisted_59 = { class: "dz-diff__row" };
const _hoisted_60 = { class: "dz-diff__row" };
const _hoisted_61 = {
  key: 0,
  class: "dz-diff__row"
};
const _hoisted_62 = ["disabled"];
const _hoisted_63 = ["disabled"];
const _hoisted_64 = { class: "dz-timeline dz-timeline--drawer" };
const _hoisted_65 = { class: "dz-timeline__act" };
const _hoisted_66 = { class: "dz-timeline__time" };
const _hoisted_67 = {
  key: 0,
  class: "dz-timeline__fb"
};
const _hoisted_68 = {
  key: 0,
  class: "dz-timeline__empty"
};

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("label", _hoisted_5, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "dz-field__label" }, "期间", -1)),
            createVNode(_component_el_select, {
              modelValue: $data.period,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.period) = $event)),
              size: "small",
              class: "dz-select",
              onChange: $options.onFilter
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部期间",
                  value: "ALL"
                }),
                (openBlock(true), createElementBlock(Fragment, null, renderList($options.periodOptions, (p) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: p,
                    label: p,
                    value: p
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue", "onChange"])
          ]),
          createElementVNode("label", _hoisted_6, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "dz-field__label" }, "单号", -1)),
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => (($data.keyword) = $event)),
              class: "dz-input",
              type: "text",
              placeholder: "输入对账单号筛选",
              onInput: _cache[2] || (_cache[2] = (...args) => ($options.onFilter && $options.onFilter(...args)))
            }, null, 544), [
              [vModelText, $data.keyword]
            ])
          ]),
          createElementVNode("button", {
            type: "button",
            class: "dz-btn dz-btn--ghost",
            disabled: $data.loading,
            onClick: _cache[3] || (_cache[3] = (...args) => ($options.load && $options.load(...args)))
          }, toDisplayString($data.loading ? '刷新中' : '刷新'), 9, _hoisted_7)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: $data.tab,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => (($data.tab) = $event)),
          class: "dz-tabs",
          onTabChange: $options.onTab
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.tabs, (t) => {
              return (openBlock(), createBlock(_component_el_tab_pane, {
                key: t.key,
                name: t.key
              }, {
                label: withCtx(() => [
                  createElementVNode("span", _hoisted_8, [
                    createElementVNode("i", {
                      class: normalizeClass(["dz-dot", 'dz-dot--' + t.key])
                    }, null, 2),
                    createTextVNode(toDisplayString(t.label) + " ", 1),
                    createElementVNode("em", _hoisted_9, toDisplayString(t.count), 1)
                  ])
                ]),
                _: 2
              }, 1032, ["name"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"]),
        createElementVNode("div", _hoisted_10, [
          ($data.loading)
            ? (openBlock(), createElementBlock("p", _hoisted_11, "加载中，正在读取我的对账单…"))
            : ($data.error)
              ? (openBlock(), createElementBlock("p", _hoisted_12, [
                  createTextVNode(toDisplayString($data.error) + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-link",
                    onClick: _cache[5] || (_cache[5] = (...args) => ($options.load && $options.load(...args)))
                  }, "重试")
                ]))
              : (!$options.tabRows.length)
                ? (openBlock(), createElementBlock("p", _hoisted_13, "空态：该状态下暂无对账单，可切换期间或页签"))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList($options.pageRows, (row) => {
                    return (openBlock(), createElementBlock("button", {
                      key: row.statement_id,
                      type: "button",
                      class: normalizeClass(["dz-row", { 'is-active': String(row.statement_id) === String($data.selectedId) }]),
                      onClick: $event => ($options.select(row))
                    }, [
                      createElementVNode("span", _hoisted_15, [
                        createElementVNode("strong", _hoisted_16, toDisplayString(row.statement_no), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["dz-tag", 'dz-tag--' + row.state_key])
                        }, toDisplayString(row.state_label), 3)
                      ]),
                      createElementVNode("span", _hoisted_17, [
                        createElementVNode("span", _hoisted_18, toDisplayString(row.period_name), 1),
                        createElementVNode("span", _hoisted_19, "¥" + toDisplayString($options.money(row.amount)), 1)
                      ]),
                      createElementVNode("span", _hoisted_20, [
                        createElementVNode("span", _hoisted_21, toDisplayString(row.party_name || '—'), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["dz-row__bills", { 'is-miss': !Number(row.bill_count) }])
                        }, " 明细 " + toDisplayString(Number(row.bill_count) || 0) + " 条 ", 3)
                      ])
                    ], 10, _hoisted_14))
                  }), 128))
        ]),
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_el_pagination, {
            "current-page": $data.page,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => (($data.page) = $event)),
            "page-size": $data.PAGE_SIZE,
            total: $options.tabRows.length,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: $options.onPage
          }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"]),
          createElementVNode("span", _hoisted_23, "共 " + toDisplayString($options.tabRows.length) + " 单 · 每页 " + toDisplayString($data.PAGE_SIZE) + " · 期间倒序", 1)
        ])
      ]),
      createElementVNode("section", _hoisted_24, [
        (!$options.current)
          ? (openBlock(), createElementBlock("p", _hoisted_25, "空态：请选择左侧对账单，右栏显示明细与确认"))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("header", _hoisted_26, [
                createElementVNode("div", _hoisted_27, [
                  createElementVNode("strong", _hoisted_28, toDisplayString($options.current.statement_no), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["dz-tag", 'dz-tag--' + $options.current.state_key])
                  }, toDisplayString($options.current.state_label), 3),
                  createElementVNode("span", _hoisted_29, "期间 " + toDisplayString($options.current.period_name), 1)
                ]),
                createElementVNode("div", _hoisted_30, [
                  createElementVNode("span", _hoisted_31, toDisplayString($options.current.party_name || '—'), 1),
                  createElementVNode("span", _hoisted_32, "¥" + toDisplayString($options.money($options.current.amount)), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_33, [
                createElementVNode("div", _hoisted_34, [
                  _cache[20] || (_cache[20] = createElementVNode("span", { class: "dz-card__title" }, "关联应收单明细", -1)),
                  createElementVNode("span", _hoisted_35, toDisplayString($options.curBills.length) + " 条", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-link dz-link--right",
                    onClick: _cache[7] || (_cache[7] = (...args) => ($options.recheck && $options.recheck(...args)))
                  }, "重新核对")
                ]),
                (!$options.curBills.length)
                  ? (openBlock(), createElementBlock("p", _hoisted_36, "明细缺失，请联系财务（本单在对账单内无关联应收单，不按 0 元处理）"))
                  : (openBlock(), createBlock(_component_el_table, {
                      key: 1,
                      data: $options.curBills,
                      size: "small",
                      class: "dz-table",
                      "show-header": true
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_table_column, {
                          prop: "bill_no",
                          label: "应收单号",
                          "min-width": "150"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "金额",
                          width: "120",
                          align: "right"
                        }, {
                          default: withCtx((s) => [
                            createElementVNode("span", _hoisted_37, "¥" + toDisplayString($options.money(s.row.bill_amount)), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          label: "到期日",
                          width: "120"
                        }, {
                          default: withCtx((s) => [
                            createElementVNode("span", {
                              class: normalizeClass({ 'dz-overdue': $options.isOverdue(s.row.due_date) })
                            }, toDisplayString(s.row.due_date || '—'), 3)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_table_column, {
                          prop: "settle_label",
                          label: "结算状态",
                          width: "100"
                        }),
                        createVNode(_component_el_table_column, {
                          label: "",
                          width: "72"
                        }, {
                          default: withCtx((s) => [
                            createElementVNode("button", {
                              type: "button",
                              class: "dz-link",
                              onClick: $event => ($options.openBill(s.row))
                            }, "查看", 8, _hoisted_38)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["data"])),
                createElementVNode("div", {
                  class: normalizeClass(["dz-check", $options.checkTone])
                }, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "dz-check__label" }, "明细合计", -1)),
                  createElementVNode("b", _hoisted_39, "¥" + toDisplayString($options.money($options.billsSum)), 1),
                  _cache[22] || (_cache[22] = createElementVNode("span", { class: "dz-check__vs" }, "对账单应收", -1)),
                  createElementVNode("b", _hoisted_40, "¥" + toDisplayString($options.money($options.current.amount)), 1),
                  createElementVNode("span", _hoisted_41, toDisplayString($options.diffText), 1)
                ], 2)
              ]),
              createElementVNode("div", _hoisted_42, [
                createElementVNode("div", _hoisted_43, [
                  _cache[23] || (_cache[23] = createElementVNode("span", { class: "dz-card__title" }, "整单确认与留痕", -1)),
                  createElementVNode("span", _hoisted_44, toDisplayString($options.curLogs.length) + " 条留痕", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-link dz-link--right",
                    onClick: _cache[8] || (_cache[8] = $event => ($data.drawerOpen = true))
                  }, "全部留痕")
                ]),
                createElementVNode("div", _hoisted_45, [
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-btn",
                    disabled: $data.saving || $options.current.state_key !== 'wait',
                    onClick: _cache[9] || (_cache[9] = (...args) => ($options.confirmAll && $options.confirmAll(...args)))
                  }, toDisplayString($data.saving ? '提交中…' : '整单确认'), 9, _hoisted_46),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-btn dz-btn--ghost",
                    disabled: $data.saving,
                    onClick: _cache[10] || (_cache[10] = (...args) => ($options.viewOnce && $options.viewOnce(...args)))
                  }, "查看（留痕）", 8, _hoisted_47),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-btn dz-btn--ghost",
                    disabled: $data.saving,
                    onClick: _cache[11] || (_cache[11] = (...args) => ($options.download && $options.download(...args)))
                  }, "下载对账单", 8, _hoisted_48),
                  createElementVNode("button", {
                    type: "button",
                    class: "dz-btn dz-btn--warn",
                    disabled: $data.saving,
                    onClick: _cache[12] || (_cache[12] = (...args) => ($options.openDiff && $options.openDiff(...args)))
                  }, "差异反馈转单", 8, _hoisted_49),
                  ($options.current.state_key !== 'wait')
                    ? (openBlock(), createElementBlock("span", _hoisted_50, " 该单当前为「" + toDisplayString($options.current.state_label) + "」，不可重复确认 ", 1))
                    : createCommentVNode("", true)
                ]),
                ($data.ticketTip)
                  ? (openBlock(), createElementBlock("p", _hoisted_51, [
                      createTextVNode(toDisplayString($data.ticketTip) + " ", 1),
                      createElementVNode("a", {
                        class: "dz-link",
                        href: $options.khShUrl,
                        target: "_blank",
                        rel: "noopener"
                      }, "去 kh-sh 定位", 8, _hoisted_52)
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("ul", _hoisted_53, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.curLogs.slice(0, 6), (l) => {
                    return (openBlock(), createElementBlock("li", {
                      key: l.log_id,
                      class: "dz-timeline__item"
                    }, [
                      createElementVNode("span", {
                        class: normalizeClass(["dz-timeline__dot", 'dz-timeline__dot--' + $options.actionTone(l.confirm_action)])
                      }, null, 2),
                      createElementVNode("span", _hoisted_54, toDisplayString(l.confirm_action), 1),
                      createElementVNode("span", _hoisted_55, toDisplayString(l.view_time || '—'), 1),
                      (l.diff_feedback)
                        ? (openBlock(), createElementBlock("span", _hoisted_56, toDisplayString(l.diff_feedback), 1))
                        : createCommentVNode("", true)
                    ]))
                  }), 128)),
                  (!$options.curLogs.length)
                    ? (openBlock(), createElementBlock("li", _hoisted_57, "暂无留痕（查看/下载/确认各写 1 条）"))
                    : createCommentVNode("", true)
                ])
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.diffOpen,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => (($data.diffOpen) = $event)),
      title: "差异反馈转单",
      width: "520px",
      "close-on-click-modal": false,
      onClosed: $options.resetDiff
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "dz-btn dz-btn--ghost",
          disabled: $data.saving,
          onClick: _cache[14] || (_cache[14] = $event => ($data.diffOpen = false))
        }, "取消", 8, _hoisted_62),
        createElementVNode("button", {
          type: "button",
          class: "dz-btn dz-btn--warn",
          disabled: $data.saving,
          onClick: _cache[15] || (_cache[15] = (...args) => ($options.submitDiff && $options.submitDiff(...args)))
        }, toDisplayString($data.saving ? '提交中…' : '提交并转单'), 9, _hoisted_63)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_58, [
          createElementVNode("p", _hoisted_59, [
            _cache[24] || (_cache[24] = createElementVNode("span", null, "对账单", -1)),
            createElementVNode("b", null, toDisplayString($options.current ? $options.current.statement_no : ''), 1)
          ]),
          createElementVNode("p", _hoisted_60, [
            _cache[25] || (_cache[25] = createElementVNode("span", null, "应收金额", -1)),
            createElementVNode("b", null, "¥" + toDisplayString($options.current ? $options.money($options.current.amount) : '0.00'), 1)
          ]),
          ($options.current)
            ? (openBlock(), createElementBlock("p", _hoisted_61, [
                _cache[26] || (_cache[26] = createElementVNode("span", null, "明细差额", -1)),
                createElementVNode("b", null, toDisplayString($options.diffText), 1)
              ]))
            : createCommentVNode("", true),
          _cache[27] || (_cache[27] = createElementVNode("label", { class: "dz-diff__label" }, "差异说明（必填，≤255 字）", -1)),
          withDirectives(createElementVNode("textarea", {
            "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => (($options.diffText) = $event)),
            class: "dz-textarea",
            maxlength: "255",
            rows: "4",
            placeholder: "写清哪笔应收单、差多少、与财务核对结论"
          }, null, 512), [
            [vModelText, $options.diffText]
          ]),
          createElementVNode("p", {
            class: normalizeClass(["dz-diff__count", { 'is-err': $data.diffErr }])
          }, toDisplayString($data.diffErr || ($options.diffText.length + ' / 255')), 3),
          _cache[28] || (_cache[28] = createElementVNode("p", { class: "dz-diff__note" }, "提交后：本单状态→有差异、写 1 条确认留痕、并生成售后工单（待受理），可跳 kh-sh 定位。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "onClosed"]),
    createVNode(_component_el_drawer, {
      modelValue: $data.drawerOpen,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => (($data.drawerOpen) = $event)),
      title: "本单留痕",
      size: "420px"
    }, {
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_64, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.curLogs, (l) => {
            return (openBlock(), createElementBlock("li", {
              key: l.log_id,
              class: "dz-timeline__item"
            }, [
              createElementVNode("span", {
                class: normalizeClass(["dz-timeline__dot", 'dz-timeline__dot--' + $options.actionTone(l.confirm_action)])
              }, null, 2),
              createElementVNode("span", _hoisted_65, toDisplayString(l.confirm_action), 1),
              createElementVNode("span", _hoisted_66, toDisplayString(l.view_time || '—'), 1),
              (l.diff_feedback)
                ? (openBlock(), createElementBlock("span", _hoisted_67, toDisplayString(l.diff_feedback), 1))
                : createCommentVNode("", true)
            ]))
          }), 128)),
          (!$options.curLogs.length)
            ? (openBlock(), createElementBlock("li", _hoisted_68, "空态：本单暂无留痕"))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-d35747f8"]]);

export { Page, Page as default };
