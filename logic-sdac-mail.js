// The command terminal is session-scoped. Dates are actual duty dates.
var SDACMail=(function(){
  var names={haeun:['서하은','Seo Hae-eun'],doyun:['강도윤','Kang Do-yun'],sejin:['윤세진','Yoon Se-jin'],jaehyuk:['임재혁','Lim Jae-hyeok']};
  var extraRequests={
    'SDAC-I01':{prompt:['확인된 접촉·위협 행위와 지부의 대응 근거를 구분해 회신할 것.','Reply with verified contact, hostile actions and the grounds for the branch response, separately.'],
      reply:['확인한 외부 인원 관련 기록과 대응 판단의 근거를 제출했다. 소속과 위협 여부 중 확인되지 않은 부분은 따로 표시했다.','I submitted verified external contact records and the grounds for our response, identifying any unconfirmed affiliation or threat.']},
    'SDAC-I02':{prompt:['현재 확보한 봉쇄선 손상 증거와 침입자 식별 범위를 회신할 것.','Reply with the evidence recovered from the breach and the current scope of identification.'],
      reply:['봉쇄선 손상에 관한 확인 자료와 미확인 사항을 구분해 보고했다.','I reported the confirmed breach evidence and distinguished the outstanding identification issues.']},
    'SDAC-I07':{prompt:['작전 지시 발신처, 현장 조치 및 확인된 인원·장비 피해를 구분해 회신할 것.','Identify the issuing authority, field actions and verified casualties or equipment damage separately.'],
      reply:['작전 경위와 현재 확인 가능한 자료를 제출했다. 아직 확인하지 못한 피해와 지시 기록은 보완 항목으로 남겼다.','I submitted the operation account and available verified material, listing unconfirmed damage and orders for follow-up.']}
  };
  var reasons={
    operations:['현장 상황 대응으로 회신이 늦었습니다.','Operational response delayed my reply.'],
    verification:['자료의 출처와 현황을 확인하는 데 시간이 필요했습니다.','I needed additional time to verify the sources and current status.'],
    command:['지휘관 판단에 따라 보고를 일시 보류했습니다.','I held the report temporarily at my discretion as commander.']
  };
  var relevant={
    classification:['doyun','jaehyuk','haeun'],evidence:['jaehyuk','haeun','doyun'],
    staff:['haeun','doyun','sejin'],authority:['haeun','jaehyuk','doyun'],
    emergency:['doyun','sejin','haeun','jaehyuk']
  };
  function local(pair,en){return pair[en?1:0]}
  function name(key,en){return names[key]?local(names[key],en):key}
  function currentDay(stats,phase){return phase==='evening'?stats.day-1:stats.day}
  function request(row){
    if(!row)return null;
    var data=SDAC_INCOMING_TEXT[row.id],variant=data&&data.variants[row.variant];
    if(data&&data.request&&variant&&variant.request!==false)return {prompt:data.request,reply:data.reply};
    return row.mailRequestDay&&extraRequests[row.id]||null;
  }
  var outgoingBodies={
    'SDAC-I01':['외부 인원과의 접촉 경위 및 위협 여부를 확인 가능한 범위에서 보고합니다. 지부의 대응 근거와 신원 확인 기록은 구분해 첨부했습니다. 미확인 사항은 추가 확인 후 보고하겠습니다.','I am reporting external contact and threat status to the extent verified. The basis for the branch response and identification records are provided separately. I will report further findings as they become available.'],
    'SDAC-I02':['봉쇄선 손상에 관한 현재 확인 자료를 첨부합니다. 침입자 식별 여부와 현장 피해 기록은 구분했으며 미확인 사항은 별도 조사 중입니다.','Attached is the available verified material on the perimeter breach. Identification and field damage records are separate. Unconfirmed items remain under review.'],
    'SDAC-I07':['작전 경위와 발령 기록, 현장 조치에 관한 확인 자료를 제출합니다. 인원 및 장비 피해 중 아직 확인하지 못한 사항은 보완 보고하겠습니다.','I submit the available operation account, issuing records and field actions. Outstanding personnel and equipment damage will be covered in a supplementary report.'],
    'SDAC-N02':['현 교대 편성과 필수 물자 소요를 확인한 범위에서 보고합니다. 긴급 변동 사항은 지정 연락선으로 추가 통보하겠습니다.','I report current duty assignments and essential supply requirements within the verified scope. Urgent changes will be relayed through the designated channel.'],
    'SDAC-N03':['확인 가능한 접속 시각과 발신 기관, 원본 보존 현황을 회신합니다. 발신처가 확정되지 않은 기록은 미확인으로 표시했습니다.','I submit verified access times, issuing authorities and the status of retained originals. Unverified sources are marked accordingly.'],
    'SDAC-N04':['현재 확인한 지휘·인계 기록을 제출합니다. 명령의 발령 및 승인 경위 중 확인되지 않은 부분은 원본을 보존한 상태로 추가 확인하겠습니다.','I submit the available verified command and handover records. Outstanding issuing and authorization details will be checked with the originals preserved.'],
    'SDAC-N05':['현재 확인된 인원 현황과 필요한 비상 지원 항목을 보고합니다. 부상자 및 미복귀 현황, 인계 지점에 변동이 있을 경우 갱신하겠습니다.','I report verified personnel status and emergency support requirements. I will update casualty and missing-person accounting and any change to the handover point.']
  };
  function outgoing(row,en,reason){
    if(!request(row))return '';
    var body=outgoingBodies[row.id],explanation=reasonText(reason||row.delayReason,en);
    return (body?local(body,en):local(request(row).reply,en))+(explanation?'\n\n'+explanation:'');
  }
  function due(row){return row.mailRequestDay||row.day}
  function pending(row){return !!request(row)&&row.reply!=='send'}
  function delay(row,day){return Math.max(0,(row.reply==='send'?row.replyDay:day)-due(row))}
  function grade(days){return days>=3?'overdue':days>0?'late':'prompt'}
  function reasonValid(reason){return Object.prototype.hasOwnProperty.call(reasons,reason)}
  function reasonText(reason,en){return reasonValid(reason)?local(reasons[reason],en):''}
  function labelDelay(days,en){return days>0?(en?days+' day'+(days===1?'':'s')+' overdue':'답변 '+days+'일 지연'):(en?'Reply due':'회신 대기')}
  function reportTask(sd,day,today){
    var report=sd&&sd[day],cycle=SDACOps.cycle(sd,day);
    // A local draft created in this version has never been received by Command.
    // Preserve the disposition of local-only records from earlier builds.
    var localDraft=!!(report&&report.to==='in'&&report.submittedDay);
    var closed=!!report&&!localDraft||!!(cycle&&cycle.corrected);
    var legacyOrder=!!(!report&&cycle&&cycle.reply&&/-LATE$/.test(cycle.reply)&&!Object.keys(cycle.orders||{}).length);
    return {key:'report:'+day,kind:'report',day:day,delay:Math.max(0,today-day),closed:closed,localDraft:localDraft,blocked:legacyOrder,report:report||null};
  }
  function taskRows(sd,day){
    var out=SDAC.days.filter(function(d){return d<=day}).map(function(d){return reportTask(sd,d,day)}).filter(function(t){return !t.closed});
    SDACOps.incoming(sd).forEach(function(row){
      if(row.day<=day&&pending(row))out.push({key:'mail:'+SDACOps.incomingKey(row),kind:'mail',day:due(row),delay:delay(row,day),row:row});
    });
    return out.sort(function(a,b){return a.day-b.day});
  }
  function canFile(sd,day,today){
    if(!Number.isInteger(today)||today<day||today>35||SDAC.days.indexOf(day)<0)return false;
    var task=reportTask(sd,day,today);
    return !task.closed&&!task.blocked;
  }
  function rowByKey(sd,key){return SDACOps.incoming(sd).find(function(row){return SDACOps.incomingKey(row)===key})}
  function replaceRow(sd,row,next){
    return Object.assign({},sd,{incoming:sd.incoming.map(function(r){return r===row?next:r})});
  }
  function audience(row){return Array.isArray(row&&row.audience)?row.audience:[]}
  function known(row,key){return audience(row).some(function(a){return a&&a.key===key})}
  function rolesFor(row){return relevant[SDACOps.incomingKind(row)]||relevant.authority}
  function briefingDelta(row,key,choice,act,tier){
    if(row.id==='SDAC-NREM')return 0;
    if(rolesFor(row).indexOf(key)<0)return choice==='coordinate'?-1:0;
    if(choice==='limited')return 1;
    return tier==='low'&&act===2&&SDACOps.incomingKind(row)==='classification'?1:2;
  }
  function share(sd,key,keys,day,act,logs,trust){
    var row=rowByKey(sd,key);
    if(!row||!Array.isArray(keys)||day<row.day||day>35)return sd;
    var selected=SDACOps.officers(logs,trust).filter(function(a){return keys.indexOf(a.key)>=0&&!known(row,a.key)});
    if(!selected.length)return sd;
    var recipients=selected.map(function(a){
      return Object.assign({},a,{sharedDay:day,sharedAct:act,tier:getTrustTier(trust,a.key)});
    });
    return replaceRow(sd,row,Object.assign({},row,{readDay:row.readDay||day,decision:'shared',decisionDay:row.decisionDay||day,
      sharedDay:row.sharedDay||day,audience:audience(row).concat(recipients)}));
  }
  function hold(sd,key,day){
    var row=rowByKey(sd,key);
    if(!row||row.decision||day<row.day||day>35)return sd;
    return replaceRow(sd,row,Object.assign({},row,{readDay:row.readDay||day,decision:'private',decisionDay:day}));
  }
  function pendingBriefings(sd,logs){
    var out=[];
    SDACOps.incoming(sd).forEach(function(row){
      audience(row).forEach(function(a){
        if(a&&a.sharedDay&&!a.discussion&&!isOfficerAbsent(a.key,logs))
          out.push({mail:SDACOps.incomingKey(row),key:a.key,day:a.sharedDay});
      });
    });
    return out.sort(function(a,b){return a.day-b.day});
  }
  function gaps(sd){return Array.isArray(sd&&sd.mailGaps)?sd.mailGaps:[]}
  function activeGaps(sd,logs){
    return gaps(sd).filter(function(g){return g.status!=='resolved'&&!isOfficerAbsent(g.peer,logs)&&!isOfficerAbsent(g.excluded,logs)});
  }
  function refresh(sd,day,act,logs,trust){
    if(!Number.isInteger(day)||day<1||day>35)return {state:sd,effects:[]};
    var state=sd&&sd.mailVersion?sd:Object.assign({},sd,{mailVersion:1}),effects=[];
    var rows=SDACOps.incoming(state),raw=Array.isArray(state.incoming)?state.incoming:[];
    // Previously informational incident directives now support an actual reply.
    // For an existing save their new response deadline starts when this feature opens.
    var updated=raw.map(function(row){
      return rows.indexOf(row)>=0&&extraRequests[row.id]&&!row.mailRequestDay?
        Object.assign({},row,{mailRequestDay:day}):row;
    });
    if(updated.some(function(r,i){return r!==raw[i]}))state=Object.assign({},state,{incoming:updated});
    var reminders=taskRows(state,day).filter(function(t){
      return t.delay>=3&&!t.blocked&&!SDACOps.incoming(state).some(function(r){return r.id==='SDAC-NREM'&&r.parent===t.key});
    }).map(function(t){
      return {id:'SDAC-NREM',variant:t.kind==='report'?'report':'request',parent:t.key,day:day,sourceDay:t.day};
    });
    if(reminders.length)state=Object.assign({},state,{incoming:(state.incoming||[]).concat(reminders)});
    if(act<2)return {state:state,effects:effects};
    var existing=gaps(state),added=[],officers=SDACOps.officers(logs,trust).map(function(a){return a.key});
    var currentTrust=Object.assign({},trust);
    function lose(key,amount){
      var before=Number(currentTrust[key])||0,after=Math.max(0,before+amount),delta=after-before;
      currentTrust[key]=after;
      if(delta)effects.push({key:key,delta:delta});
      return delta;
    }
    SDACOps.incoming(state).forEach(function(row){
      if(row.id==='SDAC-NACK'||row.id==='SDAC-NREM'||existing.some(function(g){return g.mail===SDACOps.incomingKey(row)}))return;
      var roles=rolesFor(row);
      var excluded=roles.find(function(k){return officers.indexOf(k)>=0&&!known(row,k)});
      var peer=audience(row).find(function(a){
        return a&&a.sharedDay&&a.discussion&&a.discussion.choice==='coordinate'&&Math.max(a.sharedDay,a.discussion.day)+(act>=3?1:2)<=day&&roles.indexOf(a.key)>=0&&officers.indexOf(a.key)>=0;
      });
      if(!excluded||!peer)return;
      var previous=existing.concat(added).filter(function(g){return g.status!=='resolved'&&
        (g.peer===peer.key&&g.excluded===excluded||g.peer===excluded&&g.excluded===peer.key)}).length;
      var impact=lose(excluded,(act>=3?-3:-2)-Math.min(previous,2)),peerImpact=lose(peer.key,previous?-2:-1);
      added.push({id:'gap:'+SDACOps.incomingKey(row),mail:SDACOps.incomingKey(row),peer:peer.key,excluded:excluded,
        day:day,act:act,status:'open',impact:impact,peerImpact:peerImpact,previousDisputes:previous});
    });
    if(added.length)state=Object.assign({},state,{mailGaps:existing.concat(added)});
    return {state:state,effects:effects};
  }
  function resolveKnownGaps(sd,key,officer,day,logs){
    var effects=[],changed=false;
    var next=gaps(sd).map(function(g){
      if(g.mail!==key||g.excluded!==officer||g.status==='resolved'||isOfficerAbsent(g.excluded,logs)||isOfficerAbsent(g.peer,logs))return g;
      changed=true;
      if(g.impact)effects.push({key:g.excluded,delta:-g.impact});
      if(g.peerImpact)effects.push({key:g.peer,delta:-g.peerImpact});
      return Object.assign({},g,{status:'resolved',resolvedDay:day});
    });
    return {state:changed?Object.assign({},sd,{mailGaps:next}):sd,effects:effects};
  }
  function discuss(sd,key,officer,choice,day,act,logs,trust){
    var row=rowByKey(sd,key),a=audience(row).find(function(entry){return entry.key===officer});
    if(!row||!a||!a.sharedDay||a.discussion||isOfficerAbsent(officer,logs)||['coordinate','limited'].indexOf(choice)<0)return null;
    var tier=getTrustTier(trust,officer),delta=briefingDelta(row,officer,choice,act,tier);
    var discussion={day:day,act:act,tier:tier,choice:choice,trustDelta:delta};
    var next=replaceRow(sd,row,Object.assign({},row,{audience:audience(row).map(function(entry){
      return entry===a?Object.assign({},entry,{discussion:discussion}):entry;
    })}));
    var resolved=resolveKnownGaps(next,key,officer,day,logs);
    return {state:resolved.state,effects:(delta?[{key:officer,delta:delta}]:[]).concat(resolved.effects)};
  }
  function resolveGap(sd,id,choice,day,act,logs,trust){
    var gap=activeGaps(sd,logs).find(function(g){return g.id===id});
    if(!gap)return null;
    if(choice==='limited'&&gap.status==='open'){
      var limited=Object.assign({},gap,{status:'limited',decisionDay:day});
      return {state:Object.assign({},sd,{mailGaps:gaps(sd).map(function(g){return g===gap?limited:g})}),effects:[{key:gap.excluded,delta:-1}]};
    }
    if(choice!=='share')return null;
    var next=share(sd,gap.mail,[gap.excluded],day,act,logs,trust);
    var conversation=discuss(next,gap.mail,gap.excluded,'coordinate',day,act,logs,trust);
    if(conversation)return conversation;
    return resolveKnownGaps(next,gap.mail,gap.excluded,day,logs);
  }
  function acknowledgmentCopy(row,en){
    if(!row.mailAction)return '';
    var subject={
      'SDAC-I01':['외부 인원 접촉 경위 및 지부 대응 근거에 관한 회신을 접수했다. 소속이 확인되지 않은 항목은 계속 분리해 기록할 것.','We received your account of external contact and the grounds for the branch response. Keep unverified affiliations separately recorded.'],
      'SDAC-I02':['봉쇄선 손상에 대한 확인 결과와 미확인 항목을 접수했다. 현장 자료의 원본을 보존할 것.','We received your perimeter breach findings and outstanding items. Preserve the original field material.'],
      'SDAC-I07':['작전 경위에 관한 회신을 접수했다. 발령 기록과 실제 조치, 피해 현황을 구분해 계속 보존할 것.','We received your operation account. Retain issuing records, actual field actions and damage accounting separately.'],
      'SDAC-N02':['근무 현황과 필수 물자 소요를 접수했다. 긴급 변동이 있을 경우 추가 통보할 것.','We received the roster and essential supply requirements. Report any urgent changes.'],
      'SDAC-N03':['접속 시각과 발신처 확인 자료를 접수했다. 원본을 계속 보존할 것.','We received access times and information on issuing sources. Preserve the originals.'],
      'SDAC-N04':['지휘·인계 기록에 대한 현재 확인 결과를 접수했다. 승인 주체와 실제 조치의 변경 기록을 보존할 것.','We received your verified command and handover status. Preserve changes in authorizations and actual actions.'],
      'SDAC-N05':['인원 현황 및 비상 지원 소요를 접수했다. 인계 지점이나 미복귀 인원에 변동이 발생하면 갱신할 것.','We received personnel accounting and emergency requirements. Update changes to handover points or unreturned personnel.']
    }[row.replyFor];
    if(!subject&&String(row.replyFor).indexOf('report:')===0){var reportDay=Number(row.replyFor.slice(7));subject=[reportDay+'일자 정기보고를 접수했다.','We received your Day '+reportDay+' regular report.'];}
    var copy={prompt:['기한 내 회신을 확인했다. 별도 지원 물자를 우선 배정한다. 수령 여부는 현장 지휘관이 결정할 것.','Your reply was received on time. A supplementary supply allocation is authorized. Receipt is at your discretion.'],
      late:['회신 지연을 확인했다. 이번 배정분은 이미 확정되어 잔여 물자 중 일부만 지원할 수 있다.','The reply was late. This allocation has already been finalized; only a limited portion of remaining supplies is available.'],
      overdue:['지연 사유는 접수했다. 이번 주기 별도 지원 배정은 만료되었다. 다음 정기보고에는 최신 현황과 필요 항목을 다시 확인해 제출할 것.','The explanation for your delay has been received. The supplementary allocation for this cycle has expired. Submit updated status and requirements in the next regular report.']};
    return (subject?local(subject,en)+'\n\n':'')+local(copy[grade(row.delayDays||0)],en);
  }
  function reminderView(row,en){
    if(row.id!=='SDAC-NREM')return '';
    var target=(row.parent||'').startsWith('report:')?(en?'Day '+row.sourceDay+' regular report':row.sourceDay+'일자 정기보고'):(en?'Dispatch '+(row.parent||'').slice(5):(row.parent||'').slice(5)+' 전문');
    return en?'Outstanding item: '+target: '미회신 항목 '+target;
  }
  function followupId(row){return 'SDAC-MAIL-'+String(row.replyFor||row.sourceDay).replace(/[^A-Za-z0-9-]/g,'-')}
  function cardCopy(card,en){
    if(!card||!card.mailFollowup)return null;
    var late=card.mailGrade==='late',overdue=card.mailGrade==='overdue',evidence=card.mailKind==='evidence',emergency=card.mailKind==='emergency';
    var msg=overdue?['특재사에서 지연된 회신의 접수 결과를 통보했다. 이번 주기 추가 배정은 종결되었다. 다음 정기보고에는 최신 소요 내역을 반영하라는 지시가 내려왔다.\n\n물류 담당자가 현재 재고를 다시 조사할 인력과 시간을 요청했다.','SDAC acknowledged the overdue reply. Supplementary allocations for this cycle are closed. Command instructed us to include updated requirements in the next regular report.\n\nStores requests time and personnel to reassess current stocks.']:
      late?['특재사의 차기 보급 차량 인수 명단에 뒤늦게 추가된 물자가 있다. 당초 배정 예정분은 다른 시설로 넘어갔고 잔여분만 확보되었다.','The next SDAC delivery manifest includes a reduced late allocation. The original supplies went to other facilities; only surplus stock is available.']:
      ['특재사에서 제때 제출한 현황을 바탕으로 추가 물자를 배정했다. 인수 목록이 도착했다. 현 편성에 적용할지 결정해야 한다.','SDAC allocated supplemental supplies using the timely status report. The manifest has arrived. Decide whether to accept it for the current roster.'];
    if(evidence)msg=overdue?['특재사는 지연된 확인자료에 대한 이번 주기 지원 배정을 종결했다. 다음 보고에 최신 확인 결과를 포함하라는 지시가 내려왔다.\n\n현재 원본을 다시 대조하려면 인력과 장비를 할당해야 한다.','SDAC closed this cycle’s allocation after the delayed records reply. The next report must include updated findings.\n\nComparing the originals again requires personnel and equipment.']:
      late?['특재사가 기록 확인에 쓸 장비와 소모품의 잔여 물량을 배정했다. 지원은 당초 규모보다 줄었다.','SDAC allocated surplus equipment and consumables for records verification. The allocation is smaller than initially planned.']:
      ['특재사가 제출 자료의 접수를 확인하고 기록 대조 및 원본 보존에 필요한 물자를 별도로 배정했다. 인수 명단이 도착했다.','SDAC acknowledged the submitted material and allocated supplies for records verification and custody of originals. The manifest has arrived.'];
    if(emergency)msg=overdue?['특재사는 앞선 비상 지원 배정이 만료됐다고 통보했다. 인원 현황과 인계 조건을 다시 확인한 자료가 필요하다는 지시다.\n\n현장 인력을 분배해 현황부터 갱신할 수 있다.','SDAC reported that the prior emergency allocation expired. Updated personnel accounting and handover conditions are required.\n\nSome field staff can be assigned to update the status.']:
      late?['특재사가 인원 현황 회신을 접수했다. 이미 확정된 비상 보급 명단을 변경하기는 어려워, 남은 물량만 인수할 수 있다.','SDAC accepted the personnel update. The emergency delivery roster is already finalized; only remaining supplies are available.']:
      ['특재사가 확인된 인원 현황을 바탕으로 비상 물자를 추가 배정했다. 현장 대응과 인계 준비에 필요한 물량이다. 지부에서 인수 여부를 결정해야 한다.','SDAC authorized emergency supplies based on verified personnel accounting. They are intended for field response and handover preparation. The branch must decide whether to accept them.'];
    return {msg:local(msg,en),leftLabel:overdue?local(evidence?['원본 대조 결과를 다시 정리해 주게.','Update the original-record comparison.']:emergency?['남은 인원과 인계 소요를 다시 확인해.','Recheck personnel and handover requirements.']:['재고와 지원 소요를 다시 확인해.','Reassess stocks and support requirements.'],en):local(['이번 추가 물자를 인수하겠다고 회신해.','Confirm receipt of the additional supplies.'],en),
      rightLabel:overdue?local(['지금은 현장 대응에 인력을 남겨 둬.','Keep personnel available for operations.'],en):local(['당장은 필요 없다고 전달해.','Decline this allocation for now.'],en),
      leftResultMsg:overdue?local(evidence?['원본 대조 결과를 갱신하도록 지시했다. 이번 주기 추가 배정은 종료되었다.','An updated comparison of originals was ordered. This cycle’s allocation is closed.']:emergency?['잔여 인원과 인계 조건을 다시 확인하도록 지시했다. 이번 주기 추가 배정은 종료되었다.','Updated personnel and handover accounting was ordered. This cycle’s allocation is closed.']:['현 재고와 긴급 소요를 다시 조사하도록 지시했다. 이번 주기 추가 배정은 종료되었다.','A fresh assessment of stocks and urgent needs was ordered. This cycle’s allocation is closed.'],en):local(['특재사에 인수 의사를 전달했다. 일일 보급에서 해당 물자를 수령할 수 있다.','Acceptance was relayed to SDAC. The allocation is now available at daily settlement.'],en),
      rightResultMsg:overdue?local(['자료 갱신을 보류했다. 현재 지부 인력을 현장 대응에 유지한다.','The update was deferred. Current personnel remain assigned to operations.'],en):local(['추가 배정을 사양했다. 해당 물자는 다른 시설에 배정될 수 있다.','The additional allocation was declined and may go to other facilities.'],en)};
  }
  function dueCards(sd,day,act){
    var legacy=SDAC.days.filter(function(d){return d<day&&reportTask(sd,d,day).blocked}).map(function(d){return getDefinedCard(SDACOps.cycle(sd,d).reply)}).filter(Boolean);
    return legacy.concat(SDACOps.incoming(sd).filter(function(row){return row.id==='SDAC-NACK'&&row.mailAction&&row.readDay&&row.readDay<day&&!row.mailOrder;}).map(function(row){
      var card={id:followupId(row),act:[act],priority:'중',scheduledOnly:true,speaker:'sdac',img:row.variant==='evidence'?'card_scene_single_copy':'card_scene_rations',mailFollowup:SDACOps.incomingKey(row),mailGrade:grade(row.delayDays||0),mailKind:row.variant};
      var copy=cardCopy(card,false),overdue=card.mailGrade==='overdue';
      card.msg=copy.msg;
      card.left={label:copy.leftLabel,resultMsg:copy.leftResultMsg,fx:overdue?{r:-1,t:1}:{},g:0};
      card.right={label:copy.rightLabel,resultMsg:copy.rightResultMsg,fx:{},g:0};
      return card;
    }));
  }
  function chooseCard(sd,card,dir,day){
    var row=rowByKey(sd,card.mailFollowup);
    if(!row||row.mailOrder||!row.mailAction)return sd;
    return replaceRow(sd,row,Object.assign({},row,{mailOrder:{day:day,choice:dir,grade:card.mailGrade},mailReward:dir==='left'&&card.mailGrade!=='overdue'?'available':null}));
  }
  function rewardCopy(row,en){
    var limited=grade(row.delayDays||0)==='late';
    var title=row.variant==='evidence'?['특재사 기록 보존 지원','SDAC records support']:row.variant==='emergency'?['특재사 비상 물자 인수','SDAC emergency supply delivery']:['특재사 추가 물자 인수','SDAC supplementary supply delivery'];
    if(limited)title=[title[0]+' (제한 배정)',title[1]+' (limited)'];
    return {title:local(title,en),
      desc:limited?local(['지연 회신으로 재배정된 제한 물량을 인수한다.','Receive the reduced allocation made after the late reply.'],en):local(['승인된 추가 배정분을 인수해 다음 교대에 사용한다.','Receive the approved supplemental allocation for the next shift.'],en)};
  }
  function offerRewards(pool,sd){
    var rows=SDACOps.incoming(sd).filter(function(row){return row.mailReward==='available'});
    var base=pool.filter(function(r){return !r.mailReward});
    // One optional allocation per settlement; unclaimed allocations remain pending.
    if(!rows.length)return base;
    var row=rows[0],copy=rewardCopy(row,false),english=rewardCopy(row,true);
    return base.concat([{id:followupId(row)+'-SUPPLY',mailReward:SDACOps.incomingKey(row),title:copy.title,desc:copy.desc,titleEn:english.title,descEn:english.desc,fx:{r:grade(row.delayDays||0)==='late'?1:2}}]);
  }
  function claimReward(sd,reward,day){
    var row=reward&&rowByKey(sd,reward.mailReward);
    if(!row||row.mailReward!=='available')return sd;
    return replaceRow(sd,row,Object.assign({},row,{mailReward:'claimed',mailRewardDay:day}));
  }
  function briefingView(row,key,act,tier,en){
    var kind=SDACOps.incomingKind(row),base=SDAC_OFFICER_RESPONSES[kind]||SDAC_OFFICER_RESPONSES.authority;
    var reaction=local(base[key],en);
    if(row.id==='SDAC-NREM'){
      var notice={haeun:['“상황실에서 지연된 회신을 직접 확인하라고 했군요. 남은 보고 자료를 제가 정리하겠습니다.”','“The operations room is asking for overdue correspondence. I will organize the outstanding material.”'],
        doyun:['“현장 대응 때문에 지연된 건이면 부대 상황부터 정리해 올리겠습니다.”','“If field operations delayed the reply, I will prepare the unit status first.”'],
        sejin:['“의료나 연구 보고가 아직 필요한 거라면 제가 확인해서 드릴게요.”','“If medical or research information is still needed, I’ll check it for you.”'],
        jaehyuk:['“발신 기록과 수신 시각은 확인할 수 있습니다. 필요한 자료가 뭔지 알려 주십시오.”','“I can check transmission records and receipt times. Tell me which material you need.”']};
      reaction=local(notice[key],en);
    }
    var early={haeun:['공유 범위도 확인해 두겠습니다. 보고 기준부터 맞추면 되겠군요.','I will note who is briefed. Let us align our reporting procedures first.'],doyun:['제 임무에 관계된 부분부터 확인하겠습니다.','I will start with the parts relevant to my duties.'],sejin:['의료·연구 쪽에서 확인할 부분이 있으면 제가 맡을게요.','I can check anything relevant to medicine or research.'],jaehyuk:['원문과 접수 시각은 보존해 두겠습니다.','I will retain the original and receipt time.']};
    var crisis={haeun:['지금은 부서별 지시가 어긋나면 곤란합니다. 전달받은 범위를 정확히 기록하겠습니다.','We cannot afford conflicting departmental instructions now. I will record exactly what was shared.'],doyun:['현장에 내려갈 지시는 하나로 정해야 합니다. 시간이 없습니다.','We need a single set of orders for the field. We are running out of time.'],sejin:['지금 필요한 건 실제 현황이에요. 환자나 인원에 관한 판단이 엇갈리지 않게 해 주세요.','We need the actual situation now. Please make sure decisions about patients and personnel are consistent.'],jaehyuk:['연락선과 기록을 지금 확보해 두겠습니다. 나중에는 접속이 끊길 수도 있습니다.','I will secure the channel and records now. We may lose access later.']};
    var confidence={haeun:['변경되는 사항이 있으면 제게도 알려 주세요. 제가 정리하겠습니다.','Please let me know of any changes. I will keep the records in order.'],
      doyun:['다음 지시는 바로 전달해 주십시오. 제가 현장에서 책임지겠습니다.','Send the next order directly. I will take responsibility in the field.'],
      sejin:['제가 더 알아봐야 할 게 생기면 알려 주세요. 같이 확인해 볼게요.','If there is more I need to look into, let me know. We can check it together.'],
      jaehyuk:['자료가 더 들어오면 제게 넘겨 주세요. 지휘관님이 보신 기록하고 같이 대조해 보겠습니다.','Send me any additional material. I will compare it with the records you reviewed.']};
    var trust=tier==='low'?local(SDAC_OFFICER_GUARDED[key],en):tier==='high'||tier==='bond'?local(confidence[key],en):'';
    var orders={
      haeun:[['관련 부서와 지시를 조율해 주게. 필요한 사항은 내게 먼저 보고하고.','Coordinate the relevant departments. Bring any outstanding issues to me first.'],['네. 필요한 범위부터 정리해 보고드리겠습니다.','Yes. I will identify the necessary scope and report back.'],['지금은 자네만 알고 있게. 추가로 지시하겠네.','Keep this to yourself for now. I will issue further instructions.'],['알겠습니다. 공개 범위는 유지하겠습니다.','Understood. I will maintain the current circulation.']],
      doyun:[['현장 지시에 반영할 내용부터 검토해 주게.','Review what needs to be reflected in the field orders.'],['예. 전술팀 지시안을 정리해 올리겠습니다.','Yes, sir. I will prepare the tactical orders.'],['내용은 숙지하고, 작전 지시는 당분간 유지하지.','Keep this in mind and maintain the current field orders for now.'],['예. 추가 지시 전까지 현 편성을 유지하겠습니다.','Yes, sir. Current assignments stand until further orders.']],
      sejin:[['의료나 연구 쪽에서 확인할 부분을 정리해 주게.','Identify what medicine or research needs to check.'],['네. 확인한 것부터 정리해서 보고드릴게요.','Yes. I will report what I can verify first.'],['지금 맡은 진료와 연구는 예정대로 해. 이건 참고해 두고.','Continue your scheduled medical and research work. Keep this for reference.'],['알겠어요. 필요한 사항이 생기면 말씀드릴게요.','All right. I will bring anything relevant to you.']],
      jaehyuk:[['원문하고 지부 기록을 대조할 수 있겠나? 먼저 확인해 주게.','Can you compare this with our branch records? Do that first.'],['네. 원본을 보존하고 대조 결과를 따로 정리하겠습니다.','Yes. I will preserve the originals and prepare a separate comparison.'],['원문은 보관해 두고, 추가 조사는 내 지시가 있을 때까지 기다려 주게.','Keep the original and hold further inquiries until I give the order.'],['네. 원본하고 수신 시각만 보존해 두겠습니다.','Yes. I will keep the original and receipt time.']]
    }[key];
    var effect=briefingDelta(row,key,'coordinate',act,tier);
    var finalLine=local(orders[1],en),workload='';
    if(effect<0){
      var aside=key==='sejin'?['이 자료는 제가 직접 확인할 수 있는 범위가 좀 좁아요. 추가 조사를 맡으면 지금 진행 중인 연구나 진료 일정을 조정해야 해요.','There is only so much I can verify here. Taking on another inquiry means rearranging research or patient care.']:
        ['이 건은 다른 부서에서 확인해야 할 자료가 많습니다. 제가 별도로 맡으면 현재 점검 일정에 영향이 있을 것 같습니다.','Much of this material belongs to another department. Taking it on separately will affect my current maintenance schedule.'];
      workload=local(aside,en);
      finalLine=key==='sejin'?local(['네. 다만 기존 일정은 조금 늦어질 수 있어요.','Yes, although the current schedule may slip a little.'],en):local(['네. 기존 점검 일정은 조정하겠습니다.','Understood. I will adjust the current inspection schedule.'],en);
    }
    return {lines:[reaction,local((act>=3?crisis:early)[key],en)].concat(trust?[trust]:[]).concat(workload?[workload]:[]),
      choices:[{key:'coordinate',label:local(orders[0],en),reply:finalLine,effect:effect},
        {key:'limited',label:local(orders[2],en),reply:local(orders[3],en),effect:briefingDelta(row,key,'limited',act,tier)}]};
  }
  function gapView(g,en){
    var excluded=name(g.excluded,en),peer=name(g.peer,en);
    var objections={haeun:['지휘관님, 제가 받은 지시와 다른 부서에서 받은 지시가 다릅니다. 같은 기준으로 보고 자료를 작성해도 될지 확인하고 싶습니다.','Commander, the instructions I received differ from another department’s. I need to confirm whether our reports can use the same criteria.'],
      doyun:['지휘관님, 제가 받은 현장 지시하고 다른 부서 쪽에서 전달받은 내용이 다릅니다. 어느 내용을 기준으로 움직이면 됩니까?','Commander, my field orders differ from what the other department received. Which instructions should we act on?'],
      sejin:['지휘관님, 부서마다 확인해야 할 내용이 조금씩 달라요. 의료 쪽에서 어디까지 정리하면 되는지 알려 주실 수 있을까요?','Commander, the departments have different instructions about what to verify. Could you clarify what the medical team is responsible for?'],
      jaehyuk:['지휘관님, 다른 부서하고 자료를 대조하는데 제가 받은 기록에는 근거가 빠져 있습니다. 어떤 자료를 기준으로 확인하면 될까요?','Commander, while comparing records with another department, I found that my copy lacks the basis for an instruction. Which material should I use?']};
    var replies={haeun:['지휘관님께 별도로 전달받은 내용이 있습니다. 어디까지 공유할지 먼저 확인해야겠습니다.','I received separate information from the commander. We need to establish how widely it can be shared.'],
      doyun:['저는 지휘관님 지시대로 준비 중입니다. 세부 근거는 공개 범위를 확인하고 전달하겠습니다.','I am preparing in accordance with the commander’s orders. I can pass along the basis once circulation is authorized.'],
      sejin:['저도 전달받은 내용만 확인하고 있는 거예요. 나머지는 지휘관님께 먼저 여쭤보는 게 좋겠어요.','I am only working with the information I received. We should check the rest with the commander first.'],
      jaehyuk:['별도로 확인한 자료가 있습니다. 공개 승인이 있기 전까지는 원문을 넘길 수 없습니다.','I have separately reviewed material. I need clearance before forwarding the original.']};
    return {line:(en?excluded+' has found an instruction discrepancy while coordinating duties with '+peer+'.':excluded+'이 '+peer+'과 업무를 조율하던 중 서로 다른 지시를 전달받았다는 사실을 확인했다.')+
      (g.previousDisputes?(en?' Earlier differences between the same departments remain unresolved.':' 두 부서가 앞서 조율하지 못한 건도 아직 남아 있다.'):''),
      excludedLine:local(objections[g.excluded],en),peerLine:local(replies[g.peer],en),
      question:en?'Clarify the division of responsibilities, or allow both officers to review the original dispatch?':'두 사람의 담당 범위를 다시 정할까, 아니면 전문을 함께 확인하게 할까?'};
  }
  function contextLine(sd,cardId,day,en,logs){
    var cardRoles={'C-236':['jaehyuk','haeun'],'C-223':['jaehyuk'],'C-320':['haeun','jaehyuk'],'C-073':['haeun'],'RH-05':['haeun','jaehyuk'],'CA4-G002':['jaehyuk'],'CA4-C003':['haeun','doyun'],'A4-COMPLY-02':['doyun'],'CA4-R001':['haeun','sejin'],'CA4-R001B':['haeun','sejin'],'CA4-ESCAPE-OFFER':['doyun','haeun'],'A4-STAFF-REVIEW-01':['sejin','haeun']};
    var roles=cardRoles[cardId];if(!roles)return '';
    var gap=activeGaps(sd,logs).find(function(g){return g.day<=day&&(roles.indexOf(g.peer)>=0||roles.indexOf(g.excluded)>=0)});
    if(!gap)return '';
    var memory=en?'I recall the conflicting instructions '+name(gap.peer,true)+' and '+name(gap.excluded,true)+' received. ':
      name(gap.peer,false)+'과 '+name(gap.excluded,false)+'이 서로 다른 지시를 들고 왔던 일이 떠올랐다. ';
    if(['CA4-R001','CA4-R001B','CA4-ESCAPE-OFFER','A4-STAFF-REVIEW-01'].indexOf(cardId)>=0)return memory+local(['인원 명단과 인계 조건은 관련 부서가 동일한 기준으로 확인해야 한다.','The departments need a common basis for personnel accounting and handover conditions.'],en);
    if(cardId==='A4-COMPLY-02')return memory+local(['이번 작전의 승인 범위도 현장에 혼선이 없도록 전달해야 한다.','The scope of authorization must be conveyed clearly to the field this time.'],en);
    return memory+local(['이번 지시의 근거는 관련 부서가 같은 자료를 기준으로 확인하도록 해야겠다.','The departments should verify the basis for this order against the same records.'],en);
  }
  function endingNote(id,sd,en){
    if(['A','B','D','E','E_bad','E_c','G','H','I'].indexOf(id)<0)return '';
    var list=gaps(sd),unresolved=list.find(function(g){return g.status!=='resolved'});
    if(unresolved){
      var pair=name(unresolved.peer,en)+(en?' and ':'과 ')+name(unresolved.excluded,en);
      if(id==='D'||id==='E'||id==='E_bad'||id==='E_c')return en?pair+' had not received the same instructions. When we divided the duties for those leaving, that earlier gap still mattered.':pair+'이 전달받은 지시의 근거는 끝까지 같지 않았다. 남은 인원의 이동과 인계를 나눠 맡길 때 그 일이 다시 마음에 걸렸다.';
      if(id==='A')return en?pair+' still held different parts of the dispatch record. The final approval record retained those limits on circulation.':pair+'에게 전달한 전문의 범위는 끝까지 달랐다. 마지막 결재 기록에 각자의 공개 범위를 남겼다.';
      return en?pair+' had worked from different parts of Command’s correspondence. The unresolved difference remained in the records we left.':pair+'이 확인한 특재사 전문의 범위는 달랐다. 끝내 조율하지 못한 지시의 근거도 기록에 남았다.';
    }
    if(list.length)return en?'The officers eventually reconciled the instructions they had received. I recorded who verified the dispatches and how our duties were coordinated.':'간부들과 서로 알고 있던 지시 내용을 끝내 맞췄다. 누가 전문을 확인했고 어떻게 업무를 조율했는지도 기록에 남겼다.';
    var rows=SDACOps.incoming(sd);
    if(rows.some(function(row){return row.readDay&&pending(row)}))return en?'Some dispatches still had no reply when I closed the command terminal. Their outstanding items remained in the record.':'직통 단말을 닫을 때까지 회신하지 못한 전문도 있었다. 미처 처리하지 못한 항목을 기록에 남겼다.';
    var allocation=rows.find(function(row){return row.mailReward==='claimed'});
    if(allocation&&(id==='D'||id==='E'||id==='E_bad'||id==='E_c'))return en?'The supplemental supply receipts remained with the personnel and handover records. The timing of the earlier replies had changed what was available to us.':'특재사에서 추가로 받은 물자의 인수 기록도 인원 현황 및 인계 자료에 포함했다. 앞서 회신한 시점에 따라 확보한 물자의 양이 달라졌었다.';
    return '';
  }
  return {names:names,name:name,currentDay:currentDay,request:request,outgoing:outgoing,due:due,pending:pending,delay:delay,grade:grade,reasons:reasons,reasonValid:reasonValid,reasonText:reasonText,labelDelay:labelDelay,
    reportTask:reportTask,taskRows:taskRows,canFile:canFile,rowByKey:rowByKey,audience:audience,known:known,share:share,hold:hold,pendingBriefings:pendingBriefings,gaps:gaps,activeGaps:activeGaps,refresh:refresh,discuss:discuss,resolveGap:resolveGap,
    acknowledgmentCopy:acknowledgmentCopy,reminderView:reminderView,dueCards:dueCards,cardCopy:cardCopy,chooseCard:chooseCard,offerRewards:offerRewards,claimReward:claimReward,briefingView:briefingView,gapView:gapView,contextLine:contextLine,endingNote:endingNote};
})();
