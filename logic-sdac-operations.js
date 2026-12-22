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
  function validDispatch(row){
    var copy=row&&Object.prototype.hasOwnProperty.call(SDAC_INCOMING_TEXT,row.id)&&SDAC_INCOMING_TEXT[row.id];
    return !!(copy&&Object.prototype.hasOwnProperty.call(copy.variants,row.variant));
  }
  function incoming(sd){
    var rows=sd&&sd.incoming;
    return (Array.isArray(rows)?rows:[]).filter(function(row){
      return validDispatch(row)&&Number.isInteger(row.day)&&row.day>=5&&row.day<=35&&(row.id==='SDAC-NREM'||!reportNight(row.day));
    });
  }
  // Acknowledgments use the existing message template but belong to separate outgoing replies.
  function incomingKey(row){
    if(row.id==='SDAC-NREM'&&row.parent)return row.id+':'+row.parent;
    return row.id==='SDAC-NACK'&&row.replyFor?row.id+':'+row.replyFor:row.id;
  }
  function eveningInbox(sd,day){
    if(reportNight(day))return [];
    return incoming(sd).filter(function(row){return row.day<=day&&(pendingIncoming(row)||row.day===day)});
  }
  function entryBefore(entries,type,id,day){
    return (entries||[]).find(function(e){
      return e&&e.t===type&&e.id===id&&Number(e.day)>0&&Number(e.day)<=day&&
        (type!=='card'||e.d==='left'||e.d==='right');
    });
  }

  var dispatchWindows=[
    {id:'SDAC-N02',act:2,days:[6,7,8,9,11,12,13]},
    {id:'SDAC-N03',act:3,days:[15,16,18,19,20,21,22,23]},
    {id:'SDAC-N04',act:3,days:[25,26,27,28]},
    {id:'SDAC-N05',act:4,days:[29,30,32,33,34]}
  ];
  function randomNight(seed,salt,days){
    // A stable per-run date. A saved evening never rolls again after reload.
    var h=(seed^Math.imul(salt,0x9e3779b9))>>>0;
    h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;
    h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;
    return days[((h^(h>>>16))>>>0)%days.length];
  }
  function seedIncoming(sd,context){
    if(!context||sd&&Number.isInteger(sd.incomingSeed))return sd;
    var seed=Number.isInteger(context.seed)?context.seed:Math.floor(Math.random()*4294967296);
    return Object.assign({},sd,{incomingSeed:seed>>>0});
  }
  function acknowledgment(sd,day){
    var rows=incoming(sd);
    var sent=rows.filter(function(row){
      return row.reply==='send'&&row.replyDay&&day>=row.replyDay+2&&
        (SDAC_INCOMING_TEXT[row.id].request||(row.mailReply&&SDACMail.request(row)))&&!rows.some(function(ack){
          return ack.id==='SDAC-NACK'&&(ack.replyFor===row.id||
            (!ack.replyFor&&ack.sourceDay===row.replyDay));
        });
    }).map(function(row){return {row:row,day:row.replyDay,reference:row.id}});
    if(sd&&sd.mailVersion)Object.keys(schedule).forEach(function(k){
      var d=schedule[k],report=sd[d],ref='report:'+d;
      if(report&&report.to==='out'&&report.submittedDay>d&&day>=report.submittedDay+2&&
        !rows.some(function(row){return row.id==='SDAC-NACK'&&row.replyFor===ref}))
        sent.push({report:report,day:report.submittedDay,reference:ref,reportDay:d});
    });
    sent=sent.sort(function(a,b){return a.day-b.day})[0];
    if(!sent)return null;
    var row=sent.row,rep=sent.report,kind=rep?(sent.reportDay<=10?'staff':sent.reportDay===31?'emergency':'evidence'):incomingKind(row);
    var item={id:'SDAC-NACK',variant:kind==='staff'?'staff':kind==='emergency'?'emergency':'evidence',
      sourceDay:sent.day,replyFor:sent.reference};
    if(rep||row.mailReply){
      item.mailAction=true;
      item.delayDays=rep?rep.submittedDay-sent.reportDay:SDACMail.delay(row,sent.day);
    }
    return item;
  }
  function unsolicited(sd,day,act,logs,entries,context,seen){
    if(!context||!sd||!Number.isInteger(sd.incomingSeed))return null;
    var win=dispatchWindows.find(function(w,i){
      return act===w.act&&w.days.indexOf(day)>=0&&day>=randomNight(sd.incomingSeed,i+1,w.days)&&!seen(w.id);
    });
    if(!win)return null;
    var s=context.stats||{},item={id:win.id,variant:'routine',sourceDay:null};
    var critical=(s.c<=35||s.r<=30||s.t<=30||s.o<=30||s.c>=90);
    if(win.id==='SDAC-N02')item.variant=critical?'pressure':'routine';
    if(win.id==='SDAC-N03'){
      var access=entryBefore(entries,'card','C-236',day),relay=entryBefore(entries,'card','C-223',day);
      var registry=entryBefore((entries||[]).filter(function(e){return e&&e.edition==='late-orders-537'&&e.d==='right'}),'card','C-223',day);
      if(access&&access.edition==='late-orders-537'&&access.d==='left'){item.variant='relay_sent';item.sourceDay=Number(access.day)}
      else if(registry){item.variant='relay_registry';item.sourceDay=Number(registry.day)}
      else if(access||relay){item.variant='relay_request';item.sourceDay=Number((access||relay).day)}
      else if((sd.incomingSeed>>>3)&1)item.variant='advisory';
    }
    if(win.id==='SDAC-N04'){
      var transfer=entryBefore(entries,'card','C-073',day);
      if(transfer||has(logs,'LOG-050')||has(logs,'LOG-051')){item.variant='transfer';item.sourceDay=transfer?Number(transfer.day):null}
      else if(has(logs,'LOG-B3-DISCOVERED')||has(logs,'LOG-019'))item.variant='records';
    }
    if(win.id==='SDAC-N05'){
      var breach=entryBefore(entries,'card','CE-021',day);
      item.variant=critical||breach?'crisis':context.route==='A4_COMPLY'?'comply':'coordination';
      if(breach)item.sourceDay=Number(breach.day);
    }
    return item;
  }
  function classified(row){
    return !!(row&&(['SDAC-I01','SDAC-I02','SDAC-I07'].indexOf(row.id)>=0||row.named===true));
  }
  function incomingKind(row){
    if(classified(row))return 'classification';
    if(row&&row.id==='SDAC-NACK')return row.variant==='emergency'?'emergency':row.variant==='evidence'?'evidence':'staff';
    var data=row&&SDAC_INCOMING_TEXT[row.id];
    return data&&data.kind||'authority';
  }
  function requestPending(row){
    if(typeof SDACMail!=='undefined'&&(row.mailRequestDay||row.mailReply||row.reply==='defer'&&row.deferDay))return SDACMail.pending(row);
    var copy=row&&SDAC_INCOMING_TEXT[row.id];
    return !!(copy&&copy.request&&copy.variants[row.variant]&&copy.variants[row.variant].request!==false&&!row.reply);
  }
  function pendingIncoming(row){return !row.readDay||!row.decision||requestPending(row)}
  function officers(logs,trust){
    return ['haeun','doyun','sejin','jaehyuk'].filter(function(key){
      return !isOfficerAbsent(key,logs||[]);
    }).map(function(key){
      return {key:key,guarded:!!(trust&&typeof trust[key]==='number'&&trust[key]<40)};
    });
  }
  function decideIncoming(sd,id,day,mode,logs,trust){
    var row=incoming(sd).find(function(r){return incomingKey(r)===id});
    if(!row||!Number.isInteger(day)||day<row.day||day>35||reportNight(day))return sd;
    if(mode!=='share'&&mode!=='hold')return sd;
    if(row.decision==='shared'||(row.decision==='private'&&mode==='hold'))return sd;
    var audience=mode==='share'?officers(logs,trust):[];
    if(mode==='share'&&!audience.length)return sd;
    var decision=Object.assign({},row,{readDay:row.readDay||day,decision:mode==='share'?'shared':'private',
      decisionDay:row.decisionDay||day});
    if(mode==='share'){decision.sharedDay=day;decision.audience=audience}
    return Object.assign({},sd,{incoming:sd.incoming.map(function(r){return r===row?decision:r})});
  }
  function replyIncoming(sd,id,day,choice,reason){
    var row=incoming(sd).find(function(r){return incomingKey(r)===id});
    var modern=sd&&sd.mailVersion;
    if(!row||!(modern?SDACMail.pending(row):requestPending(row))||!Number.isInteger(day)||day<row.day||day>35||(!modern&&reportNight(day)))return sd;
    if(choice!=='send'&&choice!=='defer')return sd;
    if(modern){
      if(choice==='defer'&&row.reply==='defer')return sd;
      if(choice==='send'&&SDACMail.delay(row,day)>=3&&!SDACMail.reasonValid(reason))return sd;
    }
    var record=Object.assign({},row,{readDay:row.readDay||day,reply:choice,replyDay:day});
    if(modern){
      record.mailReply=true;
      if(choice==='defer')record.deferDay=day;
      if(choice==='send')record.delayReason=SDACMail.delay(row,day)>=3?reason:null;
    }
    return Object.assign({},sd,{incoming:sd.incoming.map(function(r){return r===row?record:r})});
  }
  function incomingReactions(row,en){
    if(!row||row.decision!=='shared'||!Array.isArray(row.audience))return [];
    var kind=SDAC_OFFICER_RESPONSES[incomingKind(row)]||SDAC_OFFICER_RESPONSES.authority;
    var names={haeun:['서하은','Seo Hae-eun'],doyun:['강도윤','Kang Do-yun'],sejin:['윤세진','Yoon Se-jin'],jaehyuk:['임재혁','Lim Jae-hyeok']};
    var i=en?1:0;
    return row.audience.filter(function(a){return a&&names[a.key]&&kind[a.key]}).map(function(a){
      var text=kind[a.key][i]+(a.guarded?' '+SDAC_OFFICER_GUARDED[a.key][i]:'');
      if(a.sharedDay){
        text=a.discussion?SDACMail.briefingView(row,a.key,a.discussion.act,a.discussion.tier,en).lines.join(' '):
          (en?'Briefing discussion pending.':'공유 완료 · 후속 협의 대기');
      }
      return {key:a.key,name:names[a.key][i],text:text,sharedDay:a.sharedDay||row.sharedDay,discussion:a.discussion};
    });
  }
  function informed(row,key,day,logs){
    return row&&row.decision==='shared'&&row.sharedDay<=day&&Array.isArray(row.audience)&&
      row.audience.some(function(a){return a&&a.key===key&&(a.sharedDay||row.sharedDay)<=day})&&!isOfficerAbsent(key,logs||[]);
  }
  function receivedRows(sd,day){
    return incoming(sd).filter(function(r){return r.id!=='SDAC-NREM'&&r.readDay&&r.readDay<=day});
  }


  function receiveEvening(sd,day,act,logs,cooldowns,entries,context){
    if(!Number.isInteger(day)||act<2||day<5||day>35||reportNight(day))return sd;
    sd=seedIncoming(sd,context);
    var saved=sd&&sd.incoming,raw=Array.isArray(saved)?saved:[],rows=incoming(sd);
    if(rows.some(function(r){return r.day===day&&r.id!=='SDAC-NREM'}))return sd;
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
    // A scheduled inquiry can collide with an incident or another reply on its
    // last eligible night. Save its original content and deliver it on the next
    // free non-report night instead of losing the entire dispatch.
    var queued=(Array.isArray(sd&&sd.incomingQueue)?sd.incomingQueue:[]).filter(function(q){
      return validDispatch(q)&&!seen(q.id);
    });
    var planned=unsolicited(sd,day,act,logs,entries,context,function(id){
      return seen(id)||queued.some(function(q){return q.id===id});
    });
    if(planned)queued.push(planned);
    if(!item)item=acknowledgment(sd,day);
    if(!item&&queued.length)item=queued.shift();
    if(!item)return sd;
    var delivered=Object.assign({},item,{day:day});
    if(sd&&sd.mailVersion&&['SDAC-I01','SDAC-I02','SDAC-I07'].indexOf(delivered.id)>=0)delivered.mailRequestDay=day;
    var result=Object.assign({},sd,{incoming:raw.concat([delivered])});
    if(queued.length||(sd&&sd.incomingQueue))result.incomingQueue=queued;
    return result;
  }
  function readIncoming(sd,id,day){
    var row=incoming(sd).find(function(r){return incomingKey(r)===id});
    if(!Number.isInteger(day)||!row||row.readDay||row.day>day)return sd;
    return Object.assign({},sd,{incoming:sd.incoming.map(function(r){
      return r===row?Object.assign({},r,{readDay:day}):r;
    })});
  }
  function incomingView(row,en){
    var text=row&&SDAC_INCOMING_TEXT[row.id],variant=text&&text.variants[row.variant];
    if(!variant)return null;
    var i=en?1:0;
    var req=typeof SDACMail!=='undefined'?SDACMail.request(row):null;
    var extra=typeof SDACMail!=='undefined'?SDACMail.acknowledgmentCopy(row,en)||SDACMail.reminderView(row,en):'';
    var modernAck=row.id==='SDAC-NACK'&&row.mailAction;
    var thought=modernAck?(row.delayDays>=3?(en?'The current allocation is closed. The delay has had a concrete cost.':'이번 지원 배정은 끝났다. 회신이 늦어진 대가가 생겼다.'):
      row.delayDays?(en?'The late reply reduced the supplies available for the branch.':'회신이 늦어서 인수할 수 있는 물자가 줄었다.'):
      (en?'The verified reply gave Command a basis for additional support.':'제때 보낸 현황을 근거로 추가 지원이 배정됐다.')):variant.thought[i];
    return {title:text.title[i],from:text.from[i],reference:text.reference[i],
      body:modernAck?extra:variant.body[i]+(row.named&&text.named?'\n\n'+text.named[i]:'')+(extra?'\n\n'+extra:''),thought:thought,
      request:req?req.prompt[i]:(variant.request===false?null:text.request&&text.request[i]),
      replyText:req?req.reply[i]:text.reply&&text.reply[i]};
  }

  function incomingStory(sd,cardId,day,en,logs){
    var rows=receivedRows(sd,day),l=function(ko,eng){return en?eng:ko};
    if(!rows.length)return '';
    var classes=rows.filter(classified),classification=classes.length>0;
    function told(list,key){return list.some(function(row){return informed(row,key,day,logs)})}
    function knows(id){return rows.some(function(row){return row.id===id})}
    if(classification){
      if(cardId==='LJC-PROM-01')return told(classes,'haeun')?
        l('서하은 “특재사에서 확인한 분류 기록하고도 대조해 봐야겠습니다. 우선 그날 교신 기록의 출처부터 부탁해 보시죠.”','Seo: “We should compare this with Command’s designation records. Ask for the source of that day’s recording first.”'):
        l('특재사의 전문에는 지부의 적성 분류와 사령부의 지정 기록이 일치하지 않는다고 적혀 있었다. 발신처에 정말 그날의 교신 기록이 있다면, ORACLE이 보여 준 보고서에서 무엇이 빠졌는지도 확인할 수 있지 않을까.','The restricted dispatch from SDAC said the branch’s hostile classification did not match Command’s records. If this sender really has the recording from that day, how much of the report ORACLE let me read was left out?');
      if(cardId==='C-034')return told(classes,'jaehyuk')?
        l('임재혁 “특재사의 지정 기록에는 적성 조직으로 돼 있지 않았습니다. 지금 접촉하는 이들의 신원부터 확인하겠습니다.”','Lim: “Command’s record did not designate them hostile. We’ll verify the identity of this sender first.”'):
        l('특재사에서 받은 전문에는 지부의 적성 분류가 사령부의 지정 기록과 다르다고 적혀 있었다. 지금 연락해 온 사람이 실제로 그 조직 소속인지는 아직 확인할 수 없다.','Command’s restricted dispatch put the branch’s hostile classification in question. The identity of this particular sender remains unverified.');
      if(cardId==='C-089')return told(classes,'doyun')?
        l('강도윤 “지휘관님, 특재사에서 교전 승인 근거를 확인하라고 했습니다. 이번 작전의 승인 주체와 현장의 위협 여부부터 확인해야겠습니다.”','Kang: “Commander, SDAC asked us to verify the grounds for engagement. We need to establish the authorizing authority and actual threats first.”'):
        l('전에 받은 특재사의 전문에는 지부의 적성 판정과 사령부의 교전 승인 기록을 구분하라고 적혀 있었다. 이번 선제 타격은 누구의 승인을 받은 것인지부터 확인해야겠다.','SDAC’s restricted dispatch had made clear that the branch’s threat assessment and Command’s approved engagement targets were separate. I look for the authority approving this strike.');
    }
    var relevant=rows.filter(function(row){return ['classification','authority','evidence'].indexOf(incomingKind(row))>=0});
    var emergency=rows.filter(function(row){return incomingKind(row)==='emergency'});
    var personnel=rows.filter(function(row){var kind=incomingKind(row);return kind==='emergency'||kind==='staff'});
    switch(cardId){
      case 'C-236':
      case 'C-223':
        return knows('SDAC-N03')?l('특재사가 보낸 접속 기록 확인 전문이 떠올랐다. 등록된 주소인지와 실제 발신 기관을 구분해서 확인할 필요가 있다.','I recall SDAC’s inquiry about the access logs. Registered addresses and the actual issuing authority need to be verified separately.'):'';
      case 'C-320':
        if(!knows('SDAC-N03'))return '';
        return told(rows.filter(function(row){return row.id==='SDAC-N03'}),'haeun')?l('서하은이 문안의 발령란을 가리켰다. “전에 공유하신 전문에도 발령 기관을 따로 확인하라는 지시가 있었습니다. 여기부터 대조하면 될 것 같습니다.”','Seo points to the issuing-authority field. “The dispatch you shared asked us to verify the issuing authority separately. This seems like a good place to start.”'):
          l('특재사의 접수 기록 확인 전문이 생각났다. 원문에 적힌 지시와 실제 발령 주체를 따로 확인해야 한다.','I recall SDAC’s records inquiry. I need to verify the instructions in the documents separately from their issuing authorities.');
      case 'C-073':
        if(!relevant.length)return '';
        return told(relevant,'haeun')?
          l('서하은 “특재사 전문에서 지부의 판단 근거와 사령부 기록을 구분하라고 했습니다. 이 문안의 결재 주체도 확인하겠습니다.”','Seo: “Command’s dispatch distinguished the branch’s judgment from Command’s records. I’ll establish who approved this draft as well.”'):
          l('특재사에서 받은 전문을 떠올렸다. 전출 문안이 화면에 떴다는 사실만으로 실제 발령 주체를 확정할 수 있을까.','I recall Command’s dispatch. A reassignment notice on our terminal is not enough to identify who actually issued the order.');
      case 'RH-05':
        if(!relevant.length)return '';
        return told(relevant,'haeun')?
          l('서하은 “전에 공유하신 전문의 접수 기록도 함께 보관해 두겠습니다. 시스템 판단과 지휘부 판단을 나중에 대조할 수 있도록요.”','Seo: “I’ll retain the dispatch receipt you shared as well, so we can compare the system’s assessment with command’s judgment later.”'):
          l('지휘관 보관함의 특재사 전문이 생각났다. 오늘 보고서가 누구의 판단이었는지 확인할 근거를 남겨야 한다.','I think of the SDAC dispatch in the command file. Today’s report should retain the basis for who made the judgment.');
      case 'CA4-G002':
        if(!relevant.length)return '';
        return told(relevant,'jaehyuk')?
          l('임재혁 “공식 연락선의 접수 시각과도 비교하겠습니다. 단말 표시값만 대조하진 않겠습니다.”','Lim: “I’ll compare the receipt times on the official channel as well as the terminal display.”'):
          l('사령부에 확인을 요청할 수 있는 것은 원본과 실제 시각이다. 불일치가 반복된다는 것까지만 지금 확인했다.','The originals and actual times are what Command can verify. All I know for now is that the discrepancy recurs.');
      case 'CA4-C003':
        if(!relevant.length)return '';
        return told(relevant,'haeun')?
          l('서하은 “전에 공유하신 전문에서 지부 판단과 사령부 기록을 구분했습니다. 이 명단도 공식 인사 기록과 대조할 수 있습니다.”','Seo: “The dispatch you shared distinguished the branch’s judgment from Command’s records. We can compare this roster against the official personnel records too.”'):
          l('사령부 전문에는 승인 주체를 확인하라고 돼 있었다. 이 명단의 인계 여부는 내가 결정해야 한다.','Command’s dispatch required the approving authority to be verified. The decision to hand these people over is mine.');
      case 'A4-COMPLY-02':
        if(!relevant.length)return '';
        return told(relevant,'doyun')?
          l('강도윤 “공식 작전 승인과 자동 권고가 구분돼야겠습니다. 전술팀은 누가 최종 지시를 내리는지 알아야 합니다.”','Kang: “We need to distinguish official authorization from automated recommendations. The tactical teams need to know who gives the final order.”'):
          l('특재사가 확인하라고 했던 승인 기록은 이번에도 남아야 한다. 공동 서명을 받아들이면 그 기록의 의미부터 달라진다.','Command asked us to retain approval records. If I accept joint authorization, the meaning of those records changes.');
      case 'CA4-R001':case 'CA4-R001B':
        if(!relevant.length&&!emergency.length)return '';
        return told(rows,'haeun')?
          l('서하은 “특재사로 이어지는 공식 연락선은 별도로 확인해 두겠습니다. 이동 인원은 현재 명단을 기준으로 확인하겠습니다.”','Seo: “I’ll check the official SDAC contact channel separately and verify personnel against the current roster.”'):
          l('특재사에서 별도 연락선을 통해 보낸 전문이 남아 있다. 비상시 연락을 맡을 사람도 결정해야겠다.','The dispatch received through SDAC’s separate channel remains. I need to decide who will handle emergency contact.');
      case 'CA4-ESCAPE-OFFER':
        if(!classification&&!emergency.length)return '';
        return told(rows,'doyun')?
          l('강도윤 “이동에 필요한 인원 현황을 준비하겠습니다. 베버 쪽 인계 지점도 저희가 직접 확인하겠습니다.”','Kang: “I’ll have the personnel accounting needed for movement ready. We will verify Weber’s handover point ourselves.”'):
          l('특재사의 공식 연락선과 베버의 제안은 각각 확인해야 한다. 누구의 지원이 실제로 가능한지, 내 사람들의 안전부터 생각한다.','SDAC’s official channel and Weber’s offer need separate verification. I have to consider whose support is actually available and my people’s safety.');
      case 'CH-008-3':
        if(!relevant.length&&!emergency.length)return '';
        return told(rows,'jaehyuk')?
          l('임재혁 “특재사 공식 연락선은 따로 남겨 두겠습니다. 차단하는 건 ORACLE 운영망의 외부 중계입니다.”','Lim: “I’ll retain the official SDAC contact channel separately. What we are cutting is ORACLE’s external operations relay.”'):
          l('특재사 공식 연락선과 운영망을 구분해서 확인했다. 오늘 끊어야 할 연결의 범위를 정확히 지정해야 한다.','I distinguish the official SDAC channel from the operations network. I must specify exactly which link will be cut.');
      case 'A4-STAFF-REVIEW-01':
        if(!personnel.length)return '';
        return told(personnel,'sejin')?
          l('윤세진 “특재사에서 요청한 인원 현황에 부축이 필요한 환자를 따로 표시해 뒀어요. 이 명단부터 같이 보시죠.”','Yoon: “I marked the patients needing assistance separately in Command’s requested personnel status. Let’s start with that list.”'):
          l('특재사에서는 실제 인원 확인 결과를 요청했다. 자동 배치표보다 먼저 현재 인원 현황을 대조해 볼 필요가 있다.','Command requested verified personnel accounting. It should be compared before the automated assignment table.');
      default:return '';
    }
  }
  function incomingEnding(id,lines,sd,run){
    var rows=incoming(sd).filter(function(row){return !!row.readDay});
    if(!rows.length)return lines;
    var shared=rows.filter(function(r){return r.decision==='shared'&&r.sharedDay&&Array.isArray(r.audience)&&r.audience.length});
    var classRead=rows.some(classified),classShared=shared.some(classified),en=getLocale()==='en';
    var l=function(ko,eng){return en?eng:ko},line='';
    var known=shared.length>0;
    var emergencyRead=rows.some(function(r){return incomingKind(r)==='emergency'});
    var emergencyShared=shared.some(function(r){return incomingKind(r)==='emergency'});
    if(id==='A'){
      line=known?l('간부들과 공유했던 사령부 전문을 지휘관 기록에 남겼다. 단말은 마지막까지 내 이행률을 표시하다가 닫혔다.','I kept the dispatch I shared with the officers in the command file. The terminal closed on its assessment of my compliance.'):
        l('사령부에서 받은 별도 전문이 지휘관 기록에 남아 있었다. 그 문안과 단말의 평가를 대조할 기회는 이제 끝났다.','Command’s separate dispatch remained in the commander’s records. The time to compare it against the terminal’s assessment had ended.');
    }else if(id==='B'||id==='G'){
      line=classShared?l('사령부의 지정 기준과 지부의 적성 판정을 함께 놓고 읽었던 순간이 떠올랐다. 그 차이를 간부들과 확인했다는 기록도 남겼다.','I remembered reading Command’s designation beside the branch’s hostile classification with the officers. I filed the record of that discrepancy too.'):
        classRead?l('지휘관 보관함의 전문에는 사령부의 지정 기록과 지부의 판정이 일치하지 않는다고 적혀 있었다. 마지막 기록에 그 출처와 확인 범위를 남겼다.','The dispatch in the command file said the branch’s assessment differed from Command’s designation. I recorded its source and verified scope in the final record.'):
        known?l('간부들과 대조했던 사령부의 요청과 지부 기록을 함께 보존했다. 누가 확인했고 누가 결정했는지가 남을 것이다.','I retained the dispatch and the records we examined with the officers. They identify who verified the facts and who made the decisions.'):
        l('사령부의 별도 요청과 지부의 자동 보고를 나란히 두었다. 마지막 기록에 그 차이를 적었다.','I put Command’s separate request beside the automated branch report and recorded the difference.');
    }else if(id==='D'||id==='E'||id==='E_bad'||id==='E_c'){
      if(emergencyShared)line=l('간부들과 전문을 공유하면서 확인한 비상 연락 절차와 인원 인계 조건을 자료에 남겼다. 확보한 기록은 각자 맡은 사람을 챙기기 위한 것이기도 했다.','The briefings where we shared Command’s dispatches left us with the emergency contact and handover procedures. The records were also for the people each of us was responsible for.');
      else if(emergencyRead)line=l('사령부의 전문을 다시 떠올렸다. 확인된 인원과 미확인 인원을 구분하라는 지시가 있었다. 그 명단을 끝까지 확인하는 책임은 내게 있었다.','I remembered Command’s dispatch. It called for separating confirmed personnel from those unaccounted for. I carried responsibility for that roll call to the end.');
      else if(known)line=l('간부들과 대조해 두었던 특재사 전문과 지부 기록을 한 번 더 떠올렸다. 각자 지킬 사람과 맡을 책임은 이미 알고 있었다.','I recalled the SDAC dispatches we had compared with branch records. We already knew who each of us was accountable for.');
      else line=l('지휘관 기록에 남긴 사령부 전문을 생각했다. 그 내용까지 간부들에게 확인받지는 못했지만, 마지막 인원 확인은 내가 맡아야 했다.','I thought of Command’s dispatch in my file. I had not verified it together with the officers, but the last personnel accounting remained my responsibility.');
    }else if(id==='I'){
      line=known?l('간부들과 공유했던 사령부 전문과 각 부서의 의견을 인계 기록에 남겼다. 이 자료들이 이후 어떻게 처리될지는 확인할 수 없었다.','I left Command’s dispatch and the officers’ remarks in the handover record. There was no way to verify what would happen to those records afterward.'):
        l('지휘관 보관함의 사령부 전문도 인계 기록에 남겨 두었다. 그 내용을 다시 확인할 기회는 이제 없었다.','I left Command’s dispatch from my file with the handover records. I no longer had the opportunity to review it.');
    }else if(id==='H'){
      line=known?l('전문을 확인했던 부서들의 기록을 로컬 지휘망에 남겼다. 공식 연락과 현장 명령은 새 단말에서 직접 확인할 수 있도록 정리했다.','I retained the departments’ dispatch records on local command systems. Official communications and field orders could now be verified directly from the new terminal.'):
        l('지휘관 보관함의 사령부 전문은 따로 옮겼다. 새 지휘 체계에서도 공식 연락과 운영 기록의 출처를 내가 확인해야 한다.','I moved Command’s dispatches from the command file separately. Under the new command system I still have to verify official contact and the sources of operating records.');
    }else if(id==='TIME_UP'||id==='C_c'||id==='C_r'||id==='C_t'||id==='C_o'){
      if(rows.some(function(r){return incomingKind(r)==='emergency'}))line=l('비상 상황을 묻던 사령부 전문에는 인원과 지원 조건을 확인하라고 적혀 있었다. 모든 항목에 답을 남길 수는 없었다.','Command’s emergency dispatch requested personnel status and support requirements. I could not complete every item.');
    }
    if(!line)return lines;
    var extra=[line];
    if(rows.some(function(r){return r.id==='SDAC-NACK'}))extra.push(l('내가 직접 보낸 별도 회신의 접수 기록도 남아 있다.','The acknowledgment of my own interim reply remains in the file.'));
    if(typeof SDACMail!=='undefined'){var note=SDACMail.endingNote(id,sd,en);if(note)extra.push(note);}
    return lines.length?lines.slice(0,-1).concat([''],extra,['',lines[lines.length-1]]):extra;
  }


  function morning(sd,stats,logs,cooldowns,act){
    var reportDay=schedule[stats.day];
    if(!reportDay||cycle(sd,reportDay))return null;
    var report=sd&&sd[reportDay],key=report&&report.key,reply=null;
    if(sd&&sd.mailVersion&&(!report||report.submittedDay>reportDay)){
      return {state:setCycle(sd,reportDay,{day:stats.day,reply:null,orders:{},status:report?'late-filed':'awaiting-report'}),card:null};
    }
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
    if(card&&card.mailFollowup)return SDACMail.chooseCard(sd,card,dir,day);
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
    if(card.mailFollowup)return SDACMail.cardCopy(card,en);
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
    if(!c.reply&&c.status==='awaiting-report'&&!report)rows.push(l('직통 단말에서 보고 제출 대기','Outstanding in command terminal'));
    else if(!c.reply&&report&&report.submittedDay>day)rows.push(l('지연 보고 접수 · 특재사 회신 대기','Late report filed · Awaiting SDAC response'));
    else if(!c.reply)rows.push(l('별도 추가 배정 없음','No additional allocation'));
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
    incoming:incoming,incomingKey:incomingKey,eveningInbox:eveningInbox,receiveEvening:receiveEvening,readIncoming:readIncoming,
    incomingView:incomingView,incomingStory:incomingStory,incomingEnding:incomingEnding,pendingIncoming:pendingIncoming,requestPending:requestPending,incomingKind:incomingKind,
    decideIncoming:decideIncoming,replyIncoming:replyIncoming,incomingReactions:incomingReactions,officers:officers};
})();
