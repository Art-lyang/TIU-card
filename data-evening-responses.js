// data-evening-responses.js — 이브닝 챗 플레이어 응답 선택지
// key: EVENING_TRUST_LINES key와 동일, tier별 2개 응답
// trust: 선택 시 해당 캐릭터 호감도 변화량
// reply: 선택 후 캐릭터 짧은 반응 (1줄)

var EVENING_RESPONSES = {
  // 장면별 응답. 같은 날짜의 보고와 훈련도 선택지는 공유하지 않는다.
  'doyun_route_comply': {
    a: { label: "나한테 바로 연락해. 진입은 내가 확인하고 지시하지.", trust: 2, reply: "예. 그럼 본부를 거치지 않고 지휘관님께 바로 무전하겠습니다." },
    b: { label: "명령을 내린 쪽에 다시 문의해.", trust: -1, reply: "예. 답이 올 때까지 대원들을 대기시키겠습니다." }
  },
  'haeun_route_comply': {
    a: { label: "내가 직접 듣지. 왜 반대했나?", trust: 2, reply: "지금도 순찰 한 번에 두 구역을 돕니다. 더 줄이면 한쪽은 비워야 합니다." },
    b: { label: "원본에 의견이 남아 있는지 확인해 줘.", trust: 0, reply: "원본엔 있습니다. 본부에 도착한 사본과 나란히 보여 드리겠습니다." }
  },
  'sejin_route_comply': {
    a: { label: "내 이름으로 요청하지. 어떤 자료부터 받으면 되나?", trust: 2, reply: "가장 최근에 보낸 표본이요. 제가 여기서 분석한 결과랑 비교해 볼 수 있어요." },
    b: { label: "우선 어디까지 조회할 수 있는지 확인해 봐.", trust: 0, reply: "방금 확인했어요. 제가 보낸 시각과 분석이 끝난 시각까지만 보여요." }
  },
  'jaehyuk_route_comply': {
    a: { label: "직접 들은 사례가 있나?", trust: 2, reply: "예. 한 대원이 “진입하면 위험합니다”를 세 번 녹음하고 끝내 지웠습니다." },
    b: { label: "추측은 빼고 장비 점검 결과만 올려.", trust: -1, reply: "알겠습니다. 장비에 이상은 없다고 보고하겠습니다." }
  },
  'doyun_route_resist': {
    a: { label: "그래. 내 지시였다고 보고해. 책임은 내가 진다.", trust: 2, reply: "그 말씀을 듣고 싶었습니다. 대원들한테도 그대로 전하겠습니다." },
    b: { label: "미리 정해 두지 마. 그때 내게 다시 물어.", trust: -1, reply: "알겠습니다. 지시가 엇갈리면 먼저 확인을 요청하겠습니다." }
  },
  'haeun_route_resist': {
    a: { label: "같이 보지. 첫 번째 건부터 읽어 줘.", trust: 2, reply: "첫 건은 진입 보류입니다. 바로 아래에 당시 순찰조가 보낸 경고를 붙였습니다." },
    b: { label: "내가 거부했다는 사실도 분명히 적어 둬.", trust: 0, reply: "그 대목은 그대로 뒀습니다. 이유를 덧붙인 겁니다." }
  },
  'sejin_route_resist': {
    a: { label: "잘했어. 뭐가 빠졌는지 같이 보자.", trust: 2, reply: "여기요. 제가 조명을 켠 뒤부터 끌 때까지, 딱 그 구간이 없어요." },
    b: { label: "지금 보관 중인 사본이 몇 개지?", trust: 0, reply: "목록을 가져올게요. 보낸 날짜별로 정리해 뒀어요." }
  },
  'jaehyuk_route_resist': {
    a: { label: "위성 말고도 그 자리를 보는 장비가 있나?", trust: 2, reply: "그게 문제입니다. 지상 카메라는 아직 확인하지 못했습니다." },
    b: { label: "사각지대를 발견했으면 정식으로 보고해.", trust: -1, reply: "예. 위치와 시간을 적어서 점검 보고서에 넣겠습니다." }
  },
  'doyun_route_comply_a2': {
    a: { label: "나는 읽었어. 지도는 지금 같이 보지.", trust: 2, reply: "그럼 동쪽부터 봐 주십시오. 길이 끊긴 곳을 표시했습니다." },
    b: { label: "누가 결재했는지 확인해 보지.", trust: 0, reply: "예. 승인 시각이 찍힌 화면을 보내 드리겠습니다." }
  },
  'doyun_route_resist_a2': {
    a: { label: "그래. 출발하기 전에 내가 직접 듣겠다.", trust: 2, reply: "예. 이번엔 순찰조장도 데려오겠습니다." },
    b: { label: "지금처럼 보고서에 붙여서 올려.", trust: 0, reply: "알겠습니다. 첫 장에 현장 의견부터 적겠습니다." }
  },
  'haeun_route_comply_a2': {
    a: { label: "어떤 판단이 빠졌는데?", trust: 2, reply: "교대가 늦어진 이유입니다. 본부에서는 지각한 인원이 몇 명인지 묻더군요." },
    b: { label: "본부에서 요청한 수치만 보내면 돼.", trust: -1, reply: "알겠습니다. 제 의견은 지부에 보관할 보고서에 남기겠습니다." }
  },
  'haeun_route_resist_a2': {
    a: { label: "그때 이의가 있었던 건이 있나?", trust: 2, reply: "네. 야간조 배치 건입니다. 그때 쓴 초안이 아직 제게 있습니다." },
    b: { label: "오늘 건만 보고 앞으로도 그럴 거라 생각하진 마.", trust: -1, reply: "네. 오늘 결정에 한해서만 그렇게 기록하겠습니다." }
  },
  'foster_4_33-35': {
    a: { label: "성공했다는데 왜 더 위험하다는 거지?", trust: 2, reply: "한 번 성공한 방식은 다른 곳에도 쓰니까요. 다음엔 어디가 될지 모릅니다." },
    b: { label: "다른 봉쇄선도 같은 실험이었다는 근거는?", trust: 1, reply: "지역은 달라도 실험 절차가 같습니다. 제가 본 기록을 대조해 보시죠." }
  },
  'soyoung_4_34-35': {
    a: { label: "어떤 보고가 늦게 도착하나?", trust: 2, reply: "제가 확인한 건 모두 ORACLE 권고에 이의를 제기한 보고였습니다. 다른 보고는 제때 도착했고요." },
    b: { label: "전송 시각과 도착 시각을 같이 보여 줘.", trust: 1, reply: "네. 바로 옆에 정상적으로 도착한 보고도 띄우겠습니다. 차이가 보일 겁니다." }
  },
  'doyun_2_11-14_training': {
    a: { label: "그래. 순찰조가 직접 본 것부터 짚어 줘.", trust: 2, reply: "예. 대원들이 제일 많이 묻는 게 이변체가 움직이기 직전의 행동입니다." },
    b: { label: "훈련은 지급된 자료로만 진행해.", trust: -1, reply: "알겠습니다. 자료에 없는 질문은 따로 모아 보고드리겠습니다." }
  },
  'doyun_1_1-3': {
    a: { label: '잘 부탁한다. 믿고 맡기겠다.', trust: 2, reply: '...감사합니다. 기대에 부응하겠습니다.' },
    b: { label: '현장 상황 보고 부탁한다.', trust: 1, reply: '알겠습니다. 내일까지 정리해서 올리겠습니다.' }
  },
  'doyun_1_4-6': {
    a: { label: '좋은 판단이었다.', trust: 2, reply: '...감사합니다, 지휘관님.' },
    b: { label: '다음엔 보고 먼저.', trust: -1, reply: '...알겠습니다.' }
  },
  'haeun_1_1-3': {
    a: { label: '잘 부탁한다.', trust: 2, reply: '네, 최선을 다하겠습니다.' },
    b: { label: '현황 보고 준비해둬.', trust: 1, reply: '이미 정리해뒀습니다. 확인해주세요.' }
  },
  'haeun_1_4-6': {
    a: { label: '무리하지 마. 쉴 때 쉬어야지.', trust: 2, reply: '...감사합니다. 가끔 이런 말이 필요한 것 같아요.' },
    b: { label: '컨디션 관리 잘 해.', trust: 0, reply: '네, 알겠습니다.' }
  },
  'sejin_1_1-3': {
    a: { label: '잘 부탁한다. 앞으로 잘 지내봅시다.', trust: 2, reply: '네! 잘 부탁드려요, 지휘관님.' },
    b: { label: '연구 현황을 알려줘.', trust: 1, reply: '네, 정리해서 보고드리겠습니다.' }
  },
  'sejin_1_4-6': {
    a: { label: '무리하지 마.', trust: 2, reply: '...감사합니다. 그런 말 처음 들어요.' },
    b: { label: '결과가 나오면 보고해.', trust: 0, reply: '네, 알겠습니다.' }
  },
  'jaehyuk_1_1-3': {
    a: { label: '잘 부탁한다. 시스템은 맡기겠다.', trust: 2, reply: '감사합니다. 책임지겠습니다.' },
    b: { label: '시스템 현황 보고 부탁한다.', trust: 1, reply: '알겠습니다. 정리해서 올리겠습니다.' }
  },
  // (삭제) 'jaehyuk_1_5-8' 고아 응답 제거 — 조사테이블 해금 응답은 data-evening-extra-2a.js의 'jaehyuk_1_5-99'/'jaehyuk_2_5-99'로 단일화
  'doyun_2_11-14': {
    a: { label: '함께 지킨다.', trust: 2, reply: '...알겠습니다. 지휘관님 결정 따르겠습니다.' },
    b: { label: '전략을 세우자.', trust: 1, reply: '알겠습니다. 작전안 준비하겠습니다.' }
  },
  'haeun_2_11-14': {
    a: { label: '함께 확인하자.', trust: 2, reply: '네, 같이 봐주시면 분석이 빨라질 것 같습니다.' },
    b: { label: '증거를 더 모아.', trust: 0, reply: '알겠습니다. 더 조사해보겠습니다.' }
  },
  'sejin_2_11-14': {
    a: { label: '연구를 계속해.', trust: 2, reply: '감사합니다. 결과가 나오면 바로 알려드릴게요.' },
    b: { label: '건강 먼저 챙겨.', trust: 2, reply: '...네, 주의하겠습니다.' }
  },
  'jaehyuk_2_11-14': {
    a: { label: '좋은 발견이다.', trust: 2, reply: '감사합니다. 더 파보겠습니다.' },
    b: { label: 'ORACLE에 들키면 안 된다.', trust: 1, reply: '네, 조심하겠습니다.' }
  },
  'jaehyuk_2_18-24': {
    a: { label: '함께 해결하자.', trust: 2, reply: '네, 지휘관님이 계시니까 할 수 있습니다.' },
    b: { label: '단계적으로 접근해.', trust: 1, reply: '알겠습니다. 순서대로 진행하겠습니다.' }
  }
};

// 현재 챗에 맞는 응답 찾기
function getEveningResponse(chat, trust) {
  var key=getEveningResponseKey(chat);
  return key?EVENING_RESPONSES[key]:null;
}

function getEveningResponseKey(chat) {
  if (!chat || !EVENING_RESPONSES) return null;
  // A named scene must never borrow a reply from an overlapping date range.
  var topic = chat.responseKey || chat.lineKey;
  if (topic) return EVENING_RESPONSES[topic] ? topic : null;
  var charKeyMap = {'서하은':'haeun','강도윤':'doyun','윤세진':'sejin','임재혁':'jaehyuk','마르쿠스 베버':'weber','닉 포스터':'foster','박소영':'soyoung'};
  var ck = charKeyMap[chat.char];
  if (!ck) return null;
  var exactKey = ck + '_' + chat.act[0] + '_' + chat.dayMin + '-' + chat.dayMax;
  if (EVENING_RESPONSES[exactKey]) return exactKey;
  // The four original intro windows were extended from DAY 3 to DAY 4.
  if (chat.act[0] === 1 && chat.dayMin === 1 && chat.dayMax === 4) {
    var intro = ck + '_1_1-3';
    if (EVENING_RESPONSES[intro]) return intro;
  }
  return null;
}

if (typeof registerUprisingEveningResponses === 'function') {
  registerUprisingEveningResponses();
}
