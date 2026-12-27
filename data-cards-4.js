// data-cards-4.js — 이변체 연쇄: 관찰/연구 + 제거/확보 결정
// 첫 조우(1회성) → 관찰(LOG해금) → 결정(미션트리거)

var CARDS_INVESTIGATE = [

  // ═══ 관찰 / 연구 (미션 없음) ═══

  { id: "C-091", act: [2,3], priority: "상", tag: "spec-012", once: true,
    req: function(s,g,logs){ return (logs.includes("LOG-005") || s.day>=10) && !logs.includes("LOG-020") }, // 폴백: 힌트 미션 미수행이어도 day10+ 관측 보고로 진입
    msg: "윤세진이 Blood Pit 원격 채취 표본을 분석했습니다.\n\n\"점액질 내부에 소화 효소가 포함되어 있습니다. 유기물을 녹여서 흡수합니다.\"\n\n\"웅덩이가 지하 수로를 통해 확장 중입니다. 범위 특정이 필요합니다.\"",
    left: { label: "위성 데이터로 추적", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1 },
    right: { label: "현장 계측 장비 설치", fx: { c: 0, r: -1, t: 0, o: 0 }, g: 0 } },

  { id: "C-092", act: [2,3], priority: "상", tag: "spec-011", once: true, speaker: "jungchul",
    req: function(s,g,logs){ return (logs.includes("LOG-004") || s.day>=11) && !logs.includes("LOG-021") },
    msg: "정보분석실에서 C-14 수색 중 확보한 녹음 파일을 보내왔다.\n\n“...대위님.”\n\n짧은 구절이었지만 강원 동부 작전 때 실종된 한동혁 일병의 목소리와 닮아 있었다.\n\n음성이 잡힌 지점을 확인해야 한다. 음향 센서로 발성 위치를 좁힐지, 드론으로 주변을 살펴볼지 선택할 수 있다.",
    left: { label: "원격 음향 센서를 배치한다", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1, log: "LOG-M002-PREP-AUDIO" },
    right: { label: "감시 드론을 투입한다", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0, log: "LOG-M002-PREP-VISUAL" } },

  { id: "C-093", act: [3,4], priority: "상", tag: "spec-001", once: true,
    req: function(s,g,logs){ return (logs.includes("LOG-013") || s.day>=16) && !logs.includes("LOG-022") },
    msg: "윤세진이 감염체 마네킹 열감지 데이터를 분석했습니다.\n\n\"평소 체온 없음. 인간 3m 이내 접근 시 0.8초 만에 37도 도달.\"\n\n\"능동적 사냥꾼입니다. 행동 범위와 이동 패턴 파악이 시급합니다.\"",
    left: { label: "원격 카메라 추가 설치", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0 },
    right: { label: "미끼 실험 (인형 투입)", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 } },

  { id: "C-094", act: [3,4], priority: "상", tag: "spec-003", once: true,
    req: function(s,g,logs){ return (logs.includes("LOG-014") || s.day>=17) && !logs.includes("LOG-023") },
    msg: "강도윤이 Brood Drone 편대를 72시간 추적했습니다.\n\n\"이동 패턴이 한 곳으로 수렴합니다. 지하 배수로 인근.\"\n\n윤세진: \"지휘 개체가 있다면 둥지에 있을 겁니다. 더 조사해봐야 합니다.\"",
    left: { label: "항공 열감지 스캔", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 },
    right: { label: "외곽 잠복 관찰조", fx: { c: 0, r: -1, t: 1, o: 0 }, g: 0 } },

  { id: "C-095", act: [3,4], priority: "상", tag: "spec-008", once: true,
    req: function(s,g,logs){ return (logs.includes("LOG-015") || s.day>=18) && !logs.includes("LOG-024") },
    msg: "윤세진 보고: 포자 성분 분석 완료.\n\n\"포자는 단독으로 무해합니다. 밀도가 임계치를 넘으면 집합체 — Spore Phantom이 형성됩니다.\"\n\n\"발생원을 찾아야 합니다. 바람 패턴으로 위치 추정이 가능합니다.\"",
    left: { label: "공기 샘플링 확대", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 },
    right: { label: "바람 패턴 역추적", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0 } },

  // ═══ 제거 / 확보 결정 (미션 트리거) ═══

  { id: "C-096", act: [2,3], priority: "상", once: true, tag: "spec-012",
    req: function(s,g,logs){ return s.day >= 6 && logs.includes("LOG-020") },
    msg: "Blood Pit 범위 특정 완료. 지하 수로 3개 지점에 분포.\n\n윤세진: \"소각하면 제거됩니다. 하지만 살아 있는 표본은 연구에 가치가 있습니다.\"\n\n강도윤: \"남겨두면 계속 확장합니다. 결정하십시오.\"",
    left: { label: "소각 제거 작전", fx: { c: 2, r: -1, t: 0, o: 1 }, g: 1, mission: "M-001" },
    right: { label: "격리 후 표본 확보", fx: { c: 0, r: -2, t: 1, o: -1 }, g: -1, mission: "M-001" } },

  { id: "C-097", act: [2,3], priority: "상", once: true, tag: "spec-011",
    req: function(s,g,logs){ return s.day >= 6 && logs.includes("LOG-021") },
    msg: "C-14에서 실종 요원의 구조 요청이 반복해서 들려오고 있다. 수색 범위를 숲 안쪽으로 좁혔다.\n\n윤세진 “같은 구절을 일정한 간격으로 반복하고 있어요. 음성만 듣고 접근하면 위험합니다.”\n\n강도윤 “작전조 준비됐습니다. 개체를 확인한 뒤 제거할지 포획할지 지시해 주십시오.”",
    left: { label: "제거 작전을 준비하게", fx: { c: 2, r: -1, t: 0, o: 1 }, g: 1, mission: "M-002" },
    right: { label: "생포 장비를 준비하게", fx: { c: 0, r: -2, t: 1, o: -1 }, g: -1, mission: "M-002" } },

  { id: "C-098", act: [3,4], priority: "상", once: true, tag: "spec-001",
    req: function(s,g,logs){ return logs.includes("LOG-022") },
    msg: "감염체 마네킹 행동 범위 특정 완료. 반경 200m.\n\n윤세진: \"Phase 1 상태라 행동 예측과 비접촉 격리는 가능할 수 있습니다. 치료나 회복 단계는 아닙니다.\"\n\n강도윤: \"접촉 순간 반응합니다. 원거리 대응이 안전합니다.\"",
    left: { label: "원거리 무력화", fx: { c: 2, r: -1, t: 0, o: 1 }, g: 1, mission: "M-004" },
    right: { label: "비접촉 격리 포획", fx: { c: 0, r: -1, t: 1, o: -1 }, g: -1, mission: "M-004" } },

  { id: "C-099", act: [3,4], priority: "상", once: true, tag: "spec-003",
    req: function(s,g,logs){ return logs.includes("LOG-023") },
    msg: "Brood Drone 둥지 위치 확인.\n\n윤세진: \"지휘 개체를 제거하면 편대가 와해됩니다. 하지만 통신 메커니즘은 연구 가치가 높습니다.\"\n\n강도윤: \"40체 이상. 소수 정예로 가야 합니다.\"",
    left: { label: "둥지 소각 + 제거", fx: { c: 2, r: -2, t: 0, o: 1 }, g: 1, mission: "M-005" },
    right: { label: "지휘 개체 포획", fx: { c: 0, r: -2, t: 1, o: -1 }, g: -1, mission: "M-005" } },

  { id: "C-100", act: [3,4], priority: "상", once: true, tag: "spec-008",
    req: function(s,g,logs){ return logs.includes("LOG-024") },
    msg: "Spore Phantom 발생원 위치 추정 완료.\n\n윤세진: \"발생원 소각으로 집합체 형성을 차단할 수 있습니다. 포자 샘플을 더 확보하면 흡입 전 차단제 연구도 가능합니다.\"\n\n강도윤: \"방독면 필수. 어느 쪽이든.\"",
    left: { label: "발생원 소각", fx: { c: 2, r: -1, t: 0, o: 1 }, g: 1, mission: "M-006" },
    right: { label: "포자 채취 후 소각", fx: { c: 0, r: -2, t: 1, o: 0 }, g: 0, mission: "M-006", returnC: 1 } },

  // ═══ 이변체 미조우 ACT 3 진입 카드 (1회성) ═══
  // ACT 2까지 이변체를 한 번도 만나지 않고 ACT 3에 돌입한 경우 트리거

  { id: "C-177", act: [3,4], priority: "상", bg: "forest",
    req: function(s,g,logs){
      return !logs.includes("LOG-004") && !logs.includes("LOG-005") &&
             !logs.includes("LOG-013") && !logs.includes("LOG-014") &&
             !logs.includes("LOG-015") && !logs.includes("LOG-060") },
    msg: "야간 경보.\n\n봉쇄선 4구역에서 미확인 생체 반응 다수 감지. 기지 외벽에 충격.\n\n강도윤: \"이변체입니다! 최소 3개체 이상 — 기지에 접근하고 있습니다!\"\n\n윤세진: \"이런 규모의 접촉은 처음입니다. 데이터가 전무합니다.\"",
    left: { label: "전투 요원 투입", fx: { c: -1, r: -1, t: 1, o: 0 }, g: -2 },
    right: { label: "봉쇄선 전력 차단벽 가동", fx: { c: 1, r: -2, t: 0, o: 0 }, g: 2 } },

  { id: "C-178", act: [3,4], priority: "상", bg: "lab",
    req: function(s,g,logs){
      return logs.includes("LOG-060") && !logs.includes("LOG-061") },
    msg: "윤세진이 야간 습격 잔해를 분석했습니다.\n\n\"두 종류의 시그니처가 확인됩니다.\"\n\"하나는 음파 기반 — 인간 음성을 모방합니다.\"\n\"다른 하나는 점액질 — 유기물 용해 능력 보유.\"\n\n\"어느 쪽을 먼저 추적하시겠습니까?\"",
    left: { label: "음파 개체 추적 (Shell Talker)", fx: { c: 1, r: -1, t: 0, o: -1 }, g: -1 },
    right: { label: "점액질 개체 추적 (Blood Pit)", fx: { c: -1, r: -1, t: 1, o: 0 }, g: 0 } },

  // ═══ SPEC-004 Seed Spreader 연쇄 ═══

  { id: "C-271", act: [3,4], priority: "상", tag: "spec-004",
    req: function(s,g,logs){ return (logs.includes("LOG-015") || s.day>=16) && !logs.includes("LOG-025") },
    msg: "윤세진 긴급 보고.\n\n\"포자 지대 조사 데이터를 분석했습니다.\"\n\"포자의 원천 — SPEC-004, Seed Spreader를 식별했습니다.\"\n\n\"이건 단순한 이변체가 아닙니다. EV-Σ 바이러스를 퍼뜨리는 산포체예요.\"\n\"다른 이변체를 만드는 근원입니다.\"\n\n\"봉쇄선 안쪽에서 발견됐다는 건... 이미 침투했다는 뜻입니다.\"",
    left: { label: "즉시 위치 특정", fx: { c: 1, r: -1, t: 0, o: 0 }, g: -1, log: "LOG-025" },
    right: { label: "ORACLE에 분석 요청", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1, log: "LOG-025" } },

  { id: "C-272", act: [3,4], priority: "상", tag: "spec-004",
    req: function(s,g,logs){ return logs.includes("LOG-025") && !logs.includes("LOG-026") },
    msg: "Seed Spreader 좌표 확정. 봉쇄선 북동 2.4km.\n\n위성 관측: 반경 500m 내 모든 생명 반응 소멸. 토양 회색 변색.\n\n강도윤: \"확보도 연구도 의미 없습니다. 이건 제거 대상입니다.\"\n\"이것이 계속 포자를 뿌리면, 봉쇄선 안쪽에 새로운 이변체가 생깁니다.\"\n\n윤세진: \"소각 시 2차 포자 폭발이 일어납니다. 신중해야 해요.\"\n\n강도윤의 말이 맞습니다. 이것은 확보할 대상이 아닙니다.",
    left: { label: "제거 작전 개시", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0, mission: "M-009" },
    right: { label: "ORACLE 원격 타격 요청", fx: { c: 0, r: 0, t: -1, o: 1 }, g: 2, mission: "M-009" } },

  // ═══ SPEC-015 Brain Seeker 연쇄 ═══

  // 첫 조우 — 도시 하수구 정찰 보고
  { id: "C-273", act: [2,3], priority: "상", tag: "spec-015", bg: "forest",
    req: function(s,g,logs){ return s.day >= 8 && !logs.includes("LOG-029") },
    msg: "강도윤 긴급 보고.\n\n\"봉쇄선 남측 하수구 정찰 중 — 비정상 발견입니다.\"\n\"시신 3구. 전부 두개골만 비어 있습니다. 다른 외상 없음.\"\n\n\"그리고 수로 안쪽에서 — 뭔가를 봤습니다.\"\n\"바다거북 같은 두개골. 등껍질은 없고 — 사람 얼굴이 붙어 있었습니다.\"\n\"물속으로 사라졌습니다.\"\n\n윤세진: \"뇌만 선택적으로 섭취... 이건 새로운 종입니다.\"",
    left: { label: "현장 표본 + 데이터 수집", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1, log: "LOG-029" },
    right: { label: "하수구 전면 봉쇄", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0, log: "LOG-029" } },

  // 관찰 — 행동 패턴 분석
  { id: "C-274", act: [2,3], priority: "상", tag: "spec-015", once: true,
    req: function(s,g,logs){ return logs.includes("LOG-029") && !logs.includes("LOG-041") },
    msg: "윤세진이 Brain Seeker 분석을 보고합니다.\n\n\"SPEC-015로 분류했습니다. TS-Ω 계열 거북 이변체의 이탈 개체예요.\"\n\"등껍질이 없습니다 — 군체 통신 기관이 없다는 뜻이에요.\"\n\"군체에 속하지 못한 거북. 단독 사냥꾼입니다.\"\n\n\"가장 위험한 건 — 뇌를 섭취할수록 지능이 올라갑니다.\"\n\"이 개체의 매복 패턴이 우리 순찰 시간과 일치하기 시작했습니다.\"\n\n강도윤: \"학습하고 있다는 겁니까?\"\n윤세진: \"...네.\"",
    left: { label: "매복 지점 열화상 매핑", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 1 },
    right: { label: "순찰 경로 변경 + 미끼 설치", fx: { c: 1, r: -1, t: 1, o: 0 }, g: 0 } },

  // 제거/확보 결정 — 미션 트리거
  { id: "C-275", act: [3,4], priority: "상", tag: "spec-015",
    req: function(s,g,logs){ return logs.includes("LOG-029") && logs.includes("ONCE-C-274") && !logs.includes("LOG-041") },
    msg: "ORACLE 긴급 통보.\n\n[SPEC-015 위협 등급 변경: HIGH → CRITICAL]\n[NAMED SPECIMEN 등록: BS-GANGWON-01]\n[추정 누적 포식: 12+. 학습 단계 진입 확인]\n\n강도윤: \"이 개체는 시간이 지날수록 강해집니다. 지금 잡아야 합니다.\"\n\n윤세진: \"뇌 섭취 메커니즘은 연구 가치가 높아요.\"\n\"두개골이 없으니 척추 직접 타격으로 무력화할 수 있습니다.\"\n\"하지만 물속에서 싸우면 우리가 불리합니다.\"\n\n결정해야 합니다.",
    left: { label: "제거 작전 — 하수구 소탕", fx: { c: 1, r: -1, t: 0, o: 1 }, g: 1, mission: "M-010" },
    right: { label: "생포 작전 — 미끼 유인 포획", fx: { c: 0, r: -2, t: 1, o: -1 }, g: -1, mission: "M-010" } },

    // 재추적 — LOG-041-PARTIAL(부상만 입힘) 후 spec-015 스레드 완결. 두 선택 모두 LOG-041 발급으로 dead-state 차단.
  { id: "C-278", act: [3,4], priority: "상", tag: "spec-015", once: true,
    req: function(s,g,logs){ return logs.includes("LOG-041-PARTIAL") && !logs.includes("LOG-041"); },
    msg: "강도윤 재보고.\n\n\"BS-GANGWON-01 흔적을 다시 잡았습니다. 부상은 아물었고 — 매복 위치를 전부 바꿨습니다.\"\n\"지난번 우리 사격 각도를 기억하고 있습니다. 이번엔 정면을 안 줍니다.\"\n\n윤세진: \"한 번 놓친 학습형 개체는 재추적이 더 어려워요. 더 조심스러워졌을 겁니다.\"\n\"두개골 측면은 두껍지만 — 정수리와 척추 접합부는 여전히 노출돼 있습니다.\"\n\n강도윤: \"이번엔 끝을 봅니다. 방식만 정해 주십시오.\"",
    left: { label: "재추적 소탕 — 척추 접합부 직격", fx: { c: 1, r: -1, t: 1, o: 1 }, g: 1, log: "LOG-041" },
    right: { label: "학습엔 학습 — 예상 경로 함정 설계", fx: { c: 1, r: -2, t: 2, o: 0 }, g: 0, log: "LOG-041" } },

  // ═══ 긴급 현장임무 (파일럿) — 비활성(휴면) 이변체 긴급 조우 ═══
  // 이번 세션 비활성 종에서만 발동 → 조사 루트와 상호배타(같은 종 이중 조우 없음).
  // tag 미부여(specOk 우회) + req로 휴면 판정. once + day 게이트로 드물게.

  { id: "CT-301", act: [2,3], priority: "상", alert: true, bg: "forest", once: true, cctv: "card_shelltalker_breach_cctv",
    req: function(s,g,logs){
      return typeof ambushPending==='function' && ambushPending('spec-011','LOG-004',s,logs);
    },
    msg: "긴급 — 야간 봉쇄선 경보.\n\n남측 게이트 근무조 무전: \"안에서 사람 목소리가... 게이트 바로 앞입니다. 실종된 요원들 목소리예요.\"\n\n강도윤: \"사전 징후 없이 게이트까지 왔습니다. 음성 모방형 — Shell Talker입니다. 근무조가 흔들리고 있어요. 즉시 결정이 필요합니다.\"",
    left: { label: "현장 대응팀 즉시 투입", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -1, mission: "M-E01" },
    right: { label: "ORACLE 연동 차단 대응", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1, mission: "M-E01" } },

  // CT-302 : SPEC-015 Brain Seeker 긴급 하수도 침입 — 휴면 종 한정 + 봉쇄위기/방치 트리거
  { id: "CT-302", act: [2,3], priority: "상", alert: true, bg: "forest", once: true, img: "card_brainseeker_breach", cctv: "card_brainseeker_breach_cctv",
    req: function(s,g,logs){ return typeof ambushPending==='function' && ambushPending('spec-015','LOG-041',s,logs); },
    msg: "긴급 — 심야 하층 경보.\n\n하수도 흡입구 격자가 안쪽에서 뜯겨 나갔습니다. 봉쇄선 내부입니다.\n\n강도윤: \"하수도를 타고 기지 하층까지 들어왔습니다. 사전 징후 없었습니다. 두개골만 노출된 거대 개체 — 등껍질이 없습니다.\"\n\n윤세진: \"특수 변이 개체예요. 우리 순찰 시간을 학습했습니다. 즉시 결정이 필요합니다.\"",
    left: { label: "현장 대응팀 즉시 투입", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -1, mission: "M-E02" },
    right: { label: "하층 차폐 + ORACLE 추적", fx: { c: 1, r: 0, t: 0, o: 1 }, g: 1, mission: "M-E02" } },

  // CT-303 : SPEC-003 Brood Drone 긴급 환기구 군체 침입 — 휴면 종 한정
  { id: "CT-303", act: [2,3], priority: "상", alert: true, bg: "forest", once: true, cctv: "card_breach_horde_cctv",
    req: function(s,g,logs){ return typeof ambushPending==='function' && ambushPending('spec-003','LOG-014',s,logs); },
    msg: "긴급 — 환기 계통 경보.\n\n상부 환기구 필터가 안쪽에서 찢겼습니다. 다수의 소형 개체가 덕트를 타고 내부로 확산 중입니다.\n\n임재혁: \"환기구마다 반응이 떠요. 한두 마리가 아닙니다 — 군체입니다.\"\n\n윤세진: \"Brood Drone이에요. 지휘 개체가 근처에 있다는 뜻입니다. 덕트 전체로 퍼지기 전에 결정해야 합니다.\"",
    left: { label: "환기 계통 전면 차단 + 소각", fx: { c: 2, r: -2, t: 0, o: 1 }, g: 1, mission: "M-E03" },
    right: { label: "ORACLE 군체 추적 — 지휘 개체 우선", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 2, mission: "M-E03" } },

  // CT-304 : SPEC-001 Mannequin 긴급 정지 위장 잠입 — 휴면 종 한정
  { id: "CT-304", act: [2,3], priority: "상", alert: true, bg: "forest", once: true, cctv: "card_mannequin_sighting_cctv",
    req: function(s,g,logs){ return typeof ambushPending==='function' && ambushPending('spec-001','LOG-013',s,logs); },
    msg: "긴급 — 인원 점검 불일치.\n\n야간 보급 창고. 정기 인원 점검에서 머릿수가 하나 더 잡힙니다.\n\n강도윤: \"구석에 사람 형체 하나. ...미동이 없습니다. 호흡도, 열도 거의 없어요.\"\n\n윤세진: \"마네킹이에요. 보급품 틈에 섞여 들어온 정지 위장형. 자극하기 전에 식별이 먼저예요.\"",
    left: { label: "즉시 제압 — 접근 사격", fx: { c: 1, r: -1, t: 0, o: 1 }, g: 1, mission: "M-E04" },
    right: { label: "열화상 식별 후 격리", fx: { c: 0, r: -1, t: 1, o: 0 }, g: 0, mission: "M-E04", returnC: 1 } }
];
