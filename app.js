// TERMINAL SESSION — app.js (App 컴포넌트, 글로벌 유틸은 app-init.js)
var tt=function(path,params,fallback){if(typeof t==='function'){var v=t(path,params);return(v&&v!==path)?v:(fallback||path)}return fallback||path};
var getLocale=function(){return (window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale())||'ko'};
// ── DEV 전용: 현장임무 직접 실행 런처 (URL ?dev=1 일 때만 노출). 일반 빌드/플레이어에겐 보이지 않음. ──
function DevMissionLauncher(p){
  var ids=Object.keys((typeof MISSIONS!=='undefined'&&MISSIONS)||{}).sort(function(a,b){
    var ga=a.indexOf('MI-')===0?1:0,gb=b.indexOf('MI-')===0?1:0;
    if(ga!==gb)return ga-gb;return a<b?-1:a>b?1:0;
  });
  var btn=h('button',{onClick:p.onToggle,style:{position:'fixed',left:10,bottom:10,zIndex:99999,font:'11px var(--font-ui)',padding:'6px 11px',cursor:'pointer',background:'rgba(8,18,16,.93)',color:'#39d98a',border:'1px solid rgba(57,217,138,.55)',borderRadius:3,letterSpacing:'.05em'}},p.open?'✕ DEV':'🔧 DEV·MISSION');
  if(!p.open)return btn;
  function row(id){
    var m=(MISSIONS&&MISSIONS[id])||{};var isInc=id.indexOf('MI-')===0;
    return h('button',{key:id,onClick:function(){p.onLaunch(id)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(10,22,20,.9)',color:isInc?'#e0b050':'#7fe0c0',border:'1px solid '+(isInc?'rgba(224,176,80,.4)':'rgba(127,224,192,.35)'),borderRadius:3}},h('span',{style:{opacity:.75,marginRight:8}},'['+id+']'),(m.title||''));
  }
  var fieldIds=ids.filter(function(id){return id.indexOf('MI-')!==0});
  var incIds=ids.filter(function(id){return id.indexOf('MI-')===0});
  function lbl(txt,col){return h('div',{style:{font:'10px var(--font-ui)',color:col,margin:'7px 0 2px',opacity:.7,letterSpacing:'.06em'}},txt);}
  var BRIEF_PRESETS=[{act:2,route:'',label:'ACT 2 진입'},{act:3,route:'A',label:'ACT 3 · A 안정화'},{act:3,route:'B',label:'ACT 3 · B 현장부족'},{act:3,route:'C',label:'ACT 3 · C 정보전'},{act:3,route:'D',label:'ACT 3 · D 악화'},{act:4,route:'A4_COMPLY',label:'ACT 4 · COMPLY'},{act:4,route:'A4_GREY',label:'ACT 4 · GREY'},{act:4,route:'A4_RESIST',label:'ACT 4 · RESIST'},{act:4,route:'A4_OBSERVER',label:'ACT 4 · OBSERVER'}];
  function briefRow(b){var col=b.act===2?'#39d98a':b.act===3?'#e6c030':'#ff6655';return h('button',{key:'bf'+b.act+b.route,onClick:function(){p.onLaunchBriefing&&p.onLaunchBriefing(b.act,b.route)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(10,22,20,.9)',color:col,border:'1px solid '+col+'55',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[A'+b.act+']'),b.label);}
  var endIds=(typeof ENDING_DEFS!=='undefined')?Object.keys(ENDING_DEFS):[];
  function endRow(eid){var def=(typeof ENDING_DEFS!=='undefined'&&ENDING_DEFS[eid])||{};return h('button',{key:'e'+eid,onClick:function(){p.onLaunchEnding&&p.onLaunchEnding(eid)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(22,12,12,.9)',color:'#ff8a6a',border:'1px solid rgba(255,138,106,.4)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'['+eid+']'),def.name||'');}
  var panel=h('div',{style:{position:'fixed',left:10,bottom:46,zIndex:99999,width:330,maxHeight:'72vh',overflowY:'auto',padding:'10px 12px',background:'rgba(6,14,13,.97)',border:'1px solid rgba(57,217,138,.5)',borderRadius:5,boxShadow:'0 6px 24px rgba(0,0,0,.6)'}},
    h('div',{style:{font:'10px var(--font-ui)',color:'#39d98a',letterSpacing:'.1em',marginBottom:4,opacity:.85}},'// DEV — 직접 실행 (완료 시 메뉴 복귀, 세이브 불변)'),
    p.onPreviewPanel?lbl('▓ 패널 미리보기 (UI 확인)','#8affc0'):null,
    p.onPreviewPanel?h('div',{style:{display:'flex',gap:6,margin:'2px 0 6px'}},[['research','연구'],['evidence','조사'],['facility','시설']].map(function(pp){return h('button',{key:'pv-'+pp[0],onClick:function(){p.onPreviewPanel(pp[0])},style:{flex:1,font:'11px var(--font-ui)',padding:'7px 4px',cursor:'pointer',background:'rgba(10,26,22,.9)',color:'#8affc0',border:'1px solid rgba(138,255,192,.45)',borderRadius:3}},pp[1])})):null,
    p.onPreviewOracleOv?h('button',{onClick:function(){p.onPreviewOracleOv()},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0 6px',cursor:'pointer',background:'rgba(14,10,26,.9)',color:'#b9a6ff',border:'1px solid rgba(185,166,255,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[FX]'),'ORACLE 개입 연출 미리보기'):null,
    p.onPreviewDayCut?h('button',{onClick:function(){p.onPreviewDayCut()},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0 6px',cursor:'pointer',background:'rgba(14,10,26,.9)',color:'#b9a6ff',border:'1px solid rgba(185,166,255,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[FX]'),'DAY 전환 컷 미리보기'):null,
    p.onPreviewCardFlash?h('button',{onClick:function(){p.onPreviewCardFlash()},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0 6px',cursor:'pointer',background:'rgba(14,10,26,.9)',color:'#b9a6ff',border:'1px solid rgba(185,166,255,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[FX]'),'카드 사진 플래시 미리보기'):null,
    (typeof openJournalMoodPreview==='function')?h('button',{onClick:function(){openJournalMoodPreview()},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0 6px',cursor:'pointer',background:'rgba(14,10,26,.9)',color:'#b9a6ff',border:'1px solid rgba(185,166,255,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[일지]'),'✎ 무드 코멘트 전체 프리뷰'):null,
    p.onPreviewMini?lbl('\u25a3 \ubbf8\ub2c8\uac8c\uc784 \uc5f0\uc2b5 (UI \ud655\uc778 \u00b7 \uc804\uccb4 \ud574\uae08)','#9bffd0'):null,
    p.onPreviewMini?h('button',{onClick:function(){p.onPreviewMini()},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0 6px',cursor:'pointer',background:'rgba(10,26,22,.9)',color:'#9bffd0',border:'1px solid rgba(155,255,208,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[MINI]'),'\ubbf8\ub2c8\uac8c\uc784 \uac00\uc774\ub4dc \uc5f4\uae30'):null,
    p.onLaunchSting&&typeof MISSION_CCTV!=='undefined'?lbl('▓ CCTV 트리거 스팅 (조우 직전)','#ff8c2b'):null,
    p.onLaunchSting&&typeof MISSION_CCTV!=='undefined'?Object.keys(MISSION_CCTV).map(function(mid){var ck=MISSION_CCTV[mid];var m=(MISSIONS&&MISSIONS[mid])||{};return h('button',{key:'sting-'+mid,onClick:function(){p.onLaunchSting(mid,ck)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(22,14,6,.9)',color:'#ff8c2b',border:'1px solid rgba(255,140,43,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'[CCTV]'),(m.codename||mid)+' → '+mid);}):null,
    p.onPreviewCctv&&typeof CCTV_CLIPS!=='undefined'?lbl('△ CCTV 클립 미리보기 (이미지 확인 · 미션 진입 안함)','#ffb020'):null,
    p.onPreviewCctv&&typeof CCTV_CLIPS!=='undefined'?Object.keys(CCTV_CLIPS).map(function(ck){var clip=CCTV_CLIPS[ck]||{};var base=((clip.img||clip.src||'')+'').split('/').pop().replace(/\?.*$/,'');return h('button',{key:'pcc-'+ck,onClick:function(){p.onPreviewCctv(ck)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'6px 9px',margin:'2px 0',cursor:'pointer',background:'rgba(26,18,6,.9)',color:'#ffb020',border:'1px solid rgba(255,176,32,.4)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:6}},'['+ck+']'),base);}):null,
    p.onLaunchTriggerCard&&typeof CARDS!=='undefined'?lbl('▓ 현장임무 트리거 카드 (실제 카드→미션 경로)','#7fd0ff'):null,
    p.onLaunchTriggerCard&&typeof CARDS!=='undefined'?CARDS.filter(function(c){return (c.left&&c.left.mission)||(c.right&&c.right.mission)}).map(function(c){var mid=(c.left&&c.left.mission)||(c.right&&c.right.mission);return h('button',{key:'trig-'+c.id,onClick:function(){p.onLaunchTriggerCard(c.id)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(6,18,26,.9)',color:'#7fd0ff',border:'1px solid rgba(127,208,255,.4)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:8}},'['+c.id+']'),'→ '+mid);}):null,
    p.onLaunchTriggerCard&&typeof CARDS!=='undefined'?lbl('▓ 이미지·CCTV 카드 (확인용 · ●=CCTV)','#c79bff'):null,
    p.onLaunchTriggerCard&&typeof CARDS!=='undefined'?(function(){var pat=(typeof window!=='undefined'&&window.TIU_P1_CARD_IMAGE_PATCHES)||{};var seen={};return CARDS.filter(function(c){if(!c||!c.id||seen[c.id])return false;if(!(c.cctv||c.img))return false;if(pat[c.id])return false;seen[c.id]=1;return true;}).sort(function(a,b){var av=a.cctv?0:1,bv=b.cctv?0:1;return av!==bv?av-bv:(a.id<b.id?-1:1);}).map(function(c){var cc=!!c.cctv;var s=(typeof c.msg==='string'?c.msg:'').replace(/\n/g,' ').slice(0,20);return h('button',{key:'imgc-'+c.id,onClick:function(){p.onLaunchTriggerCard(c.id)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(16,10,26,.9)',color:'#c79bff',border:'1px solid rgba(199,155,255,.4)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:6}},'['+c.id+']'),cc?h('span',{style:{color:'#ff5a5a',marginRight:5}},'●'):null,s);});})():null,
    p.onLaunchTimerCard&&typeof CARDS!=='undefined'?lbl('▓ 타이머 카드 (다회차 — 세션3 기준 강제 표시)','#ffcf4a'):null,
    p.onLaunchTimerCard&&typeof CARDS!=='undefined'?CARDS.filter(function(c){return c&&c.timer!=null}).map(function(c){var s=(typeof c.msg==='string'?c.msg:'').replace(/\n/g,' ').slice(0,22);return h('button',{key:'tmr-'+c.id,onClick:function(){p.onLaunchTimerCard(c.id)},style:{display:'block',width:'100%',textAlign:'left',font:'11px var(--font-ui)',padding:'7px 9px',margin:'3px 0',cursor:'pointer',background:'rgba(26,20,6,.9)',color:'#ffcf4a',border:'1px solid rgba(255,207,74,.45)',borderRadius:3}},h('span',{style:{opacity:.7,marginRight:6}},'['+c.id+']'),h('span',{style:{color:'#ff9a3a',marginRight:5}},'⏱'),s);}):null,
    p.onLaunchBriefing?lbl('▓ ACT 전환 브리핑','#9fb8ff'):null,p.onLaunchBriefing?BRIEF_PRESETS.map(briefRow):null,
    p.onLaunchEnding&&endIds.length?lbl('▓ 엔딩 / 게임오버','#ff8a6a'):null,p.onLaunchEnding?endIds.map(endRow):null,
    fieldIds.length?lbl('▓ 현장임무 (미니게임 포함)','#7fe0c0'):null,fieldIds.map(row),
    incIds.length?lbl('▓ 인시던트 (대응 결정)','#e0b050'):null,incIds.map(row)
  );
  return h(React.Fragment,null,btn,panel);
}
// 미니맵 상태 산출 — 돌발 기습(CT-30x) 조건 충족 시 'attack' 사전경보, 그 외 봉쇄 상태 기반
function computeMapEvent(stats, logs){
  logs = logs || [];
  if (stats.c <= 20) return 'attack';        // 봉쇄 임박 붕괴 — 게이지로 보이는 실질 위기
  // 기습 가능(휴면종 사전경보)은 상시 조건이라 빨간 'attack' 대신 은은한 'warn'으로 표시.
  // 실제 긴급 카드(CT-30x, alert/cctv)가 화면에 떠야 빨간 경고가 켜진다.
  if (typeof anyAmbushPending === 'function' && anyAmbushPending(stats, logs)) return 'warn';
  if (stats.c >= 85) return 'lockdown';
  return 'idle';
}
function App(launch){
  var _p=useState(launch&&launch.rejoin?'rejoining':'boot'),phase=_p[0],setPhase=_p[1];
  var _s=useState({c:50,r:65,t:50,o:40,day:1}),stats=_s[0],setStats=_s[1];
  var _g=useState(0),gi=_g[0],setGi=_g[1];
  var _ct=useState(0),ct=_ct[0],setCt=_ct[1];
  var _nh=useState([]),nh=_nh[0],setNh=_nh[1];
  var _gor=useState(''),gor=_gor[0],setGor=_gor[1];
  var _goSum=useState(null),goSummary=_goSum[0],setGoSummary=_goSum[1]; // 회차 요약 — clearGame 전에 캡처
  var _goday=useState(null),goDay=_goday[0],setGoDay=_goday[1];
  var _en=useState(null),endNarr=_en[0],setEndNarr=_en[1];
  var _eid=useState(null),endId=_eid[0],setEndId=_eid[1];
  var _eimg=useState(null),endImg=_eimg[0],setEndImg=_eimg[1]; // 엔딩 표시 이미지 오버라이드 (전원 생존 탈출 등)
  var _fp=useState(true),fp=_fp[0],setFp=_fp[1];
  var _dlg=useState(null),curDlg=_dlg[0],setCurDlg=_dlg[1];
  var _ud=useState([]),usedDlg=_ud[0],setUsedDlg=_ud[1];
  var _ue=useState([]),usedEvening=_ue[0],setUsedEvening=_ue[1];
  var _sa=useState([]),seenArchive=_sa[0],setSeenArchive=_sa[1];
  var _logs=useState(['LOG-001']),logs=_logs[0],setLogs=_logs[1];
  var _ends=useState([]),endings=_ends[0],setEndings=_ends[1];
  // Replay-only calls can be queued before passive effects finish on a fast resume.
  var _sess=useState(function(){return Save.getSessions()}),sessions=_sess[0],setSessions=_sess[1];
  var _ret=useState('game'),ret=_ret[0],setRet=_ret[1];
  var _cc=useState(CARDS[0]),curCard=_cc[0];
  // A card that was already being read on an older save stays open. A pending
  // order uses the existing scene checkpoint, including on a restored slot.
  var revealedClimax=useState(false);
  function setCurCard(card,restored){
    var viewed=false;
    if(restored&&card&&card.endTrigger){
      var pending=Save.readScene('lastOrder',restored.stats.day,restored.act);
      viewed=!(pending&&pending.card===card.id);
    }
    revealedClimax[1](viewed);
    currentCardRef.current=card;freshCardRef.current=!!card;_cc[1](card);
  }
  var _cm=useState(null),curMission=_cm[0],setCurMission=_cm[1];
  var _sting=useState(null),cctvSting=_sting[0],setCctvSting=_sting[1];
  var _dev=useState(false),showDevPanel=_dev[0],setShowDevPanel=_dev[1];
  var _devPanel=useState(null),devPanel=_devPanel[0],setDevPanel=_devPanel[1];
  var _dbf=useState(null),debugBriefing=_dbf[0],setDebugBriefing=_dbf[1];
  var _dgo=useState(false),debugGO=_dgo[0],setDebugGO=_dgo[1];
  var debugMissionRef=useRef(false);
  var stingPreviewRef=useRef(false);
  // freshCardRef: 아직 스와이프되지 않은 "다음 카드"가 curCard에 준비돼 있음을 표시.
  // 대화(랜덤/강제)가 끝나도 카드를 다시 뽑지 않고 이 버퍼 카드를 그대로 노출 → 연계 흐름 보존.
  var freshCardRef=useRef(false);
  var currentCardRef=useRef(null);
  // The free public web build may explicitly opt in to the developer launcher.
  var DEV=(function(){
    try{
      if(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)return false;
      if(window.TS_RELEASE){
        return window.TS_PUBLIC_WEB_DEBUG===true&&!window.TS_DEMO&&
          !(window.TIU_DEMO&&window.TIU_DEMO.enabled)&&new URLSearchParams(location.search).get('dev')==='1';
      }
      return /[?&]dev\b/.test(location.search);
    }catch(e){return false}
  })();
  var _tr=useState({haeun:50,doyun:50,sejin:50,jaehyuk:50,weber:20,foster:15,soyoung:40}),trust=_tr[0],setTrust=_tr[1];
  var _cq=useState([]),chainQueue=_cq[0],chainTail=useRef([]);
  function setChainQueue(queue){chainTail.current=queue;_cq[1](queue)}
  var _cd=useState({}),cooldowns=_cd[0],setCooldowns=_cd[1];
  var _rc=useState([]),recentCards=_rc[0],setRecentCards=_rc[1];
  var _pv=useState(null),preview=_pv[0],setPreview=_pv[1];
  var _toast=useState(''),toast=_toast[0],setToast=_toast[1];
  var _tt2=useState(''),toastType=_tt2[0],setToastType=_tt2[1];
  var toastDuration=function(ms){return Math.round((ms||2400)*1.35)};
  // 슬롯 전환 이전의 지연된 결과·연출이 새 회차의 화면을 바꾸지 않도록 한다.
  var playEpoch=useRef(0);
  function runLater(fn,ms){
    var epoch=playEpoch.current;
    return setTimeout(function(){if(epoch===playEpoch.current)fn()},ms);
  }
  var _toastTimer=useRef(null);
  var toastFade=useState(false);
  // The next choice invalidates delayed feedback, without cancelling gameplay timers.
  var decisionNo=useRef(0),noticeUntil=useRef(0);
  function forDecision(fn,ms){
    var serial=decisionNo.current;
    return runLater(function(){if(serial===decisionNo.current)fn()},ms);
  }
  function resetFeedback(){
    decisionNo.current++;noticeUntil.current=0;
    clearTimeout(_toastTimer.current);_toastTimer.current=null;
    setToast('');setToastType('');toastFade[1](false);
  }
  function clearToastAfter(ms){
    clearTimeout(_toastTimer.current);
    toastFade[1](false);
    _toastTimer.current=runLater(function(){
      toastFade[1](true);
      _toastTimer.current=runLater(function(){setToast('');_toastTimer.current=null},180);
    },toastDuration(ms));
  }
  // Keep a bonus, a new record and an achievement from replacing each other mid-sentence.
  function queueNotice(kind,text,ms,delay){
    var now=Date.now(),start=Math.max(now+delay,noticeUntil.current);
    noticeUntil.current=start+toastDuration(ms)+200;
    forDecision(function(){
      setToastType(kind);setToast(text);clearToastAfter(ms);
      if(kind==='achievement')SFX.play('check');
    },start-now);
  }
  function showDecision(text){
    if(!text)return;
    setToastType('decision');setToast(text);clearToastAfter(2400);
  }
  // 첫 회차 모멘트 가이드 힌트 — sessions==0 한정, 키당 1회, 어디에도 저장하지 않는다
  var _guideHints=useRef({});
  var fireGuideHint=function(key,msg){
    if(sessions>0)return;
    if(_guideHints.current[key])return;
    _guideHints.current[key]=true;
    setToastType('oracle');setToast(msg);clearToastAfter(4500);
  };
  var _act=useState(1),act=_act[0],setAct=_act[1];
  var _af=useState({prom_met:false,mission_done:false,chain_done:false,prom_mission:false,relationshipV2:true}),actFlags=_af[0],setActFlags=_af[1];
  var _tr2=useState(''),transRoute=_tr2[0],setTransRoute=_tr2[1];
  var _fac=useState({approved:[],pending:[],completed:[],proposed:[],rewardOff:[]}),facility=_fac[0],setFacility=_fac[1];
  // 시설 제안 1일 1회 가드 — FP-* 카드가 표시된 day를 기록, drawCard(app-init.js)가 같은 day 재제안을 차단.
  // (기존 facOfferedToday state는 선언만 있고 배선이 없던 죽은 가드라 window 마커로 대체)
  var _res=useState({}),research=_res[0],setResearch=_res[1];
  var _pb=useState(null),pendingBonus=_pb[0],setPendingBonus=_pb[1];
  var _cil=useState(false),cardInputLocked=_cil[0],setCardInputLocked=_cil[1];
  var cardInputLockedRef=useRef(false);var goingRef=useRef(false);
  var _cal=useState(-1),cAlertDay=_cal[0],setCAlertDay=_cal[1];
  var _a2r=useState(Save.get('ts_act2_reached',false)),act2Reached=_a2r[0],setAct2Reached=_a2r[1];
  // 신뢰도 변화는 플레이어에게 표시하지 않음 (GI처럼 숨김)
  var _ps=useState(null),prevStats=_ps[0],setPrevStats=_ps[1];
  function cardsPerDay(a){return a===1?4:a===2?5:a===3?6:7}
  var cpd=cardsPerDay(act);
  function finishedCardDay(game,pos){
    return !!(game&&game.ct>=cardsPerDay(game.act||1)&&!pos.card&&!pos.queue.length);
  }
  function restoreProposalDay(game,card){
    var day=game&&game.stats&&game.stats.day;
    var seen=day&&((card&&card.isFacilityProposal)||arrOr(Save.get('ts_journal',[]),[]).some(function(entry){
      return entry&&entry.t==='card'&&entry.day===day&&/^FP-FE-/.test(entry.id);
    }));
    window.__ts_facPropDay=seen?day:null;
  }
  var SESSION_SCOPED_LOGS={'LOG-EV-UNLOCK':true,'LOG-ACT1-SKIP':true,'LOG-ACT2':true,'LOG-ACT3':true,'LOG-ACT4':true};
  var isPersistentSessionLog=function(id){
    return id==='LOG-001'||id.indexOf('LOG-ARCHIVE-')===0||id.indexOf('LOG-ENDING-')===0||id.indexOf('META-')===0;
  };
  var resetSessionLogs=function(src){
    var base=Array.isArray(src)?src:['LOG-001'];
    var seen={},out=[];
    base.forEach(function(id){
      if(!id||!isPersistentSessionLog(id))return;
      if(!seen[id]){seen[id]=true;out.push(id)}
    });
    if(out.indexOf('LOG-001')<0)out.unshift('LOG-001');
    return out;
  };
  var lockCardInput=function(){cardInputLockedRef.current=true;setCardInputLocked(true)};
  var unlockCardInput=function(){cardInputLockedRef.current=false;setCardInputLocked(false)};
  var getUsedDialogueList=function(){
    var saved=(typeof Save!=='undefined'&&Save.getUsedDlg)?Save.getUsedDlg():null;
    return Array.isArray(saved)?saved.slice():(Array.isArray(usedDlg)?usedDlg.slice():[]);
  };
  var markDialogueUsed=function(idx){
    var base=getUsedDialogueList();
    if(idx>=0&&base.indexOf(idx)<0)base=base.concat([idx]);
    Save.saveUsedDlg(base);
    setUsedDlg(base);
    return base;
  };
  // 인트로(간부진 4인 소개) 대화를 '완료' 처리. 로그(LOG-INTRO-*)만 풀면 isIntrosDone은 true가 되지만
  // 일반 대화 풀이 미사용 인트로 대화를 가장 이른 대화로 보고 다시 띄운다(Act1 생략→Act2 직행 시 발생).
  // introsDone일 때만 인트로 대화 인덱스를 usedDlg에 넣어 재등장을 막는다. 스킵 직후 + 세이브 로드 마이그레이션 양쪽에서 호출.
  var markIntroDialoguesUsed=function(lg){
    if(typeof DIALOGUES==='undefined'||typeof isIntroDlgCheck!=='function'||typeof isIntrosDone!=='function')return false;
    if(!isIntrosDone(lg||[]))return false;
    var base=getUsedDialogueList();var changed=false;
    DIALOGUES.forEach(function(d,i){if(isIntroDlgCheck(d,i)&&base.indexOf(i)<0){base=base.concat([i]);changed=true;}});
    if(changed){Save.saveUsedDlg(base);setUsedDlg(base);}
    return changed;
  };
  useEffect(function(){if(phase!=='game'&&cardInputLockedRef.current)unlockCardInput()},[phase]);
  // curCard가 새 카드로 바뀌면 "스와이프 대기 중인 신선한 카드"로 표시 — 이후 대화가 끼어도 재드로우 없이 보존.
  // (nextCard·세이프가드·봉기실패·복원·DEV 주입 등 모든 setCurCard 경로를 일괄 커버)

  var uniqueFacilityIds=function(ids){
    var seen={},out=[];
    (Array.isArray(ids)?ids:[]).forEach(function(id){if(id&&!seen[id]){seen[id]=true;out.push(id)}});
    return out;
  };
  var normalizeFacilityState=function(fac){
    fac=fac||{};
    var completed=uniqueFacilityIds(fac.completed);
    var approved=uniqueFacilityIds(fac.approved).filter(function(id){return completed.indexOf(id)<0});
    var pending=uniqueFacilityIds(fac.pending).filter(function(id){return completed.indexOf(id)<0&&approved.indexOf(id)<0});
    var proposed=uniqueFacilityIds([].concat(fac.proposed||[],approved,pending,completed));
    // rewardOff: 완료 시설의 보상카드를 보상 풀에서 제외하도록 플레이어가 끈 목록. 완료된 시설만 의미가 있다.
    var rewardOff=uniqueFacilityIds(fac.rewardOff).filter(function(id){return completed.indexOf(id)>=0});
    return {approved:approved,pending:pending,completed:completed,proposed:proposed,rewardOff:rewardOff};
  };
  var facilityHasExpansion=function(fac,feId){
    var f=normalizeFacilityState(fac);
    return f.approved.indexOf(feId)>=0||f.pending.indexOf(feId)>=0||f.completed.indexOf(feId)>=0||f.proposed.indexOf(feId)>=0;
  };
  var registerFacilityExpansion=function(fac,feId,status){
    var next=normalizeFacilityState(fac);
    if(!feId||facilityHasExpansion(next,feId))return next;
    next.proposed.push(feId);
    if(status==='pending')next.pending.push(feId);
    else next.approved.push(feId);
    return next;
  };
  var completeFacilityExpansion=function(fac,feId){
    var next=normalizeFacilityState(fac);
    if(!feId||next.completed.indexOf(feId)>=0)return next;
    next.approved=next.approved.filter(function(id){return id!==feId});
    next.pending=next.pending.filter(function(id){return id!==feId});
    next.completed.push(feId);
    if(next.proposed.indexOf(feId)<0)next.proposed.push(feId);
    return normalizeFacilityState(next);
  };
  var shouldUseOracleLink=function(ph){
    return ph==='game'||ph==='news'||ph==='reward'||ph==='evening'||ph==='dialogue'||ph==='mission'||ph==='escape_game';
  };
  var deriveActFlags=function(prev,cardId,missionId,chainDone,dir){
    var next={prom_met:!!prev.prom_met,mission_done:!!prev.mission_done,chain_done:!!prev.chain_done,prom_mission:!!prev.prom_mission};
    if((cardId==='C-006'||cardId==='C-011')&&dir==='left')next.prom_met=true;
    if(prev.relationshipV2===true)next.relationshipV2=true;
    if(prev.duty)next.duty=prev.duty;
    if(prev.fieldNotes)next.fieldNotes=prev.fieldNotes;
    if(prev.fieldReview)next.fieldReview=prev.fieldReview;
    if(prev.sdac)next.sdac=prev.sdac;
    if(prev.eveningPending)next.eveningPending=prev.eveningPending;
    // Logistics and records duty have their own SDAC progression, separate from the original encounter flag.
    if(missionId&&!SDACOps.isMission(missionId))next.mission_done=true;
    if(missionId==='M-003'||missionId==='M-007')next.prom_mission=true;
    if(chainDone)next.chain_done=true;
    return next;
  };
  var persistGame=function(s,g,a,af,tr,cd,rc,curCt,cq,fac,pb,cm,ph){
    if(debugMissionRef.current)return; // DEV 검증 플로우(트리거 카드/미션 직접 실행)는 세이브 불변
    Save.saveGame(
      s,g,a,af,tr,
      cd||cooldowns,
      rc||recentCards,
      typeof curCt==='number'?curCt:ct,
      cq||chainTail.current,
      pb!==undefined?pb:pendingBonus,
      cm!==undefined?cm:curMission,
      ph!==undefined?ph:phase,
      freshCardRef.current?currentCardRef.current:null
    );
    if(fac)Save.saveFacility(fac);
  };
  var _showTerminal=useState(false),showTerminal=_showTerminal[0],setShowTerminal=_showTerminal[1];
  useEffect(function(){
    var root=document.getElementById('root');
    var cls='act-'+(act||1);
    if(root){
      var rootCls=cls;
      var textSize=Save.get('ts_fontSize','normal');
      if(textSize==='small'||textSize==='large')rootCls+=' fs-'+textSize;
      if(shouldUseOracleLink(phase)&&!showSettings&&!showFacility&&!showEvidence&&!showTerminal)rootCls+=' oracle-link-active';
      if(glitchLevel>0&&fxMode!=='off')rootCls+=' glitch-l'+glitchLevel;
      if(fxMode==='reduced')rootCls+=' fx-reduced';
      if(fxMode==='off')rootCls+=' fx-off';
      root.className=rootCls;
    }
    if(document.body){document.body.classList.remove('act-1','act-2','act-3','act-4');document.body.classList.add(cls)}
  },[act,phase,glitchLevel,fxMode,showSettings,showFacility,showEvidence,showTerminal]);
  useEffect(function(){
    var sl=Save.getLogs();if(sl){setLogs(sl);if(typeof window!=='undefined')window.__ts_liveLogs=sl.slice();}
    var se=Save.getEndings();if(se)setEndings(se);
    // 구버전(4~5인) trust 세이브는 신규 인물 초기값 위에 병합해 0 시작을 방지
    var st=Save.get('ts_trust',null);if(st)setTrust(Object.assign({haeun:50,doyun:50,sejin:50,jaehyuk:50,weber:20,foster:15,soyoung:40},st));
    var sud=Save.getUsedDlg();if(sud&&sud.length)setUsedDlg(sud);
    markIntroDialoguesUsed(sl); // 기존 Act1 생략 세이브 복구: introsDone인데 인트로 대화 미완료면 완료 처리(Act2 재등장 방지)
    var sue=Save.getUsedEvening();if(sue&&sue.length)setUsedEvening(sue);
    var ssa=Save.getSeenArchive();if(ssa&&ssa.length)setSeenArchive(ssa);
    var sf=Save.getFacility();if(sf){sf=normalizeFacilityState(sf);Save.saveFacility(sf);setFacility(sf)}
    var sr=Save.getResearch();if(sr&&typeof researchNormalize==='function'){sr=researchNormalize(sr);Save.saveResearch(sr);setResearch(sr)}
    var sg=Save.get('ts_game',null),savedPhase=Save.get('ts_resumePhase',''),savedScene=Save.get('ts_sceneCheckpoint',null);
    var resumePhase=savedResumePhase(sg,savedPhase,savedScene);
    if(resumePhase&&resumePhase!==savedPhase)Save.set('ts_resumePhase',resumePhase);
    var pendingNight=restoreTransitionEvening(sg,resumePhase,savedScene,sl);
    if(pendingNight!==sg){sg=pendingNight;Save.set('ts_game',sg)}
    if(sg&&sg.stats&&typeof ensureProgressLogsForGame==='function'){sl=ensureProgressLogsForGame(sl,sg);Save.saveLogs(sl);setLogs(sl);if(typeof window!=='undefined')window.__ts_liveLogs=sl.slice();}
    // DAY 2–3에도 미결정 프롤로그가 남는다. 날짜로 소비 여부를 추정하지 않는다.
    if(sg&&sg.stats&&sl){
      var pendingCard=sg.currentCard===undefined&&!arrOr(sg.chainQueue,[]).length?Save.get('ts_curCard',null):sg.currentCard;
      var onceLogs=migrateOnceShownLogs(sl,Save.get('ts_onceShown',[]),pendingCard,sg.chainQueue);
      if(onceLogs.length!==sl.length){
        sl=onceLogs;Save.saveLogs(sl);setLogs(sl);
        if(typeof window!=='undefined')window.__ts_liveLogs=sl.slice();
      }
    }
    if(sg&&sg.act){setAct(sg.act);if(sg.actFlags)setActFlags(sg.actFlags);if(typeof sg.transRoute==='string')setTransRoute(sg.transRoute);if(sg.cooldowns)setCooldowns(sg.cooldowns);if(sg.recentCards)setRecentCards(sg.recentCards);if(typeof sg.ct==='number')setCt(sg.ct)}
    else{sl=resetSessionLogs(sl||['LOG-001']);Save.saveLogs(sl);setLogs(sl);Save.del('ts_combos');Save.del('ts_evidence_used');setUsedDlg([]);Save.saveUsedDlg([]);setUsedEvening([]);Save.saveUsedEvening([])}
    // ═══ 세이브 복원: stats/gi 로드 (기존 누락 수정) ═══
    var initStats={c:50,r:65,t:50,o:40,day:1};
    var initGi=0;
    if(sg&&sg.stats){initStats=sg.stats;setStats(sg.stats);initGi=sg.gi||0;setGi(initGi)}
    if(sg&&sg.pendingBonus)setPendingBonus(sg.pendingBonus);
    var initAct=(sg&&sg.act)||1;
    var initCd=(sg&&sg.cooldowns)||{};
    var initRecent=(sg&&sg.recentCards)||[];
    var initRoute=(sg&&typeof sg.transRoute==='string')?sg.transRoute:'';
    loadActiveSpecs();
    if(sg&&sg.sessionDeck&&typeof setActiveSessionDeck==='function')setActiveSessionDeck(sg.sessionDeck);
    else if(typeof loadSessionDeck==='function')loadSessionDeck();
    var missionScene=sg&&sg.stats&&resumePhase==='mission'?Save.readScene('mission',sg.stats.day,initAct):null;
    var activeMission=(sg&&(Save.get('ts_activeMission',null)||(sg.phase==='mission'?sg.curMission:null)||(missionScene&&missionScene.id)))||null;
    if(activeMission&&typeof MISSIONS!=='undefined'&&MISSIONS[activeMission])setCurMission(activeMission);
    else if(activeMission)Save.del('ts_activeMission');
    var resume=recoverInterruptedCardDay(sg,resumePhase,activeMission,sl);
    var suspended=holdSceneQueue(sg,resume,activeMission);
    var pos=restoreCardPosition(sg,sl,null,suspended);
    restoreProposalDay(sg,pos.card);
    var first=pos.card||(!suspended&&!finishedCardDay(sg,pos)&&drawCard(initStats,initGi,sl||['LOG-001'],initCd,initRecent,initAct,initRoute,sf||{approved:[],pending:[],completed:[],proposed:[]}))||null;
    setChainQueue(pos.queue);setCurCard(first,pos.card&&sg&&sg.currentCard?sg:null);
    if(phase==='rejoining')setPhase(sg&&sg.stats?'resumeLatest':'menu');
  },[]);
  useEffect(function(){
    if(debugBriefing||debugMissionRef.current)return;
    // 새 게임/이어하기 확정 후에만. 대화 뒤에 이미 뽑힌 카드 또는 다음 체인 한 장을 우선한다.
    var next=phase==='game'?(chainQueue||[])[0]:
      phase!=='briefing'&&freshCardRef.current?curCard:null;
    return warmCardImages({phase:phase,act:act,day:stats.day,logs:logs,trust:trust,route:transRoute,
      decidingSkip:phase==='game'&&curCard&&curCard.id==='CA-001B',
      next:next,recent:recentCards,completed:facility.completed});
  },[phase,act,stats.day,curCard,chainQueue,logs,trust,transRoute,recentCards,facility,debugBriefing,playEpoch.current]);
  useEffect(function(){ if(typeof window!=='undefined')window.__ts_liveLogs=(logs||['LOG-001']).slice(); },[logs]);
  // 현재 표시 중인 카드 id를 저장 — 리로드/재개 시 동일 카드 복원용(once 카드 재등장 중복 방지). SYS-FALLBACK 등 비정형 카드는 제외.
  React.useLayoutEffect(function(){
    if(phase!=='game'||!curCard||!freshCardRef.current||goingRef.current||debugMissionRef.current)return;
    currentCardRef.current=curCard;
    Save.setCardPosition(curCard,chainTail.current,recentCards,'game');
    if(curCard.id!=='SYS-FALLBACK')Save.set('ts_curCard',curCard.id);
  },[curCard,chainQueue,recentCards,phase]);
  useEffect(function(){if(typeof BGM==='undefined')return;if(phase==='news'||phase==='reward'){if(BGM.started&&BGM.fadeVol)BGM.fadeVol(0.04,1400);}else if(phase==='evening'){if(BGM.started&&BGM.fadeVol)BGM.fadeVol(0.065,1400);}else if(phase==='game'){if(!BGM.started){BGM.currentAct=act;BGM.start();}else if(BGM.fadeVol&&BGM.current&&BGM.tracks[BGM.current]&&BGM.tracks[BGM.current].volume<BGM.vol-0.005){BGM.fadeVol(BGM.vol,1400);}}},[phase]);
  // 가이드 힌트 — phase 진입형 (첫 카드 / 첫 야간통신 / 첫 현장임무)
  useEffect(function(){
    if(phase==='game')fireGuideHint('h1',tt('guide.h1',null,'카드를 좌우로 살짝 끌면 어느 지표가 달라질지 보입니다.'));
    else if(phase==='evening')fireGuideHint('h3',tt('guide.h3',null,'야간 통신이 열렸습니다. 오늘은 한 명과 이야기할 수 있습니다.'));
    else if(phase==='mission'&&typeof getSeenMinigames==='function'&&getSeenMinigames().length>0)fireGuideHint('h4',tt('guide.h4',null,'주 메뉴의 미니게임 가이드에서 현장 임무를 연습할 수 있습니다.'));
  },[phase]);
  // 가이드 힌트 — 지표형 (과잉 봉쇄 접근). 저지표 회복 안내(h2)는 기존 경고와 중복이라 제거
  useEffect(function(){
    if(!stats)return;
    if(stats.c>=85)fireGuideHint('h5',tt('guide.h5',null,'경고. 봉쇄가 100에 도달하면 임무가 종료됩니다.'));
  },[stats]);
  var _bgmMuted=useState(false),bgmMuted=_bgmMuted[0],setBgmMuted=_bgmMuted[1];
  var _showSettings=useState(false),showSettings=_showSettings[0],setShowSettings=_showSettings[1];
  var _showFacility=useState(false),showFacility=_showFacility[0],setShowFacility=_showFacility[1];
  var _showResearch=useState(false),showResearch=_showResearch[0],setShowResearch=_showResearch[1];
  var _showEvidence=useState(false),showEvidence=_showEvidence[0],setShowEvidence=_showEvidence[1];
  // ── 안드로이드 백 버튼 (TWA): 백 = 즉시 종료 방지. 오버레이가 열려 있으면 닫고, 없으면 2초 내 재입력 시 종료 ──
  var backArmRef=useRef(0);
  useEffect(function(){try{if(!(window.Capacitor&&window.Capacitor.isNativePlatform()))history.pushState({ts:1},'')}catch(e){}},[]);
  useEffect(function(){
    var handleBack=function(){
      try{
        var zoom=document.querySelector('.ev-lightbox[open] .ev-image-close');
        if(zoom){zoom.click();backArmRef.current=0;return 'handled'}
        var closed=false;
        if(showDevPanel){setShowDevPanel(false);closed=true}
        else if(showTerminal){setShowTerminal(false);closed=true}
        else if(showSettings){setShowSettings(false);closed=true}
        else if(showEvidence){setShowEvidence(false);closed=true}
        else if(showResearch){setShowResearch(false);closed=true}
        else if(showFacility){setShowFacility(false);closed=true}
        if(closed){backArmRef.current=0;return 'handled'}
        if(phase==='archive'||phase==='logs'||phase==='endings'||phase==='achievements'||phase==='miniguide'){
          setPhase(ret||'menu');backArmRef.current=0;return 'handled';
        }
        var now=Date.now();
        if(backArmRef.current&&now-backArmRef.current<2000){backArmRef.current=0;return 'exit'}
        backArmRef.current=now;
        setToastType('');setToast(getLocale()==='en'?'Press back again to exit':'뒤로 버튼을 한 번 더 누르면 종료됩니다');clearToastAfter(2000);
      }catch(e){}
      return 'handled';
    };
    window.tsHandleBack=handleBack;
    var leaving=false;
    var onPop=function(){
      if(leaving)return;
      if(handleBack()==='exit'){
        leaving=true;
        window.removeEventListener('popstate',onPop);
        history.back();
      }else{history.pushState({ts:1},'')}
    };
    window.addEventListener('popstate',onPop);
    return function(){window.removeEventListener('popstate',onPop);if(window.tsHandleBack===handleBack)delete window.tsHandleBack};
  },[showSettings,showFacility,showResearch,showEvidence,showTerminal,showDevPanel,phase,ret]);
  var _orov=useState(null),orov=_orov[0],setOrov=_orov[1];var orovTimerRef=useRef(null); // ORACLE 개입 오버레이 (표시 전용)
  var orovEl=function(){return h('div',{className:'oracle-ov'+(fxMode==='reduced'?' oracle-ov--reduced':''),'aria-hidden':true},h('div',{className:'oracle-ov-box'},h('div',{className:'oracle-ov-t'},'[ORACLE OVERRIDE]'),h('div',{className:'oracle-ov-m'},orov)))};
  var previewOracleOv=function(){try{SFX.play('warn')}catch(e){}if(orovTimerRef.current)clearTimeout(orovTimerRef.current);setOrov('[ORACLE: 해당 명령은 승인되지 않았습니다 — 연출 프리뷰]');orovTimerRef.current=setTimeout(function(){setOrov(null)},1200)}; // DEV 프리뷰 (fxMode 무시하고 강제 표시)
  useEffect(function(){if(curCard&&curCard.isFacilityProposal&&stats&&typeof window!=='undefined')window.__ts_facPropDay=stats.day},[curCard]); // 시설 제안 1일 1회 마커
  var _daycut=useState(null),daycut=_daycut[0],setDaycut=_daycut[1];var prevDayRef=useRef(null);var daycutTimerRef=useRef(null); // DAY 전환 컷 (표시 전용)
  // 실플레이 진행(정확히 +1 증가)일 때만 발동 — 세이브 복원/클라우드 동기화로 day가 점프하는 경우와
  // 메뉴 화면에서는 미발동 (새로고침 직후 메뉴 위에 '업무 종료'가 뜨던 오발 방지).
  useEffect(function(){var d=stats&&stats.day;if(prevDayRef.current===null){prevDayRef.current=d;return}var prevD=prevDayRef.current;prevDayRef.current=d;if(typeof d==='number'&&typeof prevD==='number'&&d-prevD===1&&d>1&&fxMode!=='off'&&phase!=='menu'&&phase!=='boot'){setDaycut(d);if(daycutTimerRef.current)clearTimeout(daycutTimerRef.current);daycutTimerRef.current=setTimeout(function(){setDaycut(null)},8600)}},[stats&&stats.day]);
  var previewDayCut=function(){setDaycut(stats&&stats.day||12);if(daycutTimerRef.current)clearTimeout(daycutTimerRef.current);daycutTimerRef.current=setTimeout(function(){setDaycut(null)},8600)}; // DEV 프리뷰
  var _flashPrev=useState(null),flashPrev=_flashPrev[0],setFlashPrev=_flashPrev[1];var flashPrevTimer=useRef(null);var flashPrevIdx=useRef(0); // DEV 카드 플래시 프리뷰
  var previewCardFlash=function(){try{var list=(typeof CARDS!=='undefined'?CARDS:[]).filter(function(c){return c&&c.flashImg&&typeof IMG!=='undefined'&&IMG[c.flashImg]});if(!list.length)return;var c=list[flashPrevIdx.current%list.length];flashPrevIdx.current++;setFlashPrev({src:IMG[c.flashImg],id:c.id});if(flashPrevTimer.current)clearTimeout(flashPrevTimer.current);flashPrevTimer.current=setTimeout(function(){setFlashPrev(null)},2400)}catch(e){}};
  var flashPrevEl=function(){return h('div',{className:'card-flash card-flash--dev'+(fxMode==='reduced'?' card-flash--reduced':''),onClick:function(){if(flashPrevTimer.current)clearTimeout(flashPrevTimer.current);setFlashPrev(null)}},h('div',{className:'card-flash-img',style:{backgroundImage:'url('+flashPrev.src+')'}}),h('div',{className:'card-flash-devid'},'[DEV] '+flashPrev.id))};
  var _achievements=useState(function(){return Save.getAchievements()}),achievements=_achievements[0],setAchievements=_achievements[1];
  var _glitch=useState(0),glitchLevel=_glitch[0],setGlitchLevel=_glitch[1];
  var displayRecord=useState(null);
  var _fxMode=useState(function(){return Save.get('ts_fxMode','full')}),fxMode=_fxMode[0],setFxMode=_fxMode[1];
  useEffect(function(){var sv=Save.get('ts_volume',null);if(sv!==null&&typeof BGM!=='undefined')BGM.vol=sv/100;var sm=Save.get('ts_muted',null);if(sm===true&&typeof BGM!=='undefined'){BGM.muted=true;setBgmMuted(true)};if(sm===true&&typeof SFX!=='undefined')SFX.muted=true;var sfv=Save.get('ts_sfxVol',null);if(sfv!==null&&typeof SFX!=='undefined')SFX.vol=sfv/100},[]);
  useEffect(function(){var h2=function(e){if(e.key!=='Escape'||e.defaultPrevented||document.querySelector('.last-order-screen'))return;
    // 열린 .rlab 오버레이(연구/조사/시설)가 있으면 ESC로 먼저 닫는다(설정보다 우선) — 중복 발동 방지
    if(showTerminal){setShowTerminal(false);return}
    if(showResearch){setShowResearch(false);return}
    if(showEvidence){setShowEvidence(false);return}
    if(showFacility){setShowFacility(false);return}
    if(phase==='game'&&!showSettings)setShowSettings(true)};
    window.addEventListener('keydown',h2);return function(){window.removeEventListener('keydown',h2)}},[phase,showSettings,showFacility,showEvidence,showResearch,showTerminal]);
  var getLiveLogs=function(fallback){
    if(typeof window!=='undefined'&&Array.isArray(window.__ts_liveLogs))return window.__ts_liveLogs.slice();
    return Array.isArray(fallback)?fallback.slice():(Array.isArray(logs)?logs.slice():['LOG-001']);
  };
  var clearResumeCheckpoint=function(){
    ['ts_resumePhase','ts_pendingBriefing','ts_resumeHeadlines','ts_resumeRewards','ts_resumeDialogueIndex','ts_eveningLineState','ts_sceneCheckpoint'].forEach(function(k){Save.del(k)});
  };
  var tryUnlock=function(id){
    if(!id)return;
    var cur=getLiveLogs(logs);
    if(cur.indexOf(id)>=0)return;
    var n=cur.concat([id]);
    if(typeof window!=='undefined')window.__ts_liveLogs=n.slice();
    Save.saveLogs(n);
    setLogs(n);
    if(id.indexOf('LOG-')===0&&id.indexOf('LOG-INTRO-')!==0&&!SESSION_SCOPED_LOGS[id]&&!window.__ts_muteLogSfx){
      if(typeof SFX!=='undefined')SFX.play('alarm');
      // [ 기록 갱신 ] 토스트 — 알람음만으로는 기록 축적이 안 보임(스토리 표면화). 히든 로그는 은닉 유지,
      // 같은 결정이 유효할 때만 결과가 사라진 후에 표시한다.
      try{
        var _ld=(typeof ORACLE_LOGS!=='undefined')?ORACLE_LOGS.filter(function(l){return l.id===id})[0]:null;
        if(_ld&&!_ld.hidden&&_ld.title){
          try{Save.set('ts_lastLog',{id:id,day:(stats&&stats.day)||0})}catch(_se){} // DayCut 야간보고 '기록 갱신' 라인용 스탬프
          try{if(typeof Journal!=='undefined')Journal.push({t:'log',id:id,day:(stats&&stats.day)||0})}catch(_j2){}
          var _ov=(typeof getLocale==='function'&&getLocale()==='en'&&typeof tc==='function')?tc('oracleLogs',id,null):null;
          var _lt=(_ov&&_ov.title)||_ld.title;
          queueNotice('result',tt('app.logUnlocked',{title:_lt},'[ 기록 갱신 ] '+_lt),2200,3500);
        }
      }catch(e){}
    }
    if(typeof CHAINS!=='undefined'){
      Object.keys(CHAINS).forEach(function(k){
        var ch=CHAINS[k];
        if(ch&&ch.triggerLog===id&&Array.isArray(ch.cards)&&ch.cards.length>0){
          var cq=mergeCardTail(chainTail.current,ch.cards);
          setChainQueue(cq);
          // Keep the existing game state; unlocking a log may occur mid-transaction.
          if(!debugMissionRef.current)Save.setCardPosition(freshCardRef.current?currentCardRef.current:null,cq);
        }
      });
    }
  };
  var modTrust=function(char,delta){var prev=Object.assign({},trust,Save.get('ts_trust',null));var key={"\uc11c\ud558\uc740":"haeun","\uac15\ub3c4\uc724":"doyun","\uc724\uc138\uc9c4":"sejin","\uc784\uc7ac\ud601":"jaehyuk","\ub9c8\ub974\ucfe0\uc2a4 \ubca0\ubc84":"weber","\ub2c9 \ud3ec\uc2a4\ud130":"foster","\ubc15\uc18c\uc601":"soyoung",haeun:"haeun",doyun:"doyun",sejin:"sejin",jaehyuk:"jaehyuk",weber:"weber",foster:"foster",soyoung:"soyoung"}[char];if(!key)return;var next={};for(var k in prev)next[k]=prev[k];next[key]=Math.max(0,Math.min(100,(prev[key]||0)+delta));Save.set('ts_trust',next);
    setTrust(next)};
  var journalBond=function(ch,tone,dayArg){try{if(typeof Journal==='undefined'||!ch)return;var K={"서하은":"haeun","강도윤":"doyun","윤세진":"sejin","임재혁":"jaehyuk","박소영":"soyoung",haeun:"haeun",doyun:"doyun",sejin:"sejin",jaehyuk:"jaehyuk",soyoung:"soyoung"}[ch];if(!K)return;Journal.push({t:'bond',id:K,d:tone,day:(typeof dayArg==='number'?dayArg:((stats&&stats.day)||0)),act:act})}catch(_e){}};
  // checkLogs 래퍼: app-logic.js의 checkLogsAll 호출
  var checkLogs=function(s,g,cid,dc,di,dir){checkLogsAll(s,g,cid,dc,di,dir,logs,trust,tryUnlock)};
  var previewDelta=function(before,after){return{__delta:true,c:(after.c||0)-(before.c||0),r:(after.r||0)-(before.r||0),t:(after.t||0)-(before.t||0),o:(after.o||0)-(before.o||0)}};
  // A compromised operation is interrupted before the ordinary meter check.
  function uprisingDiscovered(nextLogs,ng){
    return typeof UPRISING_FAIL_CARD!=='undefined'&&nextLogs.indexOf('LOG-UPRISING-PHASE1')>=0&&
      nextLogs.indexOf('LOG-UPRISING-FAIL')<0&&nextLogs.indexOf('LOG-UPRISING-CLEAR')<0&&ng<=-40;
  }
  var getChoicePreviewDelta=function(card,dir){
    if(!card||!dir||!card[dir])return null;
    var ch=card[dir]||{},fx=ch.fx||{},ns=applyFx(stats,fx),ng=gi+(ch.g||0);
    if(!card.isFacilityProposal){
      if(ch.floor){['c','r','t','o'].forEach(function(k){if(ch.floor[k]!==undefined&&ns[k]<ch.floor[k]&&(!ch.floorCriticalOnly||ns[k]<=20))ns[k]=ch.floor[k]})}
      if(pendingBonus&&!isPersonnelFollowUp(card.id)){var pb=pendingBonus;ns.c=clamp(ns.c+(pb.c||0)*5);ns.r=clamp(ns.r+(pb.r||0)*5);ns.t=clamp(ns.t+(pb.t||0)*5);ns.o=clamp(ns.o+(pb.o||0)*5)}
      var tuned=(typeof applyChoiceBalanceTuning==='function')?applyChoiceBalanceTuning(stats,gi,ns,ng,card,ch,logs,act):null;
      if(tuned&&tuned.stats){ns=tuned.stats;if(typeof tuned.gi==='number')ng=tuned.gi}
    }
    var delta=previewDelta(stats,ns);
    if(ns.c>=100&&!ch.endTrigger&&!card.endTrigger&&card.id!=='CH-007-5'&&card.id!=='CA-001B')delta.sealWarning=true;
    // These are immediate order costs. No mission or return adjustment has happened yet.
    if((card.left&&card.left.mission)||(card.right&&card.right.mission)){
      delta.limit=FieldReview.orderLimit(stats,ns,uprisingDiscovered(logs,ng));
    }
    return delta;
  };
  var getRewardPreviewDelta=function(r){
    var ns=applyFx(stats,(r&&r.fx)||{});ns.c=Math.max(0,ns.c);ns.r=Math.max(0,ns.r);ns.t=Math.max(0,ns.t);ns.o=Math.max(0,ns.o);
    if(act===3){var reliefSupplied=logs.indexOf('LOG-RELIEF-SUPPLY')>=0;var act3ResourcePressure=gi<20&&transRoute!=='A4_COMPLY'&&!reliefSupplied;ns.c=Math.max(0,ns.c-5);ns.r=Math.max(0,ns.r-(act3ResourcePressure?5:0))}
    if(act===4){var loyalRelief=gi>=40||transRoute==='A4_COMPLY';ns.c=Math.max(0,ns.c-10);ns.r=Math.max(0,ns.r-(loyalRelief?5:10));ns.t=Math.max(0,ns.t-(loyalRelief?0:5))}
    var next={c:ns.c,r:ns.r,t:ns.t,o:ns.o,day:stats.day+1},nextGi=gi;
    var rewardTuned=(typeof applyRewardBalanceTuning==='function')?applyRewardBalanceTuning(stats,next,nextGi,r,act):null;
    if(rewardTuned&&rewardTuned.stats)next=rewardTuned.stats;
    return previewDelta(stats,next);
  };
  var doGO=function(reason,ns,ng,specialId,endImgKey,detail,missionResult){if(goingRef.current)return;goingRef.current=true;ns=ns||stats;BGM.stop();if(typeof Haptics!=='undefined')Haptics.fail();setGor(reason);setGoDay(ns.day||stats.day);setEndImg(endImgKey||null);var eid=specialId||null;var goLogs=getLiveLogs(logs);if(!eid){if(ns.c<=0)eid='C_c';else if(ns.c>=100)eid=(goLogs.indexOf('LOG-050')>=0&&goLogs.indexOf('LOG-082')>=0)?'C_cst':'C_cs';else if(ns.r<=0)eid='C_r';else if(ns.t<=0)eid='C_t';else if(ns.o<=0)eid='C_o';else if(ng>=60)eid='A'}if(eid&&ENDING_DEFS[eid]){
      var run=Object.assign({logs:goLogs,source:phase},detail||{});
      if(actFlags.sdac)run.sdac=actFlags.sdac;
      run.commandDay=ns.day||stats.day;
      run.commandOrder=CommandScenes.endingOrder(eid,Journal.read(),run.commandDay);
      endingEvidence(eid,run,ns,trust,missionResult);
      setEndNarr(Object.assign({},ENDING_DEFS[eid],{run:run}));
    }else setEndNarr(null);setEndId(eid);if(eid)Save.saveEnding(eid);Save.set('ts_lastEnding',eid||'');setEndings(Save.getEndings());setSessions(Save.incSession());setGoSummary({logs:unlockedOfficialLogs(goLogs).length+(actFlags.fieldReview?1:0),combos:(Save.get('ts_combos',[])||[]).length,gi:(typeof ng==='number'?ng:gi),day:(ns.day||stats.day)});Save.clearGame();
    // 엔딩 전환 연출 — 히든(F/B)은 글리치L3, 일반은 페이드아웃
    var goDelay=500;
    if((eid==='F'||eid==='B')&&fxMode!=='off'){triggerGlitch(3);goDelay=3800}
    else if(fxMode!=='off'){goDelay=1200;var fo=document.createElement('div');fo.style.cssText='position:fixed;inset:0;background:#000;opacity:0;z-index:999;transition:opacity 1s ease;pointer-events:none';document.body.appendChild(fo);requestAnimationFrame(function(){fo.style.opacity='1'});setTimeout(function(){if(fo.parentNode)fo.parentNode.removeChild(fo)},goDelay+500)}
    runLater(function(){
      // Close delayed decision/log notices before the final transmission starts.
      resetFeedback();
      setPhase('go');
      if(missionResult)setCurMission(null);
    },goDelay);
  };
  var tryDlg=function(logsOverride,prelude,receipt,introId){
    var lg=Array.isArray(logsOverride)?logsOverride:logs;
    var usedDialogueList=getUsedDialogueList();
    var dlgAvailable=function(d){
      if(d.char==='\uc11c\ud558\uc740'&&lg.indexOf('LOG-050')>=0)return false;
      if(d.char==='\uac15\ub3c4\uc724'&&(lg.indexOf('LOG-075')>=0||lg.indexOf('LOG-074-DONE')>=0))return false;
      if(d.logReq&&lg.indexOf(d.logReq)<0)return false;
      if(d.blockLogs&&d.blockLogs.some(function(id){return lg.indexOf(id)>=0}))return false;
      if(d.char==='윤세진'&&lg.indexOf('LOG-SEJIN-DEAD')>=0)return false; // 윤세진 사망 시 전 대화 차단
      if(d.char==='임재혁'&&lg.indexOf('LOG-IJ-DEFECT')>=0)return false; // 임재혁 전향 시 전 대화 차단
      if(d.actReq&&act<d.actReq)return false;
      if(d.trustReq&&!d.trustReq(trust))return false;
      if(d.condFn){try{if(!d.condFn({logs:lg,trust:trust,act:act,stats:stats}))return false}catch(e){}}
      return true;
    };
    var av=DIALOGUES.filter(function(d,i){if(usedDialogueList.indexOf(i)>=0)return false;if(!dlgAvailable(d))return false;var earlier=false;DIALOGUES.forEach(function(d2,j){if(j<i&&d2.char===d.char&&usedDialogueList.indexOf(j)<0&&dlgAvailable(d2))earlier=true});return!earlier});
    var beginDialogue=function(d){
      var idx=DIALOGUES.indexOf(d);
      Save.writeScene('dialogue',stats.day,act,{id:d.id||null,index:idx,prelude:prelude||null,receipt:receipt||null});
      setCurDlg(d);
      Save.set('ts_resumePhase','dialogue');Save.set('ts_resumeDialogueIndex',idx);
      setPhase('dialogue');
      return true;
    };
    if(!isIntrosDone(lg)){
      var introAv=av.filter(function(d){return isIntroDlgCheck(d,DIALOGUES.indexOf(d))});
      if(!introAv.length)return false;
      var requested=introId&&introAv.find(function(d){return d.id===introId});
      return beginDialogue(requested||pick(introAv));
    }
    // 박소영 합류 후 첫 대화 보장
    if(lg.indexOf('LOG-082')>=0&&lg.indexOf('LOG-INTRO-SY')<0){var syAv=av.filter(function(d){return d.char==='\ubc15\uc18c\uc601'});if(syAv.length>0)return beginDialogue(syAv[0])}
    if(introId==='dlg_soyoung_01')return false;
    var prob=0.35;if(av.length>0&&Math.random()<prob)return beginDialogue(pick(av));return false};
  var nextCard=function(s,g,lg,cq,curAct,cdOverride,rcOverride,trOverride,facOverride,welcomeCard){
    var a=curAct||act,base=rcOverride||recentCards,queue=cq||chainTail.current,recent=base,card;
    var liveLg=getLiveLogs(lg);
    queue=mergeCardTail(queue,pendingDirectStory(s,g,liveLg,cdOverride||cooldowns,a));
    queue=mergeCardTail(queue,SDACMail.dueCards(actFlags.sdac,s.day,a));
    queue=queue.filter(function(c){return !queuedCardConsumed(c,cdOverride||cooldowns,liveLg)});
    queue=queue.filter(function(c){return c.id!=='RH-06'||(a===3&&!(cdOverride||cooldowns)[c.id]&&liveLg.indexOf('ONCE-RH-06')<0&&c.cond(s,g,liveLg)&&c.req(s,g,liveLg))});
    var quietGuide=SDACOps.quietGuide(actFlags.sdac,s,g,liveLg,cdOverride||cooldowns,a);
    if(quietGuide)queue=mergeCardTail(queue,[quietGuide]);
    if(queue.length){card=queue[0];queue=queue.slice(1)}
    else{
      var demo=window.TIU_DEMO;
      if(demo&&demo.enabled&&s.day>=(demo.forceMissionDay||7)&&liveLg.indexOf('ONCE-C-096')<0&&typeof CARD_BY_ID!=='undefined')card=CARD_BY_ID['C-096'];
      if(!card)card=drawCard(s,g,liveLg,cdOverride||cooldowns,base,a,typeof trOverride==='string'?trOverride:transRoute,facOverride||facility,welcomeCard);
      if(!card)card={id:'SYS-FALLBACK',msg:tt('app.fallbackCardMsg',null,'[ORACLE: 데이터 스트림 일시 중단]\n\n통신 복구 대기 중...'),left:{label:tt('app.fallbackCardLeft',null,'대기'),fx:{},g:0},right:{label:tt('app.fallbackCardRight',null,'재접속 시도'),fx:{},g:0}};
      recent=base.concat([card.id]).slice(-60);setRecentCards(recent);
    }
    setChainQueue(queue);setCurCard(card);unlockCardInput();
    if(!debugMissionRef.current)Save.setCardPosition(card,queue,recent,'game');
  };
  // Act 전환 판정은 app-logic.js의 checkActTransitionLogic 단일 경로만 사용한다.
  var updateActFlags=function(cardId,missionId,chainDone,dir){
    var next=deriveActFlags(actFlags,cardId,missionId,chainDone,dir);
    if(cardId&&dir){
      next=SDAC.decided(next,cardId,sample,dir,stats.day);
      var sd=SDACOps.choose(next.sdac,curCard,dir,stats.day,getLiveLogs(logs));
      if(sd!==next.sdac)next=Object.assign({},next,{sdac:sd});
    }
    setActFlags(next);
    return next;
  };
  var showBriefing=function(newAct){
    if(typeof BGM!=='undefined'&&BGM.playAct)BGM.playAct(newAct);
    if(sessions>0)triggerGlitch(newAct>=3?3:2);
    setPhase('briefing');
  };
  var doBriefing=function(newAct,s,route,flagsOverride){
    if(typeof window!=='undefined'&&window.TS_DEMO&&newAct>=3){setPhase('demoend');return} // 데모 게이트: Act3 진입 관문에서 컷 (demo-flag.js)
    setAct(newAct);setTransRoute(route);
    if(newAct===2){tryUnlock('LOG-ACT2');Save.set('ts_act2_reached',true);setAct2Reached(true);}
    if(newAct===3)tryUnlock('LOG-ACT3');
    if(newAct===4)tryUnlock('LOG-ACT4');
    var statPenalty=newAct===4
      ?(route==='A4_COMPLY'?0:5)
      :(newAct===3?((route==='A'||route==='B'||route==='C')?5:10):(route==='A'?0:5));
    var bs=s;
    if(statPenalty>0){bs={c:Math.max(5,clamp(s.c-statPenalty)),r:Math.max(5,clamp(s.r-statPenalty)),t:Math.max(5,clamp(s.t-statPenalty)),o:Math.max(5,clamp(s.o-statPenalty)),day:s.day};setStats(bs)}
    Save.set('ts_resumePhase','briefing');Save.set('ts_pendingBriefing',{act:newAct,route:route});
    // Persist the same unconsumed tail that the ENTER handler will draw.
    persistGame(bs,gi,newAct,flagsOverride||actFlags,route,cooldowns,recentCards,0,chainTail.current,facility,pendingBonus,null,'briefing');
    showBriefing(newAct);
  };
  var _glitchTimer=useRef(null);
  var triggerGlitch=function(level){
    if(!level||level<=0)return;
    if(fxMode==='off')return;
    if(_glitchTimer.current)clearTimeout(_glitchTimer.current);
    var lvl=fxMode==='reduced'?Math.min(level,2):level;
    setGlitchLevel(lvl);
    var defaultDur=lvl===1?400:lvl===2?1500:3500;
    var dur=fxMode==='reduced'?Math.floor(defaultDur*0.5):defaultDur;
    _glitchTimer.current=setTimeout(function(){setGlitchLevel(0);_glitchTimer.current=null},dur);
  };
  var buildEvidenceFallbackDialogue=function(){
    var en=getLocale()==='en';
    // A mandatory unlock must remain available even if the technical officer has left.
    if(isOfficerAbsent('jaehyuk',Save.getLogs())){
      return {
        id:'DLG-EV-FORCE-ACT3',char:'ORACLE',role:en?'Terminal':'단말기',
        lines:[en?'The investigation table is available. Select access permissions.':'조사테이블 사용이 가능합니다. 접근 권한을 선택하십시오.'],
        choices:[
          {label:en?'Activate the investigation table':'조사테이블을 활성화해',reply:en?'Access granted.':'접근이 승인되었습니다.',fx:{},g:0,log:'LOG-EV-UNLOCK'},
          {label:en?'Open it with minimum privileges':'최소 권한으로만 열어두라',reply:en?'Read-only access granted.':'열람 권한이 부여되었습니다.',fx:{},g:0,log:'LOG-EV-UNLOCK'}
        ]
      };
    }
    var repeatSession=sessions>0;
    var enFirstLines=[
      'Commander, the investigation table is not online yet.',
      'If leads keep scattering from here, it will be difficult to preserve their sequence later.',
      'I will open the evidence analysis module with commander-only access for now.'
    ];
    var enRepeatLines=[
      'Commander, the investigation table should still be empty, but entries I never collected have already appeared.',
      'Some records were generated automatically before we attached a source. I do not know what process did this.',
      'I will open the evidence analysis module with commander-only access for now.'
    ];
    var koFirstLines=[
      '지휘관님. 조사테이블이 아직 열려 있지 않습니다.',
      '지금부터 단서가 흩어지기 시작하면 나중에 기록 순서를 맞추기 어렵습니다.',
      '일단 지휘관 전용 권한으로 증거 분석 모듈을 열어두겠습니다.'
    ];
    var koRepeatLines=[
      '지휘관님, 조사테이블은 아직 비어 있어야 하는데... 제가 수집하지 않은 항목들이 이미 생성돼 있습니다.',
      '출처를 붙이기 전에 자동으로 만들어진 로그가 있습니다. 어떤 프로세스가 이렇게 한 건지 모르겠습니다.',
      '일단 지휘관 전용 권한으로 증거 분석 모듈을 열어두겠습니다.'
    ];
    return {
      id:'DLG-EV-FORCE-ACT3',
      char:'\uc784\uc7ac\ud601',
      role:en?'Technical Officer':'\uae30\uc220\uad00',
      lines:en?(repeatSession?enRepeatLines:enFirstLines):(repeatSession?koRepeatLines:koFirstLines),
      choices:en?[
        {label:'Activate the investigation table',tag:'Analysis',reply:'Authorization confirmed. The evidence table is now available from the terminal.',fx:{},g:0,trust:3,log:'LOG-EV-UNLOCK'},
        {label:'Open it with minimum privileges',tag:'Cold',reply:'Understood. I will keep it to read-only analysis access.',fx:{},g:0,trust:1,log:'LOG-EV-UNLOCK'}
      ]:[
        {label:'\uc870\uc0ac\ud14c\uc774\ube14\uc744 \ud65c\uc131\ud654\ud574',tag:'\ubd84\uc11d',reply:'\uad8c\ud55c \ud655\uc778 \uc644\ub8cc. \uc774\uc81c \ub2e8\ub9d0\uae30\uc5d0\uc11c \uc99d\uac70 \ud14c\uc774\ube14\uc744 \uc0ac\uc6a9\ud560 \uc218 \uc788\uc2b5\ub2c8\ub2e4.',fx:{},g:0,trust:3,log:'LOG-EV-UNLOCK'},
        {label:'\ucd5c\uc18c \uad8c\ud55c\uc73c\ub85c\ub9cc \uc5f4\uc5b4\ub450\ub77c',tag:'\uc2e0\uc911',reply:'\uc54c\uaca0\uc2b5\ub2c8\ub2e4. \uc5f4\ub78c \ubc0f \uad50\ucc28 \ubd84\uc11d \uad8c\ud55c\ub9cc \ubd80\uc5ec\ud558\uaca0\uc2b5\ub2c8\ub2e4.',fx:{},g:0,trust:1,log:'LOG-EV-UNLOCK'}
      ]
    };
  };
  var shouldForceEvidenceUnlock=function(lg){
    return act>=3&&lg.indexOf('LOG-EV-UNLOCK')<0;
  };
  var triggerEvidenceUnlockDialogue=function(){
    var d=buildEvidenceFallbackDialogue();
    Save.writeScene('dialogue',stats.day,act,{id:d.id,index:-1});
    Save.set('ts_resumePhase','dialogue');Save.set('ts_resumeDialogueIndex',-1);
    setCurDlg(d);
    setPhase('dialogue');
  };
  useEffect(function(){
    if(phase!=='game')return;
    // 미션/스팅 발동 대기 중엔 강제 대화를 보류한다. 미션 트리거는 phase를 'game'에 둔 채
    // cctvSting 또는 400ms 타임아웃으로 'mission'에 진입하는데, 그 사이 logs 변동으로 이 효과가
    // 강제 대화를 띄우면 현장임무가 스킵된다(대화가 미션을 선점). 미션 종료 후 다시 강제된다.
    if(cctvSting||curMission)return;
    // 체인(CH-*) 진행 중엔 강제 대화를 보류한다 — 체인 카드 사이 logs 변동으로 발화되면
    // 남은 체인 카드가 드롭/스킵된다. 체인 종료 후 다음 게임 비트에서 정상 발화된다.
    if(goingRef.current||!freshCardRef.current||cardInputLockedRef.current||isPendingStoryCard(curCard)||chainTail.current.length)return;
    var lg=getLiveLogs(logs);
    if(shouldForceEvidenceUnlock(lg))triggerEvidenceUnlockDialogue();
  },[phase,act,logs,cctvSting,curMission,curCard,chainQueue]);
  var dutyEdition=phase==='game'?FirstDuty.edition(curCard,stats,act,actFlags,logs,cooldowns):null;
  var sample=phase==='game'?SDAC.eligible({card:curCard,act:act,duty:actFlags.duty,dutyEdition:dutyEdition,logs:logs}):null;
  function reviewReport(){
    var sd=actFlags.sdac;
    if(phase!=='game'||cardInputLocked||!curCard||curCard.id!=='GOV-ORC-02'||!SDAC.review(sd,logs)||sd.reviewed)return;
    commitScene(function(){
      var flags=Object.assign({},actFlags,{sdac:Object.assign({},sd,{reviewed:true})});
      setActFlags(flags);
      persistGame(stats,gi,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility);
    });
  }
  function mailAvailable(){
    return (phase==='evening'||phase==='game'&&!cardInputLockedRef.current)&&!showEvidence&&!showFacility&&!showResearch&&!showSettings&&!debugMissionRef.current;
  }
  function commandState(){
    var saved=Save.get('ts_game',null),savedPhase=phase==='logs'?'game':phase;
    // Multiple rapid clicks see the last committed correspondence and GI.
    if(saved&&saved.stats&&saved.stats.day===stats.day&&saved.act===act&&saved.phase===savedPhase&&saved.actFlags)
      return {flags:saved.actFlags,gi:Number.isFinite(saved.gi)?saved.gi:gi};
    return {flags:actFlags,gi:gi};
  }
  function applyMailEffects(effects,day){
    effects.forEach(function(ef){if(ef.delta){modTrust(ef.key,ef.delta);journalBond(ef.key,ef.delta<0?'cold':'warm',day);}});
  }
  function fileReport(day,key,to,reason){
    var today=SDACMail.currentDay(stats,phase);
    if(!showTerminal||!mailAvailable()||today<day||phase==='game'&&today===day)return false;
    return commitScene(function(){
      var current=commandState();
      var filed=SDAC.file(current.flags.sdac,day,key,to,getLiveLogs(logs),Save.get('ts_trust',trust),stats,today,reason);
      if(!filed)return false;
      var flags=Object.assign({},current.flags,{sdac:filed.state}),ng=current.gi+filed.delta;
      setActFlags(flags);setGi(ng);
      persistGame(stats,ng,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility,undefined,null,phase);
      return true;
    });
  }
  function rememberEvening(flags,s,g,a,liveLogs,fac){
    var previous=flags.eveningPending||{};
    var pending=EveningStory.collect({day:s.day,act:a,logs:liveLogs,trust:Save.get('ts_trust',trust),
      facility:fac,gi:g,sessions:sessions,usedEvening:Save.getUsedEvening(),pendingEvening:previous});
    return pending===previous?flags:Object.assign({},flags,{eveningPending:pending});
  }
  function sdacDispatchContext(s){
    var deck=typeof getActiveSessionDeck==='function'?getActiveSessionDeck():null;
    return {seed:deck&&deck.seed,stats:s,route:transRoute};
  }
  function actOnSDACIncoming(id,action,value,reason){
    if(!showTerminal||!mailAvailable())return false;
    return commitScene(function(){
      var current=commandState(),day=SDACMail.currentDay(stats,phase),logsNow=getLiveLogs(logs);
      var tr=Save.get('ts_trust',trust),sd=current.flags.sdac,effects=[],next;
      if(action==='share')sd=SDACMail.share(sd,id,value,day,act,logsNow,tr);
      if(action==='hold')sd=SDACMail.hold(sd,id,day);
      if(action==='reply')sd=SDACOps.replyIncoming(sd,id,day,value,reason);
      if(action==='discuss')next=SDACMail.discuss(sd,id,value.officer,value.choice,day,act,logsNow,tr);
      if(action==='gap')next=SDACMail.resolveGap(sd,id,value,day,act,logsNow,tr);
      if(next){sd=next.state;effects=next.effects;}
      if(sd===current.flags.sdac)return false;
      var flags=Object.assign({},current.flags,{sdac:sd});
      setActFlags(flags);
      applyMailEffects(effects,day);
      persistGame(stats,current.gi,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility,undefined,null,phase);
      return true;
    });
  }
  function readSDACIncoming(id){
    var direct=showTerminal&&mailAvailable();
    var inGameLog=phase==='logs'&&ret==='game'&&!!Save.get('ts_game',null);
    if(!direct&&!inGameLog)return false;
    var day=SDACMail.currentDay(stats,phase);
    return commitScene(function(){
      var current=commandState(),record=SDACMail.rowByKey(current.flags.sdac,id);
      if(!record||record.day>day)return false;
      if(record.readDay)return true;
      var sd=SDACOps.readIncoming(current.flags.sdac,id,day);
      if(sd===current.flags.sdac)return false;
      var flags=Object.assign({},current.flags,{sdac:sd});
      setActFlags(flags);
      persistGame(stats,current.gi,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility,undefined,null,phase==='evening'?'evening':'game');
      return true;
    });
  }
  // Refresh session-scoped correspondence once per state change, including older saves.
  useEffect(function(){
    if((phase!=='evening'&&phase!=='game')||debugMissionRef.current||chkGameOver(stats))return;
    commitScene(function(){
      var current=commandState(),live=getLiveLogs(logs),today=SDACMail.currentDay(stats,phase);
      var flags=phase==='evening'?rememberEvening(current.flags,stats,current.gi,act,live,facility):current.flags;
      var sd=phase==='evening'?SDACOps.receiveEvening(flags.sdac,today,act,live,cooldowns,Journal.read(),sdacDispatchContext(stats)):flags.sdac;
      var refreshed=SDACMail.refresh(sd,today,act,live,Save.get('ts_trust',trust));
      sd=refreshed.state;
      if(sd!==flags.sdac)flags=Object.assign({},flags,{sdac:sd});
      if(flags===current.flags)return;
      setActFlags(flags);
      applyMailEffects(refreshed.effects,today);
      persistGame(stats,current.gi,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility,undefined,null,phase);
    });
  },[phase,stats.day,act,actFlags.sdac,actFlags.eveningPending,logs,cooldowns,trust,gi,facility,sessions,usedEvening]);
  var closeCardDay=function(s,g,lg,delay,cdOverride,facOverride){
    // Every way into settlement must check newly due reports, including those unlocked
    // by dialogue or a mission. Use the just-committed cooldowns when ending a card.
    var cd=cdOverride||cooldowns,liveLg=getLiveLogs(lg);
    var queue=mergeCardTail(chainTail.current,pendingDirectStory(s,g,liveLg,cd,act)).filter(function(c){return !queuedCardConsumed(c,cd,liveLg)});
    queue=mergeCardTail(queue,SDACMail.dueCards(actFlags.sdac,s.day,act)).filter(function(c){return !queuedCardConsumed(c,cd,liveLg)});
    if(queue.length){nextCard(s,g,liveLg,queue,act,cd,recentCards,transRoute,facOverride);setPhase('game');return}
    if(chainTail.current.length)setChainQueue([]);
    SFX.play('news');
    var headlines=genNewsHeadlines(s,g,liveLg);
    setNh(headlines);Save.set('ts_resumePhase','news');Save.set('ts_resumeHeadlines',headlines);
    if(!debugMissionRef.current){Save.setCardPosition(null,[],null,'news');Save.del('ts_curCard')}
    function showNews(){setCurCard(null);setPhase('news')}
    if(delay)runLater(showNews,delay);else showNews();
  };
  var swipe=function(dir){
    if(goingRef.current||cardInputLockedRef.current||phase!=='game'||!curCard||showTerminal)return;
    // 선택과 그 결과로 확정된 카드·대화·임무를 하나의 복구 단위로 남긴다.
    playTab.decide(function(){resolveSwipe(dir)});
  };
  var resolveSwipe=function(dir){
    lockCardInput();
    freshCardRef.current=false; // 현재 카드 소비 시작 — 다음 카드는 새로 결정된다
    SFX.play('swipe');resetFeedback();
    if(typeof Haptics!=='undefined')Haptics.swipe();
    var dutyScene=OfficerContinuity.key(curCard.id,logs),labStage=researchOrderStage(curCard.id,research);
    try{if(typeof Journal!=='undefined')Journal.push({t:'card',dutyScene:dutyScene,labStage:labStage,id:curCard.id,d:dir,day:stats.day,act:act,field:curCard.field,r:transRoute||'',mailFollowup:curCard.mailFollowup,mailGrade:curCard.mailGrade,mailKind:curCard.mailKind,
      command:CommandScenes.capture(actFlags.sdac,curCard.id,stats.day,logs),edition:dutyEdition||sample||(actFlags.duty&&curCard.id==='C-198'?curCard.id:(LateCrisis.card(curCard.id,act,false)?LateCrisis.edition:curCard.choiceEdition))})}catch(_j1){} // 지휘관 일지 수집
    var pendingBonusForSave=pendingBonus||null;
    // 카드 글리치 트리거 — 스와이프 시작 시점에 발동 (글리치 연출은 2회차부터)
    if(curCard&&curCard.glitch&&sessions>0)triggerGlitch(curCard.glitch);
    if(curCard.isFacilityProposal){
      var feId=curCard.feId;
      var fpChoice=dir==='left'?curCard.left:curCard.right;
      var fpStats=applyFx(stats,(fpChoice&&fpChoice.fx)||{}),fpGi=gi+((fpChoice&&fpChoice.g)||0);
      setStats(fpStats);setGi(fpGi);
      var fpFacility=registerFacilityExpansion(facility,feId,dir==='right'?'approved':'pending');
      setFacility(fpFacility);Save.saveFacility(fpFacility);
      showDecision(getResultText(curCard.id,dir,{card:curCard}));
      var nct=ct+1;setCt(nct);
      persistGame(fpStats,fpGi,act,actFlags,transRoute,cooldowns,recentCards,nct,chainTail.current,fpFacility);
      if(chainTail.current.length){nextCard(fpStats,fpGi,logs,chainTail.current,act,cooldowns,recentCards,transRoute,fpFacility)}
      else if(nct>=cpd){closeCardDay(fpStats,fpGi,logs,400,cooldowns,fpFacility)}
      else{nextCard(fpStats,fpGi,logs,chainTail.current,act,cooldowns,recentCards,transRoute,fpFacility)}
      return;
    }
    var ch=dir==='left'?curCard.left:curCard.right;
    var personnel=isPersonnelFollowUp(curCard.id);
    // A displayed BUILD 528 maintenance sheet is still a valid order.
    // Before Day 25 it cannot confirm a floor that has yet to be discovered.
    if(curCard.id==='A3-B3-LINE-02'&&stats.day<25)ch=Object.assign({},ch,{log:'LOG-B3-LINEAGE-02'});
    var fx=ch.fx||{};
    var ns=applyFx(stats,fx),ng=gi+(ch.g||0);
    if(ch.floor){['c','r','t','o'].forEach(function(k){if(ch.floor[k]!==undefined&&ns[k]<ch.floor[k]&&(!ch.floorCriticalOnly||ns[k]<=20))ns[k]=ch.floor[k]})}
    try{var _net=(ns.c+ns.r+ns.t+ns.o)-(stats.c+stats.r+stats.t+stats.o);if(Math.abs(_net)>=3){var _stx=_net>0?'stat_up':'stat_down';runLater(function(){SFX.play(_stx)},170)}}catch(e){}
    if(pendingBonus&&!personnel){var pb=pendingBonus;ns.c=clamp(ns.c+(pb.c||0)*5);ns.r=clamp(ns.r+(pb.r||0)*5);ns.t=clamp(ns.t+(pb.t||0)*5);ns.o=clamp(ns.o+(pb.o||0)*5);var pbMsg=(getLocale()==='en'&&pb.msgEn)?pb.msgEn:pb.msg;pendingBonusForSave=null;setPendingBonus(null);queueNotice('',pbMsg,2400,3500)}
    var tuned=(typeof applyChoiceBalanceTuning==='function')?applyChoiceBalanceTuning(stats,gi,ns,ng,curCard,ch,logs,act):null;
    if(tuned&&tuned.stats){ns=tuned.stats;if(typeof tuned.gi==='number')ng=tuned.gi}
    var _prevStats={c:stats.c,r:stats.r,t:stats.t,o:stats.o};
    setStats(ns);setGi(ng);
    runLater(function(){showDeltaFloats(_prevStats,ns)},80);
    var ncd={};for(var k in cooldowns)ncd[k]=cooldowns[k];if(curCard.id)ncd[curCard.id]=stats.day;if(curCard.tag)ncd[curCard.tag]=stats.day;setCooldowns(ncd)
    checkLogs(ns,ng,curCard.id,null,null,dir);
    if(ch.log){if(Array.isArray(ch.log))ch.log.forEach(function(l){tryUnlock(l)});else tryUnlock(ch.log)}
    if(ch.automation==='on')tryUnlock('LOG-AUTO-ON');
    else if(ch.automation==='off')tryUnlock('LOG-AUTO-OFF');
    if(curCard.once)tryUnlock('ONCE-'+curCard.id);
    var nextLogs=getLiveLogs(logs);
    // CA-OBS-PROTO has ordinary visible fx, plus this one-time hidden approval log/glitch branch.
    if(curCard.id==='CA-OBS-PROTO'){try{localStorage.setItem('ts_observer_proto','seen')}catch(e){}if(dir==='left'){tryUnlock('LOG-OBSERVER-APPROVED')}SFX.play('glitch');forDecision(function(){setToastType('alert');setToast(tt('app.observerError',null,'[ORACLE: 시스템 에러 — ERR:0x8F2A UNHANDLED EXCEPTION]'));clearToastAfter(3200)},500)}
    var rwdKey=curCard.id+'-'+dir;if(typeof RECON_TRIGGERS!=='undefined'&&RECON_TRIGGERS[rwdKey])tryUnlock(RECON_TRIGGERS[rwdKey]);if(typeof REFUSAL_BONUSES!=='undefined'&&REFUSAL_BONUSES[rwdKey]){pendingBonusForSave=REFUSAL_BONUSES[rwdKey];setPendingBonus(pendingBonusForSave)}
    var isChainDone=curCard.id.indexOf('CH-')===0&&!hasNonPersonnelCard(chainTail.current);
    var nextActFlags=updateActFlags(curCard.id,ch.mission?ch.mission:null,isChainDone,dir);

    var facilityForNext=facility;
    var expansionNotice=null;
    if(ch.fePropose){var fpId=ch.fePropose;if(!facilityHasExpansion(facility,fpId)){facilityForNext=registerFacilityExpansion(facility,fpId,'approved');setFacility(facilityForNext);Save.saveFacility(facilityForNext);expansionNotice=tt('app.facilityRegistered',null,'보상으로 시설 공사를 선택할 수 있습니다.')}}
    var isDanger=ns.c<=25||ns.r<=25||ns.t<=25||ns.o<=25;BGM.setDanger(isDanger);
    var nct=personnel?ct:ct+1;setCt(nct);
    var bond=actFlags.relationshipV2&&cardTrustEffect(curCard.id,dir,nextLogs,cooldowns);
    if(bond){
      modTrust(bond.key,bond.delta);
      journalBond(bond.key,bond.delta<0?'cold':'warm');
    }
    persistGame(ns,ng,act,nextActFlags,transRoute,ncd,recentCards,nct,chainTail.current,facilityForNext,pendingBonusForSave);
    // endTrigger: 루트 클라이맥스 카드 → 해당 엔딩 강제 발동 (게임오버 체크 우선)
    var et=ch.endTrigger||curCard.endTrigger;
    if(et&&ENDING_DEFS&&ENDING_DEFS[et]){SFX.play('gameover');doGO(ENDING_DEFS[et].name,ns,ng,et,null,{direct:true,cardId:curCard.id,dir:dir});return}
    // CH-007-3: 낙오 판정 (trust 기반 roll → ACCOMP-* 로그 부여, 체인 흐름은 계속)
    if(curCard.id==='CH-007-3'&&typeof window.resolveAccomp==='function'){var _acc=window.resolveAccomp(trust);_acc.accomp.forEach(function(a){tryUnlock(a.log)});if(_acc.loss.length>0){forDecision(function(){setToastType('');setToast(tt('app.companionsLost',{names:_acc.loss.map(function(l){return l.name}).join(', ')},'[이번 작전에 함께하지 못한 동료: '+_acc.loss.map(function(l){return l.name}).join(', ')+']'));clearToastAfter(3800)},800)}else{forDecision(function(){setToastType('');setToast(tt('app.companionsAll',null,'[간부진 전원 동행 확정]'));clearToastAfter(2800)},800)}}
    // CH-007-5: 탈출 미니게임 진입 (iframe 연동) — 결과는 postMessage로 수신
    if(curCard.id==='CH-007-5'){Save.del('ts_escapeCheckpoint');Save.set('ts_resumePhase','escape_game');persistGame(ns,ng,act,nextActFlags,transRoute,ncd,recentCards,nct,chainTail.current,facilityForNext,pendingBonusForSave);setPhase('escape_game');return}
    // CA-001B right: 2회차+ ORACLE 적응기간 생략 — Act 2 직행
    if(curCard.id==='CA-001B'&&dir==='right'){
      tryUnlock('LOG-ACT1-SKIP');
      ['LOG-INTRO-SH','LOG-INTRO-KD','LOG-INTRO-YS','LOG-INTRO-IJ'].forEach(function(id){tryUnlock(id)});
      markIntroDialoguesUsed(getLiveLogs(logs)); // 간부진 소개 대화도 완료 처리 → Act2에서 재등장 방지
      tryUnlock('LOG-ACT2');Save.set('ts_act2_reached',true);setAct2Reached(true);
      var skipStats={c:ns.c,r:ns.r,t:ns.t,o:ns.o,day:5};
      var skipFlags=deriveActFlags(nextActFlags,null,null,false);
      skipFlags.act1_skipped=true;
      setStats(skipStats);setActFlags(skipFlags);setAct(2);setTransRoute('A');
      Save.set('ts_resumePhase','briefing');Save.set('ts_pendingBriefing',{act:2,route:'A'});
      // 연속 진행과 같은 지휘 횟수·GI를 한 번만 저장한다. 이전 렌더의 값으로 덮어쓰지 않는다.
      persistGame(skipStats,ng,2,skipFlags,'A',ncd,recentCards,nct,[],facilityForNext,pendingBonusForSave,null,'briefing');
      showBriefing(2);
      return;
    }
    // ═══ 폐쇄회로 발각 체크: PHASE1 이후 GI ≤ -40이면 ORACLE 감지 ═══
    if(uprisingDiscovered(nextLogs,ng)){
      tryUnlock('LOG-UPRISING-FAIL');
      SFX.play('glitch');
      setCurCard(UPRISING_FAIL_CARD);unlockCardInput();if(!debugMissionRef.current)Save.setCardPosition(UPRISING_FAIL_CARD,chainTail.current,recentCards);
      return;
    }
    if(ns.c>=100){var goC=chkGameOver(ns);if(goC){SFX.play('gameover');doGO(goC,ns,ng);return}}
    // 비상 보급은 먼저 처리하되 이미 비용을 낸 출동·연쇄는 그 다음에 한 번만 연다.
    // deriveActFlags는 heldOrder를 넘기지 않는다. 보급이 연이어 뜰 때만 다시 보관한다.
    var held=actFlags.heldOrder,orderCard=curCard,orderDir=dir;
    if(held&&held.guard===curCard.id&&(curCard.id==='RH-SAFE-01'||curCard.id==='ORC-LOYAL-SAFE-01')&&
       held.day===stats.day&&typeof held.card==='string'&&cooldowns[held.card]===stats.day&&
       (held.dir==='left'||held.dir==='right')){
      var source=getDefinedCard(held.card);
      if(source&&source[held.dir]){orderCard=source;orderDir=held.dir}
    }
    var mission=orderCard[orderDir].mission;
    // Only a new dispatch can defer containment. Older missions and held orders paid it up front.
    // A supply interruption keeps the original order until launch. deriveActFlags clears it on return.
    var deferred=orderCard===curCard?
      (orderCard[orderDir].returnC?{card:orderCard.id,dir:orderDir,day:stats.day}:null):actFlags.fieldReturn;
    if(deferred&&mission){
      nextActFlags=Object.assign({},nextActFlags,{fieldReturn:deferred});
      setActFlags(nextActFlags);
    }
    var triggerKey=orderCard.id+'-'+orderDir,chain=null;
    Object.keys(CHAINS).forEach(function(k){if(CHAINS[k].trigger===triggerKey)chain=CHAINS[k]});
    var _MUT_OBS2DEC={'C-091':'C-096','C-092':'C-097','C-093':'C-098','C-094':'C-099','C-095':'C-100'};
    var _mdec=_MUT_OBS2DEC[orderCard.id];
    var directTail=pendingDirectStory(ns,ng,nextLogs,ncd,act,{id:curCard.id,dir:dir,edition:curCard.choiceEdition,standalone:!mission&&!chain&&!_mdec&&!isPendingStoryCard(curCard)});
    var reportTail=SDACOps.followAfterChoice(nextActFlags.sdac,curCard,dir,ns,ng,nextLogs,ncd,act);
    setChainQueue(mergeCardTail(mergeCardTail(chainTail.current,directTail),reportTail));
    var sg=(typeof getRouteSafeguardCard==='function')?getRouteSafeguardCard(ns,ng,nextLogs,transRoute):null;
    if(sg){
      SFX.play('glitch');setCurCard(sg);unlockCardInput();
      if(mission||chain||_mdec){
        var heldFlags=Object.assign({},nextActFlags,{heldOrder:{day:stats.day,guard:sg.id,card:orderCard.id,dir:orderDir}});
        setActFlags(heldFlags);
        persistGame(ns,ng,act,heldFlags,transRoute,ncd,recentCards,nct,chainTail.current,facilityForNext,pendingBonusForSave);
      }else if(!debugMissionRef.current)Save.setCardPosition(sg,chainTail.current,recentCards);
      return;
    }
    var go=chkGameOver(ns);
    if(go){SFX.play('gameover');doGO(go,ns,ng);return}
    var cq=chainTail.current;
    if(chain){SFX.play('glitch');cq=mergeCardTail(cq,chain.cards)}
    if(_mdec&&typeof CARD_BY_ID!=='undefined'&&CARD_BY_ID[_mdec]&&nextLogs.indexOf('ONCE-'+_mdec)<0)cq=mergeCardTail(cq,[CARD_BY_ID[_mdec]]);
    setChainQueue(cq);
    // Save the tail and pending mission in the same decision as its trigger.
    if(mission&&MISSIONS[mission]){SFX.play('reload');
      if(!debugMissionRef.current){
        Save.writeScene('mission',stats.day,act,{id:mission,node:'start',order:FieldReports.orderFor(mission,orderCard.id,orderDir)});
        Save.set('ts_activeMission',mission);
        Save.set('ts_resumePhase','mission');
      }
      persistGame(ns,ng,act,nextActFlags,transRoute,ncd,recentCards,nct,cq,facilityForNext,pendingBonusForSave,mission,'mission');
      setCurMission(mission);var _ck=(typeof MISSION_CCTV!=='undefined')&&MISSION_CCTV[mission];if(_ck){setCctvSting(_ck)}else{runLater(function(){setPhase('mission')},400)}return}
    persistGame(ns,ng,act,nextActFlags,transRoute,ncd,recentCards,nct,cq,facilityForNext,pendingBonusForSave);
    // Interview before drawing: on the last turn the dialogue hands back to
    // closeCardDay. A queued follow-up remains saved until the greeting ends.
    var inInterview=false;
    if(curCard.id==='C-081'&&dir==='left'&&tryDlg(nextLogs,null,null,'dlg_soyoung_01')){
      setCurCard(null);
      return;
    }
    // 체인 큐에 카드가 남아 있으면 DAY 종료보다 우선 처리 (서사 연속성 보장)
    if(cq&&cq.length>0){nextCard(ns,ng,nextLogs,cq,act,ncd,recentCards,transRoute,facilityForNext)}
    else if(nct>=cpd){closeCardDay(ns,ng,nextLogs,400,ncd,facilityForNext)}
    else if(!isIntrosDone(nextLogs)){
      var prelude=actFlags.duty?(curCard.id==='CA-001'?dir:curCard.id==='CA-001B'&&dir==='left'?'revisit':null):null;
      var receipt=actFlags.duty&&!prelude?{edition:dutyEdition||sample||null,card:curCard.id,side:dir}:null;
      var welcome=FirstDuty.welcome(stats.day,act,actFlags.duty,nextLogs);
      // The returning player chooses the route inside the prelude. Draw once Seo has heard the choice.
      var defer=prelude&&welcome&&welcome.id==='dlg_haeun_01';
      if(defer)setCurCard(null);
      else nextCard(ns,ng,nextLogs,cq,act,ncd,recentCards,transRoute,facilityForNext,welcome&&welcome.card);
      inInterview=tryDlg(nextLogs,prelude,receipt,welcome&&welcome.id)&&!!actFlags.duty;
      if(defer&&!inInterview)nextCard(ns,ng,nextLogs,cq,act,ncd,recentCards,transRoute,facilityForNext);
    }
    else{
      nextCard(ns,ng,nextLogs,cq,act,ncd,recentCards,transRoute,facilityForNext);
      if(nct===2||nct===3)tryDlg(nextLogs);
    }
    // The interview opens on the decision itself. Other screens get one immediate reply.
    if(!inInterview&&curCard.id!=='CA-OBS-PROTO'&&!(curCard.id==='CH-007-3'&&typeof window.resolveAccomp==='function')){
      showDecision(expansionNotice||OfficerContinuity.result(dutyScene,dir,getLocale()==='en')||FirstDuty.result(dutyEdition,dir)||SDAC.result(sample,dir)||
        researchOrderResult(curCard.id,labStage,dir,getLocale()==='en')||endingOrderReply(curCard.id,dir,nextLogs,getLocale()==='en')||
        LateCrisis.result(curCard.id,dir,act,getLocale()==='en')||getResultText(curCard.id,dir,{card:curCard,before:stats,after:ns}));
    }
  };
  var hMission=function(o){
    if(o.gOnly){
      setGi(function(g){var ng0=g+(o.g||0);persistGame(stats,ng0,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current);return ng0});
      return;
    }
    Save.del('ts_activeMission');clearResumeCheckpoint();SFX.play('reward');
    var settlement=FieldReview.settle(stats,act,curMission,actFlags.fieldReview,o,actFlags.fieldReturn);
    var ns=settlement.stats,ng=gi+(o.g||0);
    setStats(ns);setGi(ng);
    if(o.log){
      window.__ts_muteLogSfx=true;
      try{if(Array.isArray(o.log))o.log.forEach(function(l){tryUnlock(l)});else tryUnlock(o.log)}
      finally{window.__ts_muteLogSfx=false}
    }
    try{if(typeof Journal!=='undefined')Journal.push({t:'mission',id:curMission,day:stats.day,act:act,node:o.returnNode,returnChoice:o.returnChoice,handoff:o.handoff,reportTurn:o.handoff?ct:undefined,field:o.field})}catch(_j3){}
    var missionLogs=getLiveLogs(logs);
    var nextQueue=mergeCardTail(chainTail.current,pendingDirectStory(ns,ng,missionLogs,cooldowns,act));
    var nextActFlags=updateActFlags(null,curMission,false);
    var report=SDACOps.missionFinished(nextActFlags.sdac,curMission,o,stats.day);
    if(report){
      nextActFlags=Object.assign({},nextActFlags,{sdac:report.state});
      setActFlags(nextActFlags);
    }
    var followCard=report?report.card:(!SDACOps.isMission(curMission)&&(o.miniGame||(o.field&&o.field.gangwonEncounter))&&typeof createFieldMiniGameFollowupCard==='function'?createFieldMiniGameFollowupCard(o.miniGame,o.field):null);
    if(followCard){
      nextQueue=mergeCardTail([followCard],nextQueue);setToastType('');
      if(!settlement.review)forDecision(function(){
        setToast(report||followCard.field?SDAC.l('현장 보고 수신 · 후속 지시 대기','Field report received · Awaiting orders'):
          tt('app.followupCardAdded',{id:followCard.id},'임무 보고가 도착했습니다. 후속 지시를 내려 주십시오.'));
        clearToastAfter(2200)
      },280);
    }
    setChainQueue(nextQueue);
    if(settlement.review){
      // Commit the paid result, the once-per-run key and the remaining queue together.
      // The active mission now restores its receipt, never its last choice.
      if(curMission==='M-009'&&o.returnNode==='phased'&&!isOfficerAbsent('sejin',missionLogs)){
        settlement.review.sejin=true;
      }
      nextActFlags=Object.assign({},nextActFlags,{fieldReview:settlement.review});
      setActFlags(nextActFlags);
      Save.set('ts_activeMission',curMission);
      Save.set('ts_resumePhase','mission');
      Save.writeScene('mission',stats.day,act,{id:curMission,node:o.returnNode,paid:true});
      persistGame(ns,ng,act,nextActFlags,transRoute,cooldowns,recentCards,ct,nextQueue,undefined,undefined,curMission,'mission');
      return;
    }
    persistGame(ns,ng,act,nextActFlags,transRoute,cooldowns,recentCards,ct,nextQueue,undefined,undefined,null,'game');
    // A resumed mission may have no current card. Hold its completed screen through the fade.
    var goM=chkGameOver(ns);
    if(goM){
      SFX.play('gameover');
      doGO(goM,ns,ng,null,null,null,{id:curMission,node:o.returnNode,field:o.field});
      return;
    }
    leaveMission(ns,ng,missionLogs,nextQueue);
  };
  var acknowledgeFieldReview=function(){
    var review=actFlags.fieldReview;
    if(!review||!review.pending||review.id!==curMission)return;
    commitScene(function(){
      var flags=Object.assign({},actFlags,{fieldReview:Object.assign({},review,{pending:false})});
      setActFlags(flags);
      Save.del('ts_activeMission');
      clearResumeCheckpoint();
      persistGame(stats,gi,act,flags,transRoute,cooldowns,recentCards,ct,chainTail.current,undefined,undefined,null,'game');
      leaveMission(stats,gi,getLiveLogs(logs),chainTail.current);
    });
  };
  var leaveMission=function(ns,ng,missionLogs,nextQueue){
    setCurMission(null);
    // 출동 카드가 이미 일일 횟수에 포함된다. 남은 연쇄와 현장 후속은 먼저 처리한다.
    if(ct>=cpd&&!nextQueue.length){closeCardDay(ns,ng,missionLogs);return}
    nextCard(ns,ng,missionLogs,nextQueue);setPhase('game')
  };
  // DEV 런처로 발동한 임무는 캠페인을 진행시키지 않고 메뉴로 복귀한다 (gOnly 중간 GI 업데이트는 무시).
  var launchDebugMission=function(id){if(typeof MISSIONS==='undefined'||!MISSIONS[id])return;debugMissionRef.current=true;setShowDevPanel(false);setCurMission(id);setPhase('mission')};
  var launchDebugSting=function(mid,key){if(typeof MISSIONS==='undefined'||!MISSIONS[mid])return;debugMissionRef.current=true;setShowDevPanel(false);setCurMission(mid);setCctvSting(key||(typeof MISSION_CCTV!=='undefined'&&MISSION_CCTV[mid])||'brainseeker')};
  var previewCctv=function(key){if(typeof CCTV_CLIPS==='undefined'||!CCTV_CLIPS[key])return;stingPreviewRef.current=phase;setShowDevPanel(false);setCctvSting(key);};
  // DEV: 현장임무 트리거 카드를 현재 카드로 주입 → 실제 카드 스와이프→미션 경로를 게이팅 없이 검증.
  // debugMissionRef=true 라 persistGame이 보류되어 세이브 불변, 미션 완료 시 메뉴 복귀.
  var launchDebugTriggerCard=function(cardId){
    var pool=(typeof CARDS!=='undefined'&&Array.isArray(CARDS))?CARDS:[];
    var card=pool.filter(function(c){return c.id===cardId})[0];
    if(!card)return;
    debugMissionRef.current=true;
    setShowDevPanel(false);
    setCurMission(null);setCctvSting(null);setCurDlg(null);
    setCurCard(card);unlockCardInput();
    setPhase('game');
  };
  var launchDebugTimerCard=function(cardId){
    var pool=(typeof CARDS!=='undefined'&&Array.isArray(CARDS))?CARDS:[];
    var card=pool.filter(function(c){return c.id===cardId})[0];
    if(!card)return;
    // 세션 카운트를 임시로 3으로 올려 다회차 변형(타이머·문구·라벨)을 해석한다.
    var origGet=Save.getSessions;
    Save.getSessions=function(){return 3};
    var resolved=Object.assign({},card);
    try{
      if(typeof card.timer==='function')resolved.timer=card.timer()||5;
      if(typeof card.msg==='function')resolved.msg=card.msg();
      ['left','right'].forEach(function(side){
        if(card[side]){resolved[side]=Object.assign({},card[side]);
          if(typeof card[side].label==='function')resolved[side].label=card[side].label();}
      });
    }catch(e){}finally{Save.getSessions=origGet;}
    if(!resolved.timer||typeof resolved.timer!=='number')resolved.timer=5; // 미리보기 — 타이머 강제
    debugMissionRef.current=true;
    setShowDevPanel(false);
    setCurMission(null);setCctvSting(null);setCurDlg(null);
    setCurCard(resolved);unlockCardInput();
    setPhase('game');
  };
  var hMissionDebug=function(o){if(o&&o.gOnly)return;debugMissionRef.current=false;setCurMission(null);setPhase('menu')};
  var launchDebugBriefing=function(dact,droute){setShowDevPanel(false);if(window.TS_DEMO&&dact>=3){setPhase('demoend');return}setAct(dact);setTransRoute(droute);setDebugBriefing({act:dact,route:droute});setPhase('briefing')};// 데모 게이트 이중 방어: doBriefing을 안 거치는 경로라 여기서 직접 막는다
  var launchDebugEnding=function(eid){if(window.TS_DEMO){setShowDevPanel(false);setPhase('demoend');return}var def=(typeof ENDING_DEFS!=='undefined')?ENDING_DEFS[eid]:null;setShowDevPanel(false);setGor((def&&def.name)||eid);setGoDay((stats&&stats.day)||33);setEndImg(null);setEndNarr(def||null);setEndId(eid);setDebugGO(true);setPhase('go')};
  var hReward=function(r){if(typeof rememberRewardId==='function')rememberRewardId(rewardMemoryId(r));Save.del('ts_resumeRewards');var ns=applyFx(stats,r.fx);ns.c=Math.max(0,ns.c);ns.r=Math.max(0,ns.r);ns.t=Math.max(0,ns.t);ns.o=Math.max(0,ns.o);
    // Act별 일일 감쇠
    if(act===3){var reliefSupplied=logs.indexOf('LOG-RELIEF-SUPPLY')>=0;var act3ResourcePressure=gi<20&&transRoute!=='A4_COMPLY'&&!reliefSupplied;ns.c=Math.max(0,ns.c-5);ns.r=Math.max(0,ns.r-(act3ResourcePressure?5:0))}
    if(act===4){
      var loyalRelief=gi>=40||transRoute==='A4_COMPLY';
      ns.c=Math.max(0,ns.c-10);
      ns.r=Math.max(0,ns.r-(loyalRelief?5:10));
      ns.t=Math.max(0,ns.t-(loyalRelief?0:5));
    }
    var next={c:ns.c,r:ns.r,t:ns.t,o:ns.o,day:stats.day+1};
    var nextGi=gi;
    var rewardTuned=(typeof applyRewardBalanceTuning==='function')?applyRewardBalanceTuning(stats,next,nextGi,r,act):null;
    if(rewardTuned&&rewardTuned.stats){next=rewardTuned.stats;if(typeof rewardTuned.gi==='number')nextGi=rewardTuned.gi}
    var nextFacility=normalizeFacilityState(facility);
    var completedFacility=false;
    var feDef=null;
    // 시설 확장 보상 선택 시 approved → completed 이동 + uprising 시설 GI-2
    if(r.feId){
      completedFacility=nextFacility.completed.indexOf(r.feId)<0;
      nextFacility=completeFacilityExpansion(nextFacility,r.feId);
      setFacility(nextFacility);
      Save.saveFacility(nextFacility);
      // uprising 시설 완료 시 GI-2 (ORACLE 독립 = 충성도 감소)
      feDef=(typeof FACILITY_EXPANSIONS!=='undefined')?FACILITY_EXPANSIONS.filter(function(f){return f.id===r.feId})[0]:null;
      if(completedFacility&&feDef&&feDef.uprising){nextGi=gi-2}
    }
    // 연구 콘솔 일자 진행(Q1=B): 하루 마감 시 active 프로젝트 진척/판정. 결과 fx는 raw 적용(온건, Q2=A).
    if(typeof researchAdvanceDay==='function'){
      var _rnorm=researchNormalize(research);
      if((window.__ts_liveLogs||[]).indexOf('LOG-SEJIN-DEAD')>=0 && typeof RESEARCH_PROJECTS!=='undefined'){ RESEARCH_PROJECTS.forEach(function(_pj){ if((_pj.char||'').indexOf('윤세진')>=0 && _rnorm[_pj.id] && _rnorm[_pj.id].active){ _rnorm[_pj.id].active=false; _rnorm[_pj.id].prog=0; } }); }
      var radv=researchAdvanceDay(_rnorm,Math.random);
      if(radv.effects&&radv.effects.length){
        radv.effects.forEach(function(ef){
          if(ef.fx){next.c=Math.max(0,Math.min(act>=2?100:95,next.c+(ef.fx.c||0)));next.r=Math.max(0,Math.min(95,next.r+(ef.fx.r||0)));next.t=Math.max(0,Math.min(95,next.t+(ef.fx.t||0)));next.o=Math.max(0,Math.min(95,next.o+(ef.fx.o||0)));}
          if(ef.log)tryUnlock(ef.log);
        });
        var rToast=radv.effects.map(function(ef){var pj=(typeof researchGetProject==='function')?researchGetProject(ef.id):null;var nm=pj?pj.name:ef.id;if(ef.outcome==='complete')return '[연구 완료] '+nm+(ef.toast?' — '+ef.toast:'');if(ef.outcome==='stage')return '[연구 진척] '+nm+(ef.stageLabel?' · '+ef.stageLabel:'');return '[연구 차질] '+nm+(ef.toast?' — '+ef.toast:'');}).join('\n');
        setToastType('');runLater(function(){setToast(rToast);clearToastAfter(3200)},700);
      }
      setResearch(radv.state);Save.saveResearch(radv.state);
    }
    setPrevStats({c:next.c,r:next.r,t:next.t,o:next.o,day:next.day}); // 일일 보고 추세용: 새 날의 시작 스탯 스냅샷
    var rewardLogs=getLiveLogs(logs),goR=chkGameOver(next);
    var rewardFlags=actFlags;
    if(SDAC.reserved(actFlags.sdac,stats.day)){
      rewardFlags=Object.assign({},actFlags,{sdac:Object.assign({},actFlags.sdac,{picked:r.id})});
    }
    var claimed=SDACMail.claimReward(rewardFlags.sdac,r,stats.day);
    if(claimed!==rewardFlags.sdac)rewardFlags=Object.assign({},rewardFlags,{sdac:claimed});
    if(!goR){
      var incomingSDAC=SDACOps.receiveEvening(rewardFlags.sdac,stats.day,act,rewardLogs,cooldowns,Journal.read(),sdacDispatchContext(next));
      if(incomingSDAC!==rewardFlags.sdac)rewardFlags=Object.assign({},rewardFlags,{sdac:incomingSDAC});
      rewardFlags=rememberEvening(rewardFlags,next,nextGi,act,rewardLogs,nextFacility);
    }
    if(rewardFlags!==actFlags)setActFlags(rewardFlags);
    setStats(next);setGi(nextGi);persistGame(next,nextGi,act,rewardFlags,transRoute,cooldowns,recentCards,0,chainTail.current,nextFacility,undefined,null,'evening');setCt(0);Save.set('ts_resumePhase','evening');Save.del('ts_resumeHeadlines');Save.del('ts_resumeRewards');
    if(r.feId&&completedFacility){
      var en=getLocale()==='en',suffix=feDef&&feDef.uprising?tt('app.uprisingSuffix',null,' | 내부 기록 갱신'):'';
      var infra=['FE-012','FE-013','FE-014'];
      if(infra.indexOf(r.feId)>=0&&infra.every(function(id){return nextFacility.completed.indexOf(id)>=0}))
        suffix=en?' · Local server, communications and power are online. Who signs off now?':' · 서버, 통신, 전원 모두 독립 가동 가능. 이제 결재는 누가 합니까?';
      else if(r.feId==='FE-012')
        suffix=isOfficerAbsent('jaehyuk',logs)?(en?' · Local copy verified.':' · 지부 사본 열람 확인.')
          :(en?' · Lim Jae-hyeok “I can read the report without opening the HQ copy.”':' · 임재혁 “이 보고서, 본부 사본을 열지 않고도 읽힙니다.”');
      var rewardView=typeof tc==='function'?tc('rewards',r.id,null):null;
      var title=(rewardView&&rewardView.title)||r.title||tt('app.facilityDefault',null,'시설');
      setToastType('');runLater(function(){setToast(tt('app.facilityComplete',{title:title,suffix:suffix},'['+title+'] 확장 공사 완료'+suffix));clearToastAfter(suffix.length>18?4400:2400)},300)}
    // 보상 적용 후 즉시 게임오버 체크 (봉쇄 100 / 자원 0 등)
    if(goR&&next.c>=100){SFX.play('gameover');doGO(goR,next,nextGi);return}
    var sg=(typeof getRouteSafeguardCard==='function')?getRouteSafeguardCard(next,nextGi,rewardLogs,transRoute):null;
    // Fixed report evenings and response mornings still run their normal settlement.
    // Other incoming dispatches remain unread if a safeguard advances straight to duty.
    if(sg&&!deadlineOrder(next,act,rewardLogs,transRoute,cooldowns)&&SDAC.days.indexOf(next.day-1)<0&&!SDACOps.responseDay(next.day)){Save.set('ts_resumePhase','game');SFX.play('glitch');setCurCard(sg);setPhase('game');return}
    if(goR){SFX.play('gameover');doGO(goR,next,nextGi);return}
    setPhase('evening')};
  // Share a pure decision between the confirmation and its action.
  // A render after a conversation or evidence change discards the old decision.
  var nightResult;
  function resolveEvening(){
    if(nightResult)return nightResult;
    var live=getLiveLogs(logs),go=chkGameOver(stats);
    var result={logs:live,queue:mergeCardTail(chainTail.current,pendingDirectStory(stats,gi,live,cooldowns,act))};
    result.queue=mergeCardTail(result.queue,SDACMail.dueCards(actFlags.sdac,stats.day,act)).filter(function(c){return !queuedCardConsumed(c,cooldowns,live)});
    var last=deadlineOrder(stats,act,live,transRoute,cooldowns);
    if(go)result.go=go;
    else if(last){
      // The evening belongs to the last working day, including the final
      // record and journal. Keep post-reward stats and leave the save intact.
      result.orderStats=Object.assign({},stats,{day:stats.day-1});
      // A completed signature can still be challenged by a prepared takeover.
      // Preparation alone requires an explicit order, even with a single route.
      result.handover=last==='handover';
      result.routes=endingRoutes(result.orderStats,gi,act,trust,live,actFlags,facility,result.handover?'A':null);
      if(!result.handover&&result.routes.length===1)result.ending=result.routes[0];
    }else{
      result.safeguard=typeof getRouteSafeguardCard==='function'?getRouteSafeguardCard(stats,gi,live,transRoute):null;
      if(!result.safeguard){
        if(stats.day>35)result.ending='TIME_UP';
        else{
          result.transition=checkActTransitionLogic(stats,gi,live,actFlags,act);
          // Only start another working day for an existing story obligation.
          // A personnel reply must not postpone a terminal order or its chooser.
          if(!result.transition&&!hasNonPersonnelCard(result.queue)){
            result.routes=endingRoutes(stats,gi,act,trust,live,actFlags,facility);
            if(result.routes.length===1)result.ending=result.routes[0];
          }
        }
      }
    }
    // Rewards have already advanced stats.day. Test eligibility on that date,
    // then report the watch that actually ended. Never alter the running save.
    if(!result.orderStats&&(result.ending||result.go||(result.routes&&result.routes.length))){
      result.orderStats=Object.assign({},stats,{day:Math.max(1,stats.day-1)});
    }
    nightResult=result;
    return result;
  }
  function markEveningUsed(key){
    if(!key)return;
    var list=Save.getUsedEvening();
    if(list.indexOf(key)<0){list=list.concat([key]);Save.saveUsedEvening(list);setUsedEvening(list)}
  }
  var hEvening=function(order){
    if(goingRef.current)return;
    var result=resolveEvening(),liveLogs=result.logs,trans=result.transition,se=result.ending;
    var needsOrder=result.handover||(result.routes&&result.routes.length>1);
    if(needsOrder){
      if(result.routes.indexOf(order)<0)return;
      se=order;
    }else if(order)return;
    var eveningContext={day:stats.day,duty:actFlags.duty,logs:getLiveLogs(logs),notes:actFlags.fieldNotes};
    var visit=FirstDuty.restoreOrder(eveningContext,FirstDuty.restoreReport(eveningContext,Save.readScene('evening',stats.day,act)));
    // An upgraded save may be on the list with its previous call already completed.
    // Persist that acknowledgment before discarding the evening checkpoint.
    if(visit&&visit.finished){
      markEveningUsed(visit.chatKey);
      if(visit.report)markEveningUsed(visit.report.reportKey);
      if(visit.orderFollowup)markEveningUsed(visit.orderFollowup.key);
    }
    var morningFlags=rememberEvening(actFlags,stats,gi,act,liveLogs,facility);
    var refreshed=SDACMail.refresh(morningFlags.sdac,stats.day-1,act,liveLogs,trust);
    if(refreshed.state!==morningFlags.sdac)morningFlags=Object.assign({},morningFlags,{sdac:refreshed.state});
    applyMailEffects(refreshed.effects,stats.day-1);
    // An existing ending takes priority over an administrative response.
    var scheduled=!result.go&&!se&&SDACOps.morning(morningFlags.sdac,stats,liveLogs,cooldowns,act);
    if(scheduled){
      morningFlags=Object.assign({},morningFlags,{sdac:scheduled.state});
      result.queue=mergeCardTail(result.queue,[scheduled.card]);
    }
    if(morningFlags!==actFlags)setActFlags(morningFlags);
    clearResumeCheckpoint();
    setCurCard(null);setChainQueue(result.queue);
    if(!debugMissionRef.current)Save.setCardPosition(null,result.queue);
    if(result.safeguard){
      SFX.play('glitch');setCurCard(result.safeguard);
      if(morningFlags!==actFlags)persistGame(stats,gi,act,morningFlags,transRoute,cooldowns,recentCards,ct,result.queue,facility,undefined,null,'game');
      setPhase('game');return;
    }
    if(result.go){SFX.play('gameover');doGO(result.go,result.orderStats,gi);return}
    if(se==='TIME_UP'){
      var timeView=typeof tc==='function'?tc('endings',se,ENDING_DEFS[se]):ENDING_DEFS[se];
      SFX.play('gameover');doGO(timeView&&timeView.name?timeView.name:(getLocale()==='en'?'Session expired':'세션 만료'),result.orderStats,gi,se);return;
    }
    if(trans){
      if(window.TIU_DEMO&&TIU_DEMO.enabled&&trans.act>(TIU_DEMO.maxAct||2)){
        try{SFX.play('reward')}catch(e){}setPhase('demoend');return;
      }
      doBriefing(trans.act,stats,trans.route,morningFlags);return;
    }
    if(se){
      var def=ENDING_DEFS[se];
      var recovery=!!(visit&&visit.finished&&String(visit.chatKey||'').indexOf('서하은_4_29-99_')===0);
      doGO(def?def.name:(getLocale()==='en'?'Session terminated':'세션 종료'),result.orderStats||stats,gi,se,null,{recovery:recovery,
        approvedHandover:!!result.handover&&se==='A',
        lastOrder:needsOrder?finalOrderContext(result.routes,liveLogs,stats.day-1):null});return;
    }
    if(stats.c>=85&&stats.day!==cAlertDay){setCAlertDay(stats.day);runLater(function(){setToastType('alert');setToast(tt('app.cStabilityAlert',{value:stats.c},'[ORACLE: KR-INIT-001 봉쇄 완전성 '+stats.c+'% — 한국지부 안정화 임박]'));clearToastAfter(3800)},700)}
    if(morningFlags!==actFlags)persistGame(stats,gi,act,morningFlags,transRoute,cooldowns,recentCards,ct,result.queue,facility,undefined,null,'game');
    // Older saves may have closed the recruitment day before the meeting.
    if(liveLogs.indexOf('LOG-082')>=0&&liveLogs.indexOf('LOG-INTRO-SY')<0&&
       tryDlg(liveLogs,null,null,'dlg_soyoung_01'))return;
    nextCard(stats,gi,liveLogs,chainTail.current);setPhase('game')};
  var hDlg=function(c,position){SFX.play('dialogue');clearResumeCheckpoint();var ns=applyFx(stats,c.fx||{}),ng=gi+(c.g||0);
    // Park's introduction changes personal trust only. Keep previously earned 100s.
    if(!curDlg||curDlg.id!=='dlg_soyoung_01'){ns.c=act>=2?Math.max(0,Math.min(100,ns.c)):Math.max(0,Math.min(95,ns.c));ns.r=Math.max(0,Math.min(95,ns.r));ns.t=Math.max(0,Math.min(95,ns.t));ns.o=Math.max(0,Math.min(95,ns.o))}
    setStats(ns);setGi(ng);var goD=chkGameOver(ns);if(goD){SFX.play('gameover');doGO(goD,ns,ng);return}
    // Preserve dialog identity for introduction LOGs and resume checkpoints.
    var intro=curDlg&&/^dlg_(haeun|doyun|sejin|jaehyuk)_01$/.test(curDlg.id);
    if(curDlg&&c.trust&&!(actFlags.relationshipV2&&intro)){
      modTrust(curDlg.char,c.trust);
      journalBond(curDlg.char,c.trust<0?'cold':'warm');
    }
    var di=curDlg?DIALOGUES.indexOf(curDlg):-1;var usedAfter=markDialogueUsed(di);var csi=curDlg?DIALOGUES.filter(function(d,i){return d.char===curDlg.char&&i<=di}).length-1:0;checkLogs(ns,ng,null,curDlg?curDlg.char:null,csi);if(c.log){if(Array.isArray(c.log))c.log.forEach(function(l){tryUnlock(l)});else tryUnlock(c.log)}var dlgLogs=getLiveLogs(logs);
    var afterFlags=actFlags;
    if(position&&intro&&actFlags.duty){
      var duty=Object.assign({},actFlags.duty);
      duty[curDlg.id]=position.choice;
      if(position.prelude)duty.route=position.prelude==='revisit'?position.route:position.prelude;
      afterFlags=Object.assign({},actFlags,{duty:duty});
      setActFlags(afterFlags);
    }
    var needsBrief=act===1&&isIntrosDone(dlgLogs)&&!Save.get('ts_onboardBriefDone',false);
    persistGame(ns,ng,act,afterFlags,transRoute,cooldowns,recentCards,ct,chainTail.current,null,undefined,null,needsBrief?'onboard':'game');
    setCurDlg(null);
    // 대화 종료 시: 아직 안 넘긴 다음 카드가 준비돼 있으면(=대화 전에 뽑아둔 버퍼) 다시 뽑지 않고 그대로 노출.
    // 버퍼가 없을 때(미션/복원 등 예외)만 새 카드를 뽑는다.
    var afterWelcome=position&&position.prelude&&curDlg&&curDlg.id==='dlg_haeun_01'&&!needsBrief&&
      FirstDuty.welcome(ns.day,act,afterFlags.duty,dlgLogs);
    if(!freshCardRef.current){
      if(ct>=cpd&&!chainTail.current.length&&!needsBrief&&!afterWelcome){closeCardDay(ns,ng,dlgLogs);setCurDlg(null);return}
      nextCard(ns,ng,dlgLogs,chainTail.current,act,cooldowns,recentCards,transRoute,facility,afterWelcome&&afterWelcome.card);
    }
    // The second greeting uses the same command slot. Keep its card buffered across save/resume.
    if(afterWelcome&&tryDlg(dlgLogs,null,null,afterWelcome.id))return;
    // 간부 면담 4/4 완료 직후 1회 운영 브리핑(온보딩). ts_onboardBriefDone 플래그로 1회 게이트, Act1 한정.
    if(needsBrief){
      Save.writeScene('onboard',ns.day,act,{handover:!!(afterFlags.duty&&FirstDuty.introIds.every(function(id){return Number.isInteger(afterFlags.duty[id])}))});
      Save.set('ts_resumePhase','onboard');
      setPhase('onboard');return;
    }
    setPhase('game')};
  var fullReset=function(){Save.del(SCENE_WRITES_KEY);Save.del('ts_sceneCheckpoint');Save.del('ts_escapeCheckpoint');BGM.stop();BGM.started=false;['ts_vnReadV1','ts_game','ts_logs','ts_endings','ts_sessions','ts_trust','ts_usedDlg','ts_usedEvening','ts_seenArchive','ts_facility','ts_muted','ts_volume','ts_fontSize','ts_act2_reached','ts_observer_proto','ts_minigamesSeen','ts_lastEnding','ts_activeSpecs','ts_sessionDeck','ts_recentNews','ts_recentRewards','ts_combos','ts_evidence_used','ts_resourceReserveUsed','ts_activeMission','ts_lastLog','ts_journal','ts_onboardBriefDone','ts_resumePhase','ts_pendingBriefing','ts_resumeHeadlines','ts_resumeRewards','ts_resumeDialogueIndex','ts_eveningLineState','ts_research','ts_snap_1','ts_snap_2','ts_snap_3'].forEach(function(k){Save.del(k)});if(typeof clearLocalStoragePrefix==='function')clearLocalStoragePrefix('ts_observer_proto_roll_');if(typeof clearSessionDeck==='function')clearSessionDeck();window.location.reload()};
  function resetPlayView(day){
    playEpoch.current++;
    prevDayRef.current=day;
    [daycutTimerRef,orovTimerRef,flashPrevTimer,_glitchTimer].forEach(function(ref){
      clearTimeout(ref.current);ref.current=null;
    });
    setDaycut(null);setOrov(null);setFlashPrev(null);setGlitchLevel(0);setCctvSting(null);
    setPreview(null);displayRecord[1](null);setPrevStats(null);setCAlertDay(-1);
    setShowSettings(false);setShowFacility(false);setShowResearch(false);setShowEvidence(false);setShowTerminal(false);
    resetFeedback();unlockCardInput();goingRef.current=false;
  }
  var startNewCampaign=function(showTutorial){
    resetPlayView(1);
    if(typeof BGM!=='undefined'){BGM.stop();BGM.started=false;BGM.currentAct=1;}
    var ns={c:50,r:65,t:50,o:40,day:1};
    setStats(ns);setGi(0);setCt(0);setUsedDlg([]);setUsedEvening([]);
    setTrust({haeun:50,doyun:50,sejin:50,jaehyuk:50,weber:20,foster:15,soyoung:40});
    setCooldowns({});setRecentCards([]);setAct(1);setTransRoute('');
    var initialFlags={prom_met:false,mission_done:false,chain_done:false,prom_mission:false,relationshipV2:true,duty:{welcome:true},sdac:{mailVersion:1}};
    setActFlags(initialFlags);
    setChainQueue([]);setPendingBonus(null);setCurMission(null);setCurDlg(null);setNh([]);
    setGor('');setGoDay(null);setEndNarr(null);setEndId(null);setAct2Reached(false);
    setFacility({approved:[],pending:[],completed:[],proposed:[],rewardOff:[]});if(typeof window!=='undefined')window.__ts_facPropDay=null;
    setResearch({});Save.del('ts_research');
    // Reset archive read markers for a clean campaign.
    setSeenArchive([]);Save.del('ts_seenArchive');
    Save.clearGame();Save.del('ts_trust');Save.del('ts_usedDlg');Save.del('ts_usedEvening');Save.del('ts_facility');Save.del('ts_combos');Save.del('ts_evidence_used');Save.del('ts_act2_reached');
    // 회차 오염 방지: 이전 회차 잔존 시 새 회차에서 옛 미션 강제 진입/부당 보상(activeMission), 중복 회피 편향(recent*), 휴면 게이트(reserve)
    Save.del('ts_activeMission');Save.del('ts_recentRewards');Save.del('ts_recentNews');Save.del('ts_resourceReserveUsed');Save.del('ts_lastLog');Save.del('ts_journal');Save.del('ts_onboardBriefDone');
    clearResumeCheckpoint();initActiveSpecs();if(typeof initSessionDeck==='function')initSessionDeck(Save.getSessions());
    var rl=resetSessionLogs(logs);
    if(Save.getSessions()>0&&rl.indexOf('META-SESSION-RESET')<0)rl.push('META-SESSION-RESET');
    setLogs(rl);Save.saveLogs(rl);if(typeof window!=='undefined')window.__ts_liveLogs=rl.slice();
    var firstCard=drawCard(ns,0,rl,{},[],1);
    setCurCard(firstCard);
    if(!showTutorial){
      commitScene(function(){
        Save.saveGame(ns,0,1,initialFlags,'',{},[],0,[],null,null,'game',firstCard);
        if(firstCard.id==='CA-001'){
          Save.writeScene('arrival',1,1,{});
          Save.set('ts_resumePhase','arrival');
        }else Save.set('ts_resumePhase','game');
      });
    }
    // Show current access separately from the ending seals held across runs.
    if(Save.getSessions()>0){
      var en=getLocale()==='en';
      var arcCount=ARCHIVE_ENTRIES.filter(function(entry){return entry.unlock(rl)}).length;
      var logCount=unlockedOfficialLogs(rl).length;
      var seals=Save.getEndings().length;
      var notice=en?'AVAILABLE NOW · ARCHIVE '+arcCount+' · LOG '+logCount:'현재 열람 가능 · 아카이브 '+arcCount+'건 · 공식 기록 '+logCount+'건';
      if(seals)notice+=(en?' / ENDING SEALS '+seals:' / 엔딩 인장 '+seals+'개');
      setToastType('');setToast(notice);clearToastAfter(4200);
    }
    setFp(!!showTutorial);
    setPhase(showTutorial?'tutorial':firstCard.id==='CA-001'?'arrival':'game');
    if(typeof BGM!=='undefined'&&BGM.start){BGM.start();if(BGM.playAct)BGM.playAct(1);}
  };
  var restart=function(){BGM.stop();BGM.started=false;startNewCampaign(false)};
  var resumeDialogue=function(day,actNumber){
    var scene=Save.readScene('dialogue',day,actNumber);
    if(scene&&scene.id==='DLG-EV-FORCE-ACT3')return buildEvidenceFallbackDialogue();
    if(scene&&scene.id)return DIALOGUES.find(function(d){return d.id===scene.id});
    var index=scene?scene.index:Save.get('ts_resumeDialogueIndex',-1);
    if(index===-1&&actNumber>=3&&Save.getLogs().indexOf('LOG-EV-UNLOCK')<0)return buildEvidenceFallbackDialogue();
    return DIALOGUES[index];
  };
  var canResumeOnboard=function(day,actNumber,lg){
    if(actNumber===1&&isIntrosDone(lg)&&!Save.get('ts_onboardBriefDone',false)&&Save.readScene('onboard',day,actNumber)){
      return true;
    }
    clearResumeCheckpoint();
    return false;
  };
  var finishOnboard=function(){
    commitScene(function(){
      Save.set('ts_onboardBriefDone',true);
      clearResumeCheckpoint();
      persistGame(stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current,null,undefined,null,'game');
      setPhase('game');
    });
  };
  var continueSavedCampaign=function(){goingRef.current=false;
    var active=curMission||Save.get('ts_activeMission',null);
    if(active&&typeof MISSIONS!=='undefined'&&MISSIONS[active]){setCurMission(active);setPhase('mission');return}
    if(active)Save.del('ts_activeMission');
    var resumePhase=Save.get('ts_resumePhase','');
    if(resumePhase==='arrival'&&actFlags.duty&&Save.readScene('arrival',stats.day,act)){setPhase('arrival');return}
    if(resumePhase==='onboard'&&canResumeOnboard(stats.day,act,logs)){setPhase('onboard');return}
    if(resumePhase==='dialogue'){
      var pending=resumeDialogue(stats.day,act);
      if(pending){setCurDlg(pending);setPhase('dialogue');return}
      clearResumeCheckpoint();
    }
    if(resumePhase==='briefing'){
      var pb=Save.get('ts_pendingBriefing',null)||{};
      if(pb.act)setAct(pb.act);
      if(typeof pb.route==='string')setTransRoute(pb.route);
      setPhase('briefing');return;
    }
    if(resumePhase==='news'){
      var savedNews=Save.get('ts_resumeHeadlines',[]);
      var news=(Array.isArray(savedNews)&&savedNews.length>0)?savedNews:genNewsHeadlines(stats,gi,logs);
      setNh(news);Save.set('ts_resumeHeadlines',news);setPhase('news');return;
    }
    if(resumePhase==='reward'){setPhase('reward');return}
    if(resumePhase==='evening'){setPhase('evening');return}
    if(resumePhase==='escape_game'){setPhase('escape_game');return}
    // 복원에서 제외한 완료 카드가 저장 원본에 남아 있어도 마감 뒤 새 카드를 뽑지 않는다.
    // closeCardDay는 미처리 지시와 도착한 전문을 먼저 확인한다.
    if(ct>=cpd&&!freshCardRef.current){closeCardDay(stats,gi,logs);return}
    if(!freshCardRef.current)nextCard(stats,gi,logs,chainTail.current);
    setPhase('game');
  };
  // 최초 설정과 저장 복원이 끝난 다음 기존 이어하기 경로를 그대로 사용한다.
  useEffect(function(){
    if(phase==='resumeLatest'&&playTab.current())continueSavedCampaign();
  },[phase]);
  var returnToMainMenu=function(){
    playEpoch.current++;
    setShowSettings(false);
    setRet('menu');
    setPhase('menu');
  };
  // ═══ 스냅샷 세이브 (3슬롯) ═══
  var saveSnapshot=function(slot){
    if(phase!=='menu')persistGame(stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current);
    Save.saveLogs(logs);
    Save.set('ts_trust',trust);Save.saveUsedDlg(usedDlg);Save.saveUsedEvening(usedEvening);Save.saveSeenArchive(seenArchive);
    Save.saveFacility(facility);
    var saved=Save.saveSnapshot(slot,{day:stats.day,act:act,label:'DAY '+stats.day+' · ACT '+act+' · '+(transRoute||'-'),currentCardId:(curCard&&curCard.id)||null,currentCard:curCard});
    if(!saved){setToast('');return}
    setToastType('');setToast(tt('app.snapshotSaved',{slot:slot,day:stats.day},'슬롯 '+slot+' 저장 완료 (DAY '+stats.day+')'));clearToastAfter(2400);
  };
  var loadSnapshot=function(slot){
    // 슬롯 한 개의 진행 위치·기록·덱을 함께 복구한다.
    playTab.decide(function(){restoreSnapshot(slot)});
  };
  function restoreSnapshot(slot){
    var pack=Save.loadSnapshot(slot);
    if(!pack){setToastType('');setToast(tt('app.snapshotEmpty',{slot:slot},'슬롯 '+slot+' 비어있음'));clearToastAfter(1800);return}
    BGM.stop();BGM.started=false;
    // pack 내용으로 React state 직접 복원 (reload 없이)
    var pg=pack.game||{};
    var ps=pg.stats||{c:50,r:65,t:50,o:40,day:1};
    resetPlayView(ps.day);
    var pgi=pg.gi||0;
    var pact=pg.act||1;
    var paf=pg.actFlags||{prom_met:false,mission_done:false,chain_done:false,prom_mission:false};
    var ptr=pg.transRoute||'';
    var pcd=pg.cooldowns||{};
    var prc=pg.recentCards||[];
    var plogs=pack.logs||['LOG-001'];
    var ptrust=Object.assign({haeun:50,doyun:50,sejin:50,jaehyuk:50,weber:20,foster:15,soyoung:40},pack.trust||{});
    var pud=pack.usedDlg||[];
    var pue=pack.usedEvening||[];
    var psa=pack.seenArchive||[];
    var pfac=normalizeFacilityState(pack.facility||{approved:[],pending:[],completed:[],proposed:[]});
    var pres=(typeof researchNormalize==='function')?researchNormalize(pack.research||{}):(pack.research||{});setResearch(pres);Save.saveResearch(pres);
    setStats(ps);setGi(pgi);setAct(pact);setActFlags(paf);setTransRoute(ptr);
    var resume=Save.get('ts_resumePhase','game');
    var missionScene=resume==='mission'?Save.readScene('mission',ps.day,pact):null;
    var savedMission=Save.get('ts_activeMission',null)||(pg.phase==='mission'?pg.curMission:null)||(missionScene&&missionScene.id);
    resume=recoverInterruptedCardDay(pg,resume,savedMission,plogs);
    var suspended=holdSceneQueue(pg,resume,savedMission);
    var position=restoreCardPosition(pg,plogs,pack,suspended);
    restoreProposalDay(pg,position.card);
    var dayDone=finishedCardDay(pg,position);
    setCooldowns(pcd);setRecentCards(prc);setChainQueue(position.queue);
    setLogs(plogs);if(typeof window!=='undefined')window.__ts_liveLogs=plogs.slice();setTrust(ptrust);setUsedDlg(pud);setUsedEvening(pue);setSeenArchive(psa);setFacility(pfac);
    setCt(typeof pg.ct==='number'?pg.ct:0);setCurDlg(null);setCurMission(null);setPendingBonus(pg.pendingBonus||null);
    setFp(false);
    // 일과를 마친 저장에서는 새 일반 카드를 뽑지 않는다. 확정된 후속 카드는 유지한다.
    var nc=position.card||(!suspended&&!dayDone&&drawCard(ps,pgi,plogs,pcd,prc,pact,ptr,pfac))||null;
    setCurCard(nc,position.card&&pg.currentCard?pg:null);Save.setCardPosition(nc,position.queue,prc);
    if(nc&&nc.id!=='SYS-FALLBACK')Save.set('ts_curCard',nc.id);else Save.del('ts_curCard');
    if(typeof BGM!=='undefined'){BGM.started=true;if(BGM.playAct)BGM.playAct(pact);else if(BGM.start)BGM.start();}
    if(savedMission&&MISSIONS[savedMission]){setCurMission(savedMission);setPhase('mission')}
    else if(resume==='arrival'&&paf.duty&&Save.readScene('arrival',ps.day,pact))setPhase('arrival');
    else if(resume==='onboard'&&canResumeOnboard(ps.day,pact,plogs))setPhase('onboard');
    else if(resume==='dialogue'&&resumeDialogue(ps.day,pact)){setCurDlg(resumeDialogue(ps.day,pact));setPhase('dialogue')}
    else if(resume==='evening'||resume==='escape_game'||resume==='reward'||resume==='briefing')setPhase(resume);
    else if(resume==='news'){setNh(Save.get('ts_resumeHeadlines',[])||[]);setPhase('news')}
    else if(dayDone)closeCardDay(ps,pgi,plogs);
    else{
      if(!nc)nextCard(ps,pgi,plogs,position.queue,pact,pcd,prc,ptr,pfac);
      setPhase('game');
    }
    setToastType('');setToast(tt('app.snapshotLoaded',{slot:slot,day:ps.day},'슬롯 '+slot+' 로드 완료 (DAY '+ps.day+')'));
    clearToastAfter(2200);
  }
  // ═══ 업적 체크 — 주요 상태 변경 시 자동 트리거 ═══
  useEffect(function(){
    if(typeof checkAchievements!=='function')return;
    var state={stats:stats,gi:gi,act:act,logs:logs,endings:endings,trust:trust,facility:facility,sessions:sessions,usedDlg:usedDlg};
    var newly=checkAchievements(state,achievements);
    if(newly.length>0){
      var newIds=achievements.concat(newly.map(function(a){return a.id}));
      setAchievements(newIds);Save.saveAchievements(newIds);
      newly.forEach(function(a){
        var av=(typeof getAchievementView==='function')?getAchievementView(a):a;
        queueNotice('achievement',tt('app.achievement',{name:av.name},'[ 업적 ] '+av.name),3200,phase==='game'?3500:0);
        if(typeof window.__SteamUnlock==='function')window.__SteamUnlock(a.steamId);
      });
    }
  },[stats,gi,act,logs,endings,trust.haeun,trust.doyun,trust.sejin,trust.jaehyuk,facility.completed.length,sessions]);
  // 대기 중 확장 승인 함수
  var approvePending=function(feId){setFacility(function(prev){
    var base=normalizeFacilityState(prev);
    if(!feId||base.approved.indexOf(feId)>=0||base.completed.indexOf(feId)>=0){Save.saveFacility(base);return base}
    var next=normalizeFacilityState({approved:base.approved.concat([feId]),pending:base.pending.filter(function(id){return id!==feId}),completed:base.completed,proposed:base.proposed.concat([feId]),rewardOff:base.rewardOff});
    Save.saveFacility(next);return next});setToastType('');setToast(tt('app.facilityAdded',null,'확장을 승인했습니다. 보상으로 공사를 선택할 수 있습니다.'));clearToastAfter(2200)};
  // 완료 시설의 보상카드 보상 풀 포함/제외 토글 (시설 탭에서 호출). rewardOff에 들어 있으면 buildRewardPool이 건너뛴다.
  var toggleFacilityReward=function(feId){
    if(!feId)return;
    var base=normalizeFacilityState(facility);
    if(base.completed.indexOf(feId)<0)return;
    var off=(base.rewardOff||[]).slice();var idx=off.indexOf(feId);var nowOff;
    if(idx>=0){off.splice(idx,1);nowOff=false}else{off.push(feId);nowOff=true}
    var next=normalizeFacilityState({approved:base.approved,pending:base.pending,completed:base.completed,proposed:base.proposed,rewardOff:off});
    setFacility(next);Save.saveFacility(next);
    setToastType('');setToast(nowOff?tt('app.facilityRewardOff',null,'이 공사는 당분간 보상으로 나오지 않습니다.'):tt('app.facilityRewardOn',null,'이 공사를 다시 보상으로 받을 수 있습니다.'));clearToastAfter(1800);
  };
  // 연구 단계 착수: 자원 차감 + active. 자원은 즉시 반영(setStats).
  var startResearch=function(id){
    if(typeof researchStart!=='function')return;
    return playTab.decide(function(){
      var saved=Save.get('ts_game',null);
      var before=saved&&saved.stats||stats;
      var r0=researchStart(Save.getResearch()||research,id,before,before.day,act,getLiveLogs(logs));
      if(!r0.ok){setToastType('');setToast(tt('app.researchCantStart',null,'착수 조건을 충족하지 못했습니다'));clearToastAfter(2000);return}
      setStats(r0.stats);setResearch(r0.state);Save.saveResearch(r0.state);
      persistGame(r0.stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current,facility);
      var pj=researchGetProject(id),name=getLocale()==='en'&&pj&&pj.en?pj.en.name:pj&&pj.name;
      setToastType('');setToast((getLocale()==='en'?'[RESEARCH STARTED] ':'[연구 착수] ')+(name||id));clearToastAfter(2000);
      return true;
    });
  };
  // directUpgrade 는 main 머지 후 제거됨 — uprising GI-2 로직은 hReward 내부 r.feId 처리부로 이관

  // ═══ CH-007 미니게임 결과 수신 핸들러 ═══
  var onEscapeResult=function(r){
    BGM.stop();
    // outcome → 엔딩 매핑
    var endingMap={success:'E',fail_normal:'E_c',fail_unlucky:'E_bad'};
    var eid=endingMap[r.outcome]||'E_c';
    // 폴백 (확률 시뮬로 진행된 경우)
    if(r.fallbackEnding){eid=r.fallbackEnding;if(r.fallbackLog)tryUnlock(r.fallbackLog)}
    // 결과 로그 부여
    var logMap={success:'LOG-ESCAPE-CLEAR',fail_normal:'LOG-ESCAPE-FAIL',fail_unlucky:'LOG-ESCAPE-UNLUCKY'};
    if(logMap[r.outcome])tryUnlock(logMap[r.outcome]);
    // 미니게임 내부에서 축적된 LOG 부여 (LOG-GENERAL-ROUTE / LOG-B3-ROUTE 등)
    if(r.flags && Array.isArray(r.flags.logs)){
      r.flags.logs.forEach(function(lid){if(typeof lid==='string')tryUnlock(lid)});
    }
    // 동행자 로그 부여 (미니게임에서 최종 생존한 간부)
    var compLogMap={haeun:'ACCOMP-HAEUN',doyun:'ACCOMP-DOYUN',sejin:'ACCOMP-SEJIN',jaehyuk:'ACCOMP-JAEHYUK'};
    (r.companionsFinal||[]).forEach(function(id){if(compLogMap[id])tryUnlock(compLogMap[id])});
    var finalCrew=Array.isArray(r.companionsFinal)?r.companionsFinal.map(function(id){return compLogMap[id]}).filter(Boolean):null;
    var routeLogs=r.flags&&Array.isArray(r.flags.logs)?r.flags.logs:[];
    var escape={crew:finalCrew,routeLogs:routeLogs,hp:r.hp,detection:r.detection,globalTimer:r.globalTimer};
    // 전원 생존 성공 탈출 — 히든 보상컷 (간부 4인 전원 동행 생존 시에만)
    var fullCrew=eid==='E'&&(r.companionsFinal||[]).length>=4;
    SFX.play('gameover');doGO(ENDING_DEFS[eid].name,stats,gi,eid,fullCrew?'ending_E_all':null,{escape:escape});
  };
  // ═══ 렌더링 (phase 라우팅) ═══
  // 토스트는 전 phase 공통 채널 — withOracleLink를 거치는 모든 화면에서 보인다 (가이드 힌트 h3/h4 포함)
  var renderToastBar=function(){
    if(!toast)return null;
    // 첫 근무 기록이 없는 저장에서도 출동 알림이 작전 선택을 가리지 않게 한다.
    var fieldNote=phase==='mission'&&(toastType==='oracle'||(toastType==='result'&&FieldReports.target(curMission)));
    var alert=toastType==='alert',order=toastType==='decision';
    var command=phase==='game'||phase==='evening';
    return h('div',{key:'toastbar',className:'card-feedback','data-toast-bar':true,
      'data-kind':toastType||'notice','data-leaving':toastFade[0]?'true':undefined,
      'data-command-note':command&&!alert?'true':undefined,
      'data-duty-note':(actFlags.duty||fieldNote)&&!alert&&(command||phase==='news'||phase==='mission')?'true':undefined,
      role:alert?'alert':'status','aria-live':alert?'assertive':'polite','aria-atomic':'true'},
      order&&h('span',{className:'feedback-source'},getLocale()==='en'?'Last order':'직전 결정'),order?' ':null,toast);
  };
  var devPreview=function(){
    if(!DEV||!devPanel)return null;
    var close=function(){setDevPanel(null)};
    var node=null;
    if(devPanel==='research'&&typeof ResearchPanel!=='undefined'){
      node=h(ResearchPanel,{research:research,stats:(stats&&stats.r)?stats:{c:62,r:58,t:60,o:50},day:Math.max(stats.day||1,22),act:Math.max(act||1,2),logs:['LOG-RES-OPEN','LOG-EV-UNLOCK','LOG-017','LOG-RD-UNLOCK','LOG-INTRO-YS','LOG-080','LOG-082'],onStart:function(){},onClose:close,devPreview:true});
    }else if(devPanel==='evidence'&&typeof EvidencePanel==='function'){
      node=h(EvidencePanel,{logs:['LOG-EV-UNLOCK'].concat((typeof EVIDENCE!=='undefined'?EVIDENCE.map(function(e){return e.src}):[])),onClose:close,devPreview:true});
    }else if(devPanel==='facility'&&typeof FacilityPanel==='function'){
      var _pf=facility||{};var _fc=((_pf.pending||[]).length+(_pf.approved||[]).length+(_pf.completed||[]).length)>0?{approved:_pf.approved||[],pending:_pf.pending||[],completed:_pf.completed||[],proposed:_pf.proposed||[]}:{pending:['FE-001','FE-002'],approved:['FE-003'],completed:['FE-004','FE-005'],proposed:[]};node=h(FacilityPanel,{facility:_fc,onClose:close,onApprove:function(){},onToggleReward:function(){},devPreview:true});
    }
    if(!node)return null;
    return h('div',{className:'act-'+Math.max(act||1,2)},node);
  };
  var withOracleLink=function(node){
    // DAY 전환 컷은 day 증가 시점 화면(news/reward/브리핑 등)에서 떠야 한다 — menu/game return에만 두면 실전에서 안 보인다 (프리뷰만 되는 버그의 원인)
    var dcNode=daycut&&typeof DayCutOverlay!=='undefined'?h(DayCutOverlay,{day:daycut,stats:stats,act:act,logs:getLiveLogs(logs),onSkip:function(){if(daycutTimerRef.current)clearTimeout(daycutTimerRef.current);setDaycut(null)}}):null;
    var terminal=showTerminal&&(phase==='game'||phase==='evening')&&h(SDACCommandTerminal,{
      day:SDACMail.currentDay(stats,phase),evening:phase==='evening',stats:stats,act:act,sdac:actFlags.sdac,logs:getLiveLogs(logs),trust:trust,
      onClose:function(){setShowTerminal(false)},onRead:readSDACIncoming,onAction:actOnSDACIncoming,onReport:fileReport});
    if(phase==='game'){
      var connected=typeof OracleLinkBar==='function'&&shouldUseOracleLink(phase)&&!showSettings&&!showFacility&&!showEvidence&&!showTerminal;
      return h('div',{className:'command-frame'},node,
        h('div',{className:'command-bottom'+(toast&&toastType!=='alert'?' has-note':'')},
          connected&&h(OracleLinkBar,{day:stats.day,phase:phase}),renderToastBar()),dcNode,terminal);
    }
    if(typeof OracleLinkBar!=='function'||!shouldUseOracleLink(phase)||showSettings||showFacility||showEvidence||showTerminal)return h(React.Fragment,null,node,dcNode,renderToastBar(),terminal);
    return h(React.Fragment,null,node,h(OracleLinkBar,{day:stats.day,phase:phase}),dcNode,renderToastBar());
  };
  var hasSave=!!Save.get('ts_game',null);
  var hasSessionHistory=sessions>0||endings.length>0;
  if(phase==='rejoining'||phase==='resumeLatest')return null;
  if(goingRef.current&&endNarr&&endNarr.run&&endNarr.run.lastOrder&&(phase==='game'||phase==='evening')){
    return h('div',{className:'last-order-screen',role:'status'},getLocale()==='en'?'Order issued.':'지시를 전달했습니다.');
  }
  if(cctvSting)return h(CctvSting,{clipKey:cctvSting,onDone:function(){var _rp=stingPreviewRef.current;stingPreviewRef.current=false;setCctvSting(null);setPhase(_rp||'mission')}});
  if(phase==='demoend'){var _den=(typeof getLocale==='function'&&getLocale()==='en');return h('div',{className:'screen',style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',minHeight:'100vh',padding:'34px 22px',gap:15}},h('div',{style:{font:'12px var(--font-ui)',letterSpacing:'2px',color:'#39d98a',opacity:.85}},_den?'DEMO COMPLETE':'데모 체험 완료'),h('div',{style:{font:'700 22px/1.45 var(--font-ui)',color:'#eaf4ee',maxWidth:360}},_den?'You’ve reached the end of Act 2.':'Act 2까지 체험하셨습니다.'),h('div',{style:{font:'14px/1.7 var(--font-ui)',color:'#9fb3aa',maxWidth:346}},_den?'The full version continues through Acts 3–4 — the crisis, the escape, and every ending path.':'풀버전에서는 Act 3–4의 위기와 탈출, 모든 엔딩 분기가 이어집니다.'),h('button',{onClick:function(){var _href=(window.TIU_DEMO&&TIU_DEMO.fullVersionHref)||'../index.html';try{window.location.href=_href}catch(e){}},style:{marginTop:10,padding:'13px 26px',font:'700 15px var(--font-ui)',color:'#04140d',background:'#39d98a',border:'none',borderRadius:8,cursor:'pointer'}},_den?'Get the Full Version':'풀버전으로 계속하기'),h('button',{onClick:function(){try{setPhase('menu')}catch(e){}},style:{padding:'9px 18px',font:'13px var(--font-ui)',color:'#7f938a',background:'transparent',border:'1px solid rgba(127,147,138,.4)',borderRadius:6,cursor:'pointer'}},_den?'Back to menu':'메인 메뉴로'));}  if(phase==='boot')return h(Boot,{sessions:sessions,onBoot:function(){BGM.startBootLoop()},onDone:function(){BGM.stopBootLoop();BGM.start();setPhase('menu')}});
  if(phase==='menu')return h(React.Fragment,null,h(MainMenu,{sessions:sessions,hasSave:hasSave,hasSessionHistory:hasSessionHistory,onPlay:function(){startNewCampaign(!hasSessionHistory)},onContinue:continueSavedCampaign,onMainMenu:returnToMainMenu,onReset:restart,onFullReset:fullReset,onLogs:function(){setRet('menu');setPhase('logs')},onArchive:function(){setRet('menu');setPhase('archive')},onEndings:function(){setRet('menu');setPhase('endings')},onAchievements:function(){setRet('menu');setPhase('achievements')},onMiniGuide:function(){setRet('menu');setPhase('miniguide')},onSaveSnap:saveSnapshot,onLoadSnap:loadSnapshot,onFxModeChange:function(mode){setFxMode(mode);Save.set('ts_fxMode',mode)}}),DEV&&h(DevMissionLauncher,{open:showDevPanel,onToggle:function(){setShowDevPanel(function(v){return !v})},onLaunch:launchDebugMission,onLaunchBriefing:launchDebugBriefing,onLaunchEnding:launchDebugEnding,onLaunchSting:launchDebugSting,onLaunchTriggerCard:launchDebugTriggerCard,onLaunchTimerCard:launchDebugTimerCard,onPreviewPanel:function(which){setDevPanel(which)},onPreviewMini:function(){try{var _mids=Object.keys((typeof FIELD_MINIGAME_LIBRARY!=='undefined'&&FIELD_MINIGAME_LIBRARY)||{});localStorage.setItem('ts_minigamesSeen',JSON.stringify(_mids));}catch(e){}setRet(phase);setPhase('miniguide');},onPreviewCctv:previewCctv,onPreviewOracleOv:previewOracleOv,onPreviewDayCut:previewDayCut,onPreviewCardFlash:previewCardFlash}),orov&&orovEl(),flashPrev&&flashPrevEl(),daycut&&typeof DayCutOverlay!=='undefined'&&h(DayCutOverlay,{day:daycut,stats:stats,act:act,logs:[],onSkip:function(){if(daycutTimerRef.current)clearTimeout(daycutTimerRef.current);setDaycut(null)}}),DEV&&devPreview());
  function afterTutorial(){
    setFp(false);
    if(!actFlags.duty||!curCard||curCard.id!=='CA-001'){
      commitScene(function(){
        persistGame(stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current,null,null,null,'game');
        Save.set('ts_resumePhase','game');setPhase('game');
      });
      return;
    }
    commitScene(function(){
      persistGame(stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current,null,null,null,'game');
      Save.writeScene('arrival',stats.day,act,{});
      Save.set('ts_resumePhase','arrival');
      setPhase('arrival');
    });
  }
  if(phase==='tutorial')return h(Tutorial,{canSkip:sessions>0,onSkip:afterTutorial,onDone:afterTutorial});
  if(phase==='arrival')return h(DutyReader,{key:'arrival',day:stats.day,progress:Save.readScene('arrival',stats.day,act),
    build:FirstDuty.opening,exitLabel:FirstDuty.label('첫 지휘','First decision'),
    save:function(state){Save.writeScene('arrival',stats.day,act,state)},
    finish:function(){commitScene(function(){clearResumeCheckpoint();setPhase('game')})}});
  if(phase==='onboard'&&typeof CommandBrief!=='undefined')return h(DutyBrief,{day:stats.day,act:act,onDone:finishOnboard});
  if(phase==='demoend')return h(React.Fragment,null,typeof DemoEndScreen!=='undefined'?h(DemoEndScreen,{stats:stats,gi:gi,onMenu:returnToMainMenu}):null,renderToastBar());
  if(phase==='briefing'){
    if(debugBriefing)return h(BriefingScreen,{act:debugBriefing.act,stats:stats,transRoute:debugBriefing.route,onEnter:function(){setDebugBriefing(null);setPhase('menu')}});
    return h(BriefingScreen,{act:act,stats:stats,logs:logs,transRoute:transRoute,onEnter:function(){clearResumeCheckpoint();persistGame(stats,gi,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current);nextCard(stats,gi,logs,chainTail.current);setPhase('game')}});
  }
  if(phase==='go'){
    var goBack=debugGO?function(){setDebugGO(false);setPhase('menu')}:null;
    return withOracleLink(h(GameOver,{stats:stats,reason:gor,gi:gi,sessions:sessions,endNarr:endNarr,endId:endId,endImg:endImg,resultDay:goDay,runSummary:goSummary,endings:endings,logs:logs,onRestart:goBack||restart,onMainMenu:goBack||returnToMainMenu,onLogs:function(){setRet('go');setPhase('logs')},onArchive:function(){setRet('go');setPhase('archive')},onEndings:function(){setRet('go');setPhase('endings')},onAchievements:function(){setRet('go');setPhase('achievements')}}));
  }
  if(phase==='news')return withOracleLink(h('div',{className:'screen'},h(NewsReport3,{headlines:nh,logs:logs,day:stats.day,stats:stats,prevStats:prevStats,gi:gi,act:act,facility:facility,onContinue:function(){Save.set('ts_resumePhase','reward');setPhase('reward')}})));
  if(phase==='reward')return withOracleLink(h(RewardScreen,{stats:stats,sdac:actFlags.sdac,onPick:function(r){playTab.decide(function(){hReward(r)})},facility:facility,getRewardPreviewDelta:getRewardPreviewDelta,initialRewards:Save.get('ts_resumeRewards',null),onRewardsReady:function(items){Save.set('ts_resumeRewards',items)}}));
  if(phase==='evening'){return withOracleLink(h(React.Fragment,null,h(EveningChat2,{key:playEpoch.current+':'+stats.day+':'+act,stats:stats,sdac:actFlags.sdac,pendingEvening:actFlags.eveningPending,notes:actFlags.fieldNotes,onOpenTerminal:function(){setShowTerminal(true)},duty:actFlags.duty,cooldowns:cooldowns,day:stats.day,act:act,resolveEvening:resolveEvening,relationshipV2:actFlags.relationshipV2,modalActive:showEvidence||showTerminal,progress:Save.readScene('evening',stats.day,act),onProgress:function(state){
      Save.writeScene('evening',stats.day,act,state);
    },logs:logs,gi:gi,trust:trust,facility:facility,sessions:sessions,usedEvening:usedEvening,onMarkEvening:markEveningUsed,onChat:function(cn){modTrust(cn,1);journalBond(cn,'warm',Math.max(1,(stats.day||1)-1))},onResponse:function(cn,delta){modTrust(cn,delta);journalBond(cn,delta<0?'cold':'warm',Math.max(1,(stats.day||1)-1))},onDone:function(order){
      if(typeof order==='string')playTab.decide(function(){hEvening(order)});
      else commitScene(function(){hEvening()});
    },onTrustMod:function(ck,v){modTrust(ck,v);journalBond(ck,v<0?'cold':'warm',Math.max(1,(stats.day||1)-1))},onGiMod:function(v){setGi(function(g){var ng=g+v;persistGame(stats,ng,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current);return ng})},onLog:function(id){tryUnlock(id)},onOpenEvidence:function(){setShowEvidence(true)}}),
    showEvidence&&typeof EvidencePanel==='function'&&h(EvidencePanel,{logs:getLiveLogs(logs),canCombine:true,onTrust:function(ck,v){modTrust(ck,v)},onGi:function(v){setGi(function(g){var ng=g+v;persistGame(stats,ng,act,actFlags,transRoute,cooldowns,recentCards,ct,chainTail.current);return ng})},onLog:function(id){tryUnlock(id)},onClose:function(){setShowEvidence(false)}})))};
  if(phase==='dialogue'&&curDlg&&actFlags.duty&&FirstDuty.introIds.indexOf(curDlg.id)>=0){
    return h(DutyReader,{key:curDlg.id,day:stats.day,progress:Save.readScene('dialogue',stats.day,act),
      build:function(pos){return FirstDuty.interview(curDlg,pos,actFlags.duty)},
      exitLabel:FirstDuty.label('면담 마치기','End interview'),
      save:function(state){Save.writeScene('dialogue',stats.day,act,state)},
      finish:function(pos){commitScene(function(){hDlg(curDlg.choices[pos.choice],pos)})}});
  }
  if(phase==='dialogue'&&curDlg)return h(ConnectingGate,{key:curDlg.id||curDlg.char,ms:isIntroDlgCheck(curDlg,DIALOGUES.indexOf(curDlg))?300:undefined,label:getLocale()==='en'?'[ RECEIVING SIGNAL ... ]':'[ 신호 수신 중 ... ]',preload:[typeof CHAR_IMG!=='undefined'?CHAR_IMG[curDlg.char]:null]},h(Dialogue,{dialogue:curDlg,logs:logs,day:stats.day,progress:Save.readScene('dialogue',stats.day,act),onProgress:function(state){
      Save.writeScene('dialogue',stats.day,act,Object.assign({id:curDlg.id||null,index:DIALOGUES.indexOf(curDlg)},state));
    },onChoice:function(choice){commitScene(function(){hDlg(choice)})}}));
  if(phase==='mission'&&curMission&&!debugMissionRef.current&&actFlags.fieldReview&&
      actFlags.fieldReview.pending&&actFlags.fieldReview.id===curMission){
    return h(FieldReviewNotice,{review:actFlags.fieldReview,onConfirm:acknowledgeFieldReview});
  }
  if(phase==='mission'&&curMission)return withOracleLink(h(ConnectingGate,{key:curMission,ms:950,label:getLocale()==='en'?'[ CONNECTING TO FIELD ... ]':'[ 현장과 연결 중 ... ]',preload:[(typeof MISSIONS!=='undefined'&&MISSIONS[curMission]&&MISSIONS[curMission].hero)||null,typeof getMissionImage==='function'?getMissionImage(curMission):null]},h(FieldMission,{key:curMission,missionId:curMission,stats:stats,trust:trust,logs:logs,act:act,day:stats.day,duty:debugMissionRef.current?null:actFlags.duty,cooldowns:cooldowns,
      reviewUsed:debugMissionRef.current||!!actFlags.fieldReview,
      fieldReturn:debugMissionRef.current?null:actFlags.fieldReturn,
      progress:debugMissionRef.current?null:Save.readScene('mission',stats.day,act),
      onProgress:function(state){if(!debugMissionRef.current)Save.writeScene('mission',stats.day,act,Object.assign({id:curMission},state))},
      onComplete:debugMissionRef.current?hMissionDebug:function(out){commitScene(function(){hMission(out)})}})));
  if(phase==='escape_game')return withOracleLink(h(EscapeGameScreen,{stats:stats,gi:gi,logs:logs,trust:trust,onResult:onEscapeResult}));
  if(phase==='logs')return h(LogViewer,{fieldReview:actFlags.fieldReview,sdac:actFlags.sdac,onReadIncoming:ret==='game'?readSDACIncoming:null,unlockedIds:logs,sessions:sessions,onClose:function(){setPhase(ret)}});
  if(phase==='archive')return h(ArchiveViewer,{logs:logs,seenArchive:seenArchive,onMarkSeen:function(id){setSeenArchive(function(p){if(p.indexOf(id)>=0)return p;var n=p.concat([id]);Save.saveSeenArchive(n);return n})},onClose:function(){setPhase(ret)}});
  if(phase==='endings')return h(EndingScreen,{endings:endings,sessions:sessions,onClose:function(){setPhase(ret)}});
  if(phase==='achievements')return h(AchievementsScreen,{unlockedIds:achievements,sessions:sessions,onClose:function(){setPhase(ret)}});
  if(phase==='miniguide')return h(MiniGameGuide,{onClose:function(){setPhase(ret)}});
  // Intercept a newly drawn climax before it discloses its location or takes
  // input. Only the current card can lend a direct route to the night gates.
  if(phase==='game'&&act===4&&curCard&&!revealedClimax[0]&&freshCardRef.current&&
      !goingRef.current&&!debugMissionRef.current&&!hasNonPersonnelCard(chainTail.current)&&
      ['A','B','D'].indexOf(curCard.endTrigger)>=0){
    var liveOrderLogs=getLiveLogs(logs);
    var alternatives=endingRoutes(stats,gi,act,trust,liveOrderLogs,actFlags,facility,curCard.endTrigger);
    if(alternatives.length>1){
      var orderScene=Save.readScene('lastOrder',stats.day,act);
      return h(LastOrderPanel,{
        key:playEpoch.current+':'+stats.day+':'+curCard.id,day:stats.day,routes:alternatives,
        context:finalOrderContext(alternatives,liveOrderLogs,stats.day),direct:curCard.endTrigger,
        progress:orderScene&&orderScene.card===curCard.id?orderScene:null,
        save:function(next){Save.writeScene('lastOrder',stats.day,act,Object.assign({card:curCard.id},next))},
        commit:function(id,context){
          playTab.decide(function(){
            if(goingRef.current||currentCardRef.current!==curCard||alternatives.indexOf(id)<0)return;
            if(id===curCard.endTrigger){
              Save.del('ts_sceneCheckpoint');
              revealedClimax[1](true);
              return;
            }
            doGO(ENDING_DEFS[id].name,stats,gi,id,null,{lastOrder:context});
          });
        }
      });
    }
  }
  var personnelStep=curCard&&isPersonnelFollowUp(curCard.id);
  var photo=commandCardImage(curCard,logs,recentCards);
  var wideRecord=!!(photo&&!curCard.cctv&&displayRecord[0]===curCard.id);
  return withOracleLink(h('div',{key:playEpoch.current,className:'screen command-screen',inert:showTerminal?'':undefined},
    h('div',{className:'command-hud'},
    h('div',{className:'cmd-strip'},
      h('span',{className:'cmd-site'},'KR-INIT-001'),
      h('span',{className:'cmd-act'},'ACT '+['','I','II','III','IV'][act]),
      h('b',null,'DAY '+String(stats.day).padStart(2,'0')),
      h('span',{className:'cmd-step','aria-label':ct>=cpd||personnelStep?SDAC.l('후속 지시 · 일반 안건 횟수 유지','Follow-up order · no regular turn used'):tt('scenario.mission',{current:ct+1,total:cpd},'MIS '+(ct+1)+'/'+cpd)},
        Array.from({length:cpd},function(_,i){return h('i',{key:i,className:i<ct?'done':i===ct&&!personnelStep?'here':''})}),
        ct>=cpd||personnelStep?SDAC.l('후속','EXTRA'):(ct+1)+'/'+cpd)),
    h(Stats,{stats:stats,preview:preview,gi:gi,sessions:sessions,card:curCard,photo:wideRecord?null:photo,fxMode:fxMode,mutantAlert:!!(curCard&&curCard.alert),mapEvent:computeMapEvent(stats,logs),cctvFeed:(curCard&&curCard.cctv&&typeof IMG!=='undefined')?IMG[curCard.cctv]:null}),
    h(DayObjective,{duty:actFlags.duty,stats:stats,act:act,logs:logs,gi:gi}),
    h('div',{className:'info-bar'},
      h('button',{type:'button','aria-label':SDAC.l('기록','Records'),className:'info-tag',style:{cursor:'pointer'},onClick:function(){setRet('game');setPhase('logs')}},'LOG'),
      h(SDACCommandButton,{compact:true,day:stats.day,sdac:actFlags.sdac,logs:logs,disabled:!!(cardInputLocked||daycut||showSettings||showFacility||showEvidence||showResearch),onOpen:function(){setPreview(null);setShowTerminal(true)}}),
      (typeof ARCHIVE_ENTRIES!=='undefined')&&(function(){var uc=ARCHIVE_ENTRIES.filter(function(e){try{return e.unlock(logs)}catch(err){return false}}).length;if(uc===0)return null;var nc=ARCHIVE_ENTRIES.filter(function(e){try{return e.unlock(logs)&&seenArchive.indexOf(e.id)<0}catch(err){return false}}).length;return h('button',{type:'button','aria-label':SDAC.l('아카이브','Archive'),className:'info-tag',style:{cursor:'pointer',color:nc>0?'#f0a030':'rgba(var(--ui-rgb),.7)',borderColor:nc>0?'rgba(240,160,48,.5)':'rgba(var(--ui-rgb),.2)',gap:4},onClick:function(){setRet('game');setPhase('archive')}},'ARC'+(nc>0?' '+nc+' ●':''))})(),
      (function(){var fc=(facility.completed||[]).length,fa=(facility.approved||[]).length,fp=(facility.pending||[]).length;var total=fc+fa+fp;if(total===0)return null;return h('button',{type:'button','aria-label':SDAC.l('시설','Facilities'),className:'info-tag',style:{cursor:'pointer',color:'var(--ui)',borderColor:'rgba(var(--ui-rgb),.4)'},onClick:function(){try{SFX.play('table_open')}catch(e){}setShowFacility(true)}},tt('scenario.facility',{done:fc,total:total},getLocale()==='en'?('FAC '+fc+'/'+total):('시설 '+fc+'/'+total)))})(),
      (function(){if(typeof RESEARCH_PROJECTS==='undefined'||typeof researchVisible!=='function')return null;var llogs=getLiveLogs(logs);if(llogs.indexOf('LOG-RES-OPEN')<0)return null;var vis=RESEARCH_PROJECTS.filter(function(pj){return researchVisible(pj,stats.day,act,llogs)});if(vis.length===0)return null;var done=(typeof researchDoneCount==='function')?researchDoneCount(research):0;var actn=(typeof researchActiveCount==='function')?researchActiveCount(research):0;var lbl=(getLocale()==='en'?('RES '+done+'/'+vis.length):('연구 '+done+'/'+vis.length))+(actn>0?' ▸':'');return h('button',{type:'button','aria-label':SDAC.l('연구','Research'),className:'info-tag',style:{cursor:'pointer',color:'var(--ui)',borderColor:'rgba(var(--ui-rgb),.4)'},onClick:function(){try{SFX.play('table_open')}catch(e){}setShowResearch(true)}},lbl)})(),
      logs.indexOf('LOG-EV-UNLOCK')>=0&&(function(){var act_=typeof getActiveEvidence==='function'?getActiveEvidence(logs).length:0;var tot_=typeof getCollectedEvidence==='function'?getCollectedEvidence(logs).length:act_;var lbl=act_===tot_?String(act_):(act_+'/'+tot_);/* 활성/누적 — 조합 소비로 줄어드는 게 오류처럼 보이지 않게 */return h('button',{type:'button','aria-label':SDAC.l('증거','Evidence'),className:'info-tag',style:{cursor:'pointer',color:'var(--ui)',borderColor:'rgba(var(--ui-rgb),.4)'},onClick:function(){try{SFX.play('table_open')}catch(e){}setShowEvidence(true)}},getLocale()==='en'?('EVD '+lbl):('증거 '+lbl))})(),
      h('button',{type:'button','aria-label':SDAC.l('설정','Settings'),className:'info-tag',style:{cursor:'pointer',marginLeft:'auto'},onClick:function(){setShowSettings(true)}},'☰'))),
    h(CardC,{key:curCard.id+'_'+stats.day+'_'+ct,card:curCard,research:research,photo:photo,wideRecord:wideRecord,onWideRecord:displayRecord[1],sessions:sessions,notes:actFlags.fieldNotes,sdac:actFlags.sdac,onReview:reviewReport,dutyEdition:dutyEdition,duty:actFlags.duty,cooldowns:cooldowns,act:act,trust:trust,logs:logs,onSwipe:swipe,autoComply:(function(){var lg=getLiveLogs(logs);return lg.indexOf('LOG-AUTO-ON')>=0&&lg.indexOf('LOG-AUTO-OFF')<0})(),onPreview:setPreview,getPreviewDelta:getChoicePreviewDelta,gi:gi,day:stats.day,modalActive:!!(daycut||showSettings||showFacility||showEvidence||showResearch||showTerminal),disabled:cardInputLocked,onOracleBlock:function(msg){setToastType('oracle');setToast(msg);clearToastAfter(2600);try{SFX.play('warn')}catch(e){}if(fxMode!=='off'){if(orovTimerRef.current)clearTimeout(orovTimerRef.current);setOrov(msg);orovTimerRef.current=setTimeout(function(){setOrov(null)},1200)}},onReply:function(msg){resetFeedback();setToast(msg);clearToastAfter(1500)}}),
    orov&&orovEl(),
    flashPrev&&flashPrevEl(),
    showSettings&&h(SettingsPanel,{onClose:function(){setShowSettings(false)},onMainMenu:returnToMainMenu,onReset:restart,onFullReset:fullReset,onLogs:function(){setShowSettings(false);setRet('game');setPhase('logs')},onArchive:function(){setShowSettings(false);setRet('game');setPhase('archive')},onSaveSnap:saveSnapshot,onLoadSnap:loadSnapshot,onFxModeChange:function(mode){setFxMode(mode);Save.set('ts_fxMode',mode)}}),
    showFacility&&h(FacilityPanel,{facility:facility,onClose:function(){setShowFacility(false)},onApprove:approvePending,onToggleReward:toggleFacilityReward}),
    showResearch&&typeof ResearchPanel!=='undefined'&&h(ResearchPanel,{research:research,stats:stats,day:stats.day,act:act,logs:getLiveLogs(logs),onStart:startResearch,onClose:function(){setShowResearch(false)}}),
    showEvidence&&h(EvidencePanel,{logs:logs,onClose:function(){setShowEvidence(false)}}),
    glitchLevel===3&&fxMode!=='off'&&h(GlitchOverlay,{level:3,fxMode:fxMode,onComplete:function(){setGlitchLevel(0)}}),DEV&&h(DevMissionLauncher,{open:showDevPanel,onToggle:function(){setShowDevPanel(function(v){return !v})},onLaunch:launchDebugMission,onLaunchBriefing:launchDebugBriefing,onLaunchEnding:launchDebugEnding,onLaunchSting:launchDebugSting,onLaunchTriggerCard:launchDebugTriggerCard,onLaunchTimerCard:launchDebugTimerCard,onPreviewPanel:function(which){setDevPanel(which)},onPreviewMini:function(){try{var _mids=Object.keys((typeof FIELD_MINIGAME_LIBRARY!=='undefined'&&FIELD_MINIGAME_LIBRARY)||{});localStorage.setItem('ts_minigamesSeen',JSON.stringify(_mids));}catch(e){}setRet(phase);setPhase('miniguide');},onPreviewCctv:previewCctv,onPreviewOracleOv:previewOracleOv,onPreviewDayCut:previewDayCut,onPreviewCardFlash:previewCardFlash}),DEV&&devPreview()));
}
function PausedTab(){
  var en=getLocale()==='en';
  var game=Save.get('ts_game',null),canResume=!!(game&&game.stats);
  var heading=useRef(null);
  React.useLayoutEffect(function(){if(heading.current)heading.current.focus()},[]);
  return h('main',{id:'ts-stale-tab',className:'screen bf-screen',role:'alertdialog','aria-labelledby':'ts-tab-title','aria-describedby':'ts-tab-note',
      style:{minHeight:'100%',justifyContent:'center',alignItems:'center',padding:'24px 20px',overflowY:'auto'}},
    h('div',{className:'bf-wrap',style:{maxWidth:396,width:'100%'}},
      h('div',{className:'bf-panel',style:{padding:'24px 20px'}},
        h('div',{className:'bf-panel-h'},'ORACLE // SESSION'),
        h('h1',{id:'ts-tab-title',tabIndex:-1,ref:heading,style:{margin:'18px 0 10px',fontSize:19,lineHeight:1.45,color:'#e6f4f5',outline:'none',wordBreak:'keep-all'}},
          en?'This tab is paused':'이 탭의 진행을 멈췄습니다'),
        h('p',{id:'ts-tab-note',style:{margin:'0 0 20px',fontSize:14,lineHeight:1.75,color:'#bdd2dc',wordBreak:'keep-all'}},
          en?'Another tab changed your save. Actions here have been paused to protect your progress.':'다른 탭에서 저장 내용이 바뀌었습니다. 최신 기록을 보호하기 위해 이 탭의 입력과 저장을 중지했습니다.'),
        h('button',{type:'button',className:'btn bf-enter',onClick:playTab.rejoin,style:{width:'100%',minHeight:48,whiteSpace:'normal',fontSize:14,letterSpacing:0}},
          canResume?(en?'Continue from latest save':'최신 저장에서 이어하기'):(en?'Return to main menu':'메인 메뉴로 돌아가기')))));
}
var sessionRoot=ReactDOM.createRoot(document.getElementById('root'));
playTab.onPause=function(){
  // 이전 카드·임무를 내리면 해당 화면의 타이머와 이미지 준비도 정리된다.
  try{BGM.stopBootLoop();BGM.stop()}catch(e){}
  sessionRoot.render(h(PausedTab));
};
sessionRoot.render(h(App,{rejoin:playTab.takeRejoin()}));
