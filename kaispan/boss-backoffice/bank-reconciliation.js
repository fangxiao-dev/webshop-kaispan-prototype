/* Bank reconciliation demo: three-column matching workspace. */
(function () {
  const bankRows = [
    { id: "b1", name: "Qonto Abonnement / Zusatzgebühren", date: "01.03.2026", amount: 24.00, ref: "未识别到账单号" },
    { id: "b2", name: "METRO Deutschland · Kartenzahlung", date: "04.03.2026", amount: 900.00, ref: "EC 040326 / Filiale 217" },
    { id: "b3", name: "Vermieter Schulte Immobilien", date: "07.03.2026", amount: 2888.00, ref: "Miete 03/2026" },
    { id: "b4", name: "Finanzamt Dortmund-Ost", date: "10.03.2026", amount: 988.00, ref: "UStVA 02/2026" },
    { id: "b5", name: "AOK NordWest", date: "12.03.2026", amount: 576.18, ref: "SV-Beitrag 03/2026" },
    { id: "b6", name: "Rückzahlung Lieferantengutschrift", date: "12.03.2026", amount: 129.85, ref: "Gutschrift GS-2048", direction: "income" }
  ];

  const invoiceRows = [
    { id: "i1", name: "Transgourmet Deutschland", date: "30.01.2026", amount: 130.50, ref: "RG-2026-01842" },
    { id: "i2", name: "METRO Deutschland", date: "09.03.2026", amount: 820.42, ref: "RG-217-80327" },
    { id: "i3", name: "Schulte Immobilien GmbH", date: "17.03.2026", amount: 2790.10, ref: "NK-03-2026" },
    { id: "i4", name: "Lieferando Auszahlung", date: "27.03.2026", amount: 1066.86, ref: "Gutschrift KW12", direction: "income" },
    { id: "i5", name: "Provinzial Versicherung", date: "28.03.2026", amount: 718.45, ref: "VS-2026-48926" },
    { id: "i6", name: "Kanzlei Müller", date: "29.03.2026", amount: 498.56, ref: "StB-2026-0316" }
  ];

  const bankHistoryRows = [
    { id: "bh1", name: "Getränke Hoffmann · Anzahlung", date: "18.02.2026", amount: 600.00, matchedAmount: 250.00, ref: "Vorkasse PO-8841", state: "部分已匹配 · 等待最终账单" },
    { id: "bh2", name: "Küchentechnik Weber GmbH", date: "21.02.2026", amount: 1240.00, matchedAmount: 0, ref: "Überweisung 210226", state: "完全未匹配 · 尚未收到账单" },
    { id: "bh3", name: "Sparkasse Kontoführung", date: "28.02.2026", amount: 38.90, matchedAmount: 0, ref: "Bankgebühr Februar", state: "完全未匹配 · 等待说明" },
    { id: "bh4", name: "Retourenzahlung METRO", date: "02.03.2026", amount: 87.45, matchedAmount: 50.00, ref: "Erstattung 88420", state: "部分已匹配 · 等待剩余贷项", direction: "income" }
  ];

  const invoiceHistoryRows = [
    { id: "ih1", name: "Brauerei Brinkhoff's", date: "25.02.2026", amount: 1480.00, matchedAmount: 1000.00, ref: "RG-2026-22017", state: "部分已匹配 · 尚有尾款" },
    { id: "ih2", name: "Elektro Mertens GmbH", date: "28.02.2026", amount: 732.60, matchedAmount: 0, ref: "RE-51882", state: "完全未匹配 · 尚未付款" },
    { id: "ih3", name: "Werbeagentur West", date: "01.03.2026", amount: 420.00, matchedAmount: 0, ref: "WA-260301", state: "完全未匹配 · 账单有争议" },
    { id: "ih4", name: "GEMA Bezirksdirektion", date: "03.03.2026", amount: 196.40, matchedAmount: 100.00, ref: "GEMA-0306", state: "部分已匹配 · 等待机构扣款" }
  ];
  const uploadedStatements = [
    { id: "st1", type: "PDF", name: "Sparkasse_Kontoauszug_2026-03.pdf", bank: "Sparkasse Dortmund", account: "DE•• •••• •••• 2056", period: "01.03.–15.03.2026", rows: 18, income: 8420.50, expense: 6734.18, submitted: false, samples: [["01.03.2026", "Qonto Abonnement", -24], ["04.03.2026", "METRO Deutschland", -900], ["07.03.2026", "Kartenzahlung / Erlöse", 2160.50]] },
    { id: "st2", type: "CSV", name: "Qonto_Transaktionen_2026-03.csv", bank: "Qonto Business", account: "DE•• •••• •••• 8841", period: "16.03.–31.03.2026", rows: 24, income: 11780.20, expense: 8951.73, submitted: false, samples: [["17.03.2026", "JFC Deutschland", -790.10], ["22.03.2026", "Lieferando Auszahlung", 1066.86], ["28.03.2026", "Provinzial Versicherung", -718.45]] }
  ];
  const vorkasseAccounts = [
    {
      id: "dolga",
      name: "Dolga Vorkasse Konto",
      paid: [
        { id: "vp-d1", date: "05.03.2026", name: "Dolga GmbH · 1. Abschlag", amount: 1200.00 },
        { id: "vp-d2", date: "18.03.2026", name: "Dolga GmbH · 2. Abschlag", amount: 800.00 }
      ],
      invoices: [
        { id: "vi-d1", date: "22.03.2026", name: "Dolga Rechnung D-26031", amount: 1450.00 }
      ]
    },
    {
      id: "dsw",
      name: "DSW Vorkasse Konto",
      paid: [
        { id: "vp-s1", date: "10.03.2026", name: "DSW Technik · Vorkasse", amount: 950.00 }
      ],
      invoices: [
        { id: "vi-s1", date: "27.03.2026", name: "DSW Abschlagsrechnung", amount: 620.00 },
        { id: "vi-s2", date: "29.03.2026", name: "DSW Zubehörrechnung", amount: 180.00 }
      ]
    }
  ];
  const bankResolvedRows = [];
  const invoiceResolvedRows = [];

  const euro = value => `€${Number(value).toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function historyMatchMarkup(item, kind) {
    if (!Number.isFinite(item.matchedAmount)) return "";
    const matched = Math.max(0, Math.min(item.amount, item.matchedAmount));
    const remaining = Math.max(0, item.amount - matched);
    const percent = item.amount ? Math.round((matched / item.amount) * 100) : 0;
    const partial = matched > 0 && remaining > 0;
    const remainingLabel = kind === "bank" ? "还差账单" : "还差付款";
    return `<div class="br-history-match ${partial ? "partial" : "unmatched"}">
      <div class="br-history-match-head"><span>${partial ? `已匹配 ${euro(matched)}，仍有余额` : "尚未匹配任何记录"}</span><b>${percent}% 已完成</b></div>
      <div class="br-history-bar"><i style="width:${percent}%"></i></div>
      <div class="br-history-amounts"><span>原金额 <b>${euro(item.amount)}</b></span><span>已对上 <b>${euro(matched)}</b></span><strong>${remainingLabel} <b>${euro(remaining)}</b></strong></div>
    </div>`;
  }

  function historyOverview(items, kind) {
    const tracked = items.filter(item => Number.isFinite(item.matchedAmount));
    const partialCount = tracked.filter(item => item.matchedAmount > 0 && item.matchedAmount < item.amount).length;
    const unmatchedCount = tracked.filter(item => item.matchedAmount === 0).length;
    const remaining = tracked.reduce((sum, item) => sum + Math.max(0, item.amount - item.matchedAmount), 0);
    return `<div class="br-history-overview"><div><span>${kind === "bank" ? "历史未结流水" : "历史未完全处理账单"}</span><strong>${tracked.length} 条</strong></div><div><span>完全未匹配</span><strong>${unmatchedCount}</strong></div><div><span>部分已匹配</span><strong>${partialCount}</strong></div><div class="remaining"><span>剩余待处理</span><strong>${euro(remaining)}</strong></div></div>`;
  }

  function rowCard(item, kind, inGroup) {
    const bank = kind === "bank";
    const menu = bank
      ? `<button type="button" data-br-row-action="paid-no-invoice" data-br-id="${item.id}"><b>已付款，尚未收到账单</b><small>转入历史未结流水；收到票据后继续匹配</small></button><button type="button" data-br-vorkasse-open="${item.id}" data-br-kind="bank"><b>预付款 / Vorkasse</b><small>选择或新建 Vorkasse Konto，集中等待账单</small></button><button type="button" data-br-row-action="no-invoice" data-br-id="${item.id}"><b>无需账单</b><small>税费、工资或银行费；标记已说明，不再催票</small></button>`
      : `<button type="button" data-br-row-action="unpaid" data-br-id="${item.id}"><b>尚未付款账单</b><small>转入历史未完全处理账单；付款后再匹配</small></button><button type="button" data-br-vorkasse-open="${item.id}" data-br-kind="invoice"><b>已经预付款 / Vorkasse</b><small>加入对应 Vorkasse Konto，与历史预付款核对</small></button>`;
    const resolvedState = item.state?.startsWith("已说明") || item.state?.startsWith("已取消");
    return `<article class="br-item ${inGroup ? "in-group" : "has-menu"} ${resolvedState ? "resolved-state" : ""}" data-br-item="${item.id}">
      <div class="br-item-copy"><strong>${esc(item.name)}</strong><span>${esc(item.ref)}</span><small>${item.date}${item.state ? `<em>${esc(item.state)}</em>` : ""}</small></div>
      <b>${bank ? "−" : ""}${euro(item.amount)}</b>
      ${inGroup ? `<button type="button" class="br-remove" data-br-remove="${item.id}" aria-label="从当前匹配组移除" title="从当前匹配组移除；移除后回到原列表">×</button>` : `<button type="button" class="br-add" data-br-add="${item.id}" data-br-kind="${kind}" aria-label="加入当前匹配组" title="加入中间匹配框">＋</button><details class="br-item-menu"><summary aria-label="打开处理菜单" title="其他无法匹配的处理方式">•••</summary><div class="br-item-menu-pop">${menu}</div></details>`}
      ${historyMatchMarkup(item, kind)}
    </article>`;
  }

  function exceptionOptions() {
    return `<section class="br-exception-panel" aria-label="差额处理选项">
      <div class="br-exception-head"><div><span>金额不一致时</span><strong>选择差额原因</strong></div><span class="br-required">结清前必选</span></div>
      <div class="br-choice-grid">
        <button type="button" class="br-choice" data-br-choice="partial-payment"><i>01</i><span><strong>未完全付款</strong><small>账单金额大于流水；未付尾款进入下一次对账</small></span></button>
        <button type="button" class="br-choice" data-br-choice="partial-invoice"><i>02</i><span><strong>未完全收到账单</strong><small>流水金额大于账单；等待剩余账单补齐</small></span></button>
        <button type="button" class="br-choice br-choice-writeoff" data-br-choice="writeoff"><i>03</i><span><strong>差额保留，直接提交并说明原因</strong><small>双方已匹配，但少付、多付或坏账差额已无法追回；必须说明原因后才能提交</small></span></button>
      </div>
      <label class="br-exception-note" data-br-note-wrap><span data-br-note-label>备注（可选）</span><textarea rows="1" data-br-exception-note placeholder="例如：尾款下月支付。"></textarea><small data-br-note-help>选择前两项时可以补充说明。</small></label>
    </section>`;
  }

  function uploadedStatementsMarkup() {
    return `<section class="card br-statement-module"><header><div><span class="finance-card-kicker">BANK STATEMENTS</span><h2>已上传银行流水单</h2><p>逐份核对账户、流水期间和交易数量，确认后再进入下方匹配。</p></div><b data-br-statement-progress>0 / ${uploadedStatements.length} 已确认</b></header><div class="br-statement-grid">${uploadedStatements.map(item => `<article class="br-statement-card" data-br-statement-card="${item.id}"><i>${item.type}</i><div><strong>${esc(item.name)}</strong><span>${esc(item.bank)} · ${esc(item.account)}</span><small>${item.period} · ${item.rows} 条交易</small></div><span class="br-statement-status" data-br-statement-status>待确认</span><button type="button" class="ghost-btn" data-br-statement-open="${item.id}">查看并确认</button></article>`).join("")}</div></section>`;
  }

  window.bankReconciliationPage = function bankReconciliationPage() {
    const de = typeof currentLanguage === "function" && currentLanguage() === "de";
    const initialBanks = [bankRows[1]];
    const initialInvoices = [invoiceRows[0], invoiceRows[1]];
    const bankTotal = initialBanks.reduce((sum, item) => sum + item.amount, 0);
    const invoiceTotal = initialInvoices.reduce((sum, item) => sum + item.amount, 0);
    const difference = Math.abs(invoiceTotal - bankTotal);
    return `<div class="bank-reconcile-page">
      <div class="page-head br-page-head"><div><span class="finance-overview-eyebrow">BANK RECONCILIATION</span><div class="br-title-line"><h1>${de ? "Bankabgleich" : "银行对账"}</h1><button type="button" class="primary-btn br-submit-primary" data-br-submit>确认匹配完成并提交</button></div><p>${de ? "Kontoauszüge und Rechnungen gegenüberstellen, Abweichungen erklären und offene Beträge in den nächsten Lauf übernehmen." : "自动对上的项目直接进入匹配完成；这里只人工处理系统无法对应的流水和账单。"}</p></div><div class="br-head-actions"><div class="br-month-attention"><label><span>${de ? "Monat" : "对账月份"}</span><select><option>2026年3月</option><option>2026年2月</option></select></label><strong>月份只选择一次</strong></div><button type="button" class="ghost-btn" data-br-import>重新导入</button></div></div>

      <section class="card br-progress-card">
        <div class="br-progress-step done"><i>1</i><span><strong>上传完成</strong><small>银行流水 12 条 · 账单 16 张</small></span></div>
        <div class="br-progress-line"></div>
        <div class="br-progress-step active"><i>2</i><span><strong>双边对账</strong><small>当前有 9 项需要处理</small></span></div>
        <div class="br-progress-line"></div>
        <div class="br-progress-step"><i>3</i><span><strong>确认结清</strong><small>完成后生成对账记录</small></span></div>
        <div class="br-progress-summary br-manual-summary"><b>9 项</b><span>只处理自动对不上的项目</span></div>
      </section>
      ${uploadedStatementsMarkup()}
      <div class="br-prototype-legend"><span><b>＋</b> 加入中间匹配框</span><span><b>×</b> 从当前匹配组移除，记录回到原列表</span><span><b>•••</b> 无法正常匹配时，选择后续处理状态</span></div>

      <section class="br-workspace" data-br-workspace>
        <aside class="card br-column br-bank-column">
          <header class="br-column-head"><div><span class="br-step-no">1</span><h2>银行流水</h2></div><b data-br-visible-count="bank">6</b></header>
          <p>选择一笔或多笔流水作为资金来源</p>
          <div class="br-segment" data-br-direction-group><button class="active" data-br-direction="bank" data-br-value="expense">支出</button><button data-br-direction="bank" data-br-value="income">收入</button><button data-br-direction="bank" data-br-value="all">全部</button></div>
          <label class="br-search"><span>⌕</span><input type="search" data-br-search="bank" placeholder="搜索交易方、金额或备注"></label>
          <div class="br-filter-row br-history-tabs" data-br-filter-group><button class="active" data-br-side-filter="bank" data-br-filter="unmatched">未匹配 <span data-br-tab-count="bank-unmatched">6</span></button><button data-br-side-filter="bank" data-br-filter="all">全部 <span data-br-tab-count="bank-all">10</span></button><button data-br-side-filter="bank" data-br-filter="history">历史未结流水 <span data-br-tab-count="bank-history">4</span></button></div>
          <div class="br-list" data-br-bank-list>${bankRows.map(item => rowCard(item, "bank", initialBanks.some(x => x.id === item.id))).join("")}</div>
        </aside>

        <main class="card br-column br-match-column">
          <header class="br-column-head br-match-head-attention"><div><span class="br-step-no">2</span><h2>当前匹配组</h2><strong>一次只处理一组 · 完成后再处理下一组</strong></div></header>
          <div class="br-match-tabs" role="tablist"><button type="button" class="active" data-br-match-view="active">正在匹配 <b data-br-active-count>1</b></button><button type="button" data-br-match-view="completed">匹配完成 <b data-br-completed-count>2</b></button><button type="button" data-br-match-view="vorkasse">Vorkasse Konto <b data-br-vorkasse-count>2</b></button></div>
          <div class="br-match-flow-tip"><b>!</b><span><strong>“正在匹配”一次只能处理一组。</strong>能完全对上就直接确认；金额对不上时必须先选择原因并确认本组。当前组进入“匹配完成”后，才能开始下一组。</span></div>
          <div data-br-active-view>
          <div class="br-group-title"><div><strong>匹配示例 · 1 笔流水 ↔ 2 张账单</strong><small data-br-group-summary>从左右两侧点击“＋”即可继续加入当前匹配框</small></div><span class="pill orange" data-br-balance-status>金额不平衡</span></div>
          <div class="br-equation">
            <div><span>银行流水</span><strong data-br-bank-total>${euro(bankTotal)}</strong></div><b>=</b><div><span>账单</span><strong data-br-invoice-total>${euro(invoiceTotal)}</strong></div><b>＋</b><div class="difference"><span data-br-difference-label>未付差额</span><strong data-br-difference>${euro(difference)}</strong></div>
          </div>
          <p class="br-equation-help">差额为零可以直接结清；存在差额时请选择未完全付款、未完全收到账单，或保留差额后直接提交。</p>
          <div class="br-pair-grid">
            <section><div class="br-pair-title"><strong>资金来源</strong><span data-br-bank-count>${initialBanks.length} 笔</span></div><div class="br-group-list" data-br-group-banks>${initialBanks.map(item => rowCard(item, "bank", true)).join("")}</div></section>
            <section><div class="br-pair-title"><strong>账单分配</strong><span data-br-invoice-count>${initialInvoices.length} 张</span></div><div class="br-group-list" data-br-group-invoices>${initialInvoices.map(item => rowCard(item, "invoice", true)).join("")}</div></section>
          </div>
          ${exceptionOptions()}
          <div class="br-match-footer"><div data-br-feedback>请选择一种差额处理方式后保存。</div><button type="button" class="ghost-btn" data-br-save>保存草稿</button><button type="button" class="primary-btn" data-br-finish disabled>确认本组</button></div>
          </div>
          <div class="br-completed-view" data-br-completed-view hidden><div class="br-completed-head"><div><strong>已完成匹配组</strong><small>确认后的匹配组保留在这里，可随时查看金额与处理结果。</small></div><b data-br-completed-summary>2 组</b></div><div class="br-completed-list" data-br-completed-list></div></div>
          <div class="br-vorkasse-view" data-br-vorkasse-view hidden>
            <div class="br-vorkasse-toolbar"><label><span>选择 Vorkasse Konto</span><select data-br-vorkasse-select></select></label><button type="button" class="ghost-btn" data-br-vorkasse-new>＋ 新建 Vorkasse Konto</button></div>
            <div data-br-vorkasse-content></div>
          </div>
        </main>

        <aside class="card br-column br-invoice-column">
          <header class="br-column-head"><div><span class="br-step-no">3</span><h2>候选账单</h2></div><b data-br-visible-count="invoice">6</b></header>
          <p>选择账单加入中间匹配组</p>
          <div class="br-segment" data-br-direction-group><button class="active" data-br-direction="invoice" data-br-value="expense">支出</button><button data-br-direction="invoice" data-br-value="income">收入</button><button data-br-direction="invoice" data-br-value="all">全部</button></div>
          <label class="br-search"><span>⌕</span><input type="search" data-br-search="invoice" placeholder="搜索供应商、账单号或金额"></label>
          <div class="br-filter-row br-history-tabs" data-br-filter-group><button class="active" data-br-side-filter="invoice" data-br-filter="unmatched">未匹配 <span data-br-tab-count="invoice-unmatched">6</span></button><button data-br-side-filter="invoice" data-br-filter="all">全部 <span data-br-tab-count="invoice-all">10</span></button><button data-br-side-filter="invoice" data-br-filter="history">历史未完全处理账单 <span data-br-tab-count="invoice-history">4</span></button></div>
          <div class="br-list" data-br-invoice-list>${invoiceRows.map(item => rowCard(item, "invoice", initialInvoices.some(x => x.id === item.id))).join("")}</div>
        </aside>
      </section>

      <dialog class="br-statement-dialog" data-br-statement-dialog><form method="dialog" class="card br-statement-dialog-card"><header><div><span class="finance-card-kicker">STATEMENT REVIEW</span><h2 data-br-statement-title>确认银行流水单</h2><p data-br-statement-subtitle></p></div><button class="ghost-btn" value="cancel" aria-label="关闭">关闭</button></header><div class="br-statement-review-meta"><div><span>银行账户</span><strong data-br-statement-account></strong></div><div><span>流水期间</span><strong data-br-statement-period></strong></div><div><span>交易数量</span><strong data-br-statement-rows></strong></div><div><span>收入 / 支出</span><strong data-br-statement-total></strong></div></div><section class="br-statement-preview"><div class="br-statement-preview-head"><strong>交易预览</strong><span>显示其中 3 条</span></div><div data-br-statement-samples></div></section><label class="br-statement-check"><input type="checkbox" data-br-statement-check><span><strong>我已核对这份流水单</strong><small>银行账户、月份和交易数量正确，可以用于本期对账。</small></span></label><footer><button class="ghost-btn" value="cancel">稍后确认</button><button type="button" class="primary-btn" data-br-statement-submit disabled>确认并提交此流水单</button></footer></form></dialog>

      <dialog class="br-vorkasse-dialog" data-br-vorkasse-dialog><form method="dialog" class="card br-vorkasse-dialog-card"><header><div><span class="finance-card-kicker">VORKASSE KONTO</span><h2>分配到 Vorkasse Konto</h2><p data-br-vorkasse-dialog-copy>为这笔预付款选择账户，或新建一个账户。</p></div><button class="ghost-btn" value="cancel" aria-label="关闭">关闭</button></header><div class="br-vorkasse-options" data-br-vorkasse-options></div><label class="br-vorkasse-new-field" data-br-vorkasse-new-field hidden><span>新账户名称</span><input type="text" data-br-vorkasse-new-name placeholder="例如：Metro Vorkasse Konto"><small>名称请保留 “Vorkasse Konto”，方便后续查找。</small></label><footer><button class="ghost-btn" value="cancel">取消</button><button type="button" class="primary-btn" data-br-vorkasse-assign disabled>加入 Vorkasse Konto</button></footer></form></dialog>

      <div class="br-toast" role="status" aria-live="polite" data-br-toast></div>
      <dialog class="br-submit-dialog" data-br-submit-dialog><form method="dialog" class="card br-submit-dialog-card"><header><div><span class="finance-card-kicker">RECONCILIATION CHECK</span><h2>提交前检查</h2><p>系统发现以下项目仍未完全处理。</p></div><button class="ghost-btn" value="cancel" aria-label="关闭">关闭</button></header><div class="br-submit-summary"><div><i>3</i><span><strong>历史未结流水</strong><small>已付款未收票、预付款或无需账单项目</small></span></div><div><i>2</i><span><strong>历史未完全处理账单</strong><small>尚未付款或仅部分付款</small></span></div><div><i>1</i><span><strong>当前匹配组存在金额差额</strong><small>已填写差额原因，可连同备注递交</small></span></div></div><div class="br-submit-note"><strong>递交后的处理方式</strong><p>未结项目会保留到下次对账；税务师将收到本月匹配结果、差额原因和仍需确认的记录。</p></div><footer><button class="ghost-btn" value="cancel">继续处理</button><button type="button" class="primary-btn" data-br-handoff>不再处理，直接递交税务师</button></footer></form></dialog>
    </div>`;
  };

  window.bindBankReconciliation = function bindBankReconciliation() {
    const root = document.querySelector("[data-br-workspace]");
    if (!root) return;
    const page = document.querySelector(".bank-reconcile-page");
    let selectedBanks = new Set(["b2"]);
    let selectedInvoices = new Set(["i1", "i2"]);
    let bankFilter = "unmatched";
    let invoiceFilter = "unmatched";
    let bankDirection = "expense";
    let invoiceDirection = "expense";
    let bankQuery = "";
    let invoiceQuery = "";
    let reason = "";
    let activeVorkasseId = "dolga";
    let pendingVorkasseItem = null;
    let selectedVorkasseId = "";
    const completedGroups = [
      { id: "MG-2603-001", date: "07.03.2026", bankCount: 1, invoiceCount: 1, bankTotal: 2888, invoiceTotal: 2888, resolution: "金额一致", note: "房租流水与月度租金账单已核对。", banks: ["Vermieter Schulte Immobilien"], invoices: ["Schulte Immobilien GmbH"] },
      { id: "MG-2603-002", date: "12.03.2026", bankCount: 2, invoiceCount: 3, bankTotal: 1484.18, invoiceTotal: 1481.88, resolution: "差额保留 €2.30", note: "供应商确认小额多付不再退款。", banks: ["METRO Kartenzahlung", "AOK NordWest"], invoices: ["METRO RG-217-80327", "AOK Beitragsnachweis", "Gutschrift 03/2026"] }
    ];
    const toast = document.querySelector("[data-br-toast]");
    const flash = message => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add("show");
      window.setTimeout(() => toast.classList.remove("show"), 2200);
    };
    const statementDialog = page.querySelector("[data-br-statement-dialog]");
    const vorkasseDialog = page.querySelector("[data-br-vorkasse-dialog]");
    let activeStatementId = "";
    function renderStatementStatus() {
      const submittedCount = uploadedStatements.filter(item => item.submitted).length;
      page.querySelector("[data-br-statement-progress]").textContent = `${submittedCount} / ${uploadedStatements.length} 已确认`;
      uploadedStatements.forEach(item => {
        const card = page.querySelector(`[data-br-statement-card="${item.id}"]`);
        card.classList.toggle("submitted", item.submitted);
        card.querySelector("[data-br-statement-status]").textContent = item.submitted ? "已确认提交" : "待确认";
        card.querySelector("[data-br-statement-open]").textContent = item.submitted ? "查看详情" : "查看并确认";
      });
    }
    function openStatementReview(id) {
      const item = uploadedStatements.find(entry => entry.id === id);
      if (!item) return;
      activeStatementId = id;
      page.querySelector("[data-br-statement-title]").textContent = item.name;
      page.querySelector("[data-br-statement-subtitle]").textContent = `${item.bank} · 导入预览`;
      page.querySelector("[data-br-statement-account]").textContent = item.account;
      page.querySelector("[data-br-statement-period]").textContent = item.period;
      page.querySelector("[data-br-statement-rows]").textContent = `${item.rows} 条`;
      page.querySelector("[data-br-statement-total]").textContent = `${euro(item.income)} / ${euro(item.expense)}`;
      page.querySelector("[data-br-statement-samples]").innerHTML = item.samples.map(row => `<div><span>${row[0]}</span><strong>${esc(row[1])}</strong><b class="${row[2] >= 0 ? "income" : "expense"}">${row[2] >= 0 ? "+" : "−"}${euro(Math.abs(row[2]))}</b></div>`).join("");
      const checkbox = page.querySelector("[data-br-statement-check]");
      const submit = page.querySelector("[data-br-statement-submit]");
      checkbox.checked = item.submitted;
      checkbox.disabled = item.submitted;
      submit.disabled = true;
      submit.textContent = item.submitted ? "已确认提交 ✓" : "确认并提交此流水单";
      statementDialog.showModal();
    }
    const find = id => [...bankRows, ...invoiceRows, ...bankHistoryRows, ...invoiceHistoryRows, ...bankResolvedRows, ...invoiceResolvedRows].find(item => item.id === id);
    const total = ids => Array.from(ids).reduce((sum, id) => sum + (find(id)?.amount || 0), 0);
    const removeById = (rows, id) => { const index = rows.findIndex(item => item.id === id); return index >= 0 ? rows.splice(index, 1)[0] : null; };
    const matchesView = (item, direction, query) => {
      const directionMatch = direction === "all" || (item.direction || "expense") === direction;
      const haystack = `${item.name} ${item.ref} ${item.state || ""} ${item.amount}`.toLowerCase();
      return directionMatch && (!query || haystack.includes(query.toLowerCase()));
    };

    function switchMatchView(view) {
      root.querySelectorAll("[data-br-match-view]").forEach(button => button.classList.toggle("active", button.dataset.brMatchView === view));
      root.querySelector("[data-br-active-view]").hidden = view !== "active";
      root.querySelector("[data-br-completed-view]").hidden = view !== "completed";
      root.querySelector("[data-br-vorkasse-view]").hidden = view !== "vorkasse";
      if (view === "vorkasse") renderVorkasseAccounts();
    }

    function renderVorkasseAccounts() {
      const select = root.querySelector("[data-br-vorkasse-select]");
      const content = root.querySelector("[data-br-vorkasse-content]");
      if (!select || !content) return;
      if (!vorkasseAccounts.some(account => account.id === activeVorkasseId)) activeVorkasseId = vorkasseAccounts[0]?.id || "";
      select.innerHTML = vorkasseAccounts.map(account => `<option value="${esc(account.id)}" ${account.id === activeVorkasseId ? "selected" : ""}>${esc(account.name)}</option>`).join("");
      root.querySelector("[data-br-vorkasse-count]").textContent = vorkasseAccounts.length;
      const account = vorkasseAccounts.find(item => item.id === activeVorkasseId);
      if (!account) {
        content.innerHTML = '<div class="br-empty">还没有 Vorkasse Konto，请先新建。</div>';
        return;
      }
      const paidTotal = account.paid.reduce((sum, item) => sum + item.amount, 0);
      const invoiceTotal = account.invoices.reduce((sum, item) => sum + item.amount, 0);
      const balance = paidTotal - invoiceTotal;
      const rows = (items, type) => items.map(item => `<article class="br-vorkasse-row"><div><strong>${esc(item.name)}</strong><small>${esc(item.date)}</small></div><b>${type === "paid" ? "−" : ""}${euro(item.amount)}</b></article>`).join("") || '<div class="br-empty">暂无记录</div>';
      content.innerHTML = `<section class="br-vorkasse-account"><header><div><span>VORKASSE KONTO</span><h3>${esc(account.name)}</h3><p>把预付款流水与后续收到的账单集中在同一个账户中核对。</p></div><b class="${Math.abs(balance) < .01 ? "balanced" : "open"}">${Math.abs(balance) < .01 ? "已结清" : "仍需处理"}</b></header><div class="br-vorkasse-columns"><section><div class="br-vorkasse-column-head"><span>已付预付款 / 银行流水</span><strong>${euro(paidTotal)}</strong></div><div class="br-vorkasse-list">${rows(account.paid, "paid")}</div></section><section><div class="br-vorkasse-column-head"><span>已收到的账单</span><strong>${euro(invoiceTotal)}</strong></div><div class="br-vorkasse-list">${rows(account.invoices, "invoice")}</div></section></div><div class="br-vorkasse-balance"><span>${balance >= 0 ? "尚未收到账单的金额" : "尚未支付的账单金额"}</span><strong>${euro(Math.abs(balance))}</strong><small>${euro(paidTotal)} 已付款 − ${euro(invoiceTotal)} 已收账单</small></div></section>`;
    }

    function renderVorkasseDialogOptions() {
      const options = page.querySelector("[data-br-vorkasse-options]");
      options.innerHTML = vorkasseAccounts.map(account => {
        const paidTotal = account.paid.reduce((sum, item) => sum + item.amount, 0);
        const invoiceTotal = account.invoices.reduce((sum, item) => sum + item.amount, 0);
        return `<button type="button" class="${selectedVorkasseId === account.id ? "active" : ""}" data-br-vorkasse-account="${esc(account.id)}"><span><strong>${esc(account.name)}</strong><small>${account.paid.length} 笔付款 · ${account.invoices.length} 张账单</small></span><b>差额 ${euro(Math.abs(paidTotal - invoiceTotal))}</b></button>`;
      }).join("") + '<button type="button" class="br-vorkasse-create-option" data-br-vorkasse-create><span><strong>＋ 新建 Vorkasse Konto</strong><small>为新的供应商或预付款项目建立账户</small></span></button>';
    }

    function openVorkasseDialog(id = "", kind = "", createOnly = false) {
      pendingVorkasseItem = id ? { id, kind } : null;
      selectedVorkasseId = createOnly ? "__new__" : "";
      page.querySelector("[data-br-vorkasse-new-field]").hidden = !createOnly;
      page.querySelector("[data-br-vorkasse-new-name]").value = "";
      page.querySelector("[data-br-vorkasse-dialog-copy]").textContent = pendingVorkasseItem ? `为这笔${kind === "bank" ? "银行流水" : "账单"}选择已有账户，或新建 Vorkasse Konto。` : "新建一个 Vorkasse Konto，用于集中核对预付款与后续账单。";
      const assign = page.querySelector("[data-br-vorkasse-assign]");
      assign.textContent = createOnly ? "创建 Vorkasse Konto" : "加入 Vorkasse Konto";
      assign.disabled = true;
      renderVorkasseDialogOptions();
      vorkasseDialog.showModal();
      if (createOnly) page.querySelector("[data-br-vorkasse-new-name]").focus();
    }

    function renderCompletedGroups() {
      const list = root.querySelector("[data-br-completed-list]");
      root.querySelector("[data-br-completed-count]").textContent = completedGroups.length;
      root.querySelector("[data-br-completed-summary]").textContent = `${completedGroups.length} 组`;
      list.innerHTML = completedGroups.map(group => {
        const difference = Math.abs(group.invoiceTotal - group.bankTotal);
        return `<article class="br-completed-card"><header><div><span>${esc(group.id)}</span><strong>${group.bankCount} 笔流水 ↔ ${group.invoiceCount} 张账单</strong><small>${esc(group.date)} · 已确认完成</small></div><b>${difference < .01 ? "金额一致" : esc(group.resolution)}</b></header><div class="br-completed-equation"><span>流水 <strong>${euro(group.bankTotal)}</strong></span><i>=</i><span>账单 <strong>${euro(group.invoiceTotal)}</strong></span>${difference < .01 ? "" : `<i>＋</i><span class="difference">保留差额 <strong>${euro(difference)}</strong></span>`}</div><p>${esc(group.note || "无补充说明")}</p><details><summary>查看匹配明细</summary><div><span><b>银行流水</b>${group.banks.map(esc).join("、")}</span><span><b>对应账单</b>${group.invoices.map(esc).join("、")}</span></div></details></article>`;
      }).join("");
    }

    function setNoteRequirement() {
      const required = reason === "writeoff";
      root.querySelector("[data-br-note-wrap]").classList.toggle("required", required);
      root.querySelector("[data-br-note-label]").textContent = required ? "原因说明 *" : "备注（可选）";
      root.querySelector("[data-br-note-help]").textContent = required ? "必填：请说明多付、少付、坏账或其他无法追回差额的原因。" : "选择前两项时可以补充说明。";
    }

    function updateFinishState() {
      const balanced = Math.abs(total(selectedInvoices) - total(selectedBanks)) < .01;
      const hasPair = selectedBanks.size > 0 && selectedInvoices.size > 0;
      const note = root.querySelector("[data-br-exception-note]")?.value.trim() || "";
      const ready = reason === "writeoff" ? note.length > 0 : balanced || Boolean(reason);
      root.querySelector("[data-br-finish]").disabled = !(hasPair && ready);
    }

    function updateCounts() {
      const counts = {
        "bank-unmatched": bankRows.length,
        "bank-history": bankHistoryRows.length,
        "bank-all": bankRows.length + bankHistoryRows.length + bankResolvedRows.length,
        "invoice-unmatched": invoiceRows.length,
        "invoice-history": invoiceHistoryRows.length,
        "invoice-all": invoiceRows.length + invoiceHistoryRows.length + invoiceResolvedRows.length
      };
      Object.entries(counts).forEach(([key, value]) => { const node = root.querySelector(`[data-br-tab-count="${key}"]`); if (node) node.textContent = value; });
    }

    function setSideFilter(side, value) {
      root.querySelectorAll(`[data-br-side-filter="${side}"]`).forEach(button => button.classList.toggle("active", button.dataset.brFilter === value));
      if (side === "bank") bankFilter = value; else invoiceFilter = value;
    }

    function renderLists() {
      const bankList = root.querySelector("[data-br-bank-list]");
      const invoiceList = root.querySelector("[data-br-invoice-list]");
      const groupBanks = root.querySelector("[data-br-group-banks]");
      const groupInvoices = root.querySelector("[data-br-group-invoices]");
      const bankBucket = bankFilter === "history" ? bankHistoryRows : bankFilter === "all" ? [...bankRows, ...bankHistoryRows, ...bankResolvedRows] : bankRows;
      const invoiceBucket = invoiceFilter === "history" ? invoiceHistoryRows : invoiceFilter === "all" ? [...invoiceRows, ...invoiceHistoryRows, ...invoiceResolvedRows] : invoiceRows;
      const visibleBanks = bankBucket.filter(item => matchesView(item, bankDirection, bankQuery));
      const visibleInvoices = invoiceBucket.filter(item => matchesView(item, invoiceDirection, invoiceQuery));
      const bankOverview = bankFilter === "history" && !bankQuery ? historyOverview(visibleBanks, "bank") : "";
      const invoiceOverview = invoiceFilter === "history" && !invoiceQuery ? historyOverview(visibleInvoices, "invoice") : "";
      bankList.innerHTML = bankOverview + (visibleBanks.map(item => rowCard(item, "bank", selectedBanks.has(item.id))).join("") || '<div class="br-empty br-list-empty">当前筛选下没有流水记录</div>');
      invoiceList.innerHTML = invoiceOverview + (visibleInvoices.map(item => rowCard(item, "invoice", selectedInvoices.has(item.id))).join("") || '<div class="br-empty br-list-empty">当前筛选下没有账单记录</div>');
      root.querySelector('[data-br-visible-count="bank"]').textContent = visibleBanks.length;
      root.querySelector('[data-br-visible-count="invoice"]').textContent = visibleInvoices.length;
      updateCounts();
      groupBanks.innerHTML = Array.from(selectedBanks).map(id => rowCard(find(id), "bank", true)).join("") || '<div class="br-empty">从左侧加入流水</div>';
      groupInvoices.innerHTML = Array.from(selectedInvoices).map(id => rowCard(find(id), "invoice", true)).join("") || '<div class="br-empty">从右侧加入账单</div>';
      root.querySelector("[data-br-bank-count]").textContent = `${selectedBanks.size} 笔`;
      root.querySelector("[data-br-invoice-count]").textContent = `${selectedInvoices.size} 张`;
      const bankTotal = total(selectedBanks);
      const invoiceTotal = total(selectedInvoices);
      const difference = Math.abs(invoiceTotal - bankTotal);
      root.querySelector("[data-br-bank-total]").textContent = euro(bankTotal);
      root.querySelector("[data-br-invoice-total]").textContent = euro(invoiceTotal);
      root.querySelector("[data-br-difference]").textContent = euro(difference);
      root.querySelector("[data-br-group-summary]").textContent = `${selectedBanks.size} 笔流水 ↔ ${selectedInvoices.size} 张账单 · 可继续用左右两侧“＋”添加`;
      const direction = invoiceTotal > bankTotal ? "invoice-more" : bankTotal > invoiceTotal ? "bank-more" : "balanced";
      root.querySelector("[data-br-difference-label]").textContent = direction === "invoice-more" ? "未付差额" : direction === "bank-more" ? "待补账单" : "已平衡";
      root.querySelectorAll("[data-br-choice]").forEach(item => item.classList.remove("suggested"));
      const suggested = direction === "invoice-more" ? "partial-payment" : direction === "bank-more" ? "partial-invoice" : "";
      if (suggested) root.querySelector(`[data-br-choice="${suggested}"]`)?.classList.add("suggested");
      const balanced = difference < 0.01 && selectedBanks.size && selectedInvoices.size;
      const status = root.querySelector("[data-br-balance-status]");
      status.textContent = balanced ? "金额已平衡" : "金额不平衡";
      status.className = `pill ${balanced ? "green" : "orange"}`;
      root.querySelector("[data-br-active-count]").textContent = selectedBanks.size || selectedInvoices.size ? "1" : "0";
      updateFinishState();
      bindDynamic();
    }

    function bindDynamic() {
      root.querySelectorAll("[data-br-add]").forEach(button => button.addEventListener("click", () => {
        (button.dataset.brKind === "bank" ? selectedBanks : selectedInvoices).add(button.dataset.brAdd);
        renderLists();
        switchMatchView("active");
        flash(button.dataset.brKind === "bank" ? "流水已加入当前匹配组" : "账单已加入当前匹配组");
      }));
      root.querySelectorAll("[data-br-remove]").forEach(button => button.addEventListener("click", () => {
        const item = find(button.dataset.brRemove);
        selectedBanks.delete(button.dataset.brRemove);
        selectedInvoices.delete(button.dataset.brRemove);
        renderLists();
        flash(`“${item?.name || "该记录"}”已从当前匹配组移除，并回到原列表。`);
      }));
      root.querySelectorAll("[data-br-row-action]").forEach(button => button.addEventListener("click", () => {
        const action = button.dataset.brRowAction;
        const id = button.dataset.brId;
        const bankSide = button.closest(".br-bank-column") !== null;
        const sources = bankSide ? [bankRows, bankHistoryRows, bankResolvedRows] : [invoiceRows, invoiceHistoryRows, invoiceResolvedRows];
        let item = null;
        sources.forEach(rows => { item = removeById(rows, id) || item; });
        if (!item) return;
        const states = {
          "paid-no-invoice": "已付款 · 尚未收到账单",
          advance: "预付款 · 等待最终账单",
          "no-invoice": "已说明 · 无需账单",
          unpaid: "尚未付款 · 等待付款流水",
          "invoice-prepaid": "已经预付款 · 等待后续匹配"
        };
        item.state = states[action];
        if (["paid-no-invoice", "advance", "unpaid", "invoice-prepaid"].includes(action)) item.matchedAmount = 0;
        const resolved = action === "no-invoice";
        if (bankSide) (resolved ? bankResolvedRows : bankHistoryRows).unshift(item);
        else (resolved ? invoiceResolvedRows : invoiceHistoryRows).unshift(item);
        selectedBanks.delete(id); selectedInvoices.delete(id);
        button.closest("details")?.removeAttribute("open");
        setSideFilter(bankSide ? "bank" : "invoice", resolved ? "all" : "history");
        renderLists();
        flash(resolved ? `已标记“${states[action]}”，记录保留在“全部”中。` : `已转入${bankSide ? "历史未结流水" : "历史未完全处理账单"}：${states[action]}。`);
      }));
      root.querySelectorAll("[data-br-vorkasse-open]").forEach(button => button.addEventListener("click", () => {
        button.closest("details")?.removeAttribute("open");
        openVorkasseDialog(button.dataset.brVorkasseOpen, button.dataset.brKind);
      }));
    }

    root.querySelectorAll("[data-br-choice]").forEach(button => button.addEventListener("click", () => {
      reason = button.dataset.brChoice;
      root.querySelectorAll("[data-br-choice]").forEach(item => item.classList.toggle("active", item === button));
      const labels = { "partial-payment": "未付尾款将自动进入下一次对账。", "partial-invoice": "该流水将等待剩余账单补齐。", writeoff: "差额将按现状保留，请填写备注后直接递交税务师。" };
      root.querySelector("[data-br-feedback]").textContent = labels[reason];
      setNoteRequirement();
      updateFinishState();
    }));
    root.querySelector("[data-br-exception-note]")?.addEventListener("input", updateFinishState);
    root.querySelectorAll("[data-br-match-view]").forEach(button => button.addEventListener("click", () => switchMatchView(button.dataset.brMatchView)));
    root.querySelector("[data-br-vorkasse-select]")?.addEventListener("change", event => {
      activeVorkasseId = event.currentTarget.value;
      renderVorkasseAccounts();
    });
    root.querySelector("[data-br-vorkasse-new]")?.addEventListener("click", () => openVorkasseDialog("", "", true));
    page.querySelector("[data-br-vorkasse-options]")?.addEventListener("click", event => {
      const accountButton = event.target.closest("[data-br-vorkasse-account]");
      const createButton = event.target.closest("[data-br-vorkasse-create]");
      if (!accountButton && !createButton) return;
      const field = page.querySelector("[data-br-vorkasse-new-field]");
      if (accountButton) {
        selectedVorkasseId = accountButton.dataset.brVorkasseAccount;
        field.hidden = true;
        page.querySelector("[data-br-vorkasse-assign]").disabled = false;
      } else {
        selectedVorkasseId = "__new__";
        field.hidden = false;
        page.querySelector("[data-br-vorkasse-assign]").disabled = !page.querySelector("[data-br-vorkasse-new-name]").value.trim();
        page.querySelector("[data-br-vorkasse-new-name]").focus();
      }
      renderVorkasseDialogOptions();
    });
    page.querySelector("[data-br-vorkasse-new-name]")?.addEventListener("input", event => {
      if (selectedVorkasseId === "__new__") page.querySelector("[data-br-vorkasse-assign]").disabled = !event.currentTarget.value.trim();
    });
    page.querySelector("[data-br-vorkasse-assign]")?.addEventListener("click", () => {
      let account = vorkasseAccounts.find(item => item.id === selectedVorkasseId);
      if (selectedVorkasseId === "__new__" || (!account && !pendingVorkasseItem)) {
        const input = page.querySelector("[data-br-vorkasse-new-name]");
        const rawName = input.value.trim();
        if (!rawName) return;
        const name = /vorkasse konto/i.test(rawName) ? rawName : `${rawName} Vorkasse Konto`;
        account = { id: `vk-${Date.now()}`, name, paid: [], invoices: [] };
        vorkasseAccounts.push(account);
      }
      if (!account) return;
      if (pendingVorkasseItem) {
        const item = find(pendingVorkasseItem.id);
        if (item) {
          [bankRows, bankHistoryRows, bankResolvedRows, invoiceRows, invoiceHistoryRows, invoiceResolvedRows].forEach(rows => removeById(rows, item.id));
          const record = { id: item.id, date: item.date, name: item.name, amount: item.amount };
          if (pendingVorkasseItem.kind === "bank") account.paid.unshift(record);
          else account.invoices.unshift(record);
          selectedBanks.delete(item.id);
          selectedInvoices.delete(item.id);
        }
      }
      activeVorkasseId = account.id;
      vorkasseDialog.close();
      renderLists();
      renderVorkasseAccounts();
      switchMatchView("vorkasse");
      flash(pendingVorkasseItem ? `已加入 ${account.name}。` : `已创建 ${account.name}。`);
      pendingVorkasseItem = null;
    });
    vorkasseDialog?.addEventListener("click", event => { if (event.target === vorkasseDialog) vorkasseDialog.close(); });
    root.querySelectorAll("[data-br-unmatched]").forEach(button => button.addEventListener("click", () => {
      const messages = { bank: "该流水已标记为暂无账单，将自动进入下一次对账。", unpaid: "账单已标记为待付款，将保留到后续对账。", partial: "账单已标记为部分付款，未付余额会继续参与匹配。" };
      flash(messages[button.dataset.brUnmatched]);
      button.classList.add("selected");
    }));
    root.querySelector("[data-br-save]")?.addEventListener("click", () => flash("匹配组草稿已保存。"));
    root.querySelector("[data-br-finish]")?.addEventListener("click", () => {
      const bankItems = Array.from(selectedBanks).map(find).filter(Boolean);
      const invoiceItems = Array.from(selectedInvoices).map(find).filter(Boolean);
      const bankTotal = total(selectedBanks);
      const invoiceTotal = total(selectedInvoices);
      const difference = Math.abs(invoiceTotal - bankTotal);
      const note = root.querySelector("[data-br-exception-note]").value.trim();
      const resolutionLabels = { "partial-payment": "未完全付款", "partial-invoice": "未完全收到账单", writeoff: `差额保留 ${euro(difference)}` };
      completedGroups.unshift({ id: `MG-2603-${String(completedGroups.length + 1).padStart(3, "0")}`, date: "31.03.2026", bankCount: bankItems.length, invoiceCount: invoiceItems.length, bankTotal, invoiceTotal, resolution: difference < .01 ? "金额一致" : resolutionLabels[reason], note: note || resolutionLabels[reason] || "金额一致，系统自动确认。", banks: bankItems.map(item => item.name), invoices: invoiceItems.map(item => item.name) });
      bankItems.forEach(item => {
        [bankRows, bankHistoryRows, bankResolvedRows].forEach(rows => removeById(rows, item.id));
        if (reason === "partial-invoice") { item.matchedAmount = Math.round(item.amount * Math.min(1, invoiceTotal / bankTotal) * 100) / 100; item.state = "部分已匹配 · 等待剩余账单"; bankHistoryRows.unshift(item); }
        else { item.state = "已匹配完成"; bankResolvedRows.unshift(item); }
      });
      invoiceItems.forEach(item => {
        [invoiceRows, invoiceHistoryRows, invoiceResolvedRows].forEach(rows => removeById(rows, item.id));
        if (reason === "partial-payment") { item.matchedAmount = Math.round(item.amount * Math.min(1, bankTotal / invoiceTotal) * 100) / 100; item.state = "部分已匹配 · 仍有尾款"; invoiceHistoryRows.unshift(item); }
        else { item.state = "已匹配完成"; invoiceResolvedRows.unshift(item); }
      });
      selectedBanks = new Set(); selectedInvoices = new Set(); reason = "";
      root.querySelectorAll("[data-br-choice]").forEach(item => item.classList.remove("active"));
      root.querySelector("[data-br-exception-note]").value = "";
      setNoteRequirement();
      root.querySelector("[data-br-feedback]").textContent = "当前没有正在匹配的项目，请新建匹配组或从左右两侧添加。";
      renderLists();
      renderCompletedGroups();
      switchMatchView("completed");
      flash("当前匹配组已确认，并移动到“匹配完成”。" );
    });
    document.querySelector("[data-br-import]")?.addEventListener("click", () => flash("演示：已打开重新导入流水和账单入口。"));
    root.querySelectorAll("[data-br-side-filter]").forEach(button => button.addEventListener("click", () => {
      setSideFilter(button.dataset.brSideFilter, button.dataset.brFilter);
      if (button.dataset.brFilter === "history") {
        const side = button.dataset.brSideFilter;
        if (side === "bank") bankDirection = "all"; else invoiceDirection = "all";
        root.querySelectorAll(`[data-br-direction="${side}"]`).forEach(item => item.classList.toggle("active", item.dataset.brValue === "all"));
      }
      renderLists();
      flash(`已切换到“${button.textContent.trim()}”列表。`);
    }));
    root.querySelectorAll("[data-br-direction]").forEach(button => button.addEventListener("click", () => {
      button.parentElement.querySelectorAll("button").forEach(item => item.classList.toggle("active", item === button));
      if (button.dataset.brDirection === "bank") bankDirection = button.dataset.brValue;
      else invoiceDirection = button.dataset.brValue;
      renderLists();
      flash(`已显示${button.textContent.trim()}记录。`);
    }));
    root.querySelectorAll("[data-br-search]").forEach(input => input.addEventListener("input", () => {
      if (input.dataset.brSearch === "bank") bankQuery = input.value.trim(); else invoiceQuery = input.value.trim();
      renderLists();
    }));
    page.querySelectorAll("[data-br-statement-open]").forEach(button => button.addEventListener("click", () => openStatementReview(button.dataset.brStatementOpen)));
    page.querySelector("[data-br-statement-check]")?.addEventListener("change", event => {
      const item = uploadedStatements.find(entry => entry.id === activeStatementId);
      page.querySelector("[data-br-statement-submit]").disabled = item?.submitted || !event.currentTarget.checked;
    });
    page.querySelector("[data-br-statement-submit]")?.addEventListener("click", () => {
      const item = uploadedStatements.find(entry => entry.id === activeStatementId);
      if (!item || item.submitted) return;
      item.submitted = true;
      renderStatementStatus();
      statementDialog.close();
      flash(`“${item.name}”已确认提交，可用于本期对账。`);
    });
    statementDialog?.addEventListener("click", event => { if (event.target === statementDialog) statementDialog.close(); });
    const submitDialog = document.querySelector("[data-br-submit-dialog]");
    document.querySelector("[data-br-submit]")?.addEventListener("click", () => submitDialog?.showModal());
    document.querySelector("[data-br-handoff]")?.addEventListener("click", () => {
      submitDialog?.close();
      const submit = document.querySelector("[data-br-submit]");
      if (submit) { submit.textContent = "已递交税务师 ✓"; submit.disabled = true; }
      flash("本月对账结果和未结问题已递交税务师。" );
    });
    submitDialog?.addEventListener("click", event => { if (event.target === submitDialog) submitDialog.close(); });
    renderCompletedGroups();
    renderVorkasseAccounts();
    renderStatementStatus();
    renderLists();
  };
})();
