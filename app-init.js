// TERMINAL SESSION — app-init.js
// 글로벌 유틸리티, CARDS 배열, drawCard, Save, SFX
var CARDS = CARDS_PROLOGUE.concat(CARDS_BASE).concat(CARDS_STORY).concat(CARDS_ENDING).concat(CARDS_INVESTIGATE).concat(CARDS_RESOURCE).concat(typeof CARDS_ACT2_DAILY!=='undefined'?CARDS_ACT2_DAILY:[]).concat(typeof CARDS_ACT3_DAILY!=='undefined'?CARDS_ACT3_DAILY:[]).concat(CARDS_TRANSITION).concat(CARDS_HAEUN).concat(CARDS_EXTRA).concat(typeof CARDS_CHAINS!=='undefined'?CARDS_CHAINS:[]).concat(CARDS_NEW_A||[]).concat(CARDS_NEW_B||[]).concat(CARDS_ACT3||[]).concat(CARDS_EXTERNAL||[]).concat(CARDS_MIDGAME||[]).concat(typeof CARDS_ACT4!=='undefined'?CARDS_ACT4:[]).concat(typeof CARDS_ACT4_EXT!=='undefined'?CARDS_ACT4_EXT:[]).concat(typeof CARDS_ACT4_HAZARD!=='undefined'?CARDS_ACT4_HAZARD:[]).concat(typeof CARDS_ACT23_PRESSURE!=='undefined'?CARDS_ACT23_PRESSURE:[]).concat(typeof CARDS_CHARACTER_ARCS!=='undefined'?CARDS_CHARACTER_ARCS:[]).concat(typeof CARDS_KOREA_CIVILIAN!=='undefined'?CARDS_KOREA_CIVILIAN:[]).concat(typeof CARDS_DG_MERIDIAN!=='undefined'?CARDS_DG_MERIDIAN:[]).concat(typeof CARDS_SESSION_PACKS!=='undefined'?CARDS_SESSION_PACKS:[]).concat(typeof CARDS_INCIDENT!=='undefined'?CARDS_INCIDENT:[]).concat(typeof CARDS_RESIST_HINT!=='undefined'?CARDS_RESIST_HINT:[]).concat(typeof CARDS_RELIEF!=='undefined'?CARDS_RELIEF:[]).concat(typeof CARDS_FACILITY!=='undefined'?CARDS_FACILITY:[]).concat(typeof CARDS_FACILITY_PROPOSALS!=='undefined'?CARDS_FACILITY_PROPOSALS:[]).concat(typeof CARDS_CRISIS!=='undefined'?CARDS_CRISIS:[]).concat(typeof CARDS_NEUTRAL!=='undefined'?CARDS_NEUTRAL:[]).concat(typeof CARDS_YS_ARC!=='undefined'?CARDS_YS_ARC:[]).concat(typeof CARDS_KD_ARC!=='undefined'?CARDS_KD_ARC:[]).concat(typeof CARDS_IJ_ARC!=='undefined'?CARDS_IJ_ARC:[]).concat(typeof CARDS_SDAC!=='undefined'?CARDS_SDAC:[]);
// Match the database tab. Progress markers and duplicate IDs do not count as documents.
function unlockedOfficialLogs(ids){
  return ORACLE_LOGS.filter(function(log){return ids.indexOf(log.id)>=0});
}
var CARD_BY_ID={};for(var _ci=0;_ci<CARDS.length;_ci++){if(CARDS[_ci]&&CARDS[_ci].id)CARD_BY_ID[CARDS[_ci].id]=CARDS[_ci]}
var pick=function(a){return a[Math.floor(Math.random()*a.length)]};
var pickWeighted=function(a){if(!a||a.length===0)return null;var total=0;for(var i=0;i<a.length;i++){total+=cardWeight(a[i])}var roll=Math.random()*total;for(var j=0;j<a.length;j++){roll-=cardWeight(a[j]);if(roll<=0)return a[j]}return a[a.length-1]};
var pickN=function(a,n){return[].concat(a).sort(function(){return Math.random()-0.5}).slice(0,Math.min(n,a.length))};
var clamp=function(v,lo,hi){return Math.max(lo||0,Math.min(hi||100,v))};
var applyFx=function(s,fx,m){m=m||5;return{c:clamp(s.c+(fx.c||0)*m),r:clamp(s.r+(fx.r||0)*m),t:clamp(s.t+(fx.t||0)*m),o:clamp(s.o+(fx.o||0)*m),day:s.day}};
function missionResultStats(stats,result,act,missionId){
  var next=applyFx(stats,result||{});
  next.c=Math.min(act>=2?100:95,next.c);
  // Administrative support/verification must not remove stock or unrelated meters
  // simply because the branch was already above the normal mission reward ceiling.
  var sdac=typeof SDACOps!=='undefined'&&SDACOps.isMission(missionId);
  ['r','t','o'].forEach(function(k){
    var ceiling=sdac?Math.max(95,stats[k]):95;
    next[k]=Math.min(ceiling,next[k]);
  });
  return next;
}
var INTRO_FILTER=[{name:'서하은',log:'LOG-INTRO-SH'},{name:'강도윤',log:'LOG-INTRO-KD'},{name:'윤세진',log:'LOG-INTRO-YS'},{name:'임재혁',log:'LOG-INTRO-IJ'}];
var _introMsgText=function(c,stats,gi,logs){
  try{
    if(!c||c.msg===undefined||c.msg===null)return '';
    if(typeof c.msg==='string')return c.msg;
    if(typeof c.msg==='function')return String(c.msg(stats||{c:50,r:50,t:50,o:50,day:1},gi||0,logs||[])||'');
    if(Array.isArray(c.msg))return c.msg.join(' ');
    return String(c.msg);
  }catch(e){return ''}
};
var introOk=function(c,logs,stats,gi){
  // Cards with variable reports keep their original introduction prerequisites.
  if(c&&Array.isArray(c.introLogs))return c.introLogs.every(function(id){return logs.indexOf(id)>=0});
  var txt=_introMsgText(c,stats,gi,logs);
  for(var fi=0;fi<INTRO_FILTER.length;fi++){
    var f=INTRO_FILTER[fi];if(logs.indexOf(f.log)<0&&txt.indexOf(f.name)>=0)return false;
  }
  return true;
};
// ═══ 세션별 이변체 체인 제한 (신규 3종, 기존 2종 저장 호환) ═══
var ALL_SPEC_TAGS=['spec-001','spec-003','spec-004','spec-008','spec-011','spec-012','spec-015'];
var ACTIVE_SPECS=[];
var ACTIVE_SPEC_COUNT=3;
var normalizeActiveSpecs=function(list){var seen={},out=[];if(!Array.isArray(list))return out;for(var i=0;i<list.length;i++){var id=String(list[i]||'');if(ALL_SPEC_TAGS.indexOf(id)>=0&&!seen[id]){out.push(id);seen[id]=true}if(out.length>=ACTIVE_SPEC_COUNT)break}return out};
var initActiveSpecs=function(){ACTIVE_SPECS=normalizeActiveSpecs(pickN(ALL_SPEC_TAGS,ACTIVE_SPEC_COUNT));try{localStorage.setItem('ts_activeSpecs',JSON.stringify(ACTIVE_SPECS))}catch(e){}};
var loadActiveSpecs=function(){try{var d=localStorage.getItem('ts_activeSpecs');if(d){var parsed=JSON.parse(d);var normalized=normalizeActiveSpecs(parsed);if(normalized.length===ACTIVE_SPEC_COUNT||normalized.length===2){ACTIVE_SPECS=normalized;localStorage.setItem('ts_activeSpecs',JSON.stringify(ACTIVE_SPECS))}else{initActiveSpecs()}}else{initActiveSpecs()}}catch(e){initActiveSpecs()}};
var specOk=function(c){if(!c.tag||c.tag.indexOf('spec-')!==0)return true;if(ACTIVE_SPECS.length===0)return true;return ACTIVE_SPECS.indexOf(c.tag)>=0};
// 돌발 긴급 기습(CT-30x/M-E0x) 공용 게이트 — 트리거 카드 req와 미니맵 사전경보가 동일 로직 공유
// [다회차 의도] CT-30x의 once 플래그와 done LOG(LOG-041/014/013)는 resetSessionLogs에서 회차마다 리셋된다.
//   즉 새 캠페인마다 조건(휴면 종 + 봉쇄위기/방치) 충족 시 기습이 다시 발생할 수 있다 — 의도된 동작(M-010 체인과 동일).
var EMERGENCY_AMBUSHES=[
  {spec:'spec-015',mission:'M-E02',done:'LOG-041'}, // BRAIN SEEKER 하수도 침입
  {spec:'spec-003',mission:'M-E03',done:'LOG-014'}, // BROOD DRONE 환기구 군체 침입
  {spec:'spec-001',mission:'M-E04',done:'LOG-013'}, // MANNEQUIN 정지 위장 잠입
  {spec:'spec-011',mission:'M-E01',done:'LOG-004'}  // SHELL TALKER 봉쇄선 음성 돌파
];
var ambushPending=function(specTag,doneLog,s,logs){
  logs=logs||[];
  if(typeof ACTIVE_SPECS==='undefined'||!Array.isArray(ACTIVE_SPECS)||ACTIVE_SPECS.length===0)return false;
  if(ACTIVE_SPECS.indexOf(specTag)>=0)return false;        // 활성 종은 조사루트로 다룸(상호배타)
  if(doneLog&&logs.indexOf(doneLog)>=0)return false;        // 이미 처리됨
  return (s.day>=8)&&(s.c<=30||s.day>=13);                  // 봉쇄위기 또는 방치
};
var anyAmbushPending=function(s,logs){for(var i=0;i<EMERGENCY_AMBUSHES.length;i++){var a=EMERGENCY_AMBUSHES[i];if(ambushPending(a.spec,a.done,s,logs))return true;}return false;};
var _cardFullText=function(c,stats,gi,logs){var txt=_introMsgText(c,stats,gi,logs);try{if(c&&c.left)txt+=' '+(c.left.label||'');if(c&&c.right)txt+=' '+(c.right.label||'')}catch(e){}return txt};
var cardHasMission=function(c){return !!(c&&((c.left&&c.left.mission)||(c.right&&c.right.mission)||c.mission))};
var cardFeProposeIds=function(c){var ids=[];if(c&&c.left&&c.left.fePropose)ids.push(c.left.fePropose);if(c&&c.right&&c.right.fePropose)ids.push(c.right.fePropose);return ids};
var cardFlowType=function(c,stats,gi,logs){
  if(!c)return 'ops';
  if(c.flow){return typeof c.flow==='string'?c.flow:(c.flow.type||'ops')}
  if(c.isFacilityProposal||c.feReq||String(c.id||'').indexOf('FE-')===0)return 'facility';
  if(String(c.id||'').indexOf('KC-')===0)return 'civilian';
  if(String(c.id||'').indexOf('DG-')===0||String(c.id||'').indexOf('MD-')===0)return 'faction';
  var txt=_cardFullText(c,stats,gi,logs);
  if(/최종|최후|전면\s*붕괴|카운트다운|셧다운|지휘관 교체|한국 전역 통합|엔딩/.test(txt))return 'climax';
  if(/보급|휴식|점검|수리|생일|수면|의무실|분배|훈련|정기|식량|근무/.test(txt))return 'daily';
  if(/SPEC|이변체|감염|포자|봉쇄선|개체|부상|공격|돌파|경보|대규모/.test(txt))return 'threat';
  if(/ORACLE|프로메테우스|메리디[언안]|White Shield|DG|감청|삭제|비인가|외부 노드|B-3|B3|접근 불가|충성도/.test(txt))return 'conspiracy';
  if(c.priority==='상'||/긴급|대규모|붕괴|공격|감염|격리|위협|돌파|경보|부상|폐쇄|확산|파손|포자/.test(txt))return 'threat';
  return 'ops';
};
var actFlowPhase=function(day,act){
  if(act<=1)return day<=2?'early':(day>=4?'late':'mid');
  if(act===2)return day<=7?'early':(day>=11?'late':'mid');
  if(act===3)return day<=18?'early':(day>=23?'late':'mid');
  return day<=30?'early':'late';
};
var recentFlowCounts=function(rec,stats,gi,logs){
  var out={daily:0,civilian:0,ops:0,threat:0,conspiracy:0,climax:0,facility:0,faction:0};
  var ids=(rec||[]).slice(-4);
  for(var i=0;i<ids.length;i++){
    var id=ids[i],found=CARD_BY_ID[id]||null;
    var t=cardFlowType(found,stats,gi,logs);out[t]=(out[t]||0)+1;
  }
  return out;
};
var cardFlowOk=function(c,stats,gi,logs,currentAct,recent){
  if(!c)return false;
  if(c.forceFlow)return true;
  var day=(stats&&stats.day)||1,act=currentAct||1,phase=actFlowPhase(day,act),type=cardFlowType(c,stats,gi,logs);
  var txt=_cardFullText(c,stats,gi,logs);
  var flow=typeof c.flow==='object'?c.flow:null;
  if(flow){
    if(flow.minDay&&day<flow.minDay)return false;
    if(flow.maxDay&&day>flow.maxDay)return false;
    if(flow.minAct&&act<flow.minAct)return false;
    if(flow.maxAct&&act>flow.maxAct)return false;
  }
  var critical=stats&&(stats.c<=35||stats.r<=25||stats.t<=25||stats.o<=25);
  var hasMission=cardHasMission(c);
  var explicit=!!(c.req||c.cond||c.transReq||c.mission||hasMission||c.oracleBlock);
  var mustRun=!!(c.transReq||c.mission||hasMission||c.oracleBlock);
  if(type==='climax'){
    if(act<3)return false;
    if(act===3&&day<23)return false;
  }
  if(!critical&&!explicit){
    if(act<=1&&phase==='early'&&type==='threat'&&c.priority==='상')return false;
    if(act===2&&phase==='early'&&type==='threat'&&c.priority==='상')return false;
    if(act===3&&phase==='early'&&type==='threat'&&/대규모|전 구역|붕괴|최후/.test(txt))return false;
  }
  var rc=recentFlowCounts(recent,stats,gi,logs);
  if(!critical&&!mustRun&&(type==='threat'||type==='climax')&&(rc.threat+rc.climax)>=2)return false;
  if((type==='daily'||type==='civilian')&&(rc.daily+rc.civilian)>=3)return false;
  return true;
};
var cardWeight=function(c){var w=1;if(!c)return w;if(c.priority==='상')w+=5;else if(c.priority==='중')w+=2;else if(c.priority==='event')w+=6;if(c.once)w+=2;if(c.transReq)w+=4;if(c.glitch)w+=1;return w};
// 위기 구조 가중치: 위험대 스탯을 회복할 수 있는 카드가 더 자주 등장하도록
// 덱 자체를 회복 쪽으로 기울인다. 무작위에 가까운 첫 회차 플레이도 살아날
// 길이 자연스럽게 열리고, 안정 운영 중에는 발동하지 않아 긴장은 유지된다.
var rescueFlowWeight=function(c,stats){
  if(!stats||!c)return 1;
  var mult=1;
  ['c','r','t','o'].forEach(function(k){
    var v=stats[k];
    if(typeof v!=='number'||v>35)return;
    var heals=(c.left&&c.left.fx&&(c.left.fx[k]||0)>0)||(c.right&&c.right.fx&&(c.right.fx[k]||0)>0);
    if(!heals)return;
    var m=v<=20?4:(v<=30?3:2);
    if(m>mult)mult=m;
  });
  return mult;
};
var cardFlowWeight=function(c,stats,gi,logs,currentAct,recent,tRoute){
  var w=cardWeight(c),type=cardFlowType(c,stats,gi,logs),day=(stats&&stats.day)||1,act=currentAct||1,phase=actFlowPhase(day,act);
  var critical=stats&&(stats.c<=35||stats.r<=25||stats.t<=25||stats.o<=25);
  if(act<=1){
    if(type==='daily'||type==='ops')w*=1.25;
    if(type==='conspiracy')w*=0.75;
    if(type==='threat'&&!critical)w*=0.75;
  }else if(act===2){
    if(phase==='early'){
      if(type==='daily'||type==='ops'||type==='civilian')w*=1.22;
      if(type==='conspiracy')w*=0.72;
      if(type==='faction')w*=0.85;
      if(type==='threat'&&!critical)w*=0.82;
    }else if(phase==='mid'){
      if(type==='daily'||type==='civilian')w*=1.08;
      if(type==='conspiracy')w*=0.9;
      if(type==='threat'&&!critical)w*=0.95;
    }else{
      if(type==='conspiracy'||type==='faction')w*=1.05;
      if(type==='daily')w*=0.95;
    }
  }else if(act===3){
    if(phase==='early'){
      if(type==='daily'||type==='ops'||type==='civilian')w*=1.18;
      if(type==='conspiracy')w*=0.82;
      if(type==='threat'&&!critical)w*=0.85;
    }else if(phase==='late'){
      if(type==='threat'||type==='climax')w*=1.18;
      if(type==='daily')w*=0.88;
    }
  }else if(act>=4){
    if(type==='threat'||type==='conspiracy'||type==='climax')w*=1.08;
    if(type==='daily')w*=0.9;
  }
  var rc=recentFlowCounts(recent,stats,gi,logs);
  if(type!=='facility'&&type!=='faction'){
    if((rc[type]||0)>=2)w*=0.35;
    else if((rc[type]||0)>=1)w*=0.65;
  }
  // 미션 트리거 카드 가중치 부스트 — 미션 경험 보장
  if(cardHasMission(c))w*=1.6;
  if(typeof sessionDeckLineageWeight==='function'){
    try{w*=sessionDeckLineageWeight(c,stats,gi,logs,act,tRoute||'')}catch(e){}
  }
  w*=rescueFlowWeight(c,stats);
  return Math.max(0.2,w);
};
// Moving the vacancy out of the normal deck must not shift every subsequent
// draw. Keep the old intervals. Only a roll inside the removed interval is
// rescaled across the remaining pool, in proportion to the original weights.
function skipDrawInterval(unit,total,start,width){
  var roll=unit*(total+width);
  if(roll<=start)return roll;
  if(roll>start+width)return roll-width;
  return (roll-start)/width*total;
}
var pickWeightedFlow=function(a,stats,gi,logs,currentAct,recent,tRoute,defer){
  if(!a||a.length===0)return null;
  var total=0,heldWidth=0,heldAt=0;
  for(var i=0;i<a.length;i++){
    var weight=cardFlowWeight(a[i],stats,gi,logs,currentAct,recent,tRoute);
    if(defer===a[i]&&a.length>1){heldAt=total;heldWidth=weight}
    else total+=weight;
  }
  var unit=Math.random(),roll=heldWidth?skipDrawInterval(unit,total,heldAt,heldWidth):unit*total;
  // After appointing the technician, the original vacancy still passes
  // its log gates. It is never returned as a playable random card.
  if(currentAct>=3&&logs&&logs.indexOf('LOG-050')>=0&&logs.indexOf('LOG-082')<0){
    var vacancy=getDefinedCard('C-081'),index=CARDS.indexOf(vacancy);
    if(index>=0&&!personnelClosed('C-081',logs)&&cardFlowOk(vacancy,stats,gi,logs,currentAct,recent)){
      var width=cardFlowWeight(vacancy,stats,gi,logs,currentAct,recent,tRoute),start=0;
      for(var k=0;k<a.length&&CARDS.indexOf(a[k])<index;k++)start+=cardFlowWeight(a[k],stats,gi,logs,currentAct,recent,tRoute);
      roll=skipDrawInterval(unit,total,start,width);
    }
  }
  var last=a[0];
  for(var j=0;j<a.length;j++){
    if(heldWidth&&a[j]===defer)continue;
    last=a[j];roll-=cardFlowWeight(last,stats,gi,logs,currentAct,recent,tRoute);
    if(roll<=0)return last;
  }
  return last;
};
var oracleSafeguardEligible=function(stats,gi,logs,tRoute){
  var s=stats||{},lg=logs||[];
  if(lg.indexOf('ONCE-ORC-LOYAL-SAFE-01')>=0)return false;
  if(!s||s.c<=0||s.r<=0||s.t<=0||s.o<=0||s.c>=100)return false;
  var loyalty=(gi||0)>=10 || tRoute==='A4_COMPLY';
  if(!loyalty)return false;
  return s.c<=20||s.r<=20||s.t<=20;
};
var getOracleSafeguardCard=function(stats,gi,logs,tRoute){
  if(!oracleSafeguardEligible(stats,gi,logs,tRoute))return null;
  for(var i=0;i<CARDS.length;i++)if(CARDS[i]&&CARDS[i].id==='ORC-LOYAL-SAFE-01')return CARDS[i];
  return null;
};
var resistanceSafeguardEligible=function(stats,gi,logs,tRoute){
  var s=stats||{},lg=logs||[];
  if(lg.indexOf('ONCE-RH-SAFE-01')>=0||lg.indexOf('LOG-RH-SAFEGUARD')>=0)return false;
  if(!s||s.day<8)return false;
  if(s.c<=0||s.r<=0||s.t<=0||s.o<=0||s.c>=100)return false;
  var resistance=(gi||0)<=-35||tRoute==='A4_RESIST'||tRoute==='A4_OBSERVER';
  if(!resistance){
    for(var i=0;i<lg.length;i++){
      var id=String(lg[i]||'');
      if(id.indexOf('LOG-RH-')===0||id.indexOf('LOG-LJC-PROM-')===0||id.indexOf('LOG-UPRISING-')===0){resistance=true;break}
    }
  }
  if(!resistance)return false;
  return s.c<=25||s.r<=25||s.t<=20||s.o<=20;
};
var getResistanceSafeguardCard=function(stats,gi,logs,tRoute){
  if(!resistanceSafeguardEligible(stats,gi,logs,tRoute))return null;
  for(var i=0;i<CARDS.length;i++)if(CARDS[i]&&CARDS[i].id==='RH-SAFE-01')return CARDS[i];
  return null;
};
var getRouteSafeguardCard=function(stats,gi,logs,tRoute){
  var rs=getResistanceSafeguardCard(stats,gi,logs,tRoute);
  if(rs)return rs;
  return getOracleSafeguardCard(stats,gi,logs,tRoute);
};
// Personnel replies use the existing card, journal and save format. Only the
// initiating orders (C-073, C-253 and CS-018) take a regular decision slot.
var PERSONNEL_FOLLOWUPS=['C-081','CS-001','CS-002','CS-003','C-252','CS-016','CS-017'];
function isPersonnelFollowUp(id){return PERSONNEL_FOLLOWUPS.indexOf(id)>=0}
// A personnel-only tail is still playable, but cannot hold an unrelated chain
// open or suppress a final order (including a saved choice between two routes).
function hasNonPersonnelCard(queue){
  return queue.some(function(c){return !isPersonnelFollowUp(c.id)});
}
function personnelClosed(id,logs){
  function has(flag){return logs.indexOf(flag)>=0}
  if(id==='CS-001'||id==='CS-002'||id==='CS-003'){
    return has('LOG-050')||has('LOG-052')||
      (id==='CS-001'&&(has('LOG-053')||has('LOG-054')))||(id==='CS-002'&&has('LOG-054'));
  }
  if(has('LOG-SY-CUT')||has('ONCE-CS-016')||has('ONCE-CS-017'))return true;
  if(id==='C-081'||id==='C-252'){
    // Older saves can already be investigating Park without her first report.
    return has('LOG-082-REPORT')||has('LOG-083')||has('LOG-083-PURSUE')||has('LOG-083-WATCH')||
      (id==='C-081'&&(has('LOG-082')||has('LOG-052')));
  }
  return false;
}
// Reports that were directly unlocked by a prior story decision.
var DIRECT_STORY_CARDS=['C-179','C-180','C-181','C-182','C-183','C-185','C-186','C-189','C-190','C-191','C-192','C-249','C-250','LJC-REC-01','LJC-REC-04'].concat(PERSONNEL_FOLLOWUPS);
// Card-specific continuations. A delayed report becomes due on the indicated day.
var CHOICE_STORY_LINKS=[
  {source:'CA-005',card:'CA-012',days:1,act:1,maxAct:1,maxDay:4},
  {source:'C-254',card:'C-257',days:0,act:3,dir:'left'},
  {source:'LJC-REC-01',card:'LJC-REC-02A',days:1,act:1,log:'LOG-LJC-REC-REQUEST'},
  {source:'LJC-REC-01',card:'LJC-REC-02B',days:1,act:1,log:'LOG-LJC-REC-LOCAL'},
  {source:'LJC-REC-02A',card:'LJC-REC-03A',days:2,act:2,log:'LOG-LJC-REC-SDAC-EXT'},
  {source:'LJC-REC-02B',card:'LJC-REC-03B',days:2,act:2,log:'LOG-LJC-REC-LOCAL-EXT'},
  {source:'LJC-REC-04',card:'LJC-REC-05',days:1,act:2,log:'LOG-SHELL-REVIEW-SDAC'},
  {source:'A2-TRIAGE-01',card:'A2-TRIAGE-02A',days:0,act:2,dir:'left',edition:Act2Orders.edition,log:'LOG-A2-TRIAGE-01'},
  {source:'A2-TRIAGE-01',card:'A2-TRIAGE-02B',days:1,act:2,dir:'right',edition:Act2Orders.edition,log:'LOG-A2-TRIAGE-01'}
];
function isDirectStoryCard(id){
  return DIRECT_STORY_CARDS.indexOf(id)>=0||CHOICE_STORY_LINKS.some(function(link){return link.card===id});
}
function recordedCardDirection(id,day,edition){
  day=Number(day);
  if(!day||typeof Journal==='undefined')return null;
  var choices=Journal.read().filter(function(e){
    return e&&e.t==='card'&&e.id===id&&Number(e.day)===day&&(!edition||e.edition===edition)&&(e.d==='left'||e.d==='right');
  });
  return choices.length===1?choices[0].d:null;
}
// Automation can answer routine business, but cannot approve a handover
// or make an irreversible ending choice. Authored countdowns still apply.
function requiresCommanderInput(card){
  return !!(card&&(card.id==='A4-COMPLY-03'||card.id==='CA4-C004'||
    card.endTrigger||(card.left&&card.left.endTrigger)||(card.right&&card.right.endTrigger)));
}
// Both assessment choices write ONCE. Require the matching order from
// this run before promoting the handover. Old or ambiguous saves draw normally.
function handoverReady(stats,act,logs,route,cd){
  if(act!==4||route!=='A4_COMPLY'||!cd||cd['CA4-C005']||
     logs.indexOf('ONCE-CA4-C004')<0||logs.indexOf('ONCE-CA4-C005')>=0||
     logs.indexOf('LOG-A4-COMPLY-03')>=0)return false;
  var day=cd['CA4-C004'];
  return day>0&&day<=Math.min(stats.day,35)&&
    recordedCardDirection('CA4-C004',day,'late-orders-537')==='left';
}
// Rewards advance the counter before the DAY 35 debrief. Only an order
// made during this run can survive expiry. Never re-test general stat wins.
function deadlineOrder(stats,act,logs,route,cd){
  if(act!==4||stats.day!==36)return null;
  if(logs.indexOf('LOG-A4-COMPLY-03')>=0)return 'signed';
  if(handoverReady(stats,act,logs,route,cd))return 'handover';
  return null;
}
function pendingDirectStory(stats,gi,logs,cooldowns,act,chosen){
  if(!stats)return [];
  logs=logs||[];
  var cd=cooldowns||{};
  var pending=DIRECT_STORY_CARDS.map(getDefinedCard).filter(function(card){
    if(!card||(card.act&&act<Math.min.apply(null,card.act)))return false;
    if(cd[card.id]||logs.indexOf('ONCE-'+card.id)>=0)return false;
    if(isPersonnelFollowUp(card.id)){
      if(personnelClosed(card.id,logs))return false;
      // Only a live decision can bring a report forward. Loading a completed
      // shift (including a 549 save) must not summon a new reply retroactively.
      if(card.id==='C-252'&&cd['C-081']>=stats.day){
        if(cd['C-081']!==stats.day||!chosen||!chosen.standalone||isPersonnelFollowUp(chosen.id)||
            recordedCardDirection('C-081',stats.day)!=='left')return false;
      }
      if((card.id==='CS-016'||card.id==='CS-017')&&stats.day<31){
        // The regular fallback remains Day 31 for old or incomplete saves.
        return ParkInquiry.answerDue(card.id,stats.day,logs,chosen);
      }
    }
    // A prerequisite flag proves the chain started, including in an older save.
    return (!card.cond||card.cond(stats,gi,logs))&&(!card.req||card.req(stats,gi,logs));
  });
  CHOICE_STORY_LINKS.forEach(function(link){
    var day=Number(cd[link.source]),card=getDefinedCard(link.card);
    if(!card||!day||stats.day<day+link.days||cd[link.card]||logs.indexOf('ONCE-'+link.card)>=0)return;
    // A report may cross an Act boundary once requested. Keep explicit expiry rules where needed.
    if(act<link.act||(link.maxAct&&act>link.maxAct)||(link.maxDay&&stats.day>link.maxDay))return;
    if(link.log&&logs.indexOf(link.log)<0)return;
    if(!introOk(card,logs,stats,gi))return;
    if(link.dir){
      var currentChoice=chosen&&chosen.id===link.source&&day===stats.day&&(!link.edition||chosen.edition===link.edition);
      var dir=currentChoice?chosen.dir:recordedCardDirection(link.source,day,link.edition);
      if(dir!==link.dir)return;
    }
    // A directed search can find the observation post before its independent Day 17 draw window.
    pending.push(card);
  });
  return pending;
}
function isPendingStoryCard(card){
  return !!(card&&card.id&&(card.scheduledOnly||card.id==='ORC-LOYAL-SAFE-01'||card.id==='RH-SAFE-01'||/^CH-|^FMF-/.test(card.id)||isDirectStoryCard(card.id)));
}
function mergeCardTail(tail,additional){
  var out=(tail||[]).slice();
  (additional||[]).forEach(function(card){
    if(card&&!out.some(function(c){return c.id===card.id}))out.push(card);
  });
  return out;
}
// Only an ordinary, self-contained draw can yield its place to the inquiry.
// Never put a new order in the queue at night or redraw a protected choice.
function canYieldToPark(card,stats,allowEndgameDaily){
  var daily=allowEndgameDaily&&card&&card.tag==='endgame-daily'&&card.priority==='하'&&/^CA4-FL-0[1-6]$/.test(card.id);
  if(!card||card.endTrigger||card.transReq||card.req||card.cond||card.once||card.scheduledOnly||
      card.oracleBlock||card.isFacilityProposal||card.feReq||cardHasMission(card)||
      cardFeProposeIds(card).length||(card.tag&&!daily)||card.chain||isDirectStoryCard(card.id))return false;
  if([card.left,card.right].some(function(c){return c&&(c.endTrigger||c.chain||c.log||c.automation)}))return false;
  // These IDs grant records in checkLogs or deliver the final assessment.
  if(['C-001','C-023','C-041','C-084','C-086','C-111','C-145','CE-041'].indexOf(card.id)>=0)return false;
  return (daily||/^(C|CE)-[0-9]+$/.test(card.id))&&rescueFlowWeight(card,stats)===1;
}
// Only routine draws can yield to a continuing story. Keep crisis relief,
// deadlines, other cases and the first card of every chain in their slots.
function canYieldToStory(drawn,stats,gi,logs,allowEndgameDaily){
  return !!drawn&&drawn.priority!=='상'&&!drawn.timer&&!drawn.choiceEdition&&
    !getCardSessionDeckPack(drawn)&&canYieldToPark(drawn,stats,allowEndgameDaily)&&
    !Object.keys(CHAINS).some(function(k){return String(CHAINS[k].trigger||'').indexOf(drawn.id+'-')===0})&&
    cardFlowType(drawn,stats,gi,logs)!=='climax'&&stats.c<90&&Math.min(stats.c,stats.r,stats.t,stats.o)>25;
}
// Review windows leave the early part of each act to the normal lottery.
// Missing paperwork must never become a free approval or a new card slot.
function preferOracleReview(drawn,valid,stats,gi,logs,cd,act,route,recent){
  var day=stats.day,firstDay={2:10,3:18,4:33}[act];
  if(!firstDay||day<firstDay||!(gi>=15)||!valid.length||
     (act===4&&(route!=='A4_COMPLY'||logs.indexOf('ONCE-CA4-C004')>=0))||
     !canYieldToStory(drawn,stats,gi,logs,act===4))return drawn;

  var prefix='A'+act+'-COMPLY-0',approved=0,lastYes=0,lastNo=0;
  for(var i=1;i<=(act===4?2:4);i++){
    var id=prefix+i,when=cd[id],seen=logs.indexOf('ONCE-'+id)>=0,yes=logs.indexOf('LOG-'+id)>=0;
    if(!seen&&!when&&!yes)continue;
    if(!seen||!(when>0&&when<=day))return drawn;
    // In ACT IV an intervening regular decision can separate an approval
    // from the final signature. Otherwise leave at least one night between.
    if(when===day){
      var at=recent?recent.lastIndexOf(id):-1;
      if(act!==4||!yes||at<0||at===recent.length-1)return drawn;
    }
    if(yes){approved++;lastYes=Math.max(lastYes,when)}
    else lastNo=Math.max(lastNo,when);
  }
  // A refusal pauses extra offers. The ordinary lottery is still available.
  if(lastNo&&lastNo>=lastYes)return drawn;
  if(act===4){
    return approved&&valid.find(function(c){return c.id==='A4-COMPLY-03'})||drawn;
  }
  if(approved>=2||(approved&&day<(act===2?12:23)))return drawn;
  var options=valid.filter(function(c){return c.id.indexOf(prefix)===0});
  if(!options.length)return drawn;
  var linked=options.find(function(c){return oracleReviewSource(c.id,logs)});
  if(linked)return linked;
  // If no subject is open yet, begin with the branch's immediate concern.
  var first=act===2?(stats.r<=50?3:stats.t<=50?2:1):1;
  return options.find(function(c){return c.id===prefix+first})||options[0];
}
var drawCard=function(stats,gi,logs,cooldowns,recent,currentAct,tRoute,facility,welcomeCard){
  var day=stats.day||1;var cd=cooldowns||{};var rec=recent||[];var ca=currentAct||1;var tr=tRoute||'';
  var livePool=CARDS.filter(function(c){
    if(c.scheduledOnly||isPersonnelFollowUp(c.id)||queuedCardConsumed(c,cd,logs))return false;
    // The earlier footprints should not be drawn again after the observation post is found.
    return c.id!=='C-254'||(!cd['C-254']&&!cd['C-257']);
  });
  var facComp=(facility&&facility.completed)||[];
  var facAll=[].concat((facility&&facility.approved)||[],(facility&&facility.pending)||[],facComp,(facility&&facility.proposed)||[]);
  var feProposeAvailable=function(c){var ids=cardFeProposeIds(c);for(var i=0;i<ids.length;i++)if(facAll.indexOf(ids[i])>=0)return false;return true};
  var facilityProposalAvailable=function(c){
    if(!(c&&c.isFacilityProposal))return true;
    // 1일 1회: 오늘 이미 시설 제안 카드가 표시됐으면(app.js 마커) 다른 FE 제안도 차단
    if(typeof window!=='undefined'&&window.__ts_facPropDay===day)return false;
    return !(c.feId&&facAll.indexOf(c.feId)>=0);
  };
  var deckAvailable=function(c){return (typeof sessionDeckOk!=='function')?true:sessionDeckOk(c,stats,gi,logs,ca,facility)};
  // 첫날 첫 카드 강제: 1회차=CA-001, 2회차+=CA-001B
  // (localStorage를 직접 조회 — React closure stale logs 회피)
  if(day===1){
    var sess=(typeof Save!=='undefined'?Save.getSessions():0);
    var firstId=sess>=1?'CA-001B':'CA-001';
    var liveLogs=(typeof Save!=='undefined'?(Save.getLogs()||logs):logs)||[];
    var alreadyShown=liveLogs.indexOf('ONCE-'+firstId)>=0 || logs.indexOf('ONCE-'+firstId)>=0;
    if(!alreadyShown){var firstCard=CARDS.filter(function(c){return c.id===firstId})[0];if(firstCard)return firstCard;}
  }
  var safeguard=getRouteSafeguardCard(stats,gi,logs,tr);
  if(safeguard)return safeguard;
  var valid=livePool.filter(function(c){
    if((c.id==='CA-001'||c.id==='CA-001B')&&day>1)return false;
    if(c.act&&c.act.indexOf(ca)<0)return false;
    if(c.once&&logs.indexOf('ONCE-'+c.id)>=0)return false;
    if(c.transReq&&c.transReq!==tr)return false;
    if(c.feReq&&facComp.indexOf(c.feReq)<0)return false;
    if(!feProposeAvailable(c))return false;
    if(!facilityProposalAvailable(c))return false;
    try{if(c.req&&!c.req(stats,gi,logs))return false}catch(e){return false}
    try{if(c.cond&&!c.cond(stats,gi,logs))return false}catch(e){return false}
    if(c.id&&cd[c.id]&&!c.repeatable)return false;
    if(c.tag&&cd[c.tag]&&(day-cd[c.tag])<3)return false;
    // 범용 데일리(태그 없고 act 전체 포함) = 한 판 1회만. 그 외 무태그 = 15일 쿨다운
    if(!c.tag&&c.repeatable&&cd[c.id]&&(day-cd[c.id])<15)return false;
    if(rec.indexOf(c.id)>=0)return false;
    if(!introOk(c,logs,stats,gi))return false;
    if(!specOk(c))return false;
    if(!deckAvailable(c))return false;
    if(!cardFlowOk(c,stats,gi,logs,ca,rec))return false;
    return true;
  });
  var reviewPool=valid;
  // First-day introductions can prioritize an eligible card only. Forced events still win.
  if(day===1&&ca===1&&welcomeCard){
    var guided=valid.find(function(c){return c.id===welcomeCard});
    if(guided)return guided;
  }
  // valid 풀 고갈 시: flow 제한(cardFlowOk)만 완화하되, req가 '통과하는' 미션/체인/긴급 카드는
  // 영구 제외하지 않고 다시 후보에 포함 (저자원 Act3 등에서 현장임무/연계/긴급이 사라지던 문제 방지)
  var reqPass=function(c){try{return !!c.req&&c.req(stats,gi,logs)}catch(e){return false}};
  if(valid.length===0)valid=livePool.filter(function(c){try{return c.id!=='CA-001'&&c.id!=='CA-001B'&&(!c.act||c.act.indexOf(ca)>=0)&&(!c.once||logs.indexOf('ONCE-'+c.id)<0)&&(!c.req||reqPass(c))&&(!c.transReq||c.transReq===tr)&&(!c.feReq||facComp.indexOf(c.feReq)>=0)&&feProposeAvailable(c)&&facilityProposalAvailable(c)&&deckAvailable(c)&&(!c.cond||c.cond(stats,gi,logs))&&(!c.id||!cd[c.id]||c.repeatable)&&rec.indexOf(c.id)<0&&introOk(c,logs,stats,gi)&&specOk(c)}catch(e){return false}});
  var fallback=livePool.filter(function(c){try{return c.id!=='CA-001'&&c.id!=='CA-001B'&&(!c.act||c.act.indexOf(ca)>=0)&&(!c.once||logs.indexOf('ONCE-'+c.id)<0)&&!c.req&&!c.transReq&&(!c.feReq||facComp.indexOf(c.feReq)>=0)&&feProposeAvailable(c)&&facilityProposalAvailable(c)&&deckAvailable(c)&&(!c.cond||c.cond(stats,gi,logs))&&(!c.id||!cd[c.id]||c.repeatable)&&introOk(c,logs,stats,gi)&&specOk(c)}catch(e){return false}});
  var emergencyFresh=livePool.filter(function(c){try{return c.id!=='CA-001'&&c.id!=='CA-001B'&&(!c.act||c.act.indexOf(ca)>=0)&&(!c.once||logs.indexOf('ONCE-'+c.id)<0)&&!(c.id&&cd[c.id]&&cardHasMission(c))&&!c.req&&!c.transReq&&(!c.feReq||facComp.indexOf(c.feReq)>=0)&&feProposeAvailable(c)&&facilityProposalAvailable(c)&&deckAvailable(c)&&(!c.cond||c.cond(stats,gi,logs))&&rec.indexOf(c.id)<0&&introOk(c,logs,stats,gi)&&specOk(c)}catch(e){return false}});
  var emergency=livePool.filter(function(c){try{return c.id!=='CA-001'&&c.id!=='CA-001B'&&(!c.act||c.act.indexOf(ca)>=0)&&(!c.once||logs.indexOf('ONCE-'+c.id)<0)&&!(c.id&&cd[c.id]&&cardHasMission(c))&&!c.req&&!c.transReq&&(!c.feReq||facComp.indexOf(c.feReq)>=0)&&feProposeAvailable(c)&&facilityProposalAvailable(c)&&deckAvailable(c)&&(!c.cond||c.cond(stats,gi,logs))&&introOk(c,logs,stats,gi)&&specOk(c)}catch(e){return false}});
  // 상위 풀이 전부 비어 중복이 불가피해지는 경우(특히 인트로 미완료 구간의 좁은 풀 고갈)에는
  // introOk만 완화해 '최근에 안 나온' 신선 카드를 우선 확보 → act1 중복 카드 방지.
  // specOk(휴면 종 차단)·deckOk·recent 제외는 유지하므로 부작용 최소.
  var introRelaxFresh=livePool.filter(function(c){try{return c.id!=='CA-001'&&c.id!=='CA-001B'&&(!c.act||c.act.indexOf(ca)>=0)&&(!c.once||logs.indexOf('ONCE-'+c.id)<0)&&!(c.id&&cd[c.id]&&cardHasMission(c))&&!c.req&&!c.transReq&&(!c.feReq||facComp.indexOf(c.feReq)>=0)&&feProposeAvailable(c)&&facilityProposalAvailable(c)&&deckAvailable(c)&&(!c.cond||c.cond(stats,gi,logs))&&rec.indexOf(c.id)<0&&specOk(c)}catch(e){return false}});
  var chosenPool=valid.length>0?valid:(fallback.length>0?fallback:(emergencyFresh.length>0?emergencyFresh:(introRelaxFresh.length>0?introRelaxFresh:emergency)));
  // 그래도 emergency(진짜 중복 불가피)에 도달하면 '가장 오래전에 나온' 카드를 골라 체감 중복 최소화
  if(chosenPool===emergency&&emergency.length>0){
    var lru=emergency.slice().sort(function(a,b){var ia=rec.indexOf(a.id),ib=rec.indexOf(b.id);return (ia<0?-1:ia)-(ib<0?-1:ib)});
    return lru[0];
  }
  // On Day 29 preserve the original draw, including protected events. The
  // earlier investigation can use a routine slot but has no extra lottery entry.
  var lead=ca===4&&day>=29&&valid.length&&logs.indexOf('LOG-082-REPORT')>=0&&
    valid.find(function(c){return c.id==='C-253'||c.id==='CS-018'});
  if(day===29&&lead&&chosenPool.length>1)chosenPool=chosenPool.filter(function(c){return c!==lead});
  var inquiry=typeof SDACOps!=='undefined'&&SDACOps.priorityCard(chosenPool,stats,cd,ca,tr,logs);
  if(inquiry)return inquiry;
  // C-253 / CS-018 remain ordinary decisions. Use only a fully eligible candidate.
  // One other order (or a night) gives the analyst time to carry out the request.
  var report=lead&&ParkInquiry.trace(logs);
  var wait=report&&report.day===day&&!report.later;
  var drawn=pickWeightedFlow(chosenPool,stats,gi,logs,ca,rec,tr,wait?lead:null);
  if(report&&!wait&&report.day<=day&&canYieldToPark(drawn,stats))return lead;
  if(handoverReady(stats,ca,logs,tr,cd)&&canYieldToStory(drawn,stats,gi,logs)){
    var handover=valid.find(function(c){return c.id==='CA4-C005'});
    if(handover)return handover;
  }
  var story=SessionStories.prefer(drawn,valid,stats,logs,cd,ca,gi);
  if(story!==drawn)return story;
  return preferOracleReview(drawn,reviewPool,stats,gi,logs,cd,ca,tr,rec);
};

function getMaxActForDay(day){
  day=parseInt(day||1,10)||1;
  if(day>=29)return 4;
  if(day>=14)return 3;
  if(day>=5)return 2;
  return 1;
}
// ts_game payload schema version.
var TS_GAME_SCHEMA_VERSION=1;
function getAct3RouteFromFlags(af){
  af=af||{};
  return af.prom_met&&af.mission_done?'A':af.prom_met?'B':af.mission_done?'C':'D';
}
function getAct4RouteFromState(game){
  var g=(game&&typeof game.gi==='number')?game.gi:0;
  return g>=10?'A4_COMPLY':g>=-15?'A4_GREY':g>=-30?'A4_RESIST':'A4_OBSERVER';
}
// A legacy cloud save or slot can omit the separate resume key even when the
// campaign has a valid phase or a matching scene checkpoint.
function savedResumePhase(game,phase,scene){
  if(phase||!game||!game.stats)return phase||'';
  var day=game.stats.day,act=game.act;
  var kinds=['arrival','onboard','dialogue','mission','evening'];
  if(scene&&scene.version===1&&scene.day===day&&kinds.indexOf(scene.kind)>=0){
    var boundary=scene.kind==='evening'&&scene.act===getMaxActForDay(day-1)&&act===getMaxActForDay(day);
    if((scene.act===act||boundary)&&(scene.kind!=='evening'||(!game.ct&&!game.currentCard)))return scene.kind;
  }
  return kinds.concat(['game','news','reward','briefing','escape_game']).indexOf(game.phase)>=0?game.phase:'';
}
// The reward already advanced the date. The evening still belongs to yesterday's Act.
function isTransitionEvening(game){
  if(!game||game.phase!=='evening'||!game.stats)return false;
  var day=game.stats.day;
  return game.act===getMaxActForDay(day-1)&&getMaxActForDay(day)>game.act;
}
// Some older saves already promoted ts_game while the evening scene was still open.
// Require the matching scene, or the reward handoff before the new Act was logged.
function restoreTransitionEvening(game,resume,scene,logs){
  if(!game||!game.stats||resume!=='evening'||game.ct||game.currentCard)return game;
  var day=game.stats.day,prev=getMaxActForDay(day-1),next=getMaxActForDay(day);
  if(prev===next||game.act!==next)return game;
  var sameNight=scene&&scene.kind==='evening'&&scene.version===1&&scene.day===day;
  if(sameNight?scene.act!==prev:game.phase!=='reward'||(logs||[]).indexOf('LOG-ACT'+next)>=0)return game;
  var route=prev===3?getAct3RouteFromFlags(game.actFlags):prev===2?'A':'';
  return Object.assign({},game,{phase:'evening',act:prev,transRoute:route});
}
function normalizeGameSave(game){
  if(!game||!game.stats)return game;
  // 구버전/외부 세이브 호환: actFlags 누락 시 기본값 주입.
  // (없으면 Act3 경계 승격이 undefined를 받아 이후 필드 추가 때마다 깨진다)
  var af=game.actFlags&&typeof game.actFlags==='object'?game.actFlags:{};
  game.actFlags={
    prom_met:!!af.prom_met,
    mission_done:!!af.mission_done,
    chain_done:!!af.chain_done,
    prom_mission:!!af.prom_mission
  };
  if(af.act1_skipped)game.actFlags.act1_skipped=true;
  // Saves without this opt-in keep the previous scoring for the remainder of the campaign.
  if(af.relationshipV2===true)game.actFlags.relationshipV2=true;
  if(af.duty&&typeof af.duty==='object'&&!Array.isArray(af.duty))game.actFlags.duty=af.duty;
  ['sdac','fieldNotes','fieldReview','fieldReturn','heldOrder','eveningPending'].forEach(function(k){
    if(af[k]&&typeof af[k]==='object'&&!Array.isArray(af[k]))game.actFlags[k]=af[k];
  });
  // 로드/클라우드 복원 입력 방어: 스탯·GI를 유효 범위로 클램프.
  // (외부 편집·전송 손상 값이 그대로 들어오면 Day 1 즉시 게임오버 등 비정상 시작)
  var st=game.stats;
  var cl=function(v,def){v=parseInt(v,10);if(isNaN(v))v=def;return Math.max(0,Math.min(100,v))};
  game.stats={c:cl(st.c,50),r:cl(st.r,65),t:cl(st.t,50),o:cl(st.o,40),day:Math.max(1,parseInt(st.day||1,10)||1)};
  if(typeof game.gi!=='undefined'){var giV=parseInt(game.gi,10);if(isNaN(giV))giV=0;game.gi=Math.max(-100,Math.min(100,giV))}
  // schemaVersion 체크: 현재는 1만 지원. 미래 버전 세이브가 들어오면 로깅만 하고 그대로 진행.
  if(typeof game.schemaVersion==='number'&&game.schemaVersion>TS_GAME_SCHEMA_VERSION){
    try{if(typeof console!=='undefined'&&console.warn)console.warn('[ts_game] unknown schemaVersion',game.schemaVersion,'> supported',TS_GAME_SCHEMA_VERSION)}catch(e){}
  }
  // 버전 필드 없는 구버전 세이브는 현행 버전을 부여 — 다음 saveGame에서 그대로 영속되어
  // 이후 스키마 변경 시 구/신 판별이 가능해진다.
  if(typeof game.schemaVersion!=='number')game.schemaVersion=TS_GAME_SCHEMA_VERSION;
  var day=parseInt(game.stats.day||1,10)||1;
  var act=parseInt(game.act||1,10)||1;
  if(act===2&&day<5){
    var skip=false;
    try{
      var raw=localStorage.getItem('ts_logs');
      var lg=raw?JSON.parse(raw):[];
      skip=Array.isArray(lg)&&lg.indexOf('LOG-ACT1-SKIP')>=0;
    }catch(e){}
    if(skip||(game.actFlags&&game.actFlags.act1_skipped)){
      var skipped={};
      for(var sk in game)skipped[sk]=game[sk];
      skipped.stats={c:game.stats.c,r:game.stats.r,t:game.stats.t,o:game.stats.o,day:5};
      skipped.act=2;
      skipped.__normalized='act1-skip-day';
      return skipped;
    }
  }
  var maxAct=getMaxActForDay(day);
  if(isTransitionEvening(game))return game;
  if(act<maxAct){
    var promoted={};
    for(var pk in game)promoted[pk]=game[pk];
    promoted.stats={c:game.stats.c,r:game.stats.r,t:game.stats.t,o:game.stats.o,day:day};
    promoted.act=maxAct;
    promoted.ct=0;
    promoted.chainQueue=Array.isArray(game.chainQueue)?game.chainQueue:[]; // 자동 승급과 실제 브리핑 모두 미처리 연계 카드를 보존한다
    if(maxAct===2)promoted.transRoute='A';
    else if(maxAct===3)promoted.transRoute=getAct3RouteFromFlags(promoted.actFlags);
    else if(maxAct===4)promoted.transRoute=getAct4RouteFromState(promoted);
    promoted.__normalized='act-boundary';
    return promoted;
  }
  if(act<=maxAct)return game;
  var fixed={};
  for(var k in game)fixed[k]=game[k];
  fixed.stats={c:game.stats.c,r:game.stats.r,t:game.stats.t,o:game.stats.o,day:day};
  fixed.act=maxAct;
  fixed.ct=0;
  fixed.chainQueue=Array.isArray(game.chainQueue)?game.chainQueue:[]; // 진행 중 연계카드 큐 보존(BUG #7)
  if(maxAct===1)fixed.transRoute='';
  fixed.__normalized=true;
  return fixed;
}
function cleanGameSaveMeta(game){
  if(!game)return game;
  var clean={};
  for(var k in game){if(k!=='__normalized')clean[k]=game[k]}
  return clean;
}

function sanitizeSnapshotLogsForGame(logs,game,normalized){
  if(!Array.isArray(logs))return logs;
  var act=parseInt(game&&game.act||1,10)||1;
  var hasEarlyEvidenceUnlock=act<2&&logs.indexOf('LOG-EV-UNLOCK')>=0;
  var seen={},out=[];
  logs.forEach(function(id){
    if(!id)return;
    if((normalized||hasEarlyEvidenceUnlock)&&id.indexOf('ONCE-')===0)return;
    if(act<2&&id==='LOG-EV-UNLOCK')return;
    if(!seen[id]){seen[id]=true;out.push(id)}
  });
  if(out.indexOf('LOG-001')<0)out.unshift('LOG-001');
  return out;
}
function ensureProgressLogsForGame(logs,game){
  var seen={},out=[];
  (Array.isArray(logs)?logs:['LOG-001']).forEach(function(id){
    if(id&&!seen[id]){seen[id]=true;out.push(id)}
  });
  var add=function(id){if(id&&!seen[id]){seen[id]=true;out.push(id)}};
  var day=parseInt(game&&game.stats&&game.stats.day||1,10)||1;
  var act=parseInt(game&&game.act||1,10)||1;
  if(isTransitionEvening(game))day--;
  if(act>=2||day>=5){
    add('LOG-ACT2');
    ['LOG-INTRO-SH','LOG-INTRO-KD','LOG-INTRO-YS','LOG-INTRO-IJ'].forEach(add);
  }
  if(act>=3||day>=14)add('LOG-ACT3');
  if(act>=4||day>=29)add('LOG-ACT4');
  if(game&&game.actFlags&&game.actFlags.act1_skipped)add('LOG-ACT1-SKIP');
  if(out.indexOf('LOG-001')<0)out.unshift('LOG-001');
  return out;
}
function migrateOnceShownLogs(logs,onceShown,currentCard,chainQueue){
  // 구형 저장의 표시 이력만으로 현재 카드나 대기 중인 지시를 처리 완료로 바꾸지 않는다.
  var pending=arrOr(chainQueue,[]).concat([currentCard]).map(function(c){return typeof c==='string'?c:c&&c.id});
  var out=Array.isArray(logs)?logs.slice():['LOG-001'];
  var seen={};
  out.forEach(function(id){if(id)seen[id]=true});
  var validOnce={};
  if(typeof CARDS!=='undefined'&&Array.isArray(CARDS)){
    CARDS.forEach(function(c){if(c&&c.once&&c.id)validOnce[c.id]=true});
  }
  (Array.isArray(onceShown)?onceShown:[]).forEach(function(id){
    id=String(id||'').replace(/^ONCE-/,'');
    if(!id||pending.indexOf(id)>=0)return;
    if(Object.keys(validOnce).length>0&&!validOnce[id])return;
    var flag='ONCE-'+id;
    if(!seen[flag]){seen[flag]=true;out.push(flag)}
  });
  if(out.indexOf('LOG-001')<0)out.unshift('LOG-001');
  return out;
}

var SAVE_SNAPSHOT_KEYS=['ts_snap_1','ts_snap_2','ts_snap_3'];
var preserveSnapshotSlots=function(fn){
  var saved={};
  SAVE_SNAPSHOT_KEYS.forEach(function(k){try{saved[k]=localStorage.getItem(k)}catch(e){saved[k]=null}});
  if(typeof fn==='function')fn();
  SAVE_SNAPSHOT_KEYS.forEach(function(k){try{if(saved[k]!==null&&localStorage.getItem(k)===null)localStorage.setItem(k,saved[k])}catch(e){}});
};
var clearLocalStoragePrefix=function(prefix){
  try{
    for(var i=localStorage.length-1;i>=0;i--){
      var k=localStorage.key(i);
      if(k&&k.indexOf(prefix)===0)localStorage.removeItem(k);
    }
  }catch(e){}
};

// 저장 실패 가시화: localStorage 차단/쿼터 초과 시 조용히 유실되는 대신 1회 배너로 알린다 (TWA/웹뷰 대비)
var __tsSaveFailShown=false;
var notifySaveFailure=function(){if(__tsSaveFailShown)return;__tsSaveFailShown=true;try{var en=(typeof window!=='undefined'&&window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale()==='en');var d=document.createElement('div');d.id='ts-save-fail';d.textContent=en?'⚠ SAVE FAILED — progress may not persist on this device':'⚠ 저장 실패 — 이 기기에 진행 상황이 보존되지 않을 수 있습니다';d.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:99999;background:rgba(60,8,8,.96);color:#ffb0a8;border:1px solid rgba(255,90,72,.6);padding:8px 14px;font:12px var(--font-ui);border-radius:4px;max-width:92vw;text-align:center';document.body.appendChild(d);setTimeout(function(){try{d.remove()}catch(e){}__tsSaveFailShown=false},9000)}catch(e){}};
// 손상 세이브 방어: 배열 키가 비배열로 파싱되면 기본값으로 대체 (크래시 루프 차단)
var arrOr=function(v,def){return Array.isArray(v)?v:def};
// A card position contains the displayed card and only the cards that follow it.
function packCard(card){
  if(typeof card==='string')return card;
  if(!card||!card.id||card.id==='SYS-FALLBACK')return null;
  return getDefinedCard(card.id)?card.id:card;
}
function getDefinedCard(id){
  if(typeof CARD_BY_ID!=='undefined'&&CARD_BY_ID[id])return CARD_BY_ID[id];
  if(typeof CHAINS!=='undefined'){
    for(var key in CHAINS){
      var cards=CHAINS[key].cards||[];
      var match=cards.find(function(c){return c.id===id});
      if(match)return match;
    }
  }
  return null;
}
function unpackCard(value){
  var id=typeof value==='string'?value:value&&value.id;
  if(!id)return null;
  return getDefinedCard(id)||(typeof value==='object'&&value.left&&value.right?value:null);
}
function holdSceneQueue(game,phase,mission){
  return !!(mission&&typeof MISSIONS!=='undefined'&&MISSIONS[mission])||
    ['evening','reward','news','briefing','escape_game'].indexOf(phase)>=0||
    (phase==='dialogue'&&game&&game.currentCard===null);
}
function queuedCardConsumed(card,cooldowns,logs){
  if(!card)return false;
  if(card.once&&(logs||[]).indexOf('ONCE-'+card.id)>=0)return true;
  // 출동 명령은 선택 시 카드별 날짜가 기록된다. 같은 태그의 관측 카드와 구분한다.
  if(!card.scheduledOnly&&!isDirectStoryCard(card.id)&&!(card.once&&cardHasMission(card)))return false;
  if(isPersonnelFollowUp(card.id)&&personnelClosed(card.id,logs||[]))return true;
  return !!(cooldowns||{})[card.id];
}
function uniqueQueuedCard(card){
  return card.once||card.scheduledOnly||isDirectStoryCard(card.id);
}
function recoverInterruptedCardDay(game,phase,mission,logs){
  if(!game||mission||['news','reward'].indexOf(phase)<0)return phase;
  var tail=arrOr(game.chainQueue,[]).map(unpackCard).filter(function(c){return c&&!queuedCardConsumed(c,game.cooldowns,logs)});
  var card=unpackCard(game.currentCard);
  if(!isPendingStoryCard(card)||queuedCardConsumed(card,game.cooldowns,logs)||(game.cooldowns||{})[card.id]===((game.stats||{}).day))card=null;
  tail=mergeCardTail(tail,pendingDirectStory(game.stats,game.gi||0,logs||[],game.cooldowns,game.act||1).filter(function(c){return !card||c.id!==card.id}));
  if(typeof SDACMail!=='undefined')tail=mergeCardTail(tail,SDACMail.dueCards(game.actFlags&&game.actFlags.sdac,game.stats.day,game.act||1).filter(function(c){return (!card||c.id!==card.id)&&!queuedCardConsumed(c,game.cooldowns,logs)}));
  if(!card&&!tail.length)return phase;
  Save.setCardPosition(card,tail,game.recentCards,'game');
  game.currentCard=packCard(card);game.chainQueue=tail.map(packCard);game.phase='game';
  Save.set('ts_resumePhase','game');
  Save.del('ts_resumeHeadlines');Save.del('ts_resumeRewards');
  return 'game';
}
function restoreCardPosition(game,logs,slot,holdQueue){
  game=game||{};
  var queue=arrOr(game.chainQueue,[]).map(unpackCard).filter(function(c,i,all){
    return c&&!queuedCardConsumed(c,game.cooldowns,logs)&&(!uniqueQueuedCard(c)||all.findIndex(function(item){return item&&item.id===c.id})===i);
  });
  var explicit=Object.prototype.hasOwnProperty.call(game,'currentCard');
  var legacyId=Save.get('ts_curCard',null);
  // A v1 slot write could leave either a tail or an inclusive queue in autosave.
  // Only an identical revision and payload prove which slot produced that tail.
  if(!slot&&!explicit&&legacyId&&game.timestamp&&game.saveRevision){
    slot=Save.listSnapshots().map(function(s){return s.data}).find(function(p){
      return p&&p.currentCardId===legacyId&&p.game&&p.game.saveRevision===game.saveRevision&&
        p.game.timestamp===game.timestamp&&JSON.stringify(normalizeGameSave(p.game))===JSON.stringify(game);
    });
  }
  var value=explicit?game.currentCard:slot?(slot.currentCard||slot.currentCardId):!holdQueue&&!queue.length?legacyId:null;
  var card=unpackCard(value);
  if(queuedCardConsumed(card,game.cooldowns,logs))card=null;
  if(card&&card.act&&(!Array.isArray(card.act)||card.act.indexOf(game.act||1)<0)&&!isPendingStoryCard(card))card=null;
  if(card&&uniqueQueuedCard(card))queue=queue.filter(function(c){return c.id!==card.id});
  // 구형 슬롯은 표시 중인 카드까지 큐에 넣기도 했다. 명시된 후속 큐의 반복은 보존한다.
  if(!explicit&&slot&&card&&queue.length&&JSON.stringify(packCard(card))===JSON.stringify(packCard(queue[0])))queue.shift();
  // A reward already advanced the date in an old evening save.
  // Keep the undispatched current story card at the head of that day's work.
  if(holdQueue&&Save.get('ts_resumePhase','')==='evening'&&isPendingStoryCard(card)){
    var last=(game.cooldowns||{})[card.id],day=(game.stats||{}).day;
    if(last!==day&&last!==day-1)queue=[card].concat(queue);
    card=null;
  }
  if(!holdQueue&&game.stats){
    // Old autosaves may retain the triggering decision without an explicit tail.
    // Preserve an already displayed card, then finish its outstanding story.
    queue=mergeCardTail(queue,pendingDirectStory(game.stats,game.gi||0,logs||[],game.cooldowns,game.act||1).filter(function(c){return !card||c.id!==card.id}));
    if(typeof SDACMail!=='undefined')queue=mergeCardTail(queue,SDACMail.dueCards(game.actFlags&&game.actFlags.sdac,game.stats.day,game.act||1).filter(function(c){return (!card||c.id!==card.id)&&!queuedCardConsumed(c,game.cooldowns,logs)}));
  }
  if(!card&&!holdQueue&&queue.length)card=queue.shift();
  return {card:card,queue:queue};
}

// Browser storage only commits one key at a time. Journal the final values of a
// scene transition before installing them so recovery never re-rolls or re-awards.
// 다른 탭에서 진행 위치가 바뀐 뒤에는 이 화면의 입력과 지연 저장을 받지 않는다.
// 같은 날짜·카드·리비전의 슬롯도 있어 실제 저장값을 비교한다. 별도 잠금 키는 쓰지 않는다.
var playTab=(function(){
  var paused=false,known=Object.create(null);
  var keys=['ts_game','ts_sceneCheckpoint','ts_escapeCheckpoint','ts_activeMission','ts_resumePhase'];
  var prefix=typeof TIU_DEMO!=='undefined'&&TIU_DEMO.storagePrefix||'';
  var intent=prefix+'ts_rejoinLatest';
  function pause(){
    if(!paused){
      paused=true;
      Promise.resolve().then(function(){if(api.onPause)api.onPause()});
    }
    return false;
  }
  function current(){
    if(paused)return false;
    try{
      for(var i=0;i<keys.length;i++){
        var k=keys[i];
        if(known[k]!==undefined&&localStorage.getItem(k)!==known[k])return pause();
      }
    }catch(e){} // 저장소가 차단된 환경은 기존 메모리 플레이와 경고를 유지한다.
    return true;
  }
  function observe(e){
    if(paused||e.storageArea!==localStorage)return;
    if(e.key===null){current();return}
    if(e.key.indexOf(prefix+'ts_')!==0)return;
    var k=e.key.slice(prefix.length);
    if(keys.indexOf(k)>=0)current();
    else if(/^ts_(snap_[123]|journal|logs|trust|facility|research|combos|evidence_used|usedDlg|usedEvening|sessionDeck|activeSpecs)$/.test(k))pause();
  }
  var api={
    current:current,
    // 두 탭이 동시에 선택하면 storage 알림을 받기 전 양쪽이 같은 위치를 읽을 수 있다.
    // 잠금을 얻은 뒤 commitScene에서 위치를 다시 확인한다. 본편과 데모의 범위는 분리한다.
    decide:function(action){
      if(!current())return;
      var locks;
      try{locks=navigator.locks}catch(e){}
      if(!locks||!locks.request)return commitScene(action);
      var entered=false;
      return locks.request(prefix+'ts_game',function(){
        entered=true;
        return commitScene(action);
      }).catch(function(error){
        if(entered)throw error; // 이미 실행한 선택은 재시도하지 않는다.
        return commitScene(action);
      });
    },
    saved:function(k,raw){if(keys.indexOf(k)>=0)known[k]=raw},
    rejoin:function(){
      try{sessionStorage.setItem(intent,'1')}catch(e){}
      window.location.reload();
    },
    takeRejoin:function(){
      try{
        if(sessionStorage.getItem(intent)!=='1')return false;
        sessionStorage.removeItem(intent);return true;
      }catch(e){return false}
    }
  };
  try{keys.forEach(function(k){known[k]=localStorage.getItem(k)})}catch(e){}
  if(typeof window!=='undefined'&&window.addEventListener){
    window.addEventListener('storage',observe);
    window.addEventListener('focus',current);
    window.addEventListener('pageshow',current);
    document.addEventListener('visibilitychange',function(){if(!document.hidden)current()});
    // 탭 복귀 직후 storage 이벤트보다 먼저 도착하는 입력도 차단한다.
    function blockOldInput(e){
      if(paused&&e.target&&e.target.closest&&e.target.closest('#ts-stale-tab'))return;
      if(!current()){e.preventDefault();e.stopImmediatePropagation()}
    }
    ['pointerdown','touchstart','click','keydown'].forEach(function(type){
      window.addEventListener(type,blockOldInput,{capture:true,passive:false});
    });
  }
  return api;
})();

var sceneWrites=null;
var SCENE_WRITES_KEY='ts_pendingSceneWrites';
function installSceneWrites(writes){
  Object.keys(writes).forEach(function(k){
    var raw=writes[k];
    if(k.indexOf('ts_')!==0||k===SCENE_WRITES_KEY||(raw!==null&&typeof raw!=='string'))return;
    if(raw===null)localStorage.removeItem(k);else localStorage.setItem(k,raw);
    playTab.saved(k,raw);
    if(typeof CloudSave!=='undefined'&&CloudSave.markDirty)CloudSave.markDirty(k);
  });
  localStorage.removeItem(SCENE_WRITES_KEY);
}
function recoverSceneWrites(){
  var raw=localStorage.getItem(SCENE_WRITES_KEY);
  if(!raw)return;
  var writes;
  try{writes=JSON.parse(raw)}catch(e){localStorage.removeItem(SCENE_WRITES_KEY);return}
  if(writes&&typeof writes==='object'&&!Array.isArray(writes))installSceneWrites(writes);
  else localStorage.removeItem(SCENE_WRITES_KEY);
}
function commitScene(action){
  if(sceneWrites)return action();
  if(!playTab.current())return;
  try{recoverSceneWrites()}catch(e){
    notifySaveFailure();
    // With storage disabled the session remains playable in memory. When a
    // durable transition already exists, preserve it until it can be replayed.
    try{if(localStorage.getItem(SCENE_WRITES_KEY))return}catch(ignored){}
    return action();
  }
  var writes=Object.create(null),result;
  sceneWrites=writes;
  try{result=action()}finally{sceneWrites=null}
  if(Object.keys(writes).length&&playTab.current()){
    try{
      localStorage.setItem(SCENE_WRITES_KEY,JSON.stringify(writes));
      installSceneWrites(writes);
    }catch(e){notifySaveFailure()}
  }
  return result;
}
var RESUME_KEYS=['ts_onboardBriefDone','ts_activeMission','ts_resumePhase','ts_pendingBriefing','ts_resumeHeadlines','ts_resumeRewards','ts_resumeDialogueIndex','ts_eveningLineState','ts_sceneCheckpoint','ts_escapeCheckpoint'];
var Save={
  set:function(k,v){try{var raw=JSON.stringify(v);if(sceneWrites){sceneWrites[k]=raw;return true}if(!playTab.current())return false;localStorage.setItem(k,raw);playTab.saved(k,raw);if(typeof CloudSave!=='undefined'&&CloudSave&&typeof CloudSave.markDirty==='function')CloudSave.markDirty(k);return true}catch(e){notifySaveFailure();return false}},
  get:function(k,def){try{var d=sceneWrites&&Object.prototype.hasOwnProperty.call(sceneWrites,k)?sceneWrites[k]:localStorage.getItem(k);if(!d)return def;var parsed=JSON.parse(d);if(k==='ts_game'){var fixed=normalizeGameSave(parsed);if(fixed&&fixed.__normalized){var hardNormalized=fixed.__normalized===true;fixed=cleanGameSaveMeta(fixed);Save.set(k,fixed);try{var fixedLogs=sanitizeSnapshotLogsForGame(Save.get('ts_logs',['LOG-001']),fixed,hardNormalized);Save.saveLogs(ensureProgressLogsForGame(fixedLogs,fixed))}catch(e){}}return fixed}return parsed}catch(e){return def}},
  del:function(k){try{if(sceneWrites){sceneWrites[k]=null;return}if(!playTab.current())return;localStorage.removeItem(k);playTab.saved(k,null);if(typeof CloudSave!=='undefined'&&CloudSave&&typeof CloudSave.markDirty==='function')CloudSave.markDirty(k)}catch(e){}},
  readScene:function(kind,day,act){
    var scene=Save.get('ts_sceneCheckpoint',null);
    return scene&&scene.version===1&&scene.kind===kind&&scene.day===day&&scene.act===act?scene:null;
  },
  writeScene:function(kind,day,act,state){
    Save.set('ts_sceneCheckpoint',Object.assign({},state,{version:1,kind:kind,day:day,act:act}));
  },
  setCardPosition:function(card,remaining,recent,phase){
    var game=Save.get('ts_game',null);
    if(!game)return;
    var current=packCard(card),tail=(remaining||[]).map(packCard).filter(Boolean);
    if(JSON.stringify(game.currentCard)===JSON.stringify(current)&&JSON.stringify(game.chainQueue)===JSON.stringify(tail)&&
       (!recent||JSON.stringify(game.recentCards)===JSON.stringify(recent))&&(!phase||game.phase===phase))return;
    game.currentCard=current;game.chainQueue=tail;
    if(recent)game.recentCards=recent;
    if(phase)game.phase=phase;
    game.timestamp=Date.now();game.saveRevision=(Number(game.saveRevision)||0)+1;
    Save.set('ts_game',game);
  },
  saveGame:function(s,g,a,af,tr,cd,rc,ct,cq,pb,cm,ph,currentCard){
    var sessionDeck=(typeof getActiveSessionDeck==='function')?getActiveSessionDeck():null;
    // 정적 카드는 id 문자열로, 런타임 생성 카드(FMF 후속 등 CARD_BY_ID에 없는 순수 데이터)는 객체 그대로 직렬화해 복원 유실을 막는다
    var serializedCq=(cq||[]).map(packCard).filter(Boolean);
    var payload=normalizeGameSave({schemaVersion:TS_GAME_SCHEMA_VERSION,stats:s,gi:g,act:a||1,actFlags:af||{},transRoute:tr||'',cooldowns:cd||{},recentCards:rc||[],ct:ct||0,chainQueue:serializedCq,pendingBonus:pb||null,sessionDeck:sessionDeck,curMission:cm||null,phase:ph||null});
    if(currentCard!==undefined)payload.currentCard=packCard(currentCard);
    var prev=Save.get('ts_game',null)||{};
    payload.timestamp=Date.now();
    payload.saveRevision=((prev&&parseInt(prev.saveRevision,10))||0)+1;
    Save.set('ts_game',cleanGameSaveMeta(payload))
  },
  clearGame:function(){if(!playTab.current())return;Save.del(SCENE_WRITES_KEY);Save.del('ts_sceneCheckpoint');Save.del('ts_escapeCheckpoint');preserveSnapshotSlots(function(){Save.del('ts_onboardBriefDone');Save.del('ts_game');Save.del('ts_curCard');Save.del('ts_onceShown');Save.del('ts_recentNews');Save.del('ts_recentRewards');Save.del('ts_combos');Save.del('ts_evidence_used');Save.del('ts_sessionDeck');Save.del('ts_resourceReserveUsed');Save.del('ts_activeMission');Save.del('ts_resumePhase');Save.del('ts_pendingBriefing');Save.del('ts_resumeHeadlines');Save.del('ts_resumeRewards');Save.del('ts_resumeDialogueIndex');Save.del('ts_eveningLineState');Save.del('ts_trust');Save.del('ts_usedDlg');Save.del('ts_usedEvening');Save.del('ts_facility');clearLocalStoragePrefix('ts_observer_proto_roll_');if(typeof clearSessionDeck==='function')clearSessionDeck()})},
  saveLogs:function(ids){Save.set('ts_logs',ids)},
  getLogs:function(){return arrOr(Save.get('ts_logs',['LOG-001']),['LOG-001'])},
  saveEnding:function(id){var e=arrOr(Save.get('ts_endings',[]),[]);if(e.indexOf(id)<0){e.push(id);Save.set('ts_endings',e)}},
  getEndings:function(){return arrOr(Save.get('ts_endings',[]),[])},
  getSessions:function(){var n=Save.get('ts_sessions',0);return(typeof n==='number'&&isFinite(n))?n:0},
  incSession:function(){var c=Save.getSessions()+1;Save.set('ts_sessions',c);return c},
  saveUsedDlg:function(ids){Save.set('ts_usedDlg',ids)},getUsedDlg:function(){return arrOr(Save.get('ts_usedDlg',[]),[])},
  saveUsedEvening:function(ids){Save.set('ts_usedEvening',ids)},getUsedEvening:function(){return arrOr(Save.get('ts_usedEvening',[]),[])},
  saveSeenArchive:function(ids){Save.set('ts_seenArchive',ids)},getSeenArchive:function(){return arrOr(Save.get('ts_seenArchive',[]),[])},
  getFacility:function(){return Save.get('ts_facility',null)},
  saveFacility:function(data){Save.set('ts_facility',data)},
  getResearch:function(){return Save.get('ts_research',null)},
  saveResearch:function(data){Save.set('ts_research',data)},
  // ═══ 스냅샷 슬롯 (1~3) — 분기 선택 도움용 수동 저장 ═══
  saveSnapshot:function(slot,data){
    var curCard=data&&data.currentCard||null;
    var curCardId=curCard&&curCard.id||null;
    var staticCard=curCardId&&typeof CARD_BY_ID!=='undefined'&&CARD_BY_ID[curCardId];
    var pack={
      version:1,
      timestamp:Date.now(),
      sessions:Save.getSessions(),
      game:Save.get('ts_game',null),
      logs:Save.get('ts_logs',['LOG-001']),
      trust:Save.get('ts_trust',null),
      usedDlg:Save.get('ts_usedDlg',[]),
      usedEvening:Save.get('ts_usedEvening',[]),
      seenArchive:Save.get('ts_seenArchive',[]),
      facility:Save.get('ts_facility',null),
      research:Save.get('ts_research',null),
      combos:arrOr(Save.get('ts_combos',[]),[]),
      evidenceUsed:arrOr(Save.get('ts_evidence_used',[]),[]),
      resourceReserveUsed:Save.get('ts_resourceReserveUsed',false)===true,
      onceShown:arrOr(Save.get('ts_onceShown',[]),[]),
      recentNews:arrOr(Save.get('ts_recentNews',[]),[]),
      recentRewards:arrOr(Save.get('ts_recentRewards',[]),[]),
      activeSpecs:(typeof normalizeActiveSpecs==='function'?normalizeActiveSpecs(Save.get('ts_activeSpecs',ACTIVE_SPECS||[])):Save.get('ts_activeSpecs',null)),
      sessionDeck:Save.get('ts_sessionDeck',null)||((typeof getActiveSessionDeck==='function')?getActiveSessionDeck():null),
      journal:arrOr(Save.get('ts_journal',[]),[]), // 지휘관 일지 — 이 슬롯의 판단만 복원
      currentCardId:curCardId,
      currentCard:staticCard?null:curCard,
      label:data&&data.label||('DAY '+((data&&data.day)||'?')+' · ACT '+((data&&data.act)||'?'))
    };
    pack.resume={};
    RESUME_KEYS.forEach(function(k){var value=Save.get(k,null);if(value!==null)pack.resume[k]=value});
    return Save.set('ts_snap_'+slot,pack)?pack:null;
  },
  getSnapshot:function(slot){return Save.get('ts_snap_'+slot,null)},
  deleteSnapshot:function(slot){Save.del('ts_snap_'+slot)},
  listSnapshots:function(){return[1,2,3].map(function(n){return{slot:n,data:Save.get('ts_snap_'+n,null)}})},
  loadSnapshot:function(slot){
    if(!playTab.current())return null;
    var pack=Save.get('ts_snap_'+slot,null);if(!pack)return null;
    RESUME_KEYS.forEach(function(k){
      if(pack.resume&&pack.resume[k]!=null)Save.set(k,pack.resume[k]);
      else Save.del(k);
    });
    if(pack.game){
      var resume=pack.resume||{};
      var phase=savedResumePhase(pack.game,resume.ts_resumePhase,resume.ts_sceneCheckpoint);
      if(phase&&!resume.ts_resumePhase){
        resume=Object.assign({},resume,{ts_resumePhase:phase});
        pack.resume=resume;Save.set('ts_resumePhase',phase);
      }
      var fixedGame=normalizeGameSave(restoreTransitionEvening(pack.game,phase,resume.ts_sceneCheckpoint,pack.logs));
      var normalized=!!(fixedGame&&fixedGame.__normalized===true);
      pack.game=cleanGameSaveMeta(fixedGame);
      if(normalized){pack.currentCardId=null;pack.currentCard=null;if(Object.prototype.hasOwnProperty.call(pack.game,'currentCard'))pack.game.currentCard=null}
      var packAct=pack.game&&pack.game.act||1;
      if(pack.currentCardId&&typeof CARD_BY_ID!=='undefined'){
        var savedCard=CARD_BY_ID[pack.currentCardId];
        if(savedCard&&savedCard.act&&savedCard.act.indexOf(packAct)<0){pack.currentCardId=null;pack.currentCard=null}
      }else if(pack.currentCard&&pack.currentCard.act&&(!Array.isArray(pack.currentCard.act)||pack.currentCard.act.indexOf(packAct)<0)){
        pack.currentCard=null;
      }
    }
    if(!pack.logs)pack.logs=['LOG-001'];
    if(pack.logs){
      var pending=pack.game&&Object.prototype.hasOwnProperty.call(pack.game,'currentCard')?pack.game.currentCard:pack.currentCard||pack.currentCardId;
      pack.logs=sanitizeSnapshotLogsForGame(pack.logs,pack.game,normalized);
      pack.logs=migrateOnceShownLogs(pack.logs,pack.onceShown||[],pending,pack.game&&pack.game.chainQueue);
      pack.logs=ensureProgressLogsForGame(pack.logs,pack.game);
      Save.set('ts_logs',pack.logs);
    }
    if(pack.trust)Save.set('ts_trust',pack.trust);else Save.del('ts_trust');
    Save.set('ts_usedDlg',pack.usedDlg||[]);
    Save.set('ts_usedEvening',pack.usedEvening||[]);
    Save.set('ts_seenArchive',pack.seenArchive||[]);
    // A legacy slot without a journal cannot establish which choices were made, even on the same day.
    if(pack.game)Save.set('ts_journal',arrOr(pack.journal,[]));
    if(pack.facility)Save.set('ts_facility',pack.facility);else Save.del('ts_facility');
    if(pack.research)Save.set('ts_research',pack.research);else Save.del('ts_research');
    if(pack.combos)Save.set('ts_combos',pack.combos);else Save.del('ts_combos');
    if(pack.evidenceUsed)Save.set('ts_evidence_used',pack.evidenceUsed);else Save.del('ts_evidence_used');
    if(Object.prototype.hasOwnProperty.call(pack,'resourceReserveUsed')){if(pack.resourceReserveUsed===true)Save.set('ts_resourceReserveUsed',true);else Save.del('ts_resourceReserveUsed')}else Save.del('ts_resourceReserveUsed');
    Save.set('ts_onceShown',pack.onceShown||[]);
    Save.set('ts_recentNews',pack.recentNews||[]);
    Save.set('ts_recentRewards',pack.recentRewards||[]);
    ACTIVE_SPECS=normalizeActiveSpecs(pack.activeSpecs);
    if(ACTIVE_SPECS.length<2)ACTIVE_SPECS=normalizeActiveSpecs(pickN(ALL_SPEC_TAGS,ACTIVE_SPEC_COUNT));
    Save.set('ts_activeSpecs',ACTIVE_SPECS);
    // 슬롯의 실제 활성 덱을 자동 저장에도 반영한다. 새로고침으로 다른 팩이 켜지지 않게 한다.
    var restoredDeck=pack.sessionDeck||(pack.game&&pack.game.sessionDeck)||null;
    if(typeof setActiveSessionDeck==='function')restoredDeck=setActiveSessionDeck(restoredDeck);
    else if(restoredDeck)Save.set('ts_sessionDeck',restoredDeck);
    else Save.del('ts_sessionDeck');
    if(pack.game){
      pack.game.sessionDeck=restoredDeck;
      Save.set('ts_game',pack.game);
    }else Save.del('ts_game');
    return pack;
  },
  // ═══ 업적 ═══
  getAchievements:function(){return arrOr(Save.get('ts_achievements',[]),[])},
  saveAchievements:function(ids){Save.set('ts_achievements',ids)}
};
try{recoverSceneWrites()}catch(e){notifySaveFailure()}

var SFX={
  ctx:null,masterGain:null,vol:0.5,muted:false,_cache:{},_loops:{},
  init:function(){if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)();this.masterGain=this.ctx.createGain();this.masterGain.connect(this.ctx.destination);var sv=Save.get('ts_sfxVol',null);if(sv!==null)this.vol=sv/100}catch(e){}if(this.ctx&&this.ctx.state==='suspended'){try{this.ctx.resume()}catch(e){}}},
  _out:function(){return this.masterGain||this.ctx.destination},
  tone:function(freq,dur,type,vol){this.init();if(!this.ctx||this.muted)return;var o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type||'sine';o.frequency.value=freq;var v=(vol||0.15)*this.vol;g.gain.setValueAtTime(v,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+dur);o.connect(g);g.connect(this._out());o.start();o.stop(this.ctx.currentTime+dur)},
  noise:function(dur,vol){this.init();if(!this.ctx||this.muted)return;var buf=this.ctx.createBuffer(1,this.ctx.sampleRate*dur,this.ctx.sampleRate),d=buf.getChannelData(0);var v=(vol||0.08)*this.vol;for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*v;var s=this.ctx.createBufferSource();s.buffer=buf;var g=this.ctx.createGain();g.gain.setValueAtTime(v,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+dur);s.connect(g);g.connect(this._out());s.start()},
  playFile:function(name,vol,maxDur){try{if(this.muted)return;if(typeof SFX_PATHS==='undefined'||!SFX_PATHS[name])return;var a=this._cache[name];if(!a){a=new Audio(SFX_PATHS[name]);a.preload='auto';this._cache[name]=a;}a.volume=Math.min(1,(vol||0.6)*this.vol);try{a.pause();a.currentTime=0;}catch(e){}if(maxDur){var _a=a;setTimeout(function(){try{_a.pause();_a.currentTime=0;}catch(e){}},maxDur*1000);}a.play().catch(function(){});}catch(e){}},
  playLoop:function(name,vol){try{if(this.muted)return;if(typeof SFX_PATHS==='undefined'||!SFX_PATHS[name])return;var a=this._loops[name];if(!a){a=new Audio(SFX_PATHS[name]);a.loop=true;a.preload='auto';this._loops[name]=a;}a.volume=Math.min(1,(vol||0.5)*this.vol);try{a.currentTime=0;}catch(e){}a.play().catch(function(){});}catch(e){}},
  stopLoop:function(name){try{var a=this._loops[name];if(a){a.pause();try{a.currentTime=0;}catch(e){}}}catch(e){}},
  play:function(name){try{var self=this;switch(name){
    case'swipe':self.playFile('swipe',0.7);break;
    case'alarm':self.playFile('alarm',0.8);break;
    case'btn_on':self.playFile('btn_on',0.6);break;
    case'btn_off':self.playFile('btn_off',0.6);break;
    case'check':self.playFile('check',0.8);break;
    case'radio':self.playFile('radio',0.5);break;
    case'reload':self.playFile('reload',0.7,3);break;
    case'rifle':self.playFile('rifle',0.7);break;
    case'news':self.playFile('news',0.5);break;
    case'mission':self.playFile('reload',0.7,3);break;
    case'gameover':self.playFile('rifle',0.8);setTimeout(function(){self.playFile('gameover_doom',0.6)},400);break;
    case'dialogue':self.playFile('dialogue',0.5);break;
    case'reward':self.playFile('reward',0.6);break;
    case'glitch':self.playFile('glitch',0.6);break;
    case'seal_btn':self.playFile('seal_btn',0.6);break;
    case'iso_door':self.playFile('iso_door',0.7);break;
    case'blaster':self.playFile('blaster',0.7);break;
    case'table_open':self.playFile('table_open',0.55);break;
    case'stat_up':self.tone(660,0.05,'triangle',0.05);setTimeout(function(){self.tone(990,0.06,'triangle',0.045)},55);break;
    case'stat_down':self.tone(440,0.06,'triangle',0.05);setTimeout(function(){self.tone(300,0.08,'triangle',0.045)},55);break;
    case'tab':self.tone(1300,0.03,'square',0.03);break;
    case'warn':self.tone(230,0.11,'square',0.06);setTimeout(function(){self.tone(230,0.11,'square',0.06)},150);break;
    case'fail':self.tone(320,0.09,'square',0.07);setTimeout(function(){self.tone(220,0.1,'square',0.065)},100);setTimeout(function(){self.tone(130,0.16,'sawtooth',0.06)},200);break;
  }}catch(e){}}
};

// ── 백그라운드 전환 처리 (안드로이드/TWA): 숨김 시 BGM 일시정지, 복귀 시 AudioContext resume + BGM 재개 ──
// 안드로이드는 백그라운드에서 AudioContext 를 suspend 하며, resume 없이는 복귀 후 SFX 가 영구 무음이 된다.
try{document.addEventListener('visibilitychange',function(){
  try{
    if(document.visibilityState==='hidden'){
      if(typeof BGM!=='undefined'&&BGM.tracks){
        if(BGM.current&&BGM.tracks[BGM.current]&&!BGM.tracks[BGM.current].paused){BGM.__bgPausedTrack=BGM.current;try{BGM.tracks[BGM.current].pause()}catch(e){}}
        if(BGM.bootAudio&&!BGM.bootAudio.paused){BGM.__bgPausedBoot=true;try{BGM.bootAudio.pause()}catch(e){}}
      }
    }else{
      if(SFX.ctx&&SFX.ctx.state==='suspended'){try{SFX.ctx.resume()}catch(e){}}
      if(typeof BGM!=='undefined'&&!BGM.muted){
        if(BGM.__bgPausedTrack&&BGM.tracks&&BGM.tracks[BGM.__bgPausedTrack]){try{BGM.tracks[BGM.__bgPausedTrack].play().catch(function(){})}catch(e){}}
        if(BGM.__bgPausedBoot&&BGM.bootAudio){try{BGM.bootAudio.play().catch(function(){})}catch(e){}}
      }
      if(typeof BGM!=='undefined'){BGM.__bgPausedTrack=null;BGM.__bgPausedBoot=false}
    }
  }catch(e){}
})}catch(e){}
