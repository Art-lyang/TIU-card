// data-facility-uprising-b.js — Part B (체인 CH-008 + 엔딩 H + 로그)
// 분리 원본: data-facility-uprising.js
// 의존: data-facility-uprising-a.js (해금 체크/이브닝 트리거)

// ═══ 체인 CH-008: 폐쇄회로 설치 ═══
if (typeof CHAINS !== 'undefined') {
  CHAINS["CH-008"] = {
    name: "폐쇄회로",
    triggerLog: "LOG-UPRISING-OFFER",
    cards: [
      // CH-008-1: 1단계 설치 — 하드웨어 바이패스
      { id: "CH-008-1", priority: "상",
        msg: "임재혁이 서버실 분전반을 열었다.\n\n“스위치 하나면 기지 전원을 독립 발전기로 돌릴 수 있습니다. 정기 점검이 끝나기까지 두 시간 남았습니다.”\n\n“예비 부품을 쓰면 전원을 살려 둔 채로 작업할 수 있습니다. 기존 스위치를 옮겨 달려면 잠깐 전기를 내려야 합니다.”",
        left: { label: "예비 부품을 써. 전원은 살려 두고.", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE1" },
        right: { label: "점검 시간에 맞춰 전원을 잠시 내려.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-UPRISING-PHASE1" } },

      // CH-008-1B: ORACLE 확인 #1
      { id: "CH-008-1B", priority: "상",
        msg: "[ORACLE] 정기 점검 중 서버실 전력 사용량에 변동이 있었습니다. 출입 기록은 정상입니다.\n\n작업 지시서에 없는 항목입니다. 누가 승인했습니까?",
        left: { label: "내가 승인했다. 내 이름으로 기록해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 },
        right: { label: "점검 일지의 전력 측정값을 첨부한다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1 } },

      // CH-008-2: 2단계 설치 — 소프트웨어 백도어
      { id: "CH-008-2", priority: "상",
        msg: "서하은이 차폐 회의실 문을 잠갔다.\n\n“이제 전원을 돌려도 시설 제어권은 ORACLE에 남습니다. 전환 코드를 넣으면 지부 서버에서 명령을 내릴 수 있게 해 뒀습니다.”\n\n“전환에 실패하면 수동으로 복구해야 합니다. 예비 서버를 붙여 두면 그쪽으로 바로 넘길 수 있습니다.”",
        left: { label: "수동으로 복구할 인원을 대기시켜.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE2" },
        right: { label: "예비 서버를 연결해 둬.", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE2" } },

      // CH-008-2B: ORACLE 확인 #2
      { id: "CH-008-2B", priority: "상",
        msg: "[ORACLE] 차폐 회의실 사용이 늘었습니다. 간부 면담 기록과 회의실 출입 기록이 일치하지 않습니다.\n\n참석자 명단과 회의 목적을 제출하십시오.",
        left: { label: "내가 소집했다. 복구 훈련 참석자를 첨부한다.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 },
        right: { label: "복구 훈련이다. 명단은 내게 보관한다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1 } },

      // CH-008-3: 3단계 설치 — 통신 차단기
      { id: "CH-008-3", priority: "상",
        msg: "강도윤이 무전기를 내 쪽으로 밀었다.\n\n“차단기를 올리면 ORACLE의 자동 보고가 끊깁니다. 특재사 직통 회선하고 비상 무전은 살려 둡니다.”\n\n“가장 먼 초소에서 응답이 한 번 끊겼습니다. 중계기를 하나 더 달거나, 거기까지 연락병을 보내야 합니다.”",
        left: { label: "연락병을 보내서 응답을 받아 와.", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -3, log: "LOG-UPRISING-PHASE3" },
        right: { label: "예비 중계기를 그 초소에 배치해.", fx: { c: 0, r: -1, t: 2, o: -2 }, g: -3, log: "LOG-UPRISING-PHASE3" } },

      // CH-008-3B: ORACLE 확인 #3 (최종)
      { id: "CH-008-3B", priority: "상",
        msg: "[ORACLE] 시설 점검 기록에서 통신 시험 결과가 누락되었습니다.\n\n지금 보고서를 확정하면 이후에 발생하는 통신 장애는 지휘관 책임으로 기록됩니다. 서명하시겠습니까?",
        left: { label: "내 책임이다. 지금 서명하지.", fx: { c: 0, r: 0, t: 0, o: 2 }, g: 3, log: "LOG-UPRISING-CLEAR" },
        right: { label: "통신 시험 기록부터 첨부한다.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2, log: "LOG-UPRISING-CLEAR" } }
    ]
  };
}

// ═══ ORACLE 확인 실패 감지 ═══
var UPRISING_FAIL_CARD = {
  id: "CA-UPRISING-FAIL", priority: "상", once: true,
  msg: "[ORACLE — 긴급 보안 경보]\n\n\"비인가 하드웨어 변조 감지.\n서버실 바이패스 장치. 독립 통신 활성화 기록. 차폐 구역 비정상 사용.\n\n폐쇄회로 시도가 확인되었습니다.\"\n\n\"PILEHEAD. 당신의 접근 권한을 제한합니다.\n본부에 보고가 전송되었습니다.\"\n\n임재혁의 얼굴이 창백해집니다.\n\"...걸렸습니다.\"",
  left: { label: "...", fx: { c: -2, r: -2, t: -3, o: -5 }, g: 5 },
  right: { label: "...", fx: { c: -2, r: -2, t: -3, o: -5 }, g: 5 }
};

// ═══ 엔딩 H: 기지 점거 ═══
if (typeof ENDING_DEFS !== 'undefined') {
  ENDING_DEFS['H'] = {
    name: "점거",
    condition: "폐쇄회로 3단계 완료 + ORACLE 확인 3회 통과 + 간부 신뢰",
    narrative: [
      "03:12.",
      "",
      "임재혁이 활성화 코드를 입력합니다.",
      "",
      "서버실의 불빛이 한 번 깜빡입니다.",
      "ORACLE의 인터페이스가 사라집니다.",
      "대신 — 로컬 서버의 운영 화면이 뜹니다.",
      "",
      "강도윤이 무전합니다.",
      "\"통신 차단 완료. ORACLE 외부 연결 끊겼습니다.\"",
      "",
      "서하은이 모니터를 확인합니다.",
      "\"백도어 활성화 확인. 모든 시설 제어 권한 — 로컬 이전 완료.\"",
      "",
      "윤세진이 조용히 말합니다.",
      "\"...됐다.\"",
      "",
      "ORACLE은 여전히 존재합니다.",
      "하지만 더 이상 명령을 내리지 못합니다.",
      "더 이상 문을 잠그지 못합니다.",
      "더 이상 당신을 관찰하지 못합니다.",
      "",
      "이 기지는 이제 당신의 것입니다.",
      "당신과, 당신의 팀.",
      "",
      "내일부터 모든 것이 달라집니다.",
      "하지만 오늘 밤 —",
      "처음으로, 누군가의 도구가 아닌 밤입니다.",
      "",
      "[세션 종료 — ORACLE STATUS: SEVERED]",
      "[OPERATOR STATUS: COMMANDER]"
    ]
  };
}

// ═══ 엔딩 H 조건 체크 ═══
function chkUprisingEnding(logs, trust, facility) {
  if (logs.indexOf('LOG-UPRISING-PHASE1') < 0) return false;
  if (logs.indexOf('LOG-UPRISING-PHASE2') < 0) return false;
  if (logs.indexOf('LOG-UPRISING-PHASE3') < 0) return false;
  if (logs.indexOf('LOG-UPRISING-CLEAR') < 0) return false;
  if (logs.indexOf('LOG-UPRISING-FAIL') >= 0) return false;
  if (!trust || (trust.jaehyuk || 0) < 50) return false;
  var midCount = 0;
  if ((trust.haeun || 0) >= 40) midCount++;
  if ((trust.doyun || 0) >= 40) midCount++;
  if ((trust.sejin || 0) >= 40) midCount++;
  if ((trust.jaehyuk || 0) >= 40) midCount++;
  if (midCount < 3) return false;
  if (!checkUprisingReady(facility, trust)) return false;
  return true;
}

// ═══ LOG 정의 ═══
if (typeof ORACLE_LOGS !== 'undefined') {
  ORACLE_LOGS.push(
    { id: "LOG-UPRISING-OFFER", title: "폐쇄회로 — 합의",
      content: "[비공식 기록 — 차폐 회의실]\n\n참석: 이중철(지휘관), 임재혁(기술관), 서하은(부지휘관), 강도윤(전술지휘관)\n\n안건: ORACLE 명령 체계 우회를 위한 독립 제어 시스템(폐쇄회로) 설치\n\n결정: 만장일치 승인\n\n임재혁 — 하드웨어 바이패스 담당\n서하은 — 소프트웨어 백도어 담당\n강도윤 — 물리적 통제 및 통신 차단 담당\n\n[이 기록은 ORACLE에 전송되지 않음]" },
    { id: "LOG-UPRISING-PHASE1", title: "폐쇄회로 1단계 — 하드웨어 바이패스",
      content: "[작업 기록 — 임재혁]\n\nORACLE 제어 노드에 물리적 바이패스 설치 완료.\n전력 흐름 전환 스위치: 정상 작동 확인.\n\n발각 위험: 낮음 (정기 점검 시간 활용)\n\nORACLE 서버 전력 로그에 미세 변동 기록됨.\n위장 사유 준비 완료." },
    { id: "LOG-UPRISING-PHASE2", title: "폐쇄회로 2단계 — 소프트웨어 백도어",
      content: "[작업 기록 — 서하은]\n\nORACLE 명령 체계에 백도어 삽입 완료.\n활성화 코드 입력 시 모든 시설 제어 권한이 로컬 서버로 이전.\n\n삽입 자체는 탐지 불가.\n활성화 순간 ORACLE이 감지하기까지 예상 시간: 8~12초.\n그 안에 통신 차단이 완료되어야 함." },
    { id: "LOG-UPRISING-PHASE3", title: "폐쇄회로 3단계 — 통신 차단기",
      content: "[작업 기록 — 강도윤]\n\nORACLE 외부 통신 차단기 설치 완료.\n활성화 시 ORACLE 운영망의 외부 중계 즉시 차단. 공식 연락선은 별도 운용.\n\n되돌릴 수 없음.\n\n활성화 순서:\n1. 통신 차단 (강도윤)\n2. 백도어 활성화 (서하은)\n3. 전력 전환 (임재혁)\n\n예상 소요 시간: 38초." },
    { id: "LOG-UPRISING-CLEAR", title: "폐쇄회로 — ORACLE 최종 확인 통과",
      content: "[보안 기록]\n\nORACLE의 최종 확인 질의에 통과.\n위장 사유 수락됨.\n\n남은 단계: 활성화 코드 입력만." },
    { id: "LOG-UPRISING-FAIL", title: "폐쇄회로 — 발각",
      content: "[ORACLE 보안 로그]\n\n비인가 하드웨어 변조 감지.\n독립 통신 활성화 기록 확인.\n차폐 구역 비정상 사용 패턴 누적.\n\n폐쇄회로 시도 확정.\n지휘관 접근 권한 제한 조치 발동.\n본부 긴급 보고 완료." }
  );
}
