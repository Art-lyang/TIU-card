// components-evidence.js — 증거 테이블 UI 컴포넌트
// 이브닝 챗 하단에 표시, 증거 조합으로 결론 도출

function localizeEvidenceRecord(ev) {
  if (!ev) return ev;
  var loc = (typeof tc === 'function') ? tc('evidence', ev.id, null) : null;
  return loc ? Object.assign({}, ev, loc) : ev;
}

function localizeEvidenceCombo(combo) {
  if (!combo) return combo;
  var loc = (typeof tc === 'function') ? tc('evidenceCombos', combo.id, null) : null;
  return loc ? Object.assign({}, combo, loc) : combo;
}

function evidenceLocale() {
  return (window.TS_I18N && window.TS_I18N.getLocale && window.TS_I18N.getLocale()) || 'ko';
}

function evidenceText(ko, en) {
  return evidenceLocale() === 'en' ? en : ko;
}

// 증거의 근거 원본 LOG를 찾아 현지화(로그 탭과 동일한 oracleLogs 오버레이 재사용)
function getEvidenceSourceLog(ev) {
  if (!ev || !ev.src || typeof ORACLE_LOGS === 'undefined') return null;
  var log = ORACLE_LOGS.filter(function(l){ return l.id === ev.src; })[0];
  if (!log) return null;
  var overlay = (evidenceLocale() === 'en' && typeof tc === 'function') ? tc('oracleLogs', log.id, null) : null;
  return { id: log.id, title: (overlay && overlay.title) || log.title, content: (overlay && overlay.content) || log.content };
}

function evidenceFailText(selected) {
  if (!selected || selected.length < 2) return evidenceText('자료를 두 건 이상 선택해 주세요.', 'Select at least two records.');
  return evidenceText('이 자료만으로는 결론을 내릴 수 없습니다. 기록에 나온 시간과 장소를 대조해 보세요.',
    'These records are inconclusive. Check when and where each observation was made.');
}

function renderEvidenceInsights(unlocked, compact) {
  if (!unlocked || !unlocked.length) return null;
  return h('div', { style: { marginTop: compact ? 10 : 14, paddingTop: compact ? 8 : 10,
    borderTop: '1px solid rgba(var(--ui-rgb),.08)' } },
    h('div', { style: { fontFamily: "var(--font-ui)", fontSize: compact ? 9 : 10,
      color: 'rgba(var(--ui-rgb),.42)', letterSpacing: 1, marginBottom: 6 } },
      evidenceText('통찰: ', 'INSIGHTS: ') + unlocked.length + '/' + EVIDENCE_COMBOS.length),
    unlocked.map(function(cid) {
      var c = localizeEvidenceCombo(EVIDENCE_COMBOS.filter(function(x) { return x.id === cid; })[0]);
      if (!c) return null;
      return h('div', { key: cid, style: { marginBottom: compact ? 6 : 8 } },
        h('div', { style: { fontSize: compact ? 9 : 10, color: 'rgba(240,160,48,.72)',
          marginBottom: 2 } }, '\u2713 ' + c.name),
        h('div', { style: { fontSize: compact ? 9 : 10, color: 'rgba(var(--ui-rgb),.46)',
          lineHeight: 1.5 } }, c.result));
    }));
}

// 선택과 통찰 연결선은 실제 이미지 중심을 잇는다. 작은 화면과 큰 글자에서도 위치가 맞아야 한다.
function EvidenceBoard(p){
  var items=p.items,ref=useRef(null),selected=p.selected;
  var lines=[];
  function connect(ids,kind){
    for(var i=0;i<ids.length;i++)for(var j=i+1;j<ids.length;j++){
      lines.push(h('line',{key:kind+i+'-'+j,'data-from':ids[i],'data-to':ids[j],
        className:kind==='selection'?'evb-line-sel':'evb-line-done'}));
    }
  }
  EVIDENCE_COMBOS.forEach(function(c){
    if(p.unlockedCombos.indexOf(c.id)>=0)connect(c.combo,c.id);
  });
  connect(selected,'selection');
  React.useLayoutEffect(function(){
    var board=ref.current;
    function position(){
      var origin=board.querySelector('svg').getBoundingClientRect(),points={};
      board.querySelectorAll('[data-pin]').forEach(function(el){
        var r=el.querySelector('.ev-thumb').getBoundingClientRect();
        points[el.dataset.pin]=[r.left+r.width/2-origin.left,r.top+r.height/2-origin.top];
      });
      board.querySelectorAll('line').forEach(function(line){
        var a=points[line.dataset.from],b=points[line.dataset.to];
        if(!a||!b)return;
        line.setAttribute('x1',a[0]);line.setAttribute('y1',a[1]);
        line.setAttribute('x2',b[0]);line.setAttribute('y2',b[1]);
      });
    }
    position();
    if(typeof ResizeObserver==='undefined')return;
    var observer=new ResizeObserver(position);observer.observe(board);
    return function(){observer.disconnect()};
  });
  return h('div',{className:'evb-board',ref:ref},
    h('svg',{className:'evb-lines',width:'100%',height:'100%','aria-hidden':true},lines),
    items.map(function(ev){
      var active=p.activeIds.indexOf(ev.id)>=0,sel=selected.indexOf(ev.id)>=0;
      function toggle(){if(active)p.onToggle(ev.id)}
      return h('div',{key:ev.id,'data-pin':ev.id,className:'evb-pin'+(sel?' is-sel':'')+(active?'':' is-used'),
          role:'button','aria-pressed':sel,'aria-disabled':!active,tabIndex:active?0:-1,
          onClick:active?toggle:undefined,onKeyDown:function(e){
            if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)toggle()}
          }},
        EvidenceMedia.thumb(ev.id),
        h('span',{className:'evb-name'},ev.name),
        (sel||!active)&&h('span',{className:'evb-done'},sel?selected.indexOf(ev.id)+1:'✓'));
    }),
    h('div',{className:'evb-legend'},
      h('span',null,h('i',{className:'evb-lg evb-lg--combo'}),evidenceText('통찰','INSIGHT')),
      h('span',null,h('i',{className:'evb-lg evb-lg--sel'}),evidenceText('선택 중','SELECTING'))));
}

function EvidenceTable(p) {
  var logs = p.logs || [];
  var allCollected = getCollectedEvidence(logs).filter(hasEvidenceRecipe).map(localizeEvidenceRecord);
  var collected = (typeof getActiveEvidence === 'function' ? getActiveEvidence(logs) : getCollectedEvidence(logs)).map(localizeEvidenceRecord);
  var unlocked = getUnlockedCombos();
  var localChoice = useState([]), s1 = p.selection || localChoice, selected = s1[0], setSelected = s1[1];
  var s2 = useState(null), result = s2[0], setResult = s2[1];
  var s3 = useState(!!p.forceOpen), show = s3[0], setShow = s3[1];
  var s4 = useState((function(){try{return localStorage.getItem('ts_evidenceView')||'board'}catch(e){return 'board'}})()), viewMode = s4[0], setViewMode = s4[1];
  var activeIds = collected.map(function(ev) { return ev.id; }).join('|');

  useEffect(function() {
    setSelected(function(prev) {
      return prev.filter(function(id) { return activeIds.split('|').indexOf(id) >= 0; });
    });
  }, [activeIds]);

  if (!p.unlocked) return null;

  // 선택 상한 = 조합 최대 멤버 수 (CMB-12 '4인 의심 축'이 4멤버 — 고정 3이면 영구 해금 불가)
  var maxSel = 3;
  try { if (typeof EVIDENCE_COMBOS !== 'undefined') maxSel = EVIDENCE_COMBOS.reduce(function(m, c) { return Math.max(m, (c.combo || []).length); }, 3); } catch (e) {}
  var toggle = function(evId) {
    if (result) return;
    setSelected(function(prev) {
      if (prev.indexOf(evId) >= 0) return prev.filter(function(id) { return id !== evId; });
      if (prev.length >= maxSel) return prev;
      return prev.concat([evId]);
    });
  };

  var submit = function() {
    var combo = localizeEvidenceCombo(checkEvidenceCombo(selected));
    if (combo) {
      var wasNew = unlocked.indexOf(combo.id) < 0;
      if (wasNew) {
        saveUnlockedCombo(combo.id);
        if (typeof markEvidenceComboUsed === 'function') markEvidenceComboUsed(combo.id);
        if (combo.reward) {
          if (combo.reward.trust && p.onTrust) {
            for (var ck in combo.reward.trust) p.onTrust(ck, combo.reward.trust[ck]);
          }
          if (combo.reward.g && p.onGi) p.onGi(combo.reward.g);
          if (combo.reward.log && p.onLog) {
            if (Array.isArray(combo.reward.log)) combo.reward.log.forEach(function(id) { p.onLog(id); });
            else p.onLog(combo.reward.log);
          }
        }
      } else if (typeof markEvidenceComboUsed === 'function') {
        markEvidenceComboUsed(combo.id);
      }
      if(typeof SFX!=='undefined')SFX.play('check');
      setResult({ success: true, combo: combo, wasNew: wasNew });
    } else {
      if(typeof SFX!=='undefined')SFX.play('btn_off');
      setResult({ success: false });
    }
  };

  var reset = function() { setSelected([]); setResult(null); };


  // 공통 외부 컨테이너 (고정 사이즈)
  var outerStyle = { border: '1px solid rgba(var(--ui-rgb),.16)', background: 'linear-gradient(180deg,rgba(var(--ui-rgb),.045),rgba(3,7,8,.86))',
    borderRadius: 3, padding: '10px 12px' };
  var outerProps = { className: 'evidence-table', style: outerStyle };

  if (!result && collected.length < 2) return h('div', outerProps,
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      h('span', { style: { fontFamily: "var(--font-ui)", fontSize: 10,
        color: 'rgba(var(--ui-rgb),.55)', letterSpacing: 2 } },
        evidenceText('조사테이블 대기', 'EVIDENCE TABLE STANDBY')),
      h('span', { style: { fontFamily: "var(--font-ui)", fontSize: 10,
        color: 'rgba(240,160,48,.65)', letterSpacing: 1 } },
        collected.length + '/2 · ' + evidenceText('수집 ', 'COL ') + allCollected.length)),
    h('div', { style: { fontSize: 11, color: 'rgba(var(--ui-rgb),.45)',
      lineHeight: 1.5, marginTop: 8 } },
      evidenceText('조합하려면 자료가 두 건 이상 필요합니다. 지금까지 모은 자료는 열람 탭에서 볼 수 있습니다.',
        'You need at least two records to compare. Open Browse to see everything you have collected.')),
    collected.map(function(ev){return h('div',{className:'ev-standby',key:ev.id},EvidenceMedia.thumb(ev.id),ev.name)}),
    renderEvidenceInsights(unlocked, true));

  // 접힌 상태
  if (!show && !p.forceOpen) return h('div', outerProps,
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      h('span', { style: { fontFamily: "var(--font-ui)", fontSize: 10,
        color: 'rgba(var(--ui-rgb),.5)', letterSpacing: 2 } },
        evidenceText('조사테이블 (' + collected.length + '/' + allCollected.length + ')',
          'EVIDENCE TABLE (' + collected.length + '/' + allCollected.length + ')')),
      h('div', { onClick: function() { setShow(true) }, style: { cursor: 'pointer',
        padding: '4px 12px', border: '1px solid rgba(var(--ui-rgb),.25)',
        borderRadius: 2, background: 'rgba(var(--ui-rgb),.04)',
        fontFamily: "var(--font-ui)", fontSize: 10,
        color: 'var(--ui)', letterSpacing: 1 } }, '\u25BC ' + evidenceText('열기', 'OPEN'))),
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8, opacity: 0.4 } },
      collected.slice(0, 4).map(function(ev) {
        return h('div', { key: ev.id, onClick: function() { setShow(true) },
          style: { flex: '0 0 calc(50% - 3px)', padding: '4px 6px', cursor: 'pointer',
            border: '1px solid rgba(var(--ui-rgb),.06)', borderRadius: 2 } },
          h('div', { style: { fontSize: 10, color: 'var(--ui-text)', lineHeight: 1.3 } }, ev.name));
      })),
    collected.length > 4 && h('div', { style: { fontSize: 9, color: 'rgba(var(--ui-rgb),.25)',
      textAlign: 'center', marginTop: 4, fontFamily: "var(--font-ui)" } },
      evidenceText('+ ' + (collected.length - 4) + '건 더 있음', '+ ' + (collected.length - 4) + ' more')),
    unlocked.length > 0 && h('div', { style: { fontSize: 9, color: 'rgba(240,160,48,.42)',
      marginTop: 6, fontFamily: "var(--font-ui)" } },
      evidenceText('분석 완료 ', 'ANALYZED ') + unlocked.length));

  // 열린 상태: 같은 외부 사이즈, 내부 스크롤
  return h('div', outerProps,
    // 헤더
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 } },
      h('span', { style: { fontFamily: "var(--font-ui)", fontSize: 10,
        color: 'var(--ui)', letterSpacing: 2 } }, evidenceText('조사테이블 ', 'EVIDENCE TABLE ') + '(' + collected.length + '/' + allCollected.length + ')'),
      h('div',{className:'ev-tools'},
        !result && h('button',{type:'button',onClick:function(){
          var nm = viewMode === 'board' ? 'list' : 'board';
          setViewMode(nm);try{localStorage.setItem('ts_evidenceView',nm)}catch(e){}
        }},viewMode==='board'?evidenceText('목록','List'):evidenceText('보드','Board')),
        !p.forceOpen && h('button',{type:'button',onClick:function(){setShow(false)}},evidenceText('닫기','Close')))),

    // Keep the comparison result above the fold even when the board was scrolled.
    h('div', { key: result ? 'outcome' : viewMode, className: 'ev-stage' },
      // 보드 뷰 — 핀 + 연결선 (조합 완성=앰버 실선, 선택 중=점선)
      !result && viewMode==='board' && h(EvidenceBoard, { items: allCollected, activeIds: collected.map(function(e){return e.id}),
        selected: selected, unlockedCombos: unlocked, onToggle: toggle }),
      // 증거 카드 그리드 (목록 뷰)
      !result && viewMode!=='board' && h('div',{className:'ev-list'},
        allCollected.map(function(ev){
          var on=selected.indexOf(ev.id)>=0, active=collected.some(function(e){return e.id===ev.id});
          return h('button',{type:'button',key:ev.id,className:'ev-pick'+(on?' is-sel':''),disabled:!active,
              'aria-pressed':on,onClick:function(){toggle(ev.id)}},
            EvidenceMedia.thumb(ev.id),
            h('span',{className:'ev-pick-body'},
              h('span',{className:'ev-pick-meta'},active?ev.id:evidenceText('분석 완료','Analyzed')),
              h('strong',null,ev.name),
              h('span',null,ev.desc)),
            h('span',{className:'ev-pick-state','aria-hidden':true},on?selected.indexOf(ev.id)+1:active?'+':'✓'));
        })),

      // 결과 표시
      result && result.success && h('div', { style: { marginTop: 4, padding: '10px 12px',
        background: 'rgba(var(--ui-rgb),.045)' } },
        h('div', { style: { fontFamily: "var(--font-ui)", fontSize: 9,
          color: 'var(--ui)', letterSpacing: 1, marginBottom: 4 } },
          '\u25B8 ' + result.combo.name),
        h('div', { style: { fontSize: 12, color: 'var(--ui-text)',
          lineHeight: 1.6 } }, result.combo.result),
        result.wasNew &&
          h('div', { style: { fontSize: 9, color: 'var(--ui)', marginTop: 6,
            fontFamily: "var(--font-ui)" } }, evidenceText('새로운 통찰을 얻었습니다.', 'New insight unlocked.')),
        h('div', { style: { fontSize: 9, color: 'rgba(var(--ui-rgb),.42)', marginTop: 6,
          fontFamily: "var(--font-ui)" } },
          evidenceText('분석에 쓴 자료는 열람 탭에서 다시 볼 수 있습니다.',
            'You can revisit the records in the Browse tab.')),
        h('button',{type:'button',className:'ev-reset',onClick:reset},evidenceText('조합으로 돌아가기','Back to analysis'))),

      result && !result.success && h('div', { style: { marginTop: 4, padding: '8px 12px',
        background: 'rgba(255,68,68,.03)' } },
        h('div', { style: { fontSize: 11, color: 'rgba(255,100,100,.7)',
          lineHeight: 1.5 } }, evidenceFailText(selected)),
        h('button',{type:'button',className:'ev-reset',onClick:reset},evidenceText('다시 선택','Try again'))),

      // 해금된 조합 목록
      renderEvidenceInsights(unlocked, true)),

    // 선택 상태 + 제출 (스크롤 영역 밖, 하단 고정)
    !result && h('div', { style: { display: 'flex', gap: 8, alignItems: 'center',
      justifyContent: 'space-between', marginTop: 8, paddingTop: 6,
      borderTop: '1px solid rgba(var(--ui-rgb),.08)' } },
      h('span', { style: { fontSize: 10, color: 'rgba(var(--ui-rgb),.4)',
        fontFamily: "var(--font-ui)" } },
        evidenceText('선택: ', 'SELECTED: ') + selected.length + '/' + maxSel),
      selected.length >= 2 && h('button', { type:'button',className:'ev-submit',onClick:submit }, evidenceText('분석','ANALYZE')))
  );
}

// 게임 화면용 증거 패널 오버레이 (열람 전용, 조합 불가) — 이미지 중심 대시보드(.rlab) + 카테고리 그룹
function EvidencePanel(p) {
  var allCollected = getCollectedEvidence(p.logs || []).map(localizeEvidenceRecord);
  var collected = (typeof getActiveEvidence === 'function' ? getActiveEvidence(p.logs || []) : getCollectedEvidence(p.logs || [])).map(localizeEvidenceRecord);
  var unlocked = getUnlockedCombos();
  var EN = evidenceLocale() === 'en'; var L = function(ko, en){ return EN ? en : ko; };
  var catColor = { oracle: 'var(--ui)', field: 'rgba(var(--ui-rgb),.78)', external: 'rgba(var(--ui-rgb),.92)', incident: '#ff6f5a', internal: 'rgba(var(--ui-rgb),.6)' };
  var catName = { oracle: L('ORACLE','ORACLE'), field: L('현장','FIELD'), external: L('외부','EXTERNAL'), incident: L('사건','INCIDENT'), internal: L('내부','INTERNAL') };
  var CAT_ORDER = ['oracle','field','external','incident','internal'];

  var groups = {};
  var selection=useState([]);
  allCollected.forEach(function(ev){ var c = ev.cat || 'internal'; (groups[c] = groups[c] || []).push(ev); });
  var availCats = CAT_ORDER.filter(function(c){ return groups[c] && groups[c].length; });

  // 상단 카테고리 필터 — 'all'이면 전체, 아니면 해당 분류만.
  var _ac = useState('all'), activeCat = _ac[0], setActiveCat = _ac[1];
  // 조합 모드 — 이브닝 챗에서 열었을 때(canCombine)만 노출. 조합 UI(EvidenceTable)를 전체 폭으로 표시.
  var _md = useState(p.canCombine && collected.length>=2 ? 'combine' : 'browse'), mode = _md[0], setMode = _md[1];
  var _exp = useState({}), expanded = _exp[0], setExpanded = _exp[1];  // 카드별 상세(근거 원본) 펼침
  var showFilter = allCollected.length > 0 && availCats.length >= 2;
  // 칩이 숨겨졌거나(분류<2) 활성 분류가 사라지면 전체로 폴백 → 통찰·전체 콘텐츠가 다시 보이고 막다른 상태가 없다.
  var effCat = (activeCat !== 'all' && (!showFilter || availCats.indexOf(activeCat) < 0)) ? 'all' : activeCat;

  var help = useRlabHelp('ts_evidenceHelpSeen', p.devPreview);
  var helpRows = [
    [L('열람','BROWSE'), L('자료를 열면 사진과 근거 기록을 함께 볼 수 있습니다. 열람용 자료와 분석을 마친 자료도 여기에 남습니다.','Open a record to see its image and source. Reference material and analyzed records remain available here.')],
    [L('분류','FILTER'), L('상단 분류 칩(ORACLE·현장·외부·사건·내부)으로 원하는 계열만 모아 볼 수 있습니다.','Use the category chips (ORACLE/FIELD/EXTERNAL/INCIDENT/INTERNAL) to view one line at a time.')],
    [L('조합','COMBINE'), L('이브닝 챗에서 [증거 조합]을 열고 같은 사건과 관련된 자료를 골라 보세요. 분석으로 얻은 통찰은 목록 아래에 남습니다.','Link multiple records to unlock a new insight. Combine in the COMBINE tab during Evening Chat; unlocked insights stay at the bottom of this list.')],
    [L('보기','VIEW'), L('조합 화면은 [목록]과 [보드] 두 형식으로 전환할 수 있습니다. 보드에서는 증거가 핀으로 배치되고, 해금된 통찰이 증거 사이 연결선으로 표시됩니다.','The combine view can be toggled between LIST and BOARD. On the board, records appear as pins and unlocked insights are drawn as connecting lines.')]
  ];

  function evCard(ev){
    var isOpen=!!expanded[ev.id];
    var status=!hasEvidenceRecipe(ev)?L('열람용','Reference'):
      collected.some(function(item){return item.id===ev.id})?L('조합 가능','For analysis'):L('분석 완료','Analyzed');
    var src=isOpen?getEvidenceSourceLog(ev):null;
    return h('div',{key:ev.id,className:'ev2-card'+(isOpen?' is-open':''),'data-record':ev.id},
      h('button',{type:'button',className:'ev2-open','aria-expanded':isOpen,
        onClick:function(e){
          var row=e.currentTarget;
          if(isOpen&&row.getBoundingClientRect().top<row.closest('.rlab-body').getBoundingClientRect().top)row.scrollIntoView({block:'nearest'});
          setExpanded(function(m){var n=Object.assign({},m);if(n[ev.id])delete n[ev.id];else n[ev.id]=true;return n});
        }},
        EvidenceMedia.thumb(ev.id),
        h('span',{className:'ev2-copy'},
          h('span',{className:'ev2-id'},ev.id+' · '+status),
          h('strong',{className:'ev2-name'},ev.name),
          h('span',{className:'ev2-desc'},ev.desc)),
        h('span',{className:'ev2-caret','aria-hidden':true},isOpen?'−':'+')),
      isOpen&&h('div',{className:'ev2-detail'},
        EvidenceMedia.figure(ev),
        src&&h('div',{className:'ev2-detail-src'},L('근거 기록','SOURCE')+' · '+displayLogId(src.id)),
        src&&h('div',{className:'ev2-detail-title'},src.title),
        h('div',{className:'ev2-detail-body'},src?src.content:L('원본 기록을 찾을 수 없습니다.','Source record unavailable.')),
        EvidenceMedia.compare(ev,p.logs||[])));
  }

  var EVN = (typeof EVIDENCE !== 'undefined') ? EVIDENCE.length : allCollected.length;
  var EVC = (typeof EVIDENCE_COMBOS !== 'undefined') ? EVIDENCE_COMBOS.length : unlocked.length;

  return h('div', { className: 'rlab-screen ev-panel'+(mode==='combine'?' is-combining':'') },
    h('div', { className: 'rlab-frame' },
      h('div', { className: 'rlab-hero' },
        h('div', { className: 'rlab-hero-img', style: { backgroundImage: 'url(assets/images/evidence/evidence_hero.webp)' } }),
        h('div', { className: 'rlab-hero-top' },
          h('div', { className: 'rlab-kicker' }, h('span', { className: 'rlab-live' }), L('조사 테이블','EVIDENCE TABLE')),
          h('div', { className: 'rlab-hero-ctrls' },
            h(RlabHelpButton, { onClick: help.show, title: L('탭 안내','Tab guide') }),
            h('button', { type: 'button', className: 'rlab-close', 'aria-label': L('닫기','Close'), onClick: function(){ if(p.onClose)p.onClose(); } }, '×'))),
        h('div', { className: 'rlab-hero-id' },
          h('div', { className: 'rlab-hero-name' }, L('조사 테이블','Evidence Table')),
          h('div', { className: 'rlab-hero-role' }, L('담당 정보분석관 · ','Intel analyst · '), h('b', null, L('임재혁','Lim Jae-hyeok'))))),
      h('div', { className: 'rlab-res' },
        h('div', { className: 'rlab-res-item' }, h('div', { className: 'rlab-res-k' }, L('조합 가능','ELIGIBLE')), h('div', { className: 'rlab-res-v' }, collected.length)),
        h('div', { className: 'rlab-res-item' }, h('div', { className: 'rlab-res-k' }, L('수집','COLLECTED')), h('div', { className: 'rlab-res-v' }, allCollected.length + '/' + EVN)),
        h('div', { className: 'rlab-res-item' }, h('div', { className: 'rlab-res-k' }, L('통찰','INSIGHTS')), h('div', { className: 'rlab-res-v' }, unlocked.length + '/' + EVC))),
      p.canCombine && h('div', { className: 'ev2-filter' },
        h('button', { type: 'button', className: 'ev2-chip' + (mode === 'combine' ? ' is-active' : ''), style: { '--chipcol': '#f0a030' }, onClick: function(){ setMode('combine'); } },
          h('span', { className: 'ev2-chip-dot' }), L('증거 조합','COMBINE'), h('span', { className: 'ev2-chip-n' }, unlocked.length + '/' + EVC)),
        h('button', { type: 'button', className: 'ev2-chip' + (mode === 'browse' ? ' is-active' : ''), style: { '--chipcol': 'var(--ui)' }, onClick: function(){ setMode('browse'); } },
          h('span', { className: 'ev2-chip-dot' }), L('열람','BROWSE'), h('span', { className: 'ev2-chip-n' }, allCollected.length))),
      showFilter && mode === 'browse' && h('div', { className: 'ev2-filter' },
        h('button', { type: 'button', className: 'ev2-chip' + (effCat === 'all' ? ' is-active' : ''), style: { '--chipcol': 'var(--ui)' }, onClick: function(){ setActiveCat('all'); } },
          h('span', { className: 'ev2-chip-dot' }), L('전체','ALL'), h('span', { className: 'ev2-chip-n' }, allCollected.length)),
        availCats.map(function(c){
          return h('button', { key: c, type: 'button', className: 'ev2-chip' + (effCat === c ? ' is-active' : ''), style: { '--chipcol': catColor[c] }, onClick: function(){ setActiveCat(c); } },
            h('span', { className: 'ev2-chip-dot' }), catName[c], h('span', { className: 'ev2-chip-n' }, groups[c].length));
        })),
      (p.canCombine && mode === 'combine')
        ? h('div', { className: 'rlab-body' },
            typeof EvidenceTable === 'function' && h(EvidenceTable, { logs: p.logs, selection:selection, unlocked: true, forceOpen: true, onTrust: p.onTrust, onGi: p.onGi, onLog: p.onLog }),
            h('div', { className: 'rlab-foot' }, L('같은 사건을 다룬 자료를 골라 보세요. 열람 탭에서 원문을 확인해도 선택은 유지됩니다.','Select records from the same case. Your selection stays in place while you browse the originals.')))
        : h('div', { className: 'rlab-body' },
        allCollected.length === 0
          ? h('div', { className: 'rlab-empty' }, L('수집된 증거가 없습니다.','No evidence records collected.'))
          : CAT_ORDER.filter(function(c){ return groups[c] && groups[c].length && (effCat === 'all' || c === effCat); }).map(function(c){
              return h('div', { key: c, className: 'ev2-group' },
                h('div', { className: 'ev2-cathead', style: { color: catColor[c] } },
                  h('span', { className: 'ev2-catdot', style: { background: catColor[c] } }),
                  catName[c],
                  h('span', { className: 'ev2-catn' }, groups[c].length)),
                groups[c].map(evCard));
            }),
        effCat === 'all' && renderEvidenceInsights(unlocked, false),
        h('div', { className: 'rlab-foot' }, p.canCombine
          ? L('※ 상단 [증거 조합] 탭에서 증거를 연결할 수 있습니다.','※ Use the COMBINE tab above to link records.')
          : L('※ 증거 조합은 이브닝 챗에서 가능합니다.','※ Evidence combination is available during Evening Chat.'))),
      h(RlabHelpOverlay, { open: help.open, onClose: help.close, title: L('조사 테이블 안내','EVIDENCE TABLE'), ok: L('확인','GOT IT'), rows: helpRows })
    )
  );
}
