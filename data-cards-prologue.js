// data-cards-prologue.js — 새 Act 1 (Part 1: CA-001~CA-018 핵심 카드)
// 컨셉: 기지 소개 + 일상 운영 + ORACLE 유능함 → 미세 이상 징후
// 주의: 임재혁 조사 테이블 없음. introOk 필터 고려해 초반 카드는 직책 표기 우선.
// Part 2(CA-019~CA-033 보충 풀)는 data-cards-prologue-2.js 참조

var CARDS_PROLOGUE = [

  // ═══ 기지 적응 / 도착 (CA-001~CA-006) ═══
  // CA-001: 1회차 — 기본 도착 카드
  { id: "CA-001", act: [1], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day <= 1 && (typeof Save!=='undefined' ? Save.getSessions() : 0) === 0; },
    msg: "[ORACLE] KR-INIT-001 한국지부. 지휘관 이중철 부임 등록 완료. 단말기 초기화 97.1%.\n\n간부 네 명이 지휘관실로 들어왔다. 부지휘관이 내 앞에 교대표를 놓았다.\n\n“지휘관님, 야간 당직을 마친 대원 한 명이 아직 1층에 남아 있습니다.”",
    left: { label: "여기서 먼저 보고를 듣지.", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1 },
    right: { label: "그 대원한테 가 보지. 안내해.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  // CA-001B: 2회차+ — ORACLE이 지휘관 적성 데이터 분석 후 Act 1 생략 제안 (메타 인식 플레이어만 의미 해석)
  { id: "CA-001B", act: [1], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day <= 1 && (typeof Save!=='undefined' ? Save.getSessions() : 0) >= 1; },
    msg: "[ORACLE] KR-INIT-001 한국지부. 지휘관 이중철 부임 등록 완료. 적성 평가 결과에 따라 기지 적응 절차를 생략할 수 있습니다.\n\n간부 네 명이 들어왔다. 부지휘관이 교대표를 든 채 내 대답을 기다렸다.\n\n“지휘관님, 현황 보고부터 시작할까요?”",
    left: { label: "그래. 처음부터 듣겠다.", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 },
    right: { label: "보고는 생략한다. ACT II로.", fx: { c: 0, r: -1, t: -1, o: 2 }, g: 2 } },

  { id: "CA-002", act: [1], priority: "하", bg: "base", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "부지휘관이 결재 서류 열두 건을 올립니다.\n\n“지난 석 달 동안 ORACLE 지시만으로 처리할 수 없었던 일들입니다. 지휘관 결재가 필요합니다.”\n\n[ORACLE] 우선순위 분류 완료.",
    left: { label: "ORACLE 순서대로 일괄 결재한다", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1 },
    right: { label: "부지휘관과 한 건씩 검토한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 } },

  { id: "CA-003", act: [1], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day <= 3 },
    msg: "기술관이 단말기에서 자리를 비켜 줍니다.\n\n“ORACLE에 질문을 한번 해 보시겠습니까? 어느 자료를 보고 답했는지도 바로 보실 수 있습니다.”\n\n[ORACLE] 초기 적응 지원 모드를 시작합니다.",
    left: { label: "사용법부터 보여 줘.", fx: { c: 0, r: 0, t: 1, o: 1 }, g: 1 },
    right: { label: "설명은 나중에. 현장부터 보지.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -1 } },

  { id: "CA-004", act: [1], priority: "하", bg: "forest", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "현장 요원이 동쪽 봉쇄선을 따라 난 순찰로를 가리킵니다.\n\n“이변체가 지나간 흔적은 없습니다. 숲 안쪽 순찰로도 걸어서 점검할까요?”\n\n[ORACLE] 봉쇄선 안정도 93%. 위협도 낮음.",
    left: { label: "순찰로 끝까지 확인해.", fx: { c: 1, r: 0, t: 1, o: 0 }, g: 0 },
    right: { label: "숲 안쪽은 감시망으로 확인해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-005", act: [1], priority: "하", bg: "lab", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "연구원이 빈 관찰대를 가리킵니다.\n\n“지금은 활성 샘플이 없습니다. 저희 관찰 기록부터 보실래요?”\n\n[ORACLE] 이변체 활동 지수 0.7. 관측 이래 최저치입니다.",
    left: { label: "연구팀이 관찰한 것부터 듣겠다.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 },
    right: { label: "ORACLE의 평가 기준부터 보지.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-006", act: [1], priority: "하", bg: "supply", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "[ORACLE] 오늘은 동쪽 봉쇄선의 감시를 강화한 뒤 예비 물자를 점검할 것을 권고합니다.\n\n두 작업에 같은 인원이 배정돼 있습니다. 어느 쪽부터 보낼지 현장에서 지시를 기다립니다.",
    left: { label: "권고대로 동쪽부터 살핀다", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 2 },
    right: { label: "현장 보고를 듣고 순서를 정한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 } },

  // ═══ 일상 운영 (CA-007~CA-013) ═══
  { id: "CA-007", act: [1], priority: "하", bg: "supply", once: true,
    msg: "보급차가 스무 분 일찍 도착했습니다. 강도윤이 배분표를 들고 하역장에 서 있습니다.\n\n[ORACLE] 식량 11일분. 연료 정상. 의약품 D+ 등급.\n\n“의무실 쪽도 와 있습니다. 약부터 내릴까요?”",
    left: { label: "의약품부터 넘겨.", fx: { c: 0, r: 2, t: 1, o: 0 }, g: 0 },
    right: { label: "권고 배분표 순서대로 내려.", fx: { c: 0, r: 2, t: 0, o: 1 }, g: 1 } },

  { id: "CA-008", act: [1], priority: "하", bg: "base", once: true,
    msg: "임재혁이 비상 발전기의 회로 사진을 보여 줍니다.\n\n“여기 보이시죠? 오래된 회로부터 갈아야 합니다. ORACLE이 뽑은 교체 순서가 제가 짠 것과 거의 같습니다.”\n\n[ORACLE] 예상 비용과 작업 일정을 전송합니다.",
    left: { label: "회로 교체를 승인한다", fx: { c: 1, r: -2, t: 0, o: 1 }, g: 1 },
    right: { label: "기존 회로를 계속 쓴다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "CA-009", act: [1], priority: "하", bg: "base", once: true,
    msg: "첫 정규 훈련을 앞두고 강도윤이 훈련장에 대원들을 모았습니다.\n\n“이변체 대응 훈련입니다. 현장과 같은 조건으로 하겠습니다.”\n\n[ORACLE] 부상 위험을 낮춘 훈련안 A-3을 권고합니다.",
    left: { label: "실전 조건으로 진행해.", fx: { c: 0, r: 0, t: 2, o: 0 }, g: 0 },
    right: { label: "이번엔 A-3으로 하지.", fx: { c: 1, r: -1, t: 0, o: 2 }, g: 2 } },

  { id: "CA-010", act: [1], priority: "하", bg: "weather", tag: "weather", once: true,
    msg: "서하은이 이틀 치 작업표와 기상도를 나란히 띄웁니다.\n\n“이틀간은 맑겠습니다. 이틀을 다 외부 작업에 쓰면 내부 정비는 미뤄야 합니다.”\n\n[ORACLE] 봉쇄선 전 구간 점검을 권고합니다.",
    left: { label: "봉쇄선을 전부 점검한다", fx: { c: 2, r: -1, t: 1, o: 1 }, g: 1 },
    right: { label: "기지 안부터 정비한다", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "CA-011", act: [1], priority: "중", bg: "forest", once: true,
    msg: "서쪽 봉쇄선에서 움직임이 잡혔습니다.\n\n[ORACLE] 야생동물의 계절 이동. 대응 불필요.\n\n강도윤이 쌍안경을 내립니다. “고라니 떼 맞습니다. 현장 일지에도 적어 둘까요?”",
    left: { label: "목격한 내용도 남겨.", fx: { c: 1, r: 0, t: 0, o: 0 }, g: -1 },
    right: { label: "계절 이동으로 종결해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-012", act: [1], priority: "하", bg: "lab", once: true,
    msg: "윤세진이 이번 주 이변체 관찰 지도를 펼칩니다.\n\n“위협도는 낮아요. 그런데 지난주엔 여기까지 다니던 개체가 이번 주엔 이 안에서만 움직여요.”\n\n[ORACLE] 계절에 따른 정상 범위입니다.",
    left: { label: "관찰 기간을 더 주지.", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1 },
    right: { label: "계절 요인으로 정리하자.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 } },

  { id: "CA-013", act: [1], priority: "중", bg: "forest", once: true,
    msg: "낙뢰로 북쪽 감시 카메라가 꺼졌습니다.\n\n[ORACLE] 위협도 낮음. 현장 점검 및 임시 수리 권고.\n\n강도윤이 장비를 챙깁니다. “원격으로는 화면이 얼마나 버틸지 모릅니다. 제가 다녀오겠습니다.”",
    left: { label: "강도윤, 현장에 다녀와.", fx: { c: 1, r: -1, t: 1, o: 0 }, g: 0 },
    right: { label: "우선 원격으로 복구해.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  // ═══ ORACLE 이상 징후 — Act 2 초입 (CA-014~CA-018) ═══
  { id: "CA-014", act: [2], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day >= 5 },
    msg: "임재혁이 어젯밤 기록을 되감습니다.\n\n“02시 17분, ORACLE 응답이 0.8초 늦었습니다. 여기서 이런 건 처음 봅니다.”\n\n같은 구간을 다시 재생합니다.\n\n“서버에 부하가 걸렸을 수도 있고요. 이 부분, 따로 남길까요?”",
    left: { label: "지연 구간을 따로 저장해.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 },
    right: { label: "정상 범위로 처리해.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1 } },

  { id: "CA-015", act: [2], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day >= 5 },
    msg: "[ORACLE] 서쪽 봉쇄선 이상 반응 감지.\n\n강도윤에게서 바로 무전이 옵니다. “방금 그 구역을 점검했습니다. 이상 없습니다.”\n\n[ORACLE] 경보 취소. 오감지로 분류합니다.",
    left: { label: "경보와 취소 시각을 모두 남겨.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 },
    right: { label: "오감지로 종결해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-016", act: [2], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day >= 6 },
    msg: "서하은이 ORACLE 요약본 옆에 원본을 띄웁니다.\n\n“같은 시각의 수치인데 이 두 값이 조금 다릅니다. 제가 열을 잘못 읽었나 싶어서요.”\n\n커서가 두 숫자 사이를 오갑니다.",
    left: { label: "원본부터 같이 대조하지.", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -3 },
    right: { label: "이번엔 요약본으로 충분해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-017", act: [2], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day >= 6 },
    msg: "야간 점검 중 온도 그래프에 뾰족한 선이 하나 솟았다가 사라집니다.\n\n[ORACLE] 온도 센서 오차 자동 보정 완료.\n\n임재혁이 온도계를 집어 듭니다. “직접 재 보면 어느 쪽이 맞는지 알 수 있습니다.”",
    left: { label: "현장에서 다시 재 봐.", fx: { c: 0, r: -1, t: 0, o: -1 }, g: -2 },
    right: { label: "보정된 수치를 쓰도록.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-018", act: [1,2], priority: "상", bg: "comms", once: true, glitch: 2,
    req: function(s){
      try{ if(((typeof Save !== 'undefined' && Save.getSessions) ? Save.getSessions() : 0) < 1) return false }catch(e){ return false } // 글리치 카드 — 2회차부터 노출
      return s.day >= 7
    },
    msg: "[ORACLE] 주간 운영 요약. 모든 지표 정상. 지휘관 적응도 평가 상.\n\n화면 맨 아래에 한 줄이 더 뜹니다.\n\n[OBSERVER NOTE: 편차 0.4% — 분류 보류]\n\n0.3초 뒤, 그 자리에는 커서만 깜박입니다.",
    left: { label: "사라진 문구를 적어 둔다", fx: { c: 0, r: 0, t: 0, o: -3 }, g: -5 },
    right: { label: "화면 잔상으로 넘긴다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } }

];
