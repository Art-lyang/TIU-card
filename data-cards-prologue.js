// data-cards-prologue.js — 새 Act 1 (Part 1: CA-001~CA-018 핵심 카드)
// 컨셉: 기지 소개 + 일상 운영 + ORACLE 유능함 → 미세 이상 징후
// 주의: 임재혁 조사 테이블 없음. introOk 필터 고려해 초반 카드는 직책 표기 우선.
// Part 2(CA-019~CA-033 보충 풀)는 data-cards-prologue-2.js 참조

var CARDS_PROLOGUE = [

  // ═══ 기지 적응 / 도착 (CA-001~CA-006) ═══
  // CA-001: 1회차 — 기본 도착 카드
  { id: "CA-001", act: [1], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day <= 1 && (typeof Save!=='undefined' ? Save.getSessions() : 0) === 0; },
    msg: "[ORACLE] 한국지부 지휘관 이중철. 지휘 권한을 확인했습니다.\n\n노크 소리에 고개를 들었다. 교대표를 든 부지휘관이 다른 세 사람과 함께 들어왔다.\n\n“지휘관님, 마침 야간조가 들어오는 시간입니다.”",
    left: { label: "교대표를 같이 보지.", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1 },
    right: { label: "나가서 맞아 주지.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  // CA-001B: 2회차+ — ORACLE이 지휘관 적성 데이터 분석 후 Act 1 생략 제안 (메타 인식 플레이어만 의미 해석)
  { id: "CA-001B", act: [1], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day <= 1 && (typeof Save!=='undefined' ? Save.getSessions() : 0) >= 1; },
    msg: "[ORACLE] 한국지부 지휘관 이중철. 기지 적응 절차를 생략할 수 있습니다.\n\n네 사람이 문 앞에 서 있었다. 부지휘관이 교대표를 내밀었다.\n\n“지휘관님, 마침 야간조가 들어오는 시간입니다.”",
    left: { label: "먼저 다들 인사부터 하지.", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 },
    right: { label: "적응 절차 생략 · ACT II로", fx: { c: 0, r: -1, t: -1, o: 2 }, g: 2 } },

  { id: "CA-002", act: [1], priority: "하", bg: "base", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "서하은이 지휘관 결재를 기다리던 서류 열두 건을 올렸다.\n\n“ORACLE이 처리 기한이 가까운 순으로 정리해 뒀습니다.”\n\n서하은의 손이 맨 아래 서류에서 멈췄다. 석 달 전 야간조가 낸 교대 시간 변경 신청서였다.",
    left: { label: "순서대로 열두 건을 모두 결재한다", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1 },
    right: { label: "야간조 신청서부터 함께 검토한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 } },

  { id: "CA-003", act: [1], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day <= 3 },
    msg: "단말기에 동쪽 초소의 교대 기록이 떴다.\n\n[ORACLE] 야간조 전원 복귀. 주간조 근무 중.\n\n“두 조를 한자리에서 만나시려면 다음 교대 때가 좋습니다.”",
    left: { label: "다음 교대 때 두 조를 같이 보지.", fx: { c: 0, r: 0, t: 1, o: 1 }, g: 1 },
    right: { label: "지금 초소로 가 보겠네.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -1 } },

  { id: "CA-004", act: [1], priority: "하", bg: "forest", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "동쪽 초소에서 무전이 들어왔다.\n\n“오전 순찰조, 지금 출발합니다.”\n\n[ORACLE] 동쪽 봉쇄선 안정도 93%. 숲길 구간의 감시 영상을 수신 중입니다.",
    left: { label: "복귀하는 대로 보고하게.", fx: { c: 1, r: 0, t: 1, o: 0 }, g: 0 },
    right: { label: "순찰 구간 영상을 띄워 줘.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-005", act: [1], priority: "하", bg: "lab", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "연구팀의 관찰 일지를 펼쳤다. 발자국 그림 옆에 ORACLE의 주간 관측표가 끼워져 있었다.\n\n[ORACLE] 이변체 활동 지수 0.7. 관측 이래 최저치입니다.",
    left: { label: "발자국 크기를 비교해 보지.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 },
    right: { label: "지난주 수치도 띄워 줘.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "CA-006", act: [1], priority: "하", bg: "supply", once: true,
    req: function(s){ return s.day <= 2; },
    msg: "오늘 오전에 쓸 수 있는 점검조는 한 조입니다. 동쪽 봉쇄선과 예비 물자 창고를 모두 돌아야 합니다.\n\n[ORACLE] 동쪽 봉쇄선 우선 점검 권고.\n\n점검조가 차에 오릅니다. 운전병이 창문을 내리고 지시를 기다립니다.",
    left: { label: "동쪽부터 돌고 창고로 가.", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 2 },
    right: { label: "잠깐만. 양쪽 얘기부터 듣지.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 } },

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
  { id: "CA-014", choiceEdition:"act2-orders-535", flow:"conspiracy", act: [2], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day >= 5 },
    msg: "임재혁이 야간 통신 기록을 보고했다.\n\n“02시 17분에 ORACLE 응답이 0.8초 늦었습니다. 지금은 정상입니다. 또 지연되면 작전 지시도 늦어질 수 있으니 예비 단말을 켜 두는 건 어떻습니까? 현재 단말에서 지연 경보만 설정해도 됩니다.”",
    left: { label: "야간엔 예비 단말을 켜 둬. 지연되면 전환해.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2, resultMsg: "야간 당직에 예비 단말을 배정하고 응답이 늦어지면 전환하도록 했다." },
    right: { label: "현재 단말을 유지하고 지연 경보를 설정해.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1, resultMsg: "기존 단말을 그대로 쓰되 응답 지연 시 통신실에 경보가 뜨도록 설정했다." } },

  { id: "CA-015", choiceEdition:"act2-orders-535", flow:"daily", act: [2], priority: "하", bg: "comms", once: true,
    req: function(s){ return s.day >= 5 },
    msg: "[ORACLE] 서쪽 봉쇄선 이상 반응 감지.\n\n강도윤에게서 무전이 왔다. “방금 현장을 확인했습니다. 이상 없습니다. 순찰조가 다음 초소로 이동하려던 참입니다.”\n\n[ORACLE] 경보 취소. 오감지로 분류합니다.\n\n현장 확인은 끝났지만 경보가 다시 발생하는지 지켜보려면 순찰 인원을 해당 구간에 더 남겨야 한다.",
    left: { label: "한 조만 더 남겨 뒀다가 이상 없으면 합류해.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1, resultMsg: "확인조를 서쪽 구간에 잠시 더 남겼다. 추가 반응이 없다는 보고를 받고 다음 초소로 합류하도록 했다." },
    right: { label: "확인 끝났으면 계획대로 순찰을 이어 가.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1, resultMsg: "현장 점검 결과에 따라 경보를 종결하고 예정된 순찰 동선을 그대로 유지하도록 했다." } },

  { id: "CA-016", choiceEdition:"act2-orders-535", flow:"conspiracy", act: [2], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day >= 6 },
    msg: "서하은이 창고 실사 대장과 ORACLE 보급 현황표를 가져왔다.\n\n“같은 시각에 작성됐는데 단말기에는 실제 재고보다 예비 장비가 더 많이 남은 것으로 표시됩니다. 이 숫자가 내일 배분표에도 반영됩니다. 오늘 수정할까요, 아니면 한 번 더 실사할까요?”",
    left: { label: "창고 실사 수치로 배분표를 고쳐.", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -3, resultMsg: "창고에서 확인한 재고를 기준으로 배분표를 정정하고 차이가 난 항목을 남겼다." },
    right: { label: "배분은 당분간 유지하고 재실사부터 해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1, resultMsg: "기존 배분표를 유지한 채 해당 물자의 재실사를 지시했다. 두 수치는 확인 전 항목으로 따로 표시했다." } },

  { id: "CA-017", choiceEdition:"act2-orders-535", act: [2], priority: "중", bg: "base", once: true,
    req: function(s){ return s.day >= 6 },
    msg: "야간 온도 기록에서 한 센서의 측정값이 순간적으로 급등했다가 정상으로 돌아왔다.\n\n[ORACLE] 온도 센서 오차 자동 보정 완료.\n\n임재혁 “현재 보정값은 정상입니다. 센서를 분리해서 점검하면 예비 계측기를 그 구역에 넣어야 합니다. 당분간 보정값을 사용하고 교대할 때 점검할 수도 있습니다.”",
    left: { label: "해당 센서는 점검하고 예비 계측기로 감시해.", fx: { c: 0, r: -1, t: 0, o: -1 }, g: -2, resultMsg: "예비 계측기를 배치해 온도 센서를 분리하고 점검했다. 현재 온도는 자동 보정값과 일치했다." },
    right: { label: "야간에는 보정값을 써. 교대할 때 점검하게.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1, resultMsg: "야간 감시를 위해 자동 보정을 유지했다. 센서 점검은 다음 교대 시간에 하도록 정했다." } },

  { id: "CA-018", act: [1,2], priority: "상", bg: "comms", once: true, glitch: 2,
    req: function(s){
      try{ if(((typeof Save !== 'undefined' && Save.getSessions) ? Save.getSessions() : 0) < 1) return false }catch(e){ return false } // 글리치 카드 — 2회차부터 노출
      return s.day >= 7
    },
    msg: "[ORACLE] 주간 운영 요약. 모든 지표 정상. 지휘관 적응도 평가 상.\n\n화면 맨 아래에 한 줄이 더 뜹니다.\n\n[OBSERVER NOTE: 편차 0.4% — 분류 보류]\n\n0.3초 뒤, 그 자리에는 커서만 깜박입니다.",
    left: { label: "사라진 문구를 적어 둔다", fx: { c: 0, r: 0, t: 0, o: -3 }, g: -5 },
    right: { label: "화면 잔상으로 넘긴다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } }

];
