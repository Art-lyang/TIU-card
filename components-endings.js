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
    return {plan:plan,split:split,paper:paper,medical:medical,patrol:patrol,query:query,memo:memo,patrolReview:patrolReview,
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

  return {card:card,read:read,briefing:briefing,evening:evening,closing:closing};
})();

// Presentation only. Keep the trophy gallery and later sessions independent of this run.
// Keep the routes and choice effects intact. Only the visible briefing and attribution change.
function endingCardText(id,logs,day,en,original){
  function absent(key){return isOfficerAbsent(key,logs)}
  if(id==='CA4-C003')return LateRoutes.text(id,logs,en);
  if(id==='A4-COMPLY-03'&&day===35)
    return original+'\n\n'+(en?["ORACLE　“If you sign today, the review may still be pending when your assignment ends.”"]:["ORACLE　“오늘 서명하시면 파견 종료 전에 심사가 끝나지 않을 수 있습니다.”"])[0];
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

// Capture only the evidence needed for this ending, before the session is cleared.
// Nothing here writes a LOG, rerolls an event, or decides which ending is shown.
function endingEvidence(id,run,stats,trust,mission){
  if(run.direct||['B','D','G','C_r'].indexOf(id)<0||typeof Journal==='undefined')return;
  var journal=Journal.read()||[];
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
        !choice&&h('span',null,l('지시 '+text.orders.length+'개',text.orders.length+' orders'))),
      h('h2',{id:'last-order-title'},choice?choice.label:l('마지막 지시','Final orders')),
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
      :(en?'The next report has no field for my approval.':'다음 보고서에는 내 결재란이 없다.');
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
      if(path('CA4-C005'))return lead(left?(en?["Lee　“Korea Branch Commander Lee Jung-cheol. Acknowledged.”", "ORACLE　“Acknowledgment logged. Command title removed.”"]:["이중철　“한국지부 지휘관 이중철. 통보 확인했다.”", "ORACLE　“확인 시각을 기록했습니다. 지휘관 호칭을 해제합니다.”"]):(en?["I went through the remaining names once more.", "The handover form closed before I could read it again."]:["남은 근무자 명단을 한 번 더 확인했다.", "다시 펼치기도 전에 인계 문안이 닫혔다."]));
      if(run.direct)return lines;
      if(has('LOG-A4-COMPLY-03'))return lead([en?'My name was on the signature line. The next form had no signature line.':'서명란에 내 이름이 남았다. 다음 문서에는 서명란이 없었다.']);
      // The SDAC epilogue already describes the answer on the next report.
      var report=run.sdac&&run.sdac[24],approval=(en?["The answer I meant to give was already on the form.", "Lee　“Who approved this?”", "ORACLE　“No further approval is required.”"]:["내가 보고서에 쓰려던 답이 이미 적혀 있었다.", "이중철　“누가 승인했지?”", "ORACLE　“추가 승인은 필요하지 않습니다.”"]);
      return lead(report&&report.key!=='sign'?approval.slice(1):approval);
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
      if(absent('jaehyuk'))return lines.slice(0,2).concat((en?["[LOCAL CONTROL STANDING BY]", "Lee　“Switch over. First check is power to the B1 infirmary.”"]:["[로컬 제어 전환 대기]", "이중철　“전환한다. 첫 점검은 B1 의무실 전원이다.”"]),lines.slice(3));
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
