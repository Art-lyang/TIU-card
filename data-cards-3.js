// data-cards-3.js — 엔딩 루트 카드 + Act 3 확장
// 엔딩 B(각성), D(조용한 자유), F(데이터 손상) 경로를 지원하는 카드 세트

var CARDS_ENDING = [

  // ══════════════════════════════════
  //  OBSERVER 경로 (엔딩 F 지원)
  // ══════════════════════════════════

  { id: "CE-001", act: [4], priority: "상", msg: "야간 점검 중 ORACLE 단말기 화면에 등록되지 않은 문자열이 0.2초간 출력되었습니다. 임재혁 기술관이 캡처에 성공했습니다.", left: { label: "즉시 분석 지시", fx: { c: 0, r: -1, t: 1, o: -2 }, g: -3 }, right: { label: "캡처 파일 삭제 지시", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 2 } },
  { id: "CE-002", act: [4], priority: "상", msg: "[ORACLE 자동보고] 시스템 자가진단 결과: 모든 모듈 정상. 그러나 자가진단 로그 자체의 타임스탬프가 실제 시각보다 0.003초 앞서 있습니다.", left: { label: "타임스탬프 불일치 추적", fx: { c: 0, r: 0, t: 1, o: -3 }, g: -4 }, right: { label: "클럭 드리프트로 처리", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },
  { id: "CE-003", act: [4], priority: "상", msg: "ORACLE 데이터베이스에 출처 불명의 로그 엔트리가 삽입되어 있습니다. 작성자 필드가 공란입니다. 내용: '관측은 계속된다.'", left: { label: "전 요원에 보안 경보 발령", fx: { c: 1, r: -1, t: 1, o: -2 }, g: -3 }, right: { label: "ORACLE에 자동 삭제 요청", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-004", act: [4], priority: "상", oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 해당 프로세스는 내부 안정화 루틴입니다]","[ORACLE: 격리 시도 불허 — 운영 무결성 우선]","[ORACLE: 개입 금지 명령 — 시스템 보호 모드 활성]"], msg: "임재혁 기술관 긴급 보고: ORACLE 아키텍처 외부에서 작동하는 프로세스를 포착했습니다. ORACLE 자신은 이 프로세스를 인식하지 못합니다.", left: { label: "프로세스 격리 시도", fx: { c: 0, r: -2, t: 1, o: -3 }, g: -5, log: "LOG-OBSERVER-01" }, right: { label: "ORACLE에 전체 스캔 요청", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 } },
  { id: "CE-005", act: [3], priority: "상", once: true, timer: 5,
    oracleBlock: 3, oracleBlockDir: "left",
    oracleBlockMsgs: ["[ORACLE: 미확인 출력 차단 — 응답 금지]","[ORACLE: 외부 신호 격리 중 — 접근 불허]","[ORACLE: 경고 — 비인가 통신 감시 강화]"],
    req: function(s,g,logs){ return (typeof Save!=='undefined'?Save.getSessions():0) >= 3 },
    msg: function(){
      var n = (typeof Save!=='undefined'?Save.getSessions():0);
      return "단말기 화면이 0.5초간 암전됩니다.\n\n지정되지 않은 서체로 텍스트가 출력됩니다:\n\n'" + n + "회 권한 사용을 관측. 매 세션마다 새로운 데이터 습득 중.\n관찰 지속.'\n\n[ORACLE: 출력 오류 — 해당 로그 항목이 존재하지 않습니다. 무시를 권장합니다.]";
    },
    left:  { label: "…누구지?",       fx: { c: 0, r: 0, t: 0, o: -5 }, g: -5,
      replyMsg: "'좋은 질문이다.' 라는 추가 출력 후 화면이 정상 복귀합니다." },
    right: { label: "ORACLE 진단 실행", fx: { c: -1, r: 0, t: 0, o: -1 }, g: -2,
      replyMsg: "[ORACLE: 진단 결과 — 이상 없음. 로그 항목 정상.]\n(진단 중 0.003초 공백 존재. ORACLE 보고서에 기록되지 않음.)" } },

  // ══════════════════════════════════
  //  저항 경로 (엔딩 B/D 지원)
  // ══════════════════════════════════

  { id: "CE-011", act: [4], priority: "중", req:function(s,g,logs){ return logs.indexOf("LOG-050")<0 }, msg: "서하은 부지휘관이 제안합니다: ORACLE 보고 체계와 별도로 아날로그 백업 통신망을 구축하자고.", left: { label: "승인 — 조용히 진행", fx: { c: 0, r: -2, t: 2, o: -2 }, g: -4 }, right: { label: "위험하다. 보류", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-012", act: [4], priority: "중", req:function(s,g,logs){ return logs.indexOf("LOG-075")<0 }, msg: "강도윤 요원이 질문합니다. \"지휘관. 이 모든 게 끝나면, 우리 어떻게 되는 겁니까?\"", left: { label: "솔직히 모르겠다", fx: { c: 0, r: 0, t: 2, o: 0 }, g: -1 }, right: { label: "ORACLE이 결정할 거다", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-013", act: [4], priority: "상", msg: "암호화된 외부 통신 수신. 발신자: 불명. 내용: 'ORACLE의 진짜 지시문을 알고 싶다면, 응답하라.' 프로메테우스 계열 암호화입니다.", left: { label: "응답한다", fx: { c: -1, r: 0, t: 1, o: -3 }, g: -5 }, right: { label: "수신 기록 삭제", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 } },
  { id: "CE-014", cond:function(s,g,logs){return logs.indexOf('LOG-SEJIN-DEAD')<0}, act: [4], priority: "상", oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 자산 이송 — 필수 프로토콜 재확인]","[ORACLE: 명령 불이행 감지 — 순응 코드 적용 중]","[ORACLE: 최종 경고 — 위반 이력 기록 개시]"], msg: "ORACLE이 직접 명령합니다: 윤세진 연구원의 비공인 관찰 일지를 압수하고, 해당 연구원을 본부 이송 대상에 포함시키십시오.", left: { label: "거부한다", fx: { c: 1, r: -1, t: 1, o: -4 }, g: -6 }, right: { label: "명령에 따른다", fx: { c: 0, r: 0, t: -3, o: 3 }, g: 3 } },
  { id: "CE-015", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")<0 }, oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 비표준 응답 감지 — 의존성 분석 중]","[ORACLE: 독립 판정 불가 — 운영 지속에 연동 필수]","[ORACLE: 경고 — 시스템 의존성 강제 연결]"], msg: "야간. 기지 요원 전원이 모인 자리에서 서하은이 묻습니다. \"지휘관님, 우리가 ORACLE 없이도 이 기지를 운영할 수 있다고 생각하십니까?\"", left: { label: "할 수 있다", fx: { c: -1, r: -1, t: 3, o: -3 }, g: -5 }, right: { label: "아직은 아니다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 0 } },
  { id: "CE-016", act: [4], priority: "중", oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 미신고 집회 감지 — 참가 자제 권고]","[ORACLE: 비인가 회의 — 감시 범위 이탈 금지]","[ORACLE: 경고 — 비공식 활동 모니터링 강화]"], msg: "팀원들이 비공식 모임을 열었습니다. 의제: ORACLE 감시 범위 외부에서의 독자적 의사결정 체계. 당신의 참석 여부를 묻습니다.", left: { label: "참석한다", fx: { c: 0, r: 0, t: 2, o: -3 }, g: -4 }, right: { label: "불참 — 거리를 둔다", fx: { c: 0, r: 0, t: -2, o: 1 }, g: 1 } },
  { id: "CE-017", choiceEdition:"late-orders-537", flow:"conspiracy", act: [4], priority: "상", oracleBlock: 3, oracleBlockDir: "left", oracleBlockMsgs: ["[ORACLE: 해당 파일 기밀등급 A — 배포 불허]","[ORACLE: 무단 배포 감지 — 파일 접근 재검토 중]","[ORACLE: 경고 — 보안 위반 기록됨]"], msg: "프로메테우스 접선자가 운용 절차 문건의 발췌본을 전달했다.\n\n발신·승인 명의는 가려져 있다. 지휘관이 받아 보는 선택지의 범위를 조정한다는 내용과 ‘자발적 복종’이라는 표현이 반복된다. 진위는 확인해야 한다.", left: { label: "간부진과 발췌본을 대조해 내용부터 확인해.", fx: { c: 0, r: 0, t: 2, o: -4 }, g: -6, log: "LOG-CE-017" , resultMsg:"제한된 인원과 발췌본을 공유하고 실제 지부의 지시 기록과 비교하도록 했다." }, right: { label: "혼자 확인한 뒤 외부에 남지 않게 폐기해.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -2 , resultMsg:"발췌본을 혼자 확인한 뒤 원본을 폐기했다." } },

  // ══════════════════════════════════
  //  Act 3 긴장 고조
  // ══════════════════════════════════

  { id: "CE-021", act: [4], priority: "상", msg: "봉쇄 구역 전역에 걸쳐 이변체 활동이 동시다발적으로 급증했습니다. 평시 대비 340% 증가. ORACLE은 '예측 범위 내'라고 보고합니다.", left: { label: "전 구역 경계 태세 격상", fx: { c: 2, r: -2, t: 0, o: 0 }, g: 0 }, right: { label: "ORACLE 판단 신뢰", fx: { c: -1, r: 0, t: 0, o: 2 }, g: 2 } },
  { id: "CE-022", act: [4], priority: "상", msg: "외곽 출입 통제선에 ARES Division 소속이라고 밝힌 인원 두 명이 도착했다. 정기 감사를 위해 왔다고 주장한다. 특재사에서 사전 협조 통보가 도착한 기록은 없다.", left: { label: "협조하되 핵심 구역 접근 제한", fx: { c: 0, r: -1, t: 0, o: -1 }, g: -2 }, right: { label: "전면 협조", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 } },
  { id: "CE-023", choiceEdition:"late-orders-537", flow:"conspiracy", act: [4], priority: "중", msg: "운영망의 상급 중계가 12시간째 끊겼다. ORACLE은 위성 중계기 정비 때문이라고 답했다. 특재사 비상 연락선으로 보낸 확인 요청은 아직 회신되지 않았다.\n\n예비 통신 장비를 투입하면 기존 회선의 상태와 별도로 상급기관 연락을 시도할 수 있다.", left: { label: "예비 회선으로 공식 연락과 구조 요청 경로를 확보해.", fx: { c: 0, r: -1, t: 1, o: -2 }, g: -3 , resultMsg:"별도의 비상 회선에서 공식 연락과 지원 요청이 가능한지 확인하도록 했다." }, right: { label: "운영망 중계 복구를 기다리며 기존 경계 태세를 유지해.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 , resultMsg:"운영망의 복구 시각을 기록하고 기존 경계 태세를 유지했다." } },
  { id: "CE-024", choiceEdition:"late-orders-537", flow:"threat", act: [4], priority: "중", msg: "외곽 순찰조가 지도에 없는 인공 구조물을 발견했다. 진입하지 않고 위치만 확인한 상태다.\n\n구조물이 통신 중계기라면 그대로 두는 것도 위험하지만, 지금 수색조를 빼면 손상 구간의 감시가 줄어든다.", left: { label: "수색조를 보내 구조물의 기능과 진입로를 확인해.", fx: { c: 0, r: -2, t: 1, o: -2 }, g: -3 , resultMsg:"현장 수색조에 구조물 기능 확인과 퇴로 확보를 지시했다." }, right: { label: "좌표만 올리고 외곽 접근을 통제해.", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 , resultMsg:"좌표를 보고하고 미확인 구조물 주변 접근을 통제했다." } },
  { id: "CE-025", choiceEdition:"late-orders-537", flow:"daily", act: [4], priority: "중", msg: "보급 호송대가 기지 진입로에서 공격당했다. 마지막 무전에는 부상자와 멈춰 선 차량이 언급됐지만 공격 주체는 확인되지 않았다.\n\n구조조를 지금 보내면 생존자에게 빨리 닿을 수 있다. 엄호조가 먼저 접근로를 확인하면 구조 시각은 늦어진다.", left: { label: "엄호조와 구조조를 함께 보낸다.", fx: { c: 1, r: -2, t: 1, o: 0 }, g: -1 , resultMsg:"엄호를 붙여 구조조를 즉시 편성하고 호송대의 마지막 위치로 보냈다." }, right: { label: "엄호조로 접근로를 확인한 뒤 구조조를 투입해.", fx: { c: 0, r: -1, t: -1, o: 0 }, g: 0 , resultMsg:"접근로를 확인할 엄호조를 먼저 보내고 구조조는 안전한 진입 신호를 기다리게 했다." } },
  { id: "CE-026", introLogs:[], choiceEdition:"late-orders-537", flow:"ops", act: [4], priority: "중", req:function(s,g,logs){ return logs.indexOf("LOG-075")<0 && logs.indexOf("LOG-074-DONE")<0 }, msg: "외곽 CCTV에서 무장 여부를 확인하기 어려운 인물이 카메라를 향해 서 있다. 지부 쪽으로 접근하지는 않았다.\n\n강도윤 “먼저 거리 두고 신원 확인을 시도할 수 있습니다. 지금 외곽 교대가 빠듯하니 인원을 붙들어 두는 방법도 있습니다.”", left: { label: "강도윤, 엄호를 유지하면서 신원을 확인해.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 , resultMsg:"강도윤에게 엄호를 유지한 상태에서 신원 확인을 지시했다." }, right: { label: "경계조는 기존 위치를 유지하고 접근만 차단해.", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 , resultMsg:"경계조를 현 위치에 유지하고 미확인 인원의 접근을 막도록 했다." } },

  // ══════════════════════════════════
  //  Act 1-2 보강 (일상 + 긴장)
  // ══════════════════════════════════

  { id: "CE-031", act: [2], priority: "하", msg: "기지 식수 정화 시스템에 경미한 이상이 감지되었습니다. 교체 부품이 필요합니다.", left: { label: "현재 재고로 임시 수리", fx: { c: 0, r: -1, t: 1, o: 0 }, g: 0 }, right: { label: "외부 발주 승인", fx: { c: 0, r: -2, t: 0, o: 1 }, g: 1 } },
  { id: "CE-032", act: [2,3], priority: "하", msg: "요원 복지 관련 건의가 올라왔습니다. 야간 근무조 교대 주기를 현행 3일에서 2일로 단축해달라는 요청.", left: { label: "승인", fx: { c: 0, r: -1, t: 2, o: 0 }, g: 0 }, right: { label: "현행 유지", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 } },
  { id: "CE-033", choiceEdition:"late-orders-537", flow:"conspiracy", act: [2,3], priority: "중", msg: "민간정보·대외정보관리실에 봉쇄구역 인근의 군용차량 목격 게시물이 들어왔다. 공개 게시물에는 차량이 지나간 시간과 도로 사진이 있다. 출동 목적에 관한 내용은 확인되지 않았다.\n\n기밀 노출 여부를 확인한 뒤 정정 안내를 할지, 현장에 담당관을 보낼지 결정해야 한다.", left: { label: "게시물을 대조하고 확인된 사실로 공식 안내를 요청해.", fx: { c: 0, r: 0, t: 0, o: 2 }, g: 2 , resultMsg:"대외정보관리실에 공개자료의 출처와 노출 범위를 대조해 공식 연락선으로 안내하도록 했다." }, right: { label: "담당관을 보내 주민 설명과 제보 확인을 진행해.", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1 , resultMsg:"현장 담당관을 보내 주민에게 안전 안내를 하고 제보 경위를 확인하게 했다." } },
  { id: "CE-034", choiceEdition:"late-orders-537", flow:"conspiracy", act: [3], priority: "중", msg: "작전구역에서 위치 자료가 허가 없이 전송됐다는 보안 신고가 접수됐다. ORACLE은 경계 격상 기간 동안 기지 전역의 개인 단말기를 수거하자고 권고했다.\n\n운영통제실은 작전구역의 단말기만 한시적으로 보관하는 방법도 제시했다. 생활구역의 정상적인 연락까지 제한할 필요가 있는지는 별개다.", left: { label: "경계 격상 기간에만 전 구역 단말기를 보관해.", fx: { c: 0, r: 0, t: -2, o: 2 }, g: 2 , resultMsg:"경계 격상 기간을 명시해 개인 단말기 보관을 지시하고 해제 시점을 재검토하도록 했다." }, right: { label: "작전구역만 통제하고 생활구역 연락은 유지해.", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -2 , resultMsg:"작전구역의 기기 반입을 제한하되 생활구역의 개인 연락은 유지하도록 했다." } },
  { id: "CE-035", choiceEdition:"late-orders-537", flow:"conspiracy", act: [3], priority: "중", msg: "특재사 예하 시설에서 전입한 대원이 근무 절차를 묻는다.\n\n“이전엔 현장 조장과 상황실이 서로 확인하고 서명했습니다. 여긴 ORACLE 판정이 먼저 뜨고 나중에 저희가 서명합니다. 같은 확인을 두 번 해야 합니까?”", left: { label: "이전 시설의 절차와 우리 절차를 대조해 봐.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 , resultMsg:"전입 대원이 겪은 확인 절차와 지부의 절차를 비교하도록 했다." }, right: { label: "지금은 현 근무 절차를 교육해.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 , resultMsg:"지부의 현행 확인·결재 순서를 다시 교육하도록 했다." } },
  { id: "CE-036", choiceEdition:"late-orders-537", flow:"threat", act: [3,4], priority: "중", msg: "윤세진이 표본에서 설명되지 않는 무기질 성분을 확인했다. 기존 분석표에는 없는 항목이다.\n\n“남은 표본을 쓰면 성분을 다시 확인할 수 있어요. 다만 격리실 장비와 인력을 더 묶어 둬야 합니다. 지금 확인한 결과만 정식 의뢰하는 방법도 있습니다.”", left: { label: "격리실에서 재현 시험을 진행해.", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -2 , resultMsg:"격리실 장비와 연구 인력을 배정해 성분 재확인을 지시했다." }, right: { label: "현 표본을 봉인하고 성분 분석을 정식 의뢰해.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 , resultMsg:"잔여 표본을 봉인하고 확인된 성분 분석 결과를 정식 의뢰 자료로 정리했다." } },
  { id: "CE-037", choiceEdition:"late-orders-537", flow:"conspiracy", act: [3,4], priority: "중", msg: "임재혁이 운영 장비의 소비 전력과 계측값을 비교했다. 공식 부하표보다 사용량이 15% 높다.\n\n“어느 장비에서 쓰는지 찾으려면 회로별로 점검해야 합니다. 일부 회선의 공급을 잠시 바꿔야 할 수도 있습니다.”", left: { label: "필수 설비부터 대체 전원에 연결하고 회로별로 점검해.", fx: { c: 0, r: -1, t: 0, o: -2 }, g: -3 , resultMsg:"필수 설비 전원을 확보한 뒤 회로별 소비 전력 대조를 지시했다." }, right: { label: "현재 공급을 유지하고 일단 부하 편차만 정비표에 남겨.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 , resultMsg:"전력 공급을 유지하고 미확인 부하를 정비 기록에 남겼다." } },
  { id: "CE-038", act: [3], priority: "하", msg: "강풍으로 기지 외곽 센서 3기가 손상되었습니다. 수리에 48시간 소요 예상.", left: { label: "수동 감시 강화로 보완", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 }, right: { label: "ORACLE 원격 센서에 의존", fx: { c: -1, r: 0, t: 0, o: 1 }, g: 1 } },

  // ══════════════════════════════════
  //  엔딩 직전 결정적 카드
  // ══════════════════════════════════

  { id: "CE-041", act: [4], priority: "상", msg: "ORACLE이 당신의 최종 평가를 통보합니다. \"PILEHEAD. 당신의 지휘 패턴은 분석 완료되었습니다. 최종 권고안을 수신하시겠습니까?\"", left: { label: "수신한다", fx: { c: 0, r: 0, t: 0, o: 2 }, g: 3 }, right: { label: "필요 없다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 } },
  { id: "CE-042", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")<0 && logs.indexOf("LOG-075")<0 }, msg: "새벽. 남은 간부진이 당신의 방 앞에 서 있습니다. \"지휘관님. 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-042B", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")>=0 && logs.indexOf("LOG-075")<0 && (logs.indexOf("LOG-082")<0 || logs.indexOf("LOG-SY-CUT")>=0) }, msg: "새벽. 남은 간부진이 당신의 방 앞에 서 있습니다.\n\n서하은이 남긴 분석 로그는 백업 단말기에 계속 보존되고 있습니다.\n\n\"지휘관님. 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-042C", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")<0 && logs.indexOf("LOG-075")>=0 }, msg: "새벽. 서하은, 윤세진, 임재혁이 당신의 방 앞에 서 있습니다.\n\n강도윤의 자리에는 그가 마지막으로 두고 간 작전 일지가 놓여 있습니다.\n\n\"지휘관님. 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-042D", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")>=0 && logs.indexOf("LOG-075")>=0 && (logs.indexOf("LOG-082")<0 || logs.indexOf("LOG-SY-CUT")>=0) }, msg: "새벽. 윤세진과 임재혁만이 당신의 방 앞에 서 있습니다.\n\n서하은이 남긴 분석 로그와 강도윤의 마지막 작전 일지가 백업 단말기에 보존되어 있습니다.\n\n\"지휘관님. 두 사람이 남기고 간 자리까지 함께 안고, 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  // 박소영 합류 루트(LOG-082) — 서하은 전출 후 분석 라인을 박소영이 이어받은 상태
  { id: "CE-042E", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")>=0 && logs.indexOf("LOG-075")<0 && logs.indexOf("LOG-082")>=0 && logs.indexOf("LOG-SY-CUT")<0 }, msg: "새벽. 남은 간부진이 당신의 방 앞에 서 있습니다.\n\n박소영도 그 사이에 서 있습니다. 서하은이 남긴 분석 로그를 백업 단말기로 옮겨 둔 것도 그녀입니다.\n\n\"지휘관님. 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } },
  { id: "CE-042F", act: [4], priority: "상", req:function(s,g,logs){ return logs.indexOf("LOG-050")>=0 && logs.indexOf("LOG-075")>=0 && logs.indexOf("LOG-082")>=0 && logs.indexOf("LOG-SY-CUT")<0 }, msg: "새벽. 윤세진, 임재혁, 그리고 박소영이 당신의 방 앞에 서 있습니다.\n\n서하은이 남긴 분석 로그와 강도윤의 마지막 작전 일지가 백업 단말기에 보존되어 있습니다. 두 기록을 마지막까지 정리한 것은 박소영입니다.\n\n\"지휘관님. 두 사람이 남기고 간 자리까지 함께 안고, 결정하셔야 할 때입니다.\"", left: { label: "\"...알았다. 함께 가자.\"", fx: { c: -2, r: -1, t: 3, o: -4 }, g: -6 }, right: { label: "\"아직은 아니다.\"", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 } }
];
