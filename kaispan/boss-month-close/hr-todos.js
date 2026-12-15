/* 人事通知场景：真实档案提醒和流程示例分别展示，不生成真实通知。 */
function hrTodoScenarios(){return [
 ['材料','签证即将到期 / 已到期','到期前进入提醒窗口，或证件已过期','补交有效签证并填写有效期','核对新证件，跟进员工；同步查看排班提示','双方','高','docs'],
 ['材料','入职材料尚未交齐','邀请已发出，个人资料或必交附件缺失','填写个人资料，上传所缺材料','查看缺项，联系员工补交','双方','中','docs'],
 ['材料','健康证到期，需继续培训','健康证截止日期进入提醒窗口或已到期','联系店长安排继续培训，完成后上传新证明和截止日期','收到同一提醒，安排培训并跟进新证明与日期','双方','高','docs'],
 ['材料','学生在读证明到期','学生身份已选，证明需要更新','上传新学期在读证明及有效期','核对材料并更新档案','双方','高','docs'],
 ['材料','新材料等待核对','员工替换了护照、医保或银行资料','查看提交进度，必要时补充说明','核对新文件与资料，保留旧版本','老板','中','docs'],
 ['材料','特殊审批申请','税号、社保号、医保或卫生证明暂缺，员工提交原因','查看审批进度与补交要求','店长审核原因、约定补交时间，同时提醒老板','双方','高','docs'],
 ['排班','新班表已发布','店长发布下一周班表','查看自己的班次与门店安排','查看发布结果；仅在有冲突时跟进','员工','低','schedule'],
 ['排班','班次时间发生变更','已发布班次被调整','核对新时间，及时联系店长反馈冲突','查看调整记录与员工反馈','双方','中','schedule'],
 ['排班','提交下周可工作时间','到达门店设定的意向收集时间','提交可工作的日期和时段','汇总意向后安排班次','员工','中','schedule'],
 ['考勤','漏打卡 / 打卡异常','有班次但缺上班或下班记录','补交时间与说明','核对排班与原始打卡，修正计薪记录','双方','高','hours'],
 ['考勤','补交工时等待审核','员工手动提交或修改了一天的工时','查看处理结果，补充说明','审核提交的时段和休息时间，避免重复计入','老板','中','hours'],
 ['工时','本月工时需要确认','员工本月最后一个工作日结束','核对排班、打卡、计薪规则和休假，回复确认或提出异议','查看员工确认状态；未回复时可催办','双方','中','pay'],
 ['工时','员工对工时提出异议','员工回复“某一天的时间不对”','说明日期和正确时段，等待回复','查看沟通内容，核对并调整后重新请员工确认','双方','高','pay'],
 ['工时','工时账户存取建议','本月工时高于或低于合同约定范围','查看本月计薪工时与账户余额','决定是否存入或取出；提交前可手动调整','老板','中','pay'],
 ['休假','年假申请等待审批','员工提交休假日期','查看申请结果','结合排班审核申请，通过后计入工时日历','老板','中','leave'],
 ['休假','休假结果 / 病假材料待补','休假已处理，或病假证明需要补交','查看审批结果，按要求补交病假材料','核对病假日期与记录，更新计薪工时','双方','中','leave'],
 ['薪资','月度工资资料待移交','到达门店约定的月末核对节点','查看自己的工时确认消息','核对工时、奖金、差旅等，确认后移交税务师','老板','高','pay'],
 ['薪资','等待税务师工资单','本月资料已移交，工资单尚未回传','等待工资单发布通知','跟进税务师上传，回传后识别 Brutto / Netto','老板','中','pay'],
 ['薪资','工资单金额不匹配','回传 PDF 的 Brutto 与本月预期不一致','等待核对后的工资单','打开 PDF 比较金额，必要时提交修改','老板','高','pay'],
 ['薪资','工资单已可查看','税务师回传后，老板选择发送工资单','查看本人当月工资单','查看发送记录，处理发送失败或缺失文件','员工','低','pay'],
 ['薪资','待发薪 / 修改待跟进','工资单已回传但未标记打款，或更正尚未回传','查看工资单及打款状态','选择员工生成 SEPA XML，跟进更正与打款状态','老板','高','pay'],
 ['委派','HACCP 表格待填写','当班员工被委派温度或清洁检查','按任务要求填表，提交异常说明','查看任务结果并跟进异常','员工','中','tasks'],
 ['委派','每日点钱与记账','收班时需要清点现金并登记','填写实点现金、交接金额与差额说明','核对差额与交接结果，必要时退回补充','双方','高','tasks'],
 ['材料','员工已提交入职资料，待老板审核','员工完成个人资料、证件与问卷提交','资料已提交，等待老板审核','打开员工资料核对，通过后进入制作合同环节','老板','高','review'],
 ['合同','资料审核通过，可以制作合同','老板确认入职资料无误','等待老板发送劳动合同','制作劳动合同，上传待签 PDF 并发送给员工','老板','中','docs'],
 ['合同','员工已收到劳动合同，待签署上传','老板上传并发送审核后的劳动合同','下载合同，签字后上传签署版本并提交','等待员工签回，必要时跟进','员工','中','docs'],
 ['合同','员工已上传签署合同，待老板核对归档','员工提交签署版本','等待老板核对签署合同','核对签字与合同内容，确认归档后办结','老板','中','docs'],
 ['合同','试用期 / 定期合同临近结束','进入档案中设定的提醒窗口','查看公司发来的后续安排','检查合同期限，安排沟通与后续处理','老板','高','contract']
 ].map((x,i)=>({id:'example-'+i,category:x[0],title:x[1],trigger:x[2],employee:x[3],owner:x[4],audience:x[5],risk:x[6],target:x[7],example:true}));}
function hrTodoHref(target,audience,id){
 if(audience==='employee')return '#employee-ui'+(id?'?preview='+encodeURIComponent(id):'');
 if(target==='review')return id?'#'+slug('employee','邀请详情')+'?id='+encodeURIComponent(id):'#'+slug('employee','入职邀请');
 if(target==='docs'||target==='contract')return id?`#${slug("employee","员工资料")}?id=${encodeURIComponent(id)}&tab=${target==='docs'?'docs':'contract'}`:'#'+slug('employee','员工档案');
 return '#'+slug('employee',({schedule:'排班管理',hours:'排班管理',pay:'工资单与发薪',leave:'排班管理',tasks:'员工档案'})[target]||'员工档案');
}
function hrTodosPage(){
 const items=[
  {id:'payroll-input',category:'Personal',title:'请提交员工本月工资信息',meta:'2026年12月 · 工资资料待补充',next:'补充本月工时、奖金、差旅费及实发工资信息。',href:'#employee-工资单与发薪',kind:'task',deadline:'截止 12月15日',deadlineState:'yellow'},
  {id:'monthly-finance',category:'Buchhaltung',title:'请完成本月账单及流水上传',meta:'2026年12月 · 月度资料尚未提交',next:'上传本月流水单、票据及合同类资料。',href:'#finance',kind:'task',deadline:'截止 明天',deadlineState:'red'},
  {id:'daily-cash',category:'Buchhaltung',title:'请完成本日现金账',meta:'今日 · 收班前完成',next:'填写现金盘点、差额说明，并上传当天凭证。',href:'#finance-%E6%AF%8F%E6%97%A5%20Abrechnung',kind:'task',deadline:'截止 今天 23:59',deadlineState:'red'},
  {id:'custom-stat-detail',category:'税务与经营',title:'请补充规格等详细资料',meta:'个性化数据统计需要更多分类信息',next:'补充商品规格和费用分类，以完成个性化经营统计。',href:'#bill-processing',kind:'task',paid:true,deadline:'截止 12月18日',deadlineState:'yellow'},
  {id:'bank-review',category:'银行对账',title:'银行对账有部分账单仍需确认',meta:'3笔流水、2张账单及部分条目待确认',next:'核对匹配关系、金额差额及账单条目。',href:'#bank-reconciliation',kind:'task',deadline:'截止 今天 18:00',deadlineState:'red'},
  {id:'invalid-invoice',category:'Buchhaltung',title:'税务师发现一张账单不合规，请重新上传',meta:'Metro · RE-2026-12018',next:'查看退回原因，并上传清晰、完整的正确账单。',href:'#bill-processing',kind:'task',deadline:'已逾期 1 天',deadlineState:'red'},
  {id:'advisor-message',category:'税务与经营',title:'税务师消息：请确认 Alex 的 Globe 报销问题',meta:'税务师 · 今天 10:25',next:'查看税务师留言，补充报销用途及相关凭证。',href:'#finance-%E7%A8%8E%E5%8A%A1%E5%B8%88',kind:'task',deadline:'新任务 · 12月20日',deadlineState:'green'},
  {id:'bwa-ready',category:'税务与经营',title:'10月份 BWA 已完成，可点击查看',meta:'月度经营报告 · 已归档',next:'进入税务与经营页面查看 BWA。',href:'#finance-%E7%A8%8E%E5%8A%A1%E5%B8%88',kind:'notice',deadline:'已完成',deadlineState:'green'},
  {id:'custom-stat-ready',category:'税务与经营',title:'10月份个性化数据统计已完成',meta:'经营成本构成 · 已生成',next:'查看费用分类、供应商构成及经营结果。',href:'#finance-%E7%A8%8E%E5%8A%A1%E5%B8%88',kind:'notice',paid:true,deadline:'已完成',deadlineState:'green'},
  {id:'payslip-ready',category:'Personal',title:'10月份工资单已完成，可点击查看',meta:'Lohnabrechnung · 已归档',next:'进入 Personal 查看员工工资单。',href:'#employee',kind:'notice',deadline:'已完成',deadlineState:'green'},
  {id:'debit-forecast-ready',category:'税务与经营',title:'10月份账户扣费预估已完成',meta:'保险、工资税及增值税预估',next:'查看预计扣款、退税及各项保险金额。',href:'#finance-%E7%A8%8E%E5%8A%A1%E5%B8%88',kind:'notice',deadline:'已完成',deadlineState:'green'}
 ];
 let read=[];try{read=JSON.parse(localStorage.getItem('kaispan-todo-read-v2')||'[]')}catch(error){read=[]}
 const visible=items.filter(item=>item.kind!=='notice'||!read.includes(item.id));
 const categoryClass=category=>category==='Buchhaltung'?'finance':category==='Personal'?'personal':category==='银行对账'?'bank':'tax';
 const row=item=>`<tr data-todo-id="${item.id}"><td><span class="hr-todo-category ${categoryClass(item.category)}">${item.category}</span></td><td><strong>${item.title}</strong>${item.paid?'<span class="hr-todo-paid">额外付费</span>':''}<small>${item.meta}</small></td><td>${item.next}</td><td><div class="hr-todo-action"><span class="hr-todo-deadline is-${item.deadlineState}">${item.deadline}</span>${item.kind==='notice'?`<button type="button" class="ghost-btn hr-todo-read" data-todo-read="${item.id}">已读</button>`:`<a class="primary-btn hr-todo-handle" href="${item.href}">处理</a>`}</div></td></tr>`;
 return `<div class="page-head hr-todo-page-head"><div><h1>待办事项</h1><p>需要处理的工作与系统通知集中显示在这里。</p></div><span class="pill purple">${visible.length} 项</span></div>
 <section class="card hr-todo-card"><div class="section-title"><div><h2>待办与通知</h2><p>“处理”进入对应业务；结果通知点击“已读”后移除。红色表示已逾期或 1 天内到期，黄色表示仍可处理，绿色表示新任务或已完成。</p></div></div><div class="hr-todo-scroll"><table class="table hr-todo-table"><thead><tr><th>分类</th><th>事项</th><th>下一步做什么</th><th>操作</th></tr></thead><tbody>${visible.map(row).join('')||'<tr class="hr-todo-empty"><td colspan="4">暂时没有新的待办或通知。</td></tr>'}</tbody></table></div></section>`;
}

function hrTodoBind(){
 document.querySelectorAll('[data-todo-read]').forEach(button=>button.addEventListener('click',()=>{
  let read=[];try{read=JSON.parse(localStorage.getItem('kaispan-todo-read-v2')||'[]')}catch(error){read=[]}
  if(!read.includes(button.dataset.todoRead))read.push(button.dataset.todoRead);
  localStorage.setItem('kaispan-todo-read-v2',JSON.stringify(read));
  button.closest('tr')?.remove();
  const rows=document.querySelectorAll('.hr-todo-table tbody tr:not(.hr-todo-empty)');
  const badge=document.querySelector('.hr-todo-page-head .pill');if(badge)badge.textContent=`${rows.length} 项`;
  if(!rows.length){const body=document.querySelector('.hr-todo-table tbody');if(body)body.innerHTML='<tr class="hr-todo-empty"><td colspan="4">暂时没有新的待办或通知。</td></tr>';}
 }));
}

function hrContractTodoItems(scope){return empRoster().filter(e=>!scope||e.store===scope).flatMap(e=>{const inv=e.invite;if(!inv||(!inv.portalVersion&&!e.employeePortal?.submittedAt&&!inv.contractSentAt))return [];let item;
 if(inv.state==='submitted')item={category:'材料',title:'入职资料已提交，待审核',trigger:'员工已提交个人资料与证件',employee:'等待老板审核；如退回则补充资料。',owner:'审核员工入职资料，确认无误后制作劳动合同。',audience:'老板',target:'review'};
 else if(inv.state==='approved'&&!inv.contractSentAt)item={category:'合同',title:'资料审核通过，待生成入职文件',trigger:'资料审核完成，尚未向员工发送文件',employee:'等待老板发送入职文件。',owner:'生成并核对劳动合同和个人调查问卷，再发送给员工。',audience:'老板',target:'docs'};
 else if(inv.state==='approved'&&inv.contractSentAt&&!inv.contractSignedSubmittedAt)item={category:'合同',title:'入职文件已收到，待填写签署上传',trigger:'老板已发送劳动合同和个人调查问卷',employee:'下载两份文件，填写签字后上传并提交。',owner:'等待员工签署上传。',audience:'员工',target:'docs'};
 else if(inv.contractSignedSubmittedAt&&!inv.contractSignedReviewedAt)item={category:'合同',title:'签署文件已交回，待核对归档',trigger:'员工已提交签署版本',employee:'等待店长核对。',owner:'核对合同及个人调查问卷，确认归档后完成入职。',audience:'老板',target:'docs'};
 return item?[{...item,id:e.id,title:e.name+' · '+item.title,risk:'中',example:false}]:[];});}
