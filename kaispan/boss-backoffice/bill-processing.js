/* Bill review prototype: source document on the left, recognition checks on the right. */
(function () {
  const billLines = [
    { id: "l1", name: "Soyabohnen", category: "蔬菜 / 新鲜蔬菜", qty: "1", unit: "箱", spec: "包装规格 10kg", tax: "7%", net: "25.00", gross: "26.75", issue: "数量乘以原始净单价与行净额不符，请核对折扣、数量或单价。" },
    { id: "l2", name: "Zucchini", category: "蔬菜 / 新鲜蔬菜", qty: "1", unit: "箱", spec: "包装规格 5kg", tax: "7%", net: "13.00", gross: "13.91", hint: "单位净价：€2.60/kg" },
    { id: "l3", name: "Lauch / Porree", category: "蔬菜 / 新鲜蔬菜", qty: "3", unit: "捆", spec: "每捆约 1kg", tax: "7%", net: "33.00", gross: "35.31" },
    { id: "l4", name: "Tomaten", category: "蔬菜 / 新鲜蔬菜", qty: "4", unit: "箱", spec: "包装规格 6kg", tax: "7%", net: "48.00", gross: "51.36", issue: "AI 未能确认包装规格，请人工检查原始票据。" }
  ];

  const escBill = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));

  function invoicePaper() {
    const rows = [
      ["1", "Soyabohnen 10kg", "25", "25"], ["1", "Zucchini 5kg", "13", "13"], ["3", "Lauch / Porree", "11", "33"],
      ["4", "Tomaten 6kg", "12", "48"], ["1", "Paprika rot", "17", "17"], ["2", "Möhren 5kg", "7", "14"],
      ["1", "Spitzkohl", "26", "26"]
    ];
    return `<div class="bp-paper"><div class="bp-paper-top"><b>Kaba's Lebensmittel</b><span>Tel.: 0157 / 723 301 66</span><span>St. Nr.: 317 / 5090 / 2719</span></div><div class="bp-address"><strong>Empfänger</strong><em>Ramen (PPN)<br>Nordrhein GmbH<br>Reinoldistr. 84<br>44135 Dortmund</em><b>28.02.2026</b></div><div class="bp-invoice-title"><strong>Rechnung</strong><span>Nr. C.10446</span></div><div class="bp-paper-table">${rows.map(row => `<div><span>${row[0]}</span><strong>${row[1]}</strong><span>${row[2]}</span><span>${row[3]}</span></div>`).join("")}${Array.from({ length: 5 }, () => `<div class="empty"><span></span><strong></strong><span></span><span></span></div>`).join("")}</div><div class="bp-paper-total"><span>Rechnungsbetrag (Netto)</span><b>184,00</b><span>7% MwSt.</span><b>12,88</b><span>Gesamtbetrag</span><b>196,88</b></div><div class="bp-signature">Kaba, Celal · Überweisung</div></div>`;
  }

  function billLineMarkup(line) {
    return `<article class="bp-line ${line.issue ? "needs-review" : ""}" data-bp-line="${line.id}"><div class="bp-line-grid"><label><span>明细项</span><input value="${escBill(line.name)}"></label><label><span>数量 / 单位</span><div class="bp-qty"><input value="${line.qty}"><input value="${line.unit}"></div></label><label><span>增值税</span><select><option>${line.tax}</option><option>19%</option><option>0%</option></select></label><label><span>NETTO</span><input value="${line.net}"></label><button type="button" class="bp-remove" data-bp-remove="${line.id}" aria-label="删除此明细">×</button></div><div class="bp-line-grid secondary"><select><option>${escBill(line.category)}</option><option>食品采购</option><option>饮料</option><option>其他费用</option></select><input value="${escBill(line.spec)}"><span></span><span></span><span></span></div>${line.issue ? `<p class="bp-line-issue">${escBill(line.issue)}</p>` : line.hint ? `<p class="bp-line-hint">${escBill(line.hint)}</p>` : ""}<footer><span>税额 €${(Number(line.gross) - Number(line.net)).toFixed(2)} · BRUTTO €${line.gross}</span><button type="button" data-bp-undo>撤回修改</button></footer></article>`;
  }

  window.billProcessingPage = function billProcessingPage() {
    return `<div class="bill-processing-page">
      <div class="page-head bp-page-head"><div><span class="finance-overview-eyebrow">BILL REVIEW</span><h1>账单处理</h1><p>对照原始票据检查 AI 识别结果，确认供应商、票面金额、税率、分类和每一条明细。</p></div><div class="bp-head-actions"><span>待处理 <b>10</b></span><button type="button" class="ghost-btn" data-bp-prev>上一张</button><button type="button" class="ghost-btn" data-bp-next>下一张</button></div></div>
      <section class="bp-workspace">
        <aside class="card bp-document"><header><div><strong>Kaba_Rechnung_2026-02-28.pdf</strong><span>第 1 / 1 页 · 扫描件</span></div><div><button type="button" data-bp-zoom-out>−</button><b data-bp-zoom>100%</b><button type="button" data-bp-zoom-in>＋</button></div></header><div class="bp-document-stage" data-bp-stage>${invoicePaper()}</div><footer><button type="button" class="ghost-btn" data-bp-rotate>↻ 旋转</button><button type="button" class="ghost-btn" data-bp-original>打开原件</button></footer></aside>
        <main class="bp-review">
          <section class="card bp-supplier-card compact"><header class="bp-supplier-head"><div><strong>✓ 发票基础信息检查通过</strong><span>Kreditor</span></div><button type="button" class="ghost-btn bp-feedback-btn" data-bp-feedback>问题反馈</button></header><div class="bp-supplier-row"><label><select><option>70031 · Kaba's Lebensmittel</option><option>新建供应商</option></select></label><small>名字相近，采用推荐</small><button type="button" class="ghost-btn">✎ 编辑</button></div></section>
          <div class="bp-review-tabs"><button type="button" class="active" data-bp-filter="all">全部</button><button type="button" data-bp-filter="review">需核对 <b data-bp-review-count>2</b></button></div>
          <section class="card bp-total-card"><div class="bp-total-label">整票金额</div><div class="bp-total-column"><strong class="bp-total-heading">NETTO</strong><div class="bp-surface-amount"><input data-bp-net value="184.00"><span>票面金额</span></div><div class="bp-detail-total mismatch"><strong>€194.00</strong><span>明细合计金额</span></div></div><div class="bp-total-column"><strong class="bp-total-heading">BRUTTO</strong><div class="bp-surface-amount"><input data-bp-gross value="196.88"><span>票面金额</span></div><div class="bp-detail-total mismatch"><strong>€207.58</strong><span>明细合计金额</span></div></div></section>
          <div class="bp-alert" data-bp-alert><b>!</b><span>演算后，金额不配平；有可能某个产品税率、价格或者总价识别错误。请检查。</span></div>
          <section class="card bp-lines"><header><strong>账单明细</strong><span>数量 / 单位</span><span>增值税</span><span>NETTO</span><span>操作</span></header><div data-bp-lines>${billLines.map(billLineMarkup).join("")}</div></section>
          <div class="bp-submit-bar"><div><strong data-bp-save-state>当前仍有 2 项需要人工核对</strong><span>确认后将加入账单列表，并可进入银行对账。</span></div><button type="button" class="ghost-btn" data-bp-save>保存草稿</button><button type="button" class="primary-btn" data-bp-submit>确认并提交账单</button></div>
        </main>
      </section><div class="br-toast" role="status" aria-live="polite" data-bp-toast></div>
    </div>`;
  };

  window.bindBillProcessing = function bindBillProcessing() {
    const page = document.querySelector(".bill-processing-page");
    if (!page) return;
    const toast = page.querySelector("[data-bp-toast]");
    const flash = message => { toast.textContent = message; toast.classList.add("show"); window.setTimeout(() => toast.classList.remove("show"), 2200); };
    let zoom = 100;
    const applyZoom = () => { page.querySelector("[data-bp-zoom]").textContent = `${zoom}%`; page.querySelector(".bp-paper").style.transform = `scale(${zoom / 100})`; };
    page.querySelector("[data-bp-zoom-in]").addEventListener("click", () => { zoom = Math.min(140, zoom + 10); applyZoom(); });
    page.querySelector("[data-bp-zoom-out]").addEventListener("click", () => { zoom = Math.max(70, zoom - 10); applyZoom(); });
    page.querySelector("[data-bp-rotate]").addEventListener("click", () => page.querySelector(".bp-paper").classList.toggle("rotated"));
    page.querySelectorAll(".bp-total-column").forEach(column => {
      const input = column.querySelector("input");
      const detail = column.querySelector(".bp-detail-total");
      if (!input || !detail) return;
      const detailValue = Number(detail.querySelector("strong").textContent.replace(/[^\d.,]/g, "").replace(",", "."));
      const updateMismatch = () => detail.classList.toggle("mismatch", Math.abs(Number(input.value) - detailValue) > .005);
      input.addEventListener("input", updateMismatch);
      updateMismatch();
    });
    page.querySelectorAll("[data-bp-filter]").forEach(button => button.addEventListener("click", () => { page.querySelectorAll("[data-bp-filter]").forEach(item => item.classList.toggle("active", item === button)); page.querySelectorAll("[data-bp-line]").forEach(item => item.hidden = button.dataset.bpFilter === "review" && !item.classList.contains("needs-review")); }));
    page.querySelectorAll("[data-bp-remove]").forEach(button => button.addEventListener("click", () => { button.closest("[data-bp-line]").remove(); flash("该明细已从当前账单中移除。" ); }));
    page.querySelector("[data-bp-feedback]").addEventListener("click", () => flash("问题反馈已记录，演示中不会实际发送。"));
    page.querySelector("[data-bp-save]").addEventListener("click", () => { page.querySelector("[data-bp-save-state]").textContent = "草稿已保存 · 仍有 2 项需要人工核对"; flash("账单草稿已保存。" ); });
    page.querySelector("[data-bp-submit]").addEventListener("click", event => { event.currentTarget.textContent = "已确认提交 ✓"; event.currentTarget.disabled = true; page.querySelector("[data-bp-save-state]").textContent = "账单已加入账单列表"; flash("账单已确认提交，可进入银行对账。" ); });
    page.querySelectorAll("[data-bp-prev],[data-bp-next]").forEach(button => button.addEventListener("click", () => flash("已切换到账单队列中的另一张票据。")));
    page.querySelector("[data-bp-original]").addEventListener("click", () => flash("演示：已打开原始票据预览。"));
  };
})();
