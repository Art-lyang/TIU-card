// data-result-text.js
// Use the chosen order and visible changes when a scene has no authored reply.

var RESULT_TEXT = {};

function _rtLocale() {
  try {
    return (window.TS_I18N && window.TS_I18N.getLocale && window.TS_I18N.getLocale()) || 'ko';
  } catch (e) {
    return 'ko';
  }
}

function _rtBadEnglishText(v) {
  return /[\uac00-\ud7a3]/.test(String(v || '')) || /\ufffd|[?]{2,}/.test(String(v || ''));
}

RESULT_TEXT['RH-06_left']='서하은 “날짜는 비워 두겠습니다. 나갈 순서만 적어 두죠.”';
RESULT_TEXT['RH-06_right']='서하은 “그럼 명단은 만들지 않겠습니다. 각자 자기 기록만 갖고 있죠.”';
RESULT_TEXT['CH-008-1_left']='임재혁이 첫 장치인 전력 전환 스위치를 설치했다.';
RESULT_TEXT['CH-008-1_right']='점검을 마치고 첫 장치 설치를 시작했다.';
RESULT_TEXT['CH-008-1B_left']='ORACLE은 장비를 정기 교체했다는 내 설명을 일단 받아들였다.';
RESULT_TEXT['CH-008-1B_right']='임재혁의 서버 최적화 작업으로 기록됐다. ORACLE은 더 묻지 않았다.';
RESULT_TEXT['CH-008-2_left']='ORACLE 명령 체계에 백도어를 심었다.';
RESULT_TEXT['CH-008-2_right']='두 차례 확인을 거쳐 명령 체계에 백도어를 심었다.';
RESULT_TEXT['CH-008-2B_left']='간부들을 만난 건 팀 사기 관리 때문이라고 보고했다. ORACLE은 일단 수긍했다.';
RESULT_TEXT['CH-008-2B_right']='시설 확장을 위한 현장 확인으로 보고했다. 폐쇄회로는 들키지 않았다.';
RESULT_TEXT['CH-008-3_left']='강도윤이 외부 통신 차단기 설치를 마쳤다.';
RESULT_TEXT['CH-008-3_right']='차단기 최종 점검을 마쳤다. 이제는 돌이키기 어렵다.';
RESULT_TEXT['CH-008-3B_left']='ORACLE의 운영자라고 답했다. 더는 묻지 않았다. 폐쇄회로는 무사하다.';
RESULT_TEXT['CH-008-3B_right']='보고서를 제출하겠다는 말로 시간을 벌었다. 폐쇄회로는 무사하다.';

function getResultText(cardId, dir, applied) {
  if (!cardId || (dir !== 'left' && dir !== 'right')) return null;
  if(typeof LateRoutes!=='undefined'){var late=LateRoutes.receipt(cardId,dir,_rtLocale()==='en');if(late)return late;}
  if(typeof FieldVoices!=='undefined'){
    var receipt=FieldVoices.result(cardId,dir,_rtLocale()==='en');
    if(receipt)return receipt;
  }
  var key = cardId + '_' + dir;
  if (_rtLocale() === 'en' && typeof tc === 'function') {
    var loc = tc('resultText', key, null);
    if (loc && loc.text) return loc.text;
    if (typeof loc === 'string') return loc;
  }
  if (RESULT_TEXT[key]) {
    if (_rtLocale() !== 'en' || !_rtBadEnglishText(RESULT_TEXT[key])) return RESULT_TEXT[key];
  }

  var card = applied && applied.card;
  if (!card && typeof getDefinedCard === 'function') card = getDefinedCard(cardId);
  if (!card && typeof CARDS !== 'undefined') card = CARDS.find(function(c){return c.id===cardId});
  if (!card || !card[dir]) return null;
  var en = _rtLocale() === 'en';
  if(card.mailFollowup&&typeof SDACMail!=='undefined')return SDACMail.cardCopy(card,en)[dir+'ResultMsg'];
  if (card.isFacilityProposal) {
    var fe = FACILITY_EXPANSIONS.find(function(item){return item.id===card.feId});
    var view = fe && getFacilityExpansionView(fe);
    if (view) return view.name + (dir === 'right'
      ? (en ? ' approved. Construction can now appear as a reward.' : ' 승인. 보상으로 공사를 선택할 수 있습니다.')
      : (en ? ' deferred. Revisit the proposal in Facilities.' : ' 보류. 시설에서 다시 검토할 수 있습니다.'));
  }
  var loc = typeof tc === 'function' ? tc('cards',cardId,null) : null;
  if (card.field && typeof FieldReports !== 'undefined') loc = FieldReports.follow(card.field,en) || loc;
  var authoredResult=(loc&&loc[dir+'ResultMsg'])||card[dir].resultMsg;
  if(authoredResult&&(!en||!_rtBadEnglishText(authoredResult)))return authoredResult;
  // An immediate radio reply already played on the card. Keep it in the journal.
  var reply = (loc && loc[dir+'ReplyMsg']) || card[dir].replyMsg;
  if (reply && (!en || !_rtBadEnglishText(reply))) return applied ? null : reply;

  var label = (loc && loc[dir+'Label']) || card[dir].label;
  if (typeof label === 'function') label = label();
  if (!label || (en && _rtBadEnglishText(label))) return null;
  // A journal replay has no before/after pair. Never reconstruct it from nominal fx or disclose GI.
  var parts = [label];
  if (applied && applied.before && applied.after) {
    var names = en ? ['Containment','Resources','Trust','Rating'] : ['봉쇄','자원','신뢰','평가'];
    ['c','r','t','o'].forEach(function(key,i){
      var delta = applied.after[key] - applied.before[key];
      if (delta) parts.push(names[i]+' '+(delta>0?'+':'')+delta);
    });
  }
  return parts.join(' · ');
}
