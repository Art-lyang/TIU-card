// data-cards-dg-meridian.js — DG / Meridian 콘텐츠 팩 v1.2
// 한국 토착 재벌 '대가 인더스트리(DG)'와 외국계 글로벌 PMC/바이오자산 '메리디언(MD)' 양대 축.
// 트리거 코드(app-logic.js)와 정확히 매칭된 ID 사용. 카드 ID 변경 금지.
// QA policy: DG/MD/SUP-DM/CH-* IDs are accepted nonstandard families in tools/validator.js.

var CARDS_DG_MERIDIAN = [
  // ═══════════════════════════════════════════════════════════
  // DG — 대가 인더스트리 접촉 라인 (Act 2 후반 ~ Act 3)
  // 좌선택 = 접촉/거래 (GI 하락) / 우선택 = ORACLE 채널 보고 (GI 상승)
  // ═══════════════════════════════════════════════════════════

  // DG-01 — 첫 접촉
  { id: "DG-01", act: [3], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return s.day>=15 && logs.indexOf('LOG-DG-CONTACT')<0 },
    msg: "지부 통신망에 대가 인더스트리(DG) 대외협력실의 연락이 들어옵니다.\n\n“지휘관님, 봉쇄에 필요한 의약품과 예비 부품을 저희 쪽에서도 마련해 드릴 수 있습니다. 정식 조달로 받기 어려운 품목이 있으면 이 번호로 연락 주십시오.”\n\n임재혁: “본부를 거치지 않고 들어온 연락입니다. 답신을 보낼까요?”",
    left: { label: "연락처는 보관해 두게.", fx: { c: 0, r: 1, t: 0, o: -2 }, g: -3 },
    right: { label: "정식 보급 요청으로 돌려.", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 2 } },

  // DG-02 — 거래 1차
  // req consumes LOG-DG-CONTACT, produced by app-logic when DG-01 opens the contact line.
  { id: "DG-02", act: [3], priority: "중", bg: "base",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-CONTACT')>=0 && logs.indexOf('LOG-DG-DEAL')<0) && logs.indexOf('LOG-050')<0 },
    msg: "DG가 봉쇄선 센서 열두 기를 무상으로 교체하겠다는 제안서를 보냅니다.\n\n“교체 작업 중 센서가 수집한 EV-Σ 활동 기록의 사본을 저희 연구부에 제공해 주십시오.”\n\n서하은: “교체할 시기는 지났습니다. 본부에서는 빨라야 두 달 뒤에 장비를 받을 수 있습니다. 다만 이 자료를 넘기면 봉쇄선 상태까지 알게 됩니다.”",
    left: { label: "센서를 받고 자료를 제공한다", fx: { c: 2, r: 1, t: -2, o: -3 }, g: -4 },
    right: { label: "본부 보급을 기다린다", fx: { c: -1, r: 0, t: 1, o: 1 }, g: 2 } },

  // DG-03 — 거래 2차 (좌선택 시 LOG-DG-DEAL 트리거됨, 둘 다 가능하게 분기)
  { id: "DG-03", act: [3], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-DG-CONTACT')>=0 && logs.indexOf('LOG-DG-DEAL')<0 && s.day>=15 },
    msg: "대가 인더스트리 임원이 화상 통신을 요청해 옵니다.\n\n“지휘관님, 우리 통신망과 장비가 없으면 이 방벽을 돌리기 어렵습니다. 저희도 봉쇄가 무너지는 건 곤란하고요.”\n\n“필요한 물자를 우선 배정해 드리겠습니다. 대신 강원지부에 필요한 게 있으면 본부에 올리시기 전에 저희에게도 알려 주십시오.”",
    left: { label: "DG와 별도 협조 체계를 맺는다", fx: { c: 0, r: 2, t: 0, o: -3 }, g: -5 },
    right: { label: "정식 조달 절차만 이용한다", fx: { c: 0, r: -1, t: 0, o: 2 }, g: 3 } },

  // DG-04 — 역사 자료 제공 (GI에 따라 깊은 LOG로 이어짐)
  { id: "DG-04", act: [3], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return logs.indexOf('LOG-DG-DEAL')>=0 && logs.indexOf('LOG-DG-HISTORY')<0 && s.day>=18 },
    msg: "DG에서 한국 정부와 맺었던 비공개 계약 자료를 보내옵니다.\n\n“1960년대 이후 안보·보건 관련 계약 중 일부입니다. 저희가 방벽에 관여하는 경위를 이해하시는 데 도움이 될 겁니다.”\n\n임재혁: “계약 목록만 봐도 통신망부터 검역 시설까지 DG가 맡은 곳이 꽤 많습니다. 세부 내역도 확인하시겠습니까?”",
    left: { label: "계약 자료 전체를 열람한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -4 },
    right: { label: "요약본만 읽고 봉인한다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  // ═══════════════════════════════════════════════════════════
  // MD — Meridian 라인 (Act 3)
  // ═══════════════════════════════════════════════════════════

  // MD-01 — 첫 접촉
  { id: "MD-01", act: [3], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return (s.day>=16 && logs.indexOf('LOG-MD-CONTACT')<0) && logs.indexOf('LOG-050')<0 },
    msg: "외교부를 통해 메리디언 그룹의 비공식 연락이 들어옵니다.\n\n“메리디언 BioAsset 부문입니다. 저희 연구 부문의 국내 활동 허가는 아직 받지 못했습니다만, 봉쇄선 밖에서 관측한 자료가 있습니다. 귀 지부와 관측 자료를 교환하고 싶습니다.”\n\n서하은: “저희 관측망 밖에서 찍은 자료라면 대조할 가치가 있습니다. 회신에는 자료의 출처를 요구하겠습니다.”",
    left: { label: "자료 교환 협의를 시작한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "비공식 연락을 차단한다", fx: { c: 1, r: 0, t: -1, o: 2 }, g: 2 } },

  // MD-02 — 정보 수령
  // req consumes LOG-MD-CONTACT, produced by app-logic when MD-01 opens the Meridian line.
  { id: "MD-02", act: [3], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-MD-CONTACT')>=0 && logs.indexOf('LOG-MD-INTEL')<0 },
    msg: "메리디언이 동해안 봉쇄선 바깥을 관측한 위성 자료 목록을 보냅니다. 밤사이 포착된 열원 열두 건 중 세 곳은 ORACLE 보고서에 없습니다.\n\n“세 지점의 정확한 좌표와 관측 시각은 자료를 받으시면 확인하실 수 있습니다. 분석 결과를 저희와도 공유해 주시기 바랍니다.”",
    left: { label: "자료를 받아 좌표를 대조한다", fx: { c: 1, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "자료를 받지 않는다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  // MD-03 — 인력 출입 요청. 우선택(보류·연락 유지)이 LOG-MD-REJECT를 남긴다.
  { id: "MD-03", act: [3], priority: "중", bg: "base",
    cond: function(s,g,logs){ return logs.indexOf('LOG-MD-INTEL')>=0 && logs.indexOf('LOG-MD-REJECT')<0 },
    msg: "메리디언이 봉쇄 구역 내 비무장 관측 인력 네 명의 임시 출입을 요청합니다.\n\n강도윤: “BioAsset 부문은 국내 활동 허가를 받지 못한 곳입니다. 지금 여기서 출입을 승인할 수는 없습니다.”\n\n임재혁: “출입을 보류하고 자료 교환만 유지하는 방법은 있습니다. 저희한테 없는 위성 관측값이니까요.”",
    left: { label: "파견 요청을 반려한다", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 2 },
    right: { label: "파견은 보류하고 연락은 유지한다", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  // MD-04 — DG vs MD (좌선택 시 DG 편 들기 — LOG-DG-VS-MD)
  { id: "MD-04", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-MD-INTEL')>=0||logs.indexOf('LOG-DG-DEAL')>=0) && logs.indexOf('LOG-DG-VS-MD')<0 && logs.indexOf('LOG-MD-BACKCHANNEL')<0 },
    msg: "두 통의 메시지가 차례로 도착합니다.\n\nDG 대외협력실: “메리디언 BioAsset 측에 봉쇄 자료를 제공하지 말아 주십시오. 저희가 공급한 장비의 관측값도 포함됩니다.”\n\n메리디언: “DG가 관리하는 관측망 밖에서도 확인할 수 있도록 독립 자료 교환을 유지하고 싶습니다. 어느 쪽 자료를 쓰실지는 지휘관님이 결정해 주십시오.”",
    left: { label: "DG 요청대로 자료 접근을 제한한다", fx: { c: 1, r: 1, t: 0, o: -2 }, g: -4 },
    right: { label: "양측의 요구를 받아들이지 않는다", fx: { c: 0, r: -1, t: 1, o: 1 }, g: 1 } },

  // ═══════════════════════════════════════════════════════════
  // SUP-DM — 물자 택일 (Act 3 ~ Act 4)
  // 좌선택 = Meridian 측 / 우선택 = DG 측 (트리거 코드 기준)
  // ═══════════════════════════════════════════════════════════

  // SUP-DM-01 — 의료 보급
  { id: "SUP-DM-01", act: [3,4], priority: "상", bg: "base",
    cond: function(s,g,logs){ return s.day>=20 && (logs.indexOf('LOG-DG-CONTACT')>=0||logs.indexOf('LOG-MD-CONTACT')>=0) && logs.indexOf('LOG-SUPPLY-MD')<0 && logs.indexOf('LOG-SUPPLY-DG')<0 },
    msg: "의무실의 초기 감염 억제제 재고가 두 달치도 남지 않았습니다. 두 업체에서 견적을 보냅니다.\n\n메리디언: “초기 감염 환자의 임상 자료도 함께 제공하겠습니다. 대신 투약 결과를 회신해 주십시오.”\n\nDG: “국내 생산 제제를 같은 수량으로 공급하겠습니다. 환자 자료는 요구하지 않습니다. 다음 거래 때 단가를 조정하겠습니다.”",
    left: { label: "메리디언 제제와 임상 자료를 받는다", fx: { c: 0, r: 2, t: 1, o: -2 }, g: -3 },
    right: { label: "DG 제제를 받는다", fx: { c: 0, r: 1, t: 0, o: -1 }, g: -2 } },

  // SUP-DM-02 — 통신 장비 보급
  { id: "SUP-DM-02", act: [3,4], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return s.day>=22 && (logs.indexOf('LOG-DG-CONTACT')>=0||logs.indexOf('LOG-MD-CONTACT')>=0) && logs.indexOf('LOG-SUPPLY-MD')<0 && logs.indexOf('LOG-SUPPLY-DG')<0 },
    msg: "임재혁이 봉쇄선의 통신 중계기 두 기에서 오류가 늘고 있다고 보고합니다.\n\n“DG 모듈로 교체하면 지금 장비를 살릴 수 있습니다. 대신 통신이 DG망을 한 번 거칩니다.”\n\n“메리디언 위성 단말기를 임대하는 방법도 있는데요. 기존 망과 별도로 쓸 수는 있지만, 그쪽 중계를 거쳐야 하는 건 마찬가지입니다.”",
    left: { label: "메리디언 위성 단말기를 도입한다", fx: { c: 0, r: 0, t: 0, o: -2 }, g: -3 },
    right: { label: "DG 호환 모듈을 도입한다", fx: { c: 1, r: 1, t: 0, o: -1 }, g: -2 } },

  // SUP-DM-03 — 인력 보강
  { id: "SUP-DM-03", flow: "conspiracy", act: [3,4], priority: "중", bg: "base",
    cond: function(s,g,logs){ return s.day>=25 && (logs.indexOf('LOG-DG-CONTACT')>=0||logs.indexOf('LOG-MD-CONTACT')>=0) && logs.indexOf('LOG-SUPPLY-MD')<0 && logs.indexOf('LOG-SUPPLY-DG')<0 },
    msg: "강도윤이 교대표를 내밉니다.\n\n“이 인원으로는 야간 경계조의 휴식을 보장하기 어렵습니다. DG에서 경비 인력 여섯 명을 보내겠다고 합니다. 자기네 인원에 대한 지시 권한은 일부 남겨 달랍니다.”\n\n“메리디언은 무장한 PMC 대원 네 명을 제안했습니다. 국내 활동 허가 문제가 있는 만큼 출입 허가부터 해결해야 합니다.”",
    left: { label: "메리디언 PMC 네 명을 받는다", fx: { c: 2, r: -1, t: -1, o: -2 }, g: -3 },
    right: { label: "DG 자회사 경비 여섯 명을 받는다", fx: { c: 1, r: 0, t: 0, o: 0 }, g: -1 } },

  // ═══════════════════════════════════════════════════════════
  // CA23-DV — 내부 분열 중재 사건 (Act 2~3)
  // 좌선택 = 중재 (LOG-DV-XX-MED 트리거) / 우선택 = 한쪽 편들기 또는 방치
  // ═══════════════════════════════════════════════════════════

  // CA23-DV-01 — 서하은 vs 임재혁 (DG 데이터 사본 건)
  { id: "CA23-DV-01", act: [3], priority: "중", bg: "base",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-CONTACT')>=0 && logs.indexOf('LOG-DV-01-MED')<0 && s.day>=17) && logs.indexOf('LOG-050')<0 },
    msg: "회의 중 임재혁이 DG에서 받은 통신 장비 패치를 검토하자고 합니다.\n\n임재혁: “다음 달이면 통신 효율이 30퍼센트 정도 떨어질 겁니다. 이 패치로 기존 장비를 더 쓸 수 있습니다.”\n\n서하은: “적용 조건에 DG망을 거치게 돼 있네요. 효율도 중요하지만, 어떻게 자료를 보호할지부터 정해야 합니다.”",
    left: { label: "격리 환경에서 적용하도록 조정한다", fx: { c: 0, r: -1, t: 2, o: 0 }, g: -1 },
    right: { label: "제안된 패치를 적용한다", fx: { c: 1, r: 0, t: -1, o: 0 }, g: -1 } },

  // CA23-DV-02 — 강도윤 vs 윤세진 (메리디언 의약품 건)
  { id: "CA23-DV-02", flow: "conspiracy", act: [3], priority: "중", bg: "base",
    cond: function(s,g,logs){ return logs.indexOf('LOG-MD-CONTACT')>=0 && logs.indexOf('LOG-DV-02-MED')<0 && s.day>=18 },
    msg: "윤세진이 메리디언에서 제안한 임상 자료를 두고 강도윤과 상의하고 있습니다.\n\n윤세진: “어떤 경우에 환자의 감염이 다음 단계로 진행됐는지 알면 억제제 투약 기준을 좀 더 정확히 잡을 수 있어요.”\n\n강도윤: “자료를 받는 조건으로 우리 쪽 환자 기록도 넘기는 거잖습니까. 필요한 것만 보내는지 누가 검토합니까?”",
    left: { label: "회신 범위를 함께 정하게 한다", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "제안된 임상 자료 교환을 승인한다", fx: { c: 0, r: 1, t: 0, o: -2 }, g: -3 } },

  // CA23-DV-03 — 강도윤 vs 임재혁 (PMC 인력 건)
  { id: "CA23-DV-03", act: [3,4], priority: "중", bg: "base",
    cond: function(s,g,logs){ return logs.indexOf('LOG-SUPPLY-MD')>=0 || (logs.indexOf('LOG-MD-INTEL')>=0 && s.day>=24 && logs.indexOf('LOG-DV-03-MED')<0) },
    req: function(s,g,logs){ return logs.indexOf('LOG-DV-03-MED')<0 },
    msg: "강도윤이 메리디언에서 보내온 순찰로 사진을 책상에 펼칩니다.\n\n“지휘관님, 사진을 날짜별로 맞춰 보면 순찰조가 어디서 몇 시에 교대하는지도 알 수 있습니다.”\n\n임재혁: “그쪽 영상으로 저희 관측망에서 빠진 구역도 확인할 수 있습니다. 촬영 범위를 제한하라고 요구하면 그쪽에서 자료 교환 자체를 중단할 수도 있습니다.”",
    left: { label: "순찰 기록의 촬영과 제공을 제한한다", fx: { c: 1, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "기존 보안 절차를 유지한다", fx: { c: 0, r: 0, t: -2, o: 0 }, g: -1 } },

  // CA23-DV-04 — 서하은 vs 윤세진 (DG 거래 확장 건)
  { id: "CA23-DV-04", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-DEAL')>=0 && logs.indexOf('LOG-DV-04-MED')<0 && s.day>=22) && logs.indexOf('LOG-050')<0 },
    msg: "DG 바이오 연구부가 초기 감염 환자의 검체를 요청합니다. 한국 변종에 맞춘 억제제 임상에 쓸 예정입니다.\n\n윤세진: “이번 임상에 참여하면 현장에서 어떤 제제가 듣는지 더 빨리 알 수 있어요.”\n\n서하은: “검체가 나간 뒤에는 회수하기 어렵습니다. 어떤 환자의 검체를 어디까지 쓸지 계약서에 명시해야 합니다.”",
    left: { label: "조건부로 검체를 제공한다", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -2 },
    right: { label: "환자 검체를 제공하지 않는다", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 } },

  // ═══════════════════════════════════════════════════════════
  // CH-* — 큰 분기 후속 카드 (사건 연쇄)
  // 트리거 코드 기준 모두 좌선택이 LOG 트리거
  // ═══════════════════════════════════════════════════════════

  // CH-DG-04-L-2 — DG 역사 자료를 더 깊게 파고드는 후속
  { id: "CH-DG-04-L-2", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-HISTORY')>=0 && logs.indexOf('LOG-DG-HISTORY-DEEP')<0 && s.day>=22) && logs.indexOf('LOG-050')<0 },
    msg: "DG 계약 자료의 부록에 암호화된 회의록 세 건이 첨부돼 있습니다. 1998년, 2009년, 2018년 안보·보건 정책 회의의 표지와 참석자 명단은 열람할 수 있습니다.\n\n임재혁: “참석자 명단에 DG 임원이 있습니다. 공개된 회의록에는 실명이 없었는데요.”\n\n서하은: “이걸 저희한테 보낸 이유까지 생각해야 합니다. 어디까지 관여하고 있었는지 보여 주려는 것 같습니다.”",
    left: { label: "회의록을 해독해 보관한다", fx: { c: 0, r: 0, t: 0, o: -3 }, g: -5 },
    right: { label: "부록을 폐기한다", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  // CH-MD-03-L-2 — Meridian이 DG 보복 정보를 제공
  { id: "CH-MD-03-L-2", act: [3,4], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-MD-REJECT')>=0 && logs.indexOf('LOG-DG-RETALIATE')<0 && s.day>=24 },
    msg: "메리디언이 관측 인력 파견에 대한 답신을 확인한 뒤 녹취 발췌본을 보내옵니다.\n\n“허가를 기다리는 동안 이 자료도 확인해 주십시오. DG 측에서 귀 지부 지휘관의 협조 태도를 정부에 전달하고 있습니다.”\n\n녹음 속 인물은 “강원지부 지휘관은 협력적이지 않다”고 말합니다.\n\n임재혁: “누구와 통화했는지까지 확인되지는 않습니다. 원본을 대조할 필요가 있습니다.”",
    left: { label: "녹취를 받아 진위를 확인한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "자료 제공을 거절한다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  // CH-SUP-DG-1-R-2 — DG 거래 장부의 일부가 흘러나옴
  { id: "CH-SUP-DG-1-R-2", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-SUPPLY-DG')>=0 && logs.indexOf('LOG-DG-LEDGER')<0 && s.day>=26) && logs.indexOf('LOG-050')<0 },
    msg: "DG 보급 관련 서류에 출고 장부 한 장이 섞여 있습니다.\n\n서하은: “우리 쪽에 배정된 것과 같은 시기에 다른 일곱 곳으로도 같은 수량이 나갔습니다. 세 곳은 시설 코드만 적혀 있고 주소도 없습니다.”\n\n“수신처를 대조할 수 있을지 알아볼까요?”",
    left: { label: "장부 사본을 확보해 조사한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "오배송 서류로 처리한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  // CH-MD-04-R-2 — DG 측 암호 통신을 메리디언이 해독
  { id: "CH-MD-04-R-2", act: [4], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-DG-VS-MD')<0 && (logs.indexOf('LOG-MD-INTEL')>=0||logs.indexOf('LOG-MD-BACKCHANNEL')>=0) && logs.indexOf('LOG-DG-DECRYPT')<0 && s.day>=28 },
    msg: "메리디언이 암호화된 자료 목록을 보내옵니다.\n\n“DG 사설 통신망의 일부를 지난 6개월 동안 해독했습니다. 한국 정부에도 공개되지 않은 망으로 보고 있습니다.”\n\n발췌본에는 ‘KEEPER’라는 명칭이 반복됩니다. 봉쇄 관련 자료의 외부 공개를 통제하는 조직으로 추정한다는 주석이 붙어 있습니다.",
    left: { label: "해독 자료를 받아 검토한다", fx: { c: 0, r: 0, t: 1, o: -3 }, g: -5 },
    right: { label: "추가 자료를 받지 않는다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 2 } },

  // CH-DG-WARN-R-1 — DG가 ORACLE 감사를 빌미로 압박
  { id: "CH-DG-WARN-R-1", act: [3,4], priority: "상", bg: "base",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-DEAL')>=0 && logs.indexOf('LOG-AUDIT-COMPLY')<0 && s.day>=24) && logs.indexOf('LOG-050')<0 },
    msg: "DG 대외협력실에서 지부 운영 자료의 열람을 요청합니다.\n\n“저희 측 내부 감사에 필요한 사항입니다. 협조 여부는 지휘부에서 결정해 주십시오. 미협조 시 다음 공급 계약의 단가는 다시 산정하겠습니다.”\n\n서하은: “DG가 우리 기지를 감사할 권한은 확인되지 않았습니다.”\n\n임재혁: “거절하면 다음 보급 비용이 늘어날 수는 있습니다.”",
    left: { label: "요청 자료의 일부를 제공한다", fx: { c: 0, r: 1, t: -1, o: -2 }, g: -3 },
    right: { label: "감사 요청을 거절한다", fx: { c: 0, r: -2, t: 1, o: 1 }, g: 2 } },

  // CH-MD-04-R-1 — 메리디언의 위성 관측 지원 제안. MD-04를 보지 않아도 가능.
  { id: "CH-MD-04-R-1", act: [3,4], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-MD-INTEL')>=0 && logs.indexOf('LOG-MD-BACKCHANNEL')<0 && logs.indexOf('LOG-DG-VS-MD')<0 && s.day>=24 && s.day<=27) && logs.indexOf('LOG-050')<0 },
    msg: "메리디언이 위성 관측 지원을 제안합니다.\n\n“현재 협의 중인 자료와는 별개로, 지휘관님이 필요하실 때 위성 관측을 한 차례 제공할 수 있습니다. 이번 지원에 비용은 청구하지 않겠습니다.”\n\n임재혁: “당장 필요한 곳을 요청할 수 있다는 얘기입니다.”\n\n서하은: “비용은 없어도 나중에 저쪽이 협조를 요구할 때 거절하기는 어려워지겠습니다.”",
    left: { label: "지원 연락처를 보관한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 },
    right: { label: "회신하지 않는다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  // CH-DG-WARN-R-2 — 공급 지연과 외부 점검 제안. 자체 감사 협조 LOG 없는 경우 가능.
  { id: "CH-DG-WARN-R-2", act: [4], priority: "상", bg: "base",
    cond: function(s,g,logs){ return (logs.indexOf('LOG-DG-DEAL')>=0 && logs.indexOf('LOG-AUDIT-COMPLY')<0 && logs.indexOf('LOG-AUDIT-ALLY')<0 && s.day>=28) && logs.indexOf('LOG-050')<0 },
    msg: "DG가 ‘공정 점검’을 이유로 보급 예정일을 18일 미뤘습니다. 출고 관련 메일에는 지부 운영 자료의 자체 감사 요청도 첨부돼 있습니다. 언론에는 지부를 문제 삼는 익명 보도가 나오기 시작했습니다.\n\n정부 시설관리국 산하 감사독립위원회에서 연락이 옵니다.\n\n“위원회에 정식 점검을 요청하시면 DG 측 감사 요구와 공급 지연을 함께 조사하겠습니다. 다만 향후 지부 운영 자료도 정기 검토 대상이 됩니다.”\n\n서하은: “저쪽의 지원을 받으려면 위원회의 열람 조건도 받아들여야 합니다.”\n\n강도윤: “지휘관님, 당장 다음 교대조에 보급할 물자부터 고려해야 합니다.”",
    left: { label: "감사독립위에 공식 점검을 요청한다", fx: { c: 1, r: 1, t: 0, o: -1 }, g: -2 },
    right: { label: "지부에서 자체 대응한다", fx: { c: -1, r: -2, t: 1, o: 1 }, g: 1 } },

];

if(typeof CARDS !== 'undefined') CARDS = CARDS.concat(CARDS_DG_MERIDIAN);

// The same contract/supply LOG can be produced by different cards. Refer to
// the commander's saved orders when the exact agreement matters to the scene.
var FactionBriefing=(function(){
  var externalMessages={
    'DG-03':true, 'MD-02':true, 'MD-04':true, 'SUP-DM-01':true,
    'CH-MD-04-R-2':true, 'A4-SUPPORT-DG-01':true, 'A4-SUPPORT-MD-01':true
  };
  var reports={
    // If an officer is absent, the commander can review the operating records.
    'DG-01':{staff:['jaehyuk'],ko:'대가 인더스트리(DG) 대외협력실이 의약품과 예비 부품의 별도 공급을 제안했습니다. 정식 보급으로 받기 어려운 품목이 있으면 연락해 달라는 내용입니다.\n\n본부 통신망을 경유하지 않은 회선입니다.',en:'Daega Industries (DG), External Affairs, offers medicine and spare parts for items difficult to obtain through regular supply.\n\nThe message did not pass through headquarters.'},
    'DG-02':{staff:['haeun'],ko:'DG의 제안서에는 봉쇄선 센서 열두 기의 무상 교체와 작업 중 수집하는 EV-Σ 활동 기록의 사본 제공이 함께 명시돼 있습니다.\n\n본부의 장비 보급은 빨라야 두 달 뒤입니다.',en:'DG’s proposal specifies free replacement of twelve perimeter sensors in exchange for a copy of EV-Σ activity readings collected during the work.\n\nHQ cannot deliver equipment for at least two months.'},
    'DG-04':{staff:['jaehyuk'],ko:'DG가 제공한 1960년대 이후 한국 정부와의 비공개 계약 목록을 검토합니다.\n\n안보 통신망, 검역 시설, 군 보급 관련 계약이 적혀 있습니다. 세부 계약 자료도 첨부돼 있습니다.',en:'I review DG’s index of confidential security and health contracts with the Korean government dating back to the 1960s.\n\nThey include communications, quarantine and military logistics. The detailed contracts are attached.'},
    'MD-01':{staff:['haeun'],ko:'외교부를 경유한 메리디언 BioAsset 측 연락입니다. 국내 활동 허가를 받지 못한 부문이 봉쇄선 외측 관측 자료의 교환을 제안했습니다.\n\n자료 목록과 관측 경로를 회신으로 요청할 수 있습니다.',en:'Meridian’s BioAsset division contacts us via the Foreign Ministry. It has no domestic operating authorization and proposes an exchange of observations from outside the perimeter.\n\nWe can ask for the data index and observation sources.'},
    'MD-03':{staff:['doyun','jaehyuk'],ko:'메리디언이 비무장 관측 인력 네 명의 봉쇄 구역 임시 출입을 요청했습니다.\n\n출입 서류에 BioAsset 부문의 국내 활동 허가는 첨부되지 않았습니다. 인력의 진입을 반려하거나 보류한 상태로 기존 자료 교환을 계속할 수 있습니다.',en:'Meridian requests temporary entry to the containment zone for four unarmed observers.\n\nThe request includes no domestic operating clearance for BioAsset. We can reject the request or defer it and maintain the existing data contact.'},
    'SUP-DM-02':{staff:['jaehyuk'],ko:'봉쇄선 통신 중계기 두 기의 오류가 누적됐습니다.\n\nDG에서 호환 모듈을 제공하겠다고 합니다. 해당 통신이 DG망을 거치는 조건입니다. 메리디언은 기존 망과 별도로 쓸 수 있는 위성 단말기를 임대할 수 있다고 합니다.',en:'Two perimeter repeaters are accumulating faults.\n\nDG offers compatible modules on the condition that traffic pass through its network. Meridian offers to lease satellite terminals that can operate separately from our existing network.'},
    'SUP-DM-03':{staff:['doyun'],ko:'경계 인원의 휴식 시간을 확보하기 어렵다는 보고가 올라왔습니다.\n\nDG는 경비 여섯 명을 파견하는 대신 일부 지시 권한을 요구합니다. 메리디언은 무장 PMC 대원 네 명을 제안했으나 국내 활동 허가를 확인해야 합니다.',en:'The duty roster shows that the watch cannot get adequate rest.\n\nDG offers six guards if it retains some authority over them. Meridian offers four armed contractors, whose domestic clearance must be addressed.'},
    'CA23-DV-01':{staff:['haeun','jaehyuk'],ko:'DG의 장비 패치를 적용하면 다음 달 예상되는 통신 효율 저하를 막을 수 있다는 기술 검토가 있습니다.\n\n패치 적용 조건에는 DG망 이용이 명시돼 있습니다. 별도 격리 환경에서 운용할지, 기존 통신 장비에 그대로 적용할지 정해야 합니다.',en:'A technical review says DG’s patch could prevent the expected loss of comms efficiency next month.\n\nIts terms require use of DG’s network. I need to decide whether to run it in an isolated environment or apply it to the current equipment.'},
    'CA23-DV-02':{staff:['sejin','doyun'],ko:'의무실의 임상 검토 의견과 보안 검토 의견이 함께 올라왔습니다.\n\n메리디언 관측 자료 및 임상 연구 자료를 받으면 억제제 투약 기준을 개선할 수 있습니다. 대신 환자 기록을 제공해야 하므로 회신 항목을 정할 필요가 있습니다.',en:'The clinical assessment and security review arrive together.\n\nMeridian’s clinical data could improve the suppressant protocol. In return it requests treatment records, whose permitted scope must be defined.'},
    'CA23-DV-03':{staff:['doyun','jaehyuk'],ko:'보안 검토서에 야간 순찰로의 사진이 첨부돼 있습니다. 외부에 알려지면 교대 시간을 유추할 수 있다는 지적입니다.\n\n자료 제공 항목과 외부 인력이 현장에서 기록할 수 있는 범위를 정해야 합니다.',en:'A security review includes photographs of the night patrol routes and warns that they could expose the shift schedule.\n\nThe branch must decide which records may be shared and what outside personnel may record.'},
    'CA23-DV-04':{staff:['sejin','haeun'],ko:'DG 바이오 연구부가 한국 변종 억제제 임상에 사용할 초기 감염 환자의 검체를 요청했습니다.\n\n의료 검토서에는 임상의 필요성이, 보안 검토서에는 외부로 반출된 검체를 회수하기 어렵다는 점이 적혀 있습니다.',en:'DG’s bio research division requests early-stage patient specimens for a trial of its Korean-variant suppressant.\n\nThe medical review explains the need for the trial. The security review warns that externally supplied specimens may be difficult to retrieve.'},
    'CH-DG-04-L-2':{staff:['haeun','jaehyuk'],ko:'DG 계약 자료에 암호화된 1998년, 2009년, 2018년 안보·보건 정책 회의록이 첨부돼 있습니다.\n\n공개 회의록에서는 익명으로 처리된 참석자들의 이름이 부록에 남아 있습니다.',en:'Encrypted minutes from security and health policy meetings in 1998, 2009 and 2018 are attached to DG’s contract file.\n\nThe appendix includes names left anonymous in the public versions.'},
    'CH-MD-03-L-2':{staff:['jaehyuk'],ko:'메리디언이 관측 인력 요청에 대한 답신을 받고 통화 녹취 발췌본을 보내왔습니다.\n\n녹음에는 “강원지부 지휘관은 협력적이지 않다”는 말이 담겨 있습니다. 메리디언은 DG 임원의 발언이라고 주장합니다. 통화 상대와 원본은 확인되지 않았습니다.',en:'Meridian acknowledges the response to its request for observers and sends an audio excerpt.\n\nIt contains the words “The commander in Gangwon isn’t cooperative.” Meridian attributes the voice to a DG executive. The other caller and original recording remain unverified.'},
    'CH-SUP-DG-1-R-2':{staff:['haeun'],ko:'DG의 보급 관련 문서에 출고 장부가 묶여 있습니다.\n\n지부와 같은 시기에 같은 수량을 배정받은 다른 일곱 수신처가 적혀 있습니다. 그중 세 곳은 시설 코드만 남아 있습니다.',en:'A dispatch ledger is included with DG’s supply paperwork.\n\nIt lists seven other recipients allocated identical quantities at the same time as our branch. Three have only facility codes.'},
    'CH-DG-WARN-R-1':{staff:['haeun','jaehyuk'],ko:'DG 대외협력실에서 내부 감사를 위해 지부 운영 자료를 열람하게 해 달라는 요청이 왔습니다.\n\n지부에 대한 DG의 감사 권한은 확인되지 않았습니다. 미협조 시 다음 공급 계약의 단가를 재산정한다는 조건이 붙어 있습니다.',en:'DG’s External Affairs office requests branch records for an internal audit.\n\nIts authority to audit the branch is unconfirmed. The request states that supply pricing will be recalculated if we decline.'},
    'CH-MD-04-R-1':{staff:['haeun','jaehyuk'],ko:'메리디언은 지부가 필요할 때 위성 관측을 한 차례 제공하겠다고 합니다. 이번 지원에는 비용을 청구하지 않는다는 제안입니다.\n\n지원을 받으려면 연락을 유지해야 합니다. 추후 메리디언의 협조 요청에 어떻게 대응할지도 고려해야 합니다.',en:'Meridian offers one satellite observation whenever the branch requires it, at no charge for this occasion.\n\nThe offer requires an open contact. Future requests for cooperation will need consideration.'},
    'CH-DG-WARN-R-2':{staff:['haeun','doyun'],ko:'DG의 물자 출고 예정일이 18일 미뤄졌습니다. 운영 자료 감사 요구도 들어왔습니다.\n\n감사독립위원회가 공급 지연과 감사 요구에 대한 공식 점검을 제안합니다. 이후 지부 운영 자료도 정기 검토받는다는 조건입니다.',en:'DG’s shipment date has been pushed back by eighteen days, with an audit request for branch records.\n\nThe Independent Audit Committee offers a formal review of both matters, provided it may regularly review branch operating records afterward.'}
  };
  function card(id,logs,en,cooldowns,readOrders,original){
    if(!reports[id]&&!externalMessages[id])return null;
    logs=logs||[];
    cooldowns=cooldowns||{};
    function has(log){return logs.indexOf(log)>=0}
    function visited(cardId){return !!cooldowns[cardId]}
    var entries=null;
    function decision(cardId){
      if(!entries)entries=readOrders?readOrders()||[]:[];
      for(var i=entries.length-1;i>=0;i--){
        var entry=entries[i];
        if(entry&&entry.t==='card'&&entry.id===cardId&&(entry.d==='left'||entry.d==='right'))return entry.d;
      }
      return null;
    }
    function chose(cardId,dir){return decision(cardId)===dir}
    function copy(ko,english,voice){
      return {msg:en?english:ko,voice:voice||null};
    }
    function before(ko,english){
      return copy(ko+'\n\n'+original,english+'\n\n'+original,externalMessages[id]?'jungchul':null);
    }
    function opening(ko,english){
      var start=original.indexOf('\n\n');
      var rest=start>=0?original.slice(start):'';
      return {msg:(en?english:ko)+rest,voice:externalMessages[id]?'jungchul':null};
    }
    function supply(cardId,side){
      var log=side==='left'?'LOG-SUPPLY-MD':'LOG-SUPPLY-DG';
      if(!has(log))return false;
      var picked=decision(cardId);
      if(picked)return picked===side;
      // Older saves may have the card date but no journal entry.
      var visitedSupply=['SUP-DM-01','SUP-DM-02','SUP-DM-03'].filter(visited);
      return visitedSupply.length===1&&visitedSupply[0]===cardId;
    }
    var memo=reports[id];
    if(memo&&memo.staff.some(function(key){return isOfficerAbsent(key,logs)})){
      return copy(memo.ko,memo.en,'jungchul');
    }
    switch(id){
      case 'DG-01':
        if(has('LOG-SUPPLY-DG')||has('LOG-DG-VS-MD'))return opening(
          '이전에 협조 건으로 연락했던 대가 인더스트리(DG) 대외협력실에서 별도 보급 연락처를 제안해 옵니다.',
          'DG’s External Affairs office, which contacted us about cooperation earlier, offers a separate supply contact.');
        break;
      case 'MD-01':
        if(has('LOG-DG-VS-MD'))return opening(
          '지부 봉쇄 자료의 접근을 제한한 뒤 외교부를 통해 메리디언 BioAsset 부문의 연락이 들어옵니다.',
          'After we restricted access to containment records, Meridian’s BioAsset division contacts us through the Foreign Ministry.');
        if(has('LOG-SUPPLY-MD'))return opening(
          '앞서 지원을 받았던 메리디언에서 이번에는 BioAsset 부문의 연락을 외교부를 통해 보냅니다.',
          'Following the earlier support arrangement, Meridian’s BioAsset division contacts us through the Foreign Ministry.');
        break;
      case 'DG-03':
        if(visited('DG-02')&&!has('LOG-DG-DEAL'))return opening(
          '센서 교체 제안을 거절한 뒤 DG 임원에게서 화상 면담 요청이 들어옵니다.',
          'After we declined the sensor replacement, a DG executive requests a video call.');
        break;
      case 'DG-04':
        if(chose('DG-02','left')||(visited('DG-02')&&!visited('DG-03')))return opening(
          '센서 교체에 합의한 뒤 DG에서 한국 정부와의 비공개 계약 자료를 보내옵니다.',
          'After the sensor agreement, DG sends a file of its confidential government contracts.');
        if(chose('DG-03','left')||(visited('DG-03')&&!visited('DG-02')))return opening(
          '물자 우선 배정에 합의한 뒤 DG에서 한국 정부와 맺어 온 비공개 계약 자료를 보내옵니다.',
          'After our priority-supply agreement, DG sends a file of its confidential government contracts.');
        break;
      case 'MD-03':
        if(supply('SUP-DM-03','left'))return copy(
          '메리디언에서 앞서 수용한 경계 인력과 별도로 비무장 관측 인력 네 명의 출입을 요청합니다.\n\n강도윤: “경계 지원에 합의한 인원과는 다릅니다. 이번엔 BioAsset 부문 사람들을 들이겠다는 얘기인데, 그쪽은 국내 활동 허가를 받지 못했습니다.”\n\n임재혁: “출입 문제는 정부 허가를 기다리게 하고, 위성 자료는 계속 받을 수 있습니다.”',
          'Meridian requests entry for four unarmed observers in addition to the security personnel we already accepted.\n\nKang Do-yun: “These are separate from the guards we agreed to take. They want to bring BioAsset observers inside, but that division has no domestic operating clearance.”\n\nLim Jae-hyeok: “We can wait for government clearance on personnel and continue the satellite exchange.”');
        break;
      case 'MD-04':
        if(has('LOG-MD-INTEL')&&!has('LOG-DG-DEAL'))return opening(
          '메리디언 관측 자료를 받은 사실을 알고 있는 듯 DG에서 자료 제공 중단을 요구해 옵니다. 같은 시간대에 메리디언의 연락도 들어옵니다.',
          'DG appears to know we received the Meridian observations and asks us to stop sharing data. Meridian contacts us around the same time.');
        if(has('LOG-DG-DEAL')&&!has('LOG-MD-INTEL'))return opening(
          'DG와 협력하기로 한 뒤 두 업체에서 차례로 연락이 들어옵니다.',
          'After our agreement with DG, messages arrive from both companies.');
        break;
      case 'SUP-DM-01':
      case 'SUP-DM-02':
      case 'SUP-DM-03':
        if(has('LOG-DG-VS-MD'))return before(
          '봉쇄 자료 접근을 제한한 뒤 메리디언이 별도의 지원 조건서를 보냈습니다.',
          'After access to containment records was restricted, Meridian submitted a separate support proposal.');
        if(id==='SUP-DM-03'&&(visited('MD-03')||has('LOG-MD-REJECT')))return before(
          '앞서 관측 인력의 출입을 승인하지 않았습니다. 메리디언이 이번에는 경계 인력을 제안했습니다.',
          'We withheld clearance for Meridian’s observers. This is a separate offer of security personnel.');
        if(id==='SUP-DM-02'&&(visited('CA23-DV-01')||has('LOG-DV-01-MED')))return before(
          '통신 패치만으로 해결할 수 없는 장비 문제가 남아 있습니다.',
          'The communications patch is in service, but the aging repeaters still need attention.');
        if(visited('MD-01')&&!has('LOG-MD-CONTACT'))return before(
          '메리디언은 비공식 연락이 차단된 뒤 정식 접수 절차를 밟아 지원 제안서를 보냈습니다.',
          'After the unofficial contact was blocked, Meridian filed a support proposal through regular channels.');
        break;
      case 'CA23-DV-03':
        if(supply('SUP-DM-03','left'))return copy(
          '강도윤이 야간 순찰조의 보고를 들고 옵니다.\n\n“지원 인력으로 받아들인 메리디언 PMC 두 명이 순찰조 동선을 촬영했습니다. 교대 장소까지 찍혀 있습니다.”\n\n임재혁: “촬영 자체를 막으면 그 인원들이 가져올 현장 정보도 줄어듭니다. 자료를 반출하기 전에 확인하는 절차를 두면 어떻겠습니까?”',
          'Kang Do-yun brings a report from the night patrol.\n\n“Two of the Meridian contractors we accepted photographed our route, including the shift-change point.”\n\nLim Jae-hyeok: “If we forbid photography, we lose some field information from those contractors. What if we check the images before anything leaves the branch?”');
        break;
      case 'CA23-DV-04':
        if(has('LOG-DG-DEAL')&&chose('DG-02','left'))return opening(
          '센서 관측 기록을 요청했던 DG에서 이번에는 초기 감염 환자의 검체를 요청합니다. 한국 변종에 맞춘 억제제 임상에 쓸 예정입니다.',
          'DG, which requested sensor readings in the earlier deal, now asks for early-stage patient specimens for its Korean-variant suppressant trial.');
        break;
      case 'CH-MD-03-L-2':
        if(has('LOG-DG-VS-MD'))return opening(
          '메리디언은 봉쇄 자료 접근을 제한한다는 통보를 받은 뒤에도 관측 인력 관련 답신과 녹취 발췌본을 보내왔습니다.',
          'After we restricted access to containment records, Meridian sends a reply about its observers along with an audio excerpt.');
        break;
      case 'CH-SUP-DG-1-R-2':
        if(supply('SUP-DM-01','right'))return copy(
          'DG 의약품의 납품 서류에 다른 출고 장부 한 장이 섞여 있습니다.\n\n서하은: “저희와 같은 날짜에 같은 수량의 제제를 다른 일곱 곳으로 보냈습니다. 이 세 곳은 시설 코드만 적혀 있네요. 사본을 남겨 확인해 보겠습니다.”',
          'A dispatch ledger is mixed in with the DG medicine delivery papers.\n\nSeo Hae-eun: “The same quantity went to seven other sites on the same date. These three have only facility codes. I can retain a copy for checking.”');
        if(supply('SUP-DM-02','right'))return copy(
          'DG 중계기 모듈의 출고 서류에 다른 시설의 물량까지 나와 있습니다.\n\n서하은: “같은 모듈이 같은 날짜에 다른 일곱 곳에도 배정됐습니다. 이 중 세 곳은 이름도 주소도 없네요. 시설 코드를 대조해 볼까요?”',
          'The DG repeater-module paperwork also lists allocations to other facilities.\n\nSeo Hae-eun: “The same modules were assigned to seven other sites on the same date. Three have neither names nor addresses. Shall I check their codes?”');
        if(supply('SUP-DM-03','right'))return copy(
          'DG 경비 인력의 배치 서류에 별도의 물자 출고 장부가 첨부돼 있습니다.\n\n서하은: “저희 지부와 같은 시기에 일곱 곳에도 동일한 물자가 배정됐습니다. 셋은 시설 코드만 나옵니다. 어디에 있는 시설인지 알아보겠습니다.”',
          'A supply dispatch ledger is attached to the DG guard assignment papers.\n\nSeo Hae-eun: “Seven other sites were allocated the same supplies at the same time. Three have only facility codes. I can try to identify them.”');
        break;
      case 'CH-MD-04-R-1':
        if(visited('CH-DG-WARN-R-1')&&!has('LOG-AUDIT-COMPLY'))return opening(
          'DG의 감사 요청을 거절했다는 소식이 메리디언에도 전해졌는지, 위성 관측을 지원하겠다는 연락이 들어옵니다.',
          'Meridian appears to have heard that we refused DG’s audit request and now offers satellite coverage.');
        if(visited('MD-04')&&!has('LOG-DG-VS-MD'))return opening(
          '양측의 협조 요청을 받아들이지 않은 뒤 메리디언에서 위성 관측만 지원하겠다는 제안이 들어옵니다.',
          'After we declined both companies’ additional terms, Meridian returns with an offer of satellite coverage.');
        break;
      case 'CH-MD-04-R-2':
        if(has('LOG-DG-LEDGER'))return copy(
          '메리디언에서 DG 사설 통신망의 해독 자료 일부를 보냅니다.\n\n“지난 6개월 동안 해독해 온 자료입니다. 한국 정부에도 공개되지 않은 망으로 보고 있습니다.”\n\n첨부된 명칭 가운데 낯익은 것이 있습니다. 출고 장부에서 봤던 ‘KEEPER’입니다. 메리디언은 봉쇄 관련 정보의 외부 공개를 통제하는 조직으로 추정하고 있습니다.',
          'Meridian sends an excerpt from their decoded DG network records.\n\n“We have been decoding these for six months. We believe the network is undisclosed to the Korean government.”\n\nOne designation is familiar: “KEEPER,” from the dispatch ledger. Meridian suspects it controls the release of containment information.','jungchul');
        if(has('LOG-MD-BACKCHANNEL'))return opening(
          '위성 지원용으로 남겨 둔 연락처를 통해 메리디언이 암호화된 자료 목록을 보내왔습니다.',
          'Meridian sends an index of encrypted material through the satellite-support contact.');
        break;
      case 'CH-DG-WARN-R-2':
        if(visited('CH-DG-WARN-R-1')&&!has('LOG-AUDIT-COMPLY'))return copy(
          'DG의 감사 자료 요청을 거절한 뒤 물자 출고일이 18일 미뤄졌습니다. ‘공정 점검’이 이유입니다. 언론에는 지부 운영을 문제 삼는 익명 보도가 나옵니다.\n\n감사독립위원회에서 연락이 옵니다.\n\n“위원회에 정식 점검을 의뢰하시면 DG의 감사 요구와 공급 지연을 조사하겠습니다. 이후 지부 운영 자료도 정기 검토 대상이 됩니다.”\n\n서하은: “열람 범위는 위원회와도 정해야 합니다.”\n\n강도윤: “지휘관님, 보급이 더 늦어지면 다음 교대조부터 문제가 생깁니다.”',
          'After we refused DG’s audit request, it postponed the shipment by eighteen days for a “process inspection.” Reports questioning our operations appear in the press.\n\nThe Independent Audit Committee contacts us.\n\n“If you request a formal review, we will investigate DG’s audit demand and the supply delay. The branch will be subject to regular review of operating records afterward.”\n\nSeo Hae-eun: “We will have to define the committee’s access too.”\n\nKang Do-yun: “Commander, the next shift will be short of supplies if deliveries slip any further.”');
        break;
      case 'A4-SUPPORT-DG-01':
        if(has('LOG-AUDIT-ALLY'))return opening(
          '감사독립위원회에 점검을 요청한 상태에서 DG가 긴급 물자 지원을 제안해 옵니다.',
          'With the committee review pending, DG offers emergency supplies.');
        break;
      case 'A4-SUPPORT-MD-01':
        if(has('LOG-DG-VS-MD'))return opening(
          '지부의 자료 접근 제한 이후에도 메리디언이 북동쪽 봉쇄선 관측 자료 목록을 보냅니다.',
          'After our access restriction, Meridian sends an index of northeast perimeter observations.');
        if(has('LOG-MD-BACKCHANNEL'))return opening(
          '이전에 확보한 위성 지원 연락처로 메리디언의 북동쪽 봉쇄선 관측 자료 목록이 도착합니다.',
          'An index of northeast perimeter observations arrives through the satellite-support contact.');
        break;
    }
    return externalMessages[id]?{voice:'jungchul'}:null;
  }
  return {card:card};
})();
