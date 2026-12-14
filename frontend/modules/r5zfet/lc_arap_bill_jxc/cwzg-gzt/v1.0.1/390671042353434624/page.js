const { resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createVNode, withCtx, createBlock, createCommentVNode, normalizeStyle, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  bill: '/api/lc/data-service/cwzg_bill',
  statement: '/api/lc/data-service/cwzg_statement',
  writeoff: '/api/lc/data-service/cwzg_writeoff',
  invoice: '/api/lc/data-service/cwzg_invoice'
};

const AGE_BUCKETS = ['未到期', '1-30', '31-60', '61-90', '91-180', '>180'];
const INVOICE_STATUS = ['已开票', '待开票', '已红冲'];
const WO_STATUS = ['待核销', '已核销', '已作废'];
const PAGE_SIZE = 10;

function toast(kind, msg) {
  const ep = typeof window !== 'undefined' ? window.ElementPlus : null;
  const api = ep && ep.ElMessage;
  if (api && typeof api[kind] === 'function') api[kind](msg);
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}
function fmtMoney(v) {
  return num(v).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtCount(v) {
  return num(v).toLocaleString('zh-CN');
}
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}
function statusCls(label) {
  if (label === '未结') return 'open';
  if (label === '部分核销') return 'part';
  return 'done';
}

const _sfc_main = {
  name: 'CwzgGzt',
  data() {
    return {
      bills: [],
      statements: [],
      writeoffs: [],
      invoices: [],
      asOf: '',
      period: 'ALL',
      activeType: '',
      activeBucket: '',
      onlyOverdue: false,
      detailTab: 'bills',
      detailStage: '',
      pageNo: 1,
      pageSize: PAGE_SIZE,
      expanded: { ar: true, rc: true, pm: true, inv: true },
      loading: { bill: true, statement: true, writeoff: true, invoice: true },
      err: { bill: false, statement: false, writeoff: false, invoice: false },
      drawerVisible: false,
      drawerRow: null,
      charts: { aging: null, ring: null }
    };
  },
  computed: {
    loadingAny() {
      return Object.keys(this.loading).some((k) => this.loading[k]);
    },
    asOfDate() {
      const t = this.asOf || nowText();
      return String(t).slice(0, 10);
    },
    periodOptions() {
      const set = [];
      this.bills.forEach((r) => {
        const p = String(r.period_name || '');
        if (p && set.indexOf(p) < 0) set.push(p);
      });
      this.statements.forEach((r) => {
        const p = String(r.period_name || '');
        if (p && set.indexOf(p) < 0) set.push(p);
      });
      return set.sort();
    },
    scopedBills() {
      if (this.period === 'ALL') return this.bills;
      return this.bills.filter((r) => String(r.period_name) === this.period);
    },
    typeBills() {
      if (!this.activeType) return this.scopedBills;
      return this.scopedBills.filter((r) => r.type_label === this.activeType);
    },
    bucketBills() {
      if (!this.activeBucket) return this.typeBills;
      return this.typeBills.filter((r) => r.age_bucket === this.activeBucket);
    },
    billRows() {
      if (!this.onlyOverdue) return this.bucketBills;
      return this.bucketBills.filter((r) => num(r.is_overdue) === 1);
    },
    pagedBillRows() {
      const start = (this.pageNo - 1) * this.pageSize;
      return this.billRows.slice(start, start + this.pageSize);
    },
    ageStats() {
      const base = this.onlyOverdue ? this.typeBills.filter((r) => num(r.is_overdue) === 1) : this.typeBills;
      return AGE_BUCKETS.map((bucket) => {
        const rows = base.filter((r) => r.age_bucket === bucket);
        const rc = rows.filter((r) => r.type_label === '应收');
        const ap = rows.filter((r) => r.type_label === '应付');
        const rcAmt = rc.reduce((s, r) => s + num(r.amount), 0);
        const apAmt = ap.reduce((s, r) => s + num(r.amount), 0);
        return {
          bucket,
          rcCnt: rc.length,
          rcAmt,
          apCnt: ap.length,
          apAmt,
          totalCnt: rows.length,
          totalAmt: rcAmt + apAmt
        };
      });
    },
    ageTotal() {
      return this.ageStats.reduce(
        (acc, a) => {
          acc.rcCnt += a.rcCnt;
          acc.rcAmt += a.rcAmt;
          acc.apCnt += a.apCnt;
          acc.apAmt += a.apAmt;
          acc.totalAmt += a.totalAmt;
          return acc;
        },
        { rcCnt: 0, rcAmt: 0, apCnt: 0, apAmt: 0, totalAmt: 0 }
      );
    },
    bucketBillIds() {
      const ids = {};
      this.bucketBills.forEach((r) => {
        ids[String(r.bill_id)] = 1;
      });
      return ids;
    },
    todoGroups() {
      const bucketOn = !!this.activeBucket;
      const inBucket = (billIds) => {
        if (!bucketOn) return true;
        const list = String(billIds || '').split(',').filter(Boolean);
        return list.some((id) => this.bucketBillIds[String(id)]);
      };
      const stRows = this.statements.filter((r) => {
        if (this.period !== 'ALL' && String(r.period_name) !== this.period) return false;
        if (r.state_label !== '待确认' && r.state_label !== '有差异') return false;
        return inBucket(r.bill_ids);
      });
      const woPick = (kind) =>
        this.writeoffs.filter((r) => {
          if (r.kind !== kind || r.status_label !== '待核销') return false;
          if (this.period !== 'ALL' && String(r.period_name) !== this.period) return false;
          return inBucket(r.bill_ids);
        });
      const invRows = this.invoices.filter((r) => {
        if (r.status_label !== '待开票') return false;
        if (this.period !== 'ALL' && String(r.create_date).slice(0, 7) !== this.period) return false;
        return !bucketOn;
      });
      const unlinkedInvoice = bucketOn
        ? this.invoices.filter((r) => {
            if (r.status_label !== '待开票') return false;
            if (this.period !== 'ALL' && String(r.create_date).slice(0, 7) !== this.period) return false;
            return true;
          }).length
        : 0;
      const make = (key, name, rows, stage, mapper) => ({
        key,
        name,
        stage,
        count: rows.length,
        amount: rows.reduce((s, r) => s + num(r.amount), 0),
        rows: rows
          .map((r) => mapper(r))
          .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      });
      return [
        make('ar', '待确认对账', stRows, '对账', (r) => ({
          key: 'ar-' + r.statement_id,
          stage: '对账',
          stageKey: 'ar',
          no: r.statement_no,
          party: r.party_name,
          date: r.create_date,
          amount: r.amount,
          status: r.state_label,
          route: 'kh-dz'
        })),
        make('rc', '收款待核销', woPick('收款'), '收款', (r) => ({
          key: 'rc-' + r.wo_id,
          stage: '收款',
          stageKey: 'rc',
          no: r.wo_no,
          party: r.party_name,
          date: r.biz_date,
          amount: r.amount,
          status: r.status_label,
          route: 'writeoff-drag'
        })),
        make('pm', '付款待核销', woPick('付款'), '付款', (r) => ({
          key: 'pm-' + r.wo_id,
          stage: '付款',
          stageKey: 'pm',
          no: r.wo_no,
          party: r.party_name,
          date: r.biz_date,
          amount: r.amount,
          status: r.status_label,
          route: 'writeoff-drag'
        })),
        make('inv', '待开票', invRows, '开票', (r) => ({
          key: 'inv-' + r.invoice_id,
          stage: '开票',
          stageKey: 'inv',
          no: r.invoice_no,
          party: r.party_name,
          date: r.create_date,
          amount: r.amount,
          status: r.status_label,
          route: 'invoice-list'
        }))
      ].map((g) => (g.key === 'inv' ? { ...g, unlinked: unlinkedInvoice } : g));
    },
    todoCountTotal() {
      return this.todoGroups.reduce((s, g) => s + g.count, 0);
    },
    todoRows() {
      let rows = [];
      this.todoGroups.forEach((g) => {
        rows = rows.concat(g.rows);
      });
      if (!this.detailStage) return rows;
      return rows.filter((r) => r.stageKey === this.detailStage);
    },
    pagedTodoRows() {
      const start = (this.pageNo - 1) * this.pageSize;
      return this.todoRows.slice(start, start + this.pageSize);
    },
    detailRows() {
      return this.detailTab === 'bills' ? this.billRows : this.todoRows;
    },
    pagerMeta() {
      if (this.detailTab === 'bills') {
        return '按到期日升序 · 每页 ' + this.pageSize + ' 条 · 共 ' + this.billRows.length + ' 条';
      }
      return '按阶段顺序 · 业务日期倒序 · 每页 ' + this.pageSize + ' 条 · 共 ' + this.todoRows.length + ' 条';
    },
    invoiceStats() {
      const scope = this.invoices.filter((r) => this.period === 'ALL' || String(r.create_date).slice(0, 7) === this.period);
      const total = scope.reduce((s, r) => s + num(r.amount), 0);
      return INVOICE_STATUS.map((status) => {
        const rows = scope.filter((r) => r.status_label === status);
        const amount = rows.reduce((s, r) => s + num(r.amount), 0);
        return { status, cnt: rows.length, amount, pct: total > 0 ? Number(((amount / total) * 100).toFixed(1)) : 0, cls: status === '已开票' ? 'done' : status === '待开票' ? 'wait' : 'void' };
      });
    },
    writeoffStats() {
      return ['收款', '付款'].map((kind) => {
        const scope = this.writeoffs.filter(
          (r) => r.kind === kind && (this.period === 'ALL' || String(r.period_name) === this.period)
        );
        const totalCnt = scope.length;
        const totalAmt = scope.reduce((s, r) => s + num(r.amount), 0);
        const done = scope.filter((r) => r.status_label === '已核销').length;
        const voided = scope.filter((r) => r.status_label === '已作废').length;
        const valid = totalCnt - voided;
        const states = WO_STATUS.map((status) => {
          const rows = scope.filter((r) => r.status_label === status);
          const amount = rows.reduce((s, r) => s + num(r.amount), 0);
          return {
            status,
            cnt: rows.length,
            amount,
            pct: totalCnt > 0 ? Number(((rows.length / totalCnt) * 100).toFixed(1)) : 0,
            cls: status === '待核销' ? 'wait' : status === '已核销' ? 'done' : 'void'
          };
        });
        return { kind, totalCnt, totalAmt, states, rate: valid > 0 ? Number(((done / valid) * 100).toFixed(1)) : 0 };
      });
    },
    kpiCards() {
      const base = this.billRows;
      const rc = base.filter((r) => r.type_label === '应收');
      const ap = base.filter((r) => r.type_label === '应付');
      const group = (rows, status) => {
        const list = rows.filter((r) => r.status_label === status);
        return { cnt: list.length, amt: list.reduce((s, r) => s + num(r.amount), 0) };
      };
      const rcAmt = rc.reduce((s, r) => s + num(r.amount), 0);
      const apAmt = ap.reduce((s, r) => s + num(r.amount), 0);
      const overdue = base.filter((r) => num(r.is_overdue) === 1);
      const todoRows = this.todoGroups;
      const todoCnt = todoRows.reduce((s, g) => s + g.count, 0);
      const mixLabels = { ar: '对账', rc: '收款', pm: '付款', inv: '开票' };
      const todoMix = todoRows.map((g) => (mixLabels[g.key] || g.name) + ' ' + g.count).join(' + ');
      const rcOpen = group(rc, '未结');
      const rcPart = group(rc, '部分核销');
      const rcDone = group(rc, '已结清');
      const apOpen = group(ap, '未结');
      const apPart = group(ap, '部分核销');
      const apDone = group(ap, '已结清');
      return [
        {
          key: 'rc',
          name: '应收',
          tag: rc.length + ' 单',
          main: '¥' + fmtMoney(rcAmt),
          subs: [
            { label: '未结 ' + rcOpen.cnt, value: fmtMoney(rcOpen.amt) },
            { label: '部分核销 ' + rcPart.cnt, value: fmtMoney(rcPart.amt) },
            { label: '已结清 ' + rcDone.cnt, value: fmtMoney(rcDone.amt) }
          ],
          hint: '点此只看应收',
          active: this.activeType === '应收'
        },
        {
          key: 'ap',
          name: '应付',
          tag: ap.length + ' 单',
          main: '¥' + fmtMoney(apAmt),
          subs: [
            { label: '未结 ' + apOpen.cnt, value: fmtMoney(apOpen.amt) },
            { label: '部分核销 ' + apPart.cnt, value: fmtMoney(apPart.amt) },
            { label: '已结清 ' + apDone.cnt, value: fmtMoney(apDone.amt) }
          ],
          hint: '点此只看应付',
          active: this.activeType === '应付'
        },
        {
          key: 'od',
          name: '逾期',
          tag: overdue.length + ' 单',
          main: '¥' + fmtMoney(overdue.reduce((s, r) => s + num(r.amount), 0)),
          subs: [{ label: '占应收应付合计', value: this.ageTotal.totalAmt > 0 ? ((overdue.reduce((s, r) => s + num(r.amount), 0) / this.ageTotal.totalAmt) * 100).toFixed(1) + '%' : '0.0%' }],
          hint: '点此只看逾期单据',
          active: this.onlyOverdue
        },
        {
          key: 'td',
          name: '待办',
          tag: '4 组',
          main: todoCnt + ' 项',
          subs: [{ label: '构成', value: todoMix }],
          hint: '点此进入待办明细',
          active: this.detailTab === 'todo' && !this.detailStage
        }
      ];
    },
    scopeChips() {
      const chips = [];
      if (this.period !== 'ALL') chips.push({ key: 'period', label: '期间 ' + this.period });
      if (this.activeType) chips.push({ key: 'type', label: this.activeType });
      if (this.activeBucket) chips.push({ key: 'bucket', label: '账龄段 ' + this.activeBucket });
      if (this.onlyOverdue) chips.push({ key: 'overdue', label: '只看逾期' });
      if (this.detailStage) chips.push({ key: 'stage', label: '待办阶段 ' + this.detailStage });
      return chips;
    },
    sameTypeTotal() {
      if (!this.drawerRow) return 0;
      return this.scopedBills.filter((r) => r.type_label === this.drawerRow.type_label).length;
    },
    sameTypeRows() {
      if (!this.drawerRow) return [];
      return this.scopedBills.filter((r) => r.type_label === this.drawerRow.type_label).slice(0, 10);
    }
  },
  watch: {
    detailTab() {
      this.pageNo = 1;
    },
    period() {
      this.pageNo = 1;
    },
    billRows() {
      this.clampPage();
    },
    todoRows() {
      this.clampPage();
    }
  },
  mounted() {
    this.period = sessionStorage.getItem('cwzg-period') || 'ALL';
    this.loadAll();
    window.addEventListener('resize', this.resizeCharts);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCharts);
    if (this.charts.aging) this.charts.aging.dispose();
    if (this.charts.ring) this.charts.ring.dispose();
  },
  methods: {
    money(v) {
      return fmtMoney(v);
    },
    num(v) {
      return fmtCount(v);
    },
    statusCls,
    clampPage() {
      const total = this.detailRows.length;
      const maxPage = Math.max(1, Math.ceil(total / this.pageSize));
      if (this.pageNo > maxPage) this.pageNo = maxPage;
    },
    async fetchSvc(url) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
      const payload = res && res.data ? res.data : res;
      return (payload && payload.rows) || [];
    },
    async loadOne(key) {
      this.loading[key] = true;
      this.err[key] = false;
      try {
        const rows = await this.fetchSvc(SERVICES[key]);
        if (key === 'bill') this.bills = rows;
        if (key === 'statement') this.statements = rows;
        if (key === 'writeoff') this.writeoffs = rows;
        if (key === 'invoice') this.invoices = rows;
        this.asOf = nowText();
      } catch (e) {
        this.err[key] = true;
      } finally {
        this.loading[key] = false;
        this.$nextTick(this.renderCharts);
      }
    },
    async loadAll() {
      await Promise.all(['bill', 'statement', 'writeoff', 'invoice'].map((k) => this.loadOne(k)));
      this.$nextTick(this.renderCharts);
    },
    reload() {
      this.loadAll();
    },
    onPeriodChange() {
      this.pageNo = 1;
      sessionStorage.setItem('cwzg-period', this.period);
      this.$nextTick(this.renderCharts);
    },
    onKpiClick(k) {
      if (k.key === 'rc') {
        this.activeType = this.activeType === '应收' ? '' : '应收';
        this.pageNo = 1;
      } else if (k.key === 'ap') {
        this.activeType = this.activeType === '应付' ? '' : '应付';
        this.pageNo = 1;
      } else if (k.key === 'od') {
        this.onlyOverdue = !this.onlyOverdue;
        this.pageNo = 1;
      } else {
        this.detailTab = 'todo';
        this.detailStage = '';
        this.pageNo = 1;
      }
      this.$nextTick(this.renderCharts);
    },
    pickBucket(bucket) {
      this.activeBucket = this.activeBucket === bucket ? '' : bucket;
      this.pageNo = 1;
      this.$nextTick(this.renderCharts);
    },
    clearChip(key) {
      if (key === 'period') {
        this.period = 'ALL';
        sessionStorage.removeItem('cwzg-period');
      }
      if (key === 'type') this.activeType = '';
      if (key === 'bucket') this.activeBucket = '';
      if (key === 'overdue') this.onlyOverdue = false;
      if (key === 'stage') this.detailStage = '';
      this.pageNo = 1;
      this.$nextTick(this.renderCharts);
    },
    toggleGroup(key) {
      this.expanded[key] = !this.expanded[key];
    },
    openTodoTab(key) {
      this.detailTab = 'todo';
      this.detailStage = key;
      this.pageNo = 1;
    },
    goTodo(row) {
      const query = { period: this.period, stage: row.stageKey };
      if (row.stageKey === 'ar') {
        query.state = row.status;
        window.open(this.$router.resolve({ path: '/dynamic/lc_statement_jxc/kh-dz', query }).href, '_blank');
        return;
      }
      if (row.stageKey === 'rc' || row.stageKey === 'pm') {
        query.kind = row.stageKey === 'rc' ? '收款' : '付款';
        window.open(this.$router.resolve({ path: '/dynamic/lc_receipt_writeoff_jxc/writeoff-drag', query }).href, '_blank');
        return;
      }
      window.open(this.$router.resolve({ path: '/dynamic/lc_invoice_jxc/list', query: { invoice_status: '待开票', period: this.period } }).href, '_blank');
    },
    focusInvoice(status) {
      this.detailTab = 'todo';
      this.detailStage = 'inv';
      this.pageNo = 1;
      if (status !== '待开票') toast('info', '已切换到待办明细；' + status + ' 单在发票台账查看');
    },
    focusWriteoff(kind, status) {
      this.detailTab = 'todo';
      this.detailStage = kind === '收款' ? 'rc' : 'pm';
      this.pageNo = 1;
      if (status !== '待核销') toast('info', '已切换到待办明细；' + status + ' 单在核销台账查看');
    },
    openDrawer(row) {
      this.drawerRow = row;
      this.drawerVisible = true;
    },
    openBillForm() {
      if (!this.drawerRow) return;
      const href = this.$router.resolve({
        path: '/dynamic/lc_arap_bill_jxc/form',
        query: { id: String(this.drawerRow.bill_id), mode: 'view' }
      }).href;
      window.open(href, '_blank');
    },
    exportDraft() {
      const rows = this.detailRows;
      if (!rows.length) {
        toast('warning', '当前筛选无可导出，未生成文件');
        return;
      }
      const header = ['指标', '应收', '应付', '样本', '口径'];
      const lines = rows.map((r) => {
        if (this.detailTab === 'bills') {
          return [
            r.bill_no + ' / 到期 ' + r.due_date,
            r.type_label === '应收' ? fmtMoney(r.amount) : '0.00',
            r.type_label === '应付' ? fmtMoney(r.amount) : '0.00',
            r.party_name,
            '账龄 ' + r.age_bucket + ' / ' + r.status_label + ' / ' + r.aging_days + ' 天'
          ];
        }
        return [
          r.stage + ' / ' + r.no,
          num(r.amount) && (r.stage === '对账' || r.stage === '收款' || r.stage === '开票') ? fmtMoney(r.amount) : '0.00',
          num(r.amount) && r.stage === '付款' ? fmtMoney(r.amount) : '0.00',
          r.party + ' / ' + r.date,
          r.status + ' / 待办阶段 ' + r.stage
        ];
      });
      const csv = [header.join(',')].concat(lines.map((cols) => cols.map((c) => '"' + String(c).replace(/"/g, '""') + '"').join(','))).join('\n');
      const content = '\ufeff' + csv;
      const name = '财务主管待办底稿_' + this.asOfDate + '_' + Date.now() + '.csv';
      // 宿主 FileSaver（与 __HC_DOWNLOAD__ 同一落盘实现）；__HC_DOWNLOAD__ 走 axios 只支持服务端文件 URL，前端生成的 CSV 用 saveAs
      if (typeof window !== 'undefined' && typeof window.saveAs === 'function') {
        window.saveAs(new Blob([content], { type: 'text/csv;charset=utf-8' }), name);
        toast('success', '已导出 ' + rows.length + ' 行：' + name);
      } else {
        toast('warning', '下载器未就绪，请刷新页面后重试');
      }
    },
    renderCharts() {
      this.renderAging();
      this.renderRing();
    },
    resizeCharts() {
      if (this.charts.aging) this.charts.aging.resize();
      if (this.charts.ring) this.charts.ring.resize();
    },
    renderAging() {
      const el = this.$refs.agingRef;
      if (!el || !el.clientWidth) return;
      if (!this.charts.aging) this.charts.aging = echarts.init(el);
      const stats = this.ageStats;
      const cats = AGE_BUCKETS.slice().reverse();
      const pick = (bucket, type) => {
        const hit = stats.find((a) => a.bucket === bucket);
        if (!hit) return 0;
        return type === '应收' ? hit.rcAmt : hit.apAmt;
      };
      this.charts.aging.setOption(
        {
          animationDuration: 420,
          grid: { left: 72, right: 28, top: 34, bottom: 22 },
          tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            formatter: (ps) => {
              if (!ps || !ps.length) return '';
              const bucket = ps[0].name;
              const hit = stats.find((a) => a.bucket === bucket) || { rcCnt: 0, apCnt: 0, totalAmt: 0 };
              return (
                '账龄 ' + bucket + '<br/>应收 ' + hit.rcCnt + ' 单 ¥' + fmtMoney(hit.rcAmt) +
                '<br/>应付 ' + hit.apCnt + ' 单 ¥' + fmtMoney(hit.apAmt) +
                '<br/>合计 ¥' + fmtMoney(hit.totalAmt)
              );
            }
          },
          legend: { show: true, right: 8, top: 2, itemWidth: 10, itemHeight: 10, textStyle: { color: '#5B6B82', fontSize: 12 } },
          xAxis: {
            type: 'value',
            axisLabel: { color: '#5B6B82', fontSize: 11, formatter: (v) => (v >= 10000 ? v / 10000 + '万' : v) },
            splitLine: { lineStyle: { color: '#E3ECF7' } }
          },
          yAxis: { type: 'category', data: cats, axisLabel: { color: '#0B2A52', fontSize: 12 }, axisTick: { show: false } },
          series: [
            { name: '应收', type: 'bar', barWidth: 11, itemStyle: { color: '#1B5FA8', borderRadius: [0, 4, 4, 0] }, data: cats.map((c) => pick(c, '应收')) },
            { name: '应付', type: 'bar', barWidth: 11, itemStyle: { color: '#5B6B82', borderRadius: [0, 4, 4, 0] }, data: cats.map((c) => pick(c, '应付')) }
          ]
        },
        true
      );
      if (!this._agingBound) {
        this.charts.aging.on('click', (p) => {
          const idx = Number(p.dataIndex);
          const bucket = AGE_BUCKETS[AGE_BUCKETS.length - 1 - idx];
          if (bucket) this.pickBucket(bucket);
        });
        this._agingBound = true;
      }
    },
    renderRing() {
      const el = this.$refs.ringRef;
      if (!el || !el.clientWidth) return;
      if (!this.charts.ring) this.charts.ring = echarts.init(el);
      const data = this.invoiceStats.map((s) => ({
        name: s.status,
        value: s.amount,
        itemStyle: { color: s.status === '已开票' ? '#2E9E5B' : s.status === '待开票' ? '#D98A1F' : '#C24B4B' }
      }));
      this.charts.ring.setOption(
        {
          animationDuration: 420,
          tooltip: {
            trigger: 'item',
            formatter: (p) => p.name + ' ¥' + fmtMoney(p.value) + '（' + p.percent + '%）'
          },
          series: [
            {
              type: 'pie',
              radius: ['56%', '80%'],
              center: ['50%', '50%'],
              avoidLabelOverlap: true,
              label: { show: false },
              emphasis: { scale: true, scaleSize: 4 },
              data
            }
          ]
        },
        true
      );
    }
  }
};

const _hoisted_1 = {
  class: "cw",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "cw-zone cw-zone--kpi" };
const _hoisted_3 = { class: "cw-kpis" };
const _hoisted_4 = ["aria-pressed", "onClick"];
const _hoisted_5 = { class: "cw-kpi__head" };
const _hoisted_6 = { class: "cw-kpi__name" };
const _hoisted_7 = { class: "cw-kpi__tag" };
const _hoisted_8 = { class: "cw-kpi__num" };
const _hoisted_9 = { class: "cw-kpi__hint" };
const _hoisted_10 = { class: "cw-tools" };
const _hoisted_11 = { class: "cw-field" };
const _hoisted_12 = { class: "cw-asof" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = ["disabled"];
const _hoisted_15 = {
  key: 0,
  class: "cw-chips"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "cw-zone cw-grid cw-grid--aging" };
const _hoisted_18 = { class: "cw-card cw-card--aging" };
const _hoisted_19 = { class: "cw-cardhead" };
const _hoisted_20 = { class: "cw-dim" };
const _hoisted_21 = { class: "cw-chartbox" };
const _hoisted_22 = {
  ref: "agingRef",
  class: "cw-chart cw-chart--aging"
};
const _hoisted_23 = { class: "cw-table cw-table--age" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "cw-td-name" };
const _hoisted_26 = { class: "cw-td-amt" };
const _hoisted_27 = { class: "cw-td-amt" };
const _hoisted_28 = { class: "cw-note" };
const _hoisted_29 = { class: "cw-card cw-card--todo" };
const _hoisted_30 = { class: "cw-cardhead" };
const _hoisted_31 = { class: "cw-badge" };
const _hoisted_32 = { class: "cw-todogroups" };
const _hoisted_33 = ["onClick"];
const _hoisted_34 = { class: "cw-todo__name" };
const _hoisted_35 = { class: "cw-todo__amt" };
const _hoisted_36 = { class: "cw-todo__caret" };
const _hoisted_37 = {
  key: 0,
  class: "cw-todo__list"
};
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "cw-todo__no" };
const _hoisted_40 = { class: "cw-todo__party" };
const _hoisted_41 = { class: "cw-todo__date" };
const _hoisted_42 = { class: "cw-todo__money" };
const _hoisted_43 = {
  key: 0,
  class: "cw-todo__empty"
};
const _hoisted_44 = {
  key: 1,
  class: "cw-todo__hint"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = { class: "cw-zone cw-grid cw-grid--progress" };
const _hoisted_47 = { class: "cw-card" };
const _hoisted_48 = { class: "cw-progress" };
const _hoisted_49 = {
  class: "cw-stack",
  role: "img",
  "aria-label": "开票状态金额占比"
};
const _hoisted_50 = ["title"];
const _hoisted_51 = { class: "cw-progress__body" };
const _hoisted_52 = { class: "cw-legend" };
const _hoisted_53 = ["onClick"];
const _hoisted_54 = { class: "cw-legend__name" };
const _hoisted_55 = { class: "cw-legend__cnt" };
const _hoisted_56 = { class: "cw-legend__amt" };
const _hoisted_57 = {
  ref: "ringRef",
  class: "cw-chart cw-chart--ring"
};
const _hoisted_58 = { class: "cw-card" };
const _hoisted_59 = { class: "cw-wolist" };
const _hoisted_60 = { class: "cw-wo__head" };
const _hoisted_61 = { class: "cw-wo__name" };
const _hoisted_62 = { class: "cw-wo__total" };
const _hoisted_63 = { class: "cw-stack cw-stack--thin" };
const _hoisted_64 = ["title"];
const _hoisted_65 = { class: "cw-legend cw-legend--inline" };
const _hoisted_66 = ["onClick"];
const _hoisted_67 = { class: "cw-legend__name" };
const _hoisted_68 = { class: "cw-legend__cnt" };
const _hoisted_69 = { class: "cw-legend__amt" };
const _hoisted_70 = { class: "cw-zone cw-card cw-card--detail" };
const _hoisted_71 = { class: "cw-tablabel" };
const _hoisted_72 = { class: "cw-badge" };
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "cw-tablabel" };
const _hoisted_75 = { class: "cw-badge" };
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "cw-pager" };
const _hoisted_78 = { class: "cw-pager__meta" };
const _hoisted_79 = {
  key: 0,
  class: "cw-empty"
};
const _hoisted_80 = {
  key: 0,
  class: "cw-drawer__body"
};
const _hoisted_81 = { class: "cw-drawer__head" };
const _hoisted_82 = { class: "cw-dim" };
const _hoisted_83 = { class: "cw-drawer__foot" };

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList($options.kpiCards, (k) => {
          return (openBlock(), createElementBlock("button", {
            key: k.key,
            type: "button",
            class: normalizeClass(["cw-kpi", ['cw-kpi--' + k.key, { 'is-active': k.active }]]),
            "aria-pressed": k.active ? 'true' : 'false',
            onClick: $event => ($options.onKpiClick(k))
          }, [
            createElementVNode("span", _hoisted_5, [
              createElementVNode("span", _hoisted_6, toDisplayString(k.name), 1),
              createElementVNode("span", _hoisted_7, toDisplayString(k.tag), 1)
            ]),
            createElementVNode("strong", _hoisted_8, toDisplayString(k.main), 1),
            (openBlock(true), createElementBlock(Fragment, null, renderList(k.subs, (s, i) => {
              return (openBlock(), createElementBlock("span", {
                key: i,
                class: "cw-kpi__sub"
              }, [
                createTextVNode(toDisplayString(s.label) + " ", 1),
                createElementVNode("em", null, toDisplayString(s.value), 1)
              ]))
            }), 128)),
            createElementVNode("span", _hoisted_9, toDisplayString(k.hint), 1)
          ], 10, _hoisted_4))
        }), 128))
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("label", _hoisted_11, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "cw-field__label" }, "期间", -1)),
          createVNode(_component_el_select, {
            modelValue: $data.period,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.period) = $event)),
            size: "small",
            class: "cw-select",
            onChange: $options.onPeriodChange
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
        createElementVNode("span", _hoisted_12, "数据截至 " + toDisplayString($data.asOf || '读取中'), 1),
        createElementVNode("button", {
          type: "button",
          class: "cw-btn",
          disabled: $options.loadingAny,
          onClick: _cache[1] || (_cache[1] = (...args) => ($options.reload && $options.reload(...args)))
        }, toDisplayString($options.loadingAny ? '刷新中' : '刷新'), 9, _hoisted_13),
        createElementVNode("button", {
          type: "button",
          class: "cw-btn cw-btn--ghost",
          disabled: !$options.detailRows.length,
          onClick: _cache[2] || (_cache[2] = (...args) => ($options.exportDraft && $options.exportDraft(...args)))
        }, " 导出底稿 ", 8, _hoisted_14)
      ])
    ]),
    ($options.scopeChips.length)
      ? (openBlock(), createElementBlock("div", _hoisted_15, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.scopeChips, (c) => {
            return (openBlock(), createElementBlock("span", {
              key: c.key,
              class: "cw-chip"
            }, [
              createTextVNode(toDisplayString(c.label), 1),
              createElementVNode("i", {
                class: "cw-chip__x",
                onClick: $event => ($options.clearChip(c.key))
              }, "×", 8, _hoisted_16)
            ]))
          }), 128)),
          _cache[12] || (_cache[12] = createElementVNode("span", { class: "cw-chips__tip" }, "筛选已作用于 KPI、账龄、待办与明细", -1))
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_17, [
      createElementVNode("div", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          _cache[13] || (_cache[13] = createElementVNode("span", { class: "cw-cardtitle" }, "账龄阶梯", -1)),
          createElementVNode("span", _hoisted_20, "6 段 · 应收/应付双系列 · 基准日 " + toDisplayString($options.asOfDate), 1),
          ($data.activeBucket)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: "cw-filtertag",
                onClick: _cache[3] || (_cache[3] = $event => ($options.clearChip('bucket')))
              }, "已过滤 " + toDisplayString($data.activeBucket) + " ×", 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_21, [
          createElementVNode("div", _hoisted_22, null, 512),
          ($data.err.bill)
            ? (openBlock(), createElementBlock("div", {
                key: 0,
                class: "cw-error",
                onClick: _cache[4] || (_cache[4] = $event => ($options.loadOne('bill')))
              }, "账龄取数异常，点此重试"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("table", _hoisted_23, [
          _cache[15] || (_cache[15] = createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              createElementVNode("th", null, "账龄段"),
              createElementVNode("th", null, "应收单数"),
              createElementVNode("th", null, "应收金额"),
              createElementVNode("th", null, "应付单数"),
              createElementVNode("th", null, "应付金额"),
              createElementVNode("th", null, "合计金额")
            ])
          ], -1)),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.ageStats, (a) => {
              return (openBlock(), createElementBlock("tr", {
                key: a.bucket,
                class: normalizeClass({ 'is-active': $data.activeBucket === a.bucket }),
                onClick: $event => ($options.pickBucket(a.bucket))
              }, [
                createElementVNode("td", _hoisted_25, toDisplayString(a.bucket), 1),
                createElementVNode("td", null, toDisplayString(a.rcCnt), 1),
                createElementVNode("td", null, toDisplayString($options.money(a.rcAmt)), 1),
                createElementVNode("td", null, toDisplayString(a.apCnt), 1),
                createElementVNode("td", null, toDisplayString($options.money(a.apAmt)), 1),
                createElementVNode("td", _hoisted_26, toDisplayString($options.money(a.totalAmt)), 1)
              ], 10, _hoisted_24))
            }), 128))
          ]),
          createElementVNode("tfoot", null, [
            createElementVNode("tr", null, [
              _cache[14] || (_cache[14] = createElementVNode("td", { class: "cw-td-name" }, "合计", -1)),
              createElementVNode("td", null, toDisplayString($options.ageTotal.rcCnt), 1),
              createElementVNode("td", null, toDisplayString($options.money($options.ageTotal.rcAmt)), 1),
              createElementVNode("td", null, toDisplayString($options.ageTotal.apCnt), 1),
              createElementVNode("td", null, toDisplayString($options.money($options.ageTotal.apAmt)), 1),
              createElementVNode("td", _hoisted_27, toDisplayString($options.money($options.ageTotal.totalAmt)), 1)
            ])
          ])
        ]),
        createElementVNode("p", _hoisted_28, "账龄天数按到期日距 " + toDisplayString($options.asOfDate) + " 计算；>180 段当前仅应付 3 单 16,801.20。", 1)
      ]),
      createElementVNode("aside", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "cw-cardtitle" }, "待办队列", -1)),
          createElementVNode("span", _hoisted_31, toDisplayString($options.todoCountTotal), 1),
          _cache[17] || (_cache[17] = createElementVNode("span", { class: "cw-dim" }, "按阶段分组", -1))
        ]),
        createElementVNode("div", _hoisted_32, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.todoGroups, (g) => {
            return (openBlock(), createElementBlock("div", {
              key: g.key,
              class: "cw-todo"
            }, [
              createElementVNode("button", {
                type: "button",
                class: "cw-todo__head",
                onClick: $event => ($options.toggleGroup(g.key))
              }, [
                createElementVNode("span", _hoisted_34, toDisplayString(g.name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["cw-badge", 'cw-badge--' + g.key])
                }, toDisplayString(g.count), 3),
                createElementVNode("span", _hoisted_35, "¥" + toDisplayString($options.money(g.amount)), 1),
                createElementVNode("span", _hoisted_36, toDisplayString($data.expanded[g.key] ? '收起' : '展开'), 1)
              ], 8, _hoisted_33),
              ($data.expanded[g.key])
                ? (openBlock(), createElementBlock("ul", _hoisted_37, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(g.rows.slice(0, 3), (r) => {
                      return (openBlock(), createElementBlock("li", {
                        key: r.key,
                        class: "cw-todo__row",
                        onClick: $event => ($options.goTodo(r))
                      }, [
                        createElementVNode("span", _hoisted_39, toDisplayString(r.no), 1),
                        createElementVNode("span", _hoisted_40, toDisplayString(r.party), 1),
                        createElementVNode("span", _hoisted_41, toDisplayString(r.date), 1),
                        createElementVNode("span", _hoisted_42, "¥" + toDisplayString($options.money(r.amount)), 1),
                        _cache[18] || (_cache[18] = createElementVNode("span", { class: "cw-todo__go" }, "进入办理 →", -1))
                      ], 8, _hoisted_38))
                    }), 128)),
                    (!g.rows.length)
                      ? (openBlock(), createElementBlock("li", _hoisted_43, "当前筛选无此类待办"))
                      : createCommentVNode("", true),
                    (g.unlinked)
                      ? (openBlock(), createElementBlock("li", _hoisted_44, "另有 " + toDisplayString(g.unlinked) + " 条无账龄关联，未参与收窄", 1))
                      : createCommentVNode("", true),
                    (g.rows.length > 3)
                      ? (openBlock(), createElementBlock("li", {
                          key: 2,
                          class: "cw-todo__more",
                          onClick: $event => ($options.openTodoTab(g.key))
                        }, " 全部 " + toDisplayString(g.count) + " 条 → ", 9, _hoisted_45))
                      : createCommentVNode("", true)
                  ]))
                : createCommentVNode("", true)
            ]))
          }), 128))
        ]),
        ($data.err.statement || $data.err.writeoff || $data.err.invoice)
          ? (openBlock(), createElementBlock("div", {
              key: 0,
              class: "cw-error",
              onClick: _cache[5] || (_cache[5] = (...args) => ($options.reload && $options.reload(...args)))
            }, " 部分待办取数异常，点此重试 "))
          : createCommentVNode("", true)
      ])
    ]),
    createElementVNode("section", _hoisted_46, [
      createElementVNode("div", _hoisted_47, [
        _cache[19] || (_cache[19] = createElementVNode("div", { class: "cw-cardhead" }, [
          createElementVNode("span", { class: "cw-cardtitle" }, "开票进度"),
          createElementVNode("span", { class: "cw-dim" }, "30 单 · 销项 23 / 进项 7 · 红冲不计入已开票")
        ], -1)),
        createElementVNode("div", _hoisted_48, [
          createElementVNode("div", _hoisted_49, [
            (openBlock(true), createElementBlock(Fragment, null, renderList($options.invoiceStats, (s) => {
              return (openBlock(), createElementBlock("span", {
                key: s.status,
                class: normalizeClass(["cw-stack__seg", 'cw-seg--' + s.cls]),
                style: normalizeStyle({ width: s.pct + '%' }),
                title: s.status + ' ' + s.cnt + ' 单 ' + $options.money(s.amount)
              }, null, 14, _hoisted_50))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_51, [
            createElementVNode("ul", _hoisted_52, [
              (openBlock(true), createElementBlock(Fragment, null, renderList($options.invoiceStats, (s) => {
                return (openBlock(), createElementBlock("li", {
                  key: s.status,
                  class: normalizeClass({ 'is-active': s.status === '待开票' && $data.detailTab === 'todo' }),
                  onClick: $event => ($options.focusInvoice(s.status))
                }, [
                  createElementVNode("i", {
                    class: normalizeClass(["cw-dot", 'cw-dot--' + s.cls])
                  }, null, 2),
                  createElementVNode("span", _hoisted_54, toDisplayString(s.status), 1),
                  createElementVNode("span", _hoisted_55, toDisplayString(s.cnt) + " 单", 1),
                  createElementVNode("span", _hoisted_56, "¥" + toDisplayString($options.money(s.amount)), 1)
                ], 10, _hoisted_53))
              }), 128))
            ]),
            createElementVNode("div", _hoisted_57, null, 512)
          ])
        ]),
        _cache[20] || (_cache[20] = createElementVNode("p", { class: "cw-note" }, "合计 30 单 581,100.00；待开票 6 单 193,500.00 可点「去办理」进入发票登记。", -1))
      ]),
      createElementVNode("div", _hoisted_58, [
        _cache[21] || (_cache[21] = createElementVNode("div", { class: "cw-cardhead" }, [
          createElementVNode("span", { class: "cw-cardtitle" }, "核销进度"),
          createElementVNode("span", { class: "cw-dim" }, "收款/付款各 30 单 · 双口径并列")
        ], -1)),
        createElementVNode("div", _hoisted_59, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.writeoffStats, (w) => {
            return (openBlock(), createElementBlock("div", {
              key: w.kind,
              class: "cw-wo"
            }, [
              createElementVNode("div", _hoisted_60, [
                createElementVNode("span", _hoisted_61, toDisplayString(w.kind), 1),
                createElementVNode("span", _hoisted_62, toDisplayString(w.totalCnt) + " 单 · 有效核销率 " + toDisplayString(w.rate) + "%", 1)
              ]),
              createElementVNode("div", _hoisted_63, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(w.states, (s) => {
                  return (openBlock(), createElementBlock("span", {
                    key: s.status,
                    class: normalizeClass(["cw-stack__seg", 'cw-seg--' + s.cls]),
                    style: normalizeStyle({ width: s.pct + '%' }),
                    title: s.status + ' ' + s.cnt + ' 单 ' + $options.money(s.amount)
                  }, null, 14, _hoisted_64))
                }), 128))
              ]),
              createElementVNode("ul", _hoisted_65, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(w.states, (s) => {
                  return (openBlock(), createElementBlock("li", {
                    key: s.status,
                    onClick: $event => ($options.focusWriteoff(w.kind, s.status))
                  }, [
                    createElementVNode("i", {
                      class: normalizeClass(["cw-dot", 'cw-dot--' + s.cls])
                    }, null, 2),
                    createElementVNode("span", _hoisted_67, toDisplayString(s.status), 1),
                    createElementVNode("span", _hoisted_68, toDisplayString(s.cnt) + " 单", 1),
                    createElementVNode("span", _hoisted_69, "¥" + toDisplayString($options.money(s.amount)), 1)
                  ], 8, _hoisted_66))
                }), 128))
              ])
            ]))
          }), 128))
        ]),
        _cache[22] || (_cache[22] = createElementVNode("p", { class: "cw-note" }, "作废单不计入有效核销率；收款待核销 10 单 157,960.00、付款待核销 10 单 145,500.00。", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_70, [
      createVNode(_component_el_tabs, {
        modelValue: $data.detailTab,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => (($data.detailTab) = $event)),
        class: "cw-tabs",
        onTabChange: _ctx.onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, { name: "bills" }, {
            label: withCtx(() => [
              createElementVNode("span", _hoisted_71, [
                _cache[23] || (_cache[23] = createTextVNode("单据明细 ", -1)),
                createElementVNode("span", _hoisted_72, toDisplayString($options.billRows.length), 1)
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table, {
                data: $options.pagedBillRows,
                size: "small",
                class: "cw-table--el",
                onRowClick: $options.openDrawer
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "bill_no",
                    label: "单号",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "type_label",
                    label: "类型",
                    width: "70"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["cw-type", row.type_label === '应收' ? 'cw-type--rc' : 'cw-type--ap'])
                      }, toDisplayString(row.type_label), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "party_name",
                    label: "往来对象",
                    "min-width": "130",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "amount",
                    label: "金额",
                    width: "120",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString($options.money(row.amount)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "due_date",
                    label: "到期日",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "aging_days",
                    label: "账龄天数",
                    width: "90",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(row.aging_days > 30 ? 'cw-days cw-days--late' : (row.aging_days > 0 ? 'cw-days cw-days--warn' : 'cw-days'))
                      }, toDisplayString(row.aging_days), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "age_bucket",
                    label: "账龄段",
                    width: "90"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "status_label",
                    label: "结算状态",
                    width: "100"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["cw-status", 'cw-status--' + $options.statusCls(row.status_label)])
                      }, toDisplayString(row.status_label), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "90",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        type: "button",
                        class: "cw-link",
                        onClick: withModifiers($event => ($options.openDrawer(row)), ["stop"])
                      }, "看单据", 8, _hoisted_73)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data", "onRowClick"])
            ]),
            _: 1
          }),
          createVNode(_component_el_tab_pane, { name: "todo" }, {
            label: withCtx(() => [
              createElementVNode("span", _hoisted_74, [
                _cache[24] || (_cache[24] = createTextVNode("待办明细 ", -1)),
                createElementVNode("span", _hoisted_75, toDisplayString($options.todoRows.length), 1)
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table, {
                data: $options.pagedTodoRows,
                size: "small",
                class: "cw-table--el"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "stage",
                    label: "阶段",
                    width: "100"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["cw-stage", 'cw-stage--' + row.stageKey])
                      }, toDisplayString(row.stage), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "no",
                    label: "单号",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "party",
                    label: "往来对象",
                    "min-width": "130",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "date",
                    label: "业务日期",
                    width: "110"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "amount",
                    label: "金额",
                    width: "120",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString($options.money(row.amount)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "status",
                    label: "状态",
                    width: "90"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "100",
                    fixed: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("button", {
                        type: "button",
                        class: "cw-link",
                        onClick: withModifiers($event => ($options.goTodo(row)), ["stop"])
                      }, "去办理", 8, _hoisted_76)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["modelValue", "onTabChange"]),
      createElementVNode("div", _hoisted_77, [
        createElementVNode("span", _hoisted_78, toDisplayString($options.pagerMeta), 1),
        createVNode(_component_el_pagination, {
          "current-page": $data.pageNo,
          "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => (($data.pageNo) = $event)),
          "page-size": $data.pageSize,
          total: $options.detailRows.length,
          layout: "total, prev, pager, next",
          small: "",
          background: ""
        }, null, 8, ["current-page", "page-size", "total"])
      ]),
      (!$options.detailRows.length && !$options.loadingAny)
        ? (openBlock(), createElementBlock("div", _hoisted_79, toDisplayString($data.detailTab === 'bills' ? '当前筛选无单据' : '当前筛选无待办'), 1))
        : createCommentVNode("", true)
    ]),
    createVNode(_component_el_drawer, {
      modelValue: $data.drawerVisible,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => (($data.drawerVisible) = $event)),
      title: "单据下钻",
      size: "760px",
      direction: "rtl",
      class: "cw-drawer"
    }, {
      default: withCtx(() => [
        ($data.drawerRow)
          ? (openBlock(), createElementBlock("div", _hoisted_80, [
              createVNode(_component_el_descriptions, {
                column: 2,
                border: "",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_descriptions_item, { label: "单号" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.bill_no), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "往来类型" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.type_label), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "往来对象" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.party_name), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "单据金额" }, {
                    default: withCtx(() => [
                      createTextVNode("¥" + toDisplayString($options.money($data.drawerRow.amount)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "到期日" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.due_date), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "账龄天数" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.aging_days) + " 天（" + toDisplayString($data.drawerRow.age_bucket) + "）", 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "结算状态" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.status_label), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_descriptions_item, { label: "创建日期" }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString($data.drawerRow.create_date), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              createElementVNode("div", _hoisted_81, [
                _cache[25] || (_cache[25] = createElementVNode("span", { class: "cw-cardtitle" }, "同类型单据", -1)),
                createElementVNode("span", _hoisted_82, toDisplayString($data.drawerRow.type_label) + " 前 " + toDisplayString($options.sameTypeRows.length) + " 条 · 共 " + toDisplayString($options.sameTypeTotal) + " 条", 1)
              ]),
              createVNode(_component_el_table, {
                data: $options.sameTypeRows,
                size: "small",
                class: "cw-table--el"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "bill_no",
                    label: "单号",
                    "min-width": "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "party_name",
                    label: "往来对象",
                    "min-width": "120",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "amount",
                    label: "金额",
                    width: "110",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      createTextVNode(toDisplayString($options.money(row.amount)), 1)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "due_date",
                    label: "到期日",
                    width: "105"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "age_bucket",
                    label: "账龄段",
                    width: "85"
                  })
                ]),
                _: 1
              }, 8, ["data"]),
              createElementVNode("div", _hoisted_83, [
                createElementVNode("button", {
                  type: "button",
                  class: "cw-btn cw-btn--ghost",
                  onClick: _cache[8] || (_cache[8] = $event => ($data.drawerVisible = false))
                }, "关闭"),
                createElementVNode("button", {
                  type: "button",
                  class: "cw-btn",
                  onClick: _cache[9] || (_cache[9] = (...args) => ($options.openBillForm && $options.openBillForm(...args)))
                }, "打开单据原单")
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-b5878eb1"]]);

export { Page, Page as default };
