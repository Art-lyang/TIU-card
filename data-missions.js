// data-missions.js — 현장 임무
var MISSIONS = {
  "M-001": {
    id: "M-001", title: "SPEC-012 오염 구역 정밀 조사",
    codename: "BLOOD PIT", spec: "SPEC-012", threat: "DANGER",
    hero: "assets/images/missions/mission_m001_blood_pit_clean.webp",
    intel: { grid: "37.5704 N, 126.9839 E", depth: "-12.4 m", env: "ORGANIC TRAP" },
    report: [
      { label: "오염 범위", value: "EXPANSION DETECTED", level: "danger" },
      { label: "생체 점액", value: "CONFIRMED", level: "warn" },
      { label: "고착 위험", value: "VERY HIGH", level: "danger" },
      { label: "예상 생존률", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "신속 조사 후 철수 권장", level: "info" },
      { label: "날씨 / 환경", value: "안개 / 강수", level: "info" }
    ],
    nodes: {
      start: {
        text: "사전 드론 정찰과 윤세진의 토양 분석 보고를 기반으로, SPEC-012 서식지의 정밀 조사를 위해 봉쇄선 외곽 2.3km 지점에 도달했다.\n\n드론 영상에서 확인된 것과 동일한 패턴 — 검붉은 점액질이 지면을 뒤덮고 있으며, 나무 뿌리가 비정상적으로 부풀어 올라 있다.\n\n사전 보고보다 오염 범위가 넓다. 강도윤이 경계를 서고 있다.\n\n[ORACLE: SPEC-012 서식 범위 확장 확인. 고순도 샘플 확보 시 윤세진의 Phase 전환 연구에 활용 가능.]",
        choices: [
          { label: "▸ 제거 작전 개시 — 오염원 소각", next: "eliminate", sub: "오염원 소각", crew: "4+", risk: "HIGH", icon: "fire" },
          { label: "▸ 연구용 개체 확보 시도 — 격리 후 표본 채취", next: "capture", sub: "격리 후 표본 채취", crew: "3+", risk: "VERY HIGH", icon: "flask" },
          { label: "▸ ORACLE 원격 분석으로 대체 요청", next: "oracle", g: 2, sub: "직접 개입 최소화", crew: "2+", risk: "MEDIUM", icon: "dish" },
        ]
      },
      eliminate: {
        text: "오염 구역을 격리한다. 강도윤이 화염 방사기를 준비한다.\n\n\"지휘관. 확인 사항 없습니까?\"\n\n당신이 고개를 끄덕인다. 점액질은 물질의 형태로 남아 있어야 하는 것이 아니다. 이것은 제거되어야 한다.\n\n강도윤이 방아쇠를 당긴다.\n\n주황빛 불길이 오염 구역을 삼킨다. 점액질이 타 올라가며 새까만 재로 변한다.\n\n5분. 오염원 전체가 소각된다.\n\n기지로 돌아온 뒤, 윤세진이 보고서를 받아들고 한참 동안 말이 없습니다.\n\"...샘플이 없으면 분석할 수가 없어요.\"\n\n그날 밤, 소각 구역 위성 사진이 도착합니다.\n태운 자리에 새 점액질이 번지기 시작하고 있습니다. 더 넓은 범위로.\n\n제거는 일시적이었습니다. 원인은 아직 살아 있습니다.",
        choices: [{ label: "[ 기지 귀환 — 제거 완료 ]", next: "end", result: { c: 2, r: -1, t: 0, o: 1 }, log: "LOG-005" }]
      },
      capture: {
        text: "오염 구역 중심부로 접근한다.\n\n드론 영상에서는 확인할 수 없었던 것들이 보인다. 점액의 밀도가 급격히 높아지고, 발밑이 물렁해진다.\n\n강도윤이 손짓으로 경고한다 — 나무 하나가 천천히 기울고 있다. 뿌리가 아니라 지반 자체가 녹고 있는 것이다.\n\n고순도 샘플 채취를 시도한다. 격리 용기를 준비한다.\n\n장비 센서에 경고가 울린다 — 이 물질 자체가 유기체라는 반응. 생체 반응이 감지된다.\n\n강도윤이 당신을 재빨리 뒤로 잡아당긴다. 샘플은 확보했지만, 격리 용기가 실시간으로 내용물과 반응하고 있다.",
        choices: [
          { label: "[ 기지 귀환 — 표본 확보 ]", next: "end", result: { c: 0, r: -2, t: 1, o: -1 }, log: ["LOG-005","LOG-RES-012"] },
        ]
      },
      oracle: {
        text: "[ORACLE: 원격 분석 프로토콜 가동. 드론 전개 중.]\n\n드론이 오염 구역 상공을 저고도로 통과하며 스펙트럼 데이터를 수집한다.\n\n기존 정찰 데이터와 교차 분석이 가능하다. 직접 샘플은 없지만 ORACLE의 모델에는 충분한 데이터다.\n\n[ORACLE: 지휘관의 판단에 감사드립니다. 효율적인 선택입니다.]\n\n기지로 돌아옵니다. 윤세진이 ORACLE 분석 결과를 검토하고는 고개를 갸웃거립니다.\n\"데이터가 이상해요. 이 농도면 현장에서 직접 봐야 할 것들이 있는데...\"\n\"ORACLE이 정리한 데이터에서는 그 부분이 빠져 있어요.\"\n\nORACLE이 효율적이라고 한 선택에서, 무엇이 생략되었는지는 알 수 없습니다.",
        choices: [{ label: "[ 기지 귀환 ]", next: "end", result: { c: 1, r: 0, t: -1, o: 2 }, log: "LOG-M001-REMOTE" }]
      },
    }
  },
  "M-002": {
    id: "M-002", title: "SPEC-011 활동 구역 조사",
    codename: "SHELL TALKER", spec: "SPEC-011", threat: "HIGH",
    hero: "assets/images/missions/mission_m002_shell_talker_clean.webp",
    intel: { grid: "37.6011 N, 127.0925 E", depth: "+8.2 m", env: "PREDATOR FOREST" },
    report: [
      { label: "음성 모방", value: "CONFIRMED", level: "danger" },
      { label: "고유 음성 패턴", value: "7 DETECTED — 희생자 성대 복제", level: "warn" },
      { label: "매복 / 기습", value: "VERY HIGH — 목·촉수 사정 3 m", level: "danger" },
      { label: "예상 생존률", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "우선 제거 — 군체 지휘 차단", level: "info" },
      { label: "날씨 / 환경", value: "저조도 / 무음 산림", level: "info" }
    ],
    nodes: {
      start: {
        text: "윤세진의 행동 패턴 분석과 음향 센서 데이터를 기반으로 SPEC-011(Shell Talker)의 활동 반경을 특정했다. 인접 셀 C-14 구역.\n\n숲으로 진입한다. 강도윤이 앞서 걷는다.\n\n조용하다. 사전 보고대로 새소리조차 없다.\n\n그때 — 누군가의 목소리가 들린다.\n\n\"...지휘관님, 여기입니다. 도와주십시오.\"\n\nC-14 셀 소속 요원의 목소리다. 3일 전 실종 보고된 인물.\n\n강도윤이 당신의 팔을 잡는다. 고개를 천천히 젓는다.\n\n[ORACLE: SPEC-011 음성 모방 확인. 경고 — 대상은 희생자의 음성만 복제합니다.]",
        choices: [
          { label: "▸ 제거 작전 개시 — 무력화 제거", next: "eliminate", sub: "무력화 제거", risk: "HIGH", icon: "fire" },
          { label: "▸ 연구용 개체 확보 시도 — 생포 연구", next: "capture", sub: "생포 연구", risk: "VERY HIGH", icon: "flask" },
          { label: "▸ ORACLE 음향 분석 요청", next: "analyze", g: 2, sub: "음향 분석 요청", risk: "MEDIUM", icon: "dish" },
        ]
      },
      eliminate: {
        text: "강도윤이 무기를 준비한다. 당신이 신호를 보낸다.\n\n숲 안쪽에서 긴 목과 큰 등껍질이 드러난다. 보고서의 일반 개체보다 크다.\n\nC-14 요원의 목소리 뒤로, 한동혁 일병의 목소리가 들린다. 과거 강원도 동부 작전에서 실종된 당신의 병사.\n\n곧 다른 목소리가 겹친다.\n\n\"주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.\"\n\n박상훈 중위. 부하들을 데리고 수색 포인트에 들어갔던 장교. 그것이 마지막 정상 교신이었다.\n당신이 도착했을 때는 스쿼드도, 수습할 시신도 없었다.\n\n강도윤이 당신을 본다. 당신은 총구를 내리지 않는다.\n\n\"음성에 응답하지 마. 전원 거리를 유지한다.\"\n\n사격. 큰 개체가 쓰러진다. 움직임과 발성이 멎는다. 현장팀이 제거를 확인한다.\n\n귀환 중 강도윤이 묻는다. \"...아는 목소리였습니까?\"\n\n\"그래. 하지만 지금 돌아가야 할 사람들은 여기 있다.\"\n\n사라진 목소리가 실종자들의 마지막 순간까지 설명해 주지는 않는다. 당신은 돌아온 인원을 다시 센다.",
        choices: [{ label: "[ 기지 귀환 — 제거 완료 ]", next: "end", result: { c: 2, r: -1, t: 0, o: 1 }, log: ["LOG-004","LOG-M002-ELIMINATED"] }]
      },
      capture: {
        text: "강도윤이 반대하지만, 당신의 결정은 명확하다. SPEC-011은 제거하는 것보다 연구하는 것이 더 가치 있다.\n\n음향 센서 데이터와 음원 방향을 대조하며 50m 전진한다.\n\n비접촉 격리 포획 장비를 준비한다.\n\n목소리들이 멈춘다. 그리고 — 뭔가 움직인다. 나무 뒤에서.\n\n당신이 신호를 보낸다. 강도윤이 네트를 던진다.\n\n생체 반응은 강하다. 격리 상자 안에서 계속 움직인다. SPEC-011은 살아있다. 그리고 분노하고 있다.\n\n윤세진의 연구는 큰 진전을 이룰 수 있을 것이다. 대신 격리 비용은 상당할 것이다.",
        choices: [{ label: "[ 기지 귀환 — 표본 확보 ]", next: "end", result: { c: 0, r: -2, t: 1, o: -1 }, log: ["LOG-004","LOG-RES-011"] }]
      },
      analyze: {
        text: "[ORACLE: 수집 음성과 한국군 실종 기록 교차 분석 중...]\n\n기록된 고유 음성 패턴 7개 중 일부가 과거 강원도 동부 작전 기록과 일치합니다.\n대조 항목: 한동혁 일병, 박상훈 중위. 서로 다른 실종 기록의 음성이 한 개체에서 재생되고 있습니다.\n\n박상훈의 음원은 구조 요청이 아닙니다. 수색 포인트를 확보했다는 마지막 정상 보고입니다.\n\n[ORACLE: 음성 복제는 해당 인물의 생존 또는 의식 보존을 뜻하지 않습니다.]\n[ORACLE: 대상의 위치만 확보하고 귀환하십시오.]\n\n당신은 원본 음성과 분석 결과를 함께 저장한다. 이번 판단은 원격 관측으로 끝난다. 개체 제거는 확인되지 않았다.",
        choices: [{ label: "[ 기지 귀환 ]", next: "end", result: { c: 1, r: 0, t: 0, o: 2 }, log: "LOG-004" }]
      },
    }
  },
  "M-003": {
    id: "M-003", title: "미분류 흔적 추적",
    codename: "UNCLASSIFIED TRACE", threat: "HIGH",
    hero: "assets/images/missions/mission_m003_unclassified_trace_clean.webp",
    intel: { grid: "37.4512 N, 126.6321 E", depth: "SURFACE +0 m", env: "COASTAL RIDGE" },
    report: [
      { label: "DB 패턴 일치", value: "0건 — UNMATCHED", level: "danger" },
      { label: "은폐 기술", value: "전문 등급 CONFIRMED", level: "warn" },
      { label: "장비 출처", value: "비한국제 / 군용 아님", level: "warn" },
      { label: "좌표 정합", value: "해안 방벽 노드 일치 DETECTED", level: "danger" },
      { label: "대상 신원", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "독자 추적 비권장 / 위임", level: "info" }
    ],
    nodes: {
      start: {
        text: "기지 인근 재탐지 좌표 도착.\n\n흔적이 선명하다. 전문적인 은폐 — 그러나 완벽하지 않다. 의도적으로 남긴 것인가?\n\n두 갈래 경로. 하나는 산 쪽, 하나는 마을 쪽.",
        choices: [
          { label: "▸ 산 쪽 경로 추적", next: "mountain", sub: "산악 경로 추적", risk: "HIGH", icon: "crosshair" },
          { label: "▸ 마을 쪽 경로 추적", next: "village", sub: "마을 경로 추적", risk: "MEDIUM", icon: "crosshair" },
          { label: "▸ ORACLE에 경로 분석 요청", next: "oracle_path", g: 2, sub: "원격 동선 분석", risk: "LOW", icon: "dish" },
        ]
      },
      mountain: {
        text: "산 쪽 경로를 따라 올라간다.\n\n300m 지점에서 흔적이 사라진다. 너무 깔끔하게.\n\n그런데 — 나뭇가지에 뭔가 걸려 있다. 작은 금속 조각. 군용이 아니다. 한국군 장비도 아니다.\n\n수거한다. 윤세진에게 분석을 맡기면 뭔가 나올 수도 있다.",
        choices: [{ label: "[ 기지 귀환 — 증거물 확보 ]", next: "end", result: { c: 0, r: -1, t: 1, o: -1 }, log: ["LOG-008","LOG-M003-COORD"] }]
      },
      village: {
        text: "마을 쪽으로 향한다.\n\n폐가 하나의 문이 열려 있다. 안에서 최근 사람이 머문 흔적 — 식수 잔여물, 통신 장비 흔적.\n\n벽에 뭔가 새겨져 있다. 좌표인 것 같다. 한국 해안선 어딘가를 가리키고 있다.\n\n이곳에 있던 사람은 — 한국을 감시하고 있었던 것이 아니라, 한국의 해안선을 지키고 있었는가?",
        choices: [
          { label: "▸ 좌표를 기록한다", next: "record" },
          { label: "▸ ORACLE에 보고한다", next: "report" },
        ]
      },
      oracle_path: {
        text: "[ORACLE: 경로 분석 중... 이동 패턴 비교 완료.]\n\n결과: 두 경로 모두 동일 인물의 흔적입니다. 산 쪽은 관측 거점, 마을 쪽은 임시 거주지로 추정.\n\n[ORACLE: 해당 인물은 높은 수준의 반감시 훈련을 받은 것으로 판단됩니다. 독자 추적은 권장하지 않습니다.]",
        choices: [{ label: "[ 기지 귀환 — ORACLE에 위임 ]", next: "end", result: { c: 1, r: 0, t: -1, o: 2 }, log: ["LOG-008","LOG-M003-COORD"] }]
      },
      record: {
        text: "좌표를 조용히 기록한다. ORACLE에는 보고하지 않는다.\n\n돌아오는 길에 생각한다 — 이 좌표가 가리키는 곳이 뭔지 알아내야 한다.\n\n기지에 돌아와 개인 단말기에 저장한다.",
        choices: [{ label: "[ 기지 귀환 ]", next: "end", result: { c: 0, r: 0, t: 1, o: -2 }, g: -3 }]
      },
      report: {
        text: "[ORACLE: 좌표 수신 완료. 분석 중...]\n[ORACLE: 해당 좌표는 한국 해안 방벽 시스템의 비공개 노드와 일치합니다.]\n[ORACLE: 이 정보는 기밀로 분류됩니다. 추가 조사는 ORACLE이 담당합니다.]\n\n...해안 방벽과 관련이 있다고?",
        choices: [{ label: "[ 기지 귀환 ]", next: "end", result: { c: 0, r: 0, t: 0, o: 2 }, g: 3 }]
      },
    }
  },
  "M-004": {
    id: "M-004", title: "SPEC-001 확인 및 격리 판정",
    codename: "MANNEQUIN", spec: "SPEC-001", threat: "HIGH",
    intel: { grid: "37.5443 N, 127.0557 E", depth: "+6.8 m (2F)", env: "DORMANT NEST" },
    report: [
      { label: "열 서명", value: "4 CONTACTS DETECTED", level: "danger" },
      { label: "체온", value: "34°C — 정상 이하", level: "warn" },
      { label: "감염 단계", value: "EV-Σ PHASE 1 (CONFIRMED)", level: "warn" },
      { label: "전환 위험", value: "VERY HIGH — 자극 시 0.3초 폭력 전환", level: "danger" },
      { label: "예상 사상자", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "3m 이내 접근 금지 / 열감지 확인 후 판정", level: "info" }
    ],
    nodes: {
      start: {
        text: "열감지 드론 정찰에서 2층 건물 내부에 비정상 열 서명 4건이 감지되었다. 체온 34°C 전후 — 정상 범위보다 낮지만 생체 반응은 있다.\n\n윤세진의 분석: SPEC-001(Mannequin) Phase 1으로 추정.\n\n직접 확인 후 격리 등급을 판정해야 한다.\n\n건물에 진입한다. 강도윤이 뒤를 따른다.\n\n2층 복도 — 끝에 인간 형태가 서 있다. 드론 영상에서 본 것과 같은 위치.",
        choices: [
          { label: "▸ 제거 작전 개시 — 원거리 무력화", next: "eliminate", sub: "원거리 무력화", risk: "HIGH", icon: "fire" },
          { label: "▸ 연구용 개체 확보 시도 — 비접촉 격리 포획", next: "capture", sub: "비접촉 격리 포획", risk: "VERY HIGH", icon: "flask" },
          { label: "▸ ORACLE 원격 스캔 요청", next: "oracle", g: 2, sub: "ORACLE 원격 스캔", risk: "MEDIUM", icon: "dish" },
        ]
      },
      eliminate: {
        text: "당신이 신호를 보낸다.\n\n강도윤이 무기를 준비한다. SPEC-001은 직접 접촉하기에는 너무 위험하다.\n\n거리를 유지하면서 원거리 무력화를 실시한다.\n\n폭음. 건물 2층 복도가 환하게 터진다.\n\nSPEC-001 개체들은 더 이상 움직이지 않는다.\n\n그러나 비용은 상당하다. 건물 구조에 손상이 생겼다.\n\nSPEC-001: 모두 무력화 제거 완료. 비용: 매우 높음. 건물 손상: 심각.",
        choices: [{ label: "[ 기지 귀환 — 제거 완료 ]", next: "end", result: { c: 2, r: -1, t: 0, o: 1 }, log: "LOG-013" }]
      },
      capture: {
        text: "당신이 신호를 보낸다. 건물을 격리한다. SPEC-001은 살아있는 상태로 확보해야 한다.\n\n3m 거리에서 멈춘다.\n\n피부에 비정상적인 광택. 마네킹처럼 보이지만... 동공이 완전히 확장된 채 고정되어 있다.\n\n호흡 없음. 심박수 불명.\n\n강도윤이 속삭인다. \"하나 더 있습니다. 왼쪽 방 안에.\"\n\n비접촉 격리 포획 장비를 전개한다. 에너지 필드가 복도를 가로지른다.\n\n형체들이 반응한다. 그러나 격리 필드가 그들을 잡아둔다.\n\n포획 성공. 개체 4체가 격리 박스에 안전하게 격납되었다.\n\n윤세진의 연구는 전과 같지 않을 것이다.",
        choices: [{ label: "[ 기지 귀환 — 표본 확보 ]", next: "end", result: { c: 0, r: -2, t: 1, o: -1 }, log: ["LOG-013","LOG-RES-001"] }]
      },
      oracle: {
        text: "[ORACLE: 원격 스캔 개시. 열 서명 분석 중...]\n\n결과: 해당 건물 내 EV-Σ Phase 1 개체 4체 확인.\n위치: 2F 복도 1체, 2F 좌측 실내 3체.\n\n[ORACLE: 직접 접근 불필요. 건물 전체를 격리 구역으로 재지정합니다.]\n\n건물에 들어가지 않아도 됩니다.",
        choices: [{ label: "[ 기지 귀환 — 격리 완료 ]", next: "end", result: { c: 1, r: 0, t: 0, o: 2 }, log: "LOG-013" }]
      },
    }
  },
};
