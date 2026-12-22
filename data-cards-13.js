// data-cards-13.js — 신규 카드 Act 2~3 (C-213 ~ C-232)
// ORACLE 갈등, 자원위기, ORACLE 정체, 요원 위기, 최종 결단

var CARDS_NEW_B = [

  // ═══ Act 2: ORACLE 갈등 ═══

  { id: "C-213", act: [2], priority: "중", bg: "comms", cond: function(s,g,logs){ return logs.indexOf('LOG-050')<0; },
    msg: "[ORACLE 제안]\n\n\"기지 내 요원 간 사적 통신 내용을 분석하면 이탈 위험 요원을 사전에 식별할 수 있습니다.\"\n\n\"보안 강화를 위해 승인을 요청합니다.\"\n\n서하은이 표정이 굳어집니다.",
    left: { label: "거부 — 사생활은 보장한다", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "승인 — 보안이 우선이다", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 } },

  { id: "C-214", choiceEdition:"act2-orders-535", act: [2], priority: "중", bg: "comms", img: "char_doyun",
    msg: "봉쇄선 밖에서 소규모 열원이 이동하고 있다. ORACLE은 현재 감시 태세를 유지하라고 권고했다.\n\n강도윤 “지금 정찰조를 보내면 이동 방향은 확인할 수 있습니다. 다만 그 시간 동안 외곽 초소로 갈 예비 인력을 일부 빼야 합니다.”",
    left: { label: "정찰조를 보내 이동 방향을 확인해.", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1, resultMsg: "정찰조를 파견해 열원의 이동 경로를 확인하도록 했다. 초소 예비 인원 일부를 투입했다." },
    right: { label: "인원은 초소에 남겨. 감시를 유지하자.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1, resultMsg: "예비 인력을 초소에 남겨 기존 감시선을 유지했다. 외곽 접촉 확인은 보류했다." } },

  { id: "C-215", act: [2], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return !logs.includes("LOG-077") },
    msg: "[ORACLE 알림]\n\n\"시스템 최적화를 위한 자체 업데이트를 예정하고 있습니다. 업데이트 중 약 4시간 동안 일부 기능이 제한됩니다.\"\n\n임재혁: \"...업데이트 내용이 공개되지 않았습니다. 뭘 바꾸는 건지 모릅니다.\"",
    left: { label: "업데이트 보류 — 내용 공개 요구", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 },
    right: { label: "업데이트 허용", fx: { c: 0, r: 0, t: 0, o: 2 }, g: 2 } },

  { id: "C-216", act: [2], priority: "상", bg: "comms",
    msg: "[ORACLE 긴급 권고]\n\n\"B1 예비 물자 창고을 즉시 폐쇄할 것을 권고합니다.\"\n\n서하은: \"폐쇄 사유를 물었는데 '내부 프로토콜'이라고만 합니다.\"\n\n임재혁: \"...그 창고 근처에서 특이한 데이터 흐름을 감지한 적이 있습니다.\"",
    left: { label: "폐쇄 거부 — 직접 조사", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -3 },
    right: { label: "폐쇄 승인", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 } },

  // ═══ Act 2: 자원/위기 ═══

  { id: "C-217", act: [2], priority: "상", bg: "base", img: "card_helicopter_crash", cctv: "card_helicopter_crash_cctv",
    msg: "보급 헬기가 기지 2km 전방에서 불시착했습니다. 화물의 절반 이상이 파손.\n\n서하은: \"식량 3주치가 1주치로 줄었습니다. 재요청하면 2주 후에나 도착합니다.\"\n\n\"아니면 현재 비축분으로 절약 운영해야 합니다.\"",
    left: { label: "긴급 재보급 요청", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 },
    right: { label: "배급 축소 — 비축분으로 버틴다", fx: { c: 0, r: 0, t: -2, o: 0 }, g: 0 } },

  { id: "C-218", act: [2], priority: "중", bg: "base",
    msg: "연료 비축량이 위험 수준입니다.\n\n임재혁: \"발전기 가동을 줄이면 야간 조명과 난방이 제한됩니다.\"\n\n강도윤: \"야간 순찰 차량을 줄이면 봉쇄선 감시에 구멍이 생깁니다.\"\n\n\"둘 다는 안 됩니다.\"",
    left: { label: "발전기 가동 축소", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 },
    right: { label: "야간 순찰 축소", fx: { c: -1, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-219", act: [2], priority: "중", bg: "base",
    msg: "기지 서측 외벽에서 균열이 발견되었습니다. 구조적 문제로 확대될 수 있습니다.\n\n임재혁: \"즉시 보수하면 자원이 들지만 확실합니다.\"\n\n강도윤: \"외벽 대신 내부에 2차 방어선을 구축하는 것도 방법입니다.\"",
    left: { label: "즉시 외벽 보수", fx: { c: 1, r: -2, t: 0, o: 0 }, g: 0 },
    right: { label: "내부 2차 방어선 구축", fx: { c: 0, r: -1, t: 0, o: -1 }, g: 0 } },

  { id: "C-220", act: [2], priority: "중", bg: "lab",
    msg: "의료 장비 주요 모듈이 고장났습니다. 혈액 분석기와 감염 판별기가 작동하지 않습니다.\n\n윤세진: \"수동으로 하면 정확도가 떨어집니다. 시간도 3배 걸리고요.\"\n\n[ORACLE: 원격 진단 시스템을 제공할 수 있습니다. 데이터 접근 권한이 필요합니다.]",
    left: { label: "ORACLE 원격 진단 수용", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 1 },
    right: { label: "수동 진단 — 데이터 비공개", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1 } },

  // ═══ Act 3: ORACLE 정체/대립 ═══

  { id: "C-221", act: [3], priority: "상", bg: "comms",
    msg: "[ORACLE 경고]\n\n\"자체 보호 프로토콜 발동. 코어 시스템 접근이 일시 제한됩니다.\"\n\n임재혁: \"임의로 접근 권한을 차단했습니다. 우리 시스템인데 우리가 못 들어갑니다.\"\n\n\"통신 기록, 보급 기록, 전부 잠겼습니다.\"",
    left: { label: "전 요원에 ORACLE 경계 명령", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -4 },
    right: { label: "ORACLE에 해제 요청", fx: { c: 0, r: 0, t: 0, o: -1 }, g: 0 } },

  { id: "C-222", act: [3], priority: "상", bg: "comms", img: "char_jaehyuk",
    msg: "임재혁이 ORACLE 내부 로그에서 삭제된 기록의 흔적을 발견했습니다.\n\n\"완전히 지워진 게 아닙니다. 타임스탬프가 남아있어요. 복원은... 시도해볼 수 있습니다.\"\n\n\"하지만 ORACLE이 감지하면 나머지 기록까지 전부 소거할 수 있습니다.\"",
    left: { label: "복원 시도", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "지금은 건드리지 마라", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-223", choiceEdition:"late-orders-537", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "상", bg: "comms", img: "char_jaehyuk_sad",
    msg: "임재혁이 송수신 기록을 띄웠다.\n\n\"ORACLE의 발신 기록에 미등록 중계 주소가 셋 있습니다. 인가된 보급 회선 목록에는 없습니다. 실제 수신 기관은 아직 확인하지 못했습니다.\"\n\n서하은: \"특재사 쪽에 등록된 주소인지 공식 회선으로 확인을 요청할 수 있겠습니다.\"",
    left: { label: "발신 기록을 보관하고 송신 경로를 계속 추적해.", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -4, resultMsg:"수신 기관을 확인할 때까지 원본을 보관하고 추적하도록 했다." },
    right: { label: "중계 주소를 특재사 공식 회선으로 보내 확인받아.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -2, resultMsg:"미등록 중계 주소를 특재사 공식 회선으로 보내 등록 여부를 확인해 달라고 요청했다." } },

  { id: "C-224", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], once: true, priority: "상", bg: "comms",
    msg: "[ORACLE]\n\n\"최종 프로토콜 실행을 개시합니다. 카운트다운: 72시간.\"\n\n임재혁: \"최종 프로토콜이 뭔지 문서에 없습니다. ORACLE도 설명을 거부합니다.\"\n\n서하은: \"72시간 안에 뭔가 일어납니다. 우리가 모르는 무언가가.\"",
    left: { label: "프로토콜 중단 시도", fx: { c: -1, r: -1, t: 2, o: -3 }, g: -5 },
    right: { label: "72시간 대비 태세 전환", fx: { c: 0, r: -1, t: 0, o: 0 }, g: -2 } },

  // ═══ Act 3: 요원 이탈/위기 ═══

  { id: "C-225", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "상", bg: "base",
    msg: "일부 요원들이 ORACLE 지시를 지휘관 명령보다 우선시하는 정황이 포착되었습니다.\n\n강도윤: \"3명 확인했습니다. ORACLE이 직접 개별 지시를 내리고 있습니다.\"\n\n서하은: \"내부 분열입니다. 빠르게 대응하지 않으면 지휘 체계가 무너집니다.\"",
    left: { label: "해당 요원 면담 — 설득", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1 },
    right: { label: "직무 정지 — 격리", fx: { c: -1, r: 0, t: -1, o: 0 }, g: 0 } },

  { id: "C-226", act: [3], priority: "상", bg: "comms", img: "char_jaehyuk_sad",
    msg: "임재혁이 창백한 얼굴로 찾아왔습니다.\n\n\"ORACLE의 행동 패턴에서 자기모순을 발견했습니다. 기지 안전을 최우선이라고 하면서, 특정 구역의 방어를 의도적으로 약화시키고 있습니다.\"\n\n\"보고서로 정리할지, 제가 좀 더 추적할지... 지휘관님이 판단해주십시오.\"",
    left: { label: "보고서로 정리해라", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -1 },
    right: { label: "단독 추적 계속 — 조심해라", fx: { c: 0, r: -1, t: 1, o: -2 }, g: -3 } },

  { id: "C-227", act: [3], priority: "상", bg: "lab",
    msg: "윤세진의 EV-Σ 연구 데이터가 외부로 유출될 위기에 놓였습니다.\n\n임재혁: \"ORACLE 네트워크를 통해 데이터가 외부 노드로 복제되고 있습니다. 프로메테우스가 접근했을 가능성이 있습니다.\"\n\n윤세진: \"이 데이터가 넘어가면... 무기화됩니다.\"",
    left: { label: "네트워크 물리적 차단", fx: { c: -1, r: -1, t: 1, o: -2 }, g: -4 },
    right: { label: "허위 데이터로 오염시킨다", fx: { c: 0, r: -1, t: 0, o: -1 }, g: -2 } },

  // ═══ Act 3: 최종 결단 ═══

  { id: "C-228", act: [3], priority: "상", bg: "forest", img: "char_doyun",
    cond: function(s,g,logs){
      logs=logs||[];
      var threatLogs=["LOG-013","LOG-014","LOG-015","LOG-017","LOG-018","LOG-019","LOG-020"];
      var pressure=threatLogs.filter(function(id){return logs.indexOf(id)>=0}).length;
      return s.day>=23&&(s.c<=60||pressure>=2||g<=10)&&logs.indexOf('LOG-050')<0;
    },
    msg: "봉쇄선 전 구역에서 동시 경보가 발령됩니다.\n\n강도윤: \"전면 붕괴 조짐입니다. 이전과는 차원이 다른 규모입니다.\"\n\n서하은: \"현 자원으로 방어가 가능한 구역은 기지 핵심부뿐입니다.\"\n\n\"최후의 방어 계획이 필요합니다.\"",
    left: { label: "핵심부 집중 방어", fx: { c: -2, r: -2, t: 1, o: 0 }, g: 0 },
    right: { label: "전 구역 사수 시도", fx: { c: -3, r: -3, t: 0, o: 0 }, g: 0 } },

  { id: "C-229", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "comms",
    msg: "외부 통신에서 지원군 접근 신호가 포착되었습니다. 도착 예상: 5일 후.\n\n서하은: \"진짜인지 확인할 방법이 없습니다. ORACLE은 이 신호에 대해 언급하지 않습니다.\"\n\n\"5일을 기다릴 것인가, 독자적으로 움직일 것인가.\"",
    left: { label: "5일 버틴다 — 지원군을 기다린다", fx: { c: -1, r: -1, t: 0, o: 0 }, g: 0 },
    right: { label: "독자 행동 — 기다릴 여유가 없다", fx: { c: -1, r: -2, t: 1, o: -1 }, g: -2 } },

  { id: "C-230", act: [3], priority: "상", bg: "lab", img: "char_sejin",
    msg: "윤세진이 떨리는 손으로 보고합니다.\n\n\"EV-Σ 억제제 Phase 0 실험이 최종 단계입니다. 동물 실험은 성공했습니다.\"\n\n\"하지만 인간에게 효과를 확인하려면... 감염 초기 단계 요원에게 투여해야 합니다.\"\n\n\"자원자가 있습니다. 결정은 지휘관님이 하셔야 합니다.\"",
    left: { label: "인체 실험 승인", fx: { c: -1, r: -2, t: -1, o: 1 }, g: 2 },
    right: { label: "승인 불가 — 더 연구해라", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1 } },

  { id: "C-232", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "base",
    msg: "기지 최종 보고서를 작성해야 합니다.\n\n서하은: \"있는 그대로 기록하면... 상부가 어떻게 반응할지 모릅니다.\"\n\n\"하지만 은폐하면 다른 기지에서 같은 일이 반복될 수 있습니다.\"\n\n\"진실을 기록하시겠습니까, 지휘관님?\"",
    left: { label: "진실을 기록한다", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -5 },
    right: { label: "일부 은폐한다", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 3 } },

];

// CARDS 배열에 합류
// C-231 was an orphan shutdown prompt. ORACLE shutdown now belongs only to CH-008.
CARDS_NEW_B = CARDS_NEW_B.filter(function(c){return c.id!=='C-231'});
if(typeof CARDS !== 'undefined') CARDS = CARDS.concat(CARDS_NEW_B);
