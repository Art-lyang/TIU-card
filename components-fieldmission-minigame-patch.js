var h=React.createElement,useState=React.useState,useEffect=React.useEffect,useRef=React.useRef;

// 현장의 위험 등급과 결과를 결정하는 방식은 별개다. 미리보기는 난수를 쓰지 않는다.
function fieldOperationRule(missionId,from,choice,bonus,trust){
  if(bonus)return {kind:'settled'};
  var game=getFieldMiniGameConfig(missionId,from,choice.next);
  if(game)return {kind:'minigame',game:game};
  if(choice.riskMode==='fixed'||choice.riskMode==='orders')return {kind:choice.riskMode};
  var risk=(choice.risk||'').toUpperCase();
  var target={LOW:85,MEDIUM:70,HIGH:55}[risk];
  if(!target)return {kind:'none'};
  if(choice.trustReq){
    var key=Object.keys(choice.trustReq)[0],value=(trust&&trust[key])||0;
    target+=value>=65?10:value>=50?5:0;
  }
  return {kind:'roll',risk:risk,target:Math.max(40,Math.min(95,target))};
}

// This is a receipt for an already paid return. Reading it never reapplies the mission.
function FieldReviewNotice(p){
  var en=getLocale()==='en',review=p.review,doc=FieldReview.documentFor(review,en);
  var expanded=useState(false),sent=useRef(false),panel=useRef(null);
  function confirm(){
    if(sent.current)return;
    sent.current=true;
    p.onConfirm();
  }
  useEffect(function(){
    if(panel.current)panel.current.focus();
    function back(e){
      if(e.key!=='Escape'||e.repeat)return;
      e.preventDefault();
      if(expanded[0])expanded[1](false);else confirm();
    }
    window.addEventListener('keydown',back);
    return function(){window.removeEventListener('keydown',back)};
  },[expanded[0]]);
  return h('div',{className:'fm-review',role:'dialog','aria-modal':true,'aria-labelledby':'fm-review-title',
      'data-scene':'field-review','data-node':review.node},
    h('div',{className:'fm-review-card',ref:panel,tabIndex:-1},
      h('header',null,h('img',{src:'assets/images/logos/logo_oracle_hq_v1.webp',alt:''}),
        h('span',null,'ORACLE',h('small',null,'DAY '+review.day+'  /  '+review.id))),
      h('h2',{id:'fm-review-title'},en?'Full containment not yet confirmed':'봉쇄 완료 판정 보류'),
      h('p',null,doc.reason),
      h('div',{className:'fm-review-level'},h('span',null,en?'Containment':'봉쇄'),
        h('strong',null,'100 → 90 ',h('span',null,'(−10)'))),
      h('p',{className:'fm-review-once'},en?'The next time containment reaches 100, the reading will be final.':'다음에 봉쇄 지수가 100에 도달하면 추가 조정 없이 봉쇄를 확정합니다.'),
      h('button',{type:'button',className:'fm-review-read','aria-expanded':expanded[0],'aria-controls':'fm-review-text',
        onClick:function(){expanded[1](!expanded[0])}},h('small',null,expanded[0]?(en?'CLOSE FIELD LOG':'추가 기록 접기'):(en?'READ FIELD LOG':'추가 기록 읽기')),
        h('span',null,doc.title),h('b',{'aria-hidden':true},expanded[0]?'−':'+')),
      h('div',{id:'fm-review-text',hidden:!expanded[0]},doc.note),
      h('button',{type:'button',className:'fm-review-confirm',onClick:confirm},en?'Acknowledge':'확인')));
}

function FieldMission(p){
  var mission=MISSIONS[p.missionId];
  var tr=p.trust||{};
  var missionLogs=Array.isArray(p.logs)?p.logs:[];
  function choiceAvailable(c){
    if(!c)return false;
    if(c.blockLog&&missionLogs.indexOf(c.blockLog)>=0)return false;
    if(Array.isArray(c.blockLogs)&&c.blockLogs.some(function(id){return missionLogs.indexOf(id)>=0}))return false;
    if(c.trustReq){
      for(var k in c.trustReq)if((tr[k]||0)<c.trustReq[k])return false;
    }
    return true;
  }
  var state=useState(function(){
    var saved=p.progress;
    if(!saved||saved.id!==p.missionId||!Object.prototype.hasOwnProperty.call(mission.nodes,saved.node))return {node:'start'};
    if(FieldReports.target(saved.id)){
      saved=Object.assign({},saved,{order:FieldReports.restoreOrder(p,saved)});
    }
    // A saved operation has not paid out yet. Recheck its original choice before resuming.
    if(Number.isInteger(saved.operation)&&!choiceAvailable(mission.nodes[saved.node].choices[saved.operation])){
      return Object.assign({},saved,{operation:null});
    }
    return saved;
  }),progress=state[0],setProgress=state[1];
  var live=useRef(progress);
  var nodeId=progress.node,missionBonus=progress.bonus||null,lastRoll=progress.roll||null;
  var miniResult=missionBonus&&missionBonus.miniGame;
  var field=FieldReports.record(p.missionId,nodeId,progress.order,miniResult,missionLogs);
  if(p.missionId==='M-008'&&progress.viaRemote===true)field.viaRemote=true;
  var missionNarrative=miniResult&&!field?getFieldMiniGameNarrative(p.missionId,miniResult.nodeId,miniResult.rank):null;
  if(missionNarrative)missionNarrative=Object.assign({nodeId:miniResult.nodeId},missionNarrative);
  var s2=useState(''),textShown=s2[0],setTextShown=s2[1];
  var s3=useState(null),showChoices=s3[0]===nodeId,setShowChoices=s3[1];
  var s8=useState(true),briefOpen=s8[0],setBriefOpen=s8[1];
  var s9=useState(false),reportOpen=s9[0],setReportOpen=s9[1];
  var briefRef=useRef(null),rootRef=useRef(null),completedRef=useRef(false);
  var node=localizeMissionNode(mission,mission.nodes[nodeId],nodeId);
  var pendingChoice=Number.isInteger(progress.operation)?node.choices[progress.operation]:null;
  var activeMiniGame=pendingChoice?fieldOperationRule(p.missionId,nodeId,pendingChoice,missionBonus,tr).game:null;
  function checkpoint(next){
    if(progress.order)next.order=progress.order;
    // 같은 진입 지점에 직접 도착한 경우와 원격 분석을 거절당한 뒤 도착한 경우를 구별한다.
    if(p.missionId==='M-008'&&(progress.viaRemote===true||(nodeId==='oracle_remote'&&next.node==='enter_zone')))next.viaRemote=true;
    live.current=next;
    if(p.onProgress)p.onProgress(next);
    setProgress(next);
  }
  // 미니게임 진입 시 화면을 상단으로 스냅 — 절대배치 오버레이가 직전 스크롤 위치에 가려지지 않게(몰입도)
  useEffect(function(){
    if(rootRef.current&&(activeMiniGame||(field&&field.gangwonEncounter)))rootRef.current.scrollTop=0;
  },[activeMiniGame,nodeId]);
  // 이변체(SPEC 연계) 미션 진입 시 앰비언트 베드 재생, 이탈(언마운트) 시 정지
  useEffect(function(){
    if(mission&&mission.spec&&typeof SFX!=='undefined'&&SFX.playLoop){
      try{ SFX.playLoop('creature_amb',0.3); }catch(e){}
      return function(){ try{ if(SFX.stopLoop)SFX.stopLoop('creature_amb'); }catch(e){} };
    }
  },[]);

  function getMissionI18nKey(missionId,nodeId){
    return missionId+'_'+nodeId;
  }
  function resolveLocalePatch(patch){
    if(!patch)return null;
    var locale=(window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale()==='en')?'en':'ko';
    if(patch[locale])return Object.assign({},patch,patch[locale]);
    return patch;
  }
  function localizeMissionNode(mission,node,nodeId){
    var missionKey=mission.id||p.missionId;
    var key=getMissionI18nKey(mission.id||p.missionId,nodeId);
    var missionLoc=(typeof tc==='function')?tc('missions',missionKey,null):null;
    var loc=(typeof tc==='function')?tc('missions',key,null):null;
    if(!loc&&missionLoc&&missionLoc.nodes)loc=missionLoc.nodes[nodeId]||null;
    var out=Object.assign({},node);
    var staticMission=(typeof FIELD_MISSION_NODE_OVERRIDES!=='undefined'&&FIELD_MISSION_NODE_OVERRIDES)?FIELD_MISSION_NODE_OVERRIDES[missionKey]:null;
    var staticOverride=resolveLocalePatch(staticMission?staticMission[nodeId]:null);
    if(loc&&loc.text)out.text=loc.text;
    if(loc&&loc.choices&&Array.isArray(node.choices)){
      out.choices=node.choices.map(function(choice,idx){
        var patch=loc.choices[idx]||{};
        if(typeof patch==='string')patch={label:patch};
        // Mission conditions and destinations belong to the original choice.
        return Object.assign({},choice,{label:patch.label||choice.label});
      });
    }
    if(field&&nodeId==='start'){
      out.choices=out.choices.map(function(c){
        var title=FieldReports.operation(missionKey,c.next,getLocale()==='en');
        return title?Object.assign({},c,{label:'▸ '+title}):c;
      });
    }
    if(missionKey==='M-005'&&nodeId==='snipe'){
      out.choices=out.choices.map(function(c){
        return c.next==='m5_cover'?Object.assign({},c,{label:getLocale()==='en'?'▸ Cover the team and stay with the leader':'▸ 현장반 엄호 — 지휘 개체 대응 계속'}):c;
      });
    }
    if(staticOverride){
      if(staticOverride.text)out.text=staticOverride.text;
      else if(staticOverride.textSuffix)out.text=(out.text||'')+'\n\n'+staticOverride.textSuffix;
      if(staticOverride.endLabel&&out.choices&&out.choices.length){
        out.choices=out.choices.map(function(choice,idx){
          if(idx!==0||choice.next!=='end')return choice;
          return Object.assign({},choice,{label:staticOverride.endLabel});
        });
      }
    }
    // 명령과 실제 정산 등급이 있는 현장 보고는 기존의 고정 성공 본문을 통째로 대체한다.
    var localizedNarrative=field?FieldReports.scene(field,missionLogs,getLocale()==='en'):resolveLocalePatch(missionNarrative);
    if(localizedNarrative&&localizedNarrative.nodeId===nodeId){
      if(localizedNarrative.text)out.text=localizedNarrative.text;
      else if(localizedNarrative.textSuffix)out.text=(out.text||'')+'\n\n'+localizedNarrative.textSuffix;
      if(localizedNarrative.labels){
        out.choices=out.choices.map(function(choice,idx){
          var label=localizedNarrative.labels[idx];
          return label?Object.assign({},choice,{label:label}):choice;
        });
      }
      if(localizedNarrative.endLabel&&out.choices&&out.choices.length){
        out.choices=out.choices.map(function(choice,idx){
          if(idx!==0||choice.next!=='end')return choice;
          return Object.assign({},choice,{label:localizedNarrative.endLabel});
        });
      }
    }
    return out;
  }
  function localizeMissionTitle(mission){
    var missionKey=mission.id||p.missionId;
    var missionLoc=(typeof tc==='function')?tc('missions',missionKey,null):null;
    return missionLoc&&missionLoc.title?missionLoc.title:mission.title;
  }
  function getMissionImage(mid){
    var heroMap={
      'M-001':IMG.mission_m001,
      'M-002':IMG.mission_m002,
      'M-003':IMG.mission_m003,
      'M-004':IMG.mission_m004,
      'M-005':IMG.mission_m005,
      'M-006':IMG.mission_m006,
      'M-007':IMG.mission_m007,
      'M-008':IMG.mission_m008,
      'M-009':IMG.mission_m009,
      'M-010':IMG.mission_m010,
      'M-SDAC-01':IMG.card_scene_convoy,
      'M-SDAC-02':IMG.card_scene_paired_drives,
      'M-E01':IMG.card_raid_aftermath,
      'M-E04':IMG.bg_corridor_b1,
      'MI-01':IMG.incident_mi01,
      'MI-02':IMG.incident_mi02,
      'MI-03':IMG.incident_mi03,
      'MI-04':IMG.incident_mi04,
      'MI-05':IMG.incident_mi05
    };
    if(heroMap[mid])return heroMap[mid];
    return mid==='M-001'?IMG.spec_012_bloodpit:
      mid==='M-002'?IMG.spec_011_shelltalker:
      mid==='M-004'?IMG.spec_001_mannequin:
      mid==='M-005'?IMG.spec_003_brood:
      mid==='M-006'?IMG.spec_008_spore:
      mid==='M-009'?IMG.spec_004_seedspreader:
      mid==='M-010'?IMG.spec_015_brainseeker:null;
  }
  var missionTitle=localizeMissionTitle(mission);
  var mImg=getMissionImage(p.missionId);

  var choiceLabelSignature=(node.choices||[]).map(function(c){ return c.label||''; }).join('||');

  useEffect(function(){
    setTextShown('');
    setShowChoices(null);
    var i=0;
    var txt=node.text,reveal;
    var t=setInterval(function(){
      if(i<txt.length){i++;setTextShown(txt.substring(0,i));}
      else{clearInterval(t);reveal=setTimeout(function(){setShowChoices(nodeId);},400);}
    },25);
    return function(){clearInterval(t);clearTimeout(reveal);};
  },[nodeId,node.text,choiceLabelSignature]);

  // BRIEFING 박스 내부 스크롤: 타이핑 중엔 최신 줄을 따라가고, 완료되면 상단으로 리셋해 처음부터 읽히게 한다.
  useEffect(function(){ if(!briefRef.current||(field&&field.gangwonEncounter))return; briefRef.current.scrollTop=showChoices?0:briefRef.current.scrollHeight; },[textShown,briefOpen,showChoices]);

  function finalizeChoice(choice,bonus,roll){
    if(choice.next==='end'){
      if(completedRef.current)return;
      completedRef.current=true;
      if(roll)bonus=mergeMissionBonus(bonus||{},roll.bonus);
      var report=mergeMissionBonus(choice,bonus);
      if(field){
        report.field=field;
        var voiceLog=FieldOfficers.voiceMatchLog(field);
        if(voiceLog)report.log=[].concat(report.log||[],voiceLog);
      }
      // M-007의 같은 철수 지점에서 보고 여부를 결정한다. 번역문 대신 선택 번호만 남긴다.
      if(node.choices.filter(function(c){return c.next==='end'}).length>1)report.returnChoice=node.choices.indexOf(choice);
      p.onComplete(Object.assign({},report,{returnNode:nodeId,rollTier:roll&&roll.tier,handoff:progress.handoff}));
    }else{
      checkpoint({node:choice.next,bonus:bonus,roll:roll});
    }
  }

  function handleChoice(choice){
    if(live.current!==progress||completedRef.current||activeMiniGame||!choiceAvailable(choice))return;
    if(choice.personal&&link){checkpoint(Object.assign({},progress,{handoff:link}));return}
    var rule=fieldOperationRule(p.missionId,nodeId,choice,missionBonus,tr);
    if(rule.kind==='minigame'){
      checkpoint(Object.assign({},progress,{operation:node.choices.indexOf(choice)}));
      if(typeof markMinigameSeen==='function')markMinigameSeen(rule.game.type);
      return;
    }
    finalizeChoice(choice,missionBonus,rule.kind==='roll'?rollRiskOutcome(rule):lastRoll);
  }

  function getTrustAssist(choice){
    if(!choice||!choice.trustReq)return null;
    var keys=Object.keys(choice.trustReq);
    if(!keys.length)return null;
    return { char:keys[0], source:'trust_route', rankBoost:1 };
  }

  function boostRank(rank,assist){
    if(!assist||!assist.rankBoost)return rank;
    if(rank==='partial')return 'success';
    if(rank==='success')return 'great';
    return rank;
  }
  function riskBonus(tier){
    return {result:tier==='great'?{r:1,t:1}:tier==='partial'?{r:-1}:tier==='critfail'?{c:-1,r:-1,t:-1}:{}};
  }
  // 비미니게임 위험 선택 d100 판정 — 실제 성공률 및 결과 변동.
  function rollRiskOutcome(rule){
    var roll=Math.floor(Math.random()*100)+1;
    var tier=roll<=5?'great':(roll<=rule.target?'success':(roll>=96?'critfail':'partial'));
    return {tier:tier,roll:roll,risk:rule.risk,bonus:riskBonus(tier)};
  }
  function rollBanner(rr){
    var isEn=locale==='en';
    var label=rr.tier==='great'?(isEn?'CRITICAL SUCCESS':'대성공'):rr.tier==='success'?(isEn?'SUCCESS':'성공'):rr.tier==='partial'?(isEn?'PARTIAL':'부분 성공'):(isEn?'SETBACK':'차질 발생');
    var note=rr.tier==='great'?(isEn?'bonus secured':'추가 성과'):rr.tier==='partial'?(isEn?'extra cost':'자원 추가 소모'):rr.tier==='critfail'?(isEn?'losses incurred':'손실 발생'):'';
    var cls=rr.tier==='great'?'fm-roll--great':rr.tier==='critfail'?'fm-roll--fail':rr.tier==='partial'?'fm-roll--partial':'fm-roll--ok';
    return h('div',{className:'fm-roll-banner '+cls},
      h('span',{className:'fm-roll-tag'},isEn?'JUDGMENT':'판정'),
      h('b',{className:'fm-roll-tier'},label),
      h('span',{className:'fm-roll-d'},'d100 '+rr.roll),
      note&&h('span',{className:'fm-roll-note'},'· '+note));
  }

  function handleMiniGameDone(rank){
    if(!choiceAvailable(pendingChoice)||live.current!==progress||completedRef.current)return;
    if(rank==='fail'&&typeof SFX!=='undefined'){try{SFX.play('fail')}catch(e){}}
    var assist=getTrustAssist(pendingChoice);
    var finalRank=boostRank(rank,assist);
    var baseReward=getFieldMiniGameReward(mission.id||p.missionId,finalRank)||null;
    var nextNodeId=pendingChoice?pendingChoice.next:null;
    var reward=Object.assign({},baseReward||{},{ miniGame:{
      missionId: mission.id||p.missionId,
      nodeId: nextNodeId,
      rank: finalRank,
      originalRank: rank,
      type: activeMiniGame?(activeMiniGame.followupType||activeMiniGame.type):null,
      key: activeMiniGame?(activeMiniGame.followupKey||activeMiniGame.key):null,
      trustAssist: assist
    }});
    finalizeChoice(pendingChoice,reward,lastRoll);
  }

  var visChoices=node.choices.filter(choiceAvailable);
  var link=FirstDuty.fieldLink(p,nodeId,field);
  // Only plain, single return actions can be handed over. Preserve the original payoff.
  if(link&&visChoices.length===1&&visChoices[0].next==='end'&&!getFieldMiniGameConfig(p.missionId,nodeId,'end')){
    visChoices.push(Object.assign({},visChoices[0],{label:FirstDuty.label('직접 인계 후 귀환 · ','Debrief before returning · ')+FirstDuty.name(link.key),personal:true}));
  }

  useEffect(function(){
    var onKey=function(e){
      if(activeMiniGame||!showChoices||progress.handoff||e.repeat)return;
      var idx=-1;
      if(/^[1-9]$/.test(e.key))idx=parseInt(e.key,10)-1;
      else if(e.code&&/^Numpad[1-9]$/.test(e.code))idx=parseInt(e.code.slice(6),10)-1;
      if(idx>=0&&idx<visChoices.length){e.preventDefault();handleChoice(visChoices[idx]);}
    };
    window.addEventListener('keydown',onKey);
    return function(){window.removeEventListener('keydown',onKey);};
  },[showChoices,visChoices,activeMiniGame,missionBonus]);

  // ── HUD dossier 렌더 (시안 기반). 데이터 필드(codename/threat/intel/report, 선택지 sub/crew/risk/icon)는 전부 optional·폴백. ──
  if(progress.handoff&&link&&visChoices[0]&&visChoices[0].next==='end'){
    return h(DutyReader,{key:p.missionId,day:p.day,field:true,progress:progress.handoff,build:FirstDuty.field,
      save:function(state){checkpoint(Object.assign({},progress,{handoff:state}))},
      exitLabel:FirstDuty.label('인계 완료 · 귀환','Finish debrief and return'),
      finish:function(){handleChoice(visChoices[0])}});
  }
  var act=p.act||1;
  var fxOff=(function(){try{return (typeof Save!=='undefined'&&Save.get&&Save.get('ts_fxMode',null)==='off')}catch(e){return false}})();
  var isStart=nodeId==='start';
  var codename=mission.codename||'';
  var specTag=mission.spec||'';
  var threat=mission.threat||'ACTIVE';
  // i18n: EN 로케일이면 tc('missions',id)에서 dossier(report/intel/subs)를 가져와 한국어 노출 방지. 없으면 base(KO) 폴백.
  var locale=(window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale())||'ko';
  var mLoc=(typeof tc==='function')?tc('missions',mission.id||p.missionId,null):null;
  var intel=(mLoc&&mLoc.intel)?Object.assign({},mission.intel||{},mLoc.intel):mission.intel;
  var report=(mLoc&&mLoc.report)||mission.report;
  if(field&&FieldVoices.target(field.id))report=FieldVoices.dossier(field,locale==='en')||report;
  if(p.missionId==='M-008')intel=Object.assign({},intel,{env:'WINTER FOREST'});
  if(p.missionId==='MI-04')intel=Object.assign({},intel,{depth:'B2 / SECURE DATA'});
  if(field&&FieldDecisions.target(field.id)){
    report=FieldDecisions.dossier(field,locale==='en')||report;
    if(field.id==='MI-02')intel=Object.assign({},intel,{depth:'B1'});
  }
  if(p.missionId==='MI-05'){
    report=FieldReports.dossier(progress.order,locale==='en');
    intel=Object.assign({},intel,{depth:null,env:locale==='en'?'UNDER REVIEW':'조사 중'});
  }
  // 헤더 중앙=코드네임(BLOOD PIT), 위협 스트립=SPEC — 중복 제거
  var headBig=codename||missionTitle;
  var headName='';
  if(codename){headName=missionTitle;if(specTag&&headName.indexOf(specTag)===0){headName=headName.slice(specTag.length).replace(/^[\s\-:]+/,'');}}
  var threatCode=specTag||'';
  function actAccent(a){return '#f0a030';} // 필드미션 색 통일(앰버/레드) — Act 틴트 미사용
  function fmIcon(name){
    var st={viewBox:'0 0 24 24',width:22,height:22,fill:'none',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round',strokeLinejoin:'round',className:'fm-ic fm-ic--'+name};
    var stf=Object.assign({},st,{fill:'currentColor',stroke:'none'});
    if(name==='fire')return h('svg',stf,h('path',{d:'M12 21a6 6 0 0 0 6-6c0-4-4-6-4-10 0 0-3 2-3 6 0 0-2-1-2-3-2 2-3 4-3 7a6 6 0 0 0 6 6z'}));
    if(name==='flask')return h('svg',st,h('path',{d:'M9 2h6'}),h('path',{d:'M10 2v7l-4.3 8.6A1.5 1.5 0 0 0 7 20h10a1.5 1.5 0 0 0 1.3-2.4L14 9V2'}),h('path',{d:'M7.5 15h9'}));
    if(name==='dish')return h('svg',st,h('path',{d:'M3 21l5-5'}),h('path',{d:'M5 14a10 10 0 0 1 10-10'}),h('path',{d:'M8 14a6 6 0 0 1 6-6'}),h('circle',{cx:16.5,cy:7.5,r:1.3,fill:'currentColor',stroke:'none'}));
    if(name==='shield')return h('svg',st,h('path',{d:'M12 3l7 2.5v5.5c0 4.2-2.9 7.3-7 8.5-4.1-1.2-7-4.3-7-8.5V5.5z'}));
    if(name==='seal')return h('svg',st,h('rect',{x:5,y:11,width:14,height:9,rx:1.5}),h('path',{d:'M8 11V8a4 4 0 0 1 8 0v3'}),h('circle',{cx:12,cy:15,r:1.1,fill:'currentColor',stroke:'none'}));
    if(name==='water')return h('svg',st,h('path',{d:'M3 9c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 3.8-1.6 5-1.5'}),h('path',{d:'M3 15c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 3.8-1.6 5-1.5'}));
    if(name==='exit')return h('svg',st,h('path',{d:'M13 4h6v16h-6'}),h('path',{d:'M3 12h11'}),h('path',{d:'M8.5 7l5 5-5 5'}));
    if(name==='light')return h('svg',st,h('circle',{cx:12,cy:12,r:3.4}),h('path',{d:'M12 2v2.4 M12 19.6V22 M2 12h2.4 M19.6 12H22 M5 5l1.7 1.7 M17.3 17.3 19 19 M19 5l-1.7 1.7 M6.7 17.3 5 19'}));
    if(name==='person')return h('svg',st,h('circle',{cx:12,cy:8,r:3.5}),h('path',{d:'M5.5 20a6.5 6.5 0 0 1 13 0'}));
    if(name==='wave')return h('svg',st,h('circle',{cx:5,cy:12,r:1.4,fill:'currentColor',stroke:'none'}),h('path',{d:'M9 9a5 5 0 0 1 0 6'}),h('path',{d:'M12.5 6a9 9 0 0 1 0 12'}),h('path',{d:'M16 3.5a13 13 0 0 1 0 17'}));
    if(name==='sensor')return h('svg',st,h('path',{d:'M4 17a8 8 0 0 1 16 0'}),h('path',{d:'M12 17l5-4.5'}),h('circle',{cx:12,cy:17,r:1.3,fill:'currentColor',stroke:'none'}));
    if(name==='eye')return h('svg',st,h('path',{d:'M2 12s3.5-6.5 10-6.5 10 6.5 10 6.5-3.5 6.5-10 6.5S2 12 2 12z'}),h('circle',{cx:12,cy:12,r:2.5}));
    if(name==='tool')return h('svg',st,h('circle',{cx:12,cy:12,r:3}),h('path',{d:'M12 4.5v2 M12 17.5v2 M4.5 12h2 M17.5 12h2 M6.7 6.7l1.4 1.4 M15.9 15.9l1.4 1.4 M17.3 6.7l-1.4 1.4 M8.1 15.9l-1.4 1.4'}));
    if(name==='track')return h('svg',stf,h('ellipse',{cx:9,cy:8.5,rx:2,ry:3,transform:'rotate(-18 9 8.5)'}),h('ellipse',{cx:14.5,cy:15,rx:2,ry:3,transform:'rotate(-18 14.5 15)'}));
    return h('svg',st,h('circle',{cx:12,cy:12,r:7}),h('path',{d:'M12 2v3 M12 19v3 M2 12h3 M19 12h3'})); // crosshair = 사격/무력화/제거(기본)
  }
  // 선택지 텍스트(부제+라벨) 키워드로 아이콘 자동 매핑 — 내용 정합. c.icon은 더 이상 사용하지 않음.
  function pickIcon(c){
    var s=((c&&c.sub)||'')+' '+((c&&c.label)||'');
    if(/ORACLE|원격|위임|전술 지원|보안 패치|정비/.test(s))return 'dish';
    if(/소각|화염|소독/.test(s))return 'fire';
    if(/봉인|봉쇄|차단/.test(s))return 'seal';
    if(/차폐|방호|검역|방어/.test(s))return 'shield';
    if(/배수|수중|침수/.test(s))return 'water';
    if(/후퇴|철수/.test(s))return 'exit';
    if(/조명|섬광/.test(s))return 'light';
    if(/면담|심문|인터뷰/.test(s))return 'person';
    if(/교란|음향|음원|신호|주파수/.test(s))return 'wave';
    if(/계측|장비 설치|센서/.test(s))return 'sensor';
    if(/감시|관측|트랩|감시망|정찰/.test(s))return 'eye';
    if(/물리 제거|하드웨어|추출/.test(s))return 'tool';
    if(/표본|포획|생포|확보|연구|배양|샘플/.test(s))return 'flask';
    if(/추적|수색|동선|경로|조사/.test(s))return 'track';
    return 'crosshair';
  }
  function opTitle(c){var s=(c.label||'').replace(/^[▸\s]+/,'');var i=s.indexOf('—');return i>=0?s.slice(0,i).trim():s.trim();}
  function opSub(c){var lbl=(c.label||'');var i=lbl.indexOf('—');if(i>=0)return lbl.slice(i+1).trim();if(mLoc&&mLoc.subs&&mLoc.subs[c.next])return mLoc.subs[c.next];return c.sub||'';}
  function riskFill(r){r=(r||'').toUpperCase();return r.indexOf('VERY')>=0?9:r==='HIGH'?6:r==='MEDIUM'?4:r==='LOW'?2:5;}
  function riskCls(r){r=(r||'').toUpperCase();return r.indexOf('VERY')>=0?'fm-rk--danger':r==='HIGH'?'fm-rk--warn':'fm-rk--info';}
  function bars(n,total){var a=[];for(var k=0;k<total;k++){a.push(h('i',{key:k,className:k<n?'on':''}));}return a;}
  function metaRow(k,v){if(!v)return null;return h('div',{className:'fm-hero-metarow'},h('span',{className:'fm-hero-metak'},k),h('span',{className:'fm-hero-metav'},v));}
  var shellEncounter=isStart&&field&&field.gangwonEncounter;
  function paras(cls){return (textShown||'').split('\n\n').map(function(t,i){
    var voice=shellEncounter&&/^“/.test(t);
    return h('div',{key:i,className:cls+(/^\[ORACLE/.test(t)?' fm-p--oracle':'')+(voice?' fm-p--shell-voice':'')},t);
  });}
  var cursor=!showChoices&&h('span',{className:'fm-cursor'},'..');

  function fmHeader(){
    return h('div',{className:'fm-head'},
      h('div',{className:'fm-head-side fm-head-l'},h('div',{className:'fm-head-proto'},'ORACLE PROTOCOL'),h('div',{className:'fm-head-line'},'FIELD SESSION')),
      h('div',{className:'fm-head-c'},
        h('div',{className:'fm-head-tag'},tt('fieldMission.title',null,'FIELD MISSION')),
        h('div',{className:'fm-head-spec'},headBig),
        headName&&h('div',{className:'fm-head-name'},headName)
      ),
      h('div',{className:'fm-head-side fm-head-r'},
        h('div',{className:'fm-head-stlbl'},'MISSION STATUS'),
        h('div',{className:'fm-head-st'+(isStart?'':' is-active')},isStart?'STANDBY':'ACTIVE'),
        h('div',{className:'fm-head-bars'},bars(isStart?2:4,6))
      )
    );
  }
  function fmThreat(){
    return h('div',{className:'fm-threat'},
      h('div',{className:'fm-threat-code'},threatCode),
      h('div',{className:'fm-threat-r'},
        h('span',{className:'fm-threat-lbl'},'THREAT LEVEL'),
        h('span',{className:'fm-threat-badge fm-threat--'+String(threat).toLowerCase().replace(/\s+/g,'')},'☢ '+threat)
      )
    );
  }
  var heroSrc=mission.hero||mImg;
  function fmHero(){
    if(!heroSrc)return null;
    return h('div',{className:'fm-hero'+(fxOff?' fm-no-anim':'')},
      h('img',{src:heroSrc,className:'fm-hero-img',alt:missionTitle}),
      h('div',{className:'fm-hero-grad'}),
      h('div',{className:'fm-hero-radar'},h('span',{className:'fm-hero-sweep'})),
      h('div',{className:'fm-hero-gauge'},bars(0,0)),
      intel&&h('div',{className:'fm-hero-meta'},intel.site?metaRow('SITE',intel.site):metaRow('GRID',intel.grid),metaRow('DEPTH',intel.depth),metaRow('ENVIRONMENT',intel.env)),
      h('div',{className:'fm-hero-rec'},h('span',{className:'fm-hero-recdot'}),'REC')
    );
  }
  function fmResultHero(roll){
    var tier=(roll&&roll.tier)||'neutral';
    var km={great:'result_great',success:'result_success',partial:'result_partial',critfail:'result_setback'};
    var SPEC_RESULT={'SPEC-001':'result_mannequin','SPEC-003':'result_brood','SPEC-004':'result_seedspreader','SPEC-008':'result_spore','SPEC-011':'result_shelltalker','SPEC-012':'result_bloodpit','SPEC-015':'result_brainseeker'};
    var specKey=(mission&&mission.spec)?SPEC_RESULT[mission.spec]:null;
    var src=(typeof IMG!=='undefined')?((specKey&&IMG[specKey])?IMG[specKey]:IMG[km[tier]||'result_neutral']):null;
    if(p.missionId==='M-SDAC-01')src=nodeId==='survey'?IMG.facility_fe005_supply_route:IMG.card_scene_fuel;
    if(p.missionId==='M-SDAC-02')src=nodeId==='preserve'?IMG.card_scene_single_copy:IMG.card_scene_reports;
    if(!src)return null;
    return h('div',{className:'fm-hero fm-hero--result fm-hero--'+tier+(fxOff?' fm-no-anim':'')},
      h('img',{src:src,className:'fm-hero-img',alt:'result'}),
      h('div',{className:'fm-hero-grad'}),
      h('div',{className:'fm-hero-rec'},h('span',{className:'fm-hero-recdot'}),'REC')
    );
  }
  function reportCard(r,i){
    return h('div',{key:i,className:'fm-rcard fm-rcard--'+(r.level||'info')},h('div',{className:'fm-rcard-lbl'},r.label),h('div',{className:'fm-rcard-val'},r.value));
  }
  // Enumerate only reachable mission outcomes. The operation itself may
  // have no immediate payment; the terminal choice settles that path's bonus.
  // Preview uses the same clamps, minigame ranks and risk bonuses as settlement.
  function possibleResults(choice,from,bonus,roll,visited){
    var rule=fieldOperationRule(p.missionId,from,choice,bonus,tr);
    var outcomes=[{bonus:bonus,roll:roll}];
    if(rule.kind==='minigame'){
      outcomes=['great','success','partial','fail'].map(function(rank){
        var finalRank=boostRank(rank,getTrustAssist(choice));
        return {bonus:Object.assign({},getFieldMiniGameReward(p.missionId,finalRank)||{},{miniGame:{rank:finalRank}}),roll:roll};
      });
    }else if(rule.kind==='roll'){
      outcomes=['great','success','partial','critfail'].map(function(tier){
        return {bonus:bonus,roll:{tier:tier,bonus:riskBonus(tier)}};
      });
    }
    if(choice.next==='end'){
      return outcomes.map(function(out){
        var merged=out.roll?mergeMissionBonus(out.bonus||{},out.roll.bonus):out.bonus;
        var report=mergeMissionBonus(choice,merged);
        report.returnNode=from;
        report.rollTier=out.roll&&out.roll.tier;
        return FieldReview.settle(p.stats,p.act,p.missionId,p.reviewUsed,report,p.fieldReturn);
      });
    }
    var next=mission.nodes[choice.next];
    if(!next||visited.indexOf(choice.next)>=0)return [];
    var seen=visited.concat([choice.next]),results=[];
    outcomes.forEach(function(out){
      next.choices.filter(choiceAvailable).forEach(function(c){
        results=results.concat(possibleResults(c,choice.next,out.bonus,out.roll,seen));
      });
    });
    return results;
  }
  function choiceEffects(c){
    if(!p.stats)return null;
    var results=possibleResults(c,nodeId,missionBonus,lastRoll,[nodeId]);
    // Show the field result before ORACLE intervenes. Only the return receipt discloses the adjustment.
    var outcomes=results.map(function(result){
      return result.review?Object.assign({},result.stats,{c:100}):result.stats;
    });
    var en=locale==='en',names=en?{c:'Containment',r:'Resources',t:'Trust',o:'Evaluation'}:{c:'봉쇄',r:'자원',t:'신뢰',o:'평가'};
    if(!outcomes.length)return h('span',{className:'fm-choice-effects'},en?'Effects depend on the next order.':'후속 판단에서 효과가 결정됩니다.');
    var parts=[],warnings=[],different=false;
    function signed(n){return n>0?'+'+n:String(n)}
    Object.keys(names).forEach(function(k){
      var lo=Math.min.apply(null,outcomes.map(function(s){return s[k]}));
      var hi=Math.max.apply(null,outcomes.map(function(s){return s[k]}));
      var min=lo-p.stats[k],max=hi-p.stats[k];
      if(lo!==hi)different=true;
      if(min||max)parts.push(h('span',{key:k,className:min>=0?'fm-effect-up':max<=0?'fm-effect-down':'fm-effect-mixed'},names[k]+' '+signed(min)+(min!==max?' ~ '+signed(max):'')));
      if(lo===0)warnings.push(names[k]+' 0');
      if(k==='c'&&hi===100)warnings.push(names.c+' 100');
    });
    var terminal=results.every(function(result){return !!chkGameOver(result.stats)});
    var caption=c.next==='end'?(different?(en?'Possible changes':'변동 가능 범위'):(en?'On return':'귀환 시')):(en?'Possible mission outcomes':'임무 결과 예상');
    if(isStart){
      var rule=fieldOperationRule(p.missionId,nodeId,c,missionBonus,tr);
      if(rule.kind==='fixed')caption=en?'On return · No extra roll':'귀환 시 적용 · 추가 판정 없음';
      if(rule.kind==='orders')caption=en?'Changes depend on your next orders':'후속 지시에 따라 변동';
      if(rule.kind==='minigame')caption=en?'Changes depend on minigame results':'미니게임 결과에 따라 변동';
      if(rule.kind==='roll')caption=en?'Success chance '+rule.target+'% · Possible changes':'성공 확률 '+rule.target+'% · 변동 가능 범위';
    }
    return h('span',{className:'fm-choice-effects'},
      h('span',{className:'fm-effect-caption'},caption),
      h('span',{className:'fm-effect-values'},parts.length?parts:(en?'No stat change':'지표 변동 없음')),
      warnings.length>0&&h('span',{className:'fm-effect-danger',role:'note'},'⚠ '+warnings.join(' / ')+' · '+(terminal?(en?'Session ends':'세션 종료'):(en?'May end the session':'세션 종료 위험'))));
  }
  function opCard(c,i){
    var isTrust=!!c.trustReq,sub=opSub(c);
    return h('button',{key:i,className:'fm-op'+(isTrust?' fm-op--trust':''),onClick:function(){handleChoice(c);}},
      h('div',{className:'fm-op-ico'},fmIcon(pickIcon(c))),
      h('div',{className:'fm-op-body'},
        h('div',{className:'fm-op-top'},
          h('span',{className:'fm-op-num'},(i<9?'0':'')+(i+1)),
          h('span',{className:'fm-op-title'},opTitle(c)),
          isTrust&&h('span',{className:'fm-op-trusttag'},tt('fieldMission.trustTag',null,'[신뢰]'))
        ),
        sub&&h('div',{className:'fm-op-sub'},sub),
        c.risk&&h('div',{className:'fm-op-meta'},
          h('span',{className:'fm-op-riskwrap'},(locale==='en'?'FIELD RISK ':'현장 위험 '),h('b',{className:riskCls(c.risk)},c.risk),h('span',{className:'fm-rk '+riskCls(c.risk)},bars(riskFill(c.risk),10)))
        ),
        choiceEffects(c)
      )
    );
  }
  function nodeChoice(c,i){
    var isTrust=!!c.trustReq,isEnd=c.next==='end';
    return h('button',{key:i,className:'fm-nchoice'+(isEnd?' is-end':'')+(isTrust?' is-trust':''),onClick:function(){handleChoice(c);}},
      h('span',{className:'fm-nchoice-num'},(i+1)+''),
      isTrust&&h('span',{className:'fm-nchoice-trust'},tt('fieldMission.trustTag',null,'[신뢰]')),
      h('span',{className:'fm-nchoice-body'},h('span',{className:'fm-nchoice-label'},c.label),choiceEffects(c))
    );
  }

  var body=isStart
    ? h('div',{className:'fm-brief-wrap'},
        (node&&node.scene&&typeof TacticalFeed!=='undefined')?h(TacticalFeed,{scene:node.scene,risk:(typeof tacticalMaxRisk==='function')?tacticalMaxRisk(node):'',fxOff:fxOff,bg:heroSrc}):fmHero(),
        h('div',{className:'fm-panels'},
          h('div',{className:'fm-panel fm-panel--brief'+(briefOpen?'':' is-collapsed')},
            h('button',{className:'fm-panel-h fm-panel-toggle',onClick:function(){setBriefOpen(function(v){return !v})}},h('span',{className:'fm-panel-chev'},briefOpen?'▾':'▸'),'▤ BRIEFING'),
            briefOpen&&h('div',{className:'fm-brief-body',ref:briefRef},paras('fm-p'),cursor)
          ),
          report&&h('div',{className:'fm-panel fm-panel--report'+(reportOpen?'':' is-collapsed')},
            h('button',{className:'fm-panel-h fm-panel-toggle',onClick:function(){setReportOpen(function(v){return !v})}},h('span',{className:'fm-panel-chev'},reportOpen?'▾':'▸'),'ANALYSIS REPORT',h('span',{className:'fm-panel-count'},'('+report.length+')')),
            reportOpen&&h('div',{className:'fm-report'},report.map(reportCard))
          )
        ),
        showChoices&&h('div',{className:'fm-ops-wrap'},h('div',{className:'fm-ops-h'},'SELECT OPERATION'),h('div',{className:'fm-ops'},visChoices.map(opCard)))
      )
    : h('div',{className:'fm-node-wrap'},
        (visChoices&&visChoices.some(function(c){return c.next==='end';}))?fmResultHero(lastRoll):null,
        h('div',{className:'fm-panel fm-panel--report'},h('div',{className:'fm-panel-h'},'▣ FIELD REPORT'),h('div',{className:'fm-node-body'},paras('fm-np'),cursor)),
        showChoices&&lastRoll&&rollBanner(lastRoll),
        showChoices&&h('div',{className:'fm-nchoices'},visChoices.map(nodeChoice))
      );

  return h('div',{ref:rootRef,className:'screen fm-screen'+(isStart?' fm-screen--brief':' fm-screen--node')+(shellEncounter?' fm-screen--shell-encounter':'')+(fxOff?' fm-no-anim':''),style:{'--fm-accent':actAccent(act)}},
    IMG.bg_restricted&&h('div',{className:'bg-overlay',style:{backgroundImage:'url('+IMG.bg_restricted+')',opacity:0.06}}),
    // 재개 후 늦게 나타난 작전 목록이 미니게임 뒤에서 스크롤되지 않게 한다.
    h('div',{className:'fm-wrap',style:activeMiniGame?{display:'none'}:undefined},
      fmHeader(),
      fmThreat(),
      body,
      h('div',{className:'fm-foot'},tt('fieldMission.footer',null,'ORACLE REMOTE TERMINAL — FIELD OPS'))
    ),
    activeMiniGame&&h(FieldMiniGameOverlay,{missionId:p.missionId,operation:pendingChoice.next,order:progress.order,game:activeMiniGame,onDone:handleMiniGameDone})
  );
}
