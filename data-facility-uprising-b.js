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
        msg: "임재혁이 서버실에서 작업 중입니다.\n\n\"1단계 — ORACLE 제어 노드에 하드웨어 바이패스를 설치합니다.\n전력 흐름을 독립 발전기로 전환할 수 있는 물리적 스위치입니다.\"\n\n\"작업 시간: 약 2시간. ORACLE의 정기 점검 시간을 이용합니다.\"",
        left: { label: "진행해라", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE1" },
        right: { label: "점검을 마치고 진행한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-UPRISING-PHASE1" } },

      // CH-008-1B: ORACLE 확인 #1
      { id: "CH-008-1B", priority: "상",
        msg: "[ORACLE — 정기 보고 요청]\n\n\"PILEHEAD. 서버실 전력 사용 패턴에 미세한 변동이 감지되었습니다.\n정기 점검 시간 중 비인가 접근 기록은 없습니다.\n\n사유를 보고하십시오.\"",
        left: { label: "하드웨어 정기 교체 작업입니다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 },
        right: { label: "임재혁의 서버 최적화 작업입니다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1 } },

      // CH-008-2: 2단계 설치 — 소프트웨어 백도어
      { id: "CH-008-2", priority: "상",
        msg: "서하은이 차폐 회의실에서 보고합니다.\n\n\"2단계 — ORACLE 명령 체계에 소프트웨어 백도어를 삽입합니다.\n활성화 코드 입력 시 ORACLE의 모든 시설 제어 권한이 로컬 서버로 이전됩니다.\"\n\n\"삽입 자체는 탐지 불가능합니다. 활성화할 때가 문제입니다.\"",
        left: { label: "삽입 진행", fx: { c: 0, r: 0, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE2" },
        right: { label: "이중 확인 후 진행", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -2, log: "LOG-UPRISING-PHASE2" } },

      // CH-008-2B: ORACLE 확인 #2
      { id: "CH-008-2B", priority: "상",
        msg: "[ORACLE — 이상 징후 분석]\n\n\"PILEHEAD. 최근 당신의 행동 패턴에 변화가 감지됩니다.\n비공식 간부 접촉 빈도: +340%.\nORACLE 비경유 시설 사용 시간: +180%.\n\n설명이 필요합니다.\"",
        left: { label: "팀 빌딩 강화 중입니다. 사기 관리요.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 },
        right: { label: "시설 확장 관리에 현장 확인이 필요합니다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 1 } },

      // CH-008-3: 3단계 설치 — 통신 차단기
      { id: "CH-008-3", priority: "상",
        msg: "강도윤이 마지막 장비를 설치합니다.\n\n\"3단계 — ORACLE의 외부 통신 차단기입니다.\n활성화하면 ORACLE 운영망의 외부 중계가 끊깁니다.\n자동 보고와 요청은 중단되니 특재사 공식 회선과 비상 무전은 별도로 유지해야 합니다.\"\n\n\"...돌이킬 수 없습니다, 지휘관님.\"",
        left: { label: "설치 완료", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -3, log: "LOG-UPRISING-PHASE3" },
        right: { label: "마지막으로 점검", fx: { c: 0, r: -1, t: 2, o: -2 }, g: -3, log: "LOG-UPRISING-PHASE3" } },

      // CH-008-3B: ORACLE 확인 #3 (최종)
      { id: "CH-008-3B", priority: "상",
        msg: "[ORACLE — 위험 평가 갱신]\n\n\"PILEHEAD. 당신의 DEVIATION_SCORE가 임계값에 근접하고 있습니다.\n\n최근 시설 운영 보고서에 누락이 있습니다.\n차폐 구역 사용 빈도가 비정상입니다.\n\n마지막으로 묻겠습니다.\n당신은 ORACLE의 운영자입니까?\"",
        left: { label: "물론입니다. 시설 관리에 최선을 다하고 있습니다.", fx: { c: 0, r: 0, t: 0, o: 2 }, g: 3, log: "LOG-UPRISING-CLEAR" },
        right: { label: "보고서를 제출하겠습니다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2, log: "LOG-UPRISING-CLEAR" } }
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
