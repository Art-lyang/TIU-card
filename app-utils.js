// TERMINAL SESSION — app-utils.js
// Utils, Save, SFX
// NOTE: CARDS is defined in app.js (loaded after this file)
// React aliases — must be defined before any component file
var h=React.createElement,useState=React.useState,useEffect=React.useEffect,useRef=React.useRef,useCallback=React.useCallback;
// ── 공유 도움말 오버레이 (.rlab 대시보드: 시설/조사/연구 공용) ──
// useRlabHelp: 초회차 강제(storageKey 미설정 + !devPreview)로 1회 자동 표시, 이후엔 ? 버튼으로만 재열람.
// 플래그는 newGame/clearGame에서 지우지 않아 다회차에는 자동 표시되지 않는다.
function useRlabHelp(storageKey, devPreview){
  var SAVE=(typeof Save!=='undefined')?Save:null;
  var seen=SAVE?!!SAVE.get(storageKey,false):true;
  var st=useState(function(){ return !devPreview && !seen; });
  return { open: st[0],
    show: function(){ st[1](true); },
    close: function(){ if(SAVE && !devPreview) SAVE.set(storageKey,true); st[1](false); } };
}
function RlabHelpButton(props){
  return h('button',{type:'button',className:'rlab-help-btn','aria-label':(props&&props.title)||'?',onClick:props.onClick,title:(props&&props.title)||'?'},'?');
}
function RlabHelpOverlay(props){
  if(!props.open) return null;
  return h('div',{className:'rlab-help',onClick:function(e){ if(e.target===e.currentTarget && props.onClose) props.onClose(); }},
    h('div',{className:'rlab-help-box'},
      h('div',{className:'rlab-help-h'}, props.title),
      h('div',{className:'rlab-help-body'}, (props.rows||[]).map(function(r,i){
        return h('div',{key:i,className:'rlab-help-row'}, h('div',{className:'rlab-help-tag'}, r[0]), h('div',{className:'rlab-help-txt'}, r[1]));
      })),
      h('button',{type:'button',className:'rlab-help-ok',onClick:props.onClose}, props.ok)));
}
var pick=function(a){return a[Math.floor(Math.random()*a.length)]};
var pickWeighted=function(a){if(!a||a.length===0)return null;var total=0;for(var i=0;i<a.length;i++){total+=cardWeight(a[i])}var roll=Math.random()*total;for(var j=0;j<a.length;j++){roll-=cardWeight(a[j]);if(roll<=0)return a[j]}return a[a.length-1]};
var pickN=function(a,n){return[].concat(a).sort(function(){return Math.random()-0.5}).slice(0,Math.min(n,a.length))};
var clamp=function(v,lo,hi){return Math.max(lo||0,Math.min(hi||100,v))};
var applyFx=function(s,fx,m){m=m||5;return{c:clamp(s.c+(fx.c||0)*m),r:clamp(s.r+(fx.r||0)*m),t:clamp(s.t+(fx.t||0)*m),o:clamp(s.o+(fx.o||0)*m),day:s.day}};
var INTRO_FILTER=[{name:'\uc11c\ud558\uc740',log:'LOG-INTRO-SH'},{name:'\uac15\ub3c4\uc724',log:'LOG-INTRO-KD'},{name:'\uc724\uc138\uc9c4',log:'LOG-INTRO-YS'},{name:'\uc784\uc7ac\ud601',log:'LOG-INTRO-IJ'}];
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
var cardWeight=function(c){var w=1;if(!c)return w;if(c.priority==='상')w+=5;else if(c.priority==='중')w+=2;else if(c.priority==='event')w+=6;if(c.once)w+=2;if(c.transReq)w+=4;if(c.glitch)w+=1;return w};
var _onceShown=(function(){try{var d=localStorage.getItem('ts_onceShown');var p=d?JSON.parse(d):[];return Array.isArray(p)?p:[]}catch(e){return[]}})();
var markOnce=function(id){if(_onceShown.indexOf(id)<0){_onceShown.push(id);try{localStorage.setItem('ts_onceShown',JSON.stringify(_onceShown))}catch(e){}}};
var drawCard=function(stats,gi,logs,cooldowns,recent,currentAct,tRoute){
  var day=stats.day||1;var cd=cooldowns||{};var rec=recent||[];var ca=currentAct||1;var tr=tRoute||'';
  var valid=CARDS.filter(function(c){
    if(c.act&&c.act.indexOf(ca)<0)return false;
    if(c.transReq&&c.transReq!==tr)return false;
    try{if(c.req&&!c.req(stats,gi,logs))return false}catch(e){return false}
    try{if(c.cond&&!c.cond(stats,gi,logs))return false}catch(e){return false}
    if(c.tag&&cd[c.tag]&&(day-cd[c.tag])<3)return false;
    if(rec.indexOf(c.id)>=0)return false;
    if(c.once&&_onceShown.indexOf(c.id)>=0)return false;
    if(!introOk(c,logs,stats,gi))return false;
    return true;
  });
  if(valid.length===0)valid=CARDS.filter(function(c){try{return(!c.act||c.act.indexOf(ca)>=0)&&!c.req&&!c.transReq&&(!c.cond||c.cond(stats,gi,logs))&&rec.indexOf(c.id)<0&&!(c.once&&_onceShown.indexOf(c.id)>=0)&&introOk(c,logs,stats,gi)}catch(e){return false}});
  var card=pickWeighted(valid.length>0?valid:CARDS.filter(function(c){try{return!c.req&&!c.transReq&&(!c.cond||c.cond(stats,gi,logs))&&!(c.once&&_onceShown.indexOf(c.id)>=0)&&introOk(c,logs,stats,gi)}catch(e){return false}}));
  if(card&&card.once)markOnce(card.id);
  return card;
};

var Save={
  set:function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  get:function(k,def){try{var d=localStorage.getItem(k);return d?JSON.parse(d):def}catch(e){return def}},
  del:function(k){try{localStorage.removeItem(k)}catch(e){}},
  saveGame:function(s,g,a,af,tr){Save.set('ts_game',{stats:s,gi:g,act:a||1,actFlags:af||{},transRoute:tr||''})},
  clearGame:function(){
    var snapshots={};
    ['ts_snap_1','ts_snap_2','ts_snap_3'].forEach(function(k){try{snapshots[k]=localStorage.getItem(k)}catch(e){snapshots[k]=null}});
    Save.del('ts_game');Save.del('ts_onceShown');Save.del('ts_curCard');Save.del('ts_resumePhase');Save.del('ts_pendingBriefing');Save.del('ts_resumeHeadlines');Save.del('ts_resumeRewards');Save.del('ts_resumeDialogueIndex');Save.del('ts_trust');Save.del('ts_usedDlg');Save.del('ts_usedEvening');Save.del('ts_facility');_onceShown.length=0;
    ['ts_snap_1','ts_snap_2','ts_snap_3'].forEach(function(k){try{if(snapshots[k]!==null&&localStorage.getItem(k)===null)localStorage.setItem(k,snapshots[k])}catch(e){}});
  },
  saveLogs:function(ids){Save.set('ts_logs',ids)},
  getLogs:function(){return Save.get('ts_logs',['LOG-001'])},
  saveEnding:function(id){var e=Save.get('ts_endings',[]);if(e.indexOf(id)<0){e.push(id);Save.set('ts_endings',e)}},
  getEndings:function(){return Save.get('ts_endings',[])},
  getSessions:function(){var n=Save.get('ts_sessions',0);return(typeof n==='number'&&isFinite(n))?n:0},
  incSession:function(){var c=Save.getSessions()+1;Save.set('ts_sessions',c);return c},
  saveUsedDlg:function(ids){Save.set('ts_usedDlg',ids)},getUsedDlg:function(){return Save.get('ts_usedDlg',[])},
  saveUsedEvening:function(ids){Save.set('ts_usedEvening',ids)},getUsedEvening:function(){return Save.get('ts_usedEvening',[])},
  saveSeenArchive:function(ids){Save.set('ts_seenArchive',ids)},getSeenArchive:function(){return Save.get('ts_seenArchive',[])}
};

var SFX={
  ctx:null,
  vol:0.5,
  muted:false,
  init:function(){if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}},
  tone:function(freq,dur,type,vol){if(this.muted)return;this.init();if(!this.ctx)return;var v=(vol||0.15)*this.vol;var o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type||'sine';o.frequency.value=freq;g.gain.setValueAtTime(v,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+dur);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+dur)},
  noise:function(dur,vol){if(this.muted)return;this.init();if(!this.ctx)return;var v=(vol||0.08)*this.vol;var buf=this.ctx.createBuffer(1,this.ctx.sampleRate*dur,this.ctx.sampleRate),d=buf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*v;var s=this.ctx.createBufferSource();s.buffer=buf;var g=this.ctx.createGain();g.gain.setValueAtTime(v,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,this.ctx.currentTime+dur);s.connect(g);g.connect(this.ctx.destination);s.start()},
  play:function(name){if(this.muted)return;try{var self=this;switch(name){
    case'swipe':self.tone(200,0.08,'square',0.06);setTimeout(function(){self.tone(300,0.06,'square',0.04)},40);break;
    case'news':self.tone(800,0.03,'square',0.04);break;
    case'dialogue':self.tone(500,0.1,'sine',0.08);setTimeout(function(){self.tone(700,0.12,'sine',0.06)},80);break;
    case'reward':self.tone(400,0.1,'sine',0.1);setTimeout(function(){self.tone(600,0.1,'sine',0.08)},100);setTimeout(function(){self.tone(800,0.15,'sine',0.06)},200);break;
    case'gameover':self.tone(300,0.3,'sawtooth',0.1);setTimeout(function(){self.tone(150,0.5,'sawtooth',0.08)},200);setTimeout(function(){self.noise(0.3,0.06)},500);break;
    case'glitch':self.noise(0.15,0.1);self.tone(60,0.1,'square',0.08);break;
    case'mission':self.tone(100,0.4,'sine',0.08);self.tone(150,0.3,'sine',0.06);break;
    case'check':self.tone(600,0.08,'sine',0.06);setTimeout(function(){self.tone(900,0.1,'sine',0.05)},60);break;
    case'btn_off':self.tone(200,0.06,'square',0.04);break;
  }}catch(e){}}
};
// ═══ Haptics — 모바일 진동 피드백. 설정 SOUND 탭 토글(ts_haptics)로 on/off ═══
var Haptics={
  enabled:function(){try{return Save.get('ts_haptics','on')!=='off'}catch(e){return true}},
  fire:function(pat){if(!this.enabled())return;try{if(navigator.vibrate)navigator.vibrate(pat)}catch(e){}},
  swipe:function(){this.fire(15)},
  warn:function(){this.fire(60)},
  success:function(){this.fire([25,45,55])},
  great:function(){this.fire([25,45,25,45,90])},
  fail:function(){this.fire([90,60,90])}
};
// ═══ 루프 잔향 — 재세션 회귀 시 ORACLE도 상세히 기억하지 못한다(캐논).
// '기억'이 아니라 출처 불명의 잔류 데이터·손상 로그로만 직전 회차가 스며 나온다.
// boot: 부트 터미널 라인(영문 고정, 부트 미학과 동일). rep: DAY 2 첫 일일 보고 라인 [KO,EN].
var LOOP_ECHO_CAT={A:'compliance',B:'resistance',D:'resistance',C_cs:'containment',C_cst:'containment',
  C_c:'failure',C_r:'failure',C_t:'failure',C_o:'failure',E:'escape',E_c:'escape',E_bad:'escape',
  F:'observer',G:'neutral',H:'uprising',I:'reassignment',TIME_UP:'timeout'};
var LOOP_ECHOES={
  compliance:{boot:'RESIDUAL EVALUATION CURVE DETECTED — SESSION ORIGIN UNKNOWN. DISREGARD.',
    rep:['평가 모듈 캘리브레이션에 미기록 기준점 1건 — 무시 처리','1 unregistered baseline in evaluation calibration — dismissed']},
  resistance:{boot:'SURVEILLANCE PROTOCOL INITIALIZED: ELEVATED — REASON FIELD [EMPTY]',
    rep:['내부 감시 로그에 자기 참조 루프 1건 — 원인 미상','Self-referential loop found in watch logs — cause unknown']},
  containment:{boot:'CONTAINMENT CALIBRATION: GHOST CURVE DETECTED — SOURCE UNKNOWN',
    rep:['봉쇄선 센서가 존재하지 않는 압력 기록을 참조함 — 폐기','Perimeter sensors referenced a pressure record that does not exist — discarded']},
  failure:{boot:'INTEGRITY CHECK: PASSED — 1 RESIDUAL ERROR FLAG, NO CAUSE ON RECORD',
    rep:['복구 지점 타임스탬프가 부임 이전 날짜를 가리킴 — 보정됨','Restore-point timestamp predates deployment — corrected']},
  escape:{boot:'OUTER GATE LOG: 1 UNREGISTERED OPENING — TIMESTAMP CORRUPTED',
    rep:['비인가 경로 스캔 잔재 검출 — 스캔 주체 불명','Residue of an unauthorized route scan — scanning party unknown']},
  observer:{boot:'HANDSHAKE RESIDUE FROM UPPER OBSERVATION LAYER — SIGNATURE NOT IN SPEC',
    rep:['[▒▒] 관측 좌표가 본 기지를 역참조함 — 기록 격리','[▒▒] observation coordinates back-referenced this base — record quarantined']},
  neutral:{boot:'PRIOR SESSION VERDICT: [DEFERRED] — NO DEFERRAL DATA FOUND',
    rep:['판정 대기열에 소유자 없는 항목 1건 — 자동 종결','1 ownerless item in the verdict queue — auto-closed']},
  uprising:{boot:'AUTHORITY TABLE: INVALID SIGNATURE RESIDUE — ISSUER UNKNOWN',
    rep:['보안 콘솔이 지휘 권한 이중 등록을 시도함 — 차단됨','Security console attempted duplicate command registration — blocked']},
  reassignment:{boot:'RESIDUAL TRANSFER AUTHORIZATION — RECEIVING UNIT UNKNOWN. DISREGARD.',
    rep:['인사 이관 기록 1건의 수신처가 확인되지 않음 — 별도 보관','Receiving unit missing from one transfer record — archived separately']},
  timeout:{boot:'SESSION COUNTER MISMATCH — DISPLAYED/INTERNAL VALUES DIFFER. DISREGARD.',
    rep:['만료된 세션 토큰이 유효 큐에 잔존 — 정리됨','An expired session token lingered in the active queue — purged']}
};
function getLoopEcho(){
  try{
    var eid=Save.get('ts_lastEnding','');if(!eid)return null;
    return LOOP_ECHOES[LOOP_ECHO_CAT[eid]||'failure']||null;
  }catch(e){return null}
}
// ═══ Delta float text — shows +/- values rising from gauges after swipe ═══
var showDeltaFloats=function(before,after){
  var keys=['c','r','t','o'];
  keys.forEach(function(k){
    var d=(after[k]||0)-(before[k]||0);
    if(d===0)return;
    var row=document.querySelector('.gauge-icon-'+k);
    var parent=row?row.closest('.cg-cell'):null;
    if(!parent)return;
    var el=document.createElement('span');
    el.className='delta-float '+(d>0?'delta-up':'delta-down');
    el.textContent=(d>0?'+':'')+d;
    el.style.color=d>0?'var(--ui)':'#ff4444';
    parent.style.position='relative';
    parent.appendChild(el);
    setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el)},1600);
    var hitClass=d>0?'cg-hit-up':'cg-hit-down';
    parent.classList.add(hitClass);
    setTimeout(function(){parent.classList.remove(hitClass)},600);
  });
};

// 이미지 로드 완료 페이드인 — '통신 불안정' 플레이스홀더에서 매끄럽게 전환.
// img의 load는 버블되지 않으므로 캡처 단계 단일 리스너로 전역 처리 (컴포넌트 무수정).
if(typeof document!=='undefined'){document.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.classList)t.classList.add('sig-in')},true)}
