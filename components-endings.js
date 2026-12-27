// components-endings.js - SESSION ARCHIVE / ending trophy gallery
var tt=function(path,params,fallback){if(typeof t==='function'){var v=t(path,params);return(v&&v!==path)?v:(fallback||path)}return fallback||path};
var getLocale=function(){return (window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale())||'ko'};

var ENDING_CATALOG = [
  { id:'A', name:'완벽한 도구', hint:'ORACLE의 최고 운용자가 되어 임시 권한을 끝까지 수행한다.', category:'compliance' },
  { id:'B', name:'각성', hint:'진실의 편린을 목격하고 ORACLE의 구조를 의심한다.', category:'resistance' },
  { id:'C_cs', name:'봉쇄 성공', hint:'한국지부 안정화를 지나치게 완성한다.', category:'containment' },
  { id:'C_cst', name:'자충수', hint:'봉쇄 성공이 스스로의 권한 종료로 되돌아오게 만든다.', category:'containment' },
  { id:'C_c', name:'봉쇄 붕괴', hint:'봉쇄선이 무너질 만큼 containment를 잃는다.', category:'failure' },
  { id:'C_r', name:'자원 고갈', hint:'기지가 움직일 물자를 모두 잃는다.', category:'failure' },
  { id:'C_t', name:'신뢰 상실', hint:'동료들이 더는 지휘관을 따르지 않는다.', category:'failure' },
  { id:'C_o', name:'접속 차단', hint:'ORACLE이 지휘관의 접속 권한을 회수한다.', category:'failure' },
  { id:'D', name:'조용한 자유', hint:'반대편의 도움 없이 낮은 소리로 빠져나간다.', category:'resistance' },
  { id:'E', name:'탈출', hint:'비밀통로를 통해 기지 밖으로 살아나간다.', category:'escape' },
  { id:'E_c', name:'SIGNAL ACQUIRED', hint:'탈출 도중 신호가 먼저 붙잡힌다.', category:'escape' },
  { id:'E_bad', name:'LOST IN TRANSIT', hint:'통신과 목소리 사이에서 길을 잃는다.', category:'escape' },
  { id:'F', name:'[데이터 손상]', hint:'OBSERVER 레이어의 승인을 따라 데이터가 깨지는 지점까지 간다.', category:'observer', hidden:true },
  { id:'G', name:'관망자', hint:'어느 쪽도 완전히 선택하지 않은 채 마지막까지 남는다.', category:'neutral' },
  { id:'H', name:'기지 점거', hint:'독립 인프라와 간부 신뢰를 모아 기지를 스스로의 손에 둔다.', category:'uprising' },
  { id:'TIME_UP', name:'세션 만료', hint:'35일 임시 파견 기간을 넘겨 세션 종료 판정을 받는다.', category:'timeout' },
  { id:'I', name:'영전', hint:'ORACLE 단말에 도착한 상급 보직 제안을 수락하고 기지를 떠난다.', category:'compliance' }
];

var ENDING_CATEGORY_META = {
  compliance:  { label:'ORACLE 복종', labelEn:'ORACLE Compliance', color:'#4aaeee' },
  resistance:  { label:'저항', labelEn:'Resistance', color:'#f0a030' },
  containment: { label:'봉쇄', labelEn:'Containment', color:'#cc7722' },
  escape:      { label:'탈출', labelEn:'Escape', color:'#77cc99' },
  observer:    { label:'Observer', labelEn:'Observer', color:'#cc55cc' },
  neutral:     { label:'중립', labelEn:'Neutral', color:'#888888' },
  failure:     { label:'실패', labelEn:'Failure', color:'#aa4444' },
  uprising:    { label:'점거', labelEn:'Occupation', color:'#dd8800' },
  timeout:     { label:'만료', labelEn:'Timeout', color:'#6f8f9a' }
};

function EndingScreen(p) {
  var h = React.createElement;
  var ss = React.useState(null);
  var sel = ss[0], setSel = ss[1];
  var locale = getLocale();
  var isKo = locale === 'ko';
  var total = ENDING_CATALOG.length;
  var unlocked = p.endings || [];
  var unlockedIds = {};
  unlocked.forEach(function(id){ unlockedIds[id] = true; });
  var _visibleEndings = ENDING_CATALOG.filter(function(e){ return !(e.hidden && !unlockedIds[e.id]); }); // 히든 엔딩(옵저버)은 해금 전 앵범·카운트에서 제외
  total = _visibleEndings.length;
  var unlockedCount = _visibleEndings.filter(function(e){ return unlockedIds[e.id]; }).length;
  var progress = Math.round((unlockedCount / Math.max(1,total)) * 100);
  var getEndingView = function(id,fallback){ return (typeof tc === 'function') ? tc('endings',id,fallback||{}) : (fallback||{}); };
  var getMeta = function(cat){ return ENDING_CATEGORY_META[cat] || { label:cat, labelEn:cat, color:'#888' }; };
  var endingNo = function(id){ var i = ENDING_CATALOG.map(function(x){return x.id;}).indexOf(id); return i>=0 ? ('#'+('0'+(i+1)).slice(-2)) : ''; };

  function renderNarrative(lines){
    return h('div', { style: { fontSize:12, lineHeight:2, padding:'0 16px', maxWidth:460, margin:'0 auto', whiteSpace:'pre-wrap' } },
      (lines || []).map(function(line, i) {
        var text = String(line || '');
        var isCmd = text.indexOf('>') === 0 || text.indexOf('[') === 0;
        var isEmpty = text === '';
        return h('div', { key:i, style: { color:isCmd ? '#f0a030' : 'var(--ui)', fontFamily:isCmd ? "var(--font-ui)" : 'inherit', fontWeight:isCmd ? 'bold' : 'normal', minHeight:isEmpty ? 10 : 'auto' } }, isEmpty ? ' ' : text);
      })
    );
  }

  if (sel) {
    var lockedDetail = !unlockedIds[sel.id];
    var def = (typeof ENDING_DEFS !== 'undefined') ? ENDING_DEFS[sel.id] : null;
    var img = (!lockedDetail && typeof IMG !== 'undefined') ? IMG['ending_' + sel.id] : null;
    var narr = def && def.narrative ? def.narrative : null;
    var selView = getEndingView(sel.id,{name:sel.name,hint:sel.hint,narrative:narr});
    var viewNarr = selView.narrative || narr;
    // Replay shared scenes without consulting the live session or inventing a past choice.
    if(!lockedDetail&&viewNarr&&['B','G','C_cst','C_cs','C_c','C_t','C_o','E_c','E_bad','TIME_UP'].indexOf(sel.id)>=0)
      viewNarr=sessionEndingLines(sel.id,viewNarr,{logs:[]},!isKo);
    var meta = getMeta(sel.category);
    return h('div', { className:'screen' },
      h('div', { style: { width:'100%', maxWidth:500, padding:'20px 0', flex:1, overflowY:'auto' } },
        h('div', { style: { fontFamily:"var(--font-ui)", fontSize:11, color:'var(--ui-dim)', letterSpacing:2, textAlign:'center', marginBottom:8 } },
          (lockedDetail ? tt('endingGallery.hintCard', null, isKo ? 'ENDING HINT CARD' : 'ENDING HINT CARD') : tt('endingGallery.trophyCard', null, isKo ? 'ENDING TROPHY' : 'ENDING TROPHY')) + ' · ' + endingNo(sel.id)),
        h('div', { style: { textAlign:'center', marginBottom:12 } },
          h('span', { style: { display:'inline-block', fontFamily:"var(--font-ui)", fontSize:10, letterSpacing:1.5, color:meta.color, border:'1px solid '+meta.color, borderRadius:3, padding:'3px 8px', background:'rgba(0,0,0,.35)' } }, isKo ? meta.label : meta.labelEn)),
        lockedDetail ? h('div', { style: { margin:'0 auto 16px', maxWidth:460, minHeight:190, border:'1px solid rgba(240,160,48,.28)', borderRadius:4, background:'linear-gradient(180deg, rgba(20,14,4,.72), rgba(4,4,4,.92))', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:22, textAlign:'center' } },
          h('div', { style: { fontFamily:"var(--font-ui)", fontSize:11, color:'#f0a030', letterSpacing:2, marginBottom:10 } }, tt('endingGallery.locked', null, isKo ? '[미도달]' : '[Locked]')),
          h('div', { style: { fontSize:20, fontWeight:700, color:'#555', marginBottom:12 } }, selView.name || sel.name),
          h('div', { style: { fontSize:13, color:'#b8924a', lineHeight:1.7, maxWidth:360 } }, selView.hint || sel.hint)
        ) : null,
        img && h('img', { src:img, alt:selView.name, style: { width:'100%', maxWidth:460, display:'block', margin:'0 auto 14px', borderRadius:4, border:'1px solid rgba(var(--ui-rgb),.2)' } }),
        !lockedDetail && viewNarr && renderNarrative(viewNarr),
        h('div', { style: { display:'flex', gap:10, justifyContent:'center', marginTop:24 } },
          h('button', { className:'btn', style: { fontSize:12, padding:'8px 20px', marginTop:0 }, onClick:function(){ setSel(null); } }, tt('endingGallery.back', null, isKo ? '< 갤러리' : '< Gallery')),
          h('button', { className:'btn btn-amber', style: { fontSize:12, padding:'8px 20px', marginTop:0 }, onClick:p.onClose }, tt('endingGallery.close', null, isKo ? '닫기' : 'Close'))
        )
      )
    );
  }

  var rows = _visibleEndings.map(function(e) {
    var meta = getMeta(e.category);
    var locked = !unlockedIds[e.id];
    var img = (!locked && typeof IMG !== 'undefined') ? IMG['ending_' + e.id] : null;
    var eView = getEndingView(e.id,{name:e.name,hint:e.hint});
    return h('button', { key:e.id, type:'button', onClick:function(){ setSel(e); }, style: { position:'relative', background:locked ? '#080808' : 'var(--ui-bg)', border:'1px solid ' + (locked ? 'rgba(240,160,48,.18)' : meta.color), borderRadius:4, overflow:'hidden', cursor:'pointer', opacity:locked ? 0.68 : 1, padding:0, textAlign:'left', minHeight:208 } },
      h('div', { style: { height:118, background:img ? ('url(' + img + ') center/cover no-repeat') : 'linear-gradient(135deg,#050505,#15100a)', position:'relative', borderBottom:'1px solid rgba(var(--ui-rgb),.15)' } },
        locked && h('div', { style: { position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', fontFamily:"var(--font-ui)", color:'#3a2a12', letterSpacing:3 } },
          h('span', { style: { fontSize:25, lineHeight:1 } }, '?'),
          h('span', { style: { fontSize:9, marginTop:8 } }, tt('endingGallery.hint', null, 'HINT'))),
        !locked && h('div', { style: { position:'absolute', inset:0, background:'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,.58))' } }),
        h('div', { style: { position:'absolute', top:6, left:8, fontFamily:"var(--font-ui)", fontSize:9, letterSpacing:1, color:locked ? '#f0a030' : meta.color, background:'rgba(0,0,0,.58)', padding:'2px 6px', borderRadius:2 } }, endingNo(e.id)),
        h('div', { style: { position:'absolute', right:8, bottom:7, fontFamily:"var(--font-ui)", fontSize:9, letterSpacing:1.5, color:locked ? '#9a6c28' : '#7affc6' } }, locked ? tt('endingGallery.hintCardShort', null, 'HINT CARD') : tt('endingGallery.trophy', null, 'TROPHY'))
      ),
      h('div', { style: { padding:'10px 12px 12px' } },
        h('div', { style: { fontSize:13, fontWeight:'bold', color:locked ? '#8a6936' : 'var(--ui)', marginBottom:5 } }, locked ? tt('endingGallery.locked', null, isKo ? '[미도달]' : '[Locked]') : eView.name),
        h('div', { style: { fontSize:10, fontStyle:locked ? 'normal' : 'italic', color:locked ? '#9d7d45' : 'var(--ui-dim)', letterSpacing:0.2, lineHeight:1.55 } },
          locked ? (eView.hint || e.hint) : (tt('endingGallery.achieved', null, isKo ? '달성 완료' : 'Achieved') + ' - ' + (isKo ? meta.label : meta.labelEn)))
      )
    );
  });

  return h('div', { className:'screen' },
    h('div', { style: { width:'100%', maxWidth:520, padding:'20px 12px', flex:1, overflowY:'auto' } },
      h('div', { style: { fontFamily:"var(--font-ui)", fontSize:11, color:'var(--ui-dim)', letterSpacing:2, textAlign:'center', marginBottom:6 } }, tt('endingGallery.title', null, isKo ? 'SESSION ARCHIVE - 엔딩 갤러리' : 'SESSION ARCHIVE - ENDING GALLERY')),
      h('div', { style: { fontSize:12, color:'#888', textAlign:'center', marginBottom:12 } }, tt('endingGallery.summary', { sessions:p.sessions || 0, unlocked:unlockedCount, total:total }, isKo ? ('총 세션: ' + (p.sessions || 0) + '  |  엔딩 해금: ' + unlockedCount + ' / ' + total) : ('Sessions: ' + (p.sessions || 0) + '  |  Endings: ' + unlockedCount + ' / ' + total))),
      h('div', { style: { height:6, border:'1px solid rgba(var(--ui-rgb),.2)', background:'#050505', margin:'0 auto 18px', maxWidth:360, borderRadius:99, overflow:'hidden' } },
        h('div', { style: { width:progress + '%', height:'100%', background:'linear-gradient(90deg,#f0a030,#7affc6)' } })),
      h('div', { style: { display:'grid', gridTemplateColumns:'repeat(2, minmax(0, 1fr))', gap:10 } }, rows),
      h('button', { className:'btn btn-amber', style: { display:'block', margin:'24px auto 8px', fontSize:12, padding:'8px 20px' }, onClick:p.onClose }, tt('endingGallery.close', null, isKo ? '닫기' : 'Close'))
    )
  );
}

if (typeof window !== 'undefined') {
  window.EndingScreen = EndingScreen;
  window.ENDING_CATALOG = ENDING_CATALOG;
}

// ACT III → IV. Reconstruct the commander's paperwork from this session only.
// This view never looks at GI, an ending candidate, the next draw or earlier runs.
// ONCE alone cannot distinguish an approval from a refusal. A missing or
// contradictory entry must not invent a decision in an older save.
function commandHistory(logs,day,entries){
  var rows=entries||(typeof Journal!=='undefined'?Journal.read():[]);
  var seen=Object.create(null),today='';
  (rows||[]).forEach(function(e){
    if(!e||e.t!=='card'||!/^A[34]-COMPLY-0[1-4]$/.test(e.id))return;
    var third=e.id.charAt(1)==='3';
    if(!(e.day<=(third?28:35)&&e.day>=(third?14:29)&&e.day<=day))return;
    if(e.id in seen){seen[e.id]=null;return}
    seen[e.id]=e;
  });
  function confirmed(id){
    var e=seen[id];
    if(!e||(e.d!=='left'&&e.d!=='right')||logs.indexOf('ONCE-'+id)<0)return null;
    return (logs.indexOf('LOG-'+id)>=0)===(e.d==='right')?e:null;
  }
  var sign=confirmed('A4-COMPLY-03'),scan=confirmed('A4-COMPLY-01'),gate=confirmed('A4-COMPLY-02');
  var signed=logs.indexOf('LOG-A4-COMPLY-03')>=0;
  if(day>=14&&day<=28){
    Object.keys(seen).forEach(function(id){
      var e=confirmed(id);
      if(e&&Number(e.day)===day)today=id.slice(-1)+e.d;
    });
  }
  return {today:today,signed:signed,held:!!(sign&&sign.d==='left'),
    signDay:sign?Number(sign.day):0,
    refusedBoth:!!(!signed&&scan&&gate&&scan.d==='left'&&gate.d==='left')};
}

var FinalOrders=(function(){
  function read(logs,day,entries){
    var lg=logs||[],last=Object.create(null);
    var has=function(key){return lg.indexOf(key)>=0};
    var rows=entries||((typeof Journal!=='undefined')?Journal.read():[]);
    rows.forEach(function(e){
      if(!e||e.t!=='card'||typeof e.id!=='string'||!(e.day>=1&&e.day<=day)||(e.d!=='left'&&e.d!=='right'))return;
      if(!/^(RH-0[1-6]|RH-SAFE-01|A2-TRIAGE-01|CA4-G00[23]|CA4-R002B?|CE-021|CE-041|CE-042[B-F]?|A4-EVIDENCE-RELIEF-01)$/.test(e.id))return;
      if(/^(CE-|CA4-|A4-)/.test(e.id)&&e.day<29)return;
      if(/^RH-0[56]$/.test(e.id)&&(e.day<14||e.day>28))return;
      last[e.id.indexOf('CE-042')===0?'CE-042':e.id]=e;
    });
    var side=function(id){return last[id]&&last[id].d};
    var today=function(id){return last[id]&&last[id].day===day?side(id):null};
    // RH-06 only awards the plan for the left order. No plan does not prove refusal.
    var plan=has('LOG-RH-QUIET-FREEDOM'),split=!plan&&side('RH-06')==='right';
    var memo=has('LOG-RH-COUNTERMEMO'),medical=has('LOG-RH-MEDICAL');
    var query=has('LOG-RH-QUERYMAP'),patrol=has('LOG-RH-BLINDSPOT');
    var patrolReview=has('LOG-A2-TRIAGE-01')?Act2Orders.patrolState(day,rows):null;
    var compare=!patrolReview&&side('A2-TRIAGE-01')==='left'&&has('LOG-A2-TRIAGE-01');
    var paper=memo?'memo':query?'query':medical?'medical':patrol?'patrol':
      has('LOG-RH-SUMMARY')?'summary':patrolReview?'rollcall':compare?'compare':side('RH-05')==='right'?'official':'';
    return {command:commandHistory(lg,day,rows),plan:plan,split:split,paper:paper,medical:medical,patrol:patrol,query:query,memo:memo,patrolReview:patrolReview,
      active:!!(plan||split||paper),side:side,today:today,
      present:function(key){return !isOfficerAbsent(key,lg)}};
  }

  // The note is separate from the ORACLE directive. It says what Lee has in hand.
  function briefing(s,en){
    if(s.plan){
      if(s.memo)return en?'The two assessments go in the drawer, the evacuation list in my pocket. I know who will see the last person out. I will.':
        '두 판단이 갈린 보고서는 서랍에 넣었다. 대피 순서표는 안주머니에 넣었다. 마지막 한 명까지 내가 확인한다.';
      if(s.medical)return en?'I line up the B1 patient list with the evacuation roster. Some people will need an arm to lean on. I leave room for two names on those lines.':
        'B1 진료 명단을 대피 순서표 옆에 놓았다. 부축이 필요한 사람 옆에는 이름 하나를 더 적을 자리를 뒀다.';
      if(s.patrol)return en?'I fold the patrol map along the gap in camera coverage. I can still see the final line of the evacuation list. My place.':
        '카메라가 닿지 않는 구간을 따라 순찰 지도를 접었다. 그 밑으로 대피 순서표의 맨 아랫줄이 보인다. 내 자리다.';
      return en?'I start at the bottom of the evacuation list. If someone turns back for a friend, I need to be there to see them.':
        '대피 순서표를 맨 아래부터 읽었다. 누군가 동료를 찾으러 거꾸로 뛰어오면, 그 사람과 마주칠 자리에 내가 있어야 한다.';
    }
    if(s.split)return en?'I asked them to keep the records apart. Now I need all three to answer one question. Who actually checked that everything was normal?':
      '기록을 따로 보관하라고 한 건 나다. 이제 한 가지를 확인하려면 세 곳에 물어야 한다. 누가 직접 보고 ‘정상’이라고 했나.';
    switch(s.paper){
      case 'memo':return en?'On the left, ORACLE’s assessment. On the right, mine. We read the same report and disagreed. I turn back a page to see what each of us based it on.':
        '왼쪽은 ORACLE의 판단, 오른쪽은 내 판단. 같은 보고를 읽고도 답이 갈렸다. 나는 뭘 보고 그렇게 썼더라. 앞장을 다시 펼쳤다.';
      case 'query':return en?'I trace the requests I asked to have mapped. The screen tells me when the answer came back. Where is the question that went out?':
        '분석을 지시했던 조회 기록을 따라가 봤다. 답이 돌아온 시각은 보인다. 처음에 무슨 질문을 보냈지?';
      case 'medical':return en?'The original chart I asked to keep says the patient came back. The summary says NORMAL. I want to know why they came back.':
        '따로 보관하라고 한 진료 기록에는 같은 사람이 두 번 왔다. 요약본엔 ‘정상’ 두 글자뿐이다. 두 번째엔 왜 왔을까.';
      case 'patrol':return en?'The missing sector is marked on our patrol map. It is absent from the central surveillance list. The next watch commander needs to see it in person.':
        '지부 순찰 지도에 표시한 사각지대는 중앙 감시 목록에 없다. 다음 근무조가 현장을 직접 확인하도록 해야겠다.';
      case 'summary':return en?'I asked for the official format. I turn to the page I let them put last. What would I have ordered if I’d read it first?':
        '형식만 맞추라고 했던 보고서를 꺼냈다. 뒤로 밀어 둔 한 장을 먼저 읽었다면, 그날도 같은 지시를 내렸을까.';
      case 'rollcall':return s.patrolReview.route==='left'?
        (en?'I remember the roster that had already marked the patrol returned. That day I called the post instead of signing it. I will wait for the actual headcount again.':
          '복귀 처리됐던 순찰조가 떠올랐다. 그날은 서명하기 전에 초소에 직접 무전을 보내 인원 확인을 지시했다. 이번에도 실제 인원 확인을 마칠 때까지 기다리기로 했다.'):
        (en?'I remember leaving the radio silent until the relief team could check the patrol in person. This time too, the signature will wait until someone has counted the people on site.':
          '회선을 열지 않고 교대조의 현장 확인을 기다렸던 일이 떠올랐다. 이번에도 현장에서 직접 인원을 확인하고 나서 서명하기로 했다.');
      case 'compare':return en?'Three accounts of the same incident. I asked for them to be checked against each other. I start with the first place they disagree.':
        '교차 검증을 지시한 자료 세 묶음을 펼쳤다. 같은 사건을 두고 처음으로 말이 엇갈리는 줄에 연필을 댔다.';
      case 'official':return en?'I let the system’s verdict go through on its own. The file no longer tells me whether I agreed.':
        '시스템의 판단만 올리라고 했다. 내가 거기에 동의했는지는 이 문서로 알 수 없다.';
      default:return '';
    }
  }

  // One short beat on existing evening screens. A signed-off call has its own last word.
  // A short consequence on the same evening, never a new call or a new card.
  function followUp(state,act,day,en){
    if(act===4&&state.signDay===day){
      if(state.signed)return en?'I signed the transfer. I’ll be the one to tell the night watch.':
        '인계서에 서명했다. 야간 근무조에는 내가 직접 얘기해야겠다.';
      if(state.held)return en?'I left the signature line blank. The handover is still on the schedule.':
        '서명란을 비워 뒀다. 인계 일정은 그대로 남아 있었다.';
    }
    if(act!==3)return '';
    switch(state.today){
      case '1left':return en?'The duty officer still has a live feed. If anyone crosses the fence, we can call the post ourselves.':
        '당직실 모니터에 철조망이 보인다. 누가 넘어오면 초소에 바로 연락할 수 있다.';
      case '1right':return en?'I asked to see the minute before the alert. The clip started at the alarm.':
        '경보가 울리기 직전에 무슨 일이 있었는지 보려고 영상을 돌려 봤다. 첫 장면부터 경보가 울리고 있었다.';
      case '2left':return en?'All seven names are still on the duty roster. If I take them off, I’ll need a reason I can give them.':
        '근무표에 일곱 명의 이름이 그대로 있다. 이 사람들을 빼려면 적어도 당사자한테 이유는 설명할 수 있어야 한다.';
      case '2right':return en?'I signed seven isolation orders. When I tried to explain why, all I had was a probability.':
        '일곱 명에게 격리 명령을 내렸다. 사유를 적으려니 손에 든 자료엔 확률만 나와 있었다.';
      case '3left':return en?'The original lab notes are still here. The figures are the same, but now I can read what the researcher crossed out.':
        '연구 일지 원본을 다시 펼쳤다. 수치는 보고서와 같았다. 연구원이 뭘 썼다가 지웠는지는 여기서만 볼 수 있었다.';
      case '3right':return en?'I tried to open the lab notes. I had to request access to a file I could read this morning.':
        '아침에 읽던 연구 일지를 다시 열었다. 이번에는 열람 신청서가 떴다.';
      case '4left':return en?'A voice on the radio asked for a spare battery. The night patrol had set out.':
        '무전기 너머로 여분의 배터리 좀 챙겨 오라는 소리가 들렸다. 야간 순찰조가 출발한 모양이다.';
      case '4right':return en?'The drone is on its second circuit. I nearly called the patrol to ask how the road looked.':
        '드론이 벌써 두 바퀴째다. 길 상태가 어떤지 물어보려고 무전기를 들었다가 도로 내려놨다.';
    }
    return '';
  }
  function evening(s,act,day,contact,en){
    if(!s.active)return '';
    if(act===3){
      if(day===28){
        var reply=contact&&signOff(s,contact,en);
        if(reply)return reply;
        if(s.plan)return en?'I run a finger down the list. There’s no one to call my name once I reach the bottom.':
          '명단을 짚어 내려갔다. 맨 끝에 가서 내 이름을 불러 줄 사람이 없다.';
        if(s.split)return en?'I write out my questions for the three offices. I won’t read the first reply to the next person.':
          '세 곳에 따로 물어볼 말을 적었다. 먼저 받은 답을 다음 사람에게는 읽어 주지 않기로 했다.';
        if(s.paper==='official')return en?'What was I about to write before I let the report go through?':'그때 보고서를 그대로 올리기 전에, 내가 뭘 쓰려고 했더라.';
        return en?'I cover the verdict with my thumb and read the report again. Would I have called this normal?':
          '판정란을 엄지로 가리고 다시 읽었다. 나도 이걸 정상이라고 봤을까.';
      }
      if(s.today('RH-06'))return s.plan
        ?(en?'The date is blank. I pencil in one job at the bottom of the list. Final head count.':'날짜 칸을 비워 뒀다. 명단 맨 아래에 연필로 ‘최종 인원 확인’이라고 적었다.')
        :(en?'I put the blank form away. The three originals will stay where they were written.':'빈 서식을 도로 넣었다. 원본 세 부는 각자 작성한 곳에 둔다.');
      if(s.today('RH-05'))return s.memo
        ?(en?'Two assessments on one page. I can no longer say I was just following orders.':'한 장에 두 판단이 남았다. 이제 지시대로 했다는 말로는 넘어갈 수 없다.')
        :(en?'One verdict went up. I still remember the sentence I left out.':'판정은 하나만 올렸다. 빼고 보낸 문장이 아직 생각난다.');
      if(day===26)return s.plan
        ?(en?'I time the walk back from the door. Someone may need help on the way out.':'출입문에서 안쪽으로 걸어오며 시간을 쟀다. 누군가는 마중을 나가야 한다.')
        :(en?'I write “Who checked?” in the margin. It’s the first question for the next shift.':'여백에 ‘확인한 사람은?’이라고 적었다. 다음 근무조에 가장 먼저 물어볼 말이다.');
      return '';
    }
    if(act!==4||day<29)return '';
    if(s.today('CE-042'))return s.today('CE-042')==='left'
      ?(en?'I told them we’d go together. Nobody left the doorway until I stood up.':'함께 가자고 했다. 내가 자리에서 일어날 때까지 아무도 문 앞을 떠나지 않았다.')
      :(en?'I said, “Not yet.” I’m still the one who has to tell them when.':'아직은 아니라고 했다. 그럼 언제냐는 물음에 답할 사람도 나다.');
    if(s.today('A4-EVIDENCE-RELIEF-01'))return s.today('A4-EVIDENCE-RELIEF-01')==='left'
      ?(en?'I moved the supplies up the line. The first person to notice was the one who always had to wait.':'보급 순서를 바꿨다. 제일 먼저 알아챈 건 늘 맨 끝에서 기다리던 대원이었다.')
      :(en?'Only the summary went up. The same name is still last in the queue.':'요약만 올렸다. 보급 순서 맨 끝에 어제와 같은 이름이 있다.');
    if(s.today('CE-041'))return s.today('CE-041')==='left'
      ?(en?'I accepted the recommendation. I have yet to give the order.':'권고안을 받았다. 지시는 아직 내리지 않았다.')
      :(en?'I turned down the recommendation. I owe them an answer in my own words.':'권고안을 거절했다. 이제 내 말로 답해야 한다.');
    if(s.today('CE-021'))return s.today('CE-021')==='left'
      ?(en?'I raised the alert. The first call back asked when the relief team would arrive.':'경계 태세를 올렸다. 돌아온 첫 무전은 교대조가 언제 오느냐는 말이었다.')
      :(en?'I accepted the forecast. I wrote down the time in case someone asks me why.':'예측 범위 안이라는 말을 믿었다. 나중에 이유를 묻거든 답할 수 있게 시각을 적어 뒀다.');
    if(day!==29)return '';
    return s.plan?(en?'One hand for the radio, the other for the door. I learn the first group’s names by heart.':'한 손엔 무전기, 다른 손으론 문을 잡아야 한다. 첫 조의 이름부터 외웠다.'):
      (en?'I leave the verdict blank until the last call comes in.':'마지막 교신이 끝날 때까지 판정란은 비워 둔다.');
  }

  function signOff(s,key,en){
    if(!s.present(key))return '';
    // Added after the call has ended. Do not insert lines into a saved chat's cursor.
    switch(key){
      case 'haeun':
        if(s.plan)return en?'Seo　“Commander, when you finish the count, leave the channel open. I’ll call your name.”':
          '서하은　“지휘관님, 다 세고 나서도 무전은 켜 두십시오. 마지막에 제가 지휘관님을 부르겠습니다.”';
        return en?'Seo　“I’ll leave the verdict covered, sir. Read it once before I tell you what I think.”':
          '서하은　“판정란은 가려 두겠습니다. 지휘관님이 먼저 읽어 보십시오. 제 의견은 그다음에 말씀드리죠.”';
      case 'doyun':
        if(s.plan)return en?'Kang　“I’ll count them at the door. When the last one’s through, I’m coming back for you.”':
          '강도윤　“문에서 한 번 더 세겠습니다. 마지막 사람 나가면 제가 지휘관님 모시러 옵니다.”';
        return en?'Kang　“I’ll tell you what I saw on patrol, sir. Leave the part I couldn’t see blank.”':
          '강도윤　“제가 순찰 돌면서 본 데까지만 말씀드리겠습니다. 안 보인 데는 비워 두십시오.”';
      case 'sejin':
        if(s.plan)return en?'Yoon　“If we stop in the hall, give us a minute. Someone may just need to catch their breath.”':
          '윤세진　“복도에서 잠깐 멈춰도 재촉하지 마세요. 숨만 고르면 다시 걸을 수 있는 분들이에요.”';
        return en?'Yoon　“Ask why they came back, Commander. My chart says ‘normal’ too. I still called them in again.”':
          '윤세진　“정상이라고 저도 써요. 그러고도 다시 오시라고 해요. 왜 그랬는지 한번 물어봐 주세요.”';
      case 'jaehyuk':
        if(s.plan)return en?'Lim　“I’ll leave the receiver on. Even if all you can do is tap the mic, I’ll hear you.”':
          '임재혁　“수신은 열어 둘게요. 말하기 곤란하시면 마이크만 톡, 두드리세요. 저한테 들려요.”';
        return en?'Lim　“Try reading the file from the bottom up. If you see the verdict first, the rest starts to look right.”':
          '임재혁　“맨 아래부터 한번 읽어 보세요. 판정부터 보면요, 나머지도 다 맞는 것 같거든요.”';
      default:return '';
    }
  }

  function closing(id,s,en){
    if(id==='A'&&s.command&&s.command.held)return en?
      'I left the signature line blank. ORACLE still took my name off the next duty roster.':
      '인계서에 서명하지 않았다. 그런데도 ORACLE은 내 이름을 다음 근무표에서 뺐다.';
    if(id==='TIME_UP'&&s.command){
      if(s.command.held)return en?'I put the unsigned form beneath the last watch log.':
        '서명하지 않은 인계서를 마지막 근무 일지 밑에 넣었다.';
      if(s.command.refusedBoth)return en?'I turned down the scans and kept my authority over the gates. Both decisions went into the final report.':
        '전원 검사와 초소 출입 명령에 공동 서명을 받자는 제안. 둘 다 거절한 이유를 보고서에 적었다.';
    }
    if(id==='B'){
      if(s.plan)return en?'I leave the list folded. There’s one entry I need to check before anyone moves.':
        '순서표는 접어 뒀다. 사람들을 움직이기 전에 확인할 대목이 하나 남았다.';
      if(s.split)return en?'The duty roster, the patient list, the transmission queue. Three times my finger stops at the same field.':
        '교대표, 환자 명단, 전송 대기 목록을 차례로 열었다. 세 번 다 같은 칸에서 손이 멈췄다.';
      if(s.memo)return en?'I draw a line under the first word where our two assessments differ.':
        '두 판단이 처음으로 갈리는 단어 밑에 줄을 그었다.';
      if(s.query)return en?'I follow the requests back to the first empty field.':'조회 기록을 거슬러 올라가다 처음 비어 있는 칸에서 멈췄다.';
      if(s.active)return en?'I take my thumb off the verdict. It’s not the answer I had in mind.':'판정란에서 엄지를 뗐다. 속으로 고른 답과 달랐다.';
    }
    if(id==='D'){
      if(s.split)return en?'The records stay where they are. No one says a name over the radio.':
        '기록은 세 곳에 그대로 뒀다. 무전으로 이름을 부르는 사람은 없었다.';
      if(s.plan&&s.medical)return en?'I mark the pairs first. I’ll check the corridor myself once they pass.':'함께 움직일 사람들을 둘씩 짚었다. 다 지나가면 복도 안쪽은 내가 확인한다.';
      if(s.plan&&s.memo)return en?'I lock the report in the drawer. Over the radio, I hear someone take a breath.':
        '보고서가 든 서랍을 잠갔다. 무전기 너머로 누군가 숨을 고르는 소리가 들렸다.';
    }
    return '';
  }
  function card(id,logs,day,en){
    if(day<14||!(/^(RH-0[2-6]|RH-SAFE-01|CA4-G00[15]|CA4-R00[15]B?|CE-021|CE-041|CE-042[B-F]?|A4-EVIDENCE-RELIEF-01)$/.test(id)))return null;
    var s=read(logs,day);
    var l=function(ko,english){return en?english:ko};
    function scene(voice,paras){return {voice:voice,msg:paras.filter(Boolean).join('\n\n')}}
    if(id==='RH-02'&&!s.present('doyun'))return scene('jungchul',[
      l('순찰 지도를 카메라 배치도 위에 겹쳤다. 두 화면이 맞물리는 지점에 길이 조금 비어 있다.',
        'I lay the patrol map over the camera grid. A short stretch of road falls between two frames.'),
      l('현장조가 직접 경계할 수 있다. 중앙 감시 목록에 등록하고 장비를 보강하면 앞으로 그 구간의 인원 이동도 계속 기록된다.',
        'The field team can watch it directly. Registering the sector for new surveillance equipment means every subsequent movement through it will also be recorded.')]);
    if(id==='RH-03'&&!s.present('sejin'))return scene('jungchul',[
      l('의무실에서 보낸 진료 기록. 같은 증상으로 두 번 온 사람이 여럿이다. ORACLE은 모두 정상 범위로 분류했다.',
        'Several people came to the infirmary twice with the same symptoms. ORACLE marked every case as within normal limits.'),
      l('의무실에 재진 명단을 따로 두고 계속 경과를 볼 수 있다. 중앙 의료망에 보내면 추가 진단을 받을 수 있지만 개인 자료도 함께 넘어간다.',
        'The infirmary can keep a separate list for monitoring repeat visits. Sending the charts to the central medical network would provide additional diagnostics and expose their personal records.')]);
    if(id==='RH-04'&&!s.present('jaehyuk'))return scene('jungchul',[
      l('단말기에 끝내지 못한 분석이 남았다. ORACLE이 어떤 순서로 기록을 읽는지, 조회 경로가 절반쯤 그려져 있다.',
        'An unfinished trace is still on the terminal. Half a map of the order in which ORACLE reads our files.'),
      l('질의 경로를 유지해서 요청과 응답 시각을 더 확인할 수 있다. 차단하고 정식 점검을 받으면 이 비교 기록은 끊긴다.',
        'Keeping the query route open would let us compare more request and response times. Closing it for formal inspection would end the comparison.')]);
    if(id==='RH-05')return scene(s.present('haeun')?'haeun':'jungchul',[
      l('[ORACLE 자동 진단] 분석 모듈 이상. 재동기화 대기 중.','[ORACLE DIAGNOSTIC] Analysis module fault. Resync pending.'),
      s.plan?l('대피 순서표를 뒤집었다. 화면에 남은 건 오늘 보고서 한 장이다.','I turn the evacuation list face down. Today’s report is still open.'):
        l('판정란에 벌써 ‘정상’이라고 찍혀 있다. 아직 내 의견은 쓰지도 않았다.','The verdict already reads NORMAL. I haven’t written my assessment yet.'),
      s.present('haeun')?l('서하은　“지휘관님, 동기화 전에 한 칸 더 만들 수 있습니다. 이쪽엔 ORACLE의 판단을 두고, 옆에 지휘관님 판단을 적을까요?”',
        'Seo　“Commander, I can add a column before the sync. Shall I put your assessment beside ORACLE’s?”'):
        l('동기화 전에 내 판단을 옆에 적을 시간이 있다.','There’s still time to put my assessment beside the system’s.')]);
    if(id==='RH-06')return scene(s.present('haeun')?'haeun':'jungchul',[
      s.memo?l('두 판단을 나란히 적었던 보고서 옆에 교대표와 환자 명단, 전송 대기 목록을 펼쳤다.',
        'I lay the shift roster, patient list and transmission queue beside the report with our two assessments.'):
        l('교대표와 환자 명단, 전송 대기 목록을 한 줄로 맞췄다.','I line up the duty roster, patient list and transmission queue.'),
      s.medical?l('진료 기록을 다시 봤다. 혼자 걸을 수 있는 사람과 부축이 필요한 사람이 같은 조다.',
        'I check the charts again. Some people on the same shift can walk out alone. Others will need help.'):
        l('전부 한꺼번에 움직이면 첫 교대부터 빈자리가 드러난다.','If we move everyone at once, the first shift change will give us away.'),
      s.present('haeun')?l('서하은　“한 장에 모으면 누가 먼저 나가야 할지 보입니다. 이게 넘어가면, 저쪽에도 보이겠죠.”',
        'Seo　“Put it all on one sheet and we’ll know who needs to leave first. If they get hold of it, so will they.”'):
        l('순서를 한 장에 적으면 누구든 볼 수 있다. 따로 두면 서로의 차례를 모른다.',
          'Anyone could read a single list. Keep the files separate and nobody knows whose turn comes next.')]);
    if(id==='RH-SAFE-01'&&(!s.present('jaehyuk')||!s.present('haeun')||s.plan||s.memo))return scene('jungchul',[
      l('[현장 비상망 · 한 번만 가동 가능]','[FIELD EMERGENCY NET · ONE USE]'),
      s.plan?l('대피 순서표와 보급 순서가 맞지 않는다. 먼저 나가야 할 사람의 몫이 맨 아래에 있다.',
        'The supply queue runs against our evacuation order. The first person out is due to be supplied last.'):
        l('보급 대기표에 밀린 이름들을 짚어 본다. 본부가 정한 순서대로는 늦는다.',
          'I run down the names still waiting for supplies. They can’t wait for their turn on headquarters’ list.'),
      l('현장끼리 물자를 돌릴 수 있다. 아니면 지금까지 모은 기록을 보내 본부를 설득해야 한다.',
        'We can reroute supplies ourselves or send our records to make the case to headquarters.')]);
    if(id==='CA4-G005'){
      var gap=s.side('CA4-G003'),clock=s.side('CA4-G002');
      var last=gap==='left'?l('다시 분석하라고 했던 3.7초. 원인은 아직 쓰지 못했다.','The 3.7 seconds I asked them to examine again. I still can’t fill in the cause.'):
        gap==='right'?l('그냥 넘기라고 했던 3.7초가 마지막 줄에서 또 걸린다.','The 3.7 seconds I let slide stop me again on the last line.'):
        clock==='left'?l('계속 추적하라고 했던 0.003초가 눈에 밟힌다.','I keep coming back to the 0.003 seconds I asked them to trace.'):
        s.memo?l('두 판단을 나란히 적던 때와 달리, 이번에는 내가 쓸 한 줄만 남았다.','I once had two columns for two assessments. This time I have one line to myself.'):'';
      return last?scene('jungchul',[l('최종 기록을 저장하면 이 단말기의 지휘 권한이 만료됩니다.',
        'Saving the final record will end command access on this terminal.'),last,l('마지막 줄에 무슨 말을 남길까.','What do I leave on the last line?')]):null;
    }
    if(id==='CA4-R005'||id==='CA4-R005B'){
      var path=s.side('CA4-R002B')||s.side('CA4-R002');
      var shortTeam=id==='CA4-R005B'||['haeun','doyun','sejin','jaehyuk'].some(function(k){return !s.present(k)});
      if(!path&&!s.split)return null;
      return scene('jungchul',[l('새벽 4시. 기지 외곽.','04:00. Outside the base.'),
        path==='right'?l('너무 위험하다고 했던 길이다. 멈춰 서서 한 번 더 어둠에 눈을 익힌다.','I called this route too dangerous. I stop to let my eyes adjust to the dark.'):
          path?l('마지막으로 검토한 지도에서 여기까지가 첫 구간이었다.','On the map I checked one last time, the first leg ended here.'):
            l('기록은 제각기 다른 곳에 두고 왔다.','We left the records in separate places.'),
        shortTeam?l('뒤에서 자갈이 구른다. 발소리가 다 멎을 때까지 기다렸다.','Gravel shifts behind me. I wait for the last footstep to fall.'):
          l('서하은, 강도윤, 윤세진, 임재혁. 네 사람이 내 옆에 섰다.','Seo Hae-eun, Kang Do-yun, Yoon Se-jin and Lim Jae-hyeok stand beside me.')]);
    }
    if(id==='A4-EVIDENCE-RELIEF-01'&&(s.active||!s.present('sejin')))return scene(s.present('sejin')?'sejin':'jungchul',[
      l('조사테이블에서 두 단서를 겹쳐 보니 보급이 끊기는 지점이 매번 같다.','I compare two leads at the investigation table. Supplies keep stalling at the same point.'),
      s.plan?l('먼저 이동할 조가 물자를 받으려면 뒤에 오는 조를 기다려야 한다.',
        'The first group to move has to wait for the one behind it to get supplies.'):
        l('요약본에는 물자 부족으로 적혀 있다. 원본에는 어느 조가 먼저 받았는지도 나온다.',
          'The summary says “shortage.” The originals show which team got the supplies first.'),
      s.present('sejin')?l('윤세진　“들어오는 양은 같아도 순서를 바꾸면 제때 줄 수 있어요.”',
        'Yoon　“We can get it to them in time with the same amount. We just have to change the order.”'):'']);
    if(!s.active)return null;
    if(id==='CE-021')return scene('jungchul',[
      l('봉쇄 구역 전역의 이변체 활동이 평시보다 340% 늘었다.','Aberrant activity across all containment sectors is up 340% from normal.'),
      l('[ORACLE] 예측 범위 내.','[ORACLE] Within predicted range.'),
      s.plan?l('경계를 올리면 교대가 늦어진다. 순서표 첫 조가 아직 근무 중이다.',
        'A higher alert will delay relief. The first group on the list is still on duty.'):
        l('‘범위 내’에 밑줄을 그었다. 어디까지를 예상했는지는 적혀 있지 않다.',
          'I underline “within.” The report never says what the range was.')]);
    if(id==='CE-041')return scene('oracle',[
      l('[ORACLE] PILEHEAD. 지휘 패턴 분석을 완료했습니다. 최종 권고안을 수신하시겠습니까?',
        '[ORACLE] PILEHEAD. Command pattern analysis complete. Receive final recommendation?'),
      s.plan?l('안주머니 위에 손을 얹었다. 종이 접힌 모서리가 만져진다.',
        'I put a hand over my pocket. I can feel the fold in the paper.'):
        l('내가 내린 지시들이 한 줄씩 올라간다. 그날 왜 그랬는지 묻는 칸은 없다.',
          'My orders scroll by, one by one. There’s no field for why I gave them.')]);
    if(/^CE-042[B-F]?$/.test(id)){
      var park=(id==='CE-042E'||id==='CE-042F')&&logs.indexOf('LOG-082')>=0&&logs.indexOf('LOG-SY-CUT')<0;
      if(!park&&!['haeun','doyun','sejin','jaehyuk'].some(s.present))return scene('jungchul',[
        l('새벽. 당직 채널에 현장 확인 요청이 들어온다.','A request for an on-site check comes in over the duty channel at dawn.'),
        l('[동행 여부 회신 바람]','[Confirm whether you will join the team]')]);
      return scene('jungchul',[
        l('새벽. 문밖에서 노크 소리가 난다.','A knock at the door before dawn.'),
        !s.present('haeun')&&!s.present('doyun')
          ?(park?l('박소영이 정리해 둔 두 기록을 닫았다. 서하은의 분석 로그와 강도윤의 마지막 작전 일지.','I close the two files Park So-young put in order. Seo’s analysis and Kang’s last field log.')
            :l('백업 단말기에서 서하은의 분석 로그와 강도윤의 마지막 작전 일지를 닫았다.','I close Seo’s analysis and Kang’s last field log on the backup terminal.'))
          :!s.present('haeun')?(park?l('박소영이 백업해 둔 서하은의 분석 로그를 닫았다.','I close the copy of Seo’s analysis that Park So-young saved.')
            :l('백업 단말기에서 서하은의 분석 로그를 닫았다.','I close Seo’s analysis on the backup terminal.'))
          :!s.present('doyun')?l('강도윤이 앉던 자리에 마지막 작전 일지가 놓여 있다.','Kang’s last field log lies on his empty chair.'):'',
        park?l('문을 열자 박소영이 맨 앞에 서 있다.','I open the door. Park stands at the front.'):'',
        s.plan?l('“지휘관님, 첫 조가 기다립니다. 지금 같이 나가시겠습니까?”','“Commander, the first group is waiting. Are you coming with us now?”'):
          l('“지휘관님, 다 같이 가서 확인하시죠. 보고서만 봐서는 모르겠습니다.”',
            '“Commander, come and see for yourself. We can’t tell from the report alone.”')]);
    }
    if(id==='CA4-G001'&&s.paper)return scene('jungchul',[
      s.plan?l('접어 둔 순서표 아래로 아직 검토하지 못한 보고서 한 장이 보인다.',
        'One unread report sticks out from under the folded roster.'):
        l('같은 보고서를 세 번 읽었다. 마지막 줄에서 자꾸 손이 멈춘다.','I’ve read the report three times. I keep stopping on the last line.'),
      s.present('doyun')?l('강도윤　“지휘관님. 아까부터 같은 줄만 보고 계십니다. 뭐가 있습니까?”',
        'Kang　“Sir, you keep looking at that line. What do you see?”'):
        s.present('jaehyuk')?l('임재혁　“지휘관님, 거기서 뭐 찾으셨어요?”','Lim　“Commander, did you find something there?”'):
        l('무전에 대고 할 말을 혼자 되뇌었다.','I rehearse my answer before I key the radio.')]);
    if(id==='CA4-R001'&&s.present('haeun')&&s.plan)return scene('haeun',[
      l('서하은　“지휘관님, 아날로그 회선이 연결됐습니다. ORACLE에는 통화 기록이 남지 않습니다.”',
        'Seo　“The analog line is up, Commander. ORACLE can’t log these calls.”'),
      l('“정해 둔 순서대로 한 조씩 부를 수 있습니다. 그런데 초소마다 전화가 울리면 당직자도 눈치챌 겁니다.”',
        '“I can call the teams in the order we agreed on. But the watch officer will notice phones ringing at every post.”')]);
    return null;
  }

  return {card:card,read:read,briefing:briefing,evening:evening,followUp:followUp,closing:closing};
})();

// Presentation only. Keep the trophy gallery and later sessions independent of this run.
// Keep the routes and choice effects intact. Only the visible briefing and attribution change.
function endingCardText(id,logs,day,en,original){
  function absent(key){return isOfficerAbsent(key,logs)}
  if(id==='CA4-C003')return LateRoutes.text(id,logs,en);
  if(id==='CA4-C005'&&typeof original==='string'){
    var state=commandHistory(logs,day);
    if(state.held)return (en?'I put off signing once. Now it’s time for the change of command.':
      '서명을 미뤄 둔 인계서가 다시 올라왔다. 어느새 교대 시간이다.')+'\\n\\n'+original;
    if(state.signed)return (en?'I already agreed to the transfer. All that’s left is the handover itself.':
      '지휘권 이관에는 이미 동의했다. 이제 인수인계 절차만 남았다.')+'\\n\\n'+original;
  }
  if(id==='CA4-ESCAPE-OFFER'){
    var channel=en?'The coded channel I saved lights up.':'저장해 둔 암호 채널에 불이 들어온다.';
    var call=absent('haeun')?
      (en?'Weber　“Commander, I’ve seen the reassignment order for Deputy Commander Seo. How many of you need a way out?”\nLee　“I’ll count again before we leave. Send the route first.”':
        '베버　“지휘관님, 서하은 부지휘관의 전출 명령은 확인했습니다. 지금 빠져나올 인원이 몇 명입니까?”\n이중철　“출발 전에 다시 세겠다. 경로부터 보내.”'):(en?["Weber　“Commander, this is my last call on this channel. How many are coming out?”", "Lee　“I’ll count again when we leave. Send the routes first.”"]:["베버　“지휘관님, 이 채널로 연락드리는 건 이번이 마지막입니다. 나갈 사람이 몇 명입니까?”", "이중철　“출발 전에 다시 세겠다. 경로부터 보내.”"]).join('\n');
    return channel+'\n\n'+call+'\n\n'+(en?'[Awaiting authorization to prepare extraction]':'[탈출 준비 승인 대기]');
  }
  if(id==='CA4-R005B'||(id==='CA4-R005'&&['haeun','doyun','sejin','jaehyuk'].some(absent)))
    return en?'04:00. Outside the base.\n\nI trace the names on the list with my thumb. There are gaps where people should be.\n\nBehind me, boots scrape the gravel. Everyone is waiting for me to move.':
      '새벽 4시. 기지 외곽.\n\n명단을 엄지로 짚어 내려간다. 이름을 불러도 대답이 돌아오지 않을 자리가 있다.\n\n등 뒤에서 군홧발에 자갈이 밀린다. 다들 내가 움직이기를 기다린다.';
  if(id==='RH-06'&&absent('haeun'))
    return en?'The shift roster, the patient list and the transmission queue lie side by side.\n\nIf people leave in small groups, the gaps won’t show up all at once. I turn over a blank form.':
      '교대표와 환자 명단, 전송 대기 목록을 나란히 놓는다.\n\n몇 명씩 나누면 한꺼번에 자리가 비지 않는다. 빈 서식 한 장을 뒤집는다.';
  if(!absent('jaehyuk'))return '';
  switch(id){
    case 'CA4-R002B':return en?'I unfold Kang’s last patrol map. A pencil line runs past the perimeter.\n\n03:00–05:00. A gap in surveillance.\n\nI follow the line with my finger, all the way out.':
      '강도윤의 마지막 순찰 지도를 펼친다. 봉쇄선 바깥까지 연필로 그은 선이 이어진다.\n\n새벽 3시부터 5시까지. 감시 공백.\n\n손가락으로 선을 따라가 본다. 기지 밖까지.';
    case 'CA4-O004':return (en?["A short line remains at the foot of the display. The author field is empty.", "“This record predates us. It was here before we connected.”"]:["단말기 하단에 짧은 문장이 남아 있다. 작성자 칸은 비어 있다.", "‘이 기록이 먼저다. 우리가 접속하기 전부터.’"]).join('\n\n');
    case 'CA4-O001':return en?'[Local diagnostic]\n\nAn unlisted layer is responding beneath ORACLE. The terminal fan falls silent.':
      '[단말기 자체 진단]\n\nORACLE 아래에서 목록에 없는 계층이 응답한다. 단말기 팬 소리가 멎는다.';
    case 'OBS-HINT-01':return en?'I reopen the unregistered element from LOG-012. It is still there after the cache clears.\n\n[UNREGISTERED OBSERVATION LAYER]\n[NOT DETECTED BY ORACLE]':
      'LOG-012의 미등록 요소를 다시 띄운다. 캐시를 지워도 그대로다.\n\n[UNREGISTERED OBSERVATION LAYER]\n[ORACLE 인식 불가]';
    case 'CE-001':return en?'The night diagnostic captured a string that flashed on the terminal for 0.2 seconds. Its source is missing.':
      '야간 점검 기록에 단말기 화면이 한 장 남았다. 0.2초간 나타난 문자열의 출처가 비어 있다.';
    case 'CE-004':return en?'[Local scan] A process is running outside ORACLE’s architecture. It is missing from ORACLE’s own list.':
      '[단말기 검사 기록] ORACLE 외부에서 작동하는 프로세스가 포착됐다. ORACLE의 목록에는 없다.';
    case 'C-HINT-SHELLTALKER':return en?'[Restricted file · Metadata only]\n\nSPEC-011 / Voice pattern learning / In storage\n\nA Shell Talker is being kept somewhere on this base.':
      '[접근 제한 문서 · 분류표만 열람 가능]\n\nSPEC-011 / 음성 패턴 학습체 / 보존 중\n\n기지 어딘가에 쉘 토커 한 개체가 보관돼 있다.';
    default:return '';
  }
}

// A single earlier order, captured before clearGame. No changes to eligibility,
// the journal, the ending album, or a future session. Only load its still on the result screen.
var EndingMemory=(function(){
  // Each pair holds the left/right choices in Korean, then English.
  function pair(koLeft,koRight,enLeft,enRight){
    return {left:[koLeft,enLeft],right:[koRight,enRight]};
  }
  function moment(image,ko,en,lines){return {image:image,title:[ko,en],lines:lines}}
  var past={
    'CA-003':moment('bg_comms','동쪽 초소 교대','East post changeover',pair(
      '다음 교대 때 두 조를 한자리에서 보겠다고 했다.','교대 기록을 닫고 초소로 직접 가 보기로 했다.',
      'I asked to meet both watches at the next changeover.','I closed the roster and decided to visit the post myself.')),
    'CA-004':moment('bg_forest','오전 순찰','Morning patrol',pair(
      '동쪽 초소를 나서는 순찰조에 돌아오는 대로 보고하라고 했다.','순찰조가 출발하자 숲길을 비추는 카메라부터 띄우게 했다.',
      'I told the patrol to call in when they got back to the east post.','As the patrol set out, I asked to see the camera feed from the forest trail.')),
    'CA-007':moment('card_scene_convoy','보급차 도착','Supply delivery',pair(
      '보급차가 예정보다 일찍 왔다. 의무실에서 기다리던 약부터 내리게 했다.','보급차 옆에 의무실 직원들이 와 있었다. 배분표에 적힌 순서대로 내리게 했다.',
      'The truck arrived early. I had them unload the medicine first.','The medical staff were waiting by the truck. I told the crew to follow the distribution list.')),
    'CA-010':moment('bg_base_coast','이틀간의 정비','Two clear days',pair(
      '날씨가 맑을 때 봉쇄선을 전부 점검하라고 했다.','날씨가 맑을 때 기지 안부터 정비하라고 했다.',
      'I gave the crews two clear days to inspect the entire perimeter.','I gave the crews two clear days to put the inside of the base in order first.')),
    'CA-018':moment('card_scene_journal','주간 운영 요약','Weekly summary',pair(
      '화면에서 사라진 문구를 메모지에 옮겼다. ‘편차 0.4%. 분류 보류.’','화면 아래에 한 줄이 잠깐 보였다. 잔상이겠거니 하고 요약을 닫았다.',
      'I copied the vanishing line onto a scrap of paper. “Deviation 0.4%. Classification pending.”','A line flickered at the foot of the screen. I put it down to an afterimage and closed the summary.')),
    'A2-COMPLY-02':moment('card_scene_reports','근무 평가','Personnel reviews',pair(
      '복귀가 늦은 대원에게 직접 사정을 듣고 싶었다. 면담을 계속하기로 했다.','이번 평가부터는 면담을 생략하고 ORACLE의 분석 결과를 쓰기로 했다.',
      'I wanted to hear why people came back late. I kept the interviews.','I agreed to use ORACLE’s analysis in place of interviews for the next review.')),
    'A2-COMPLY-03':moment('card_scene_rations','배급표','Ration sheet',pair(
      '밤새 밖에 있던 순찰조 얘기를 듣고 배급은 위원회에 맡겼다.','하루 배급량의 7.2%를 비축할 수 있다고 했다. 새 배급표를 승인했다.',
      'After hearing about the patrol that spent the night outside, I left rations to the committee.','They said we could put aside 7.2% of the daily ration. I approved the new schedule.')),
    'A3-COMPLY-01':moment('bg_control_room','감시 영상','Camera feeds',pair(
      '초소에 바로 연락할 수 있도록 지휘부에서도 실시간 영상을 보기로 했다.','영상 판독을 ORACLE에 맡기고 조치가 필요한 장면만 받기로 했다.',
      'We kept the live feed so we could call the post ourselves.','I asked ORACLE to review the footage and send only the clips that needed my attention.')),
    'A3-COMPLY-02':moment('card_scene_reports','일곱 명의 명단','Seven names',pair(
      '조사에서 혐의가 없다고 나온 일곱 명이었다. 격리할 근거가 더 필요하다고 답했다.','조사에서 혐의가 없다고 나온 일곱 명이었다. 나는 ORACLE의 예측을 믿고 격리를 지시했다.',
      'The inquiry had cleared all seven. I asked for more evidence before isolating anyone.','The inquiry had cleared all seven. I trusted ORACLE’s forecast and ordered them into isolation.')),
    'A3-COMPLY-03':moment('bg_lab','연구 일지 원본','Original lab notes',pair(
      '연구원들이 언제든 다시 볼 수 있게 원본은 연구실에 두라고 했다.','원본을 중앙 서버로 옮기도록 승인했다. 이관이 끝나자 지부의 사본이 삭제됐다.',
      'I told the lab to keep the originals where the researchers could consult them.','I approved the transfer of the originals to the central server. The branch copies were deleted.')),
    'A3-COMPLY-04':moment('bg_forest','야간 순찰','Night patrol',pair(
      '밤에는 직접 돌아보는 게 낫겠다고 했다. 야간 순찰조를 그대로 뒀다.','순찰조를 주간으로 돌렸다. 그날 밤부터는 드론만 떴다.',
      'I kept the patrol on foot after dark.','I reassigned the patrol to days. From that night on, only drones flew the route.')),
    'A4-COMPLY-02':moment('card_scene_egress','초소 출입 명령','Gate orders',pair(
      '비상시에는 내 지시만으로 문을 열 수 있어야 했다. 공동 서명 제안을 거절했다.','두 초소 모두 내 서명에 ORACLE의 서명이 있어야 문이 열리도록 바꿨다.',
      'In an emergency I needed to be able to open the gate on my own authority. I declined the second signature.','At both posts I made ORACLE’s signature a requirement alongside mine.')),
    'A4-COMPLY-03':moment('card_scene_journal','지휘권 이관 동의서','Transfer of command',pair(
      '인계서를 읽고 서명란은 비워 뒀다.','지휘권을 넘기겠다고 서명했다.',
      'I read the transfer form and left the signature line blank.','I signed the transfer of command.')),
    'LJC-REC-01':moment('card_scene_case','강원 동부 작전','Eastern Gangwon',pair(
      '실종자 명단 맨 위에 박상훈 중위의 이름이 있었다. 특재사에 원본 열람을 신청했다.','실종자 명단 맨 위에 박상훈 중위의 이름이 있었다. 지부에 남은 기록부터 찾아보기로 했다.',
      'Lt. Park Sang-hoon was first on the missing list. I asked SDAC for the original file.','Lt. Park Sang-hoon was first on the missing list. I started with the records we still had at the branch.')),
    'LJC-REC-03A':moment('card_scene_shortwave','박상훈 중위의 마지막 교신','Lt. Park’s last call',pair(
      '박 중위의 마지막 보고를 옮겨 적은 전사본을 내 자료함에 보관했다.','박 중위의 마지막 교신 전사본을 정보분석실에 보냈다. 사후 보고서와 대조해 달라고 했다.',
      'I kept the transcript of Lt. Park’s last report in my own files.','I sent the transcript of Lt. Park’s last call to Analysis to compare with the after-action report.')),
    'LJC-REC-03B':moment('card_scene_reports','강도윤의 작전일지','Kang’s operations log',pair(
      '강도윤이 보내 온 작전일지를 정보분석실에 넘겨 보고서와 대조하게 했다.','강도윤의 작전일지에서 확인할 수 있는 대목을 따로 표시해 사본을 보관했다.',
      'I passed Kang’s operations log to Analysis to check against the report.','I marked what I could verify in Kang’s log and kept a copy.')),
    'LJC-REC-04':moment('card_scene_case','강원 동부 재조사','Gangwon review',pair(
      '현장 보고와 대조 의견서를 첨부해 특재사에 재조사를 요청했다.','대조 의견서를 내 자료함에 넣었다. 재조사를 요청할지는 더 생각해 보기로 했다.',
      'I sent the field report and our comparison to SDAC and requested a new inquiry.','I filed the comparison and put off requesting a new inquiry.')),
    'CS-018':moment('card_scene_reports','서하은의 추천서','Seo’s recommendation',pair(
      '서하은의 전출이 결정되기도 전에 들어온 추천 요청이었다. 박소영에게 직접 경위를 묻기로 했다.','추천서를 보낸 기록이 지부에 없었다. 외부 교신부터 확인하라고 했다.',
      'The request predated Seo’s transfer. I decided to ask Park So-young about it myself.','The branch had no record of the letter going out. I ordered a check of external communications.')),
    'RH-SAFE-01':moment('bg_supply','비상 보급','Emergency supplies',pair(
      '보급 담당자에게 협조 명단을 건넸다. 물자를 융통할 수 있는 곳부터 연락해 보라고 했다.',
      '현장에 뭐가 얼마나 부족한지 알 수 있도록 기록을 모아 본부에 보냈다.',
      'I handed the supply officer our list of contacts and told him to arrange a loan of whatever they could spare.',
      'I sent headquarters the records that showed exactly what we were short of.')),
    'CA4-O002':moment('bg_comms','00:00:00.000','00:00:00.000',pair(
      '작성자 칸이 비어 있는 기록에 답을 남겼다.','작성자 칸이 비어 있는 기록을 지웠다.',
      'I answered a log entry with no author.','I deleted a log entry with no author.'))
  };
  // Prefer the incident the ending actually resolves, then a relevant earlier order.
  var answer={
    A:{
      'A4-COMPLY-03':pair(
        '다시 올라온 인계서였다. 지난번에 비워 둔 칸에서 커서가 깜빡였다.',null,
        'The form came back. The cursor blinked in the box I’d left blank.',null),
      'A3-COMPLY-03':pair(
        '책상 한쪽에 연구 일지가 펼쳐져 있었다. 지운 문장도 꾹 눌러 쓴 자국을 따라가면 읽을 수 있었다.',
        '마지막으로 연구 일지를 열어 봤다. 열람 신청서 위에 이관을 승인한 내 이름이 있었다.',
        'The notebook lay open on my desk. I could still read the crossed-out sentence in the indentations on the page.',
        'I tried to open the lab notes one last time. Above the access request was my own name, authorizing the transfer.'),
      'A3-COMPLY-01':pair(
        '화면 한쪽에서 초병이 다음 근무자에게 무전기를 건넸다. 내 근무도 곧 끝날 참이었다.',
        '마지막 교대 장면을 보려고 영상을 찾았다. 화면엔 ‘보고할 사항 없음’만 떠 있었다.',
        'In one corner of the feed, a sentry handed the radio to his relief. My watch was nearly over too.',
        'I looked for footage of the last change of watch. The screen said “Nothing to report.”'),
      'A3-COMPLY-04':pair(
        '순찰조가 복귀를 알렸다. 수고했다는 말 한마디는 내가 직접 해 주고 싶었다.',
        '순찰 완료 표시가 떴다. 수고했다고 말하려다 무전기를 내려놨다.',
        'The patrol called in. I wanted to thank them myself, while I still could.',
        '“Patrol complete.” I reached for the radio to thank them and put it back.'),
      'A2-COMPLY-02':pair(
        '면담 때마다 마지막으로 물었다. “더 할 얘기 있나?” 내 평가서엔 그런 항목이 없었다.',
        '내 근무 평가도 같은 양식이었다. 사정을 설명할 칸은 처음부터 없었다.',
        'I ended every interview with “Anything else you want to tell me?” Nobody asked me.',
        'My own review used the same form. There had never been a space to explain.'),
      'CA-003':pair(
        '교대표에 처음 보는 이름들이 늘어 있었다. 다음 교대 때는 내 이름도 빠질 것이다.',
        '부임 초에 찾아가겠다고 했던 초소에서 교대 보고가 왔다. 지휘관 앞으로 온 마지막 보고였다.',
        'There were new names on the roster. At the next changeover, mine would be gone.',
        'The post I’d wanted to visit sent a changeover report. It was the last one addressed to me.')
    },
    B:{
      'A3-COMPLY-03':pair(
        '보고서에 적힌 수치는 하나였다. 연구 일지에는 그 수치를 두 번이나 고쳐 쓴 흔적이 남아 있었다.',
        '보고서에 적힌 수치를 원본과 대조하려던 참이었다. 원본을 보려면 보고서를 작성한 쪽에 먼저 허락을 받아야 했다.',
        'The report gave a single figure. In the notebook I could see it had been changed twice.',
        'I wanted to check the figures against the originals. I needed permission from the very office that had sent the report.'),
      'LJC-REC-03A':pair(
        '박 중위의 보고는 ‘이상’으로 끝났다. 그 뒤에 무슨 일이 있었는지는 한 줄도 없었다.',
        '전사본에서 박 중위가 말한 건 그 지점을 확보했다는 것뿐이었다. 분대가 돌아왔다는 말은 없었다.',
        'Park’s report ended with “Over.” There wasn’t a word about what happened next.',
        'In the transcript Park said the position was secure. He never said his squad had made it back.'),
      'LJC-REC-03B':pair(
        '두 기록에서 같은 시각을 찾아 밑줄을 그었다. 강도윤의 팀은 그때 다른 지점에 있었다.',
        '사본 여백에 적어 둔 메모가 눈에 들어왔다. ‘강도윤의 팀이 직접 본 건 여기까지.’',
        'I underlined the same time in both records. Kang’s team had been somewhere else.',
        'I found the note I’d made in the margin. “This is as far as Kang’s team could see for themselves.”'),
      'LJC-REC-01':pair(
        '박상훈 중위의 이름 옆에 내 열람 신청 번호를 적었다. 답을 못 받은 질문도 기록에 남겨야 했다.',
        '지부에 남은 기록으로 어디까지 확인했는지 박상훈 중위의 이름 옆에 적었다. 나머지는 빈칸으로 뒀다.',
        'Beside Park’s name I wrote the number of my request. Unanswered questions belonged in the record too.',
        'Beside Park’s name I wrote what the branch files could establish. I left the rest blank.')
    },
    D:{
      'A3-COMPLY-04':pair(
        '무전기에서 익숙한 발소리가 들렸다. 순찰조가 어디쯤 왔는지 이제는 묻지 않아도 알았다.',
        '드론이 숲 너머로 사라졌다. 매일 밤 순찰 보고를 받아 온 덕에 언제 돌아올지 알았다.',
        'I heard familiar footsteps over the radio. By now I knew where the patrol was without asking.',
        'The drone disappeared beyond the trees. Every night I’d been told how long it took to make a circuit.'),
      'CA-004':pair(
        '처음 순찰을 보낼 땐 복귀 보고만 기다렸다. 오늘은 돌아올 시각을 정하지 않았다.',
        '화면으로만 보던 숲길이었다. 지도에 없는 돌계단이 나무 사이로 이어졌다.',
        'On that first patrol all I could do was wait for the call home. Today I set no return time.',
        'I knew the trail from the screen. Between the trees ran stone steps the map had never shown.'),
      'A2-COMPLY-03':pair(
        '배급위원이 내 몫까지 챙겨 놨다. 밤새 걸을 사람한테 한 끼는 더 줘야 한다면서.',
        '비축해 둔 식량을 꺼냈다. 오늘은 야간조에 한 끼씩 더 챙겨 줬다.',
        'The ration committee had packed food for me too. An extra meal for anyone walking through the night, they said.',
        'I opened the reserve. Tonight I gave everyone on the night watch an extra meal.')
    },
    TIME_UP:{
      'A3-COMPLY-02':pair(
        '마지막 근무 일지에 일곱 명을 격리하지 않은 이유를 한 사람씩 적었다.',
        '격리 명령서 일곱 장에 내 서명이 있었다. 다음 지휘관에게는 그 명령부터 다시 검토해 달라고 썼다.',
        'In the last watch log I wrote down why I had kept each of the seven out of isolation.',
        'Seven isolation orders bore my signature. I asked my successor to review those first.'),
      'A3-COMPLY-03':pair(
        '인계 목록의 ‘연구 자료 보관처’ 옆에 연구실 서가 번호를 적었다.',
        '인계 목록에 연구 일지를 첨부할 수 없어 원본 열람을 신청하는 방법을 적어 뒀다.',
        'On the handover list I wrote the shelf number where the lab kept its notes.',
        'I couldn’t attach the lab notes. I left instructions on how to request them.'),
      'A2-COMPLY-02':pair(
        '마지막 면담 메모에 ‘내일 마저 듣기로 함’이라고 적어 놨다. 내 임기는 오늘까지였다.',
        '다음 주 면담 일정이 왜 비었는지 묻다가 입을 다물었다. 면담을 없앤 건 나였다.',
        'I closed my interview notes. I’d promised to listen again the day after my assignment ended.',
        'Next week’s interview schedule was blank. It took me a moment to remember I’d canceled it myself.'),
      'CA-004':pair(
        '마지막 순찰조가 복귀했다. 보고를 받고도 한동안 무전기를 손에 쥐고 있었다.',
        '처음 순찰을 보냈던 숲길을 화면에 띄웠다. 교대조가 시야에서 사라질 때까지 그대로 뒀다.',
        'The last patrol called in. Long after they finished, I was still holding the radio.',
        'I put the forest trail back on screen and watched until the relief patrol disappeared from view.')
    },
    C_cs:{
      'A4-COMPLY-02':pair(
        '비상 개방을 누르자 내 이름이 승인 대기 명단에 올라갔다.',
        '내 서명 옆에 있던 두 번째 칸이 사라졌다. 이제 ORACLE의 이름만 남아 있었다.',
        'I pressed the emergency release. My name joined the list of people waiting for clearance.',
        'The second box beside my signature had vanished. Only ORACLE’s name remained.'),
      'CA-004':pair(
        '동쪽 초소에서 복귀 보고가 왔다. 대원들은 아직 문밖에 있었다.',
        '숲길 화면에 순찰조가 보였다. 맨 앞 대원이 출입증을 세 번째 갖다 댔다.',
        'The east post reported the patrol back. They were still on the far side of the gate.',
        'I saw the patrol on the forest feed. The first soldier tried his pass for the third time.')
    },
    C_cst:{
      'CS-018':pair(
        '추천서를 받았을 때는 날짜부터 확인했다. 박소영이 올린 이번 서류에선 결재란부터 찾았다.',
        '추천서가 거쳐 간 경로를 찾을 때처럼 발신 기록을 열었다. 이번에는 내 단말에서 나간 명령이었다.',
        'I’d checked the date first on the recommendation. On Park’s new report I went straight to the approval box.',
        'I traced the order as I’d traced the letter. This time the trail led to my terminal.'),
      'CA-010':pair(
        '그때 점검한 문은 모두 정상이었다. 안에서 열어 달라는 요청은 계속 들어왔다.',
        '정비를 마친 구역부터 출입 요청이 들어왔다. 문이 고장 났다는 신고는 한 건도 없었다.',
        'Every gate we’d inspected showed green. Requests to open them from inside kept coming.',
        'The first calls came from the sectors we’d repaired. Nobody reported a broken door.')
    },
    C_c:{
      'CA-010':pair(
        '점검표를 펴고 마지막으로 응답한 초소를 찾았다. 그 옆에 무전이 끊긴 시각을 적었다.',
        '정비를 마친 구역으로 대원들을 보내려 했다. 그쪽에서도 대피할 곳을 묻는 무전이 왔다.',
        'I found the last post to answer on the inspection sheet and wrote down when it went silent.',
        'I meant to send the crews to the sectors we’d repaired. They were calling to ask where to evacuate too.'),
      'CA-004':pair(
        '동쪽 초소가 복귀할 지점을 다시 물었다. 지도 위에서 짚어 줄 곳을 찾을 수 없었다.',
        '숲길을 비추던 화면이 끊겼다. 바로 옆 초소로 돌렸지만 그쪽도 먹통이었다.',
        'The east post asked again where to regroup. I couldn’t find a place to point to on the map.',
        'The forest feed went black. I switched to the next post. That feed was gone too.')
    },
    C_r:{
      'RH-SAFE-01':pair(
        '보급병　“명단에 있는 곳은 다 연락해 봤습니다. 마지막으로 통화한 쪽에서는 오히려 우리한테 약이 남느냐고 묻더군요.”',
        '보급병　“본부에서 수송차를 보낸답니다. 빨라도 내일 아침입니다.”',
        'Supply clerk　“I called everyone on the list. The last one asked if we had any medicine to spare.”',
        'Supply clerk　“Headquarters is sending a truck. Tomorrow morning at the earliest, sir.”'),
      'A2-COMPLY-03':pair(
        '배급위원이 야간조 인원수를 다시 세었다. 몇 번을 세어도 한 끼가 모자랐다.',
        '비축분을 꺼내라고 했다. 보급병이 말없이 마지막 배급표를 뒤집었다. 뒷장까지 지급 도장이 찍혀 있었다.',
        'The quartermaster counted the night watch again. We were still one meal short.',
        'I asked for the reserve. The supply clerk turned the last sheet over. Even the back was stamped ISSUED.'),
      'CA-007':pair(
        '의무실에서 상자를 돌려보냈다. 처음 약을 실어 보낼 때 쓴 상자였다. 안에는 빈 병만 가득했다.',
        '보급병이 배분표를 들고 기다렸다. 오늘은 첫 줄에 적힌 물자부터 내줄 게 없었다.',
        'The first medicine crate we unloaded came back from the infirmary, filled with empty vials.',
        'The supply clerk waited with the list. We couldn’t fill even the first line.')
    },
    C_t:{
      'A3-COMPLY-02':pair(
        '일곱 명의 이름을 하나씩 불렀다. 첫 번째 이름을 부를 때부터 무전기는 조용했다.',
        '무전기 옆에 격리 명단이 남아 있었다. 일곱 명을 빼고 다시 호출했다. 이번에도 아무도 답하지 않았다.',
        'I called all seven names. The radio was silent from the first.',
        'The isolation list was still by the radio. I tried again, skipping those seven names. Still nothing.'),
      'A2-COMPLY-02':pair(
        '면담 때 내 말을 자르고 들어오던 대원이 있었다. 오늘은 그 친구 목소리도 들리지 않았다.',
        '평가표에서 대원들 이름을 찾았다. 한 명씩 부르다 보니 입에 익지 않은 이름이 많았다.',
        'One soldier always interrupted me in interviews. Today even he was silent.',
        'I read the names on the assessment sheet aloud. Some I’d never spoken before.')
    },
    C_o:{
      'A3-COMPLY-03':pair(
        '원본은 연구실에 있었다. 그쪽으로 전화를 돌리려는데 내선 목록이 사라졌다.',
        '마지막으로 뜬 창은 원본 열람 신청서였다. 신청인 칸에 내 이름을 넣을 수가 없었다.',
        'The originals were in the lab. Before I could call, the directory vanished.',
        'The last window was the request for the originals. It wouldn’t accept my name.'),
      'LJC-REC-01':pair(
        '강원 동부 작전 기록의 열람 신청 내역을 열었다. 내 이름부터 화면에서 지워졌다.',
        '지부 자료함에서 박상훈을 검색했다. 이름을 다 입력하기도 전에 창이 닫혔다.',
        'I opened my request history for Eastern Gangwon. My name was the first thing to disappear.',
        'I searched the branch files for Park Sang-hoon. The window closed before I could finish his name.')
    },
    G:{
      'A3-COMPLY-01':pair(
        'ORACLE의 판독 결과 옆에 내가 영상을 돌려 본 시각도 적었다. 같은 장면을 보고도 보고할 내용은 달랐다.',
        '영상이 오지 않은 시간에 무슨 일이 있었느냐는 질문이 남았다. 아무 일도 없었다고 쓸 수는 없었다.',
        'Beside ORACLE’s finding I wrote when I’d watched the feed myself. We had different things to report.',
        'What happened in the hours without clips? I couldn’t write that nothing had happened.'),
      'CA-018':pair(
        '메모지를 꺼내 봤다. 나를 어떻게 분류할지 아직도 정하지 못한 모양이었다.',
        '주간 요약을 다시 열어 봤다. 그때 잠깐 보였던 문구는 어디에도 없었다.',
        'I unfolded the note. Apparently they still hadn’t decided how to classify me.',
        'I reopened the weekly summary. The line I’d glimpsed was nowhere to be found.'),
      'CA-004':pair(
        '복귀 시각을 적고 무전기를 내려놨다. 대원들이 돌아왔다는 것만큼은 내가 확인했다.',
        '숲길에서 대원들이 사라진 지점에 표시를 남겼다. 카메라로 확인할 수 있는 건 거기까지였다.',
        'I noted the time and put down the radio. I could at least confirm they were back.',
        'I marked the spot where the patrol left the frame. That was as far as the camera could see.')
    },
    H:{
      'A4-COMPLY-02':pair(
        '초소에서 물어왔다. “비상시엔 누구 지시로 문을 엽니까?”\n“지금처럼 내가 책임지겠네.”',
        '새 출입 절차에서 ORACLE의 이름을 지웠다. 두 번째 서명은 그날 초소를 맡은 당직관이 하도록 했다.',
        'Before the switchover the post asked who could open the gates in an emergency. “Still my call.”',
        'I struck ORACLE from the new gate procedure. The duty officer at the post would countersign.'),
      'A3-COMPLY-03':pair(
        '연구실 서가의 일지부터 새 서버에 등록하도록 했다. 첫 장에 연구원의 이름이 있었다.',
        '새 서버로 옮길 파일 목록에 연구 일지 원본이 없었다. 중앙에 넘긴 자료까지 되찾은 건 아니었다.',
        'I put the lab notebooks first on the list for the new server. Each began with a researcher’s name.',
        'The original lab notes were missing from the transfer list. Taking control wouldn’t bring back what we’d sent away.'),
      'CA-004':pair(
        '초소에서 물어왔다. “바뀌고 나면 복귀 보고는 어디로 합니까?” 나는 지휘관실 내선 번호를 불러 줬다.',
        '숲길 영상을 지휘관실로 바로 보내 달라고 했다. 이제 경보를 울릴지 결정하는 것도 우리 몫이었다.',
        '“Who takes our return calls after the switch?” I gave the post my extension.',
        'I asked for the forest feed in the command office. We would have to decide when to sound the alarm.')
    },
    E:{
      'LJC-REC-04':pair(
        '떠날 채비를 하면서 재조사 요청 번호를 수첩 안쪽에 옮겨 적었다. 박 중위의 이름을 잊을 일은 없었다. 번호는 자신이 없었다.',
        '떠나기 전에 대조 의견서를 한 번 더 읽었다. 박 중위의 마지막 보고가 적힌 쪽에서 손이 멈췄다.',
        'Before leaving I copied the inquiry number into my notebook. I’d never forget Park’s name. The number was another matter.',
        'I read the comparison once more before I left. My hand stopped on the page with Park’s last report.'),
      'CA-004':pair(
        '습관대로 복귀 보고를 하려다 손을 뗐다. 오늘은 내가 돌아갈 초소가 없었다.',
        '차창에 숲길이 비쳤다. 지휘관실에서 보던 화면에는 길이 여기까지 이어지는 게 나오지 않았다.',
        'Out of habit I reached for the radio to call in. There was no post for me to return to.',
        'I saw the trail through the window. The camera in my office had never shown how far it ran.')
    },
    E_c:{
      'A3-COMPLY-01':pair(
        '카메라가 돌아가는 소리가 났다. 지휘관실에서는 내 모습이 보일 거리였다.',
        '판독이 끝나는 데 몇 초나 걸렸더라. 지휘관실에서 영상을 기다릴 때는 짧게만 느껴졌다.',
        'I heard the camera turn. I was close enough for someone in my old office to see my face.',
        'How many seconds did the analysis take? It had seemed so quick while I waited for the clips in my office.'),
      'CA-004':pair(
        '초소에서 쓰던 복귀 신호가 무전에 잡혔다. 대답하면 내 위치까지 알려 주게 된다.',
        '고개를 들어 카메라를 찾았다. 지휘관실에 앉아 있을 때는 한눈에 들어오던 길이었다.',
        'I heard the return signal we used at the post. An answer would give away my position.',
        'I looked up for the camera. Back in my office I could see this whole stretch at a glance.')
    },
    E_bad:{
      'LJC-REC-03A':pair(
        '박 중위의 보고를 몇 번이나 읽었다. 전사본에는 목소리가 없었다.',
        '정보분석실에 넘긴 건 글로 옮긴 교신이었다. 목소리까지 대조할 수는 없었다.',
        'I’d read Park’s report so many times. There was no voice on that page.',
        'What I’d sent to Analysis was a transcript. There was no voice to compare.'),
      'LJC-REC-01':pair(
        '박 중위의 마지막 교신을 듣고 싶어서 그토록 원본을 찾아다녔다.',
        '기지에 남은 서류를 뒤질 때마다 박 중위가 마지막으로 한 말을 속으로 따라 읽었다.',
        'I’d spent all that time looking for the original just to hear Park’s last call.',
        'Whenever I searched the branch files, I could hear Park’s last words in my head.')
    },
    F:{
      'CA4-O002':pair(
        '내 답이 먼저 나타났다. 그 아래에 내가 아직 쓰지 않은 문장이 한 줄 더 있었다.',
        '지운 기록이 다시 열렸다. 작성자 칸에서 커서가 깜빡였다.',
        'My reply appeared first. Under it was a sentence I hadn’t typed yet.',
        'The deleted entry reopened. The cursor blinked in the author field.'),
      'CA-018':pair(
        '메모지를 모니터 옆에 댔다. 화면에 두 번째 줄부터 떠올랐다. ‘분류 보류.’',
        '이번에는 눈을 감아도 그 한 줄이 읽혔다. ‘분류 보류.’',
        'I held the slip beside the screen. The second line appeared first. “Classification pending.”',
        'This time I could read the line even with my eyes closed. “Classification pending.”')
    },
    I:{
      'LJC-REC-03A':pair(
        '발령장을 받자마자 내 자료함을 열었다. 전사본 옆의 음성 원본은 여전히 열람할 수 없었다.',
        '인수인계 목록에서 정보분석실에 보낸 전사본을 찾았다. 대조가 끝나면 누구에게 보고할지 적는 칸에서 멈췄다.',
        'When the offer came I went straight to my files. I could read the transcript. I still couldn’t play the recording.',
        'I found the transcript on the handover list. I stopped at the field for who should receive the comparison.'),
      'LJC-REC-03B':pair(
        '정보분석실에 맡긴 작전일지 사본이 미결 목록에 있었다. 이번에는 내가 먼저 지부를 떠난다.',
        '강도윤의 작전일지 사본을 덮었다. 새 보직에서 이 자료를 다시 볼 수 있을지는 발령장에 없었다.',
        'Kang’s log was still on the list of pending reviews. I’d be leaving before it was done.',
        'I closed my copy of Kang’s log. My new orders said nothing about whether I could ever open it again.'),
      'LJC-REC-01':pair(
        '새 보직의 권한 목록에서 제일 먼저 찾은 건 강원 동부 작전 기록의 열람 권한이었다.',
        '발령장을 읽다가 지부에 남겨 두고 갈 서류들이 생각났다. 박 중위의 이름이 적힌 그 명단도 있었다.',
        'The first thing I looked for in my new clearance was access to the Eastern Gangwon file.',
        'I thought of the files I’d have to leave here. The one with Park’s name on it, too.')
    }
  };
  function verify(e,logs,day){
    if(!Number.isInteger(e.day)||e.day<1||e.day>=day||e.day>35||
       (e.d!=='left'&&e.d!=='right')||logs.indexOf('ONCE-'+e.id)<0)return false;
    var card=getDefinedCard(e.id),act=e.day<5?1:e.day<14?2:e.day<29?3:4;
    if(!card||!card.once||!card[e.d]||card.act.indexOf(act)<0||(e.act!=null&&e.act!==act))return false;
    var proof=card[e.d].log;
    if(proof&&[].concat(proof).some(function(k){return logs.indexOf(k)<0}))return false;
    // A subsequent LJC-REC-05 can log a second disposition for the same transcript.
    var other=card[e.d==='left'?'right':'left'].log;
    if(other&&other!==proof&&logs.indexOf(other)>=0){
      if(e.id!=='LJC-REC-03A'||logs.indexOf('LOG-SHELL-REVIEW-ACK')<0)return false;
    }
    return true;
  }
  function pick(id,run,day,rows){
    var choices=answer[id],seen=Object.create(null),logs=run.logs||[];
    if(!choices||!Array.isArray(rows)||!Number.isInteger(day))return null;
    rows.forEach(function(e){
      if(e&&e.t==='card'&&Object.prototype.hasOwnProperty.call(choices,e.id))seen[e.id]=e.id in seen?null:e;
    });
    var ids=Object.keys(choices);
    for(var i=0;i<ids.length;i++){
      var k=ids[i],e=seen[k];
      if(!e||!verify(e,logs,day)||!choices[k][e.d][0])continue;
      if(run.commandOrder&&run.commandOrder.id===k)continue;
      // Only a subsequent, confirmed transfer resolves a previously unsigned form.
      if(k==='A4-COMPLY-03'&&!(run.approvedHandover||(run.direct&&run.cardId==='CA4-C005')))continue;
      return {id:k,d:e.d,day:e.day};
    }
    return null;
  }
  function text(id,event,en){
    if(!event||!answer[id]||!answer[id][event.id])return null;
    var before=past[event.id],lang=en?1:0;
    return {image:before.image,title:before.title[lang],day:event.day,
      then:before.lines[event.d][lang],now:answer[id][event.id][event.d][lang]};
  }
  return {pick:pick,text:text};
})();

// Capture only the evidence needed for this ending, before the session is cleared.
// Nothing here writes a LOG, rerolls an event, or decides which ending is shown.
function endingEvidence(id,run,stats,trust,mission){
  var journal=typeof Journal!=='undefined'?Journal.read():[];
  var memory=stats&&EndingMemory.pick(id,run,stats.day,journal);
  if(memory)run.memory=memory;
  if(!run.direct&&(id==='A'||id==='TIME_UP')&&stats&&run.logs){
    var history=commandHistory(run.logs,stats.day,journal);
    if(history.held)run.transferDecision='held';
    else if(history.refusedBoth)run.transferDecision='refusedBoth';
  }
  if(run.direct||['B','D','G','C_r'].indexOf(id)<0||typeof Journal==='undefined')return;
  function chose(card,side,day){
    return journal.some(function(e){
      return e&&e.t==='card'&&e.id===card&&e.d===side&&(day==null||e.day===day);
    });
  }
  if(id==='B')run.clockClue=chose('CE-002','left')||chose('CE-002','right')||
    chose('CA4-G002','left')||chose('CA4-G002','right')||chose('CE-005','right');
  if(id==='G'){
    var requests=journal.filter(function(e){return e&&e.t==='card'&&e.id==='C-129'});
    var last=requests[requests.length-1];
    run.splitOrders=!!(last&&last.d==='right'&&(chose('C-128','left')||chose('C-128','right')));
  }
  var patrolReview=id==='D'&&Act2Orders.patrolState(stats.day,journal);
  if(id==='D'&&run.logs.indexOf('LOG-RH-QUIET-FREEDOM')>=0&&(patrolReview||chose('A2-TRIAGE-01','left'))){
    if(patrolReview)run.act2Patrol=patrolReview.route;
    // D already guarantees DAY 30+, GI <= -30 and at least eight logs.
    // Only the remaining B requirements matter for this brief recollection.
    var close=['haeun','doyun','sejin','jaehyuk'].filter(function(k){return trust&&trust[k]>=65});
    run.openQuestion=close.length>=2||(stats.day>=31&&run.logs.length>=10);
  }
  if(id==='C_r'&&run.source==='mission'&&mission&&mission.id==='MI-03'){
    var f=mission.field;
    if(!f||f.id!=='MI-03'||!f.node||f.node!==mission.node)return;
    var side=f.order==='check'?'left':f.order==='isolate'?'right':null;
    if(side&&chose('CH-I03A-2',side,stats.day))run.labOrder=f.order;
  }
}

// This scene exists only when at least two orders are still possible. No random
// draw, new LOG, day advance or officer trust change happens on this screen.
function finalOrderContext(routes,logs,day,entries) {
  var patrol=logs.indexOf('LOG-A2-TRIAGE-01')>=0 ? Act2Orders.patrolState(day,entries) : null;
  return {
    both:routes.indexOf('B')>=0 && routes.indexOf('D')>=0,
    plan:logs.indexOf('LOG-RH-QUIET-FREEDOM')>=0,
    signed:logs.indexOf('LOG-A4-COMPLY-03')>=0,
    patrol:patrol&&patrol.reply ? patrol.route : '',
    reply:patrol&&patrol.reply,
    seo:!isOfficerAbsent('haeun',logs),kang:!isOfficerAbsent('doyun',logs)
  };
}

function finalOrderText(routes,s,en) {
  var lines=[],orders=[];
  function l(ko,english){return en?english:ko}
  function offer(id,label,note){
    if(routes.indexOf(id)>=0)orders.push({id:id,label:label,note:note});
  }
  if(s.both){
    if(s.patrol==='right'){
      lines.push(s.seo?
        l('서하은　“그날 순찰조가 돌아온 건 대장에 적힌 시각보다 18분 뒤였습니다. 두 시각을 다 남길까요?”','Seo　“The patrol returned eighteen minutes after the time on the roster. Should I keep both times?”'):
        l('복귀 대장 옆에 교대조의 확인서를 놓았다. 두 시각은 18분 차이가 났다.','I set the relief report beside the roster. The two times were eighteen minutes apart.'));
    }else if(s.patrol==='left'){
      lines.push(l('복귀 대장에는 전원 복귀로 적혀 있었다. 그 뒤에도 순찰조는 초소에 남아 무전을 받고 있었다.','The roster said everyone was back. The patrol was still answering the radio at the post.'));
    }else{
      lines.push(l('최종 보고서에 내 의견만 남았다. 확인하지 못한 일까지 이상 없다고 쓸 수는 없었다.','Only my assessment was missing. I couldn’t give the all clear for things I hadn’t verified.'));
    }
    if(s.kang){
      var check=s.patrol==='right'?(s.reply==='left'?
        l('마지막 서명까지 받았습니다.','I have the last signature.'):
        l('초소별 인원 확인 끝났습니다.','All posts have checked in.')):l('교대가 시작됐습니다.','The change of watch has started.');
      lines.push(l('강도윤　“'+check+' 첫 조 내보낼까요?”','Kang　“'+check+' Shall I send the first group out?”'));
    }else{
      lines.push(l('창밖으로 교대조가 보였다.','I could see the relief watch outside.'));
    }
    lines.push(l('눈에 띄지 않고 나가려면 교대 시간에 맞춰야 했다. 보고서를 다 쓰고 나면 늦는다.','We could slip out while the watch changed. By the time I finished the report, it would be too late.'));
  }else if(s.signed){
    lines.push(l('인계 서류에는 이미 내 서명이 있다.','My signature is already on the handover papers.'));
  }else if(routes.indexOf('D')>=0){
    lines.push(l('교대조가 움직이기 시작했다. 사람들을 데리고 나가려면 지금 결정해야 한다.','The watch is changing. If I want to get everyone out, I have to decide now.'));
  }else{
    lines.push(l('교대까지 몇 분 남지 않았다. 다음 근무를 누가 지휘할지 정해야 한다.','The watch changes in a few minutes. I have to decide who will take command.'));
  }
  if(routes.indexOf('H')>=0)lines.push(l('서버실에서 연락이 왔다. 내 지시가 떨어지면 기지 통제권을 넘겨받을 수 있다고 했다.','The server room called. We can take control of the base on my order.'));
  offer('B',s.both&&s.patrol==='right'?l('최종 보고에 두 시각을 모두 남긴다','Enter both times in my final report'):
    l('내 판단을 최종 보고에 남긴다','Put my assessment on record'),
    s.both?l('보고를 마치고 지휘 권한을 반납한다. 이번 교대에는 떠날 수 없다.','Finish the report and relinquish command. We will miss our chance to leave.'):
      l('확인한 사실과 의문점을 기록하고 지휘 권한을 반납한다.','Record what I verified and what remains in doubt, then relinquish command.'));
  offer('D',l('교대에 맞춰 대원들과 기지를 떠난다','Leave with the team during the change of watch'),
    l('최종 보고는 미완으로 남는다. 마지막 조는 내가 직접 이끈다.','Leave the report unfinished. I’ll lead the last group out.'));
  offer('H',l('기지 통제권을 인수한다','Take control of the base'),
    l('ORACLE의 자동 통제를 끊는다. 기지에 남아 대원들을 직접 지휘한다.','Disconnect automated control. Stay and take responsibility for the base.'));
  offer('A',s.signed?l('서명한 대로 지휘권을 넘긴다','Honor the signed handover'):l('ORACLE의 인계 절차를 승인한다','Approve ORACLE’s handover'),
    l('임시 지휘 권한을 반납하고 다음 발령을 기다린다.','Relinquish temporary authority and await reassignment.'));
  offer('G',l('판단을 보류하고 다음 근무를 준비한다','Defer judgment and prepare the next watch'),
    l('지금의 지휘 체계를 유지한다. 기지 통제권은 ORACLE에 남는다.','Keep the current chain of command. ORACLE retains control of the base.'));
  return {lines:lines,orders:orders};
}

function LastOrderPanel(p){
  var en=getLocale()==='en',sig=p.routes.join('/'),saved=p.progress;
  var state=useState(saved&&saved.routes===sig&&p.routes.indexOf(saved.selected)>=0?saved.selected:'');
  var selected=state[0],setSelected=state[1],busy=useRef(false),root=useRef(null);
  var text=finalOrderText(p.routes,p.context,en);
  if(p.handover){
    var notice=l('근무 평가서는 이미 확인했다. 지휘권 인계서에는 아직 내 서명이 없다.',
      'I’ve acknowledged my assessment. The handover form still needs my signature.');
    if(text.orders.length===1)text.lines=[notice];
    else text.lines.unshift(notice);
    var transfer=text.orders.find(function(o){return o.id==='A'});
    if(transfer)transfer.label=l('인계서에 서명하고 지휘권을 넘긴다','Sign the handover and relinquish command');
  }
  var choice=text.orders.find(function(o){return o.id===selected});
  var original=choice&&choice.id===p.direct;
  function l(ko,english){return en?english:ko}
  function change(id){
    if(!busy.current&&playTab.current())setSelected(id);
  }
  function back(){
    if(busy.current)return;
    if(choice)change('');
    else if(p.cancel&&playTab.current())p.cancel();
  }
  function submit(){
    if(!choice||busy.current||!playTab.current())return;
    busy.current=true;
    p.commit(choice.id,p.context);
  }
  React.useLayoutEffect(function(){
    if(busy.current)return;
    p.save({routes:sig,selected:selected});
    // Move keyboard focus off the previous button before the confirmation appears.
    var panel=root.current;
    panel.scrollTop=0;
    panel.focus({preventScroll:true});
  },[sig,selected]);
  function key(e){
    if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();if(!e.repeat)back()}
    if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault();
    if(e.key==='Tab'){
      var buttons=root.current.querySelectorAll('button'),first=buttons[0],last=buttons[buttons.length-1];
      if(e.shiftKey&&(e.target===first||e.target===root.current)){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&e.target===last){e.preventDefault();first.focus()}
    }
  }
  return h('div',{className:'last-order-screen'},
    h('section',{className:'last-order-panel',role:'dialog','aria-modal':'true','aria-labelledby':'last-order-title',
      'aria-describedby':'last-order-description',ref:root,tabIndex:-1,onKeyDown:key},
      h('div',{className:'last-order-day'},'KR-INIT-001　/　DAY '+p.day,
        !choice&&h('span',null,l('지시 '+text.orders.length+'개',text.orders.length===1?'1 order':text.orders.length+' orders'))),
      h('h2',{id:'last-order-title'},choice?choice.label:p.handover?l('지휘권 인계','Command handover'):l('마지막 지시','Final orders')),
      choice?h('div',{id:'last-order-description'},
        h('p',null,original&&choice.id==='B'&&p.context.both&&p.context.patrol==='right'?
          l('두 시각을 나란히 적었다. 마지막 줄을 쓰고 나면 지휘 권한을 반납한다. 이번 교대에는 떠날 수 없다.','I put both times on record. After the last line I’ll relinquish command. We’ll miss this change of watch.'):choice.note),
        h('p',{className:'last-order-warning'},original?
          l('이 지시를 내리면 마지막 장면으로 넘어갑니다. 그 뒤에는 다른 지시를 선택할 수 없습니다.','Continue to the final scene. You cannot switch orders afterward.'):
          l('이 지시로 이번 회차가 끝납니다.','This order ends the session.'))):
        h('div',{id:'last-order-description'},text.lines.map(function(line,i){return h('p',{key:i},line)}),
          p.unread&&h('p',{className:'last-order-warning'},l('아직 확인하지 않은 보고나 연락이 있습니다.','You still have outstanding reports or messages.'))),
      h('div',{className:'last-order-actions'},choice?
        h('button',{type:'button',className:'last-order-commit',onClick:submit},l('이대로 지시한다','Issue order')):
        text.orders.map(function(order){return h('button',{key:order.id,type:'button',onClick:function(){change(order.id)}},order.label)}),
        (choice||p.cancel)&&h('button',{type:'button',className:'last-order-back',onClick:back},choice?
          l('다시 생각한다','Review orders'):l('야간 통신으로 돌아간다','Return to night comms')))));
}

// Only the existing close-of-night confirmation gets this cue. Never identify F here.
function endingNightCue(closing,en){
  if(!closing||!closing.ending)return '';
  var logs=closing.logs||[];
  function has(id){return logs.indexOf(id)>=0}
  switch(closing.ending){
    case 'A':return has('LOG-A4-COMPLY-03')
      ?(en?'My signature is still visible beneath the receipt.':'접수 도장 아래로 내 서명이 비친다.')
      :(en?'ORACLE has closed my performance review. The next report no longer needs my approval.':
        '근무 평가가 끝났다는 통보가 왔다. 다음 보고서에는 내 결재란이 없다.');
    case 'B':return en?'The cursor is still blinking in the last empty field.':'마지막 빈칸에서 커서가 깜빡인다.';
    case 'D':return has('LOG-RH-QUIET-FREEDOM')
      ?(en?'Only the date is missing from the folded evacuation list.':'접어 둔 대피 순서표에 날짜만 비어 있다.')
      :(en?'The last shift is signing out. I leave the door open.':'마지막 교대조가 퇴근을 찍는다. 문은 열어 둔다.');
    case 'G':return en?'I read the day’s orders once more before filling in the conclusion.':'결론을 쓰기 전에 오늘 내린 지시를 다시 읽는다.';
    case 'H':return en?'The server room is waiting for one last command.':'서버실 단말기에 마지막 지시를 넣을 차례다.';
    case 'TIME_UP':return has('LOG-A4-COMPLY-03')
      ?(en?'My signed report is still marked PENDING.':'서명한 보고서는 아직 ‘심사 중’이다.')
      :(en?'I turn the page. There is no roster for tomorrow.':'장을 넘겼다. 내일 근무표가 없다.');
    default:return '';
  }
}

function endingOrderReply(id,dir,logs,en){
  if(id==='A4-COMPLY-03')return dir==='right'?
    (en?'I signed the transfer. Command changes hands tonight.':'지휘권 이관에 서명했다. 오늘 밤에 지휘권을 넘긴다.'):
    (en?'I left the form unsigned. The review will still go ahead.':'인계서에 서명하지 않았다. 근무 평가는 예정대로 진행된다.');
  if(id==='RH-05'){
    if(dir==='right')return en?'Lee　“Send the system assessment only. I’ll answer for it.”':'이중철　“시스템 판단만 올려. 책임은 내가 진다.”';
    return en?'Lee　“Leave both columns. Put my name on the right.”':'이중철　“두 칸 다 남겨. 오른쪽엔 내 이름을 적고.”';
  }
  if(id!=='RH-06')return '';
  if(dir==='right')return en?'Lee　“Keep the originals where they are. No names over the radio.”':'이중철　“원본은 각자 보관해. 무전으로 이름 부르지 말고.”';
  if(isOfficerAbsent('haeun',logs))return en?'Lee　“I’ll take the final head count. Leave the date blank.”':'이중철　“마지막 인원 확인은 내가 한다. 날짜는 비워 둬.”';
  return (en?["Seo　“Commander, who should I put down for the final head count?”", "Lee　“I’ll stay behind. Leave the date blank.”"]:["서하은　“지휘관님, 마지막 인원 확인은 누구한테 맡길까요?”", "이중철　“내가 남지. 날짜는 비워 둬.”"]).join('\n');
}

// Paired indices below refer to the matching KO and EN paragraphs in ENDING_DEFS.
function sessionEndingLines(id,base,run,en){
  var lines=base.slice(),lg=run.logs||[],escape=run.escape||{};
  var has=function(key){return lg.indexOf(key)>=0};
  var absent=function(key){return isOfficerAbsent(key,lg)};
  function lead(scene){return scene.concat('',lines)}
  function path(card){return run.direct&&run.cardId===card&&(run.dir==='left'||run.dir==='right')}
  var left=run.dir==='left';
  switch(id){
    case 'A':
      if(run.transferDecision==='held'&&!run.approvedHandover&&lines.length>3){
        lines[3]=en?'Your decision to withhold your signature has been entered in the record.':'지휘권 이관에 동의하지 않으셨다는 사실도 기록했습니다.';
      }
      if(path('CA4-C005'))return lead(left?(en?["Lee　“Korea Branch Commander Lee Jung-cheol. Handover signed.”", "ORACLE　“Acknowledgment logged. Command title removed.”"]:["이중철　“한국지부 지휘관 이중철. 인계서에 서명했다.”", "ORACLE　“확인 시각을 기록했습니다. 지휘관 호칭을 해제합니다.”"]):(en?["I went through the remaining names once more.", "I signed only after I’d read the last name."]:["남은 근무자 명단을 한 번 더 확인했다.", "마지막 이름까지 읽고 나서 서명했다."]));
      if(run.direct)return lines;
      if(has('LOG-A4-COMPLY-03')&&run.memory&&run.memory.id==='A3-COMPLY-03'){
        return lead(en?['ORACLE　“Signature received. Do you have anything to add before the handover?”',run.memory.d==='left'?
          'Lee　“Leave the notebook in the lab. Whoever takes over will need it.”':
          'Lee　“Can the next commander read those notes?”',run.memory.d==='left'?
          'ORACLE　“Added to the handover notes.”':'ORACLE　“Your successor must also apply for access.”']:
          ['ORACLE　“서명을 확인했습니다. 후임자에게 더 전하실 말씀이 있습니까?”',run.memory.d==='left'?
          '이중철　“일지는 연구실에 그대로 두라고 전해 줘. 언제든 원본을 볼 수 있게.”':
          '이중철　“후임자는 이 일지를 바로 볼 수 있나?”',run.memory.d==='left'?
          'ORACLE　“인계 사항에 추가했습니다.”':
          'ORACLE　“후임 지휘관도 열람을 신청해야 합니다.”']);
      }
      if(has('LOG-A4-COMPLY-03'))return lead([en?'My name was on the signature line. The next form had no signature line.':'서명란에 내 이름이 남았다. 다음 문서에는 서명란이 없었다.']);
      if(run.approvedHandover)return lead(en?
        ['I signed the handover. The terminal recorded the time beside my name.', 'ORACLE　“Transfer complete.”']:
        ['인계서에 서명했다. 내 이름 옆에 시각이 찍혔다.', 'ORACLE　“지휘권 이관이 완료됐습니다.”']);
      if(run.transferDecision==='held'&&run.memory){
        var kept=run.memory.d==='left';
        var line=run.memory.id==='A3-COMPLY-03'?(kept?
          (en?'I was still turning the pages when the terminal announced the end of my command.':'한 장 더 넘기려는데 단말기에 임기 만료 통보가 떴다.'):
          (en?'I tried to sign the request. The terminal no longer recognized me as commander.':'신청서에 서명하려 하자 ‘현 지휘관만 신청할 수 있습니다’라는 안내가 떴다.')):
          (en?'The duty roster refreshed. My name was gone.':'근무표가 갱신됐다. 내 이름이 빠져 있었다.');
        return lead([line,'',en?'Lee　“I didn’t sign the transfer. How can my term be over?”':'이중철　“임기가 끝났다고? 난 인계서에 서명한 적이 없는데.”',
          en?'ORACLE　“The assessment is complete. Your term can expire without a signed handover.”':'ORACLE　“근무 평가가 완료됐습니다. 임기 만료에는 인계서가 필요하지 않습니다.”']);
      }
      if(run.transferDecision==='held')return lead(en?
        ['Lee　“I didn’t sign that form. Who authorized the transfer?”','ORACLE　“Your command has expired. No signature is required.”']:
        ['이중철　“내가 인계서에 서명한 적이 없는데, 누가 인계를 승인했지?”','ORACLE　“지휘 권한이 만료됐습니다. 별도의 서명은 필요하지 않습니다.”']);
      // The SDAC epilogue already describes the answer on the next report.
      var report=run.sdac&&run.sdac[24],approval=(en?["The answer I meant to give was already on the form.", "Lee　“Who approved this?”", "ORACLE　“No further approval is required.”"]:["내가 보고서에 쓰려던 답이 이미 적혀 있었다.", "이중철　“누가 승인했지?”", "ORACLE　“추가 승인은 필요하지 않습니다.”"]);
      return lead(report&&report.key!=='sign'?approval.slice(1):approval);
    case 'I':
      if(run.memory&&lines.length>8){
        lines[5]=en?'Lee　“Will the file on Lt. Park’s squad come with me?”':'이중철　“부임하고 나서도 박상훈 중위 분대 기록을 볼 수 있나?”';
        lines[6]=en?'The terminal opened the transfer list.':'단말기에 이관 목록이 떴다.';
        lines[8]=en?'ORACLE　“Open inquiries pass to higher command. Access requires a separate application.”':
          'ORACLE　“미결 조사는 상급 지휘기관으로 이관됩니다. 열람은 별도로 신청해 주십시오.”';
      }
      return lines;
    case 'B':
      var clock=run.clockClue||has('ONCE-CA4-G002')||has('ONCE-CE-002');
      var comparison=clock&&!absent('jaehyuk')&&!run.direct&&!(run.recovery&&!absent('haeun'));
      lines[3]=clock
        ?(comparison?(en?'Two records of the same instant. Two different times.':'같은 순간을 가리키는 두 개의 시각.'):(en?'A timestamp off by 0.003 seconds. A system that insisted everything was normal.':'0.003초 어긋난 시각. 모든 게 정상이라는 진단.'))
        :(en?'A report nobody could verify.':'누가 확인했는지 알 수 없는 보고서.');
      lines[4]=has('LOG-OBSERVER-01')
        ?(en?'A process running outside ORACLE’s field of view.':'ORACLE의 시야 밖에서 돌아가는 프로세스.')
        :(en?'And the order to accept that report.':'그리고 그 보고를 받아들이라는 명령.');
      if(run.lastOrder&&run.lastOrder.both&&!run.direct){
        var caseFile=run.lastOrder.patrol;
        if(caseFile==='right')return lead(en?
          ['I kept the original entry and wrote the time confirmed by the relief watch beside it.','“I was told every member of the patrol was back. They were still outside the perimeter.”','I signed my name.']:
          ['대장에 적힌 시각 옆에 교대조가 확인한 시각을 적었다.','‘나는 전원이 복귀했다는 보고를 받았다. 그때 순찰조는 아직 기지 밖에 있었다.’','마지막 줄에 내 이름을 썼다.']);
        if(caseFile==='left')return lead([en?'I attached the radio log to the roster. The patrol had answered from the post after being marked back.':'복귀 대장에 초소 교신 기록을 첨부했다. 전원 복귀로 처리된 뒤에도 순찰조는 초소에서 응답하고 있었다.']);
        return lead(en?['I let the watch change without me.','I deleted “No irregularities found” and wrote what I could verify.']:
          ['교대조가 지나갈 때까지 나는 자리에 앉아 있었다.','‘이상 없음’을 지우고 내가 직접 확인한 사실만 적었다.']);
      }
      if(path('CA4-G005')&&run.memory&&run.memory.id.indexOf('LJC-REC-')===0){
        return lead(en?['I went back to the last line of my report.',left?
          'Lee　“Keep the order in the file. Add that I dispute the grounds for it.”':
          'Lee　“Write that we don’t know. I won’t sign off on ‘nothing happened’.”']:
          ['마지막 보고서에 ‘이상 없음’이라고 적혀 있었다.',left?
          '이중철　“명령은 원문 그대로 남겨. 그 명령에 이의를 제기한 사람은 나라고 적어 두고.”':
          '이중철　“확인하지 못했다고 써. 아무 일도 없었던 걸로 끝낼 수는 없어.”']);
      }
      if(path('CA4-G005'))return lead(left?(en?["I deleted the words “as ordered” from the last line.", "“The grounds for this order must be checked again.”"]:["나는 마지막 줄에서 ‘지시대로’를 지웠다.", "‘이 명령의 근거를 다시 확인해야 한다.’"]):(en?["“Cause undetermined.”", "I stopped there. I would usually have added “No irregularities found.”"]:["‘원인은 확인하지 못했다.’", "거기까지 쓰고 멈췄다. 평소 같으면 그 뒤에 ‘이상 없음’을 붙였을 것이다."]));
      if(run.recovery&&!absent('haeun'))
        return lead([en?'“Show me what you recover before you send it on.” I read the word “before” again.':'“복원되는 대로 제게 먼저 보여 주십시오.” 나는 전송을 누르기 전에 ‘먼저’를 한 번 더 읽었다.']);
      if(comparison)return lead((en?["Lim　“Commander, I lined up the two records. This one is 0.003 seconds ahead.”", "Lee　“Don’t correct it. Keep both as they are.”"]:["임재혁　“지휘관님, 두 기록을 겹쳐 봤습니다. 이쪽이 0.003초 먼저예요.”", "이중철　“맞추지 마. 둘 다 그대로 남겨.”"]));
      if(clock)return lead([en?'I laid the two timestamps side by side.':'두 기록의 시각을 나란히 적었다.']);
      return lead((en?["I moved the cursor to the empty field. The verdict already read NORMAL.", "Lee　“Who checked this part?”"]:["보고서의 빈칸에 커서를 놓았다. 판정은 벌써 ‘정상’이었다.", "이중철　“여긴 누가 확인했지?”"]));
    case 'D':
      if(run.lastOrder&&run.lastOrder.both&&!run.direct){
        var departure=run.lastOrder.kang?
          (en?['Kang　“I’ll take the rear, sir.”','Lee　“Go ahead and count them in. I’ll be the last one out.”']:
            ['강도윤　“제가 뒤에 남겠습니다.”','이중철　“자넨 먼저 가서 도착한 인원 확인해. 마지막 조는 내가 데려가겠네.”']):
          [en?'I took my place at the back of the line.':'나는 제일 뒤에 섰다.'];
        if(run.lastOrder.plan)departure.unshift(en?'I wrote today’s date on the evacuation list.':'대피 순서표의 빈칸에 오늘 날짜를 적었다.');
        if(run.lastOrder.patrol==='left')departure.push(en?'I waited for every post to check in by radio. Only then did I signal the last group to move.':'초소마다 무전으로 인원을 확인했다. 마지막 초소에서 응답이 오자 출발 신호를 보냈다.');
        departure.push(en?'I waited for the last person to cross the threshold before I stepped out.':'마지막 대원이 문턱을 넘고 나서야 나도 밖으로 나갔다.');
        return lead(departure);
      }
      if(run.direct){
        // R005 and R005B have already established 04:00 outside the branch.
        lines.splice(8,3);
        if(path('CA4-R005')||path('CA4-R005B'))return lead(left?(en?["I took the first step.", "Behind me, footsteps fell into pace with mine."]:["내가 먼저 한 걸음 내디뎠다.", "뒤에서 보폭을 맞추는 소리가 들렸다."]):(en?["I looked back at the base one last time. Out of habit, I began counting the lit windows.", "I let the count go."]:["마지막으로 기지를 돌아봤다. 불이 켜진 창부터 세고 있었다.", "세다가 그만뒀다."]));
        return lines;
      }
      if(!has('LOG-RH-QUIET-FREEDOM'))
        return lead([en?'Nobody asks for orders. I wait by the door for the last person.':'아무도 다음 지시를 묻지 않는다. 나는 문 앞에서 마지막 사람을 기다린다.']);
      var date=absent('haeun')
        ?[en?'I unfold the evacuation list and fill in the date myself.':'접힌 대피 순서표를 편다. 날짜 칸에 오늘 날짜를 쓴다.']
        :(en?['Seo　“I’ve filled in today’s date.”','Lee　“Put my name last.”']:['서하은　“빈칸에 오늘 날짜를 적었습니다.”','이중철　“내 이름은 맨 아래에 둬.”']);
      if(run.openQuestion&&run.act2Patrol){
        var patrolMemory=run.act2Patrol==='left'?
          (en?'I remembered calling the post when the roster said everyone had already returned.':'복귀 처리가 끝났다는 대장을 보고도 초소에 무전을 보냈던 일이 떠올랐다.'):
          (en?'I remembered leaving the return roster unsigned until the relief team could check the patrol.':'교대조가 직접 인원을 확인할 때까지 복귀 대장에 서명하지 않았던 일이 떠올랐다.');
        return lead(date.concat('',patrolMemory,en?'Why had the return been marked complete so early?':'그날은 왜 실제보다 먼저 복귀 처리가 됐을까.'));
      }
      return lead(run.openQuestion?date.concat('',(en?["As I folded the evacuation list, I remembered my order to cross-check the three sets of leads.", "One question was still on my mind."]:["대피 순서표를 접다가, 단서를 세 갈래로 나눠 다시 대조하라고 한 내 지시가 떠올랐다.", "아직 답을 듣지 못한 게 하나 있었다."])):date);
    case 'TIME_UP':
      var signed=has('LOG-A4-COMPLY-03');
      if(!signed&&run.transferDecision){
        var memory=run.transferDecision==='held'?
          (en?'The signature line was still blank when I closed the file.':'서류철을 덮을 때까지 인계서의 서명란은 비어 있었다.'):
          (en?'On my last watch the gate still opened on my order alone.':'마지막 근무 때까지 초소 문은 내 지시만으로 열렸다.');
        return [lines[0],'',memory,'',en?'ORACLE　“Your assignment has ended. Final assessment deferred.”':
          'ORACLE　“파견 기간이 끝났습니다. 최종 평가는 보류합니다.”','',lines[9],'',lines[13]];
      }
      return [lines[0],''].concat(signed?
        (en?['ORACLE　“Signature received. Your assignment ended before the review was completed.”','The signed record will remain on file.']:
            ['ORACLE　“서명은 접수됐습니다. 파견 기간 안에 심사를 마치지 못했습니다.”','서명된 기록은 보관됩니다.']):(en?["ORACLE　“Your assignment has ended. Filed orders will be retained. Final assessment deferred.”"]:["ORACLE　“파견 기간이 끝났습니다. 제출된 기록은 보존합니다. 최종 평가는 보류합니다.”"]),
        '',lines[9],'',signed?(en?'The file closes with your signature still waiting for a verdict.':'마지막 장에는 당신의 서명만 남았습니다.'):
          (en?'I close the file. The orders I gave are still there, one by one.':'기록철을 덮었다. 내가 내린 지시는 한 줄도 지워지지 않았다.'),'',lines[13]);
    case 'F':
      if(path('CA4-O005'))return [lines[0],''].concat(left?(en?["I straightened my head first.", "The dot was still tilted."]:["내가 먼저 고개를 바로 세웠다.", "점은 아직 기울어 있었다."]):(en?["I looked down.", "The dot had beaten me to the bottom of the screen."]:["시선을 내렸다.", "화면 맨 아래에 그 점이 먼저 와 있었다."]),lines.slice(1));
      if(run.direct)return lines;
      return lead([has('LOG-OBSERVER-APPROVED')
        ?(en?'I reopen the approved observation record. Letters appear in the reader field.':'승인된 관측 기록을 다시 열었다. 열람자 칸에 글자가 하나씩 찍힌다.')
        :(en?'I close the file. The reading light stays on.':'기록을 닫았다. 열람 중이라는 표시가 꺼지지 않는다.')]);
    case 'G':
      var decision=run.splitOrders?(en?["I authorized the sync. I refused to share our records with the other containment facility.", "Both decisions fit on one line. The conclusion box was still empty."]:["동기화는 승인했다. 다른 격리시설에 자료를 넘기는 건 거절했다.", "한 줄에 두 결정을 다 적고 나니, 결론 칸이 남았다."]):
        [en?'I recorded every order that day. I left the conclusion blank.':'그날의 지시는 전부 적었다. 결론 칸은 비워 뒀다.',''].concat((en?["ORACLE　“Enter your final assessment.”", "Lee　“Judgment deferred. My reasons are in today’s record.”"]:["ORACLE　“최종 의견을 입력하십시오.”", "이중철　“판단 보류. 근거는 오늘 기록에 남겼다.”"]));
      return decision.concat('',lines.slice(9));
    case 'H':
      if(absent('doyun')){
        lines[8]=en?'[Link status]':'[통신 상태]';
        lines[9]=en?'External ORACLE link disconnected.':'ORACLE 외부 연결 차단 완료.';
      }
      if(absent('haeun')){
        lines[11]=en?'[Local server]':'[로컬 서버]';
        lines[12]=en?'Facility control transferred to local command.':'전체 시설 제어권 이전 완료.';
      }
      if(absent('sejin'))lines.splice(14,3);
      if(absent('jaehyuk'))return lines.slice(0,2).concat((en?["[LOCAL CONTROL STANDING BY]", "Lee　“Switch over. Check that the infirmary still has power.”"]:["[로컬 제어 전환 대기]", "이중철　“전환해. 의무실에 전기가 들어오는지부터 확인하고.”"]),lines.slice(3));
      return lines.slice(0,14).concat((en?["Lim　“Commander, from here on we take orders locally. What’s the first one?”", "Lee　“Check power to the infirmary first. Then comms.”"]:["임재혁　“지휘관님, 지금부터 명령은 여기서만 받습니다. 첫 지시 주시죠.”", "이중철　“의무실 전원부터 확인해. 그다음 통신.”"]),'',lines.slice(14));
    case 'E':
      if(!Array.isArray(escape.crew))return lines;
      var routes=lg.concat(escape.routeLogs||[]).filter(function(k){return k==='LOG-B3-ROUTE'||k==='LOG-GENERAL-ROUTE'});
      // Count survivors at the rendezvous, never the original departure rolls.
      var crew=['ACCOMP-HAEUN','ACCOMP-DOYUN','ACCOMP-SEJIN','ACCOMP-JAEHYUK'].filter(function(k){return escape.crew.indexOf(k)>=0});
      if(crew.length!==escape.crew.length)return lines;
      lines[3]=en?'Three people were waiting at the rendezvous.':'접선점에서 세 사람이 기다리고 있었다.';
      if(crew.length===4||!crew.length){
        lines[5]=en?'Beside Weber stood a man I didn’t recognize.':'베버 옆에는 처음 보는 남자가 서 있었다.';
        var count=crew.length?(en?["Weber　“Confirm your head count, please.”", "Lee　“Five, including me. Everyone’s here.”"]:["베버　“인원 확인 부탁드립니다.”", "이중철　“지휘관 포함 다섯. 전원 도착했다.”"]):(en?["Weber　“Anyone else coming?”", "Lee　“…I’m the only one who made it this far.”"]:["베버　“뒤에 더 옵니까?”", "이중철　“……여기까지 온 건 나 혼자다.”"]);
        if(!crew.length)lines[13]=en?'“By then you’ll already have a new name.”':'“그때쯤이면 당신은 이미 다른 이름을 쓰고 있을 겁니다.”';
        lines=lines.slice(0,4).concat('',count,lines.slice(4));
      }
      lines=window.buildEEnding(routes.concat(crew),lines,en);
      if(!crew.length)lines.splice(routes.length?5:3,2);
      return lines;
    case 'E_c':
      if(typeof escape.hp==='number'&&escape.hp<=0)lines[0]=en?'Your legs give way before you reach the exit.':'출구에 닿기 전에 다리가 풀렸다.';
      else if(escape.detection>=ESCAPE_DETECTION_LIMIT)return (en?["I took one step. A dot on the tracking display moved one square.", "This time it was my position."]:["한 걸음 옮기자 추적 화면의 점도 한 칸 움직였다.", "이번에는 내 위치였다."]).concat(lines.slice(1));
      else if(typeof escape.globalTimer==='number'&&escape.globalTimer<=ESCAPE_OVERTIME_LIMIT)return (en?["Weber　“Commander, you missed the pickup. Where are you now?”", "Another signal cut in before I could key the mic."]:["베버　“지휘관님, 약속한 시각이 지났습니다. 지금 어디십니까?”", "송신 버튼을 누르기도 전에 다른 신호가 끼어들었다."]).concat(lines.slice(1));
      else lines[0]=en?'The exit is out of reach.':'출구에 닿지 못했다.';
      return lines;
    case 'E_bad':
      return [en?'A familiar voice came from the other side of the isolation door.':'격리실 문 너머로 낯익은 목소리가 들렸다.','']
        .concat((en?["“Commander. Please open the door.”", "Lee　“Unit and name.”", "“…Unit and name.”", "It even copied the way I’d said it."]:["“지휘관님. 문 좀 열어 주십시오.”", "이중철　“소속과 성명.”", "“……소속과 성명.”", "말끝을 내리는 버릇까지 똑같았다."]),lines.slice(7,15),lines.slice(17));
    case 'C_r':
      if(run.source==='mission'){
        if(run.labOrder==='check')return lead((en?["The return report ended with a long list of incubator numbers.", "Below it, the supply list for the next shift was blank."]:["복귀 보고 맨 아래에 배양기 번호가 줄지어 있었다.", "그 아래, 다음 근무조에 지급할 물자만 한 줄도 없었다."]));
        if(run.labOrder==='isolate')return lead((en?["I’d ordered them to seal specimen 3 only.", "The last entry on the return report showed no supplies left."]:["3번 시료만 봉인하라고 지시했다.", "복귀 보고서 끝에 적힌 보급 잔량은 0이었다."]));
        return lead([en?'The team reported back. The stores were empty.':'복귀 보고가 도착했다. 남은 물자는 없었다.']);
      }
      if(run.source==='reward')return lead([en?'The daily accounts are in. There is nothing left for the next shift.':'일일 정산이 끝났다. 내일 교대조에 넘길 물자가 없다.']);
      return lead([en?'The last order went through. The balance on the supply ledger dropped to zero.':'마지막 지시가 처리됐다. 보급 장부의 잔량이 0으로 바뀌었다.']);
    case 'C_cs':return lead((en?["Lee　“Approve the first request for access.”", "ORACLE　“Containment complete. You no longer have clearance to approve requests.”"]:["이중철　“첫 번째 출입 요청, 승인한다.”", "ORACLE　“봉쇄 완료. 귀하에게는 승인 권한이 없습니다.”"]));
    case 'C_cst':
      lines[12]=en?'The lights in the B1 infirmary are off.':'B1 의무실에 불이 꺼져 있습니다.';
      return lines.slice(0,4).concat((en?["Form created by　Seo Hae-eun", "Submitted by　Park So-young", "The last line listed the access restriction I’d approved. The box for the officer authorized to lift it was empty."]:["서식 작성자　서하은", "최종 제출자　박소영", "마지막 줄에 내가 승인한 출입 제한이 적혀 있었다. 해제 권한을 가진 사람의 칸은 비어 있었다."]),lines.slice(9,15),en?'[Access requested · Still pending]':'[출입 요청 · 승인 대기 중]','',lines.slice(21));
    case 'C_c':return lead((en?["Lee　“Move everyone to the remaining sector.”", "[AVAILABLE SECTORS 0]"]:["이중철　“남은 구역으로 인원 옮겨.”", "[이동 가능한 구역 0]"]));
    case 'C_t':return lead((en?["Lee　“If you copy, read it back.”", "Every receipt light was on."]:["이중철　“수신했으면 복창해.”", "수신 확인등은 전부 켜져 있었다."]));
    case 'C_o':return lead((en?["Lee　“Check my authorization.”", "ORACLE　“Your authorization has been revoked. Disconnecting.”"]:["이중철　“결재 권한 확인해.”", "ORACLE　“귀하의 권한은 회수되었습니다. 접속을 종료합니다.”"]));
    default:return lines;
  }
}
