// Direct command correspondence and briefings do not consume the evening contact.
function SDACCommandSummary(sd,day,logs){
  var tasks=SDACMail.taskRows(sd,day);
  var unread=SDACOps.incoming(sd).filter(function(row){return row.day<=day&&!row.readDay&&!tasks.some(function(t){return t.row===row});});
  var briefings=SDACMail.pendingBriefings(sd,logs),gaps=SDACMail.activeGaps(sd,logs).filter(function(g){return g.status==='open'});
  var overdue=tasks.reduce(function(max,t){return Math.max(max,t.delay)},0);
  return {count:tasks.length+unread.length+briefings.length+gaps.length,tasks:tasks,unread:unread,briefings:briefings,gaps:gaps,overdue:overdue};
}
function SDACCommandButton(p){
  var l=SDAC.l,summary=SDACCommandSummary(p.sdac,p.day,p.logs);
  return h('button',{type:'button',className:p.compact?'info-tag sd-terminal-tag':'sd-open sd-terminal-open',disabled:p.disabled,onClick:p.onOpen,
    'aria-label':l('지휘관 직통 단말','Commander direct terminal')+(summary.count?' · '+summary.count:'')},
    h('span',{className:'sd-terminal-button-title'},p.compact?l('통신','COMMS'):l('지휘관 직통 단말','Command terminal')),
    !p.compact&&h('span',{className:'sd-terminal-button-sub'},summary.overdue?SDACMail.labelDelay(summary.overdue,getLocale()==='en'):
      l('특재사 보고 · 수신 전문 · 간부 협의','SDAC reports · Mail · Briefings')),
    summary.count>0&&h('span',{className:'sd-terminal-badge','data-overdue':summary.overdue>=3},summary.count));
}
function SDACCommandTerminal(p){
  var l=SDAC.l,en=getLocale()==='en',sd=p.sdac||{},day=p.day;
  var location=useState({tab:'pending',kind:'list'}),screen=location[0],setScreen=location[1];
  var picked=useState([]),reason=useState(''),err=useState(false),archiveFilter=useState('all');
  var ref=React.useRef(null),summary=SDACCommandSummary(sd,day,p.logs);
  var active=SDACOps.officers(p.logs,p.trust),rows=SDACOps.incoming(sd).filter(function(row){return row.day<=day});
  function go(tab,kind,id,officer){
    picked[1]([]);reason[1]('');err[1](false);
    setScreen({tab:tab,kind:kind||'list',id:id,officer:officer});
  }
  function open(row){
    var key=SDACOps.incomingKey(row);
    if(!row.readDay&&!p.onRead(key)){err[1](true);return;}
    go(screen.tab,'mail',key);
  }
  function back(){if(screen.kind==='list')p.onClose();else go(screen.tab)}
  useEffect(function(){
    var before=document.activeElement;
    return function(){
      if(before&&before.isConnected&&before.focus)before.focus({preventScroll:true});
    };
  },[]);
  useEffect(function(){
    if(ref.current){ref.current.scrollTop=0;ref.current.focus({preventScroll:true});}
  },[screen.kind,screen.id,screen.officer,screen.tab]);
  function key(e){
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();back();return;}
    if(e.key==='Tab'&&ref.current){
      var buttons=ref.current.querySelectorAll('button:enabled,select:enabled,input:enabled,summary'),first=buttons[0],last=buttons[buttons.length-1];
      if(!first)return;
      if(e.shiftKey&&(document.activeElement===first||document.activeElement===ref.current)){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  }
  function listButton(id,title,meta,status,onClick,urgent){
    return h('button',{key:id,type:'button',className:'sd-mail-row',onClick:onClick},
      h('span',{className:'sd-mail-row-meta'},meta),
      h('strong',null,title),h('span',{className:'sd-mail-row-status','data-overdue':!!urgent},status));
  }
  function openTask(task){
    if(task.kind==='mail'){open(task.row);return;}
    go(screen.tab,'report',task.day);
  }
  function mailButton(row){
    var view=SDACOps.incomingView(row,en),status=[];
    if(!row.readDay)status.push(l('미열람','Unread'));
    if(SDACMail.pending(row))status.push(SDACMail.labelDelay(SDACMail.delay(row,day),en));
    else if(row.reply==='send')status.push(l('회신 완료','Replied'));
    if(SDACMail.audience(row).length)status.push(en?'Shared with '+SDACMail.audience(row).length:SDACMail.audience(row).length+'명 공개');
    else if(row.readDay)status.push(l('지휘관 보관','Command only'));
    return listButton(SDACOps.incomingKey(row),view.title,'DAY '+row.day+' · '+row.id,status.join(' · '),function(){open(row)},SDACMail.pending(row)&&SDACMail.delay(row,day)>=3);
  }
  function reportButton(task){
    var status=task.closed?task.report?(task.report.to==='out'?l('송신 완료','Sent'):l('지부 보관','Filed locally')):l('보완 보고 완료','Supplement filed'):
      (task.localDraft?l('지부 보관 · ','Filed locally · '):'')+SDACMail.labelDelay(task.delay,en);
    return listButton(task.key,SDAC.title(task.day),'DAY '+task.day+' · '+SDAC.code(task.day),status,function(){openTask(task)},!task.closed&&task.delay>=3);
  }
  function briefButton(item){
    var row=SDACMail.rowByKey(sd,item.mail);
    return listButton(item.mail+':'+item.key,SDACMail.name(item.key,en),SDACOps.incomingView(row,en).title,l('공유 후 협의 대기','Briefing pending'),function(){go('brief','discussion',item.mail,item.key)});
  }
  function gapButton(gap){
    return listButton(gap.id,l('부서 간 지시 조율','Department coordination'),'DAY '+gap.day+' · '+SDACMail.name(gap.peer,en)+' / '+SDACMail.name(gap.excluded,en),
      gap.status==='limited'?l('공유 제한 유지 중','Restricted circulation'):l('협의 필요','Discussion required'),function(){go('brief','gap',gap.id)},gap.status==='open');
  }
  function section(title,children){return h('section',{className:'sd-mail-list'},h('h3',null,title),children);}
  function list(){
    if(screen.tab==='pending'){
      var tasks=summary.tasks.map(function(t){return t.kind==='report'?reportButton(t):mailButton(t.row)});
      var pending=tasks.concat(summary.unread.map(mailButton));
      return h(React.Fragment,null,
        pending.length?section(l('보고 및 회신','Reports and replies'),pending):h('p',{className:'sd-mail-empty'},l('아직 처리할 보고나 전문이 없습니다.','No reports or dispatches require attention.')),
        summary.briefings.length>0&&section(l('공유한 전문에 대한 협의','Briefings on shared dispatches'),summary.briefings.map(briefButton)),
        summary.gaps.length>0&&section(l('부서 간 협의','Department coordination'),summary.gaps.map(gapButton)));
    }
    if(screen.tab==='history'){
      var filter=archiveFilter[0];
      var reports=SDAC.days.filter(function(d){return d<=day&&(sd[d]||SDACOps.cycle(sd,d))&&(filter!=='sent'||sd[d]&&sd[d].to==='out');}).map(function(d){return {date:(sd[d]&&sd[d].submittedDay)||d,node:reportButton(SDACMail.reportTask(sd,d,day))}});
      var received=rows.map(function(row){return {date:row.day,node:mailButton(row)}});
      var sent=rows.filter(function(row){return row.reply==='send'}).map(function(row){
        return {date:row.replyDay,node:listButton('sent:'+SDACOps.incomingKey(row),SDACOps.incomingView(row,en).title+' · '+l('회신','Reply'),
          'DAY '+row.replyDay+' · '+l('발신','Sent'),l('송신 완료','Sent'),function(){open(row)})};
      });
      var history=(filter==='received'?received:filter==='sent'?sent.concat(reports):received.concat(reports)).sort(function(a,b){return b.date-a.date;});
      return h(React.Fragment,null,
        h('div',{className:'sd-mail-detail-nav',role:'group','aria-label':l('통신 기록 범위','Correspondence filter')},
          [['all',l('전체','All')],['received',l('수신','Received')],['sent',l('발신','Sent')]].map(function(item){return h('button',{key:item[0],type:'button','aria-pressed':filter===item[0],onClick:function(){archiveFilter[1](item[0])}},item[1]);})),
        history.length?section(l('통신 기록','Correspondence'),history.map(function(item){return item.node})):
          h('p',{className:'sd-mail-empty'},l('보관된 통신 기록이 없습니다.','No correspondence has been archived.')));
    }
    var gaps=SDACMail.activeGaps(sd,p.logs),finished=[];
    rows.forEach(function(row){SDACMail.audience(row).forEach(function(a){if(a.discussion)finished.push({row:row,officer:a});});});
    return h(React.Fragment,null,
      summary.briefings.length>0&&section(l('공유 후 협의','Pending briefings'),summary.briefings.map(briefButton)),
      gaps.length>0&&section(l('정보 격차와 부서 간 조율','Information gaps and coordination'),gaps.map(gapButton)),
      finished.length>0&&section(l('완료한 협의','Completed briefings'),finished.reverse().map(function(item){
        var d=item.officer.discussion;
        return listButton(SDACOps.incomingKey(item.row)+':'+item.officer.key,SDACMail.name(item.officer.key,en),SDACOps.incomingView(item.row,en).title,l('협의 완료','Completed')+' · DAY '+d.day,function(){open(item.row)});
      })),
      !summary.briefings.length&&!gaps.length&&!finished.length&&h('p',{className:'sd-mail-empty'},l('아직 공유에 따른 협의 기록이 없습니다.','No briefing records yet.')));
  }
  function onShare(row){
    var recipients=picked[0].filter(function(k){return !SDACMail.known(row,k)});
    if(!recipients.length)return;
    var key=SDACOps.incomingKey(row);
    if(!p.onAction(key,'share',recipients)){err[1](true);return;}
    go('brief','discussion',key,recipients[0]);
  }
  function checkbox(row,a){
    var known=SDACMail.known(row,a.key),checked=known||picked[0].indexOf(a.key)>=0;
    return h('label',{key:a.key,className:'sd-mail-recipient'},
      h('input',{type:'checkbox',checked:checked,disabled:known,onChange:function(e){var yes=e.target.checked;picked[1](function(keys){return yes?keys.concat([a.key]):keys.filter(function(k){return k!==a.key;})});}}),
      h('span',null,SDACMail.name(a.key,en)),known&&h('small',null,l('공유 완료','Shared')));
  }
  function detail(row){
    if(!row)return null;
    var id=SDACOps.incomingKey(row),unshared=active.filter(function(a){return !SDACMail.known(row,a.key)}),delay=SDACMail.delay(row,day),overdue=delay>=3;
    var reference=row.parent||row.replyFor;
    var reportReference=reference&&reference.indexOf('report:')===0?Number(reference.slice(7)):null;
    var mailReference=reference&&!reportReference?SDACMail.rowByKey(sd,reference.indexOf('mail:')===0?reference.slice(5):reference):null;
    var task=summary.tasks.find(function(t){return t.key===row.parent});
    var request=SDACMail.pending(row),ack=row.id==='SDAC-NACK'&&row.mailAction;
    return h(React.Fragment,null,
      h('div',{className:'sd-mail-detail-nav'},
        request||row.reply==='send'?h('button',{type:'button',onClick:function(){var target=ref.current.querySelector('[data-mail-reply-action]')||ref.current.querySelector('[data-mail-reply]');if(target)target.scrollIntoView({block:'start'})}},l('회신','Reply')):null,
        h('button',{type:'button',onClick:function(){var target=ref.current.querySelector('[data-mail-circulation]');if(target)target.scrollIntoView({block:'start'})}},l('공개 범위','Circulation'))),
      h(SDACIncomingDocument,{record:row,inside:true}),
      (row.id==='SDAC-NREM'||row.id==='SDAC-NACK'&&reference)&&h('button',{className:'sd-opt',type:'button',disabled:!task&&!reportReference&&!mailReference,onClick:function(){if(task)openTask(task);else if(reportReference)go(screen.tab,'report',reportReference);else if(mailReference)open(mailReference)}},
        task?l('미회신 항목 열기','Open outstanding item'):l('관련 원문 및 회신 보기','View original correspondence')),
      request&&h('section',{className:'sd-incoming-actions','data-mail-reply-action':'true'},
        h('h3',null,l('특재사 회신','Reply to SDAC')),
        h('p',{className:'sd-mail-delay','data-overdue':overdue},SDACMail.labelDelay(delay,en)),
        overdue&&h('label',{className:'sd-mail-reason'},l('지연 사유','Reason for the delay'),
          h('select',{value:reason[0],onChange:function(e){reason[1](e.target.value)}},h('option',{value:''},l('사유 선택','Select a reason')),
            Object.keys(SDACMail.reasons).map(function(k){return h('option',{key:k,value:k},SDACMail.reasonText(k,en))}))),
        h('p',{className:'sd-body sd-mail-draft'},SDACMail.outgoing(row,en,reason[0])),
        h('button',{type:'button',className:'sd-apply',disabled:overdue&&!reason[0],onClick:function(){err[1](!p.onAction(id,'reply','send',reason[0]));}},l('확인된 현황을 회신한다','Send the verified status')),
        h('button',{type:'button',className:'sd-opt',onClick:function(){if(row.reply==='defer'||p.onAction(id,'reply','defer'))go(screen.tab);else err[1](true);}},l('회신은 나중에 하지.','Reply later'))),
      ack&&h('section',{className:'sd-incoming-actions'},
        h('h3',null,l('후속 지원 처리','Follow-up support')),
        h('p',null,row.mailReward==='claimed'?l('물자 수령 완료 · DAY ','Supplies collected · DAY ')+row.mailRewardDay:
          row.mailReward==='available'?l('일일 보급 선택에 추가 배정분이 대기 중입니다.','The supplemental allocation is available at daily settlement.'):
          row.mailOrder?SDACMail.cardCopy({mailFollowup:id,mailGrade:row.mailOrder.grade,mailKind:row.variant},en)[row.mailOrder.choice+'ResultMsg']:
          l('다음 근무일부터 후속 지시 카드가 이어집니다.','A follow-up order becomes available from the next duty day.'))),
      h('section',{className:'sd-incoming-actions','data-mail-circulation':'true'},
        h('h3',null,l('공개 범위','Circulation')),
        h('p',null,l('이 전문과 회신 기록을 열람할 간부를 선택하십시오. 이전에 공개한 대상의 기록은 유지됩니다.','Choose officers who may read this dispatch and its replies. Prior disclosures remain in the record.')),
        h('div',{className:'sd-recipient-controls'},
          h('button',{type:'button',className:'sd-opt',disabled:!unshared.length,onClick:function(){picked[1](unshared.map(function(a){return a.key}))}},l('근무 중인 간부 전원','All serving officers')),
          h('button',{type:'button',className:'sd-opt',disabled:!picked[0].length,onClick:function(){picked[1]([])}},l('선택 해제','Clear selection'))),
        h('div',{className:'sd-recipient-grid'},active.map(function(a){return checkbox(row,a)})),
        h('button',{type:'button',className:'sd-apply',disabled:!picked[0].length,onClick:function(){onShare(row)}},l('선택한 간부에게 공개','Share with selected officers')),
        !row.decision&&h('button',{type:'button',className:'sd-opt',onClick:function(){if(!p.onAction(id,'hold'))err[1](true);else go(screen.tab)}},l('지휘관만 보관','Retain in command'))));
  }
  function portrait(officer){
    var n=SDACMail.name(officer,false),src=typeof CHAR_IMG!=='undefined'&&CHAR_IMG[n];
    return src&&h('img',{src:src,alt:'',className:'sd-mail-portrait'});
  }
  function discussion(){
    var row=SDACMail.rowByKey(sd,screen.id),officer=screen.officer;
    var a=SDACMail.audience(row).find(function(entry){return entry.key===officer;});
    if(!row||!a)return null;
    var d=a.discussion,view=SDACMail.briefingView(row,officer,d?d.act:p.act,d?d.tier:getTrustTier(p.trust,officer),en);
    var chosen=d&&view.choices.find(function(c){return c.key===d.choice});
    function finish(c){if(!p.onAction(screen.id,'discuss',{officer:officer,choice:c})){err[1](true);return;}err[1](false);}
    function next(){var item=summary.briefings.find(function(b){return b.mail===screen.id&&b.key!==officer});if(item)go('brief','discussion',item.mail,item.key);else go('brief');}
    return h('section',{className:'sd-mail-discussion'},
      h('p',{className:'sd-mail-meta'},SDACOps.incomingView(row,en).title+' · '+l('별도 협의','Separate briefing')),
      h('div',{className:'sd-mail-speaker'},portrait(officer),h('strong',null,SDACMail.name(officer,en))),
      h('p',null,view.lines.join('\n\n')),
      chosen?h(React.Fragment,null,h('p',{className:'sd-mail-draft'},l('이중철','Lee Jung-cheol')+'  '+chosen.label),h('p',null,chosen.reply),
        h('button',{type:'button',className:'sd-apply',onClick:next},summary.briefings.some(function(b){return b.mail===screen.id&&b.key!==officer})?l('다음 간부와 협의','Next briefing'):l('협의 종료','End briefing'))):
        view.choices.map(function(c){return h('button',{key:c.key,type:'button',className:'sd-opt sd-discussion-choice',onClick:function(){finish(c.key)}},h('span',{className:'sd-option-label'},c.label),
          c.effect!==0&&h('small',{className:'sd-mail-choice-effect','data-negative':c.effect<0},l('개인 신뢰','Personal trust')+(c.effect<0?' ↓':' ↑')))}));
  }
  function gapDiscussion(){
    var gap=SDACMail.gaps(sd).find(function(g){return g.id===screen.id});
    if(!gap)return null;
    var view=SDACMail.gapView(gap,en);
    return h('section',{className:'sd-mail-discussion'},
      h('h3',null,l('부서 간 지시 조율','Department coordination')),
      h('p',null,view.line),
      h('div',{className:'sd-mail-speaker'},portrait(gap.excluded),h('strong',null,SDACMail.name(gap.excluded,en))),
      h('p',null,view.excludedLine),
      h('div',{className:'sd-mail-speaker'},portrait(gap.peer),h('strong',null,SDACMail.name(gap.peer,en))),
      h('p',null,view.peerLine),
      h('p',null,view.question),
      gap.status==='resolved'?h('p',{role:'status'},l('협의 및 정보 공유를 완료했다.','Coordination and disclosure completed.')):
        h(React.Fragment,null,
          h('button',{type:'button',className:'sd-opt',onClick:function(){err[1](!p.onAction(gap.id,'gap','share'));}},l('두 사람 모두 원문을 확인하게 해.','Let both officers review the dispatch.')),
          h('button',{type:'button',className:'sd-opt',disabled:gap.status==='limited',onClick:function(){err[1](!p.onAction(gap.id,'gap','limited'));}},l('공개 범위는 유지하겠네. 업무 지시는 내가 다시 정리하지.','Keep circulation restricted. I will clarify the duties.'))));
  }
  if(screen.kind==='report'){
    var t=SDACMail.reportTask(sd,screen.id,day);
    // A legacy response order must finish before the same report can be filed.
    if(t.report||!t.closed&&!t.blocked&&(day>t.day||p.evening)){
      return h(SDACPanel,{reportDay:t.day,today:day,day:day+1,evening:p.evening,stats:p.stats,sdac:sd,logs:p.logs,trust:p.trust,onReport:p.onReport,onClose:function(){go(screen.tab)}});
    }
  }
  return h('div',{className:'sd-overlay',onClick:p.onClose},
    h('section',{className:'sd-panel sd-terminal',role:'dialog','aria-modal':true,'aria-label':l('지휘관 직통 단말','Commander direct terminal'),tabIndex:-1,ref:ref,onKeyDown:key,onClick:function(e){e.stopPropagation()}},
      h('header',null,h('span',null,'DAY '+String(day).padStart(2,'0')+' / SDAC'),h('button',{className:'sd-x',type:'button','aria-label':l('닫기','Close'),onClick:p.onClose},'×')),
      screen.kind==='list'?h(React.Fragment,null,
        h('h2',null,l('지휘관 직통 단말','Commander direct terminal')),
        h('div',{className:'sd-mail-tabs',role:'group','aria-label':l('통신 보기','Correspondence views')},
          [['pending',l('처리 대기','Pending')+(summary.count?' '+summary.count:'')],['history',l('통신 기록','History')],['brief',l('간부 협의','Briefings')]].map(function(tab){return h('button',{key:tab[0],type:'button','aria-pressed':screen.tab===tab[0],onClick:function(){go(tab[0])}},tab[1]);})),list()):
        h(React.Fragment,null,h('button',{className:'sd-mail-back',type:'button',onClick:back},l('← 목록으로','← Back to list')),
          screen.kind==='mail'?detail(SDACMail.rowByKey(sd,screen.id)):screen.kind==='discussion'?discussion():screen.kind==='gap'?gapDiscussion():
          h(React.Fragment,null,h('h3',null,SDAC.title(screen.id)),h('p',null,SDACMail.reportTask(sd,screen.id,day).closed?l('이미 보완 회신이 완료되었습니다.','A supplementary reply was already filed.'):SDACMail.reportTask(sd,screen.id,day).blocked?l('이전 회신 카드의 결정을 먼저 마쳐야 합니다.','Complete the pending response order first.'):l('당일 정기보고는 야간 통신부터 작성할 수 있습니다.','Today’s regular report can be filed at evening comms.')),h(SDACFollowupStatus,{sdac:sd,day:screen.id}))),
      err[0]&&h('p',{className:'sd-error',role:'alert'},l('저장하지 못했습니다. 다시 시도해 주세요.','Could not save. Please try again.'))));
}
