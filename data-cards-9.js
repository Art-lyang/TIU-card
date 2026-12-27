// data-cards-9.js — 서하은 루트 (전출 저지 / 부재 대체 / 잔류 후속)
// LOG-050: 서하은 전출 확정
// LOG-051: 전출 저지 시도 중
// LOG-052: 서하은 잔류 확정

var CARDS_HAEUN = [

  // ════════════════════════════════════
  //  전출 저지 루트 (3장 연쇄)
  // ════════════════════════════════════

  { id: "CS-001", act: [3,4], priority: "상",
    req: function(s,g,logs){ return logs.includes("LOG-051") && !logs.includes("LOG-050") && !logs.includes("LOG-052") && !logs.includes("LOG-053") },
    msg: "이의 신청서에 사유를 적으려는데 서하은이 보고서 두 건을 내밀었다.\n\n“지휘관님, 여기 보시면 같은 시각에 같은 초소에서 올린 보고인데 수치가 다릅니다. 제가 아직 대조 중이라 담당자를 바꾸기 어렵다고 하셔도 됩니다.”\n\n“이걸 첨부하면 자네가 뭘 조사하는지도 알려 주는 셈이군.”",
    left: { label: "두 보고서를 신청서에 첨부한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "인계에 시간이 더 필요하다고 적는다", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -1 } },

  { id: "CS-002", act: [3,4], priority: "상",
    req: function(s,g,logs){ return logs.includes("LOG-053") && !logs.includes("LOG-050") && !logs.includes("LOG-052") && !logs.includes("LOG-054") },
    msg: "본부에서 신청서를 검토하는 사이 강도윤이 근무표를 들고 찾아왔다.\n\n“지휘관님, 어제 야간 경계에 분석실 인원까지 투입했습니다. 교대가 어떻게 돌아가는지 본부에서도 알아야 할 것 같습니다.”\n\n“이것도 같이 올리시겠습니까?”",
    left: { label: "그래. 어제 근무표도 올리게.", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "됐네. 지금 낸 사유로 답을 기다리지.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "CS-003", speaker:"oracle", act: [3,4], priority: "상",
    req: function(s,g,logs){ return logs.includes("LOG-054") && !logs.includes("LOG-050") && !logs.includes("LOG-052") },
    msg: "본부에서 회신이 왔다.\n\n“한국지부의 이의 신청을 받아들여 서하은 부지휘관의 전출을 보류합니다. 현 보직을 유지하십시오.”\n\n화면이 잠깐 꺼졌다가 다시 켜졌다. 처음 받았던 전출 명령서는 이제 열리지 않았다.",
    left: { label: "서하은에게 직접 결과를 전한다", fx: { c: 0, r: 0, t: 3, o: -1 }, g: -3 },
    right: { label: "명령서가 사라진 시각을 기록한다", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -4 } },

  // ════════════════════════════════════
  //  서하은 잔류 후속 카드
  // ════════════════════════════════════

  { id: "CS-004", act: [3,4], priority: "상",
    req: function(s,g,logs){ return logs.includes("LOG-052") && !logs.includes("LOG-055") },
    msg: "서하은이 분석실에서 쓰던 수첩을 다시 책상에 올려놓았다.\n\n“지휘관님, 덕분에 하던 일을 마저 할 수 있게 됐습니다.”\n\n“전출 통보가 오기 전에 ORACLE이 삭제한 자료가 있습니다. 사본이 남아 있을 만한 곳을 한 군데 찾았습니다.”",
    left: { label: "복구되면 내게 먼저 보여 주게.", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "무리하진 말게. 흔적만 남아도 충분해.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  { id: "CS-005", act: [3,4], priority: "상",
    req: function(s,g,logs){ return logs.includes("LOG-055") && s.day >= 13 },
    oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 해당 데이터 신뢰도 0% — 열람 금지]","[ORACLE: 프로메테우스 출처 정보 — 접근 불허]","[ORACLE: 경고 — 비인가 데이터 열람 기록 중]"],
    msg: "서하은이 ORACLE 삭제 데이터 복구에 성공했습니다.\n\n\"지휘관님. 이건 보셔야 합니다.\"\n\"ORACLE이 프로메테우스를 적으로 분류한 진짜 이유가 여기 있습니다.\"\n\n\"그들은 Phase 0 억제제를 만들고 있었습니다.\"",
    left: { label: "전문을 확인한다", fx: { c: 0, r: 0, t: 1, o: -3 }, g: -4 },
    right: { label: "이 정보를 어떻게 쓸지 고민한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 } },

  // ════════════════════════════════════
  //  서하은 부재 대체 카드 (LOG-050 이후 등장)
  // ════════════════════════════════════

  // 데이터 분석 역할 → 임재혁 겸임
  { id: "CS-010", act: [3,4], priority: "중", bg: "comms",
    req: function(s,g,logs){ return logs.includes("LOG-050") && !logs.includes("LOG-056") },
    msg: "서하은이 떠난 자리.\n\n임재혁이 데이터 분석 업무를 인수했습니다.\n\"...서하은 씨가 쓰던 분석 프레임워크를 따라하고 있는데, 절반도 못 따라갑니다.\"\n\n분석 보고 속도가 눈에 띄게 느려졌습니다.",
    left: { label: "시간을 줄 테니 적응해라", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 },
    right: { label: "핵심만 추려서 보고해", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  // 프로메테우스 정보 분석 → 불완전
  { id: "CS-011", act: [3,4], priority: "중", bg: "comms",
    req: function(s,g,logs){ return logs.includes("LOG-050") && logs.includes("LOG-056") && s.day >= 12 },
    msg: "프로메테우스 관련 통신이 수신되었습니다.\n\n임재혁: \"해독을 시도했는데... 서하은 씨였으면 30분이면 됐을 겁니다.\"\n\"제가 하면 이틀은 걸립니다.\"\n\n핵심 정보에 접근하는 속도가 현저히 느려졌습니다.",
    left: { label: "할 수 있는 만큼 해", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 },
    right: { label: "ORACLE 자동 해독 요청", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 2 } },

  // ORACLE 이상 감지 → 놓침
  { id: "CS-012", act: [3,4], priority: "중", bg: "comms",
    req: function(s,g,logs){ return logs.includes("LOG-050") && s.day >= 13 },
    msg: "[시스템 알림] 비정상 데이터 패턴 감지.\n\n서하은이 있었다면 즉시 분석했을 항목입니다.\n\n임재혁: \"감지는 했는데 무슨 의미인지 모르겠습니다.\"\n\"...분석 인력이 필요합니다.\"",
    left: { label: "윤세진에게도 협조 요청", fx: { c: 0, r: -1, t: 0, o: 0 }, g: 0 },
    right: { label: "무시하고 진행", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  // 강도윤 반응
  { id: "CS-013", act: [3,4], priority: "중", bg: "base",
    req: function(s,g,logs){ return logs.includes("LOG-050") && !logs.includes("LOG-057") && s.day >= 12 },
    msg: "강도윤이 복도에서 말합니다.\n\n\"서하은이 없으니 데이터 분석이 2배 걸립니다.\"\n\"현장에서 판단할 정보가 부족합니다.\"\n\n\"...지키지 못한 건 지휘관님 탓이 아닙니다.\"",
    left: { label: "내 탓이다", fx: { c: 0, r: 0, t: 1, o: 0 }, g: -1 },
    right: { label: "앞으로를 보자", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  // 윤세진 반응
  { id: "CS-014", act: [3,4], priority: "중", bg: "lab",
    req: function(s,g,logs){ return logs.includes("LOG-050") && !logs.includes("LOG-058") && s.day >= 12 },
    msg: "윤세진이 연구실에서 서하은의 분석 노트를 읽고 있습니다.\n\n\"서하은 씨가 남긴 프레임워크를 쓰고 있습니다.\"\n\"...부족하지만, 이것이라도 없었으면 아무것도 못 했을 거예요.\"",
    left: { label: "서하은의 기여를 기록해두자", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 },
    right: { label: "네 역할에 집중해", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  // 임재혁 반응
  { id: "CS-015", act: [3,4], priority: "중", bg: "comms",
    req: function(s,g,logs){ return logs.includes("LOG-050") && !logs.includes("LOG-059") && s.day >= 13 },
    msg: "임재혁이 야근 중입니다.\n\n\"서하은이 추적하던 ORACLE 삭제 흔적... 제가 이어받겠습니다.\"\n\"시간은 걸리겠지만, 포기하지 않겠습니다.\"",
    left: { label: "고맙다, 임재혁", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 },
    right: { label: "무리하지 마라", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } }

];
