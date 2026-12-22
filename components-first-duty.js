// ACT I. Keep the drawn card and the saved dialogue / evening key intact.
var FirstDuty = (function(){
  var officers = {
    haeun:    {name:'서하은', log:'LOG-INTRO-SH', card:'CA-032', mission:'M-005', chat:'haeun_1_2-5'},
    doyun:    {name:'강도윤', log:'LOG-INTRO-KD', card:'CA-031', mission:'M-001', chat:'doyun_1_2-5'},
    sejin:    {name:'윤세진', log:'LOG-INTRO-YS', card:'CA-012', mission:'M-002', chat:'sejin_1_2-4'},
    jaehyuk:  {name:'임재혁', log:'LOG-INTRO-IJ', card:'C-196', mission:'M-004', chat:'jaehyuk_1_2-5'}
  };
  var keys=Object.keys(officers);
  var introIds=keys.map(function(k){return 'dlg_'+k+'_01'});
  function text(scene,id){return FIRST_DUTY_LINES[scene][id][getLocale()==='en'?1:0]}
  function label(ko,en){return getLocale()==='en'?en:ko}
  function allowed(k,logs){
    return officers[k]&&logs.indexOf(officers[k].log)>=0&&!isOfficerAbsent(k,logs)&&
      !(k==='doyun'&&logs.indexOf('LOG-DOYUN-MINOR-WOUND')>=0);
  }
  // A consumed card and a single, matching journal entry must agree.
  function decision(id,day,cd){
    if(!(day>0)||!cd||cd[id]!==day)return null;
    var hits=Journal.read().filter(function(e){return e&&e.t==='card'&&e.act===1&&e.day===day&&e.id===id});
    return hits.length===1&&hits[0].edition===id&&['left','right'].indexOf(hits[0].d)>=0?hits[0].d:null;
  }
  function edition(card,stats,act,flags,logs,cd){
    if(!card||act!==1||!flags.duty)return null;
    var id=card.id,prev=stats.day-1;
    if(id==='CA-004'&&stats.day===1&&flags.duty.welcome&&flags.duty.dlg_doyun_01===0&&allowed('doyun',logs))return 'CA-004-PATROL';
    if(id==='C-329'&&(decision('C-196',prev,cd)||decision('CA-031',prev,cd)))return 'DRAFT-LIFE-01';
    if(id==='C-332'&&(decision('CA-032',prev,cd)||decision('C-198',prev,cd)))return 'DRAFT-LIFE-02';
    var k=keys.find(function(k){return officers[k].card===id});
    if(k&&allowed(k,logs))return id;
    return null;
  }
  function local(pair){return label(pair[0],pair[1])}
  function cardCopy(id,p){
    if(!id)return null;
    var prefix='',sources=id==='DRAFT-LIFE-01'?['C-196','CA-031']:id==='DRAFT-LIFE-02'?['CA-032','C-198']:[];
    sources.some(function(source){
      var side=decision(source,p.day-1,p.cooldowns);
      if(side)prefix=local(DUTY_LIFE[source][side==='left'?0:1])+'\n\n';
      return !!side;
    });
    var body=text(id,'body');
    if(id==='CA-012'&&p.cooldowns&&p.cooldowns['CA-005']<p.day){
      var previous=recordedCardDirection('CA-005',p.cooldowns['CA-005']);
      if(previous){
        var opening=previous==='left'?
          label('윤세진이 발자국을 발견했던 구역의 관찰 기록을 지난주 것과 함께 가져왔습니다.','Yoon brings the observation records from the area where the tracks were found, along with last week’s records.'):
          label('윤세진이 지난번 살펴봤던 주간 관측표의 원본 기록 두 장을 가져왔습니다.','Yoon brings the two original observation sheets from the weekly figures we looked at earlier.');
        body=opening+'\n\n'+body.split('\n\n').slice(1).join('\n\n');
      }
    }
    return {msg:prefix+body,leftLabel:text(id,'left'),rightLabel:text(id,'right')};
  }
  function fieldLink(p,node,field){
    var id=p.missionId;
    if(!p.duty||!DUTY_RETURNS[id]||!DUTY_RETURNS[id][node])return null;
    var k=keys.find(function(k){return officers[k].mission===id});
    if(!allowed(k,p.logs))return null;
    var card=officers[k].card,day=p.cooldowns&&p.cooldowns[card];
    var side=day<=p.day&&decision(card,day,p.cooldowns);
    var intro=p.duty['dlg_'+k+'_01'];
    if(!side&&intro!==0&&intro!==1)return null;
    var link={key:k,source:side||(intro===0?'first':'second'),mission:id,returnNode:node};
    if(id==='M-002'&&field&&field.gangwonEncounter){link.gangwonEncounter=true;link.rank=field.rank;}
    return link;
  }
  function orders(state){
    if(state.mission==='M-002'&&state.gangwonEncounter)return DUTY_SHELL_HANDOVER;
    return (state.source==='right'||state.source==='second'?DUTY_ALTERNATE_ORDERS:DUTY_HANDOVER)[state.key];
  }
  function recordedOrder(report){return local(orders(report)[report.choice===0?'a':'b'])}
  function field(state){
    var k=state.key,lines=orders(state),s='FIELD.'+state.mission,n=state.choice;
    function row(id,pair){return {scene:s,id:id,bg:'comms',who:k,text:local(pair)}}
    var shell=state.mission==='M-002'&&state.gangwonEncounter,returnCopy=DUTY_RETURNS[state.mission][state.returnNode];
    if(shell){
      var good=state.rank==='great'||state.rank==='success';
      var key=good&&state.returnNode==='analyze'?'analyzeGood':good&&state.returnNode==='sejin_decoy'?'sejinGood':state.returnNode;
      returnCopy=DUTY_SHELL_HANDOVER.returns[key];
    }
    var prompt=row(state.source,shell?DUTY_SHELL_HANDOVER.prompt:DUTY_HANDOVER[k][state.source]);
    prompt.options=[local(lines.a),local(lines.b)];prompt.field='choice';prompt.picked=n;
    var a=[row(state.returnNode,returnCopy),prompt];
    if(n===0||n===1)a.push(row('reply'+n,lines['r'+n]));
    return a;
  }
  function summary(report){return local(orders(report)['night'+report.choice])}
  function reportTitle(report){
    return report.reportDay?label('DAY '+report.reportDay+' 임무 보고','DAY '+report.reportDay+' · FIELD DEBRIEF'):label('임무 보고','FIELD DEBRIEF');
  }
  function reportLine(report){
    return {scene:'FIELD.'+report.mission,id:'night'+report.choice,who:report.key,bg:'comms',reportTitle:reportTitle(report),text:summary(report)};
  }
  // Mission results and acknowledgments already travel together in session saves and snapshots.
  // Old journals have at most one record per mission/day; newer entries also identify the card turn.
  function missionReports(p,k){
    if(!p.duty||!officers[k])return [];
    var reports=[],seen=Object.create(null),lastDay=p.day-1;
    Journal.read().forEach(function(e){
      var h=e&&e.handoff,day=e&&Number(e.day);
      if(!h||e.t!=='mission'||e.id!==officers[k].mission||h.mission!==e.id||h.key!==k||
        !Number.isInteger(day)||day<1||day>lastDay||(h.choice!==0&&h.choice!==1)||
        ['left','right','first','second'].indexOf(h.source)<0||
        !DUTY_RETURNS[h.mission]||!DUTY_RETURNS[h.mission][h.returnNode])return;
      var turn=Number.isInteger(e.reportTurn)?e.reportTurn:'legacy';
      var id='field-debrief:'+day+':'+e.id+':'+turn;
      if(seen[id])return;
      seen[id]=true;
      reports.push(Object.assign({},h,{reportDay:day,reportKey:id}));
    });
    return reports.sort(function(a,b){return a.reportDay-b.reportDay});
  }
  function restoreReport(p,visit){
    var old=visit&&visit.report;
    if(!old||old.reportKey)return visit;
    // BUILD 538 stored the selected report in the current scene, but not its independent read identity.
    var match=missionReports(p,old.key).filter(function(r){
      return r.reportDay===p.day-1&&r.mission===old.mission&&r.returnNode===old.returnNode&&
        r.source===old.source&&r.choice===old.choice;
    }).pop();
    return match?Object.assign({},visit,{report:match}):visit;
  }
  function pendingReports(p,k){
    var officer=officers[k],logs=p.logs||[];
    if(!officer||logs.indexOf(officer.log)<0||isOfficerAbsent(k,logs))return [];
    var used=p.usedEvening||[],completed=restoreReport(p,p.progress);
    var justRead=completed&&completed.finished&&completed.report&&completed.report.reportKey;
    return missionReports(p,k).filter(function(r){return r.reportKey!==justRead&&used.indexOf(r.reportKey)<0});
  }
  function followup(p,k){return pendingReports(p,k)[0]||null}
  // The original order is already in the session journal (or the ACT08 note).
  // Bind its follow-up to the actual card and date, separate from a general call.
  function orderRecords(p,k){
    if(!p.duty||!allowed(k,p.logs||[]))return [];
    var officer=officers[k],recall=k==='doyun'?'C-199':k==='haeun'?'C-201':null;
    var cards=[officer.card,recall].filter(Boolean),entries=Journal.read(),lastDay=p.day-1;
    var records={};
    function add(id,day,dir){
      if(!Number.isInteger(day)||day<1||day>lastDay||(dir!=='left'&&dir!=='right'))return;
      var key='order-call:'+day+':'+id;
      if(Object.prototype.hasOwnProperty.call(records,key)){
        if(records[key]&&records[key].dir!==dir)records[key]=null;
        return;
      }
      records[key]={key:key,card:id,day:day,dir:dir,contact:k,recall:id===recall};
    }
    entries.forEach(function(e){
      if(e&&e.t==='card'&&e.act===1&&e.edition===e.id&&cards.indexOf(e.id)>=0)add(e.id,Number(e.day),e.d);
    });
    var note=recall&&p.notes&&p.notes[recall];
    if(note)add(recall,note.day,note.dir);
    return Object.values(records).filter(Boolean).sort(function(a,b){return a.day-b.day});
  }
  function restoreOrder(p,visit){
    if(!visit||visit.orderFollowup||!visit.contact||!visit.duty)return visit;
    var d=visit.duty,officer=officers[visit.contact];
    if(!officer)return visit;
    var card=d.recall?d.recall.id:d.side?officer.card:null,dir=d.recall?d.recall.dir:d.side;
    var match=orderRecords(p,visit.contact).find(function(r){return r.day===p.day-1&&r.card===card&&r.dir===dir});
    return match?Object.assign({},visit,{orderFollowup:match}):visit;
  }
  function pendingOrders(p,k){
    var used=p.usedEvening||[],completed=restoreOrder(p,p.progress),justRead=completed&&completed.finished&&completed.orderFollowup;
    return orderRecords(p,k).filter(function(r){return (!justRead||justRead.key!==r.key)&&used.indexOf(r.key)<0});
  }
  function orderDuty(order,trust){
    var d={key:order.contact,tier:getTrustTier(trust,order.contact)};
    if(order.recall)d.recall={id:order.card,dir:order.dir};
    else d.side=order.dir;
    return d;
  }
  function orderTitle(order){
    return label('DAY '+order.day+' 지시 후속','DAY '+order.day+' · ORDER FOLLOW-UP');
  }
  function result(id,dir){return id&&FIRST_DUTY_LINES[id]&&FIRST_DUTY_LINES[id][dir+'Result']?text(id,dir+'Result'):null}
  function contact(p,k,chat,used){
    if(k==='doyun'&&chat&&chat.responseKey==='doyun_gangwon_record'&&!used&&!isOfficerAbsent(k,p.logs))return {key:chat.responseKey};
    if(!p.duty||!chat||used||!allowed(k,p.logs)||chat.priority==='event'||chat.priority==='urgent')return null;
    var info=officers[k],rk=getEveningResponseKey(chat);
    if(!getEveningResponse(chat,p.trust))return null;
    if(k==='doyun'&&chat.responseKey==='doyun_g1_2')return {key:'doyun_g1_2'};
    if(p.act!==1||chat.responseKey||rk!==info.chat||chat.dayMin!==2)return null;
    return {key:k,side:decision(info.card,p.day-1,p.cooldowns),tier:getTrustTier(p.trust,k)};
  }

  function line(scene,id,who,bg){
    return {scene:scene,id:id,who:who||'lee',bg:bg||'command',text:text(scene,id)};
  }
  function add(lines,scene,ids,who,bg){
    ids.forEach(function(id){lines.push(line(scene,id,who,bg))});
  }
  function welcome(day,act,duty,logs){
    if(day!==1||act!==1||!duty||!duty.welcome)return null;
    var order=duty.route==='right'?['haeun','doyun','jaehyuk','sejin']:['haeun','jaehyuk','doyun','sejin'];
    var k=order.find(function(key){return logs.indexOf(officers[key].log)<0});
    if(!k)return null;
    return {id:'dlg_'+k+'_01',card:({haeun:null,jaehyuk:'CA-003',doyun:'CA-004',sejin:'CA-005'})[k]};
  }
  function opening(){var a=[];add(a,'VN07.OPEN',['folder','pen','permission']);return a}
  function handover(){return [line('VN07.BRIEF','handover')]}
  function interview(d,progress,duty){
    var a=[],k=keys[introIds.indexOf(d.id)],pre=progress.prelude,route=duty.route;
    var receipt=progress.receipt;
    if(!pre&&receipt&&(receipt.side==='left'||receipt.side==='right')){
      // Old saves only have edition + side. Resolve in the current language on every resume.
      var outcome=result(receipt.edition,receipt.side)||SDAC.result(receipt.edition,receipt.side)||
        (receipt.card&&getResultText(receipt.card,receipt.side));
      if(outcome)a.push({scene:receipt.edition||receipt.card,id:receipt.side+'Result',who:'record',bg:'command',text:outcome});
    }
    if(pre==='revisit'){
      route=progress.route;
      a.push({scene:'VN07.REVISIT',id:'path',who:'lee',bg:'command',
        text:label('어디부터 확인할까?','Where should I start?'),
        options:['left','right'].map(function(side){return text('VN07.REVISIT',side)}),
        picked:route==='right'?1:route==='left'?0:null,field:'route'});
      if(!route)return a;
    }else if(pre)route=pre;
    if(pre){
      var walk=route==='right',s=walk?'VN07.WALK':'VN07.REPORT',bg=walk?'handover':'command';
      add(a,s,[walk?'corridor':'roster','ask'],'lee',bg);
      a.push(line(s,'answer',walk?'crew':'deputy',bg),line(s,'order','lee',bg));
      var back=line('VN07.JOIN','book');
      if(walk)back.text=text('VN07.JOIN','walkBook');
      a.push(back,line('VN07.JOIN','invite'));
    }
    var sh=k==='haeun'&&route;
    add(a,d.id,['line1','line2','line3',sh?route+'4':'line4'],k);
    var n=progress.choice;
    Object.assign(a[a.length-1],{options:[text(d.id,'choice0'),text(d.id,'choice1')],picked:n,field:'choice'});
    if(n===0||n===1)a.push(line(d.id,sh&&route==='right'&&n===0?'right0':'reply'+n,k));
    return a;
  }
  function evening(state,chatLines,resp){
    var a=state.report?[reportLine(state.report)]:[];
    function linked(lines){
      if(!state.orderFollowup)return lines;
      return lines.map(function(item){
        return item.reportTitle?item:Object.assign({},item,{reportTitle:orderTitle(state.orderFollowup)});
      });
    }
    if(state.duty.recall)return linked(a.concat(SDAC.conversation(state)));
    var k=state.contact,copy=state.duty,s=copy.key,pick=state.choice;
    if(s==='doyun_gangwon_record'){
      a=a.concat(chatLines.map(function(text,i){return {scene:s,id:'line-'+i,who:k,bg:'comms',text:text}}));
      Object.assign(a[a.length-1],{options:[resp.a.label,resp.b.label],picked:pick==='a'?0:pick==='b'?1:null,field:'evening'});
      if(pick==='a'||pick==='b')a.push({scene:s,id:'reply-'+pick,who:k,bg:'comms',text:resp[pick].reply});
      return a;
    }
    var late=s==='doyun_g1_2',base=!copy.side&&!late;
    var ids=late?['line1','line2','line3','line4']:base?['base1','base2','base3']:[copy.side,copy.tier,'last'];
    add(a,s,ids,k,'comms');
    Object.assign(a[a.length-1],{options:[text(s,base?'baseA':'a'),text(s,base?'baseB':'b')],picked:pick==='a'?0:pick==='b'?1:null,field:'evening'});
    if(pick==='a'||pick==='b')a.push(line(s,base?(pick==='a'?'baseRA':'baseRB'):'r'+pick,k,'comms'));
    return linked(a);
  }
  function choiceSpeaker(scene){
    return scene==='dlg_jaehyuk_01'?label('행동','Action'):name('lee');
  }
  function name(k){
    if(k==='record')return label('상황 기록','Situation log');
    if(k==='crew')return label('당직 대원','Duty officer');
    if(k==='deputy')return label('부지휘관','Deputy Commander');
    if(k==='lee')return label('이중철','Lee Jung-cheol');
    var entry=typeof tc==='function'&&tc('charNames',k,null);
    return entry&&entry.value||officers[k].name;
  }
  return {officers:officers,keys:keys,introIds:introIds,edition:edition,cardCopy:cardCopy,result:result,
    contact:contact,text:text,label:label,welcome:welcome,opening:opening,handover:handover,interview:interview,evening:evening,
    recordedOrder:recordedOrder,fieldLink:fieldLink,field:field,choiceSpeaker:choiceSpeaker,summary:summary,reportTitle:reportTitle,reportLine:reportLine,followup:followup,pendingReports:pendingReports,restoreReport:restoreReport,pendingOrders:pendingOrders,restoreOrder:restoreOrder,orderDuty:orderDuty,name:name,allowed:allowed,decision:decision};
})();


// Each checkpoint contains the original scene identity and the exact visible beat.
// Only acknowledged lines enter the device's per-language read history.
function DutyReader(p){
  var L=FirstDuty.label;
  var pair=useState(p.progress||{}),pos=pair[0],setPos=pair[1];
  var sub=useState(false),history=sub[0],setHistory=sub[1];
  var lock=useRef(false),last=useRef(0),back=useRef(null),choices=useRef(null),doneRef=useRef(false);
  var steps=p.build(pos),at=steps.findIndex(function(x){return x.scene===pos.sceneId&&x.id===pos.nodeId});
  if(at<0)at=pos.choice!=null?steps.length-1:0;
  var cur=steps[at],lang=getLocale(),final=at===steps.length-1&&!cur.options;
  var read=Save.get('ts_vnReadV1',{})||{};
  function token(x){
    var hash=0;
    for(var i=0;i<x.text.length;i++)hash=(Math.imul(hash,31)+x.text.charCodeAt(i))|0;
    return lang+'|'+x.scene+'|'+x.id+'|'+hash;
  }
  var known=!cur.options&&!!read[token(cur)],scene=cur.scene;
  var previous=steps[at-1];
  var command=previous&&previous.options&&Number.isInteger(previous.picked)&&previous.field!=='route'&&previous.options[previous.picked];
  var custom=p.speaker&&cur.who===p.speaker.key?p.speaker:null;
  function nameOf(who){return p.speaker&&who===p.speaker.key?p.speaker.name:FirstDuty.name(who)}
  var portraitKey=cur.who==='deputy'?'haeun':cur.who,officer=FirstDuty.officers[portraitKey];
  var pic=custom?custom.face:officer?CHAR_IMG[officer.name]:cur.who==='lee'?CHAR_IMG['이중철']:null;
  var heading=p.heading||(cur.id.endsWith('Result')?L('지시 결과','ORDER RESULT'):p.field?L('현장 인계','FIELD DEBRIEF'):p.night?L('야간 통신','NIGHT COMMS'):scene==='VN07.BRIEF'?L('인계 완료','HANDOVER'):officer&&cur.who!=='deputy'?L('간부 면담','INTERVIEW'):L('첫 인계','FIRST HANDOVER'));
  var handover=cur.bg==='handover';
  var room=p.location||cur.reportTitle||(handover?L('1F  의료 인계 전실','1F  MEDICAL HANDOVER'):p.field||p.night?L('전용 회선','DIRECT LINE'):L('1F  지휘관실','1F  COMMAND OFFICE'));
  var panel=custom?custom.panel:officer&&typeof CHAR_PANEL_IMG!=='undefined'&&CHAR_PANEL_IMG[officer.name];
  // Keep the saved 'corridor' node. Only the 1F walk uses these two stills.
  var bg=IMG.bg_control_room;
  if(handover)bg=cur.id==='answer'||cur.id==='order'?IMG.bg_handover_1f_answer:IMG.bg_handover_1f;
  var bar=useRef(null),historyBtn=useRef(null);
  React.useLayoutEffect(function(){
    lock.current=false;
    if(bar.current)bar.current.scrollTop=0;
    if(history&&back.current)back.current.focus();
  },[pos,history]);
  function move(which,skip){
    if(lock.current||doneRef.current||history||p.blocked||document.hidden)return;
    if(cur.options?which!==0&&which!==1:which!=null)return;
    if(skip&&!known)return;
    var now=performance.now();if(last.current&&now-last.current<125)return;
    last.current=now;lock.current=true;
    var draft=Object.assign({},pos),idx=at+1;
    if(cur.options){
      if(cur.field==='route')draft.route=which?'right':'left';
      else draft.choice=cur.field==='evening'?(which?'b':'a'):which;
    }else if(!known){
      read[token(cur)]=1;Save.set('ts_vnReadV1',read);
    }
    var path=p.build(draft);
    if(skip)while(idx<path.length&&!path[idx].options&&read[token(path[idx])])idx++;
    if(idx>=path.length){
      doneRef.current=true;
      p.finish(draft);
      return;
    }
    draft.sceneId=path[idx].scene;draft.nodeId=path[idx].id;
    draft.line=idx;
    p.save(draft,cur.field==='evening'?which:null);
    setPos(draft);
  }
  function showHistory(on){
    setHistory(on);
    if(!on&&historyBtn.current)historyBtn.current.focus();
  }
  useEffect(function(){
    function key(e){
      if(p.blocked||e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
      var k=e.key;
      if(history){
        if(k==='Escape'||k==='Tab'){e.preventDefault();if(k==='Escape')showHistory(false);else if(back.current)back.current.focus()}
        return;
      }
      if(e.repeat&&[' ','Enter','1','2','ArrowLeft','ArrowRight'].indexOf(k)>=0){e.preventDefault();return}
      if(cur.options&&(k==='1'||k==='ArrowLeft'||k==='2'||k==='ArrowRight')){
        e.preventDefault();move(k==='1'||k==='ArrowLeft'?0:1);
      }else if(k==='Enter'||k===' '){
        if(e.target.tagName==='BUTTON')return;
        e.preventDefault();
        if(!cur.options)move(null);
        else if(choices.current)choices.current.querySelector('button').focus();
      }
    }
    window.addEventListener('keydown',key);
    return function(){window.removeEventListener('keydown',key)};
  });
  function backlog(){
    var rows=[];
    steps.slice(0,at+1).forEach(function(x,i){
      rows.push(h('p',{key:i},h('b',null,nameOf(x.who)),x.text));
      if(x.options&&i<at&&x.picked!=null)rows.push(h('p',{key:'a'+i},h('b',null,FirstDuty.choiceSpeaker(x.scene)),x.options[x.picked]));
    });
    return h('div',{className:'duty-history',role:'dialog','aria-modal':true,'aria-label':L('대화 기록','Backlog')},
      h('div',{className:'duty-log'},rows),
      h('button',{className:'duty-next',ref:back,onClick:function(){showHistory(false)}},L('대화로 돌아가기','Back to conversation')));
  }
  return h('div',{className:'duty-screen dialogue-screen'+(p.night?' evening-dialogue-screen':''),'data-scene':scene,'data-node':cur.id},
    h('div',{className:'duty-bg'+(handover?' duty-handover':''),key:cur.bg,style:{backgroundImage:'url("'+bg+'")'},'aria-hidden':true}),
    h('div',{className:'duty-frame','aria-hidden':history||undefined},
      h('header',{className:'duty-top'},h('span',null,'KR-INIT-001'),h('span',null,'DAY '+p.day+'  //  '+heading)),
      h('div',{className:'duty-stage','aria-hidden':true},panel&&h('img',{key:cur.who,src:panel,alt:'',className:'duty-portrait'})),
      h('div',{className:'duty-place'},h('span',null,room),h('span',null,('0'+(at+1)).slice(-2))),
      h('section',{className:'duty-message',ref:bar},
        command&&h(CommanderLine,{text:command,scene:previous.scene}),
        h('div',{className:'duty-person'},pic&&h('img',{className:'duty-face',src:pic,alt:'',onError:function(e){e.currentTarget.hidden=true}}),
          h('strong',null,nameOf(cur.who)),
          h('span',{className:'duty-meter','aria-hidden':true},'▏▎▏▍▎▏▌▏▎▏')),
        h('div',{key:cur.id,className:'duty-text dialogue-line'+(cur.id.indexOf('reply')===0||at>0&&steps[at-1].options&&cur.id!=='roster'&&cur.id!=='corridor'?' dialogue-reply':''),'aria-live':'polite'},cur.text)),
      h('div',{className:'duty-actions',ref:choices},
        cur.options?cur.options.map(function(opt,i){return h('button',{key:i,className:'dialogue-choice-btn duty-answer',onClick:function(){move(i)}},h('span',null,i+1),opt)}):
          h('button',{className:'duty-next',onClick:function(){move(null)}},final?p.exitLabel:L('다음','Next'),h('span',null,' →'))),
      h('footer',{className:'duty-tools'},
        h('button',{ref:historyBtn,onClick:function(){showHistory(true)}},L('대화 기록','Backlog')),
        h('button',{disabled:!known,onClick:function(){move(null,true)}},L('읽은 대사 넘기기','Skip read lines')))),
    history&&backlog());
}


function DutyBrief(p){
  var record=Save.readScene('onboard',p.day,p.act);
  var pair=useState(!!(record&&record.handover));
  if(!pair[0])return h(CommandBrief,{onDone:p.onDone});
  return h(DutyReader,{key:'handover',day:p.day,progress:record,build:FirstDuty.handover,
    exitLabel:FirstDuty.label('운영 브리핑','Command briefing'),
    finish:function(){Save.writeScene('onboard',p.day,p.act,{});pair[1](false)}});
}

// DOM-based playtest adapter. Report only what a player can currently see.
if(typeof window!=='undefined'&&!window.render_game_to_text){
  window.render_game_to_text=function(){
    var el=document.querySelector('.duty-screen,.card-panel,.fm-ops,.fm-nchoices,.evening-select-grid')||document.querySelector('#root');
    var modal=document.querySelector('[role="dialog"][aria-modal="true"]');
    var visible=modal||el;
    return JSON.stringify({
      layout:'DOM, CSS pixels from top left, x right and y down',
      scene:el&&el.dataset.scene||'',node:el&&el.dataset.node||'',
      text:visible?visible.innerText.slice(0,1800):'',
      actions:visible?Array.from(visible.querySelectorAll('button:not(:disabled)')).filter(function(b){return b.getClientRects().length>0}).map(function(b){return b.innerText}):[]
    });
  };
}
