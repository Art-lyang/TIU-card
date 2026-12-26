// data-cards-14.js — Act 3 보강 카드 (C-233 ~ C-247)
// 후반부 콘텐츠 밀도 강화: 일상 운영, 외부 압박, OBSERVER, 프로메테우스, 사기 관리

var CARDS_ACT3 = [

  // ═══ Act 3: 기지 일상 — 위기 속 일상 ═══

  { id: "C-233", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "하", bg: "base",
    msg: "야간 교대 중 요원 2명이 말다툼을 벌였습니다. 수면 부족과 긴장이 원인입니다.\n\n강도윤: \"사기가 바닥입니다. 처벌보다는 환기가 필요합니다.\"\n\n서하은: \"하지만 규율이 무너지면 통제를 잃습니다.\"",
    left: { label: "면담 후 경고 — 규율 유지", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 },
    right: { label: "하루 휴식 부여 — 환기 우선", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 } },

  { id: "C-234", act: [3], priority: "하", bg: "base",
    msg: "식수 정화 필터 교체 시기가 지났습니다. 예비분은 1개 남았습니다.\n\n윤세진: \"정화율이 떨어지면 장기적으로 건강에 영향이 갑니다.\"\n\n임재혁: \"제가 기존 필터를 분해해서 세척하면 2주 정도는 더 쓸 수 있습니다.\"",
    left: { label: "예비 필터 교체", fx: { c: 0, r: -1, t: 0, o: 0 }, g: 0 },
    right: { label: "세척해서 연장 사용", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-235", act: [3], priority: "하", bg: "base",
    msg: "새벽에 기지 주변에서 야생 동물 울음소리가 들렸습니다. 최근 몇 주간 처음입니다.\n\n윤세진: \"동물이 돌아왔다는 건... 이 구역의 EV-Σ 농도가 떨어졌다는 의미일 수 있어요.\"\n\n강도윤: \"아니면 뭔가에 쫓기고 있는 겁니다.\"",
    left: { label: "환경 샘플 채취 지시", fx: { c: 0, r: -1, t: 0, o: 0 }, g: 0 },
    right: { label: "경계 강화 — 이상 징후로 간주", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 } },

  // ═══ Act 3: 외부 압박 — 고립 속 연결 ═══

  { id: "C-236", introLogs:["LOG-INTRO-SH","LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"conspiracy", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "comms",
    msg: "특재사 정보·감시단에서 군사망에 무단 접속한 경로를 추적 중이다. 우리 쪽을 거쳐 간 흔적이 있으면 접속 시각을 보내 달라고 한다.\n\n임재혁 “지금 보내면 다른 시설 기록하고 바로 맞춰 볼 수 있답니다. 다만 주소를 가려도 접속 시각만 보면 우리 교대 시간이 드러납니다.”",
    left: { label: "주소는 가리고 시각과 경유 기록만 보내.", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 , resultMsg:"접속 시각과 확인된 경유 기록을 특재사 공식 연락선에 제출하도록 했다." },
    right: { label: "원본은 내게 줘. 우리 쪽부터 확인하지.", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 , resultMsg:"원본을 지휘관실에 보존하고 지부를 경유했는지 내부에서 먼저 확인하도록 했다." } },

  { id: "C-237", introLogs:["LOG-INTRO-SH","LOG-INTRO-KD"], choiceEdition:"late-orders-537", flow:"threat", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "comms",
    msg: "인접 격리시설에서 구조 지원 요청이 들어왔다. 봉쇄선 일부가 무너졌고 부상자 셋을 옮겨야 한다는 보고다.\n\n강도윤 “왕복에 여덟 시간 걸립니다. 지원조를 빼면 우리 외곽 교대가 비게 됩니다.”",
    left: { label: "소규모 지원조를 편성해 부상자 인계를 도와.", fx: { c: -1, r: -1, t: 1, o: 0 }, g: 0 , resultMsg:"부상자 인계에 필요한 소규모 지원조를 편성하도록 했다." },
    right: { label: "지부 방어 인원은 유지하고 특재사에 대신 출동을 요청해.", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 , resultMsg:"외곽 교대는 유지하고 해당 시설의 구조 요청을 특재사 연락선에 전달했다." } },

  { id: "C-238", introLogs:["LOG-INTRO-SH","LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"conspiracy", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "comms",
    msg: "임재혁이 수신 중 겹쳐 들어온 교신을 들려준다.\n\n“…ARES Pacific Command… containment failure in Sector 7…”\n\n“발신지는 아직 검증하지 못했습니다. 녹취를 보관하면 특재사 대외 연락선에서 확인할 수 있습니다. 다만 우리 수신 경로도 함께 남습니다.”",
    left: { label: "녹취와 수신 시각을 별도 보관해.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 , resultMsg:"출처 미확인 교신의 녹취와 수신 시각을 제한 자료로 보관했다." },
    right: { label: "업무 기록에는 주파수 이상만 남기고 음성은 지워.", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 , resultMsg:"음성 수집본은 삭제하고 주파수 중복 현상만 정비 일지에 남겼다." } },

  // ═══ Act 3: OBSERVER 미스터리 ═══

  { id: "C-239", choiceEdition:"late-orders-537", flow:"conspiracy", act: [3], priority: "상", bg: "oracle",
    cond: function(s,g,logs){ return logs.indexOf("LOG-012")>=0 },
    msg: "당직 단말기에 등록되지 않은 문구가 잠깐 나타났다.\n\n[TRUST EVALUATION: PASSED]\n[OBSERVER NOTE: CONTINUE MONITORING]\n\n임재혁 “운영 항목 검색에선 나오지 않습니다. 예비 단말기로 같은 출력을 재현해 볼 수는 있어요. 지금 화면을 보존하는 방법도 있습니다.”",
    left: { label: "예비 단말기에서 출력 조건을 재현해 봐.", fx: { c: 0, r: -1, t: 1, o: -2 }, g: -3, log: "LOG-OBSERVER-INTRO" , resultMsg:"예비 단말기를 격리한 뒤 같은 출력이 나타나는지 확인하도록 했다." },
    right: { label: "화면과 발생 시각만 보존하고 단말기는 건드리지 마.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0, log: "LOG-OBSERVER-INTRO" , resultMsg:"등록되지 않은 문구와 발생 시각을 보존하고 추가 접근을 막았다." } },

  { id: "C-240", choiceEdition:"late-orders-537", flow:"climax", act: [3], priority: "상", bg: "oracle",
    cond: function(s,g,logs){ return logs.indexOf("LOG-012")>=0 && logs.indexOf("LOG-OBSERVER-INTRO")>=0 },
    msg: "임재혁이 미등록 출력에서 분리한 문구를 가져왔다.\n\n[DO NOT TRUST THE FINAL PROTOCOL.]\n[72 HOURS IS NOT A COUNTDOWN.]\n[IT IS A TRANSFER.]\n\n“전송을 얘기하는 것 같지만 발신자도, 실제 대상도 모릅니다. 대체 회선을 준비하면 필요할 때 연결을 끊을 수 있습니다.”",
    left: { label: "대체 회선을 준비하고 차단 절차를 점검해.", fx: { c: -1, r: -1, t: 2, o: -3 }, g: -5 , resultMsg:"비상 통제를 유지할 대체 회선과 차단 절차를 준비하도록 했다." },
    right: { label: "현재 회선은 유지하되 예고 시각의 트래픽을 감시해.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -1 , resultMsg:"운영 회선은 유지하고 해당 시간의 트래픽 기록을 집중 확인하도록 했다." } },

  // ═══ Act 3: 프로메테우스 접촉 ═══

  { id: "C-241", introLogs:["LOG-INTRO-SH","LOG-INTRO-KD"], choiceEdition:"late-orders-537", flow:"threat", act: [3], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return (logs.includes("LOG-016")) && logs.indexOf('LOG-050')<0 },
    msg: "외곽 감시 영상에서 무장 인물이 카메라를 향해 손을 들었다. 강도윤은 접촉 신호일 가능성에 대비해 대기조를 편성했다.\n\n“신원을 확인하려면 외곽 인계 지점을 열어야 합니다. 응답하지 않으면 접근 시도는 막을 수 있습니다.”",
    left: { label: "외곽 인계 지점에서 신원 확인만 진행해.", fx: { c: -1, r: 0, t: 1, o: -3 }, g: -4 , resultMsg:"외곽 인계 지점을 한정해 접촉과 신원 확인을 허가했다." },
    right: { label: "접근하지 못하도록 경계하고 응답하지 마.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 , resultMsg:"경계조에 접촉을 피하고 미확인 인원의 접근을 통제하도록 지시했다." } },

  { id: "C-242", introLogs:["LOG-INTRO-SH","LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"conspiracy", act: [3], priority: "중", bg: "restricted",
    cond: function(s,g,logs){ return (logs.includes("LOG-016")) && logs.indexOf('LOG-050')<0 },
    msg: "외곽에 놓인 방수 케이스에서 저장장치와 메모가 나왔다. ‘지부 기록과 대조해 보십시오. — P’\n\n임재혁 “발신자를 확인하진 못했습니다. 연결이 끊긴 분석용 단말이라면 내용을 확인할 수 있습니다. 폐기하면 침입 기회는 막겠지만 자료도 사라집니다.”",
    left: { label: "격리 단말에서 파일 목록부터 확인해.", fx: { c: 0, r: -1, t: 1, o: -2 }, g: -3 , resultMsg:"격리된 분석 장비에서 파일 목록과 위험 여부부터 확인하도록 했다." },
    right: { label: "저장장치는 연결하지 말고 폐기해.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 , resultMsg:"저장장치를 어떤 단말에도 연결하지 않고 폐기하도록 했다." } },

  // ═══ Act 3: 봉쇄선 위기 ═══

  { id: "C-243", act: [3], priority: "상", bg: "forest",
    msg: "봉쇄선 남측에서 대규모 이변체 이동이 감지됩니다. 예상 도달 시간: 6시간.\n\n강도윤: \"정면 대응은 무리입니다. 유인해서 분산시키는 수밖에 없습니다.\"\n\n윤세진: \"제가 확보한 포자 샘플로 유인제를 만들 수 있어요. 하지만 시간이 빠듯합니다.\"",
    left: { label: "유인제 제작 — 과학적 대응", fx: { c: 0, r: -2, t: 1, o: 0 }, g: 0 },
    right: { label: "방어 진지 구축 — 전통적 대응", fx: { c: -1, r: -1, t: 0, o: 0 }, g: 0 } },

  { id: "C-244", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "forest",
    msg: "순찰 중 봉쇄선 철조망 일부가 내부에서 절단된 흔적이 발견되었습니다.\n\n강도윤: \"외부 침입이 아닙니다. 안에서 밖으로 나간 겁니다.\"\n\n서하은: \"...누군가 기지에서 이탈했다는 뜻입니까?\"",
    left: { label: "인원 점호 — 이탈자 확인", fx: { c: 0, r: 0, t: -1, o: 0 }, g: 0 },
    right: { label: "절단 구간 복구 우선", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0 } },

  // ═══ Act 3: 사기/인간적 순간 ═══

  { id: "C-245", introLogs:["LOG-INTRO-SH","LOG-INTRO-YS","LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"ops", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 && logs.indexOf('LOG-SEJIN-DEAD')<0 }, act: [3], priority: "하", bg: "base",
    msg: "연구실 교대 기록상 윤세진이 연속 근무 중이다. 의무실에서도 의료 책임자의 확인을 기다리고 있다.\n\n서하은 “연구팀에 현재 절차를 인계하면 윤 박사도 쉬고 진료 요청을 검토할 수 있습니다. 지금 실험을 끝낼 시간을 주는 방법도 있습니다.”",
    left: { label: "윤 박사에게 현재 단계 인계하고 휴식하도록 해.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 , resultMsg:"실험 절차를 교대 인력에 인계하고 윤세진에게 휴식 시간을 확보하도록 했다." },
    right: { label: "교대 연구원과 식사를 보내고 이번 단계까지만 진행해.", fx: { c: 0, r: -1, t: 0, o: 0 }, g: 0 , resultMsg:"지원 연구원과 식사를 보내고 현재 시험 단계까지만 마치도록 했다." } },

  { id: "C-246", choiceEdition:"late-orders-537", flow:"conspiracy", act: [3], priority: "하", bg: "base",
    msg: "식당에서 교대 후 모인 대원들이 잠시 이야기를 나누고 있다. 외곽 상황을 묻거나 못다 한 말을 건네는 사람이 있다.\n\nORACLE은 집합 인원이 많다며 해산을 권고했다. 강도윤은 휴식 중인 조만 남겨 두면 근무에는 지장이 없다고 보고했다.",
    left: { label: "비번 인원은 더 쉬게 하고 근무조만 복귀시켜.", fx: { c: 0, r: 0, t: 2, o: -1 }, g: -1 , resultMsg:"휴식 중인 대원의 시간을 보장하고 근무조만 복귀하도록 했다." },
    right: { label: "상황 브리핑이 끝나는 대로 각 조를 복귀시켜.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 1 , resultMsg:"짧은 상황 브리핑 뒤 각 조를 정해진 근무 위치로 돌려보냈다." } },

  { id: "C-247", choiceEdition:"late-orders-537", flow:"conspiracy", cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 }, act: [3], priority: "중", bg: "comms",
    msg: "서하은이 남은 근무조와 비상 대피 인원표를 놓고 보고한다.\n\n“지휘관님, 상황이 더 나빠질 경우 각 부서가 누구를 우선할지 정해 두고 싶습니다. 끝까지 버티라고 할 수도 있지만, 언제 인원을 빼야 하는지도 알려 줘야 합니다.”",
    left: { label: "인원 안전을 우선하고 철수 기준을 정해 둬.", fx: { c: 0, r: 0, t: 2, o: 0 }, g: 0 , resultMsg:"부상자와 대피가 필요한 인원을 우선하는 철수 기준을 마련하도록 했다." },
    right: { label: "임무는 유지하되 각 부서의 철수 판단도 기록하게 해.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: 0 , resultMsg:"현재 임무를 유지하되 각 부서가 판단한 철수 기준을 따로 기록하도록 했다." } },

];

// CARDS 배열에 합류
if(typeof CARDS !== 'undefined') CARDS = CARDS.concat(CARDS_ACT3);
