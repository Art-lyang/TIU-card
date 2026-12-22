// data-cards-act4-ext.js — Act 4 일반 카드 (루트 무관, 태그 기반 반복 출현)
// 데일리 필러 / 인물 관계 / 봉쇄 위기 / 외부 / ORACLE 분기 총 20장
// 분리 이유: data-cards-act4.js 200줄 룰 유지

var CARDS_ACT4_EXT = [

  // ─── 데일리 필러 (endgame-daily) × 6 ───
  { id:"CA4-FL-01", act:[4], tag:"endgame-daily", priority:"하",
    msg:"종결기 식량 재고 점검 보고.\n\n\"배급 주기를 조정하지 않으면 일주일 이내 부족합니다.\"\n\n현장 요원 사기에 직접 영향을 미칩니다.",
    left:{ label:"배급제 강화", fx:{c:0,r:2,t:-1,o:0}, g:-1 },
    right:{ label:"외부 보급 요청", fx:{c:0,r:2,t:0,o:-1}, g:-1 } },

  { id:"CA4-FL-02", act:[4], tag:"endgame-daily", priority:"하",
    msg:"외곽 순찰조 복귀 보고.\n\n\"이상 징후는 없었습니다. 다만 봉쇄선 바깥이 — 너무 조용합니다.\"\n\n평온인지, 폭풍 전인지.",
    left:{ label:"경계 태세 유지", fx:{c:2,r:-1,t:0,o:0}, g:-1 },
    right:{ label:"정찰 범위 축소", fx:{c:-1,r:1,t:-1,o:1}, g:1 } },

  { id:"CA4-FL-03", act:[4], tag:"endgame-daily", priority:"하",
    msg:"통신 장비 자가진단 — 오류 3건 감지.\n\n임재혁: \"외부 간섭 패턴입니다. 물리적 고장은 아닙니다.\"\n\n누군가 청취하고 있을 수도.",
    left:{ label:"즉시 암호 키 교체", fx:{c:0,r:-1,t:-1,o:2}, g:2 },
    right:{ label:"역추적 시도", fx:{c:0,r:-1,t:1,o:-1}, g:-2 } },

  { id:"CA4-FL-04", act:[4], tag:"endgame-daily", priority:"하",
    msg:"발전기 2호 출력 저하.\n\n\"부품이 닳고 있습니다. 교체부가 없습니다. 우리는 더 이상 보급받지 못합니다.\"\n\n절약할지, 여유를 쓸지.",
    left:{ label:"비필수 구역 절전", fx:{c:-1,r:1,t:-1,o:0}, g:-1 },
    right:{ label:"연료 예비분 투입", fx:{c:0,r:-2,t:1,o:0}, g:1 } },

  { id:"CA4-FL-05", act:[4], tag:"endgame-daily", priority:"하",
    msg:"의무실 보고.\n\n윤세진: \"장기 스트레스 반응이 임계치입니다. 요원 4명에게 진정제가 필요합니다. 재고는 5회분뿐입니다.\"\n\n처방할지, 아낄지.",
    left:{ label:"처방한다", fx:{c:0,r:-1,t:2,o:0}, g:0 },
    right:{ label:"대체 요법으로", fx:{c:0,r:1,t:-2,o:0}, g:1 } },

  { id:"CA4-FL-06", act:[4], tag:"endgame-daily", priority:"하",
    cond:function(s,g,logs){ return logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 },
    msg:"교대 순환표 조정 요청.\n\n강도윤: \"일부 요원은 열흘 이상 연속 근무 중입니다. 한계입니다.\"\n\n효율과 건강 사이.",
    left:{ label:"강제 휴무 지정", fx:{c:-1,r:0,t:2,o:-1}, g:-1 },
    right:{ label:"현행 유지 — 임무 우선", fx:{c:1,r:0,t:-2,o:1}, g:1 } },

  // ─── 인물 관계 (endgame-char) × 4 ───
  { id:"CA4-CH-01", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], tag:"endgame-char", priority:"중",
    cond:function(s,g,logs){ return logs.indexOf('LOG-050')<0 },
    msg:"서하은이 미결 보고서와 현장 원본을 들고 왔다.\n\n“지휘관님, 지금 인계하면 누락된 항목은 그대로 넘어갑니다. 한 차례 더 대조할 인원을 주시면 차이가 나는 부분까지 정리할 수 있습니다.”",
    left:{ label:"다음 교대 전까지 원본 대조를 끝내게 해.", fx:{c:0,r:0,t:1,o:-1}, g:-2, trust:8 , resultMsg:"서하은에게 다음 교대 전까지 원본 대조를 마칠 시간을 배정했다." },
    right:{ label:"현재 확인분으로 긴급 보고서를 먼저 올려.", fx:{c:0,r:0,t:-1,o:1}, g:1, trust:-8 , resultMsg:"현재 확인분을 우선 보고하고 추가 대조는 인계 목록에 남겼다." } },

  { id:"CA4-CH-02", choiceEdition:"late-orders-537", flow:"ops", act:[4], tag:"endgame-char", priority:"중",
    cond:function(s,g,logs){ return logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 },
    msg:"외곽 경계조가 추가 인원을 요청했다. 강도윤이 전술 상황판에서 직접 이동할 경로를 표시했다.\n\n“제가 현장에 나가면 교대조를 바로 지휘할 수 있습니다. 대신 여기서는 대기조를 맡을 사람이 필요합니다.”",
    left:{ label:"현장 지휘를 승인하고 지휘소 인원을 따로 배정해.", fx:{c:1,r:-1,t:1,o:-1}, g:-2, trust:10 , resultMsg:"강도윤의 현장 지휘를 승인하고 상황실 대행 인원을 지정했다." },
    right:{ label:"지휘소에서 전 구역 교대를 조정하게 해.", fx:{c:0,r:0,t:-1,o:1}, g:2, trust:-10 , resultMsg:"강도윤에게 상황실에서 각 구역의 교대와 지원 배치를 조정하도록 했다." } },

  { id:"CA4-CH-03", choiceEdition:"late-orders-537", flow:"ops", act:[4], tag:"endgame-char", priority:"중",
    cond:function(s,g,logs){ return logs.indexOf('LOG-SEJIN-DEAD')<0 },
    msg:"연구실 예비 전력의 사용 가능 시간을 확인했다. 윤세진의 표본 시험은 마지막 단계에 있다. 의무실은 전력 전환을 기다리고 있다.\n\n“조금만 더 돌리면 반응 곡선을 끝까지 확인할 수 있어요. 지금 멈추면 여기까지의 자료밖에 남지 않아요.”",
    left:{ label:"시험 장비 전원을 이번 단계까지 유지해.", fx:{c:0,r:-1,t:1,o:-1}, g:-2, trust:8 , resultMsg:"마지막 시험 단계까지 필요한 예비 전력을 유지하도록 했다." },
    right:{ label:"확인된 데이터를 저장하고 의무실 전원을 우선해.", fx:{c:0,r:0,t:-1,o:1}, g:1, trust:-5 , resultMsg:"확보된 연구 기록을 저장하고 의무실 전력을 우선 배정하도록 했다." } },

  { id:"CA4-CH-04", choiceEdition:"late-orders-537", flow:"ops", act:[4], tag:"endgame-char", priority:"중",
    cond:function(s,g,logs){ return logs.indexOf('LOG-IJ-DEFECT')<0 },
    msg:"임재혁이 서버의 외부 접속 이력을 띄웠다. 자신의 작업 계정이 사용되지 않은 시각에 출처 미확인 변경이 있다.\n\n“이걸 지금 추적하면 비상 복구 작업에 넣을 통신 인력을 빼야 합니다. 우선 원본을 잠그고 복구를 계속할 수도 있습니다.”",
    left:{ label:"별도 단말에서 변경 이력을 지금 추적해.", fx:{c:0,r:-1,t:1,o:-2}, g:-3, trust:10 , resultMsg:"분리된 단말에서 미확인 변경 경로를 우선 조사하도록 했다." },
    right:{ label:"접속 원본을 잠그고 통신 복구부터 끝내.", fx:{c:0,r:0,t:0,o:1}, g:1, trust:-5 , resultMsg:"접속 기록 원본을 보전하고 통신 복구 작업을 계속하도록 했다." } },

  // ─── 봉쇄 위기 (endgame-crisis) × 4 ───
  { id:"CA4-CR-01", act:[4], tag:"endgame-crisis", priority:"상",
    req:function(s,g,logs){ return s.day >= 32 && logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 },
    msg:"봉쇄선 남측 — 대규모 이변체 집단 이동 감지.\n\n강도윤: \"지금 방어선이 뚫리면 끝입니다. 병력 절반을 남측에 배치해야 합니다.\"\n\n북측과 동측이 얇아집니다.",
    left:{ label:"남측 증원", fx:{c:2,r:-1,t:0,o:0}, g:0 },
    right:{ label:"분산 유지 — ORACLE 원격 지원 요청", fx:{c:0,r:-1,t:-1,o:2}, g:3 } },

  { id:"CA4-CR-02", introLogs:["LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"daily", act:[4], tag:"endgame-crisis", priority:"상",
    req:function(s,g,logs){ return s.day >= 32 },
    msg:"내부 경보가 동시에 세 곳에서 울렸다. 영상은 비어 있지만, 한 곳은 격리구역 출입 통제를 맡고 있다.\n\n현장 인원을 보내 세 구역을 확인할지, 자동 진단 중에는 출입 통제를 유지할지 결정해야 한다.",
    left:{ label:"확인조를 나눠 경보 발생 구역을 직접 점검해.", fx:{c:1,r:-2,t:1,o:-1}, g:-1 , resultMsg:"확인조를 나눠 경보가 발생한 구역의 실제 상황을 점검하게 했다." },
    right:{ label:"출입 통제를 유지하고 자동 진단 결과를 기다려.", fx:{c:0,r:0,t:-1,o:2}, g:3 , resultMsg:"출입 통제를 유지한 채 자동 진단 결과를 받도록 했다." } },

  { id:"CA4-CR-03", act:[4], tag:"endgame-crisis", priority:"상",
    req:function(s,g,logs){ return s.day >= 34 && logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 },
    msg:"외곽 정찰조 2명 — 통신 두절.\n\n마지막 위치: 봉쇄선 북쪽 1.8km.\n\n강도윤: \"구조를 갑니다. 허가만 주십시오.\"",
    left:{ label:"구조 작전 승인", fx:{c:-1,r:-2,t:2,o:-1}, g:-2 },
    right:{ label:"위험 과다 — 철수 대기", fx:{c:1,r:0,t:-2,o:0}, g:0 } },

  { id:"CA4-CR-04", act:[4], tag:"endgame-crisis", priority:"상",
    req:function(s,g,logs){ return s.r <= 30 },
    msg:"자원 고갈 임박.\n\n[ORACLE: 지휘관. 현 상태 유지 시 5일 내 자원 0 도달. 긴급 조달 승인을 권고합니다.]\n\n\"조달처는 추후 보고하겠습니다.\"",
    left:{ label:"ORACLE 조달 승인", fx:{c:0,r:3,t:-2,o:2}, g:3 },
    right:{ label:"거절 — 자체 조달", fx:{c:-1,r:2,t:1,o:-3}, g:-3 } },

  // ─── 외부 / 프로메테우스 (endgame-external) × 3 ───
  { id:"CA4-EX-01", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], tag:"endgame-external", priority:"중",
    req:function(s,g,logs){ return logs.indexOf('LOG-080') >= 0 },
    msg:"마르쿠스 베버가 다시 연락했다.\n\n“지휘관, 기지 상황이 더 악화되면 외부에서 확인할 수 있는 연락 지점이 있습니다. 인원부터 안전하게 빼십시오. 좌표를 전해 드릴 수 있습니다.”",
    left:{ label:"연락 지점과 인계 절차를 확인해.", fx:{c:0,r:0,t:1,o:-2}, g:-4 , resultMsg:"인원 이동에 참고할 연락 지점과 인계 조건을 요청했다." },
    right:{ label:"현재 지휘선으로 대응하겠다고 회신해.", fx:{c:0,r:0,t:0,o:1}, g:2 , resultMsg:"현행 지휘선으로 대응하겠다는 답을 보내 접촉 제안을 보류했다." } },

  { id:"CA4-EX-02", introLogs:[], choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], tag:"endgame-external", priority:"중",
    msg:"출처가 확인되지 않는 짧은 수신 문구가 들어왔다.\n\n“…는 관측되고 있다. …의 선택이 기록된다.”\n\n임재혁 “주소를 역으로 확인하긴 어렵습니다. 이대로 보관하면 송신은 남지 않습니다. 응답하면 같은 경로를 다시 열어야 합니다.”",
    left:{ label:"원문과 수신 시각만 보존해.", fx:{c:0,r:0,t:0,o:1}, g:1 , resultMsg:"수신 원문과 발생 시각만 기록하고 추가 송신은 하지 않았다." },
    right:{ label:"격리 회선으로 발신자 확인 요청을 보내.", fx:{c:0,r:-1,t:0,o:-1}, g:-3 , resultMsg:"격리된 회선에서 발신자 확인 요청을 보내도록 했다." } },

  { id:"CA4-EX-03", choiceEdition:"late-orders-537", flow:"threat", act:[4], tag:"endgame-external", priority:"중",
    req:function(s,g,logs){ return s.day >= 33 },
    msg:"동측 외곽 초소의 인력이 구조 요청을 보냈다. 인근 격리 구간이 손상돼 부상 인계에 두 명의 보조 인원이 필요하다.\n\n지원 인원을 빼면 우리 지부의 남은 방어조가 더 오래 근무해야 한다.",
    left:{ label:"요원 둘을 보내 부상 인계를 지원해.", fx:{c:-2,r:-1,t:2,o:0}, g:-1 , resultMsg:"요원 둘을 지정해 부상자 인계를 지원하도록 했다." },
    right:{ label:"지부 방어조는 유지하고 상급기관에 구조 위치를 전달해.", fx:{c:1,r:0,t:-2,o:0}, g:0 , resultMsg:"지부 방어 인력을 유지하고 요청 위치를 특재사 연락선에 전달했다." } },

  // ─── ORACLE 분기 (endgame-oracle) × 3 ───
  { id:"CA4-OR-01", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], tag:"endgame-oracle", priority:"상",
    req:function(s,g,logs){ return s.day >= 30 },
    msg:"[ORACLE 권한 상태]\n\n임시 운용 권한 만료 절차가 대기 중입니다. 지휘관 기록의 인계 방식을 지정하십시오.\n\n현장 확인 기록과 ORACLE 운영 로그가 같은 단말에 저장돼 있다.",
    left:{ label:"지휘 판단과 현장 확인 기록을 따로 정리해.", fx:{c:0,r:0,t:0,o:1}, g:0 , resultMsg:"지휘관 판단과 현장에서 확인된 사항을 별도 기록으로 정리했다." },
    right:{ label:"운영 로그 전체를 자동 인계에 포함해.", fx:{c:0,r:0,t:-1,o:3}, g:4 , resultMsg:"전체 운영 로그를 자동 인계 대상에 포함하도록 승인했다." } },

  { id:"CA4-OR-02", choiceEdition:"late-orders-537", flow:"climax", act:[4], tag:"endgame-oracle", priority:"상",
    req:function(s,g,logs){ return s.day >= 32 },
    msg:"[ORACLE] 남은 대응 기간 동안 자동 운용 체계로 전환할 것을 권고합니다.\n\n비필수 통제 인력을 줄여 봉쇄 장비 운용에 배치할 수 있지만, 자동 판단이 승인되는 동안 현장 지휘관의 개별 확인 과정이 생략됩니다.",
    left:{ label:"현장 판단권을 유지하고 비필수 배치를 다시 조정해.", fx:{c:-1,r:1,t:2,o:-1}, g:-3 , resultMsg:"현장 확인 절차를 유지하고 배치 조정으로 자원 부담을 줄이도록 했다." },
    right:{ label:"봉쇄 운영 판단을 자동 체계에 위임해.", fx:{c:1,r:0,t:-3,o:1}, g:3 , resultMsg:"봉쇄 운영의 자동 승인 절차로 전환하도록 승인했다." } },

  { id:"CA4-OR-03", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], tag:"endgame-oracle", priority:"상",
    req:function(s,g,logs){ return s.day >= 33 },
    msg:"지휘 단말에 인계 문안이 올라왔다. 후임 인가 여부는 별도 확인 중이다.\n\n운영 효율표와 장비 현황은 이미 채워져 있지만, 인원별 미결 작업과 별도 보관 자료를 어디까지 인계할지는 지휘관 판단으로 남아 있다.",
    left:{ label:"미결 사항까지 포함한 공식 인계서를 작성해.", fx:{c:1,r:0,t:0,o:2}, g:3 , resultMsg:"미결 현장 업무와 장비 현황이 포함된 공식 인계서를 작성하도록 했다." },
    right:{ label:"필수 운영 항목만 인계하고 민감한 원본은 별도 보관해.", fx:{c:0,r:0,t:2,o:-2}, g:-3, trust:5 , resultMsg:"필수 운영 항목을 인계하고 제한자료의 원본은 별도 보관하도록 했다." } }

];

// 기존 CARDS 배열에 주입 (app-init.js 로드 순서 대비)
if (typeof CARDS !== 'undefined') CARDS = CARDS.concat(CARDS_ACT4_EXT);
