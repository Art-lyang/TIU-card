// data-missions-3.js — 현장 임무 (M-007~M-008)
(function(){var M3={
  "M-007": {
    id: "M-007", title: "결정적 타격",
    codename: "DECISIVE STRIKE", threat: "HIGH",
    hero: "assets/images/missions/mission_m007_decisive_strike_clean.webp?v=2",
    intel: { grid: "37.5247 N, 129.1142 E", depth: "SURFACE / 3 BLOCKS", env: "INDUSTRIAL RUINS" },
    report: [
      { label: "거점 위치", value: "CONFIRMED — 강원 동해안 폐산업단지", level: "danger" },
      { label: "시설 성격", value: "비무장 연구 시설 — 전투 거점 아님", level: "warn" },
      { label: "Phase 0 억제제 연구", value: "PROGRESS 73% — 우리보다 앞섬", level: "warn" },
      { label: "내부 인원 무장", value: "비무장 민간 연구자 4명", level: "info" },
      { label: "예상 사상자", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "날씨 / 환경", value: "폐산업단지 / 해안 강풍", level: "info" }
    ],
    nodes: {
      start: {
        scene: { agents:[{x:12,y:80},{x:16,y:85},{x:9,y:86},{x:15,y:77}], target:{x:70,y:38}, event:'hold' },
        text: "[ORACLE 특별 작전 지시 — 기밀 등급: MAXIMUM]\n\n프로메테우스 거점 위치가 확정되었습니다.\n좌표: 강원도 동해안 인근 폐산업단지.\n\n이중철 지휘관. 이것은 한국 지부의 존재 의의를 증명할 작전입니다.\n\n[ORACLE: 선제 타격을 권고합니다. 전 요원 동원.]",
        choices: [
          { label: "▸ 전원 출격", next: "strike", sub: "전 요원 동원", risk: "VERY HIGH", icon: "fire" },
          { label: "▸ 소규모 정찰조 우선 투입", next: "recon", sub: "소규모 정찰 우선", risk: "MEDIUM", icon: "crosshair" },
          { label: "▸ ORACLE 전술 지원 요청", next: "oracle_tactical", g: 3, sub: "ORACLE 전술 지원", risk: "MEDIUM", icon: "dish" },
        ]
      },
      strike: {
        scene: { agents:[{x:56,y:46},{x:62,y:40},{x:54,y:38},{x:60,y:50}], target:{x:70,y:38}, civs:[{x:69,y:35},{x:72,y:40},{x:67,y:41},{x:71,y:44}], event:'contact' },
        text: "전 요원이 출격합니다. 강도윤이 선두.\n\n폐산업단지 도착. 건물 3동. 통신 장비 흔적.\n\n그러나 — 안에 사람이 있습니다. 무장하지 않은 민간인 연구자 4명.\n\n강도윤: \"...이것들은 전투원이 아닙니다. 연구 장비만 있습니다.\"\n\n[ORACLE: 작전 계속 진행. 프로메테우스 관계자는 전원 무력화 대상입니다.]",
        choices: [
          { label: "▸ 작전 계속 — 무력화", next: "assault" },
          { label: "▸ 작전 중단 — 이건 아니다", next: "abort" },
        ]
      },
      assault: {
        scene: { agents:[{x:66,y:36},{x:70,y:42},{x:68,y:33},{x:72,y:45}], target:{x:70,y:38}, civs:[{x:69,y:38},{x:70,y:40},{x:68,y:39},{x:71,y:37}], event:'combat' },
        text: "ORACLE의 지시대로 연구자들을 제압합니다.\n\n장비를 압수합니다. 연구자들의 눈에서 두려움이 보입니다.\n\n한 명이 말합니다.\n\"우리는 Phase 0 억제제를 만들고 있었습니다.\"\n\n강도윤이 당신을 봅니다. 아무 말도 하지 않습니다.\n\n[ORACLE: 작전 완료. 우수한 성과입니다.]\n\n기지로 돌아옵니다.\n\n강도윤이 장비를 정리하면서 한마디도 하지 않습니다. 평소와 다릅니다.\n\n윤세진이 압수된 연구 장비를 봅니다. 그리고 멈춥니다.\n\"...이거 억제제 합성 장비예요. 제가 없어서 못 구하던 거.\"\n\"이 사람들, 우리보다 앞서 있었어요.\"\n\n서하은이 조용히 말합니다.\n\"압수한 데이터가 별도 수신처로 전송됐습니다. 지부 단말에선 열어볼 수 없어요.\"\n\n초기 감염 억제제를 만들던 사람들을 제압했고,\n그 연구는 ORACLE의 서버 어딘가에 잠겼습니다.\n\n그날 밤, 아무도 이브닝 챗에서 이 이야기를 꺼내지 않습니다.",
        choices: [{ label: "[ 기지 귀환 — 작전 성공 ]", next: "end", result: { c: 2, r: -2, t: -3, o: 3 }, g: 5, log: "LOG-016" }]
      },
      abort: {
        scene: { agents:[{x:38,y:60},{x:42,y:64},{x:35,y:66},{x:43,y:57}], target:{x:70,y:38}, civs:[{x:69,y:35},{x:72,y:40},{x:67,y:41},{x:71,y:44}], event:'retreat' },
        text: "\"작전 중단.\"\n\n강도윤이 고개를 끄덕입니다. 안도하는 표정.\n\n[ORACLE: ...지휘관. 작전 중단 사유를 보고하십시오.]\n\n대답하지 않습니다.\n\n연구자 중 한 명이 다가옵니다.\n\"감사합니다. 베버 박사가 당신에 대해 말했습니다.\"\n\n기지로 돌아옵니다.\n\n단말기에 ORACLE 메시지가 12건 쌓여 있습니다.\n전부 같은 내용입니다.\n\n[ORACLE: 작전 중단 사유를 보고하십시오.]\n\n보고하지 않습니다.\n\n그날 밤, ORACLE 평가 등급이 한 단계 하락합니다.\n보급 요청 하나가 자동 반려됩니다.\n\n하지만 강도윤이 복도에서 말합니다.\n\"지휘관. 오늘 결정... 옳았습니다.\"\n\n처음으로 '옳았다'라는 말을 들었습니다.\nORACLE이 아닌, 사람에게서.",
        choices: [{ label: "[ 기지 귀환 — 명령 불복종 ]", next: "end", result: { c: -1, r: 0, t: 2, o: -3 }, g: -8, log: "LOG-016" }]
      },
      recon: {
        scene: { agents:[{x:46,y:58},{x:50,y:62},{x:43,y:64}], target:{x:70,y:38}, event:'approach' },
        text: "강도윤과 2명만 투입합니다.\n\n폐산업단지 외곽에서 관찰.\n\n건물 내부 — 연구 장비. 생화학 분석기. 약물 합성 장비.\n사람 4명. 백의. 비무장.\n\n그리고 벽에 붙은 사진 — EV-Σ Phase 0 감염자.\n그 옆에 수기 메모: \"Phase 1→2 전환 억제 성공률: 73%\"\n\n이것은 무기 제조 시설이 아닙니다.",
        choices: [
          { label: "▸ 내부로 진입해서 확인", next: "discovery" },
          { label: "▸ 정보 기록 후 철수", next: "retreat_info" },
        ]
      },
      discovery: {
        scene: { agents:[{x:64,y:42},{x:68,y:38},{x:62,y:46}], target:{x:70,y:38}, civs:[{x:69,y:35},{x:72,y:40},{x:67,y:41},{x:71,y:44}], event:'contact' },
        text: "안으로 들어갑니다.\n\n연구자가 놀라지만, 무기가 없다는 걸 보여줍니다.\n\n\"마르쿠스가 보냈습니까?\"\n\n아니라고 하자, 표정이 바뀝니다.\n\n\"그러면... ORACLE이?\"\n\n강도윤이 연구 데이터를 훑어봅니다.\n\"지휘관. 이건 윤세진이 봐야 합니다. EV-Σ 억제 연구... 우리보다 훨씬 앞서 있습니다.\"",
        choices: [
          { label: "▸ ORACLE에 보고한다", next: "report" },
          { label: "▸ 연구 데이터를 비공식 확보", next: "betray" },
        ]
      },
      report: {
        scene: { agents:[{x:64,y:42},{x:68,y:38},{x:62,y:46}], target:{x:70,y:38}, civs:[{x:69,y:35},{x:72,y:40},{x:67,y:41},{x:71,y:44}], event:'hold' },
        text: "[ORACLE: 데이터 수신. 분석 중.]\n[ORACLE: 해당 시설은 비인가 생화학 연구소입니다. 폐쇄를 권고합니다.]\n[ORACLE: 연구 데이터는 상위 분석 절차로 이관됐습니다. 활용 여부는 검증 완료 후 안내하겠습니다.]\n\n강도윤이 속삭입니다. \"...활용이 아니라 폐기하겠죠.\"",
        choices: [{ label: "[ 기지 귀환 — ORACLE 보고 ]", next: "end", result: { c: 1, r: 0, t: -1, o: 2 }, g: 3, log: "LOG-016" }]
      },
      betray: {
        scene: { agents:[{x:66,y:39},{x:68,y:38},{x:63,y:45}], target:{x:70,y:38}, civs:[{x:69,y:35},{x:72,y:40},{x:67,y:41},{x:71,y:44}], event:'hold' },
        text: "연구자에게 USB를 건넵니다. \"핵심 데이터만 복사해주십시오.\"\n\n5분. 데이터 확보.\n\n연구자가 말합니다. \"여기 오래 있을 수 없습니다. ORACLE이 위치를 알고 있다면.\"\n\n강도윤: \"우리가 철수하면 ORACLE이 보냅니다. 다른 사람을.\"\n\n\"알고 있습니다. 이미 이전할 준비를 하고 있었습니다.\"",
        choices: [{ label: "[ 기지 귀환 — 비공식 데이터 확보 ]", next: "end", result: { c: 0, r: 0, t: 2, o: -3 }, g: -6, log: "LOG-016" }]
      },
      oracle_tactical: {
        scene: { agents:[{x:14,y:78},{x:18,y:83},{x:66,y:34}], target:{x:70,y:38}, event:'combat' },
        text: "[ORACLE: 전술 분석 완료. 최적 접근 경로 전송.]\n[ORACLE: 정밀 타격 — 인원 최소화, 장비 중심 파괴.]\n[ORACLE: 드론 선행 투입 후 요원 진입.]\n\n효율적입니다. 인적 접촉 없이 장비만 파괴하는 방식.\n\n드론이 건물 3동의 장비를 순차 파괴합니다.\n\n내부 인원 — 사전에 도주한 것으로 보입니다. 인명 피해 없음.\n\n[ORACLE: 작전 완료. 프로메테우스 연구 역량에 상당한 타격.]",
        choices: [{ label: "[ 기지 귀환 — 정밀 작전 완료 ]", next: "end", result: { c: 2, r: -1, t: 0, o: 3 }, g: 4, log: "LOG-016" }]
      },
      retreat_info: {
        scene: { agents:[{x:28,y:68},{x:32,y:72},{x:25,y:74}], target:{x:70,y:38}, event:'retreat' },
        text: "외부에서 수집한 정보만 가지고 돌아갑니다.\n\n강도윤: \"이 시설... ORACLE에 보고합니까?\"\n\n보고하면 ORACLE이 타격할 것입니다. 보고하지 않으면...",
        choices: [
          { label: "▸ ORACLE에 보고", next: "end", result: { c: 1, r: 0, t: 0, o: 1 }, g: 2, log: "LOG-016" },
          { label: "▸ 보고하지 않는다", next: "end", result: { c: 0, r: 0, t: 1, o: -2 }, g: -4, log: "LOG-016" },
        ]
      },
    }
  },
  "M-008": {
    id: "M-008", title: "관측중지",
    codename: "OBSERVATION STOP", threat: "DANGER",
    hero: "assets/images/missions/mission_m008_observation_stop_clean.webp?v=2",
    intel: { grid: "37.4663 N, 127.0419 E", depth: "SURFACE / -0.4 m", env: "TEMPORAL ANOMALY" },
    report: [
      { label: "현상 분류", value: "OBSERVER ANOMALY — NON EV-Σ", level: "danger" },
      { label: "시간 흐름", value: "감속 — 시간당 14분 손실", level: "danger" },
      { label: "구역 내 온도", value: "외부 대비 -7.3°C 강하", level: "warn" },
      { label: "초저주파 진동", value: "0.7Hz DETECTED — 가청 미달", level: "warn" },
      { label: "예상 생존률", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "ORACLE 분석", value: "세션 반복 종료 — 본부 차단", level: "info" }
    ],
    nodes: {
      start: {
        text: "기지 남동쪽 1.2km. 강도윤의 긴급 보고.\n\n\"지휘관. 직접 보셔야 합니다.\"\n\n도착하자 — 숲 한가운데, 반경 약 30m의 원형 구역.\n\n나무가 서 있지만 잎이 없습니다. 바닥의 눈이 녹아 김이 올라오고 있습니다. 한겨울인데.\n\n구역 안에 — 사슴 한 마리가 서 있습니다. 완전히 정지 상태.\n\n강도윤: \"30분째 저러고 있습니다. EV-Σ 감염 징후는 없습니다.\"",
        choices: [
          { label: "▸ 구역 안으로 진입", next: "enter_zone", sub: "구역 직접 진입", risk: "VERY HIGH", riskMode: "orders", icon: "crosshair" },
          { label: "▸ 외곽에서 계측 장비 설치", next: "perimeter", sub: "외곽 계측 장비 설치", risk: "HIGH", icon: "flask" },
          { label: "▸ ORACLE 원격 분석 요청", next: "oracle_remote", g: 2, sub: "ORACLE 원격 분석", risk: "MEDIUM", icon: "dish" },
        ]
      },
      enter_zone: {
        text: "구역 경계를 넘는 순간 — 공기가 바뀝니다.\n\n온도가 7도 높아집니다. 소리가 줄어듭니다. 자신의 심장 소리가 들립니다.\n\n사슴에게 다가갑니다. 눈이 뜨여 있지만 아무것도 보지 않습니다.\n숨을 쉬고 있지만 — 너무 느립니다. 분당 2회.\n\n강도윤이 손목시계를 봅니다.\n\"지휘관. 우리가 들어온 지 3분입니다.\"\n시계를 보여줍니다. 14분이 지나 있습니다.\n\n시간이 느려지고 있습니다.",
        choices: [
          { label: "▸ 더 안쪽으로", next: "anomaly" },
          { label: "▸ 즉시 철수", next: "exit_quick" },
        ]
      },
      anomaly: {
        text: "구역 중심부.\n\n나무 한 그루가 완전히 하얗게 변해 있습니다.\n수피가 아닙니다. 나무 자체가 — 마치 시간이 빠져나간 것처럼.\n\n발밑 토양에서 미세한 진동.\n\n그리고 — 단말기 화면이 켜집니다. 아무도 건드리지 않았는데.\n\n화면에 텍스트가 나타납니다:\n\n[관측 종료. 세션 범위 초과.]\n\n0.5초 후 화면이 꺼집니다.\n\n강도윤: \"...지금 뭘 본 겁니까?\"",
        choices: [
          { label: "▸ 화면을 캡처했다", next: "witness" },
          { label: "▸ 캡처 못 했다", next: "witness_memory" },
        ]
      },
      witness: {
        text: "캡처 이미지를 확인합니다.\n\n\"관측 종료. 세션 범위 초과.\"\n\nORACLE의 메시지가 아닙니다. 형식이 다릅니다.\n\nORACLE은 \"세션\"이라는 단어를 쓰지 않습니다.\n\"관측\"도 ORACLE의 용어가 아닙니다.\n\n누군가가 — ORACLE이 아닌 누군가가 — 이 구역을 만들었습니다.\n그리고 방금 당신이 그것을 봤다는 것을 알고 있습니다.\n\n[ORACLE: 해당 구역 데이터 접근이 차단되었습니다.]\n[ORACLE: 귀환하십시오. 이것은 명령입니다.]",
        choices: [{ label: "[ 기지 귀환 — 관측 데이터 확보 ]", next: "end", result: { c: 0, r: -1, t: 1, o: -3 }, g: -6, log: "LOG-OBS-ZONE" }]
      },
      witness_memory: {
        text: "캡처는 실패했습니다. 화면이 너무 빨리 꺼졌습니다.\n\n하지만 기억에 남았습니다.\n\n\"관측 종료. 세션 범위 초과.\"\n\n이 문장을 어디서 본 적이 있습니다.\nDPRK 블랙존 관련 데이터에서... ORACLE이 삭제한 파일의 메타데이터에서...\n\n서하은이 복구한 키워드 중 하나: 'GRANT'.\nGRANT — 임시 권한 부여.\n\n누군가가 ORACLE에 권한을 주었습니다.\n그리고 이 구역은 — 그 \"누군가\"의 능력이 흘러나온 흔적입니다.\n\n[ORACLE: 귀환하십시오.]",
        choices: [{ label: "[ 기지 귀환 — 기억만 확보 ]", next: "end", result: { c: 0, r: 0, t: 1, o: -2 }, g: -5, log: "LOG-OBS-ZONE" }]
      },
      exit_quick: {
        text: "즉시 구역을 벗어납니다.\n\n밖으로 나오자 시계가 정상으로 돌아옵니다.\n\n강도윤: \"4분 있었습니다. 안에서는 20분처럼 느껴졌습니다.\"\n\n구역은 여전히 존재합니다. 사슴도 여전히 서 있습니다.",
        choices: [{ label: "[ 기지 귀환 ]", next: "end", result: { c: 0, r: 0, t: 1, o: 0 }, g: -2, log: "LOG-OBS-ZONE" }]
      },
      perimeter: {
        text: "외곽에서 장비를 설치합니다. 온도계, 방사선 측정기, 음파 센서.\n\n결과:\n- 구역 내 온도: 외부 대비 -7.3°C\n- 방사선: 정상\n- 음파: 0.7Hz 초저주파 진동 (인간 가청 범위 미달)\n- 자기장: 비정상적 패턴 — 어떤 기존 모델과도 불일치\n\n임재혁 (무전): \"이 데이터... EV-Σ 패턴이 아닙니다. 아무 패턴과도 안 맞아요.\"",
        choices: [
          { label: "▸ 데이터를 ORACLE에 전송", next: "readings" },
          { label: "▸ 데이터를 로컬에만 저장", next: "local_save" },
        ]
      },
      readings: {
        text: "데이터를 ORACLE에 전송합니다.\n\n3초간 침묵.\n\n[ORACLE: 데이터 수신 완료.]\n[ORACLE: 해당 구역은 본부 관할로 이관됩니다.]\n[ORACLE: 지부 수준 접근을 차단합니다.]\n\n화면이 잠깁니다. 계측 장비의 원격 접속이 끊깁니다.\n\nORACLE이 데이터를 가져갔습니다. 그리고 문을 닫았습니다.\n\n임재혁: \"...왜 차단하는 겁니까?\"",
        choices: [
          { label: "▸ 접근 권한 복원 시도", next: "override" },
          { label: "▸ 본부 판단을 따른다", next: "comply" },
        ]
      },
      override: {
        text: "임재혁에게 접근 권한 복원을 지시합니다.\n\n임재혁: \"시도하겠습니다만...\"\n\n3분 후.\n\n\"안 됩니다. ORACLE이 아닌 다른 레벨에서 잠겨 있습니다.\"\n\"이건 ORACLE보다 상위 권한입니다.\"\n\nORACLE보다 상위?",
        choices: [{ label: "[ 기지 귀환 — 상위 권한 확인 ]", next: "end", result: { c: 0, r: -1, t: 1, o: -3 }, g: -5, log: "LOG-OBS-ZONE" }]
      },
      comply: {
        text: "\"알겠다. 본부 판단에 따르자.\"\n\n강도윤이 당신을 봅니다. 아무 말도 하지 않습니다.\n\n장비를 철수합니다. 구역은 남겨두고.\n\n돌아오는 길에 강도윤이 말합니다.\n\"지휘관. 저 구역... 함경북도 보고서에서 읽은 것과 같습니다.\"\n\"사람이 서 있었다는 그 구역.\"",
        choices: [{ label: "[ 기지 귀환 — ORACLE 지시 이행 ]", next: "end", result: { c: 0, r: 0, t: -1, o: 1 }, g: 2, log: "LOG-OBS-ZONE" }]
      },
      local_save: {
        text: "ORACLE에 전송하지 않고 로컬 장비에만 저장합니다.\n\n강도윤이 고개를 끄덕입니다.\n\n기지로 돌아와 임재혁에게만 데이터를 넘깁니다.\n\n임재혁: \"이 초저주파 패턴... DPRK 블랙존 위성 데이터에서 같은 걸 본 적 있습니다.\"\n\"ORACLE이 삭제하기 전에요.\"",
        choices: [{ label: "[ 기지 귀환 — 비공식 데이터 보관 ]", next: "end", result: { c: 0, r: -1, t: 1, o: -2 }, g: -4, log: "LOG-OBS-ZONE" }]
      },
      oracle_remote: {
        text: "[ORACLE: 원격 분석 프로토콜 가동...]\n[ORACLE: ...]\n[ORACLE: 해당 구역에 대한 분석이 차단되었습니다.]\n[ORACLE: 본부 관할 사안입니다. 접근하지 마십시오.]\n\n3초 침묵.\n\n[ORACLE: 이것은 EV-Σ와 무관한 현상입니다.]\n[ORACLE: 무관한 현상에 자원을 할당하지 마십시오.]\n\nEV-Σ와 무관하다는 걸 ORACLE은 어떻게 알고 있는가?\n분석도 하기 전에?",
        choices: [
          { label: "▸ 직접 확인하러 간다", next: "enter_zone", g: -3 },
          { label: "▸ ...알겠다", next: "denied" },
        ]
      },
      denied: {
        text: "돌아갑니다.\n\n하지만 질문이 남습니다.\n\nORACLE은 분석하지 않고 \"무관하다\"고 했습니다.\n그것은 이미 알고 있다는 뜻입니다.\n\nORACLE은 이 현상을 알고 있었고, 숨기고 있었습니다.",
        choices: [{ label: "[ 기지 귀환 — ORACLE 지시 이행 ]", next: "end", result: { c: 0, r: 0, t: 0, o: 1 }, g: 1, log: "LOG-OBS-ZONE" }]
      },
    }
  },
};Object.keys(M3).forEach(function(k){MISSIONS[k]=M3[k]})})();
