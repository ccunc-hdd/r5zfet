const { resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withCtx, normalizeClass, createCommentVNode, Fragment, renderList, withModifiers, createTextVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SVC = {
  receipt: '/api/lc/data-service/wod_receipt_pool',
  payment: '/api/lc/data-service/wod_payment_pool',
  bill: '/api/lc/data-service/wod_bill_pool',
  trace: '/api/lc/data-service/wod_writeoff_trace'
};

const RECEIPT_DONE = '390663125432668160';
const PAYMENT_DONE = '390663130490998784';
const BILL_SETTLED = '390663114200322048';
const BILL_PART = '390663114170961920';
const BATCH_SIZE = 20;
const PAGE_SIZE = 10;

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function fmtMoney(v) {
  return num(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function toast(kind, msg) {
  const ep = typeof window !== 'undefined' ? window.ElementPlus : null;
  const api = ep && ep.ElMessage;
  if (api && typeof api[kind] === 'function') api[kind](msg);
}
function confirmBox(msg) {
  const ep = typeof window !== 'undefined' ? window.ElementPlus : null;
  const api = ep && ep.ElMessageBox;
  if (api && typeof api.confirm === 'function') {
    return api.confirm(msg, '确认核销', { type: 'warning' }).then(() => true).catch(() => false);
  }
  return Promise.resolve(true);
}
function pickRows(res) {
  const body = (res && res.data) || {};
  const payload = body.data && (body.data.rows || body.data.list) ? body.data : body;
  return payload.rows || payload.list || payload.data || [];
}

const _sfc_main = {
  name: 'WriteoffDrag',
  data() {
    return {
      recvRows: [],
      payRows: [],
      billRows: [],
      traceRows: [],
      loading: { receipt: true, payment: true, bill: true, trace: true },
      err: { receipt: false, payment: false, bill: false, trace: false },
      asOfText: nowText(),
      leftTab: 'receipt',
      rightTab: 'ar',
      leftPage: 1,
      rightPage: 1,
      pageSize: PAGE_SIZE,
      selectedLeftId: '',
      selectedRightId: '',
      leftChecked: [],
      rightChecked: [],
      blockVisible: false,
      blockInfo: { woNo: '', billNo: '', kind: '', amount: 0, remaining: 0, diff: 0, reason: '' },
      failVisible: false,
      failRows: [],
      traceVisible: false,
      traceTab: 'done',
      batch: { running: false, total: 0, done: 0, ok: 0, fail: 0 }
    };
  },
  computed: {
    loadingAny() {
      return Object.keys(this.loading).some((k) => this.loading[k]);
    },
    recvPending() {
      return this.recvRows.filter((r) => r.status_label === '待核销')
        .sort((a, b) => String(b.biz_date).localeCompare(String(a.biz_date)) || String(a.writeoff_no).localeCompare(String(b.writeoff_no)));
    },
    payPending() {
      return this.payRows.filter((r) => r.status_label === '待核销')
        .sort((a, b) => String(b.biz_date).localeCompare(String(a.biz_date)) || String(a.writeoff_no).localeCompare(String(b.writeoff_no)));
    },
    arPending() {
      return this.billRows.filter((r) => r.type_label === '应收' && r.status_label !== '已结清' && r.party_name)
        .sort((a, b) => String(a.party_name).localeCompare(String(b.party_name), 'zh') || num(b.aging_days) - num(a.aging_days));
    },
    apPending() {
      return this.billRows.filter((r) => r.type_label === '应付' && r.status_label !== '已结清' && r.party_name)
        .sort((a, b) => String(a.party_name).localeCompare(String(b.party_name), 'zh') || num(b.aging_days) - num(a.aging_days));
    },
    leftRows() {
      return this.leftTab === 'receipt' ? this.recvPending : this.payPending;
    },
    rightRows() {
      return this.rightTab === 'ar' ? this.arPending : this.apPending;
    },
    leftPageRows() {
      const start = (this.leftPage - 1) * this.pageSize;
      return this.leftRows.slice(start, start + this.pageSize);
    },
    rightPageRows() {
      const start = (this.rightPage - 1) * this.pageSize;
      return this.rightRows.slice(start, start + this.pageSize);
    },
    sumRecv() {
      return this.recvPending.reduce((s, r) => s + num(r.amount), 0);
    },
    sumPay() {
      return this.payPending.reduce((s, r) => s + num(r.amount), 0);
    },
    sumAr() {
      return this.arPending.reduce((s, r) => s + num(r.remaining_amount), 0);
    },
    sumAp() {
      return this.apPending.reduce((s, r) => s + num(r.remaining_amount), 0);
    },
    checkedLeftRows() {
      return this.leftRows.filter((r) => this.leftChecked.includes(r.wo_id));
    },
    checkedRightRows() {
      return this.rightRows.filter((r) => this.rightChecked.includes(r.bill_id));
    },
    pairs() {
      const lefts = this.checkedLeftRows.slice();
      const rights = this.checkedRightRows.slice();
      const used = [];
      const out = [];
      lefts.forEach((left) => {
        let best = -1;
        let bestDiff = Infinity;
        rights.forEach((right, i) => {
          if (used.includes(i)) return;
          const diff = num(left.amount) - num(right.remaining_amount);
          const score = Math.abs(diff);
          if (score < bestDiff) {
            bestDiff = score;
            best = i;
          }
        });
        if (best >= 0) {
          used.push(best);
          const right = rights[best];
          out.push({
            key: left.wo_id + '_' + right.bill_id,
            left: left,
            right: right,
            diff: num(left.amount) - num(right.remaining_amount)
          });
        }
      });
      return out;
    },
    writable() {
      return this.pairs.length > 0 && this.checkedLeftRows.length === this.checkedRightRows.length;
    },
    progressPct() {
      return this.batch.total ? Math.round((this.batch.done / this.batch.total) * 100) : 0;
    },
    selectedLeft() {
      return this.leftRows.find((r) => r.wo_id === this.selectedLeftId) || null;
    },
    selectedRight() {
      return this.rightRows.find((r) => r.bill_id === this.selectedRightId) || null;
    },
    traceDone() {
      return this.traceRows.filter((r) => r.status_label === '已核销');
    },
    traceVoid() {
      return this.traceRows.filter((r) => r.status_label === '已作废');
    },
    leftListHref() {
      return this.leftTab === 'receipt' ? '/dynamic/lc_receipt_writeoff_jxc/list' : '/dynamic/lc_payment_writeoff_jxc/list';
    }
  },
  watch: {
    leftRows() {
      this.leftPage = 1;
      this.leftChecked = [];
      if (this.leftRows.length) this.selectedLeftId = this.leftRows[0].wo_id;
    },
    rightRows() {
      this.rightPage = 1;
      this.rightChecked = [];
    }
  },
  mounted() {
    this.loadAll();
    window.addEventListener('keydown', this.onKey);
  },
  beforeUnmount() {
    window.removeEventListener('keydown', this.onKey);
  },
  methods: {
    fmtMoney,
    statusTone(label) {
      if (label === '已作废') return 'danger';
      if (label === '已核销' || label === '已结清') return 'success';
      if (label === '部分核销') return 'warn';
      return 'primary';
    },
    diffTone(diff) {
      if (diff > 0.01) return 'danger';
      if (diff < -0.01) return 'warn';
      return 'success';
    },
    onKey(e) {
      if (e.key === 'r' || e.key === 'R') this.loadAll();
      if (e.key === 'Escape') {
        this.blockVisible = false;
        this.failVisible = false;
        this.traceVisible = false;
      }
    },
    async loadReceipt() {
      this.loading.receipt = true;
      this.err.receipt = false;
      try {
        const res = await request.get(SVC.receipt, { params: { page: 1, perPage: 500 } });
        this.recvRows = pickRows(res);
      } catch (e) {
        this.err.receipt = true;
      }
      this.loading.receipt = false;
    },
    async loadPayment() {
      this.loading.payment = true;
      this.err.payment = false;
      try {
        const res = await request.get(SVC.payment, { params: { page: 1, perPage: 500 } });
        this.payRows = pickRows(res);
      } catch (e) {
        this.err.payment = true;
      }
      this.loading.payment = false;
    },
    async loadBills() {
      this.loading.bill = true;
      this.err.bill = false;
      try {
        const res = await request.get(SVC.bill, { params: { page: 1, perPage: 500 } });
        this.billRows = pickRows(res);
      } catch (e) {
        this.err.bill = true;
      }
      this.loading.bill = false;
    },
    async loadTrace() {
      this.loading.trace = true;
      this.err.trace = false;
      try {
        const res = await request.get(SVC.trace, { params: { page: 1, perPage: 500 } });
        this.traceRows = pickRows(res);
      } catch (e) {
        this.err.trace = true;
      }
      this.loading.trace = false;
    },
    async loadAll() {
      this.asOfText = nowText();
      await Promise.all([this.loadReceipt(), this.loadPayment(), this.loadBills(), this.loadTrace()]);
      const first = this.leftRows[0];
      if (first && !this.selectedLeftId) this.selectedLeftId = first.wo_id;
    },
    onLeftTab() {
      this.leftPage = 1;
      this.leftChecked = [];
      this.rightTab = this.leftTab === 'receipt' ? 'ar' : 'ap';
      this.rightPage = 1;
      this.rightChecked = [];
    },
    onRightTab() {
      this.rightPage = 1;
      this.rightChecked = [];
    },
    onLeftPage(p) {
      this.leftPage = p;
    },
    onRightPage(p) {
      this.rightPage = p;
    },
    selectLeft(row) {
      this.selectedLeftId = row.wo_id;
    },
    selectRight(row) {
      this.selectedRightId = row.bill_id;
    },
    toggleLeft(row) {
      if (row.status_label !== '待核销') return;
      const i = this.leftChecked.indexOf(row.wo_id);
      if (i >= 0) this.leftChecked.splice(i, 1);
      else this.leftChecked.push(row.wo_id);
    },
    toggleRight(row) {
      if (row.status_label === '已结清') return;
      const i = this.rightChecked.indexOf(row.bill_id);
      if (i >= 0) this.rightChecked.splice(i, 1);
      else this.rightChecked.push(row.bill_id);
    },
    clearPick() {
      this.leftChecked = [];
      this.rightChecked = [];
    },
    blockFor(pair, reason) {
      this.blockInfo = {
        woNo: pair.left.writeoff_no,
        billNo: pair.right.bill_no,
        kind: pair.right.type_label,
        amount: num(pair.left.amount),
        remaining: num(pair.right.remaining_amount),
        diff: Math.max(0, num(pair.left.amount) - num(pair.right.remaining_amount)),
        reason: reason
      };
      this.blockVisible = true;
    },
    validatePairs() {
      const bad = [];
      this.pairs.forEach((p) => {
        if (p.left.status_label === '已作废' || p.left.status_id === '390663125462028288' || p.left.status_id === '390663130520358912') {
          bad.push({ pair: p, reason: '该核销单已作废，不可核销' });
          return;
        }
        if (p.right.status_label === '已结清') {
          bad.push({ pair: p, reason: '该单据已结清，重复核销被拦截' });
          return;
        }
        if (p.diff > 0.01) {
          bad.push({ pair: p, reason: '核销金额大于单据余额，超额核销被拦截' });
        }
      });
      return bad;
    },
    async startWriteoff() {
      const bad = this.validatePairs();
      if (bad.length) {
        this.blockFor(bad[0].pair, bad[0].reason);
        return;
      }
      if (this.checkedLeftRows.length !== this.checkedRightRows.length) {
        toast('warning', '左右勾选数量不一致，未配对的单据不写库');
        return;
      }
      const ok = await confirmBox('确认核销 ' + this.pairs.length + ' 对单据？核销后单据状态与核销单状态不可回退。');
      if (!ok) return;
      const pairs = this.pairs.slice();
      this.batch = { running: true, total: pairs.length, done: 0, ok: 0, fail: 0 };
      this.failRows = [];
      for (let start = 0; start < pairs.length; start += BATCH_SIZE) {
        const chunk = pairs.slice(start, start + BATCH_SIZE);
        for (let i = 0; i < chunk.length; i += 1) {
          const r = await this.writePair(chunk[i]);
          this.batch.done += 1;
          if (r.ok) this.batch.ok += 1;
          else {
            this.batch.fail += 1;
            this.failRows.push({ wo_no: chunk[i].left.writeoff_no, bill_no: chunk[i].right.bill_no, reason: r.msg });
          }
        }
      }
      this.batch.running = false;
      await this.loadAll();
      this.verifyReadback(pairs);
      if (this.failRows.length) {
        this.failVisible = true;
        toast('warning', '核销完成 ' + this.batch.ok + ' 对，失败 ' + this.batch.fail + ' 对');
      } else {
        toast('success', '已核销 ' + this.batch.ok + ' 对，回读一致');
        this.clearPick();
      }
    },
    async writePair(pair) {
      const isReceipt = this.leftTab === 'receipt';
      const woTable = isReceipt ? 'lc_receipt_writeoff_jxc' : 'lc_payment_writeoff_jxc';
      const nextBill = num(pair.right.remaining_amount) - num(pair.left.amount) <= 0.01 ? BILL_SETTLED : BILL_PART;
      try {
        const woPayload = {
          writeoff_status: isReceipt ? RECEIPT_DONE : PAYMENT_DONE,
          writeoff_no: pair.left.writeoff_no,
          payment_no: pair.left.writeoff_no,
          recv_date: pair.left.biz_date,
          pay_date: pair.left.biz_date,
          recv_amount: pair.left.amount,
          pay_amount: pair.left.amount
        };
        await request.put('/lowCode/data/' + woTable + '/' + pair.left.wo_id, woPayload);
        const billPayload = {
          bill_no: pair.right.bill_no,
          bill_type: pair.right.type_id,
          bill_amount: pair.right.amount,
          due_date: pair.right.due_date,
          settle_status: nextBill
        };
        await request.put('/lowCode/data/lc_arap_bill_jxc/' + pair.right.bill_id, billPayload);
        if (String(pair.left.bill_id) !== String(pair.right.bill_id)) {
          await request.post('/lowCode/data/relations/bind', {
            mainTable: woTable,
            mainId: pair.left.wo_id,
            fieldName: 'bill_list',
            relateTable: 'lc_arap_bill_jxc',
            relateId: pair.right.bill_id
          });
        }
        return { ok: true };
      } catch (e) {
        return { ok: false, msg: '写库失败，原状态已保留' };
      }
    },
    verifyReadback(pairs) {
      pairs.forEach((p) => {
        const isReceipt = this.leftTab === 'receipt';
        const woRow = (isReceipt ? this.recvRows : this.payRows).find((r) => r.wo_id === p.left.wo_id);
        const billRow = this.billRows.find((r) => r.bill_id === p.right.bill_id);
        const woOk = woRow && woRow.status_label === '已核销';
        const billOk = billRow && (billRow.status_label === '已结清' || billRow.status_label === '部分核销');
        if (!woOk || !billOk) {
          this.failRows.push({ wo_no: p.left.writeoff_no, bill_no: p.right.bill_no, reason: '回读三处状态不一致' });
        }
      });
    }
  }
};

const _hoisted_1 = {
  class: "wd",
  "data-page-archetype": "A7"
};
const _hoisted_2 = { class: "wd-metrics" };
const _hoisted_3 = { class: "wd-metric" };
const _hoisted_4 = { class: "wd-metric__val" };
const _hoisted_5 = { class: "wd-metric__sub" };
const _hoisted_6 = { class: "wd-metric" };
const _hoisted_7 = { class: "wd-metric__val" };
const _hoisted_8 = { class: "wd-metric__sub" };
const _hoisted_9 = { class: "wd-metric" };
const _hoisted_10 = { class: "wd-metric__val" };
const _hoisted_11 = { class: "wd-metric__sub" };
const _hoisted_12 = { class: "wd-metric" };
const _hoisted_13 = { class: "wd-metric__val" };
const _hoisted_14 = { class: "wd-metric__sub" };
const _hoisted_15 = { class: "wd-metric wd-metric--pair" };
const _hoisted_16 = { class: "wd-metric__val" };
const _hoisted_17 = { class: "wd-tools" };
const _hoisted_18 = { class: "wd-asof" };
const _hoisted_19 = ["disabled"];
const _hoisted_20 = { class: "wd-body" };
const _hoisted_21 = { class: "wd-card wd-card--left" };
const _hoisted_22 = { class: "wd-cardhead" };
const _hoisted_23 = ["href"];
const _hoisted_24 = {
  key: 1,
  class: "wd-empty"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "wd-rowbody" };
const _hoisted_27 = { class: "wd-rowtop" };
const _hoisted_28 = { class: "wd-rowno" };
const _hoisted_29 = { class: "wd-rowsub" };
const _hoisted_30 = { class: "wd-party" };
const _hoisted_31 = { class: "wd-dim" };
const _hoisted_32 = { class: "wd-rowamt" };
const _hoisted_33 = { class: "wd-pagebar" };
const _hoisted_34 = { class: "wd-dim" };
const _hoisted_35 = {
  key: 1,
  class: "wd-empty"
};
const _hoisted_36 = ["onClick"];
const _hoisted_37 = { class: "wd-rowbody" };
const _hoisted_38 = { class: "wd-rowtop" };
const _hoisted_39 = { class: "wd-rowno" };
const _hoisted_40 = { class: "wd-rowsub" };
const _hoisted_41 = { class: "wd-party" };
const _hoisted_42 = { class: "wd-dim" };
const _hoisted_43 = { class: "wd-rowamt" };
const _hoisted_44 = { class: "wd-pagebar" };
const _hoisted_45 = { class: "wd-dim" };
const _hoisted_46 = { class: "wd-card wd-card--right" };
const _hoisted_47 = {
  key: 1,
  class: "wd-empty"
};
const _hoisted_48 = ["onClick"];
const _hoisted_49 = { class: "wd-rowbody" };
const _hoisted_50 = { class: "wd-rowtop" };
const _hoisted_51 = { class: "wd-rowno" };
const _hoisted_52 = { class: "wd-rowsub" };
const _hoisted_53 = { class: "wd-party" };
const _hoisted_54 = { class: "wd-dim" };
const _hoisted_55 = { class: "wd-rowmoney" };
const _hoisted_56 = { class: "wd-rowamt" };
const _hoisted_57 = { class: "wd-dim" };
const _hoisted_58 = { class: "wd-pagebar" };
const _hoisted_59 = { class: "wd-dim" };
const _hoisted_60 = {
  key: 1,
  class: "wd-empty"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "wd-rowbody" };
const _hoisted_63 = { class: "wd-rowtop" };
const _hoisted_64 = { class: "wd-rowno" };
const _hoisted_65 = { class: "wd-rowsub" };
const _hoisted_66 = { class: "wd-party" };
const _hoisted_67 = { class: "wd-dim" };
const _hoisted_68 = { class: "wd-rowmoney" };
const _hoisted_69 = { class: "wd-rowamt" };
const _hoisted_70 = { class: "wd-dim" };
const _hoisted_71 = { class: "wd-pagebar" };
const _hoisted_72 = { class: "wd-dim" };
const _hoisted_73 = { class: "wd-diff" };
const _hoisted_74 = { class: "wd-diff__head" };
const _hoisted_75 = { class: "wd-dim" };
const _hoisted_76 = { class: "wd-diff__pairs" };
const _hoisted_77 = {
  key: 0,
  class: "wd-diff__hint"
};
const _hoisted_78 = { class: "wd-pair__no" };
const _hoisted_79 = { class: "wd-pair__no" };
const _hoisted_80 = { class: "wd-pair__amt" };
const _hoisted_81 = { class: "wd-pair__diff" };
const _hoisted_82 = {
  key: 0,
  class: "wd-progress"
};
const _hoisted_83 = { class: "wd-progress__bar" };
const _hoisted_84 = { class: "wd-dim" };
const _hoisted_85 = { class: "wd-diff__foot" };
const _hoisted_86 = {
  key: 0,
  class: "wd-dim"
};
const _hoisted_87 = {
  key: 1,
  class: "wd-dim"
};
const _hoisted_88 = {
  key: 2,
  class: "wd-dim"
};
const _hoisted_89 = {
  key: 3,
  class: "wd-dim"
};
const _hoisted_90 = ["disabled"];
const _hoisted_91 = ["disabled"];
const _hoisted_92 = { class: "wd-block" };
const _hoisted_93 = { class: "wd-block__row" };
const _hoisted_94 = { class: "wd-block__row" };
const _hoisted_95 = { class: "wd-block__row" };
const _hoisted_96 = { class: "wd-block__row" };
const _hoisted_97 = { class: "wd-block__row" };
const _hoisted_98 = { class: "wd-block__row" };
const _hoisted_99 = { class: "is-danger" };
const _hoisted_100 = { class: "wd-block__reason" };

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[20] || (_cache[20] = createElementVNode("span", { class: "wd-metric__label" }, "收款待核销", -1)),
        createElementVNode("b", _hoisted_4, toDisplayString($options.fmtMoney($options.sumRecv)), 1),
        createElementVNode("span", _hoisted_5, toDisplayString($options.recvPending.length) + " 单", 1)
      ]),
      createElementVNode("div", _hoisted_6, [
        _cache[21] || (_cache[21] = createElementVNode("span", { class: "wd-metric__label" }, "付款待核销", -1)),
        createElementVNode("b", _hoisted_7, toDisplayString($options.fmtMoney($options.sumPay)), 1),
        createElementVNode("span", _hoisted_8, toDisplayString($options.payPending.length) + " 单", 1)
      ]),
      createElementVNode("div", _hoisted_9, [
        _cache[22] || (_cache[22] = createElementVNode("span", { class: "wd-metric__label" }, "应收待核销", -1)),
        createElementVNode("b", _hoisted_10, toDisplayString($options.fmtMoney($options.sumAr)), 1),
        createElementVNode("span", _hoisted_11, toDisplayString($options.arPending.length) + " 单", 1)
      ]),
      createElementVNode("div", _hoisted_12, [
        _cache[23] || (_cache[23] = createElementVNode("span", { class: "wd-metric__label" }, "应付待核销", -1)),
        createElementVNode("b", _hoisted_13, toDisplayString($options.fmtMoney($options.sumAp)), 1),
        createElementVNode("span", _hoisted_14, toDisplayString($options.apPending.length) + " 单", 1)
      ]),
      createElementVNode("div", _hoisted_15, [
        _cache[24] || (_cache[24] = createElementVNode("span", { class: "wd-metric__label" }, "已配对", -1)),
        createElementVNode("b", _hoisted_16, toDisplayString($options.pairs.length), 1),
        _cache[25] || (_cache[25] = createElementVNode("span", { class: "wd-metric__sub" }, "对 · 差额≤0.01 视为平", -1))
      ]),
      createElementVNode("div", _hoisted_17, [
        createElementVNode("span", _hoisted_18, "数据截至 " + toDisplayString($data.asOfText), 1),
        createElementVNode("button", {
          type: "button",
          class: "wd-btn wd-btn--ghost",
          disabled: $options.loadingAny,
          onClick: _cache[0] || (_cache[0] = (...args) => ($options.loadAll && $options.loadAll(...args)))
        }, toDisplayString($options.loadingAny ? '刷新中' : '刷新'), 9, _hoisted_19),
        createElementVNode("button", {
          type: "button",
          class: "wd-btn wd-btn--ghost",
          onClick: _cache[1] || (_cache[1] = $event => ($data.traceVisible = true))
        }, "留痕")
      ])
    ]),
    createElementVNode("div", _hoisted_20, [
      createElementVNode("section", _hoisted_21, [
        createElementVNode("header", _hoisted_22, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "wd-cardtitle" }, "待核销池", -1)),
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "wd-dim" }, "收款 / 付款 · 按到账日倒序", -1)),
          createElementVNode("a", {
            class: "wd-link",
            href: $options.leftListHref,
            target: "_blank",
            rel: "noopener"
          }, "查看全部", 8, _hoisted_23)
        ]),
        createVNode(_component_el_tabs, {
          modelValue: $data.leftTab,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => (($data.leftTab) = $event)),
          class: "wd-tabs",
          onTabChange: $options.onLeftTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '收款待核销 (' + $options.recvPending.length + ')',
              name: "receipt"
            }, {
              default: withCtx(() => [
                createElementVNode("div", {
                  class: normalizeClass(["wd-list", { 'is-loading': $data.loading.receipt }])
                }, [
                  ($data.err.receipt)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "wd-error",
                        onClick: _cache[2] || (_cache[2] = (...args) => ($options.loadReceipt && $options.loadReceipt(...args)))
                      }, " 取数异常，点此重试 "))
                    : (!$options.recvPending.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_24, "当前栏位无待核销单据"))
                      : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.leftPageRows, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.wo_id,
                      class: normalizeClass(["wd-row", { 'is-active': row.wo_id === $data.selectedLeftId, 'is-checked': $data.leftChecked.includes(row.wo_id) }]),
                      onClick: $event => ($options.selectLeft(row))
                    }, [
                      createVNode(_component_el_checkbox, {
                        "model-value": $data.leftChecked.includes(row.wo_id),
                        onChange: $event => ($options.toggleLeft(row)),
                        onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                      }, null, 8, ["model-value", "onChange"]),
                      createElementVNode("div", _hoisted_26, [
                        createElementVNode("div", _hoisted_27, [
                          createElementVNode("span", _hoisted_28, toDisplayString(row.writeoff_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wd-badge", 'is-' + $options.statusTone(row.status_label)])
                          }, toDisplayString(row.status_label), 3)
                        ]),
                        createElementVNode("div", _hoisted_29, [
                          createElementVNode("span", _hoisted_30, toDisplayString(row.party_name), 1),
                          createElementVNode("span", _hoisted_31, [
                            createTextVNode(toDisplayString(row.biz_date), 1),
                            (row.pay_method)
                              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                  createTextVNode(" · " + toDisplayString(row.pay_method), 1)
                                ], 64))
                              : createCommentVNode("", true)
                          ])
                        ])
                      ]),
                      createElementVNode("b", _hoisted_32, toDisplayString($options.fmtMoney(row.amount)), 1)
                    ], 10, _hoisted_25))
                  }), 128))
                ], 2),
                createElementVNode("div", _hoisted_33, [
                  createElementVNode("span", _hoisted_34, "共 " + toDisplayString($options.recvPending.length) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "prev, pager, next",
                    total: $options.recvPending.length,
                    "page-size": $data.pageSize,
                    "current-page": $data.leftPage,
                    onCurrentChange: $options.onLeftPage
                  }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '付款待核销 (' + $options.payPending.length + ')',
              name: "payment"
            }, {
              default: withCtx(() => [
                createElementVNode("div", {
                  class: normalizeClass(["wd-list", { 'is-loading': $data.loading.payment }])
                }, [
                  ($data.err.payment)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "wd-error",
                        onClick: _cache[4] || (_cache[4] = (...args) => ($options.loadPayment && $options.loadPayment(...args)))
                      }, "取数异常，点此重试"))
                    : (!$options.payPending.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_35, "当前栏位无待核销单据"))
                      : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.leftPageRows, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.wo_id,
                      class: normalizeClass(["wd-row", { 'is-active': row.wo_id === $data.selectedLeftId, 'is-checked': $data.leftChecked.includes(row.wo_id) }]),
                      onClick: $event => ($options.selectLeft(row))
                    }, [
                      createVNode(_component_el_checkbox, {
                        "model-value": $data.leftChecked.includes(row.wo_id),
                        onChange: $event => ($options.toggleLeft(row)),
                        onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"]))
                      }, null, 8, ["model-value", "onChange"]),
                      createElementVNode("div", _hoisted_37, [
                        createElementVNode("div", _hoisted_38, [
                          createElementVNode("span", _hoisted_39, toDisplayString(row.writeoff_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wd-badge", 'is-' + $options.statusTone(row.status_label)])
                          }, toDisplayString(row.status_label), 3)
                        ]),
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("span", _hoisted_41, toDisplayString(row.party_name), 1),
                          createElementVNode("span", _hoisted_42, [
                            createTextVNode(toDisplayString(row.biz_date), 1),
                            (row.pay_method)
                              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                  createTextVNode(" · " + toDisplayString(row.pay_method), 1)
                                ], 64))
                              : createCommentVNode("", true)
                          ])
                        ])
                      ]),
                      createElementVNode("b", _hoisted_43, toDisplayString($options.fmtMoney(row.amount)), 1)
                    ], 10, _hoisted_36))
                  }), 128))
                ], 2),
                createElementVNode("div", _hoisted_44, [
                  createElementVNode("span", _hoisted_45, "共 " + toDisplayString($options.payPending.length) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "prev, pager, next",
                    total: $options.payPending.length,
                    "page-size": $data.pageSize,
                    "current-page": $data.leftPage,
                    onCurrentChange: $options.onLeftPage
                  }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
                ])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"])
      ]),
      createElementVNode("section", _hoisted_46, [
        _cache[30] || (_cache[30] = createElementVNode("header", { class: "wd-cardhead" }, [
          createElementVNode("span", { class: "wd-cardtitle" }, "应收 / 应付待核销池"),
          createElementVNode("span", { class: "wd-dim" }, "按客户名升序 → 账龄降序")
        ], -1)),
        createVNode(_component_el_tabs, {
          modelValue: $data.rightTab,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => (($data.rightTab) = $event)),
          class: "wd-tabs",
          onTabChange: $options.onRightTab
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '应收待核销 (' + $options.arPending.length + ')',
              name: "ar"
            }, {
              default: withCtx(() => [
                createElementVNode("div", {
                  class: normalizeClass(["wd-list", { 'is-loading': $data.loading.bill }])
                }, [
                  ($data.err.bill)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "wd-error",
                        onClick: _cache[7] || (_cache[7] = (...args) => ($options.loadBills && $options.loadBills(...args)))
                      }, "取数异常，点此重试"))
                    : (!$options.arPending.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_47, "当前无待核销单据"))
                      : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.rightPageRows, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.bill_id,
                      class: normalizeClass(["wd-row", { 'is-active': row.bill_id === $data.selectedRightId, 'is-checked': $data.rightChecked.includes(row.bill_id) }]),
                      onClick: $event => ($options.selectRight(row))
                    }, [
                      createVNode(_component_el_checkbox, {
                        "model-value": $data.rightChecked.includes(row.bill_id),
                        onChange: $event => ($options.toggleRight(row)),
                        onClick: _cache[8] || (_cache[8] = withModifiers(() => {}, ["stop"]))
                      }, null, 8, ["model-value", "onChange"]),
                      createElementVNode("div", _hoisted_49, [
                        createElementVNode("div", _hoisted_50, [
                          createElementVNode("span", _hoisted_51, toDisplayString(row.bill_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wd-badge", 'is-' + $options.statusTone(row.status_label)])
                          }, toDisplayString(row.status_label), 3)
                        ]),
                        createElementVNode("div", _hoisted_52, [
                          createElementVNode("span", _hoisted_53, toDisplayString(row.party_name), 1),
                          createElementVNode("span", _hoisted_54, "到期 " + toDisplayString(row.due_date) + " · 账龄 " + toDisplayString(row.aging_days) + " 天", 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_55, [
                        createElementVNode("b", _hoisted_56, toDisplayString($options.fmtMoney(row.amount)), 1),
                        createElementVNode("span", _hoisted_57, "余额 " + toDisplayString($options.fmtMoney(row.remaining_amount)), 1)
                      ])
                    ], 10, _hoisted_48))
                  }), 128))
                ], 2),
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("span", _hoisted_59, "共 " + toDisplayString($options.arPending.length) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "prev, pager, next",
                    total: $options.arPending.length,
                    "page-size": $data.pageSize,
                    "current-page": $data.rightPage,
                    onCurrentChange: $options.onRightPage
                  }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
                ])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '应付待核销 (' + $options.apPending.length + ')',
              name: "ap"
            }, {
              default: withCtx(() => [
                createElementVNode("div", {
                  class: normalizeClass(["wd-list", { 'is-loading': $data.loading.bill }])
                }, [
                  ($data.err.bill)
                    ? (openBlock(), createElementBlock("div", {
                        key: 0,
                        class: "wd-error",
                        onClick: _cache[9] || (_cache[9] = (...args) => ($options.loadBills && $options.loadBills(...args)))
                      }, "取数异常，点此重试"))
                    : (!$options.apPending.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_60, "当前无待核销单据"))
                      : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList($options.rightPageRows, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.bill_id,
                      class: normalizeClass(["wd-row", { 'is-active': row.bill_id === $data.selectedRightId, 'is-checked': $data.rightChecked.includes(row.bill_id) }]),
                      onClick: $event => ($options.selectRight(row))
                    }, [
                      createVNode(_component_el_checkbox, {
                        "model-value": $data.rightChecked.includes(row.bill_id),
                        onChange: $event => ($options.toggleRight(row)),
                        onClick: _cache[10] || (_cache[10] = withModifiers(() => {}, ["stop"]))
                      }, null, 8, ["model-value", "onChange"]),
                      createElementVNode("div", _hoisted_62, [
                        createElementVNode("div", _hoisted_63, [
                          createElementVNode("span", _hoisted_64, toDisplayString(row.bill_no), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["wd-badge", 'is-' + $options.statusTone(row.status_label)])
                          }, toDisplayString(row.status_label), 3)
                        ]),
                        createElementVNode("div", _hoisted_65, [
                          createElementVNode("span", _hoisted_66, toDisplayString(row.party_name), 1),
                          createElementVNode("span", _hoisted_67, "到期 " + toDisplayString(row.due_date) + " · 账龄 " + toDisplayString(row.aging_days) + " 天", 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_68, [
                        createElementVNode("b", _hoisted_69, toDisplayString($options.fmtMoney(row.amount)), 1),
                        createElementVNode("span", _hoisted_70, "余额 " + toDisplayString($options.fmtMoney(row.remaining_amount)), 1)
                      ])
                    ], 10, _hoisted_61))
                  }), 128))
                ], 2),
                createElementVNode("div", _hoisted_71, [
                  createElementVNode("span", _hoisted_72, "共 " + toDisplayString($options.apPending.length) + " 条", 1),
                  createVNode(_component_el_pagination, {
                    small: "",
                    layout: "prev, pager, next",
                    total: $options.apPending.length,
                    "page-size": $data.pageSize,
                    "current-page": $data.rightPage,
                    onCurrentChange: $options.onRightPage
                  }, null, 8, ["total", "page-size", "current-page", "onCurrentChange"])
                ])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue", "onTabChange"]),
        createElementVNode("div", _hoisted_73, [
          createElementVNode("div", _hoisted_74, [
            _cache[28] || (_cache[28] = createElementVNode("span", { class: "wd-diff__title" }, "差异处理区", -1)),
            createElementVNode("span", _hoisted_75, toDisplayString($data.leftTab === 'receipt' ? '收款 → 应收' : '付款 → 应付') + " · 金额相等优先，差额≤0.01 视为平", 1)
          ]),
          createElementVNode("div", _hoisted_76, [
            (!$options.pairs.length)
              ? (openBlock(), createElementBlock("div", _hoisted_77, "在左右两栏勾选单据后自动配对，差额在此显示"))
              : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.pairs, (p) => {
              return (openBlock(), createElementBlock("div", {
                key: p.key,
                class: normalizeClass(["wd-pair", 'is-' + $options.diffTone(p.diff)])
              }, [
                createElementVNode("span", _hoisted_78, toDisplayString(p.left.writeoff_no), 1),
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "wd-pair__arrow" }, "→", -1)),
                createElementVNode("span", _hoisted_79, toDisplayString(p.right.bill_no), 1),
                createElementVNode("span", _hoisted_80, toDisplayString($options.fmtMoney(p.left.amount)) + " / 余额 " + toDisplayString($options.fmtMoney(p.right.remaining_amount)), 1),
                createElementVNode("span", _hoisted_81, toDisplayString(p.diff > 0.01 ? '超额 ' + $options.fmtMoney(p.diff) : (p.diff < -0.01 ? '差额 ' + $options.fmtMoney(-p.diff) : '差额 0.00')), 1)
              ], 2))
            }), 128))
          ]),
          ($data.batch.running)
            ? (openBlock(), createElementBlock("div", _hoisted_82, [
                createElementVNode("div", _hoisted_83, [
                  createElementVNode("i", {
                    style: normalizeStyle({ width: $options.progressPct + '%' })
                  }, null, 4)
                ]),
                createElementVNode("span", _hoisted_84, "已处理 " + toDisplayString($data.batch.done) + "/" + toDisplayString($data.batch.total) + "，成功 " + toDisplayString($data.batch.ok) + "，失败 " + toDisplayString($data.batch.fail), 1)
              ]))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_85, [
            ($options.selectedLeft)
              ? (openBlock(), createElementBlock("span", _hoisted_86, "已选 " + toDisplayString($options.selectedLeft.writeoff_no) + " · " + toDisplayString($options.fmtMoney($options.selectedLeft.amount)), 1))
              : (openBlock(), createElementBlock("span", _hoisted_87, "未选待核销单")),
            ($options.selectedRight)
              ? (openBlock(), createElementBlock("span", _hoisted_88, "已选 " + toDisplayString($options.selectedRight.bill_no) + " · 余额 " + toDisplayString($options.fmtMoney($options.selectedRight.remaining_amount)), 1))
              : (openBlock(), createElementBlock("span", _hoisted_89, "未选单据")),
            createElementVNode("button", {
              type: "button",
              class: "wd-btn wd-btn--ghost",
              disabled: !$options.pairs.length || $data.batch.running,
              onClick: _cache[12] || (_cache[12] = (...args) => ($options.clearPick && $options.clearPick(...args)))
            }, "清空选择", 8, _hoisted_90),
            createElementVNode("button", {
              type: "button",
              class: "wd-btn",
              disabled: !$options.writable || $data.batch.running,
              onClick: _cache[13] || (_cache[13] = (...args) => ($options.startWriteoff && $options.startWriteoff(...args)))
            }, toDisplayString($data.batch.running ? '核销中' : ($options.pairs.length > 1 ? '批量核销 (' + $options.pairs.length + ')' : '核销')), 9, _hoisted_91)
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.blockVisible,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => (($data.blockVisible) = $event)),
      title: "核销拦截",
      width: "480px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wd-btn",
          onClick: _cache[14] || (_cache[14] = $event => ($data.blockVisible = false))
        }, "知道了")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_92, [
          createElementVNode("div", _hoisted_93, [
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "wd-dim" }, "核销单号", -1)),
            createElementVNode("b", null, toDisplayString($data.blockInfo.woNo), 1)
          ]),
          createElementVNode("div", _hoisted_94, [
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "wd-dim" }, "单据号", -1)),
            createElementVNode("b", null, toDisplayString($data.blockInfo.billNo), 1)
          ]),
          createElementVNode("div", _hoisted_95, [
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "wd-dim" }, "单据类型", -1)),
            createElementVNode("b", null, toDisplayString($data.blockInfo.kind), 1)
          ]),
          createElementVNode("div", _hoisted_96, [
            _cache[34] || (_cache[34] = createElementVNode("span", { class: "wd-dim" }, "收款/付款金额", -1)),
            createElementVNode("b", null, toDisplayString($options.fmtMoney($data.blockInfo.amount)), 1)
          ]),
          createElementVNode("div", _hoisted_97, [
            _cache[35] || (_cache[35] = createElementVNode("span", { class: "wd-dim" }, "单据余额", -1)),
            createElementVNode("b", null, toDisplayString($options.fmtMoney($data.blockInfo.remaining)), 1)
          ]),
          createElementVNode("div", _hoisted_98, [
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "wd-dim" }, "差额", -1)),
            createElementVNode("b", _hoisted_99, toDisplayString($options.fmtMoney($data.blockInfo.diff)), 1)
          ]),
          createElementVNode("div", _hoisted_100, toDisplayString($data.blockInfo.reason), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.failVisible,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => (($data.failVisible) = $event)),
      title: "部分核销失败",
      width: "520px",
      class: "wd-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "wd-btn",
          onClick: _cache[16] || (_cache[16] = $event => ($data.failVisible = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_table, {
          data: $data.failRows,
          size: "small",
          class: "wd-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "wo_no",
              label: "核销单号",
              "min-width": "160"
            }),
            createVNode(_component_el_table_column, {
              prop: "bill_no",
              label: "单据号",
              "min-width": "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "reason",
              label: "失败原因",
              "min-width": "200"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: $data.traceVisible,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => (($data.traceVisible) = $event)),
      title: "核销留痕",
      size: "760px",
      class: "wd-drawer"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tabs, {
          modelValue: $data.traceTab,
          "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => (($data.traceTab) = $event)),
          class: "wd-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '已核销 (' + $options.traceDone.length + ')',
              name: "done"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  data: $options.traceDone,
                  size: "small",
                  class: "wd-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "wo_no",
                      label: "核销单号",
                      "min-width": "160"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "kind",
                      label: "类型",
                      width: "70"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "party_name",
                      label: "往来对象",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "bill_no",
                      label: "关联单据",
                      "min-width": "150"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "trace_time",
                      label: "核销时间",
                      "min-width": "130"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "operator_name",
                      label: "操作人",
                      width: "90"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '已作废 (' + $options.traceVoid.length + ')',
              name: "void"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table, {
                  data: $options.traceVoid,
                  size: "small",
                  class: "wd-table"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "wo_no",
                      label: "核销单号",
                      "min-width": "160"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "kind",
                      label: "类型",
                      width: "70"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "party_name",
                      label: "往来对象",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "bill_no",
                      label: "关联单据",
                      "min-width": "150"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "trace_time",
                      label: "作废时间",
                      "min-width": "130"
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "operator_name",
                      label: "操作人",
                      width: "90"
                    })
                  ]),
                  _: 1
                }, 8, ["data"])
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-731ccbc4"]]);

export { Page, Page as default };
