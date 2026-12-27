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
RESULT_TEXT['CH-008-1_left']='예비 부품을 써서 전력을 끊지 않고 전환 스위치를 달았다.';
RESULT_TEXT['CH-008-1_right']='점검 중 잠시 전력을 차단하고 기존 부품으로 전환 스위치를 달았다.';
RESULT_TEXT['CH-008-1B_left']='내 이름을 작업 승인란에 남겼다. 스위치에 관한 언급은 없었다.';
RESULT_TEXT['CH-008-1B_right']='전력 측정값만 보냈다. 승인란은 비워 뒀다.';
RESULT_TEXT['CH-008-2_left']='지부 서버에 전환 코드를 넣고 복구조를 대기시켰다.';
RESULT_TEXT['CH-008-2_right']='지부 서버에 전환 코드를 넣고 예비 서버까지 연결했다.';
RESULT_TEXT['CH-008-2B_left']='복구 훈련 명목으로 참석자 명단을 올렸다. 이제 그 이름들이 ORACLE에도 남는다.';
RESULT_TEXT['CH-008-2B_right']='훈련 목적만 보고했다. 누가 회의실에 있었는지는 내 일지에만 적었다.';
RESULT_TEXT['CH-008-3_left']='차단기 설치를 마쳤다. 끝 초소와 연락이 끊기면 연락병이 직접 지시를 전한다.';
RESULT_TEXT['CH-008-3_right']='끝 초소에 예비 중계기를 붙이고 차단기 설치를 마쳤다.';
RESULT_TEXT['CH-008-3B_left']='보고서에 서명했다. 앞으로 통신이 끊기면 기록에 남을 이름은 내 이름이다.';
RESULT_TEXT['CH-008-3B_right']='통신 시험 기록을 첨부했다. 자동 보고를 끊을 장치 이야기는 뺐다.';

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

  var label = (typeof SessionStories!=='undefined' && SessionStories.receipt(cardId,dir,en)) ||
    (loc && loc[dir+'Label']) || card[dir].label;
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
