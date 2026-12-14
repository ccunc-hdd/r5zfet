const { resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, createVNode, withCtx, Fragment, renderList, createBlock, normalizeStyle, normalizeClass, withModifiers, withDirectives, vModelCheckbox, vModelText  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const SERVICES = {
  queue: '/api/lc/data-service/kf_td_queue',
  detail: '/api/lc/data-service/kf_td_detail',
  timeline: '/api/lc/data-service/kf_td_timeline',
  agents: '/api/lc/data-service/kf_td_agents'
};
const TICKET_API = '/lowCode/data/lc_aftersale_ticket_jxc';
const REPLY_API = '/lowCode/data/lc_aftersale_reply_jxc';
const BIND_API = '/lowCode/data/relations/bind';
const ST_PENDING = '390641330419798016';
const ST_DOING = '390641330457546752';
const ST_CONFIRM = '390641330486906880';
const ST_CLOSED = '390641330516267008';
const STATUS = [
  { id: ST_PENDING, label: '待受理', tone: 'pending' },
  { id: ST_DOING, label: '处理中', tone: 'doing' },
  { id: ST_CONFIRM, label: '待确认', tone: 'confirm' },
  { id: ST_CLOSED, label: '已关闭', tone: 'closed' }
];
const CHUNK = 20;

function bodyOf(res) {
  return res && res.data !== undefined ? res.data : res
}
function pad(n) {
  return n < 10 ? '0' + n : '' + n
}
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds())
}

const _sfc_main = {
  name: 'TicketDispatch',
  data() {
    return {
      loading: true,
      loadError: '',
      seq: 0,
      queue: [],
      details: [],
      timelineRows: [],
      agents: [],
      selId: '',
      assignee: '',
      actTab: 'single',
      replyPage: 1,
      selected: [],
      dragId: '',
      dragOver: false,
      assigning: false,
      actLogs: [],
      dlgReply: false,
      replySubmitting: false,
      replyForm: { reply_user: '', handle_action: '', reply_content: '', attachment: '', reply_time: '' },
      dlgClose: false,
      closeMode: 'single',
      closeSubmitting: false,
      closeForm: { handle_result: '' },
      batchAssignee: '',
      batchProgress: { running: false, done: 0, total: 0 },
      batchResult: { total: 0, success: 0, failures: [] }
    }
  },
  computed: {
    statusGroups() {
      return STATUS.map((s) => {
        const rows = this.queue.filter((r) => String(r.status_id) === s.id);
        const cnt = rows.length ? Number(rows[0].group_cnt || rows.length) : 0;
        return { id: s.id, label: s.label, tone: s.tone, cnt, rows }
      })
    },
    current() {
      if (!this.selId) return null
      return this.details.find((d) => String(d.id) === String(this.selId)) || null
    },
    currentReplies() {
      return this.timelineRows
        .filter((r) => r.row_kind === 'reply' && String(r.ticket_id) === String(this.selId))
        .sort((a, b) => String(b.event_time || '').localeCompare(String(a.event_time || '')))
    },
    replyTotal() {
      return this.currentReplies.length
    },
    pagedReplies() {
      const start = (this.replyPage - 1) * 5;
      return this.currentReplies.slice(start, start + 5)
    },
    currentReview() {
      return this.timelineRows.find((r) => r.row_kind === 'review' && String(r.ticket_id) === String(this.selId)) || null
    },
    actionOptions() {
      const map = {};
      this.timelineRows.forEach((r) => {
        if (r.row_kind === 'reply' && r.action_id && r.action_label) map[r.action_id] = r.action_label;
      });
      return Object.keys(map).map((id) => ({ id, label: map[id] }))
    },
    closeActionId() {
      const hit = this.actionOptions.find((o) => String(o.label).indexOf('关闭') >= 0);
      return hit ? hit.id : ''
    },
    canAssign() {
      return !!this.current && String(this.current.status_id) === ST_PENDING && !!this.assignee && !this.assigning
    },
    assignBlockReason() {
      if (!this.current) return '未选中工单'
      if (!this.assignee) return '请先选择受理人：受理人为空不能派单'
      if (String(this.current.status_id) !== ST_PENDING) return '仅待受理可派单，当前为' + this.current.status_label
      return ''
    },
    canClose() {
      const st = this.current ? String(this.current.status_id) : '';
      return (st === ST_DOING || st === ST_CONFIRM) && !this.closeSubmitting
    },
    closeBlockReason() {
      if (!this.current) return '未选中工单'
      const st = String(this.current.status_id);
      if (st !== ST_DOING && st !== ST_CONFIRM) return '仅处理中/待确认可结单，当前为' + this.current.status_label
      return ''
    },
    batchPercent() {
      const t = this.batchProgress.total || 0;
      return t ? Math.round((this.batchProgress.done / t) * 100) : 0
    }
  },
  mounted() {
    this.loadAll();
  },
  methods: {
    agentLabel(a) {
      return a.nick_name ? a.nick_name + '（' + a.user_name + '）' : a.user_name
    },
    agentName(id) {
      if (!id) return '未分派'
      const hit = this.agents.find((a) => String(a.id) === String(id));
      return hit ? (hit.nick_name || hit.user_name) : String(id)
    },
    statusTone(id) {
      const hit = STATUS.find((s) => s.id === String(id));
      return hit ? hit.tone : 'closed'
    },
    money(v) {
      if (v === null || v === undefined || v === '') return '未填'
      return Number(v).toFixed(2)
    },
    scoreText(v) {
      if (v === null || v === undefined || v === '') return '未填'
      return Number(v).toFixed(1)
    },
    attachName(url) {
      const s = String(url || '');
      if (!s) return '无附件'
      const parts = s.split('/');
      return parts[parts.length - 1] || '附件'
    },
    isSuspect(item) {
      const t = String(item.event_time || '');
      const c = String(item.ticket_create_time || '');
      return !!(t && c && t < c)
    },
    log(text, tone) {
      this.actLogs.unshift({ text, tone: tone || 'ok' });
      if (this.actLogs.length > 6) this.actLogs.pop();
    },
    async callService(url) {
      const res = await request({ url, method: 'post', data: { page: 1, perPage: 500 } });
      const body = bodyOf(res) || {};
      return body.rows || []
    },
    async loadAll() {
      const seq = ++this.seq;
      this.loading = true;
      this.loadError = '';
      try {
        const [queue, detail, timeline, agents] = await Promise.all([
          this.callService(SERVICES.queue),
          this.callService(SERVICES.detail),
          this.callService(SERVICES.timeline),
          this.callService(SERVICES.agents)
        ]);
        if (seq !== this.seq) return
        this.queue = queue;
        this.details = detail;
        this.timelineRows = timeline;
        this.agents = agents;
        if (!this.selId) {
          const first = this.statusGroups.find((g) => g.rows.length);
          if (first) this.selId = first.rows[0].id;
        }
        const cur = this.details.find((d) => String(d.id) === String(this.selId));
        if (cur) this.assignee = String(cur.accept_user || '');
        this.loading = false;
      } catch (err) {
        if (seq !== this.seq) return
        this.loading = false;
        this.loadError = (err && err.message) || '请求失败';
      }
    },
    async refreshAfterWrite() {
      const [queue, detail, timeline] = await Promise.all([
        this.callService(SERVICES.queue),
        this.callService(SERVICES.detail),
        this.callService(SERVICES.timeline)
      ]);
      this.queue = queue;
      this.details = detail;
      this.timelineRows = timeline;
      this.selected = this.selected.filter((id) => this.queue.some((r) => String(r.id) === String(id)));
    },
    async selectTicket(row) {
      const seq = ++this.seq;
      this.selId = row.id;
      this.replyPage = 1;
      this.assignee = String(row.accept_user || '');
      try {
        const [detail, timeline] = await Promise.all([
          this.callService(SERVICES.detail),
          this.callService(SERVICES.timeline)
        ]);
        if (seq !== this.seq) return
        this.details = detail;
        this.timelineRows = timeline;
      } catch (e) {
        if (seq === this.seq) this.loadError = '';
      }
    },
    ticketOf(id) {
      return this.details.find((d) => String(d.id) === String(id)) || null
    },
    async saveTicket(id, patch) {
      const one = await request({ url: TICKET_API + '/' + id, method: 'get' });
      const form = bodyOf(one);
      if (!form || !form.id) throw new Error('读取工单表单失败')
      const payload = Object.assign({}, form, patch);
      const res = await request({ url: TICKET_API + '/' + id, method: 'put', data: payload });
      const body = bodyOf(res);
      if (body && body.code && String(body.code) !== '200') throw new Error(body.msg || '保存失败')
      return true
    },
    async readTicket(id) {
      const res = await request({ url: TICKET_API + '/' + id, method: 'get' });
      return bodyOf(res)
    },
    async createReply(fields) {
      const res = await request({ url: REPLY_API, method: 'post', data: fields });
      const body = bodyOf(res);
      if (body && body.code && String(body.code) !== '200') throw new Error(body.msg || '回复写入失败')
      const id = body && (body.id || (body.data && body.data.id));
      if (!id) throw new Error('回复写入未返回 id')
      return String(id)
    },
    async bindReply(ticketId, replyId) {
      const res = await request({
        url: BIND_API,
        method: 'post',
        data: {
          mainTable: 'lc_aftersale_ticket_jxc',
          mainId: ticketId,
          fieldName: 'reply_list',
          relateTable: 'lc_aftersale_reply_jxc',
          relateId: replyId
        }
      });
      const body = bodyOf(res);
      if (body && body.code && String(body.code) !== '200') throw new Error(body.msg || '关系写入失败')
      return true
    },
    async dropReply(replyId) {
      try {
        await request({ url: REPLY_API + '/' + replyId, method: 'delete' });
      } catch (e) {
        /* 回滚失败保留提示 */
      }
    },
    onDragStart(row, e) {
      this.dragId = row.id;
      if (e && e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', String(row.id)); } catch (err) { /* 忽略 */ }
      }
    },
    onDragEnd() {
      this.dragId = '';
      this.dragOver = false;
    },
    onDragOver() {
      this.dragOver = true;
    },
    onDragLeave() {
      this.dragOver = false;
    },
    onDrop() {
      this.dragOver = false;
      const id = this.dragId;
      this.dragId = '';
      if (id) this.doAssign(id);
    },
    async doAssign(ticketId) {
      const t = ticketId === this.selId ? this.current : this.ticketOf(ticketId);
      if (!t) return
      if (!this.assignee) {
        ElMessage.warning('受理人为空：请先选择受理人');
        return
      }
      if (String(t.status_id) !== ST_PENDING) {
        ElMessage.warning('仅待受理可派单，当前为' + t.status_label);
        return
      }
      if (this.assigning) return
      this.assigning = true;
      try {
        await this.saveTicket(t.id, { accept_user: this.assignee, ticket_status: ST_DOING });
        const back = await this.readTicket(t.id);
        await this.refreshAfterWrite();
        const okBack = String(back.accept_user) === String(this.assignee) && String(back.ticket_status) === ST_DOING;
        if (!okBack) throw new Error('回读不一致')
        this.log('已派给 ' + this.agentName(this.assignee) + '：' + t.ticket_no + ' 待受理→处理中（回读一致）');
        ElMessage.success('已派给 ' + this.agentName(this.assignee) + '，状态 待受理→处理中');
      } catch (err) {
        this.log(t.ticket_no + ' 派单失败：' + ((err && err.message) || '未知错误'), 'fail');
        ElMessage.error('派单失败：' + ((err && err.message) || '未知错误'));
      } finally {
        this.assigning = false;
      }
    },
    openReply() {
      if (!this.current) return
      this.replyForm = {
        reply_user: String(this.current.accept_user || (this.agents[0] && this.agents[0].id) || ''),
        handle_action: this.actionOptions.length ? this.actionOptions[0].id : '',
        reply_content: '',
        attachment: '',
        reply_time: nowText()
      };
      this.dlgReply = true;
    },
    async submitReply() {
      const f = this.replyForm;
      if (!f.reply_user) { ElMessage.warning('回复人必填'); return }
      if (!f.handle_action) { ElMessage.warning('处理动作必填'); return }
      if (!String(f.reply_content || '').trim()) { ElMessage.warning('答复内容必填'); return }
      if (String(f.reply_content).trim().length < 5) { ElMessage.warning('答复内容至少 5 字'); return }
      const before = (this.current && Number(this.current.reply_cnt)) || 0;
      this.replySubmitting = true;
      let replyId = '';
      try {
        replyId = await this.createReply({
          reply_user: f.reply_user,
          reply_content: String(f.reply_content).trim(),
          handle_action: f.handle_action,
          attachment: f.attachment || '',
          reply_time: f.reply_time || nowText()
        });
        await this.bindReply(this.selId, replyId);
        await this.refreshAfterWrite();
        const after = (this.current && Number(this.current.reply_cnt)) || 0;
        this.dlgReply = false;
        if (after > before) {
          this.log('答复已登记：' + (this.current ? this.current.ticket_no : '') + '，回复数 ' + before + '→' + after);
          ElMessage.success('答复已登记，该单回复数 ' + before + '→' + after);
        } else {
          this.log('答复已写入（回复数回读 ' + before + '→' + after + '），关系绑定待确认', 'fail');
          ElMessage.warning('答复已写入，关系绑定待确认（回复数回读 ' + before + '→' + after + '）');
        }
      } catch (err) {
        if (replyId) await this.dropReply(replyId);
        const msg = (err && err.message) || '未知错误';
        this.log('答复失败已回滚：' + msg, 'fail');
        ElMessage.error('答复失败（' + (replyId ? '已回滚孤儿回复' : '未写入') + '）：' + msg);
      } finally {
        this.replySubmitting = false;
      }
    },
    openClose() {
      if (!this.current) return
      this.closeMode = 'single';
      this.closeForm = { handle_result: this.current.handle_result || '' };
      this.dlgClose = true;
    },
    openBatchClose() {
      if (!this.selected.length) {
        ElMessage.warning('未勾选工单');
        return
      }
      this.closeMode = 'batch';
      this.closeForm = { handle_result: '' };
      this.dlgClose = true;
    },
    async closeOne(id, result) {
      const t = this.ticketOf(id);
      if (!t) throw new Error('工单不在当前列表')
      const st = String(t.status_id);
      if (st !== ST_DOING && st !== ST_CONFIRM) throw new Error('状态不满足：' + t.status_label)
      await this.saveTicket(id, { handle_result: result, ticket_status: ST_CLOSED });
      const replyId = await this.createReply({
        reply_user: String(t.accept_user || (this.agents[0] && this.agents[0].id) || ''),
        reply_content: '已关闭工单：' + result,
        handle_action: this.closeActionId,
        attachment: '',
        reply_time: nowText()
      });
      try {
        await this.bindReply(id, replyId);
      } catch (e) {
        await this.dropReply(replyId);
        throw e
      }
      const back = await this.readTicket(id);
      if (String(back.ticket_status) !== ST_CLOSED || String(back.handle_result || '') !== String(result)) {
        throw new Error('回读不一致')
      }
      return back
    },
    async submitClose() {
      const result = String(this.closeForm.handle_result || '').trim();
      if (!result) { ElMessage.warning('处理结论必填，空结论不能关闭'); return }
      if (result.length < 21) ElMessage.warning('处理结论 ' + result.length + ' 字，口径建议 21～26 字');
      this.closeSubmitting = true;
      try {
        if (this.closeMode === 'batch') {
          const ids = this.selected.slice();
          this.dlgClose = false;
          await this.runBatch(ids, (id) => this.closeOne(id, result));
        } else {
          const t = this.current;
          if (!t) throw new Error('未选中工单')
          await this.closeOne(t.id, result);
          await this.refreshAfterWrite();
          this.dlgClose = false;
          this.log('已关闭 ' + t.ticket_no + '：结论回读一致');
          ElMessage.success('已关闭 ' + t.ticket_no + '，状态→已关闭');
        }
      } catch (err) {
        ElMessage.error('结单失败：' + ((err && err.message) || '未知错误'));
      } finally {
        this.closeSubmitting = false;
      }
    },
    clearSelection() {
      this.selected = [];
    },
    async batchDispatch() {
      if (!this.selected.length) { ElMessage.warning('未勾选工单'); return }
      if (!this.batchAssignee) { ElMessage.warning('批量受理人必填'); return }
      const ids = this.selected.slice();
      const target = this.batchAssignee;
      await this.runBatch(ids, async (id) => {
        const t = this.ticketOf(id);
        if (!t) throw new Error('工单不在当前列表')
        if (String(t.status_id) !== ST_PENDING) throw new Error('状态不满足：' + t.status_label)
        await this.saveTicket(id, { accept_user: target, ticket_status: ST_DOING });
        const back = await this.readTicket(id);
        if (String(back.accept_user) !== String(target) || String(back.ticket_status) !== ST_DOING) {
          throw new Error('回读不一致')
        }
      });
    },
    async runBatch(ids, worker) {
      const failures = [];
      let success = 0;
      this.batchProgress = { running: true, done: 0, total: ids.length };
      this.batchResult = { total: ids.length, success: 0, failures: [] };
      for (let i = 0; i < ids.length; i += CHUNK) {
        const chunk = ids.slice(i, i + CHUNK);
        for (const id of chunk) {
          try {
            await worker(id);
            success += 1;
          } catch (err) {
            const t = this.ticketOf(id) || this.queue.find((r) => String(r.id) === String(id)) || {};
            failures.push({
              id,
              ticket_no: t.ticket_no || id,
              status_label: t.status_label || '未知',
              reason: (err && err.message) || '未知错误'
            });
          }
          this.batchProgress.done += 1;
          this.batchResult.success = success;
          this.batchResult.failures = failures.slice();
        }
      }
      this.batchProgress.running = false;
      await this.refreshAfterWrite();
      if (failures.length) {
        ElMessage.warning('批量完成 ' + success + '/' + ids.length + ' 条，失败 ' + failures.length + ' 条（原状态保留）');
      } else {
        ElMessage.success('批量完成 ' + success + '/' + ids.length + ' 条');
      }
      if (success) this.log('批量动作完成：成功 ' + success + ' 条，失败 ' + failures.length + ' 条');
    }
  }
};

const _hoisted_1 = {
  class: "td",
  "data-page-archetype": "A4"
};
const _hoisted_2 = {
  class: "td-batch",
  "aria-label": "批量勾选条"
};
const _hoisted_3 = { class: "td-batch__count" };
const _hoisted_4 = {
  key: 0,
  class: "td-batch__hint"
};
const _hoisted_5 = { class: "td-batch__field" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["disabled"];
const _hoisted_9 = {
  key: 1,
  class: "td-batch__asof"
};
const _hoisted_10 = {
  key: 2,
  class: "td-batch__bar"
};
const _hoisted_11 = { class: "td-grid" };
const _hoisted_12 = {
  class: "td-col td-col--queue",
  "aria-label": "工单队列"
};
const _hoisted_13 = {
  class: "td-queue",
  ref: "queueWrap"
};
const _hoisted_14 = { class: "td-group__hd" };
const _hoisted_15 = { class: "td-group__name" };
const _hoisted_16 = { class: "td-group__cnt" };
const _hoisted_17 = { class: "td-group__body" };
const _hoisted_18 = ["onDragstart", "onClick"];
const _hoisted_19 = { class: "td-card__top" };
const _hoisted_20 = { class: "td-card__no" };
const _hoisted_21 = { class: "td-card__reply" };
const _hoisted_22 = { class: "td-card__brief" };
const _hoisted_23 = { class: "td-card__foot" };
const _hoisted_24 = { class: "td-card__type" };
const _hoisted_25 = { class: "td-card__time" };
const _hoisted_26 = { class: "td-card__owner" };
const _hoisted_27 = ["value"];
const _hoisted_28 = {
  key: 0,
  class: "td-empty td-empty--group"
};
const _hoisted_29 = {
  class: "td-col td-col--detail",
  "aria-label": "工单详情与时间轴"
};
const _hoisted_30 = {
  key: 0,
  class: "td-state"
};
const _hoisted_31 = {
  key: 1,
  class: "td-state td-state--error"
};
const _hoisted_32 = {
  key: 2,
  class: "td-state td-state--empty"
};
const _hoisted_33 = {
  class: "td-ticket",
  "aria-label": "工单详情"
};
const _hoisted_34 = { class: "td-ticket__hd" };
const _hoisted_35 = { class: "td-ticket__no" };
const _hoisted_36 = { class: "td-chip td-chip--type" };
const _hoisted_37 = { class: "td-ticket__owner" };
const _hoisted_38 = { class: "td-ticket__time" };
const _hoisted_39 = { class: "td-ticket__text" };
const _hoisted_40 = { class: "td-ticket__foot" };
const _hoisted_41 = { class: "td-ticket__attach" };
const _hoisted_42 = ["href"];
const _hoisted_43 = {
  key: 1,
  class: "td-none"
};
const _hoisted_44 = { class: "td-ticket__meta" };
const _hoisted_45 = {
  class: "td-order",
  "aria-label": "关联订单"
};
const _hoisted_46 = { class: "td-order__grid" };
const _hoisted_47 = { class: "td-kv" };
const _hoisted_48 = { class: "td-kv" };
const _hoisted_49 = { class: "td-kv" };
const _hoisted_50 = { class: "td-kv" };
const _hoisted_51 = {
  key: 0,
  class: "td-warn"
};
const _hoisted_52 = {
  class: "td-timeline",
  "aria-label": "回复与评价时间轴"
};
const _hoisted_53 = {
  key: 0,
  class: "td-review"
};
const _hoisted_54 = { class: "td-review__hd" };
const _hoisted_55 = { class: "td-review__status" };
const _hoisted_56 = { class: "td-review__scores" };
const _hoisted_57 = { class: "td-review__text" };
const _hoisted_58 = {
  key: 1,
  class: "td-empty td-empty--review"
};
const _hoisted_59 = {
  key: 2,
  class: "td-tl"
};
const _hoisted_60 = { class: "td-tl__body" };
const _hoisted_61 = { class: "td-tl__top" };
const _hoisted_62 = { class: "td-tl__action" };
const _hoisted_63 = { class: "td-tl__user" };
const _hoisted_64 = { class: "td-tl__time" };
const _hoisted_65 = {
  key: 0,
  class: "td-tl__suspect"
};
const _hoisted_66 = { class: "td-tl__content" };
const _hoisted_67 = ["href"];
const _hoisted_68 = {
  key: 3,
  class: "td-empty"
};
const _hoisted_69 = {
  key: 4,
  class: "td-timeline__foot"
};
const _hoisted_70 = {
  class: "td-col td-col--act",
  "aria-label": "办理动作"
};
const _hoisted_71 = { class: "td-act" };
const _hoisted_72 = { class: "td-act__hd" };
const _hoisted_73 = { class: "td-act__title" };
const _hoisted_74 = { class: "td-act__block" };
const _hoisted_75 = ["disabled", "title"];
const _hoisted_76 = {
  key: 0,
  class: "td-disabled-note"
};
const _hoisted_77 = { class: "td-act__block" };
const _hoisted_78 = ["disabled"];
const _hoisted_79 = { class: "td-act__block" };
const _hoisted_80 = ["disabled", "title"];
const _hoisted_81 = {
  key: 0,
  class: "td-disabled-note"
};
const _hoisted_82 = { class: "td-act__block" };
const _hoisted_83 = {
  key: 0,
  class: "td-log"
};
const _hoisted_84 = {
  key: 1,
  class: "td-act__hint"
};
const _hoisted_85 = { class: "td-act" };
const _hoisted_86 = { class: "td-act__hd" };
const _hoisted_87 = { class: "td-act__title" };
const _hoisted_88 = { class: "td-act__block" };
const _hoisted_89 = ["disabled"];
const _hoisted_90 = ["disabled"];
const _hoisted_91 = {
  key: 0,
  class: "td-disabled-note"
};
const _hoisted_92 = { class: "td-act__block" };
const _hoisted_93 = {
  key: 0,
  class: "td-act__hint"
};
const _hoisted_94 = { class: "td-batch__sum" };
const _hoisted_95 = { key: 0 };
const _hoisted_96 = {
  key: 0,
  class: "td-fail"
};
const _hoisted_97 = { class: "td-fail__no" };
const _hoisted_98 = { class: "td-fail__msg" };
const _hoisted_99 = { class: "td-fail__st" };
const _hoisted_100 = { class: "td-form" };
const _hoisted_101 = { class: "td-form__row" };
const _hoisted_102 = { class: "td-form__row" };
const _hoisted_103 = { class: "td-form__row" };
const _hoisted_104 = { class: "td-form__row" };
const _hoisted_105 = { class: "td-form__hint" };
const _hoisted_106 = ["disabled"];
const _hoisted_107 = { class: "td-form" };
const _hoisted_108 = { class: "td-form__row" };
const _hoisted_109 = { class: "td-form__hint" };
const _hoisted_110 = { key: 0 };
const _hoisted_111 = ["disabled"];

function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("span", _hoisted_3, [
        _cache[31] || (_cache[31] = createTextVNode("已选 ", -1)),
        createElementVNode("em", null, toDisplayString($data.selected.length), 1),
        _cache[32] || (_cache[32] = createTextVNode(" 条", -1))
      ]),
      (!$data.selected.length)
        ? (openBlock(), createElementBlock("span", _hoisted_4, "在左栏勾选工单后可批量派单或批量关闭"))
        : createCommentVNode("", true),
      createElementVNode("label", _hoisted_5, [
        _cache[33] || (_cache[33] = createElementVNode("span", null, "批量受理人", -1)),
        createVNode(_component_el_select, {
          modelValue: $data.batchAssignee,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => (($data.batchAssignee) = $event)),
          size: "small",
          placeholder: "选择受理人",
          class: "td-select"
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList($data.agents, (a) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: a.id,
                label: $options.agentLabel(a),
                value: a.id
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("button", {
        type: "button",
        class: "td-btn td-btn--primary",
        disabled: !$data.selected.length || !$data.batchAssignee || $data.batchProgress.running,
        onClick: _cache[1] || (_cache[1] = (...args) => ($options.batchDispatch && $options.batchDispatch(...args)))
      }, " 批量派单 ", 8, _hoisted_6),
      createElementVNode("button", {
        type: "button",
        class: "td-btn",
        disabled: !$data.selected.length || $data.batchProgress.running,
        onClick: _cache[2] || (_cache[2] = (...args) => ($options.openBatchClose && $options.openBatchClose(...args)))
      }, " 批量关闭 ", 8, _hoisted_7),
      createElementVNode("button", {
        type: "button",
        class: "td-btn td-btn--ghost",
        disabled: !$data.selected.length || $data.batchProgress.running,
        onClick: _cache[3] || (_cache[3] = (...args) => ($options.clearSelection && $options.clearSelection(...args)))
      }, " 清除勾选 ", 8, _hoisted_8),
      ($data.batchProgress.running || $data.batchProgress.total)
        ? (openBlock(), createElementBlock("span", _hoisted_9, " 进度 " + toDisplayString($data.batchProgress.done) + "/" + toDisplayString($data.batchProgress.total), 1))
        : createCommentVNode("", true),
      ($data.batchProgress.running || $data.batchProgress.total)
        ? (openBlock(), createElementBlock("div", _hoisted_10, [
            createElementVNode("i", {
              style: normalizeStyle({ width: $options.batchPercent + '%' })
            }, null, 4)
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", _hoisted_11, [
      createElementVNode("aside", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          (openBlock(true), createElementBlock(Fragment, null, renderList($options.statusGroups, (g) => {
            return (openBlock(), createElementBlock("section", {
              key: g.id,
              class: normalizeClass(["td-group", 'is-' + g.tone])
            }, [
              createElementVNode("header", _hoisted_14, [
                _cache[34] || (_cache[34] = createElementVNode("span", { class: "td-group__dot" }, null, -1)),
                createElementVNode("span", _hoisted_15, toDisplayString(g.label), 1),
                createElementVNode("span", _hoisted_16, toDisplayString(g.cnt), 1)
              ]),
              createElementVNode("div", _hoisted_17, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(g.rows, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.id,
                    class: normalizeClass(["td-card", { 'is-active': row.id === $data.selId, 'is-drag': row.id === $data.dragId }]),
                    draggable: "true",
                    onDragstart: $event => ($options.onDragStart(row, $event)),
                    onDragend: _cache[6] || (_cache[6] = (...args) => ($options.onDragEnd && $options.onDragEnd(...args))),
                    onClick: $event => ($options.selectTicket(row))
                  }, [
                    createElementVNode("div", _hoisted_19, [
                      createElementVNode("span", _hoisted_20, toDisplayString(row.ticket_no), 1),
                      createElementVNode("span", _hoisted_21, "回 " + toDisplayString(row.reply_cnt), 1)
                    ]),
                    createElementVNode("p", _hoisted_22, toDisplayString(row.problem_brief || '（无问题描述）'), 1),
                    createElementVNode("div", _hoisted_23, [
                      createElementVNode("span", _hoisted_24, toDisplayString(row.type_label), 1),
                      createElementVNode("span", _hoisted_25, toDisplayString(row.create_time_text), 1),
                      createElementVNode("span", _hoisted_26, toDisplayString($options.agentName(row.accept_user)), 1)
                    ]),
                    createElementVNode("label", {
                      class: "td-card__check",
                      onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"]))
                    }, [
                      withDirectives(createElementVNode("input", {
                        type: "checkbox",
                        value: row.id,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => (($data.selected) = $event))
                      }, null, 8, _hoisted_27), [
                        [vModelCheckbox, $data.selected]
                      ]),
                      _cache[35] || (_cache[35] = createElementVNode("span", null, "选", -1))
                    ])
                  ], 42, _hoisted_18))
                }), 128)),
                (!g.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_28, "该状态暂无工单"))
                  : createCommentVNode("", true)
              ])
            ], 2))
          }), 128))
        ], 512)
      ]),
      createElementVNode("main", _hoisted_29, [
        ($data.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_30, [...(_cache[36] || (_cache[36] = [
              createElementVNode("span", { class: "td-state__spinner" }, null, -1),
              createTextVNode("加载队列与工单… ", -1)
            ]))]))
          : ($data.loadError)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                createElementVNode("span", null, "数据服务未就绪：" + toDisplayString($data.loadError), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "td-btn td-btn--primary",
                  onClick: _cache[7] || (_cache[7] = (...args) => ($options.loadAll && $options.loadAll(...args)))
                }, "重试")
              ]))
            : (!$options.current)
              ? (openBlock(), createElementBlock("div", _hoisted_32, "左侧选一张工单查看详情"))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("section", _hoisted_33, [
                    createElementVNode("header", _hoisted_34, [
                      createElementVNode("span", _hoisted_35, toDisplayString($options.current.ticket_no), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["td-chip", 'is-' + $options.statusTone($options.current.status_id)])
                      }, toDisplayString($options.current.status_label), 3),
                      createElementVNode("span", _hoisted_36, toDisplayString($options.current.type_label), 1),
                      createElementVNode("span", _hoisted_37, "受理人：" + toDisplayString($options.agentName($options.current.accept_user)), 1),
                      createElementVNode("span", _hoisted_38, "创建 " + toDisplayString($options.current.create_time_text), 1)
                    ]),
                    createElementVNode("p", _hoisted_39, toDisplayString($options.current.problem_text), 1),
                    createElementVNode("div", _hoisted_40, [
                      createElementVNode("span", _hoisted_41, [
                        _cache[37] || (_cache[37] = createTextVNode(" 附件： ", -1)),
                        ($options.current.attachment)
                          ? (openBlock(), createElementBlock("a", {
                              key: 0,
                              href: $options.current.attachment,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              class: "td-link"
                            }, toDisplayString($options.attachName($options.current.attachment)), 9, _hoisted_42))
                          : (openBlock(), createElementBlock("em", _hoisted_43, "无附件"))
                      ]),
                      createElementVNode("span", _hoisted_44, "回复 " + toDisplayString($options.current.reply_cnt) + " 条 · 评价 " + toDisplayString($options.current.review_cnt) + " 条", 1)
                    ])
                  ]),
                  createElementVNode("section", _hoisted_45, [
                    _cache[42] || (_cache[42] = createElementVNode("header", { class: "td-order__hd" }, "关联销售订单", -1)),
                    createElementVNode("div", _hoisted_46, [
                      createElementVNode("div", _hoisted_47, [
                        _cache[38] || (_cache[38] = createElementVNode("span", null, "订单号", -1)),
                        createElementVNode("b", null, toDisplayString($options.current.sale_no || $options.current.sale_order_id), 1)
                      ]),
                      createElementVNode("div", _hoisted_48, [
                        _cache[39] || (_cache[39] = createElementVNode("span", null, "订单金额", -1)),
                        createElementVNode("b", null, "￥" + toDisplayString($options.money($options.current.order_amount)), 1)
                      ]),
                      createElementVNode("div", _hoisted_49, [
                        _cache[40] || (_cache[40] = createElementVNode("span", null, "订单状态", -1)),
                        createElementVNode("b", null, toDisplayString($options.current.order_status_label || $options.current.order_status || '未填'), 1)
                      ]),
                      createElementVNode("div", _hoisted_50, [
                        _cache[41] || (_cache[41] = createElementVNode("span", null, "下单日期", -1)),
                        createElementVNode("b", null, toDisplayString($options.current.order_date_text || '未填'), 1)
                      ])
                    ]),
                    (!$options.current.sale_no)
                      ? (openBlock(), createElementBlock("p", _hoisted_51, "订单不可用：按工单单号 " + toDisplayString($options.current.ticket_no) + " 继续处理", 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("section", _hoisted_52, [
                    _cache[48] || (_cache[48] = createElementVNode("header", { class: "td-timeline__hd" }, [
                      createElementVNode("span", { class: "td-sec__title" }, "回复与评价时间轴"),
                      createElementVNode("span", { class: "td-sec__hint" }, "按 reply_time 倒序，每页 5 条")
                    ], -1)),
                    ($options.currentReview)
                      ? (openBlock(), createElementBlock("div", _hoisted_53, [
                          createElementVNode("div", _hoisted_54, [
                            _cache[46] || (_cache[46] = createElementVNode("span", { class: "td-review__tag" }, "评价", -1)),
                            createElementVNode("span", _hoisted_55, toDisplayString($options.currentReview.review_status_label || '待评价'), 1),
                            createElementVNode("span", _hoisted_56, [
                              _cache[43] || (_cache[43] = createTextVNode(" 响应 ", -1)),
                              createElementVNode("b", null, toDisplayString($options.scoreText($options.currentReview.resp_score)), 1),
                              _cache[44] || (_cache[44] = createTextVNode(" 结果 ", -1)),
                              createElementVNode("b", null, toDisplayString($options.scoreText($options.currentReview.result_score)), 1),
                              _cache[45] || (_cache[45] = createTextVNode(" 态度 ", -1)),
                              createElementVNode("b", null, toDisplayString($options.scoreText($options.currentReview.attitude_score)), 1)
                            ])
                          ]),
                          createElementVNode("p", _hoisted_57, toDisplayString($options.currentReview.content || '客户未填写评价内容'), 1)
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_58, "暂无评价")),
                    ($options.pagedReplies.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_59, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($options.pagedReplies, (item) => {
                            return (openBlock(), createElementBlock("article", {
                              key: item.row_id,
                              class: "td-tl__item"
                            }, [
                              _cache[47] || (_cache[47] = createElementVNode("span", { class: "td-tl__dot" }, null, -1)),
                              createElementVNode("div", _hoisted_60, [
                                createElementVNode("div", _hoisted_61, [
                                  createElementVNode("span", _hoisted_62, toDisplayString(item.action_label || '答复'), 1),
                                  createElementVNode("span", _hoisted_63, toDisplayString($options.agentName(item.reply_user)), 1),
                                  createElementVNode("span", _hoisted_64, toDisplayString(item.time_text), 1),
                                  ($options.isSuspect(item))
                                    ? (openBlock(), createElementBlock("span", _hoisted_65, "时间存疑"))
                                    : createCommentVNode("", true)
                                ]),
                                createElementVNode("p", _hoisted_66, toDisplayString(item.content), 1),
                                (item.attachment)
                                  ? (openBlock(), createElementBlock("a", {
                                      key: 0,
                                      href: item.attachment,
                                      target: "_blank",
                                      rel: "noopener noreferrer",
                                      class: "td-link td-tl__attach"
                                    }, toDisplayString($options.attachName(item.attachment)), 9, _hoisted_67))
                                  : createCommentVNode("", true)
                              ])
                            ]))
                          }), 128))
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_68, "暂无回复")),
                    ($options.replyTotal > 0)
                      ? (openBlock(), createElementBlock("div", _hoisted_69, [
                          createVNode(_component_el_pagination, {
                            "current-page": $data.replyPage,
                            "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => (($data.replyPage) = $event)),
                            "page-size": 5,
                            total: $options.replyTotal,
                            layout: "prev, pager, next",
                            small: "",
                            background: ""
                          }, null, 8, ["current-page", "total"])
                        ]))
                      : createCommentVNode("", true)
                  ])
                ], 64))
      ]),
      createElementVNode("aside", _hoisted_70, [
        createVNode(_component_el_tabs, {
          modelValue: $data.actTab,
          "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => (($data.actTab) = $event)),
          class: "td-act-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "单票办理",
              name: "single"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_71, [
                  createElementVNode("div", _hoisted_72, [
                    createElementVNode("span", _hoisted_73, toDisplayString($options.current ? $options.current.ticket_no : '未选中工单'), 1),
                    ($options.current)
                      ? (openBlock(), createElementBlock("span", {
                          key: 0,
                          class: normalizeClass(["td-chip", 'is-' + $options.statusTone($options.current.status_id)])
                        }, toDisplayString($options.current.status_label), 3))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_74, [
                    _cache[49] || (_cache[49] = createElementVNode("span", { class: "td-act__label" }, "受理人", -1)),
                    createVNode(_component_el_select, {
                      modelValue: $data.assignee,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => (($data.assignee) = $event)),
                      size: "small",
                      placeholder: "请选择受理人",
                      class: "td-select",
                      disabled: !$options.current
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList($data.agents, (a) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: a.id,
                            label: $options.agentLabel(a),
                            value: a.id
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue", "disabled"]),
                    createElementVNode("div", {
                      class: normalizeClass(["td-drop", { 'is-over': $data.dragOver, 'is-locked': !$options.canAssign }]),
                      onDragover: _cache[10] || (_cache[10] = withModifiers((...args) => ($options.onDragOver && $options.onDragOver(...args)), ["prevent"])),
                      onDragleave: _cache[11] || (_cache[11] = (...args) => ($options.onDragLeave && $options.onDragLeave(...args))),
                      onDrop: _cache[12] || (_cache[12] = withModifiers((...args) => ($options.onDrop && $options.onDrop(...args)), ["prevent"]))
                    }, " 把左栏卡片拖到这里 → 派给当前受理人 ", 34),
                    createElementVNode("button", {
                      type: "button",
                      class: "td-btn td-btn--primary td-btn--block",
                      disabled: !$options.canAssign || $data.assigning,
                      title: $options.assignBlockReason || '写 accept_user 与 ticket_status',
                      onClick: _cache[13] || (_cache[13] = $event => ($options.doAssign($data.selId)))
                    }, toDisplayString($data.assigning ? '派单中…' : '派单'), 9, _hoisted_75),
                    ($options.assignBlockReason)
                      ? (openBlock(), createElementBlock("p", _hoisted_76, toDisplayString($options.assignBlockReason), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    _cache[50] || (_cache[50] = createElementVNode("span", { class: "td-act__label" }, "答复", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "td-btn td-btn--block",
                      disabled: !$options.current,
                      onClick: _cache[14] || (_cache[14] = (...args) => ($options.openReply && $options.openReply(...args)))
                    }, "答复登记", 8, _hoisted_78),
                    _cache[51] || (_cache[51] = createElementVNode("span", { class: "td-act__hint" }, "新增 1 条回复并绑定 reply_list 关系", -1))
                  ]),
                  createElementVNode("div", _hoisted_79, [
                    _cache[52] || (_cache[52] = createElementVNode("span", { class: "td-act__label" }, "结单", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "td-btn td-btn--block",
                      disabled: !$options.canClose,
                      title: $options.closeBlockReason || '写处理结论并关闭',
                      onClick: _cache[15] || (_cache[15] = (...args) => ($options.openClose && $options.openClose(...args)))
                    }, "结单关闭", 8, _hoisted_80),
                    ($options.closeBlockReason)
                      ? (openBlock(), createElementBlock("p", _hoisted_81, toDisplayString($options.closeBlockReason), 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_82, [
                    _cache[53] || (_cache[53] = createElementVNode("span", { class: "td-act__label" }, "本单动作结果", -1)),
                    ($data.actLogs.length)
                      ? (openBlock(), createElementBlock("ul", _hoisted_83, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList($data.actLogs, (l, i) => {
                            return (openBlock(), createElementBlock("li", {
                              key: i,
                              class: normalizeClass('is-' + l.tone)
                            }, toDisplayString(l.text), 3))
                          }), 128))
                        ]))
                      : (openBlock(), createElementBlock("p", _hoisted_84, "尚无动作记录"))
                  ])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "批量办理",
              name: "batch"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_85, [
                  createElementVNode("div", _hoisted_86, [
                    createElementVNode("span", _hoisted_87, "已选 " + toDisplayString($data.selected.length) + " 条", 1),
                    _cache[54] || (_cache[54] = createElementVNode("span", { class: "td-act__hint" }, "超过 20 条时每批 20 条分批提交", -1))
                  ]),
                  createElementVNode("div", _hoisted_88, [
                    _cache[55] || (_cache[55] = createElementVNode("span", { class: "td-act__label" }, "批量受理人", -1)),
                    createVNode(_component_el_select, {
                      modelValue: $data.batchAssignee,
                      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => (($data.batchAssignee) = $event)),
                      size: "small",
                      placeholder: "选择受理人",
                      class: "td-select"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList($data.agents, (a) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: a.id,
                            label: $options.agentLabel(a),
                            value: a.id
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createElementVNode("button", {
                      type: "button",
                      class: "td-btn td-btn--primary td-btn--block",
                      disabled: !$data.selected.length || !$data.batchAssignee || $data.batchProgress.running,
                      onClick: _cache[17] || (_cache[17] = (...args) => ($options.batchDispatch && $options.batchDispatch(...args)))
                    }, " 批量派单 ", 8, _hoisted_89),
                    createElementVNode("button", {
                      type: "button",
                      class: "td-btn td-btn--block",
                      disabled: !$data.selected.length || $data.batchProgress.running,
                      onClick: _cache[18] || (_cache[18] = (...args) => ($options.openBatchClose && $options.openBatchClose(...args)))
                    }, " 批量关闭 ", 8, _hoisted_90),
                    (!$data.selected.length)
                      ? (openBlock(), createElementBlock("p", _hoisted_91, "未勾选工单，批量按钮置灰"))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_92, [
                    _cache[56] || (_cache[56] = createElementVNode("span", { class: "td-act__label" }, "批量结果", -1)),
                    (!$data.batchResult.total)
                      ? (openBlock(), createElementBlock("p", _hoisted_93, "尚未执行批量动作"))
                      : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createElementVNode("p", _hoisted_94, [
                            createTextVNode("成功 " + toDisplayString($data.batchResult.success) + " / " + toDisplayString($data.batchResult.total) + " 条", 1),
                            ($data.batchResult.failures.length)
                              ? (openBlock(), createElementBlock("em", _hoisted_95, "，失败 " + toDisplayString($data.batchResult.failures.length) + " 条", 1))
                              : createCommentVNode("", true)
                          ]),
                          ($data.batchResult.failures.length)
                            ? (openBlock(), createElementBlock("ul", _hoisted_96, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList($data.batchResult.failures, (f) => {
                                  return (openBlock(), createElementBlock("li", {
                                    key: f.id
                                  }, [
                                    createElementVNode("span", _hoisted_97, toDisplayString(f.ticket_no), 1),
                                    createElementVNode("span", _hoisted_98, toDisplayString(f.reason), 1),
                                    createElementVNode("span", _hoisted_99, "原状态 " + toDisplayString(f.status_label), 1)
                                  ]))
                                }), 128))
                              ]))
                            : createCommentVNode("", true)
                        ], 64))
                  ])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgReply,
      "onUpdate:modelValue": _cache[26] || (_cache[26] = $event => (($data.dlgReply) = $event)),
      title: "答复登记",
      width: "46%",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "td-btn",
          onClick: _cache[24] || (_cache[24] = $event => ($data.dlgReply = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "td-btn td-btn--primary",
          disabled: $data.replySubmitting,
          onClick: _cache[25] || (_cache[25] = (...args) => ($options.submitReply && $options.submitReply(...args)))
        }, toDisplayString($data.replySubmitting ? '提交中…' : '提交答复'), 9, _hoisted_106)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_100, [
          createElementVNode("div", _hoisted_101, [
            _cache[57] || (_cache[57] = createElementVNode("span", { class: "td-form__label" }, [
              createTextVNode("回复人 "),
              createElementVNode("em", null, "*")
            ], -1)),
            createVNode(_component_el_select, {
              modelValue: $data.replyForm.reply_user,
              "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => (($data.replyForm.reply_user) = $event)),
              size: "small",
              class: "td-select td-select--wide",
              placeholder: "选择回复人"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList($data.agents, (a) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: a.id,
                    label: $options.agentLabel(a),
                    value: a.id
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_102, [
            _cache[58] || (_cache[58] = createElementVNode("span", { class: "td-form__label" }, [
              createTextVNode("处理动作 "),
              createElementVNode("em", null, "*")
            ], -1)),
            createVNode(_component_el_select, {
              modelValue: $data.replyForm.handle_action,
              "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => (($data.replyForm.handle_action) = $event)),
              size: "small",
              class: "td-select td-select--wide",
              placeholder: "选择处理动作"
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList($options.actionOptions, (o) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: o.id,
                    label: o.label,
                    value: o.id
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_103, [
            _cache[59] || (_cache[59] = createElementVNode("span", { class: "td-form__label" }, [
              createTextVNode("答复内容 "),
              createElementVNode("em", null, "*")
            ], -1)),
            withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => (($data.replyForm.reply_content) = $event)),
              class: "td-textarea",
              rows: "4",
              placeholder: "写清处理动作与结论（至少 5 字）"
            }, null, 512), [
              [vModelText, $data.replyForm.reply_content]
            ])
          ]),
          createElementVNode("div", _hoisted_104, [
            _cache[60] || (_cache[60] = createElementVNode("span", { class: "td-form__label" }, "附件", -1)),
            withDirectives(createElementVNode("input", {
              "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => (($data.replyForm.attachment) = $event)),
              class: "td-input",
              placeholder: "可选：附件地址，留空表无附件"
            }, null, 512), [
              [vModelText, $data.replyForm.attachment]
            ])
          ]),
          createElementVNode("p", _hoisted_105, "回复时间默认当前：" + toDisplayString($data.replyForm.reply_time) + "；提交先建 M31 再写 reply_list 关系，关系失败整笔回滚。", 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: $data.dlgClose,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => (($data.dlgClose) = $event)),
      title: $data.closeMode === 'batch' ? '批量关闭工单' : '结单关闭',
      width: "46%",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "td-btn",
          onClick: _cache[28] || (_cache[28] = $event => ($data.dlgClose = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "td-btn td-btn--primary",
          disabled: $data.closeSubmitting,
          onClick: _cache[29] || (_cache[29] = (...args) => ($options.submitClose && $options.submitClose(...args)))
        }, toDisplayString($data.closeSubmitting ? '提交中…' : '确认关闭'), 9, _hoisted_111)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_107, [
          createElementVNode("div", _hoisted_108, [
            _cache[61] || (_cache[61] = createElementVNode("span", { class: "td-form__label" }, [
              createTextVNode("处理结论 "),
              createElementVNode("em", null, "*")
            ], -1)),
            withDirectives(createElementVNode("textarea", {
              "onUpdate:modelValue": _cache[27] || (_cache[27] = $event => (($data.closeForm.handle_result) = $event)),
              class: "td-textarea",
              rows: "4",
              placeholder: "写清核实结果与处理结论（口径 21～26 字）"
            }, null, 512), [
              [vModelText, $data.closeForm.handle_result]
            ])
          ]),
          createElementVNode("p", _hoisted_109, [
            createTextVNode(" 当前 " + toDisplayString($data.closeForm.handle_result.length) + " 字（口径 21～26 字，空结论不能提交）；提交后状态改为已关闭并追加 1 条「关闭工单」回复。 ", 1),
            ($data.closeMode === 'batch')
              ? (openBlock(), createElementBlock("span", _hoisted_110, "本次批量 " + toDisplayString($data.selected.length) + " 条共用该结论。", 1))
              : createCommentVNode("", true)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['render',_sfc_render],['__scopeId',"data-v-a4150023"]]);

export { Page, Page as default };
