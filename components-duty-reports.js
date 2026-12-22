// Stage 08. These receipts belong to this session only. Never count them as unlock LOGs.
var SDAC=(function(){
  var days=[3,10,17,24,31],options={regular:'R-04',field:'R-01',local:'R-03'};
  var speakers={'CA-002':['haeun'],'CA-007':['doyun'],'CA-011':['doyun'],'C-201':['haeun'],
    'C-199':['sejin','doyun'],'C-326':['jaehyuk'],'C-330':[]};
  function en(){return getLocale()==='en'}
  function l(ko,eng){return en()?eng:ko}
  function present(k,logs){
    logs=logs||[];
    return !isOfficerAbsent(k,logs)&&!(k==='doyun'&&logs.indexOf('LOG-DOYUN-MINOR-WOUND')>=0);
  }
  function available(id,logs){return speakers[id]&&speakers[id].every(function(k){return present(k,logs)})}
  function eligible(p){
    return p.duty&&p.act===1&&!p.dutyEdition&&p.card&&available(p.card.id,p.logs)?p.card.id:null;
  }
  function copy(id){return ACT08_COPY[id][en()?'en':'ko']}
  function result(id,dir){
    // Journal editions also contain first-duty IDs and legacy entries.
    if(!id||!Object.prototype.hasOwnProperty.call(ACT08_COPY,id)||(dir!=='left'&&dir!=='right'))return null;
    return copy(id)[dir==='left'?3:4];
  }
  function note(p,id){
    var n=p.notes&&p.notes[id];
    return n&&n.day>0&&n.day<=p.day&&(n.dir==='left'||n.dir==='right')&&available(id,p.logs)?n:null;
  }
  function echo(id,n){return ACT08_COPY[id].echo[en()?1:0][n.dir==='left'?0:1]}
  function cardCopy(p,orig){
    var id=p.card.id,loc=orig,sd=p.sdac||{},lines=[],n;
    if(eligible(p)){
      var c=copy(id);
      loc={msg:c[0],leftLabel:c[1],rightLabel:c[2]};
      if(id==='CA-002'&&(p.day===1||p.day===2&&p.duty.welcome)&&p.sessions===0&&p.logs.indexOf('ONCE-CA-001')>=0&&
        FirstDuty.introIds.some(function(k){return Number.isInteger(p.duty[k])})){
        if(p.duty.route==='left')lines.push(l("교대표에서 봤던 이름이 야간조 신청서에도 있었다.","I recognized a name from the duty roster on the night crew’s request."));
        if(p.duty.route==='right')lines.push(l("전화를 같이 기다렸던 대원의 이름이 야간조 신청서에 있었다.","The guard I’d waited with had signed the night crew’s request."));
      }
    }
    if(p.notes)Object.keys(ACT08_COPY).forEach(function(key){
      if(ACT08_COPY[key].target===id&&(n=note(p,key)))lines.push(echo(key,n));
    });
    if(id==='A3-SUPPLY-02'&&sd[10]&&sd.picked){
      if(sd[10].key==='field')lines.push(sd.picked==='R-01'?
        l('“앞의 수령증은 사령부 겁니다. 오늘 온 건 ORACLE 쪽입니다.”','“The first receipt was from Command. This shipment is from ORACLE.”'):
        l('“지난번 배정은 수령하지 않았습니다.”','“We never collected the last allocation.”'));
      if(sd[10].key==='local'&&sd.picked==='R-03'&&present('doyun',p.logs))
        lines.push(l('강도윤 “지난번 쉰 조가 오늘 인계를 받았습니다.”','Kang Do-yun · “The shift we rested took over today.”'));
    }
    if(!lines.length)return loc;
    var msg=loc&&loc.msg!=null?loc.msg:p.card.msg;
    return Object.assign({},loc,{msg:lines.concat(typeof msg==='function'?msg():msg).join('\n\n')});
  }
  function decided(flags,id,sample,dir,day){
    var sd=flags.sdac;
    if(id==='GOV-ORC-02'&&sd&&sd.reviewed&&!sd.gov){
      return Object.assign({},flags,{sdac:Object.assign({},sd,{gov:dir==='left'?'attached':'omitted',govDay:day})});
    }
    if(!sample)return flags;
    var notes=Object.assign({},flags.fieldNotes);
    notes[id]={day:day,dir:dir};
    return Object.assign({},flags,{fieldNotes:notes});
  }
  function contact(p,k,duty,mission){
    if(!duty||mission||duty.side||duty.key!==k)return duty;
    var id=k==='doyun'?'C-199':k==='haeun'?'C-201':null,n=id&&note(p,id);
    if(n&&n.day===p.day-1)duty.recall={id:id,dir:n.dir};
    return duty;
  }
  function conversation(state){
    var d=state.duty,n=d.recall,k=state.contact,choice=state.choice,chat=ACT08_COPY[n.id].chat;
    function tr(id){return chat[id][en()?1:0]}
    function line(id,text){return {scene:'ACT08.'+n.id,id:id,who:k,bg:'comms',text:text}}
    var a=[line(n.dir,echo(n.id,n)),Object.assign(line(d.tier,tr(d.tier)),{
      options:[tr('a'),tr('b')],picked:choice==='a'?0:choice==='b'?1:null,field:'evening'})];
    if(choice==='a'||choice==='b')a.push(line('r'+choice,tr('r'+choice)));
    return a;
  }
  function reserved(sd,day){return day===11&&sd&&sd[10]&&(!sd[10].submittedDay||sd[10].submittedDay===10)&&!sd.picked?options[sd[10].key]:null}
  function offer(pool,id){
    if(!id||pool.some(function(r){return r.id===id}))return pool;
    var extra=REWARDS.find(function(r){return r.id===id});
    return extra?pool.concat(extra):pool;
  }
  // Freeze the facts used in the report. Reopening a receipt must not consult today's meters.
  function snapshot(day,sd,logs,trust,stats){
    var previous=days.filter(function(d){return d<day&&sd[d]});
    var last=sd[previous[previous.length-1]];
    // Use the same warning thresholds as the day objective. No effects on the underlying meters.
    var priority=null;
    if((day===3||day===31)&&stats&&['c','r','t'].every(function(k){return Number.isFinite(stats[k])})){
      var low=['c','r','t'].reduce(function(x,y){return stats[x]<=stats[y]?x:y});
      priority=stats.c>=85?'cHigh':stats[low]<=40?low+(stats[low]<=25?'':'Watch'):'routine';
    }
    var facts=typeof SDACOps!=='undefined'?SDACOps.reportFacts(sd,logs):{};
    var wasSent=function(d){return typeof SDACOps!=='undefined'?SDACOps.wasReceived(sd,d):!!(sd[d]&&sd[d].to==='out')};
    return {
      sent:days.some(function(d){return d<day&&wasSent(d)}),
      last:last?last.to:null,first:sd[3]&&sd[3].key,
      seo:present('haeun',logs)?getTrustTier(trust,'haeun'):null,
      kang:present('doyun',logs),lim:present('jaehyuk',logs),gov:sd.gov||null,
      early:logs.includes('LOG-GOV-AUDIT-RAW')?'raw':logs.includes('LOG-GOV-AUDIT-ORACLE')?'oracle':null,
      priority:priority||null,supportReady:!!facts.supportReady,verified:!!facts.verified
    };
  }
  function title(day){
    return ({3:l('부임 초기 지부 운영 보고','Initial branch assessment'),10:l('지부 지원 소요','Support request'),
      17:l('운영 기록 대조 결과','Records review'),24:l('상황보고 기준 확정','Reporting standards'),31:l('지부 운영 기록','Branch records')})[day];
  }
  function code(day){return 'SDAC-R'+(day<10?'0':'')+day}
  function recipient(to){return to==='in'?l('지부 보관','Local file'):l('특재사 송신','Send to SDAC')}
  function assessment(a){
    if(a.priority==='cHigh')return l('봉쇄 수준이 상한에 근접해 현장 인원과 통제 절차의 부담을 점검하고 있습니다.','Containment is approaching its upper limit. I am reviewing the pressures on personnel and control procedures.');
    if(a.priority==='c')return l('봉쇄 상태가 불안정합니다. 봉쇄선 유지에 인력을 우선 배치하겠습니다.','Containment is unstable. I will give the perimeter first call on personnel.');
    if(a.priority==='r')return l('비축 물자가 부족합니다. 필수 물자부터 배분하겠습니다.','Supplies are low. I will prioritize essential items.');
    if(a.priority==='t')return l('지휘부에 대한 신뢰가 낮습니다. 각 부서의 고충을 직접 듣겠습니다.','Staff confidence is low. I will hear each section’s concerns in person.');
    if(a.priority==='cWatch')return l('봉쇄 상태가 저하돼 현장 점검을 우선하겠습니다.','Containment is below target. Field inspections will take priority.');
    if(a.priority==='rWatch')return l('비축 물자가 부족해질 우려가 있어 다음 보급까지 사용량을 조정하겠습니다.','Stocks are running low. I will adjust consumption until the next delivery.');
    if(a.priority==='tWatch')return l('대원들의 신뢰 회복을 위해 부서별 면담을 진행하겠습니다.','I will meet each section to restore confidence in branch command.');
    if(a.priority==='routine')return l('봉쇄선은 유지 중입니다. 현재 비축분으로 지부 운영이 가능합니다.','Containment is holding. Current stocks are sufficient for operations.');
    return l('지부 운영 현황을 보고드립니다.','I submit the following branch assessment.');
  }
  function content(day,a,to,format){
    var expanded=format!==2;
    var source='',text='',rows=[],note='',lead='',memo='';
    // The officer's briefing never goes to SDAC. Only the chosen message does.
    function option(key,label,message,reply,hint){
      rows.push({key:key,to:to||(key==='local'?'in':'out'),label:label,message:message,reply:reply,hint:hint});
    }
    if(day===3){
      source=a.seo?l('서하은 · 부지휘관','Seo Hae-eun · Deputy Commander'):l('기록 대조','Records check');
      text=!a.seo?l('교대 기록은 19시 40분, 현장 서명은 19시 57분이다.','The shift log reads 19:40. The field team signed at 19:57.'):
        a.seo==='low'?l('“교대 시각은 19시 40분, 현장 서명은 19시 57분입니다. 여기까지 확인했습니다.”','“Shift change at 19:40. Field sign-off at 19:57. That’s all I can verify.”'):
        a.seo==='bond'?l('“제 이름을 보세요. 19시 40분에 퇴근한 걸로 돼 있죠. 제가 마지막 서명을 받은 건 19시 57분입니다.”','“Look at my name. It says I left at 19:40. I collected the last signature at 19:57.”'):
        l('“지휘관님, 교대 기록은 19시 40분, 마지막 서명은 19시 57분입니다. 이대로 올리면 그 17분이 빠집니다.”','“Commander, shift change was at 19:40. Sign-off was at 19:57. The summary misses those 17 minutes.”');
      lead=assessment(a);
      if(expanded)note=l('보고 내용에 따라 다음 근무일 회신과 지원 방식이 달라집니다.','The report will determine the response and support arrangements for the next duty day.');
      option('regular',l('현 편성 유지 보고','Report current staffing'),
        lead+'\n\n'+l('금일 근무 인원은 계획과 일치합니다. 추가 인원 요청 없이 현 편성을 유지하겠습니다.','Staffing matches the roster. I will retain the current assignments without requesting additional personnel.'),
        l('특재사에서 인원 현황을 접수했다. 현장 서명 시각은 지부에만 남았다.','SDAC acknowledged the staffing report. The sign-off time stayed at the branch.'));
      option('field',l('인력 소요 재검토 요청','Request staffing review'),
        lead+'\n\n'+l('금일 19시 40분에 교대했으나 인계는 19시 57분에 끝났습니다. 기록에서 빠진 17분을 포함해 필요 인원을 재검토해 주시기 바랍니다.','Today’s shift changed at 19:40. Handover ended at 19:57. I request a staffing review that accounts for the missing seventeen minutes.'),
        a.seo&&a.seo!=='low'?l('서하은 “이름은 가렸습니다. 사령부에서 물어오면 제가 원본을 대조하겠습니다.”','Seo Hae-eun · “I removed the names. If Command asks, I’ll check against the original.”'):
          l('특재사에서 두 시각이 적힌 보고를 접수했다.','SDAC received the report with both timestamps.'));
      option('local',l('지부에서 자체 확인','Check locally first'),
        l('지금 자료만으로는 증원이 필요한지 판단하기 어렵다. 다음 교대부터 실제 근무가 끝난 시각을 따로 기록하도록 했다.','I need more evidence before requesting extra staff. Starting next shift, staff will log when they actually finish.'),
        a.kang?l('강도윤 “제가 마지막에 나가는 대원까지 확인하겠습니다.”','Kang Do-yun · “I’ll stay until the last person leaves and check the time.”'):
          l('당직자가 다음 근무조에 변경 사항을 알렸다.','The duty officer notified the next shift.'));
    }
    if(day===10){
      source=a.first==='local'?(a.kang?l('강도윤 · 야전지휘','Kang Do-yun · Field command'):l('지부 근무 기록','Branch duty log')):l('특재사 · 지원 소요 접수','SDAC · Support requests');
      text=a.first==='regular'?l('“현 편성 유지 방침을 확인했습니다. 다음 주에 필요한 지원을 알려 주십시오.”','“Staffing plan noted. What support do you need next week?”'):
        a.first==='field'?l('“보고하신 17분을 포함해 실제 근무 시간을 검토 중입니다. 우선 필요한 지원을 요청하십시오.”','“We are reviewing hours worked, including the seventeen minutes you reported. Tell us what you need first.”'):
        a.first==='local'?(a.kang?l('“지휘관님, 말씀하신 대로 마지막 대원이 나간 시각까지 적었습니다. 다음 주 근무표에 반영할 수 있습니다.”','“I logged the last departure as ordered. We can use that for next week’s roster.”'):l('지난주부터 근무 종료 시각을 따로 기록하고 있다.','Actual finishing times have been logged separately since last week.')):
        l('“다음 주 지부 운영에 필요한 지원을 알려 주십시오.”','“What support will your branch need next week?”');
      note=l('DAY 11 보상에 추천 항목이 표시됩니다. 한 장만 선택할 수 있습니다.','Your recommendation appears on DAY 11. Choose one reward in total.');
      if(expanded)note+=' '+l('실제 인수 여부에 따라 후속 지원과 지시가 결정됩니다.','Further support depends on what you actually collect.');
      option('regular',l('봉쇄 장비 교체 요청','Request replacements'),
        l('다음 주 지부 지원 물자로 봉쇄 장비 교체분을 우선 배정해 주시기 바랍니다.','I request priority allocation of replacement containment equipment next week.'),
        l('특재사에서 교체 요청을 접수했다.','SDAC received the replacement request.'),l('봉쇄 장비 교체','Containment equipment'));
      option('field',l('긴급 보급 요청','Request urgent supplies'),
        l('현장 보급을 우선하겠습니다. 다음 주 배정 물자 중 필수 소모품을 먼저 보내 주시기 바랍니다.','Field supplies take priority. Please send essential consumables first from next week’s allocation.'),
        l('특재사에서 긴급 보급 요청을 접수했다.','SDAC received the urgent requisition.'),l('긴급 보급 물자','Emergency supplies'));
      option('local',l('근무조 휴식 편성','Arrange crew rest'),
        l('이번에는 외부 지원을 요청하지 않는다. 다음 주 근무표를 조정해 한 조씩 쉬게 한다.','I will rearrange next week’s roster to give each shift a break without outside support.'),
        l('다음 근무표에 첫 휴식조가 지정됐다.','The first shift has been cleared for rest.'),l('요원 휴식 허가','Crew rest'));
    }
    if(day===17){
      source=a.lim?l('임재혁 · 기술관','Lim Jae-hyeok · Technical Officer'):l('기록 대조','Records check');
      text=a.lim?l('“지휘관님, 원본에는 교대 시각과 근무를 마친 시각이 다 있습니다. 요약본에는 앞쪽만 남습니다.”','“Commander, the original has both shift change and actual finishing time. Only the first survives in the summary.”'):
        l('현장 원본에는 교대와 근무 종료 시각이 모두 있다. 자동 요약본에는 교대 시각만 남는다.','The original records both times. The automatic summary retains only the shift change.');
      if(a.first)text+='\n'+l('첫 기록의 두 시각은 19시 40분과 19시 57분이었다.','The first entry reads 19:40 and 19:57.');
      if(expanded)note=l('다음 회신에서 원본 검증과 자료 인계 여부를 결정할 수 있습니다.','The next response may lead to verification and a decision on record custody.');
      if(a.early)text+='\n'+(a.early==='raw'?l('합동상황실에는 민감 정보를 가린 원본을 제출했다.','The joint operations room received a redacted original.'):
        l('지난 합동상황실 질의는 ORACLE을 통해 회신했다.','The previous joint inquiry went through ORACLE.'));
      option('regular',l('정규 양식으로 보고','Use standard form'),
        l('지부 운영 기록은 현행 양식에 따라 보고합니다. 추후 정정이 필요한 경우 제가 사유를 명시하겠습니다.','I am filing under the current reporting standard. I will document the reason for any correction.'),
        l('특재사에서 보고를 접수했다. 접수번호로 정정 사유를 제출할 수 있다.','SDAC issued a reference number for corrections.'));
      option('field',l('원본 대조 결과 첨부','Attach comparison'),
        l('자동 요약에서 실제 근무 종료 시각이 빠지는 것을 확인했습니다. 현장 기록과 대조한 결과를 첨부합니다. 개인 이름은 제외했습니다.','I confirmed that actual finishing times are missing from the automated summary. I attach the comparison with field records, with names removed.'),
        l('특재사에서 다음 보고에도 대조 결과를 첨부해 달라고 요청했다.','SDAC requested the same comparison next time.'));
      option('local',l('지부에서 원본 확인','Verify locally'),
        l('원본을 인수한 당직자에게 확인을 맡겼다. 확인한 범위와 담당 직책을 지휘일지에 남긴다.','I asked the duty officer who took custody of the original to verify it. The branch log will record the scope and the officer’s role.'),
        l('당직자가 원본 옆에 확인한 범위와 직책을 적었다.','The duty officer recorded the scope of the check and signed by role.'));
    }
    if(day===24){
      source=a.sent?l('특재사 · 확인 요청','SDAC · Clarification'):l('지부 내부 검토','Branch review');
      text=a.sent?l('“자동 요약과 현장 기록이 다를 경우, 지부에서 어느 쪽을 최종 보고로 인정하는지 회신 바랍니다.”','“When automated summaries and field records differ, which does your branch consider final?”'):
        l('자동 요약과 현장 기록이 다를 때 어느 쪽을 지부의 공식 기록으로 남길지 정해야 한다.','I need to decide which record stands when the field account and the automated summary disagree.');
      if(a.seo)memo=l('서하은 “지휘관님, 인계가 끝날 때까지 남은 사람들은 그 시간도 근무로 인정받을 수 있습니까?”','Seo Hae-eun · “Commander, does the time people stay to finish handing over count as work?”');
      if(a.gov)memo+=(memo?'\n':'')+l('지부 메모 · ','Branch note · ')+govLine(a.gov);
      if(expanded){
        note=l('선택한 기준과 확인된 자료는 이후 조사·비상 인계 협의에 반영됩니다.','The chosen standard and verified records inform later inquiries and contingency handover planning.');
        if(a.verified)memo+=(memo?'\n':'')+l('지부에서 현장 원본과 통신 수신 기록의 출처를 확인했습니다.','The sources of the field originals and communications records have been verified.');
      }
      var local=to==='in';
      option('sign',l('현장 기록에 직접 서명','Sign the field record'),
        local?l('현장 기록을 기준으로 한다. 인계가 끝날 때까지 기다린 시간도 근무다. 최종 확인은 내가 맡는다.','Use the field record. Waiting for handover counts as work. I will sign off personally.'):
          (a.sent?l('기존 보고 기준을 정정합니다. ','I am correcting our previous reporting standard. '):'')+
          l('실제 근무가 끝난 시각을 기준으로 보고하겠습니다. 자동 요약과 다른 부분은 제가 직접 확인하고 서명하겠습니다.','I will report actual finishing times. I will personally verify and sign any discrepancy with the automated summary.'),
        local?l('지휘일지에 내 이름을 썼다. 이중철.','I signed the command log. Lee Jung-cheol.'):
          a.sent?l('특재사에서 정정 보고를 접수했다. 이전 제출본도 남았다.','SDAC accepted the correction and retained the previous submission.'):l('특재사에서 지휘관 서명본을 접수했다.','SDAC received the signed report.'),
        l('지휘관이 최종 판단합니다.','The final call is yours.'));
      option('auto',l('자동 요약 승인','Approve summary'),
        local?l('이후 지부의 공식 기록에는 ORACLE이 집계한 교대 시각을 적용한다.','Use ORACLE’s shift timestamps for the official branch record.'):
          l('ORACLE 자동 요약을 지부의 최종 보고로 승인합니다. 근무 시간은 시스템에 등록된 교대 시각을 기준으로 산정하겠습니다.','I approve ORACLE’s summary as the final branch report. Duty hours will follow the shift timestamps in the system.'),
        l('최종 확인란에 ORACLE이 집계한 시각이 들어갔다.','ORACLE’s timestamp appeared in the final approval field.'),
        l('이후 대조는 자동 요약을 기준으로 합니다.','Future checks use the automatic summary.'));
    }
    if(day===31&&expanded){
      source=l('특재사 · 비상 운용 현황','SDAC · Contingency status');
      lead=assessment(a);
      text=l('“현재 지부 운용 현황과 비상 지원 소요를 알려 주십시오. 확보된 인계 자료가 있으면 함께 회신 바랍니다.”',
        '“Provide the branch’s current operating status and contingency support requirements. Include any verified handover material.”');
      if(a.supportReady)text+='\n'+l('앞서 확인한 인계 또는 조사 자료를 이번 지원 신청에 인용할 수 있다.',
        'Previously verified handover or inquiry material is available to support this request.');
      note=a.supportReady?l('추가 지원은 신청 내용과 실제 확인 자료를 바탕으로 심사합니다.','Additional support is reviewed against the request and verified information.'):
        l('인수 접점이나 인계 자료가 확인되지 않았다면 추가 지원 심사가 보류될 수 있습니다.','Additional support may be held for review if rendezvous or handover information remains unverified.');
      option('regular',l('정규 운용현황 보고','Send routine operational status'),
        lead+'\n\n'+l('기존 공급 일정과 연락 체계를 유지하겠습니다. 중대한 상황 변화가 있으면 즉시 추가 보고하겠습니다.',
          'I will maintain existing supply and communications schedules. Any major change will be reported immediately.'),
        l('특재사에서 운용현황을 접수했다.','SDAC received the operating status.'));
      option('field',l('비상 지원 소요 보고','Request contingency support'),
        lead+'\n\n'+(a.supportReady?l('앞서 확인한 인계 및 지원 협의 자료를 참고해 비상 물자 또는 인원 인계 지원을 요청합니다.',
          'With reference to the previously verified handover and support material, I request emergency supplies or personnel handover assistance.'):
          l('비상 운용을 위한 추가 물자 또는 인원 지원을 요청합니다. 인수 접점과 인계 자료의 확인 가능 범위는 추가 회신하겠습니다.',
            'I request contingency supplies or personnel assistance. I will follow up with the confirmed status of the rendezvous and handover records.')),
        l('특재사가 지원 소요를 접수했다. 배정은 회신에서 확정된다.','SDAC received the support request. Allocation awaits the response.'));
      option('local',l('지부 기록에 보관','File status locally'),
        l('현 운용 상태와 인계 준비 사항을 지휘일지에 남긴다.','Keep the current operating status and handover readiness in the command log.'),
        l('지부에 운영 현황을 보관했다.','The operating status was filed locally.'));
    }else if(day===31){
      source=a.last==='out'?l('특재사 · 접수본','SDAC · File copy'):l('지휘관실','Command office');
      text=a.last==='in'?l('지난번 지부에 남긴 기록을 다시 펼쳤다. 여백에 다음 근무조의 글씨가 보인다.','I reopened the branch record. The next shift has written in the margin.'):
        a.sent?l('특재사에서 접수본을 보내왔다. 지휘관 확인란을 따라 종이가 접혀 있다.','SDAC returned a file copy. The fold runs across the approval field.'):
        l('이번 주 지부 상황을 보고하거나 지휘일지에만 남길 수 있다.','I can send this week’s status to Command or record it locally.');
      if(!a.last)option('regular',l('지부 상황 보고','Send branch status'),assessment(a),l('특재사에서 상황보고를 접수했다.','SDAC received the situation report.'));
      option('local',a.last?l('사본 보관','File the copy'):l('지휘일지 작성','Write a log entry'),
        a.last?l('오늘 날짜로 사본을 지휘일지에 첨부한다.','I am attaching this copy to today’s command log.'):l('오늘 확인한 지부 상황을 지휘일지에 남긴다.','I am recording today’s assessment in the command log.'),
        l('지휘일지에 오늘 날짜를 적었다.','I dated the command log.'));
    }
    return {source:source,text:text,rows:rows,note:note,lead:lead,memo:memo};
  }
  // Read-only reconstruction of reports filed before format 2. Never used for new drafts.
  function archive499(day,a,to){
    var text,rows=[];
    function option(k,ko,eng,rko,ren,hint){
      rows.push({key:k,to:to||(k==='local'?'in':'out'),label:l(ko,eng),reply:l(rko,ren),hint:hint});
    }
    if(day===3){
      text=l('[ORACLE] 편성 인원 일치. 교대 완료 19:40.\n인계장 맨 아래, 다음 조가 서명한 시각은 19:57이다.','[ORACLE] All staff accounted for. Shift ended at 19:40.\nAt the foot of the ledger, the next shift signed at 19:57.');
      text+='\n\n'+(!a.seo?l('[양식] 인계 종료 시각 입력란 없음.','[FORM] No field for completion time.'):
        a.seo==='low'?l('서하은 “두 시각 모두 확인됐습니다.”','Seo Hae-eun · “Both times verified.”'):
        a.seo==='bond'?l('서하은 “제가 19시 40분에 퇴근한 걸로 돼 있습니다. 방금까지 여기 있었는데요.”','Seo Hae-eun · “It says I left at 19:40. I was here a moment ago.”'):
        l('서하은 “교대표는 맞습니다. 두 번째 시각을 적을 칸이 없습니다.”','Seo Hae-eun · “The roster is correct, Commander. There’s no box for the second time.”'));
      option('regular','편성 인원 이상 없음.','Submit staffing summary.',
        '접수 도장이 19:40 옆에 찍힌다. 그 밑에 연필로 쓴 19:57이 남았다.','A receipt stamp lands beside 19:40. Under it, 19:57 remains in pencil.');
      option('field','인계 종료 19:57. 대기 17분.','Attach the 17-minute wait. Handover ended at 19:57.',
        a.seo&&a.seo!=='low'?'서하은이 이름을 가리고 시각만 남긴다. “사유를 물어오면 제가 정리하겠습니다.”':'이름을 가리고 두 시각만 남겼다.',
        a.seo&&a.seo!=='low'?'Seo hides the names. “I’ll write up the reason if they ask.”':'Names removed. Both times attached.');
      option('local','다음 조에 인계장을 넘겨.','Leave the ledger for the next shift.',
        a.kang?'강도윤이 새 칸을 긋는다. “그럼 제가 마지막에 나간 시각부터 쓰겠습니다.”':'다음 근무조에 인계장을 넘겼다.',
        a.kang?'Kang rules a new column. “Then I’ll start by writing down when I actually left.”':'Ledger handed to the next shift.');
    }
    if(day===10){
      text=a.first==='regular'?l('“정상 교대 지부로 분류되어 있습니다. 정기 교체 물자를 신청하시겠습니까?”','“Your shifts are on schedule. Request replacement equipment?”'):
        a.first==='field'?l('“19시 40분부터 57분까지, 인계가 끝나지 않은 사유를 알려 주십시오.”','“What held up the handover from 19:40 to 19:57?”'):
        a.first==='local'?(a.kang?l('“지난주에 그어 놓은 칸, 벌써 한 장 다 썼습니다.” 강도윤이 인계장을 뒤집는다.','“We filled a page in that new column already.” Kang turns the ledger over.'):l('지난주 추가한 인계란이 한 장 가득 찼다.','The new column is full.')):
        l('다음 주 운영 소요를 받습니다. 지부에서 우선순위를 지정하십시오.','Specify your branch’s operating priorities for next week.');
      text+='\n\n'+l('DAY 11 보상 후보에 반영됩니다. 전체 중 한 장만 수령합니다.','Your pick joins the DAY 11 offers. You may take one reward in total.');
      option('regular','정규 교체 신청서를 제출한다','Request a scheduled replacement','봉쇄 장비 교체 신청이 접수됐다.','Replacement equipment requested.',l('봉쇄 장비 교체','Containment equipment'));
      option('field','현장 소요를 붙여 보급을 청한다','Attach the field requisition','사령부가 현장 소요를 접수했다.','Command accepted the requisition.',l('긴급 보급 물자','Emergency supplies'));
      option('local','외부 신청 없이 교대표를 다시 짠다','Rework the shifts internally','교대표에 한 조가 쉴 자리를 비웠다.','One shift has been cleared for rest.',l('요원 휴식 허가','Crew rest'));
    }
    if(day===17){
      text=a.first?l('그날의 두 시각을 다시 띄웠다. 19:40, 19:57.','I pulled up the two times again. 19:40 and 19:57.'):
        l('오늘 인계장에는 서로 다른 시각이 나란히 찍혀 있다.','Today’s ledger has two different timestamps side by side.');
      text+='\n\n'+(a.lim?l('임재혁 “왼쪽은 근무가 끝난 때고, 오른쪽은 실제로 인계가 끝난 때입니다.”\n“둘 다 남나?”\n“하나만 고르면 나머지는 제가 찾아 드려야 합니다.”','Lim Jae-hyeok · “End of shift on the left. Actual handover on the right.”\n“Do we keep both?”\n“Pick one, and I’ll have to dig up the other for you.”'):
        l('근무 종료와 인계 종료. 한 칸만 저장하면 나머지는 원본에서 찾아야 한다.','Shift end and handover. Save only one and we’ll need the original for the other.'));
      if(a.early)text+='\n\n'+(a.early==='raw'?l('지난 합동상황실 질의에는 가린 원본을 보냈다.','We sent a redacted original to the joint operations room.'):
        l('지난 합동상황실 질의는 ORACLE을 통해 회신했다.','We replied to the joint operations room through ORACLE.'));
      option('regular','정규 양식을 제출한다','Submit the standard form','접수번호 아래에 정정 사유란이 열렸다.','A correction field opened under the receipt number.');
      option('field','두 시각을 대조표에 남긴다','Attach both times without names','사령부가 다음에도 두 시각을 함께 확인해 달라고 했다.','Command asks for both timestamps next time.');
      option('local','당직자에게 먼저 확인한다','Check with the duty officer first','당직자가 원본 옆에 직책만 적었다.','The duty officer signed by role only.');
    }
    if(day===24){
      text=a.sent?l('[특재사] 지부 제출본의 작성자와 최종 확인자가 다릅니다. 누구의 판단을 기준으로 남기시겠습니까?','[SDAC] The author and signatory differ. Whose judgment stands?'):
        a.last?l('인계장을 펼치자 다음 조가 남긴 질문이 보인다. “기다린 시간도 근무로 칩니까?”','A question from the next shift sits in the margin. “Does waiting count as work?”'):
          l('이번 주 인계 요약에 적용할 기준을 골라 주십시오.','Choose the standard for this week’s handover.');
      if(a.sent&&a.seo)text+='\n\n'+l('서하은 “아래쪽에 있는 게 지휘관님 이름입니다. 위쪽은 빈칸이고요.”','Seo Hae-eun · “Your name is at the bottom, Commander. The top is blank.”');
      if(a.gov)text+='\n\n'+l('[지부 메모] ','[Branch note] ')+govLine(a.gov);
      var local=to==='in';
      option('sign',local?'지부 인계장에 직접 답을 적는다':a.sent?'정정본에 내 이름으로 서명한다':'이번 주 현장 의견에 서명한다',
        local?'Answer in the branch ledger':a.sent?'Sign a correction':'Sign the field account',
        local?'“기다린 시간도 근무다.” 내 이름을 그 아래에 적었다.':a.sent?'정정본이 접수됐다. 이전 제출본의 시각도 남았다.':'이번 주 현장 의견이 접수됐다.',
        local?'“Waiting counts as work.” I signed below.':a.sent?'Correction received. The old timestamp remains.':'Field opinion received.',
        l('지휘관 판단으로 정정합니다.','Your judgment overrides the summary.'));
      option('auto',local?'자동 정리본을 인계장에 붙인다':'ORACLE 요약으로 확정 회신한다',local?'File the automatic summary':'Confirm the ORACLE summary',
        '확인란에 ORACLE 분류가 들어갔다.','ORACLE filled the approval field.',l('이후 대조는 자동 요약을 기준으로 합니다.','Future checks will use the automatic summary.'));
    }
    if(day===31){
      text=a.last==='in'?l('지난번 덮어 둔 인계장이 돌아왔다. 다음 조의 글씨가 한 줄 늘었다.','The ledger came back. The next shift added a line.'):
        a.sent?l('특재사 접수본이 돌아왔다. 내 이름 위로 접힌 자국이 있다.','My copy came back from SDAC, folded just above my name.'):
        l('이번 주 단문 보고 창이 열렸다.','The weekly short report is open.');
      if(!a.last)option('regular','평시 단문 보고를 보낸다','Send routine status','단문 보고가 접수됐다.','Status received.');
      option('local',a.last?'사본을 지부에 보관한다':'지부에만 일지를 남긴다',a.last?'File the copy locally':'Leave a local note','인계철에 오늘 날짜를 붙였다.','I dated the file.');
    }
    return {text:text,rows:rows};
  }
  function govLine(gov){
    return gov==='attached'?l('합동상황실 제출본에 검토 근거를 붙였다.','Review attached to the joint response.'):
      l('합동상황실 질의 때 검토했으나 첨부하지 않았다.','Reviewed but omitted from the joint response.');
  }
  function file(sd,day,key,to,logs,trust,stats,today,reason){
    sd=sd||{};
    var previous=sd[day],sendDraft=!!(today!=null&&previous&&previous.to==='in'&&previous.submittedDay&&to==='out');
    if(days.indexOf(day)<0||previous&&!sendDraft||(to!=='out'&&to!=='in'))return null;
    if(today!=null&&(!SDACMail.canFile(sd,day,today)||(to==='out'&&today-day>=3&&!SDACMail.reasonValid(reason))))return null;
    var a=snapshot(day,sd,logs,trust,stats);
    var valid=content(day,a,day===24?to:null).rows.some(function(o){return o.key===key&&o.to===to});
    if(!valid)return null;
    var next=Object.assign({},sd);
    next[day]={key:key,to:to,context:a,format:3};
    if(today!=null){
      next[day].submittedDay=today;
      if(to==='out'&&today-day>=3)next[day].delayReason=reason;
      if(sendDraft)next[day].localDraft=previous;
      var cycle=SDACOps.cycle(sd,day);
      if(cycle&&!cycle.reply&&today>day&&to==='out')next=Object.assign({},next,{cycles:Object.assign({},sd.cycles,{[day]:Object.assign({},cycle,{status:'late-filed'})})});
    }
    return {state:next,delta:day===24?(key==='sign'?-2:2)-(sendDraft?(previous.key==='sign'?-2:2):0):0};
  }
  function review(sd,logs){
    if(!sd||!sd[17]||sd.gov)return null;
    switch(sd[17].key){
      case 'regular':return [l('정정 양식 확인','Check the correction form'),present('haeun',logs)?
        l('서하은 “처음 올린 문장을 지우지는 못합니다. 밑에 지휘관님 이름으로 한 줄 더 쓸 수 있습니다.”','Seo Hae-eun · “We can add a line in your name below the original.”'):
        l('원문 보존. 지휘관 서명으로 한 줄 추가 가능.','Original retained. One signed line may be added.')];
      case 'field':return [l('기존 대조표 인용','Cite the comparison sheet'),present('jaehyuk',logs)?
        l('임재혁 “지난번엔 두 시각이 모두 있었죠. 여기선 요약을 거치면서 한 줄이 빠졌습니다.”','Lim Jae-hyeok · “Both times were there last time. The summary here dropped a line.”'):
        l('기존 대조표와 달리 이번 요약에는 한 줄이 빠져 있다.','This summary is missing one line.')];
      case 'local':return [l('당직자 확인','Ask the duty officer'),l('“제가 확인한 건 화면이 아니라, 그날 인계받은 원본입니다.” 기록에는 직책만 남는다.','“I checked the original handed to me that day.” Only the job title remains.')];
    }
    return null;
  }
  function reportEnding(id,lines,sd){
    if(typeof SDACOps!=='undefined'){var extended=SDACOps.endingLines(id,lines,sd);if(extended!==lines)return extended;}
    var f=sd&&sd[24],line;
    if(!f)return lines;
    var signed=f.key==='sign',out=f.to==='out',prior=f.context&&f.context.sent;
    if(id==='A'&&!signed)line=l('지휘관 확인란이 회색으로 바뀐다. 내가 마지막으로 승인한 문장이 새 보고서 첫 줄에 이미 적혀 있다.','The approval box fades to grey. My last approved sentence is already at the top of the next report.');
    if(id==='B'&&signed&&out&&prior)line=l('[특재사] “이전 제출본도 보존해 주십시오.” 나는 처음으로, 내 판단이 틀렸다는 증거까지 지우지 않기로 했다.','[SDAC] “Keep the previous version too.” For once, I keep the evidence that I was wrong.');
    if(id==='D'&&signed&&!out)line=l('지휘일지에는 떠나는 시각도 행선지도 없었다. ‘다음 사람이 물으면’ 아래에, 내 필체로 한 줄이 있었다. ‘기다린 시간도 근무다.’','No departure time. No destination. Under “If the next person asks,” one line in my own hand. “Waiting counts as work.”');
    if(id==='D'&&signed&&out&&prior&&sd[3]&&sd[3].key==='field')line=l('새벽 네 시, 접수증을 접어 주머니에 넣는다. 그 종이에 적힌 건 그날의 열일곱 분뿐이다.','At four in the morning I pocket the folded receipt. All it records is those seventeen minutes.');
    return line?lines.concat(['',line]):lines;
  }
  function ending(id,lines,sd,run){
    var base=reportEnding(id,lines,sd);
    return SDACOps.incomingEnding(id,base,sd,run);
  }
  return {days:days,l:l,eligible:eligible,cardCopy:cardCopy,result:result,decided:decided,contact:contact,conversation:conversation,
    reserved:reserved,offer:offer,snapshot:snapshot,title:title,code:code,recipient:recipient,content:content,archive499:archive499,govLine:govLine,
    file:file,review:review,ending:ending};
})();

function SDACReview(p){
  var check=SDAC.review(p.sdac,p.logs),l=SDAC.l;
  if(!check)return null;
  function stop(e){e.stopPropagation()}
  return h('div',{className:'sd-check',onMouseDown:stop,onTouchStart:stop,onTouchEnd:stop,onClick:stop},
    p.sdac.reviewed?h('div',{role:'status'},check[1],h('small',null,l('좌 · 근거 첨부　/　우 · 첨부 안 함','Left · Attach   /   Right · Omit'))):
      h('button',{type:'button',onClick:p.onReview},l('검토','Review')+'  /  '+check[0]+'  ↗'));
}

// Only the signed text is addressed to Command. Briefing notes, choices and replies stay local.
function SDACAddress(p){
  var l=SDAC.l,local=p.to==='in';
  return h('dl',{className:'sd-address'},
    h('dt',null,local?l('작성','Author'):l('발신','From')),
    h('dd',null,l('KR-INIT-001 지휘관 이중철','Lee Jung-cheol, KR-INIT-001 Commander')),
    h('dt',null,local?l('보관','File'):l('수신','To')),
    h('dd',null,local?l('지휘관실 · 특재사 미송신','Command log · Not sent to SDAC'):l('특재사','SDAC')));
}
function SDACReceipt(p){
  var sd=p.sdac,day=p.day,f=sd[day],l=SDAC.l;
  var legacy=f.format!==2&&f.format!==3,c=(legacy?SDAC.archive499:SDAC.content)(day,f.context||{},f.to,f.format);
  var r=c.rows.find(function(o){return o.key===f.key});
  if(!r)return null;
  var reserve=day===10&&SDAC.reserved({10:f},11),local=f.to==='in';
  return h('article',{className:'sd-slip','data-state':'success'},
    h('div',{className:'sd-outcome'},h('span',null,SDAC.code(day)),
      h('span',{role:'status'},local?l('지부 보관 완료','Filed locally'):l('특재사 송신 완료','Sent to SDAC'))),
    h('h3',null,SDAC.title(day)),
    legacy?h(React.Fragment,null,
      h('small',null,l('이전 기록','Earlier entry')),h('strong',null,r.label),
      h('details',null,h('summary',null,l('당시 상황 보기','View original briefing')),h('p',null,c.text))):
      h(React.Fragment,null,h(SDACAddress,{to:f.to}),h('p',{className:'sd-body'},r.message)),
    f.submittedDay&&h('p',{className:'sd-mail-meta'},l('처리일','Filed')+' DAY '+f.submittedDay+(f.submittedDay>day?' · '+SDACMail.labelDelay(f.submittedDay-day,getLocale()==='en'):'')),
    f.delayReason&&h('p',{className:'sd-body'},SDACMail.reasonText(f.delayReason,getLocale()==='en')),
    f.localDraft&&h('details',null,h('summary',null,l('이전 지부 보관본','Previous locally filed draft')+' · DAY '+f.localDraft.submittedDay),
      (function(){var draft=SDAC.content(day,f.localDraft.context||{},'in',f.localDraft.format).rows.find(function(o){return o.key===f.localDraft.key});return draft&&h('p',{className:'sd-body'},draft.message)})()),
    h('div',{className:'sd-response'},h('small',null,l('처리 결과','Outcome')),h('p',null,f.to==='out'&&f.submittedDay>day?
      l('지연 보고를 송신했다. 추가 지원은 특재사 회신을 기다려야 한다.','The late report was transmitted. Further support is subject to SDAC’s response.'):r.reply)),
    reserve&&h('small',null,reserve+' · '+r.hint+' / '+(!sd.picked?l('배정 대기','Pending'):sd.picked===reserve?l('수령 완료','Collected'):l('미수령 · 선택 ','Passed · Chose ')+sd.picked)),
    day===17&&sd.reviewed&&h('small',null,sd.gov?'DAY '+sd.govDay+' · '+SDAC.govLine(sd.gov):l('질의 검토 중','Review in progress')),
    h(SDACFollowupStatus,{sdac:sd,day:day,scheduled:f.format===3}));
}
function SDACFollowupStatus(p){
  var l=SDAC.l,rows=SDACOps.reportStatus(p.sdac,p.day);
  if(!rows&&p.scheduled){var report=p.sdac&&p.sdac[p.day];rows=[report&&report.submittedDay>p.day?l('지연 보고 접수 · 특재사 회신 대기','Late report filed · Awaiting SDAC response'):l('후속 회신 예정 · DAY ','Response scheduled · DAY ')+(p.day===10?12:p.day+1)];}
  if(!rows||!rows.length)return null;
  return h('div',{className:'sd-response sd-followup-status'},
    h('small',null,l('회신 및 이행 기록','Response and action record')),
    h('ul',{className:'sd-followup-results'},rows.map(function(row,i){return h('li',{key:i},row)})));
}

function SDACIncomingDocument(p){
  var row=p.record,l=SDAC.l,en=getLocale()==='en',view=SDACOps.incomingView(row,en);
  var reactions=SDACOps.incomingReactions(row,en);
  if(!view)return null;
  return h('article',{className:'sd-slip sd-incoming-document'},
    !p.inside&&h('div',{className:'sd-outcome'},h('span',null,row.id),
      h('span',null,row.readDay?l('열람 완료','Read'):l('미열람','Unread'))),
    !p.hideTitle&&h('h3',null,view.title),
    p.inside&&!p.hideTitle&&h('p',{className:'sd-mail-meta'},l('수신','Received')+' DAY '+row.day+' · '+row.id),
    h('dl',{className:'sd-address'},
      h('dt',null,l('발신','From')),h('dd',null,view.from),
      h('dt',null,l('수신','To')),h('dd',null,l('KR-INIT-001 지휘관 이중철','Lee Jung-cheol, KR-INIT-001 Commander')),
      h('dt',null,l('관련 기록','Reference')),
      h('dd',null,view.reference+(row.sourceDay?' · DAY '+row.sourceDay:'')),
      h('dt',null,l('원문 수신 권한','Original circulation')),h('dd',null,l('지휘관 한정','Commander only')),
      row.decision==='shared'&&h(React.Fragment,null,h('dt',null,l('공개 대상','Disclosed to')),h('dd',null,reactions.map(function(r){return r.name}).join(', ')))),
    h('small',null,l('수신 전문','Received dispatch')),
    h('p',{className:'sd-body'},view.body),
    view.request&&h('div',{className:'sd-request'},h('small',null,l('요청 사항','Requested information')),h('p',null,view.request)),
    h('div',{className:'sd-response'},h('small',null,l('이중철','Lee Jung-cheol')),h('p',null,view.thought)),
    row.decision==='private'&&h('div',{className:'sd-disposition-status'},l('지휘관 보관 · DAY ','Retained in command · DAY ')+row.decisionDay),
    row.reply&&h('div',{className:'sd-disposition-status','data-mail-reply':'true'},h('small',null,(row.reply==='send'?l('특재사 회신 작성·송신 · DAY ','Interim reply sent · DAY '):l('회신 보류 · DAY ','Reply deferred · DAY '))+row.replyDay),
      row.reply==='send'&&h('p',null,row.mailReply?SDACMail.outgoing(row,en):view.replyText),
      row.reply==='send'&&row.mailReply&&h('small',null,SDACMail.delay(row,row.replyDay)?SDACMail.labelDelay(SDACMail.delay(row,row.replyDay),en):l('기한 내 회신','Replied on time')),
      row.deferDay&&row.reply==='send'&&h('small',null,l('이전 회신 보류 · DAY ','Previously deferred · DAY ')+row.deferDay)),
    row.decision==='shared'&&h('section',{className:'sd-disposition-status'},
      h('small',null,l('공개 및 협의 기록','Disclosure and briefing history')),
      reactions.map(function(r){
        var choice=r.discussion&&SDACMail.briefingView(row,r.key,r.discussion.act,r.discussion.tier,en).choices.find(function(c){return c.key===r.discussion.choice});
        return h('details',{className:'sd-officer-reaction',key:r.key},h('summary',null,r.name+' · DAY '+r.sharedDay+(r.discussion?' · '+l('협의 완료','Briefed'):'')),h('p',null,r.text),
          choice&&h(React.Fragment,null,h('small',null,l('이중철','Lee Jung-cheol')),h('p',null,choice.label),h('small',null,r.name),h('p',null,choice.reply)),
          r.discussion&&h('small',null,l('협의 완료 · DAY ','Briefing complete · DAY ')+r.discussion.day));
      })));

}
function SDACIncomingPanel(p){
  var l=SDAC.l,row=p.record,en=getLocale()==='en',view=SDACOps.incomingView(row,en);
  var id=SDACOps.incomingKey(row),rows=p.rows||[];
  if(!rows.some(function(r){return SDACOps.incomingKey(r)===id}))rows=[row].concat(rows);
  var ref=React.useRef(null),error=useState(false);
  useEffect(function(){error[1](false)},[id]);
  useEffect(function(){
    var opener=document.activeElement;
    if(ref.current)ref.current.focus({preventScroll:true});
    return function(){
      var next=document.querySelector('.sd-incoming-open');
      if(!next&&opener&&opener!==document.body&&opener.isConnected)next=opener;
      if(!next)next=document.querySelector('.evening-evidence-open,.screen .btn');
      if(next&&next.focus)next.focus({preventScroll:true});
    };
  },[]);
  function key(e){
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();p.onClose();return}
    if(e.key==='Tab'&&ref.current){
      var buttons=ref.current.querySelectorAll('button:enabled,select:enabled'),first=buttons[0],last=buttons[buttons.length-1];
      if(e.shiftKey&&(document.activeElement===first||document.activeElement===ref.current)){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  }
  function acknowledge(){
    if(row.readDay){p.onClose();return}
    if(p.onRead&&p.onRead(id)){p.onClose();return}
    error[1](true);
  }
  function decide(mode){
    if(p.onDecision&&p.onDecision(id,mode)){error[1](false);return}
    error[1](true);
  }
  function reply(mode){
    if(p.onReply&&p.onReply(id,mode)){error[1](false);return}
    error[1](true);
  }
  if(!view)return null;
  return h('div',{className:'sd-overlay',onClick:p.onClose},
    h('section',{className:'sd-panel sd-incoming-panel',role:'dialog','aria-modal':true,'aria-label':view.title,
      tabIndex:-1,ref:ref,onKeyDown:key,onClick:function(e){e.stopPropagation()}},
      h('header',null,h('span',null,'DAY '+String(row.day).padStart(2,'0')+'　/　'+row.id),
        h('button',{className:'sd-x',type:'button',onClick:p.onClose,'aria-label':l('닫기','Close')},'×')),
      rows.length>1&&p.onSelect&&h('label',{className:'sd-incoming-picker'},
        h('span',null,l('전문 선택','Select dispatch')),
        h('select',{value:id,onChange:function(e){p.onSelect(e.target.value)}},rows.map(function(r){
          var value=SDACOps.incomingKey(r),copy=SDACOps.incomingView(r,en);
          var status=!r.readDay?l('미열람','Unread'):SDACOps.pendingIncoming(r)?l('처리 대기','Pending'):l('처리 완료','Complete');
          return h('option',{key:value,value:value},'DAY '+r.day+' · '+status+' · '+copy.title);
        }))),
      h(SDACIncomingDocument,{record:row,inside:true}),
      p.onDecision&&row.decision!=='shared'&&h('section',{className:'sd-incoming-actions','aria-label':l('공유 범위 결정','Decide circulation')},
        h('h3',null,l('공유 범위','Circulation')),
        h('p',null,l('제한 전문의 핵심 내용만 현재 근무 중인 간부진에게 전달할 수 있습니다.','You may brief the serving officers on the key points of this restricted dispatch.')),
        h('button',{type:'button',className:'sd-opt sd-share-incoming',disabled:!p.canShare,onClick:function(){decide('share')}},l('간부진에게 요지 공유','Brief the officers')),
        !row.decision&&h('button',{type:'button',className:'sd-opt sd-hold-incoming',onClick:function(){decide('hold')}},l('지휘관 보관','Retain in command')),
        !p.canShare&&h('p',null,l('현재 공유할 수 있는 간부가 없습니다.','No officers are available for a briefing.'))),
      p.onReply&&view.request&&!row.reply&&h('section',{className:'sd-incoming-actions','aria-label':l('요청에 대한 회신','Reply to inquiry')},
        h('h3',null,l('회신 여부','Interim reply')),
        h('p',null,l('확인된 자료만 별도 회신하거나 판단을 보류할 수 있습니다.','Reply with verified information or defer the response.')),
        h('button',{type:'button',className:'sd-opt sd-send-incoming',onClick:function(){reply('send')}},l('확인된 현황을 회신한다','Send verified status')),
        h('button',{type:'button',className:'sd-opt sd-defer-incoming',onClick:function(){reply('defer')}},l('회신을 보류한다','Defer reply'))),
      error[0]&&h('p',{className:'sd-error',role:'alert'},l('처리 상태를 저장하지 못했습니다. 다시 시도해 주세요.','Could not save the action. Please try again.')),
      h('button',{type:'button',className:'sd-apply sd-read-incoming',onClick:acknowledge},row.readDay?l('닫기','Close'):l('열람 완료','Mark as read'))));
}

function SDACRecords(p){
  var sd=p.sdac||{},l=SDAC.l,inbox=SDACOps.incoming(sd).slice().reverse();
  var reports=SDAC.days.slice().reverse().map(function(d){
    if(sd[d])return h(SDACReceipt,{key:d,day:d,sdac:sd});
    var c=SDACOps.cycle(sd,d);
    if(!c)return null;
    return h('article',{className:'sd-slip',key:d,'data-state':c.corrected?'success':'pending'},
      h('div',{className:'sd-outcome'},h('span',null,SDAC.code(d)),
        h('span',{role:'status'},c.corrected?l('보완 회신 완료','Supplementary reply sent'):l('지정일 미보고','No report on scheduled date'))),
      h('h3',null,SDAC.title(d)),
      h(SDACFollowupStatus,{sdac:sd,day:d}));
  });
  var hasReports=reports.some(Boolean);
  return h('div',{className:'sd-records'},
    inbox.length>0&&h('h3',{className:'sd-record-heading'},l('수신 전문','Received dispatches')),
    inbox.map(function(row){
      var view=SDACOps.incomingView(row,getLocale()==='en');
      return h('details',{className:'sd-slip sd-incoming-record',key:SDACOps.incomingKey(row)},
        h('summary',null,h('span',null,'DAY '+String(row.day).padStart(2,'0')+' · '+view.title),
          h('small',null,!row.readDay?l('미열람','Unread'):row.decision==='shared'?l('열람 · 공유','Read · Shared'):row.decision==='private'?l('열람 · 지휘관 보관','Read · Retained'):l('열람 완료','Read'))),
        h(SDACIncomingDocument,{record:row,inside:true,hideTitle:true}),
        !row.readDay&&p.onReadIncoming&&h('button',{className:'btn sd-read-log',type:'button',
          onClick:function(){p.onReadIncoming(SDACOps.incomingKey(row))}},l('열람 완료','Mark as read')));
    }),
    inbox.length>0&&hasReports&&h('h3',{className:'sd-record-heading'},l('정기보고 및 회신','Filed reports and responses')),
    reports,
    !inbox.length&&!hasReports&&h('p',{className:'vw-note'},l('아직 특재사 통신 기록이 없습니다.','No SDAC correspondence has been filed yet.')));
}

function SDACPanel(p){
  var d=p.reportDay||p.day-1,l=SDAC.l,sd=p.sdac||{},saved=sd[d],today=p.today||d,overdue=today-d>=3;
  var compose=useState(false),f=compose[0]&&saved&&saved.to==='in'?null:saved;
  var a=SDAC.snapshot(d,sd,p.logs,p.trust,p.stats);
  var dest=useState(a.last||'out'),pick=useState(null),ref=React.useRef(null),reason=useState('');
  var c=SDAC.content(d,a,d===24?(compose[0]?'out':dest[0]):null);
  if(compose[0])c=Object.assign({},c,{rows:c.rows.filter(function(row){return row.to==='out'})});
  var choice=c.rows.find(function(row){return row.key===pick[0]});
  var phase=useState('ready'),busy=phase[0]==='loading',error=phase[0]==='error';
  var locked=React.useRef(false),returnTo=React.useRef(null);
  useEffect(function(){
    var before=document.activeElement;
    return function(){
      var button=document.querySelector('.sd-open')||before;
      if(button&&button.focus)button.focus({preventScroll:true});
    };
  },[]);
  useEffect(function(){
    var panel=ref.current;
    panel.scrollTop=0;
    // Keep focus off the submit action until the commander has read the draft.
    var el=returnTo.current&&!choice&&!f&&panel.querySelector('[data-report="'+returnTo.current+'"]');
    if(!el)el=panel.querySelector(f?'.sd-back':choice?'.sd-confirm':'.sd-dest [aria-pressed=true],.sd-opt');
    (el||panel).focus({preventScroll:true});
  },[f,pick[0]]);
  function back(){
    if(busy&&!f)return;
    if(choice&&!f){pick[1](null);phase[1]('ready')}
    else if(compose[0]&&!f){compose[1](false);phase[1]('ready')}
    else p.onClose();
  }
  function key(e){
    e.stopPropagation();
    if(e.key==='Escape'){e.preventDefault();back()}
    if(e.key==='Tab'){
      var b=ref.current.querySelectorAll('button:enabled,select:enabled,summary'),first=b[0],last=b[b.length-1];
      if(!first){e.preventDefault();return}
      if(e.shiftKey&&(document.activeElement===first||document.activeElement===ref.current)){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  }
  function confirm(){
    if(!choice||f||locked.current)return;
    locked.current=true;
    phase[1]('loading');
    try{
      if(p.onReport(d,choice.key,choice.to,reason[0]))return;
    }catch(err){
      console.error('SDAC',err);
    }finally{
      locked.current=false;
    }
    phase[1]('error');
  }
  var separate=d===24&&!compose[0],onlyLocal=c.rows.every(function(row){return row.to==='in'});
  var currentTo=choice?choice.to:(onlyLocal?'in':'out');
  return h('div',{className:'sd-overlay',onClick:p.onClose},
    h('section',{className:'sd-panel',role:'dialog','aria-modal':true,'aria-label':SDAC.title(d),tabIndex:-1,
      ref:ref,onKeyDown:key,onClick:function(e){e.stopPropagation()}},
      h('header',null,h('span',null,'DAY '+String(d).padStart(2,'0')+'　/　'+(f?l('처리 기록','Record'):SDAC.code(d))),
        h('button',{className:'sd-x',type:'button',onClick:p.onClose,'aria-label':l('닫기','Close')},'×')),
      f?h(React.Fragment,null,h(SDACReceipt,{day:d,sdac:sd}),
        f.to==='in'&&f.submittedDay&&p.onReport&&SDACMail.canFile(sd,d,today)&&(today>d||p.evening)&&h('button',{className:'sd-apply',type:'button',onClick:function(){compose[1](true);pick[1](null);dest[1]('out');reason[1]('');phase[1]('ready')}},l('특재사에 추가 보고 작성','Prepare a report for SDAC'))):h(React.Fragment,null,
        h('h2',null,SDAC.title(d)),
        today>d&&h('p',{className:'sd-mail-delay','data-overdue':overdue},SDACMail.labelDelay(today-d,getLocale()==='en')),
        h(SDACAddress,{to:currentTo}),
        !choice&&h(React.Fragment,null,
          c.lead&&h('div',{className:'sd-lead'},h('small',null,l('이중철 · 보고 초안','Lee Jung-cheol · Draft')),h('p',null,c.lead)),
          h('aside',{className:'sd-source'},h('small',null,c.source),h('p',null,c.text)),
          c.memo&&h('p',{className:'sd-memo'},c.memo),
          separate&&h('div',{className:'sd-dest',role:'group','aria-label':l('처리 방식','Destination')},['out','in'].map(function(to){
            return h('button',{key:to,'aria-pressed':dest[0]===to,onClick:function(){dest[1](to)}},
              to==='out'?l('특재사 보고','Report to SDAC'):l('지부 보관','File locally'))
          })),
          h('div',{className:'sd-prompt'},l('지휘관 판단','Your decision'),
            h('span',null,l('선택 후 문안 확인','Preview before filing'))),
          c.rows.map(function(row){
            return h('button',{className:'sd-opt',key:row.key,'data-report':row.key,'data-route':row.to,
              onClick:function(){returnTo.current=row.key;pick[1](row.key)}},
              h('span',{className:'sd-option-label'},row.label),h('span',{className:'sd-option-destination'},row.to==='in'?l('내부','Local'):l('특재사','SDAC')));
          }),
          c.note&&h('p',{className:'sd-note'},c.note)),
        choice&&h('div',{className:'sd-confirm',tabIndex:-1},
          h('small',null,choice.to==='out'?l('보고 전문','Outgoing report'):l('지휘일지','Command log')),
          h('p',{className:'sd-body'},choice.message),
          overdue&&choice.to==='out'&&h('label',{className:'sd-mail-reason'},l('지연 사유를 함께 회신합니다','Include the reason for your delay'),
            h('select',{value:reason[0],onChange:function(e){reason[1](e.target.value)}},h('option',{value:''},l('사유 선택','Select a reason')),
              Object.keys(SDACMail.reasons).map(function(k){return h('option',{key:k,value:k},SDACMail.reasonText(k,getLocale()==='en'))}))),
          choice.hint&&today===d&&h('p',{className:'sd-note'},(d===10?l('DAY 11 추천 · ','DAY 11 offer · '):'')+choice.hint),
          error&&h('p',{className:'sd-error',role:'alert'},l('처리되지 않았습니다. 문안을 확인하고 다시 시도하세요.','Not filed. Check the text and try again.')),
          h('button',{className:'sd-apply',onClick:confirm,disabled:busy||overdue&&choice.to==='out'&&!reason[0],'aria-busy':busy,'aria-invalid':error,'data-state':phase[0]},
            busy?l('처리 중','Filing…'):choice.to==='out'?l('특재사에 보고','Send to SDAC'):l('지휘일지에만 기록','File locally only')))),
      h('button',{className:'sd-back',onClick:back,disabled:busy&&!f},
        f?l('통신으로 돌아가기','Return to comms'):choice?l('다시 선택','Change decision'):l('작성하지 않고 닫기','Close without filing'))));
}
