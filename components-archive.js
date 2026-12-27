// components-archive.js - ORACLE ARCHIVE viewer (dossier)
// 구조: 카테고리 2열 그리드(페이저 없음) → 항목 스크롤 리스트 → 상세.
// 화면 자체가 overflow-y:auto 라 목록은 스크롤로 소화한다 — 페이저 금지.
var getLocale=function(){return (window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale())||'ko'};

function ArchiveViewer(p) {
  var s1 = useState(null), selCat = s1[0], setSelCat = s1[1];
  var s2 = useState(null), selEntry = s2[0], setSelEntry = s2[1];
  var memory = useState(false);
  var locale = getLocale();
  var isKo = locale === 'ko';
  var _help = useRlabHelp('ts_archiveHelpSeen', false);
  var _AJ = function(ko,en){ return isKo ? ko : en; };
  var _archiveHelpRows = [
    [_AJ('열람 조건','ACCESS'), _AJ('이번 회차에서 확보한 기록에 따라 열 수 있는 문서가 달라집니다.','The records you secure this run determine which documents you can open.')],
    [_AJ('분류','CATEGORIES'), _AJ('분류를 선택하면 열람 가능한 문서와 잠긴 문서 수가 표시됩니다.','Choose a category to see available documents and the number still locked.')],
    [_AJ('새 문서','NEW'), _AJ('문서를 열면 그 항목의 NEW 표시만 사라집니다. 어디까지 읽었는지는 저장하지 않습니다.','Opening a document clears only its NEW marker. The archive does not track how far you read.')]
  ];
  var catLabelMapEn = {
    '이변체': 'Anomalies',
    '인물': 'Personnel',
    '조직': 'Organizations',
    '시설': 'Facilities',
    '과학': 'Science',
    '시스템': 'Systems',
    '지역': 'Regions',
    '사건기록': 'Incident Records',
    '인물심화': 'Personnel Dossiers',
    '작전가이드': 'Operation Guides',
    '시설기록': 'Facility Records',
    '보안감사': 'Security Audits',
    '프로토콜': 'Protocols',
    '현장분석': 'Field Analysis'
  };
  var catLabel = function(cat){ return isKo ? cat : (catLabelMapEn[cat] || cat); };
  var entryView = function(entry){
    if(!entry)return entry;
    var loc = (!isKo && typeof tc === 'function') ? tc('archiveEntries', entry.id, null) : null;
    if(!loc)return entry;
    var out = {};
    for(var k in entry){ if(entry.hasOwnProperty(k)) out[k] = entry[k]; }
    if(loc.title) out.title = loc.title;
    if(loc.content) out.content = loc.content;
    if(loc.cat) out.cat = loc.cat;
    return out;
  };
  var unlocked = ARCHIVE_ENTRIES.filter(function(e) { return e.unlock(p.logs) });
  var vEntries = ARCHIVE_ENTRIES.filter(function(e) { return !(e.hidden && !e.unlock(p.logs)) });
  var locked = vEntries.length - unlocked.length;
  var seen = p.seenArchive || [];
  // Only acknowledge an entry opened from this run's list. A marker is not a reading history.
  function openEntry(id) {
    if (seen.indexOf(id) < 0 && p.onMarkSeen) p.onMarkSeen(id);
    setSelEntry(id);
  }
  var bgOverlay = IMG.bg_corridor ? h('div', { className: 'bg-overlay', style: { backgroundImage: 'url(' + IMG.bg_corridor + ')', opacity: 0.06 } }) : null;

  // Personal notes never mark official archive entries as read.
  if(memory[0]) return h(CommanderRecord,{logs:p.logs,en:!isKo,back:function(){memory[1](false)},close:p.onClose});
  var notesLink = h(CommanderRecordLink,{en:!isKo,open:function(){memory[1](true)}});
  // ── 항목 상세 ──
  var entry = selEntry && unlocked.find(function(e) { return e.id === selEntry });
  if (entry) {
    var eView = entryView(entry);
    var note = entry.followup ? entry.followup(p.logs, !isKo) : '';
    return h('div', { className: 'screen vw-screen' },
      h('div', { className: 'vw-wrap' },
        h('div', { className: 'vw-panel' },
          h('div', { className: 'vw-panel-h' }, '// ORACLE ARCHIVE', h('span', null, isKo ? '항목 열람' : 'ENTRY VIEW')),
          h('div', { style: { marginBottom: 10 } }, h('span', { className: 'vw-cat-badge' }, catLabel(entry.cat))),
          ['ARC-CHAR-JUNGCHEOL','ARC-PER-PILEHEAD-PROFILE','ARC-PER-FOSTER-FIELD'].indexOf(entry.id)>=0 && notesLink,
          h('div', { className: 'vw-detail-title' }, eView.title),
          EvidenceMedia.related(p.logs,null,entry.id),
          h('div', { className: 'vw-detail-body' }, eView.content, note ? '\n\n' + note : null)
        ),
        h('div', { className: 'vw-buttons' },
          h('button', { className: 'btn', onClick: function() { setSelEntry(null) } }, isKo ? '← 목록' : '← List'),
          h('button', { className: 'btn bf-enter', onClick: p.onClose }, isKo ? '닫기' : 'Close')
        )
      )
    );
  }

  // ── 카테고리 내 항목 목록 (스크롤 — 페이저 없음) ──
  if (selCat) {
    var catEntries = unlocked.filter(function(e) { return e.cat === selCat });
    var catLocked = vEntries.filter(function(e) { return e.cat === selCat && !e.unlock(p.logs) }).length;
    return h('div', { className: 'screen vw-screen' },
      bgOverlay,
      h('div', { className: 'vw-wrap' },
        h('div', { className: 'vw-panel' },
          h('div', { className: 'vw-panel-h' }, '// ' + catLabel(selCat).toUpperCase(), h('span', null, isKo ? (catEntries.length + ' 해금' + (catLocked > 0 ? ' · ' + catLocked + ' 미발견' : '')) : (catEntries.length + ' UNLOCKED' + (catLocked > 0 ? ' · ' + catLocked + ' LOCKED' : '')))),
          catEntries.map(function(e) {
            var isNew = seen.indexOf(e.id) < 0;
            var eView = entryView(e);
            return h('button', { key: e.id, type: 'button', className: 'vw-row vw-row-entry' + (isNew ? ' is-new' : ''), onClick: function() { openEntry(e.id) } },
              h('span', { className: 'vw-row-name' }, eView.title),
              isNew && h('span', { className: 'vw-new-badge' }, 'NEW')
            );
          }),
          catLocked > 0 && h('div', { className: 'vw-note' }, isKo ? (catLocked + '건의 항목이 잠겨 있습니다') : (catLocked + ' entries still locked'))
        ),
        h('div', { className: 'vw-buttons' },
          h('button', { className: 'btn', onClick: function() { setSelCat(null) } }, isKo ? '← 카테고리' : '← Categories'),
          h('button', { className: 'btn bf-enter', onClick: p.onClose }, isKo ? '닫기' : 'Close')
        )
      )
    );
  }

  // ── 카테고리 그리드 (2열, 전체 한 화면) ──
  var pct = vEntries.length > 0 ? Math.round(unlocked.length / vEntries.length * 100) : 0;
  return h('div', { className: 'screen vw-screen' },
    bgOverlay,
    h(RlabHelpOverlay, { open: _help.open, onClose: _help.close, title: _AJ('아카이브 — 세계관 기록', 'ARCHIVE — WORLDBUILDING RECORDS'), ok: _AJ('확인','GOT IT'), rows: _archiveHelpRows }),
    h('div', { className: 'vw-wrap' },
      h('div', { className: 'vw-panel' },
        h('div', { className: 'vw-panel-h' }, '// ORACLE ARCHIVE', h(RlabHelpButton, { onClick: _help.show, title: _AJ('아카이브 안내','Archive guide') }), h('span', null, unlocked.length + '/' + vEntries.length + (isKo ? ' 해금' : ' UNLOCKED'))),
        h('div', { className: 'vw-prog', 'aria-hidden': true }, h('div', { className: 'vw-prog-fill', style: { width: pct + '%' } })),
        notesLink,
        h('div', { className: 'vw-cat-grid' },
          ARCHIVE_CATEGORIES.map(function(cat) {
            var catUnlocked = unlocked.filter(function(e) { return e.cat === cat }).length;
            var catTotal = vEntries.filter(function(e) { return e.cat === cat }).length;
            var catNew = unlocked.filter(function(e) { return e.cat === cat && seen.indexOf(e.id) < 0 }).length;
            var isEmpty = catUnlocked === 0;
            return h('button', { key: cat, type: 'button', disabled: isEmpty, className: 'vw-cat-cell' + (isEmpty ? ' is-empty' : '') + (catNew > 0 ? ' is-new' : ''), onClick: isEmpty ? null : function() { setSelCat(cat) } },
              h('span', { className: 'vw-cat-cell-name' }, catLabel(cat)),
              h('div', { className: 'vw-cat-cell-meta' },
                catNew > 0 && h('span', { className: 'vw-new-badge' }, 'NEW ' + catNew),
                h('span', null, catUnlocked + '/' + catTotal)
              )
            );
          })
        ),
        locked > 0 && h('div', { className: 'vw-note' }, isKo ? (locked + '건의 항목이 잠겨 있습니다') : (locked + ' entries still locked'))
      ),
      h('div', { className: 'vw-buttons' },
        h('button', { className: 'btn bf-enter', onClick: p.onClose }, isKo ? '닫기' : 'Close')
      )
    )
  );
}
