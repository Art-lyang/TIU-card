// data-facility-uprising-a.js — Part A (해금 체크 + 이브닝 + 응답)
// 분리 원본: data-facility-uprising.js
// 흐름 전체: A(이브닝 트리거) → B(체인 CH-008 + 엔딩 H + 로그)
// Depends on: data-facility.js, data-chains.js, data-endings.js, evening system

// ═══ Uprising 시설 5개 정의 (FE-012~016) — data-facility.js 에 통합됨 (main 머지 후)
// 아래 블록은 중복이므로 비활성화. data-facility.js 에서 직접 정의
if (false && typeof FACILITY_EXPANSIONS !== 'undefined') {
  FACILITY_EXPANSIONS.push(
    { id: "FE-012-DISABLED", uprising: true,
      name: "자체 서버룸",
      desc: "ORACLE과 분리된 독립 데이터 서버룸을 B2에 구축합니다.",
      hint: "▸ 승인 시 로컬 백업/독립 운영 기반",
      cardMsg: "임재혁: \"ORACLE 외부에 독립 서버룸을 두면, 비상시 데이터 유실을 막을 수 있습니다.\n이중 유지비가 들지만 — 장기적으론 필수입니다.\"",
      cardLeft: { label: "불필요하다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 },
      cardRight: { label: "구축 승인", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 },
      rewardFx: { c: 0, r: -1, t: 1, o: 0 },
      rewardTitle: "[확장] B2 자체 서버룸",
      rewardDesc: "ORACLE과 분리된 로컬 서버룸을 운영합니다.",
      rewardBenefit: "신뢰 +5", rewardCost: "자원 -5",
      newCardIds: ["C-FE012-A"],
      facilityFloor: "b2", facilityRoom: "local_server", facilityAction: "add",
      upgradeCost: 15, minDay: 14, minAct: 2, coverLog: null }
  );
}

// ═══ 폐쇄회로 해금 체크 ═══
var UPRISING_REQUIRED = ["FE-007", "FE-012", "FE-013", "FE-014", "FE-015", "FE-016"];
var UPRISING_MIN_TOTAL = 10;

function checkUprisingReady(facility, trust) {
  if (typeof getActiveSessionDeck === "function") {
    var activeDeck = getActiveSessionDeck();
    if (activeDeck && activeDeck.packs && activeDeck.packs.length > 0 && typeof hasSessionDeckPack === "function" && !hasSessionDeckPack("UPRISING_INFRA")) return false;
  }
  if (!facility || !facility.completed) return false;
  var comp = facility.completed;
  if (comp.length < UPRISING_MIN_TOTAL) return false;
  for (var i = 0; i < UPRISING_REQUIRED.length; i++) {
    if (comp.indexOf(UPRISING_REQUIRED[i]) < 0) return false;
  }
  if (!trust || (trust.jaehyuk || 0) < 50) return false;
  return true;
}

// ═══ 이브닝챗: 폐쇄회로 제안 (임재혁) ═══
// 조건: checkUprisingReady + LOG-UPRISING-OFFER 미보유 + Act 2~3
if (typeof EVENING_CHATS !== 'undefined') {
  EVENING_CHATS.push(
    { historyPrefix: "지휘관님. 잠깐 시간 되십니까.", char: '임재혁', act: [2, 3], dayMin: 18, dayMax: 30,
      condFn: function(p) {
        return checkUprisingReady(p.facility, p.trust) &&
          p.logs.indexOf('LOG-UPRISING-OFFER') < 0;
      },
      lines: [
        "지휘관님, 잠시 통화 괜찮으십니까?",
        "본부와 연락이 끊겨도 기지를 운영할 수 있을지 확인해 봤습니다.",
        "전력과 통신에는 문제가 없습니다.",
        "승인해 주신 독립 서버와 통신망에 전원까지 갖춰 놨습니다.",
        "본부와 연결이 끊겨도 이쪽 설비는 그대로 쓸 수 있습니다.",
        "한 가지 걸리는 건 지휘 계통입니다.",
        "지금은 ORACLE을 거쳐야 각 부서로 지시가 갑니다.",
        "그래서 기지 안에서만 쓰는 폐쇄회로를 따로 설치하려고 합니다.",
        "그러면 지휘관실에서 각 부서로 직접 명령을 보낼 수 있습니다.",
        "서하은 부지휘관에게 프로그램을 부탁하고, 장비는 제가 연결하겠습니다.",
        "현장 통제는 강도윤 전술지휘관과 협의하겠습니다.",
        "지금 당장 본부와의 연결을 끊자는 건 아닙니다.",
        "프로메테우스의 도움을 받거나 기지를 떠나는 방법도 있겠죠.",
        "하지만 여기 남기로 한다면 우리 손으로 지휘할 수단이 필요합니다.",
        "폐쇄회로 설치를 준비해도 되겠습니까?"
      ] }
  );
}

if (typeof EVENING_TRUST_LINES !== 'undefined') {
  EVENING_TRUST_LINES['jaehyuk_2_18-30'] = {
    low: [
      "독립 설비 점검을 마쳤습니다.",
      "본부와 연결이 끊겨도 전력과 통신은 유지됩니다.",
      "명령을 각 부서로 직접 보내려면 별도 폐쇄회로가 필요합니다.",
      "설치를 준비해도 되겠습니까?"
    ],
    high: [
      "지휘관님, 본부에서 응답이 없을 때를 대비해 점검을 해 봤습니다.",
      "서버도, 통신도, 전력도 이제 지부에서 해결할 수 있습니다.",
      "다만 각 부서에 명령을 보내려면 아직 ORACLE을 거쳐야 합니다.",
      "폐쇄회로를 따로 두면 지휘관실에서 직접 지시할 수 있습니다.",
      "제가 준비를 시작해도 되겠습니까?"
    ],
    bond: [
      "지휘관님, 저도 여기 남고 싶습니다.",
      "그래서 한 가지 부탁드리려고 합니다.",
      "본부가 응답하지 않으면 지금은 지휘관님 지시도 각 부서에 전달할 수 없습니다.",
      "독립 서버와 통신망, 전원까지 모두 준비됐습니다.",
      "이제 폐쇄회로만 연결하면 지휘관실에서 직접 명령을 보낼 수 있습니다.",
      "연결을 끊을지 말지는 나중에 결정하셔도 됩니다.",
      "우선 준비부터 하게 해 주십시오."
    ]
  };
}

if (typeof EVENING_RESPONSES !== 'undefined') {
  EVENING_RESPONSES['jaehyuk_2_18-30'] = {
    a: { label: '승인한다. 폐쇄회로 설치를 준비해.', trust: 3,
      reply: '예. 먼저 각 부서까지 연결할 회선부터 확인하겠습니다.',
      log: 'LOG-UPRISING-OFFER' },
    b: { label: '보류한다. 아직은 연결하지 마.', trust: -1,
      reply: '예. 설비는 그대로 두고 승인을 기다리겠습니다.',
      log: null }
  };
}

function registerUprisingEveningResponses() {
  if (typeof EVENING_RESPONSES === 'undefined') return;
  if (EVENING_RESPONSES['jaehyuk_2_18-30']) return;
  EVENING_RESPONSES['jaehyuk_2_18-30'] = {
    a: { label: '승인한다. 폐쇄회로 설치를 준비해.', trust: 3,
      reply: '예. 먼저 각 부서까지 연결할 회선부터 확인하겠습니다.',
      log: 'LOG-UPRISING-OFFER' },
    b: { label: '보류한다. 아직은 연결하지 마.', trust: -1,
      reply: '예. 설비는 그대로 두고 승인을 기다리겠습니다.',
      log: null }
  };
}
registerUprisingEveningResponses();
