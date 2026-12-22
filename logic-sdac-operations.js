// Session-scoped SDAC response state. All payouts use the normal card or mission resolver.
var SDACOps=(function(){
  var schedule={4:3,12:10,18:17,25:24,32:31};
  function cycleDay(cardId){
    var match=/^SDAC-(04|12|18|25|32)-/.exec(cardId||'');
    return match?schedule[Number(match[1])]:null;
  }
  function cycle(sd,day){return sd&&sd.cycles&&sd.cycles[day]||null}
  function setCycle(sd,day,record){
    return Object.assign({},sd,{cycles:Object.assign({},sd&&sd.cycles,{[day]:record})});
  }
  function has(logs,id){return (logs||[]).indexOf(id)>=0}
  function wasReceived(sd,day){
    var report=sd&&sd[day],c=cycle(sd,day);
    return !!((report&&report.to==='out')||(c&&c.corrected));
  }
  function verified(logs){return has(logs,'LOG-SDAC-VERIFY-FULL')}
  function hasSupportInfo(sd,logs){
    var supply=cycle(sd,10),final=cycle(sd,24);
    return !!(has(logs,'LOG-SDAC-DOSSIER-FILED')||
      (supply&&supply.missionOutcome==='full'&&supply.custody==='out')||
      (final&&final.handover===true));
  }
  function reportFacts(sd,logs){
    return {supportReady:hasSupportInfo(sd,logs),verified:verified(logs)};
  }
  function responseDay(day){return Object.prototype.hasOwnProperty.call(schedule,day)}
  function isMission(id){return id==='M-SDAC-01'||id==='M-SDAC-02'}

  // The evening counter already advanced to the next morning. All receipt dates
  // here are the completed duty day, the same dates used by SDAC's reports.
  function reportNight(day){return Object.keys(schedule).some(function(k){return schedule[k]===day})}
  function incoming(sd){
    var rows=sd&&sd.incoming;
    return (Array.isArray(rows)?rows:[]).filter(function(row){
      var copy=row&&Object.prototype.hasOwnProperty.call(SDAC_INCOMING_TEXT,row.id)&&SDAC_INCOMING_TEXT[row.id];
      return copy&&Object.prototype.hasOwnProperty.call(copy.variants,row.variant)&&
        Number.isInteger(row.day)&&row.day>=5&&row.day<=35&&!reportNight(row.day);
    });
  }
  function eveningInbox(sd,day){
    if(reportNight(day))return [];
    return incoming(sd).filter(function(row){return row.day<=day&&(!row.readDay||row.day===day)});
  }
  function entryBefore(entries,type,id,day){
    return (entries||[]).find(function(e){
      return e&&e.t===type&&e.id===id&&Number(e.day)>0&&Number(e.day)<=day&&
        (type!=='card'||e.d==='left'||e.d==='right');
    });
  }
  function receiveEvening(sd,day,act,logs,cooldowns,entries){
    if(!Number.isInteger(day)||act<2||day<5||day>35||reportNight(day))return sd;
    var saved=sd&&sd.incoming,raw=Array.isArray(saved)?saved:[],rows=incoming(sd);
    if(rows.some(function(r){return r.day===day}))return sd;
    var seen=function(id){return raw.some(function(r){return r&&r.id===id})};
    var cd=cooldowns||{},incident=entryBefore(entries,'mission','M-007',day),item=null;
    var returned=incident&&['assault','oracle_tactical','abort','report','betray','retreat_info'].indexOf(incident.node)>=0;
    function sourceDate(e,id){
      var n=Number(e&&e.day||cd[id]);
      return Number.isInteger(n)&&n>0&&n<=day?n:null;
    }
    if(returned&&!seen('SDAC-I07')){
      // LOG-016 is shared by multiple events; only a completed M-007 node
      // establishes whether the branch struck, halted or merely observed.
      var operation=incident.node==='assault'?'assault':incident.node==='oracle_tactical'?'precision':incident.node==='abort'?'abort':'recon';
      item={id:'SDAC-I07',variant:operation,sourceDay:Number(incident.day)};
    }
    if(!item&&!seen('SDAC-I07')&&!seen('SDAC-I01')&&has(logs,'LOG-003')){
      var contact=entryBefore(entries,'card','C-006',day);
      item={id:'SDAC-I01',variant:contact?(contact.d==='left'?'watch':'deploy'):'record',sourceDay:sourceDate(contact,'C-006')};
    }
    if(!item&&!seen('SDAC-I07')&&!seen('SDAC-I02')&&has(logs,'LOG-033')){
      var breach=entryBefore(entries,'card','CT-004',day);
      var search=entryBefore(entries,'card','CT-003',sourceDate(breach,'CT-004')||day);
      // Earlier editions did not always carry a field team or camera review order.
      var method=search&&search.edition==='act2-orders-535'?(search.d==='left'?'search':'camera'):'record';
      item={id:'SDAC-I02',variant:method,sourceDay:sourceDate(breach,'CT-004')};
    }
    var known=has(logs,'LOG-003')||has(logs,'LOG-033')||has(logs,'LOG-080')||
      has(logs,'LOG-LJC-PROM-01')||!!returned;
    var r17=sd&&sd[17],r24=sd&&sd[24];
    if(!item&&day>=19&&!seen('SDAC-I17')&&r17&&r17.to==='out'&&(r17.key==='regular'||r17.key==='field'))
      item={id:'SDAC-I17',variant:r17.key,sourceDay:17,named:known};
    if(!item&&day>=26&&!seen('SDAC-I24')&&r24&&r24.to==='out'&&(r24.key==='sign'||r24.key==='auto'))
      item={id:'SDAC-I24',variant:r24.key,sourceDay:24,named:known};
    if(!item)return sd;
    return Object.assign({},sd,{incoming:raw.concat([Object.assign(item,{day:day})])});
  }
  function readIncoming(sd,id,day){
    var row=incoming(sd).find(function(r){return r.id===id});
    if(!Number.isInteger(day)||!row||row.readDay||row.day>day)return sd;
    return Object.assign({},sd,{incoming:sd.incoming.map(function(r){
      return r===row?Object.assign({},r,{readDay:day}):r;
    })});
  }
  function incomingView(row,en){
    var text=row&&SDAC_INCOMING_TEXT[row.id],variant=text&&text.variants[row.variant];
    if(!variant)return null;
    var i=en?1:0;
    return {title:text.title[i],from:text.from[i],reference:text.reference[i],
      body:variant.body[i]+(row.named&&text.named?'\n\n'+text.named[i]:''),thought:variant.thought[i]};
  }
  function incomingStory(sd,cardId,day,en){
    if(['LJC-PROM-01','C-034','C-089'].indexOf(cardId)<0)return '';
    var known=incoming(sd).some(function(r){
      return r.readDay&&r.readDay<=day&&
        (r.id==='SDAC-I01'||r.id==='SDAC-I02'||r.id==='SDAC-I07'||r.named===true);
    });
    if(!known)return '';
    if(cardId==='LJC-PROM-01')return en?
      'The restricted dispatch from SDAC said the branch’s hostile classification did not match Command’s records. If this sender really has the recording from that day, how much of the report ORACLE let me read was left out?':
      '특재사의 전문에는 지부의 적성 분류와 사령부의 지정 기록이 일치하지 않는다고 적혀 있었다. 발신처에 정말 그날의 교신 기록이 있다면, ORACLE이 보여 준 보고서에서 무엇이 빠졌는지도 확인할 수 있지 않을까.';
    if(cardId==='C-034')return en?
      'Command’s restricted dispatch put the branch’s hostile classification in question. The identity of this particular sender remains unverified.':
      '특재사에서 받은 전문에는 지부의 적성 분류가 사령부의 지정 기록과 다르다고 적혀 있었다. 지금 연락해 온 사람이 실제로 그 조직 소속인지는 아직 확인할 수 없다.';
    return en?
      'SDAC’s restricted dispatch had made clear that the branch’s threat assessment and Command’s approved engagement targets were separate. I look for the authority approving this strike.':
      '전에 받은 특재사의 전문에는 지부의 적성 판정과 사령부의 교전 승인 기록을 구분하라고 적혀 있었다. 이번 선제 타격은 누구의 승인을 받은 것인지부터 확인해야겠다.';
  }

  function morning(sd,stats,logs,cooldowns,act){
    var reportDay=schedule[stats.day];
    if(!reportDay||cycle(sd,reportDay))return null;
    var report=sd&&sd[reportDay],key=report&&report.key,reply=null;
    var priorMisses=reportDay===17&&!!cycle(sd,3)&&!!cycle(sd,10)&&!wasReceived(sd,3)&&!wasReceived(sd,10);
    if(reportDay===3&&act===1){
      reply='SDAC-04-'+(key==='regular'?'REG':key==='field'?'FIELD':key==='local'?'LOCAL':'LATE');
    }else if(reportDay===10&&act===2){
      if(key==='regular'||key==='field'||key==='local'){
        var expected=key==='regular'?'R-04':key==='field'?'R-01':'R-03';
        reply=sd.picked===expected?(key==='local'?'SDAC-12-REST':'SDAC-12-ALLOC'):
          (key==='local'?'SDAC-12-HOLD-LOCAL':'SDAC-12-HOLD');
      }
    }else if(reportDay===17&&act===3){
      reply='SDAC-18-'+(key==='regular'?'FORM':key==='field'?'VERIFY':key==='local'?'LOCAL':'LATE');
    }else if(reportDay===24&&act===3){
      reply='SDAC-25-'+(!report?'LATE':key==='sign'?(report.to==='in'?'LOCAL':verified(logs)?'SIGNED':'VERIFY'):
        key==='auto'?(report.to==='in'?'AUTO-LOCAL':'AUTO'):'LATE');
    }else if(reportDay===31&&act===4){
      if(report&&report.to==='in')reply='SDAC-32-LOCAL';
      else if(key==='field')reply=hasSupportInfo(sd,logs)?'SDAC-32-TRANSFER':'SDAC-32-REVIEW';
      else if(key==='regular')reply='SDAC-32-STANDARD';
    }else return null;
    // Upgraded campaigns never replay an already decided order or create a notice for an earlier day.
    if(reply&&cooldowns&&cooldowns[reply])return null;
    var record={day:stats.day,reply:reply,orders:{},status:reply?'pending':'closed',priorMisses:priorMisses};
    return {state:setCycle(sd,reportDay,record),card:reply?getDefinedCard(reply):null};
  }
  function choose(sd,card,dir,day,logs){
    var id=card&&card.id,reportDay=cycleDay(id);
    if(id==='RH-06'){
      var quiet=cycle(sd,24);
      if(quiet&&quiet.quietReview&&dir==='left')
        return setCycle(sd,24,Object.assign({},quiet,{quietPrepared:true}));
      return sd;
    }
    var previous=cycle(sd,reportDay);
    if(!previous||!card[dir]||previous.orders&&previous.orders[id])return sd;
    var outcome=card[dir].sdacOutcome;
    var next=Object.assign({},previous,{
      orders:Object.assign({},previous.orders,{[id]:dir}),
      status:card[dir].mission?'ordered':'closed'
    });
    if(outcome==='late-sent'||outcome==='late-verify')next.corrected=true;
    if(outcome==='late-explained')next.explained=true;
    if(outcome==='route-send'||outcome==='verify-send')next.custody='out';
    if(outcome==='route-local'||outcome==='verify-local')next.custody='in';
    if(outcome==='handover')next.handover=true;
    if(outcome==='standard-adopted')next.standard=true;
    if(id==='SDAC-25-RETURN-FULL'&&dir==='left')next.status='review';
    if(outcome==='quiet-review'){
      next.quietReview=true;
      if(has(logs,'LOG-RH-QUIET-FREEDOM'))next.quietPrepared=true;
    }
    return setCycle(sd,reportDay,next);
  }
  function missionFinished(sd,id,result,day){
    if(!isMission(id))return null;
    var reportDay=id==='M-SDAC-01'?10:day===25?24:17;
    var previous=cycle(sd,reportDay);
    if(!previous||previous.missionOutcome)return null;
    var rank,followup;
    if(id==='M-SDAC-01'){
      rank=[].concat(result.log||[]).indexOf('LOG-SDAC-ROUTE-CHECKED')>=0?'full':
        [].concat(result.log||[]).indexOf('LOG-SDAC-ROUTE-LIMITED')>=0?'limited':
        result.returnNode==='survey'?'delayed':'held';
      followup='SDAC-12-RETURN-'+(rank==='held'?'HOLD':rank.toUpperCase());
    }else{
      var actualRank=result.miniGame&&result.miniGame.rank;
      rank=actualRank==='great'||actualRank==='success'?'full':actualRank==='partial'?'partial':
        actualRank==='fail'?'failed':'preserved';
      followup='SDAC-'+(reportDay===24?'25':'18')+'-RETURN-'+rank.toUpperCase();
    }
    var next=Object.assign({},previous,{mission:id,missionOutcome:rank,followup:followup,status:'return'});
    return {state:setCycle(sd,reportDay,next),card:getDefinedCard(followup)};
  }
  function quietGuide(sd,stats,gi,logs,cooldowns,act){
    var c=cycle(sd,24),guide=getDefinedCard('RH-06');
    if(!c||!c.quietReview||act!==3||stats.day<25||!guide||
      has(logs,'ONCE-RH-06')||(cooldowns||{})['RH-06'])return null;
    return guide.cond(stats,gi,logs)&&guide.req(stats,gi,logs)?guide:null;
  }
  function followAfterChoice(sd,card,dir,stats,gi,logs,cooldowns,act){
    var cards=[];
    // A second verification can establish formal eligibility, but sending it is still a separate choice.
    if(card&&card.id==='SDAC-25-RETURN-FULL'&&dir==='left'&&verified(logs)&&
      sd&&sd[24]&&sd[24].key==='sign'&&sd[24].to==='out'&&!(cooldowns||{})['SDAC-25-SIGNED']){
      cards.push(getDefinedCard('SDAC-25-SIGNED'));
    }
    if(!card||card.id!=='RH-06'){
      var guide=quietGuide(sd,stats,gi,logs,cooldowns,act);
      if(guide)cards.push(guide);
    }
    return cards;
  }
  function priorityCard(valid,stats,cooldowns,act,route,logs){
    if(act!==4||route!=='A4_GREY'||!has(logs,'LOG-SDAC-DOSSIER-FILED')||
      stats.c>=85||stats.c<=25||stats.r<=25||stats.t<=25||stats.o<=25)return null;
    // Give the established inquiry one priority decision each day. Do not force the climax.
    var ids=['CA4-G001','CA4-G002','CA4-G003','CA4-G004'];
    if(ids.some(function(id){return (cooldowns||{})[id]===stats.day}))return null;
    for(var i=0;i<ids.length;i++){
      var card=valid.find(function(c){return c.id===ids[i]});
      if(card)return card;
    }
    return null;
  }
  function decorate(p,loc,msg){
    var card=p.card,id=card.id,sd=p.sdac||{},logs=p.logs||[],en=getLocale()==='en',lines=[];
    var l=function(ko,eng){return en?eng:ko};
    var record=cycle(sd,cycleDay(id));
    if(id==='SDAC-04-FIELD'&&!isOfficerAbsent('haeun',logs)){
      lines.push(l('서하은이 수정 근무표를 가져왔다. “야간 인계까지 지원조를 붙일 수 있습니다. 연속 근무한 조부터 쉬게 할 수도 있고요.”',
        'Seo Hae-eun brought an amended roster. “We can assign support through the night handover, or relieve the longest-serving shift first.”'));
    }
    if(id==='SDAC-12-ALLOC'&&!isOfficerAbsent('doyun',logs)){
      lines.push(l('강도윤 “레이븐을 보내겠습니다. 인수 지점까지 확인하려면 다음 교대가 조금 늦어지겠습니다.”',
        'Kang Do-yun: “I can send RAVEN. Checking the rendezvous will delay their relief a little.”'));
    }
    if(/^SDAC-18-(FORM|VERIFY|LOCAL|LATE)$/.test(id)&&record&&record.priorMisses){
      lines.push(l('특재사에서 앞선 두 주기의 미접수 기록도 함께 확인해 달라고 요청했다.',
        'SDAC also requested clarification of the two preceding outstanding reports.'));
    }
    if(/^SDAC-18-(VERIFY|LOCAL)$/.test(id)&&!isOfficerAbsent('jaehyuk',logs)){
      lines.push(l('임재혁 “초소에 남은 원본을 받아 오면 통신 수신 기록하고 대조해 보겠습니다.”',
        'Lim Jae-hyeok: “If we can get the outpost originals, I can compare them with the incoming communications log.”'));
    }
    if(id==='SDAC-25-SIGNED'&&!isOfficerAbsent('haeun',logs)){
      lines.push(l('서하은 “확인한 자료의 사본은 지휘관실에 따로 보관해 두겠습니다.”',
        'Seo Hae-eun: “I’ll keep copies of the verified material here in the command office.”'));
    }
    if(id==='CA4-G001'&&has(logs,'LOG-SDAC-DOSSIER-FILED')){
      lines.unshift(l('특재사에 제출한 근무기록 증빙의 사본을 다시 꺼냈다. 기록 차이가 생긴 범위를 더 확인해야 한다.',
        'I took out our copy of the duty-record evidence filed with SDAC. We still need to establish how far the discrepancies extend.'));
      return Object.assign({},loc,{msg:lines.join('\n\n')+'\n\n'+msg});
    }
    if(!lines.length)return loc;
    return Object.assign({},loc,{msg:msg+'\n\n'+lines.join('\n\n')});
  }
  function reportStatus(sd,day){
    var c=cycle(sd,day),report=sd&&sd[day];
    var en=getLocale()==='en',l=function(ko,eng){return en?eng:ko};
    if(!c)return null;
    var rows=[];
    if(!report)rows.push(c.corrected?l('지연 보완 보고 접수','Late supplementary report received'):c.explained?l('지연 사유 회신 · 현황 보완 대기','Delay explained · Updated status outstanding'):l('지정일 미접수','Scheduled report outstanding'));
    if(report&&report.to==='in')rows.push(l('지부 내부 보관','Filed locally'));
    if(c.reply&&!Object.keys(c.orders||{}).length)rows.push(l('회신 · 처리 대기','Response awaiting action'));
    if(!c.reply)rows.push(l('별도 추가 배정 없음','No additional allocation'));
    Object.keys(c.orders||{}).forEach(function(id){
      var card=getDefinedCard(id),dir=c.orders[id],branch=card&&card[dir],loc=typeof tc==='function'?tc('cards',id,null):null;
      if(branch)rows.push(loc&&loc[dir+'ResultMsg']||branch.resultMsg||loc&&loc[dir+'Label']||branch.label);
    });
    if(c.status==='ordered')rows.push(l('현장임무 수행 대기','Field operation pending'));
    if(c.missionOutcome){
      var labels={full:l('전수 확인 완료','Full verification complete'),limited:l('제한 인수','Limited receipt'),
        delayed:l('일정 연기','Delivery delayed'),held:l('차량 이동 보류','Vehicle movement held'),
        partial:l('일부 출처 확인','Partial verification'),failed:l('대조 실패','Verification failed'),
        preserved:l('원본 보존 · 대조 미실시','Originals secured · comparison not performed')};
      rows.push(c.mission==='M-SDAC-01'&&c.missionOutcome==='full'?l('차기 물자 인수 완료','Follow-up supplies received'):labels[c.missionOutcome]);
    }
    if(c.status==='return')rows.push(l('귀환 보고 검토 대기','Return report pending review'));
    if(c.status==='review')rows.push(l('공식 증빙 처리 대기','Formal evidence decision pending'));
    if(c.custody)rows.push(c.custody==='out'?l('후속 자료 송신','Follow-up information sent'):l('후속 자료 지부 보관','Follow-up information filed locally'));
    return rows;
  }
  function endingLines(id,lines,sd){
    var c=cycle(sd,24);
    if(!c)return lines;
    var en=getLocale()==='en',line=null;
    if(id==='A'&&c.standard)line=en?
      'The branch’s approved automatic-summary standard had become the procedure for the next report.':
      '내가 승인한 자동 요약 기준은 다음 보고의 정식 절차로 남았다.';
    if(id==='B'&&c.orders&&c.orders['SDAC-25-SIGNED']==='left')line=en?
      'The official inquiry receipt was still in the file. Whoever examined it would have the original signatures and communications records.':
      '특재사 조사자료 접수증은 서명 원본, 통신 기록과 함께 남았다. 뒤이어 자료를 검토할 사람이 그 차이부터 확인할 수 있을 것이다.';
    if(id==='D'&&c.quietPrepared)line=en?
      'The locally prepared handover list remained sealed with our copies. There was enough information for the people moving next.':
      '지부에서 따로 정리해 둔 인계 목록은 원본 사본과 함께 봉인했다. 뒤에 움직일 사람들이 참고할 수 있도록.';
    if(!line)return lines;
    // Leave the existing terminal closing message as the final beat of the ending.
    return lines.length?lines.slice(0,-1).concat([line,'',lines[lines.length-1]]):[line];
  }
  return {cycle:cycle,cycleDay:cycleDay,reportFacts:reportFacts,wasReceived:wasReceived,
    responseDay:responseDay,isMission:isMission,morning:morning,choose:choose,missionFinished:missionFinished,
    quietGuide:quietGuide,followAfterChoice:followAfterChoice,priorityCard:priorityCard,
    decorate:decorate,reportStatus:reportStatus,endingLines:endingLines,
    incoming:incoming,eveningInbox:eveningInbox,receiveEvening:receiveEvening,readIncoming:readIncoming,
    incomingView:incomingView,incomingStory:incomingStory};
})();
