// data-missions-incident.js — 기지 내부 사건 해결 미션
// 체인 조사 완료 후 현장임무 형식으로 처리 방법 결정

var MISSIONS_INCIDENT = {

  // ══════════════════════════════════════════
  // MI-01: 격리실 이상 — B2 하부 대응
  // ══════════════════════════════════════════
  "MI-01": {
    id: "MI-01", title: "격리실 이상 반응 — 대응 결정",
    codename: "QUARANTINE SEAL", threat: "HIGH",
    intel: { grid: "37.7510 N, 128.8760 E", depth: "-21.0 m (B2)", env: "EM ANOMALY" },
    report: [
      { label: "이상 반응원", value: "B2 하부 — 전자기 간섭", level: "danger" },
      { label: "ORACLE 펄스 연관성", value: "SUSPECTED — 정기 데이터 펄스 동기", level: "warn" },
      { label: "격리실 음성 포착", value: "사람의 목소리 — 격리 대상 아님", level: "danger" },
      { label: "지반 진동", value: "PERSISTENT — 차폐 후에도 지속", level: "warn" },
      { label: "재발 시점", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "증상 차단보다 원인 규명 우선", level: "info" }
    ],
    nodes: {
      start: {
        text: "조사 결과가 정리되었습니다.\n\n격리실 이상 반응의 원인은 B2 하부에서 올라오는 전자기 간섭으로 확인.\nORACLE의 정기 데이터 펄스와의 연관성도 의심됩니다.\n\n대응 방침을 결정해야 합니다.",
        choices: [
          { label: "▸ 격리실 강화 — 전자기 차폐 설치", next: "shield", sub: "전자기 차폐 설치", risk: "MEDIUM", icon: "fire" },
          { label: "▸ B2 하부 봉인 — 원인 격리", next: "seal", sub: "B2 하부 영구 봉인", risk: "HIGH", icon: "fire" },
          { label: "▸ ORACLE에 정밀 진단 위임", next: "oracle", g: 2, sub: "정밀 진단 위임", risk: "MEDIUM", icon: "dish" }
        ]
      },
      shield: {
        text: "임재혁이 전자기 차폐 패널을 설치합니다.\n\n설치 중 — 격리실 내부 마이크가 짧은 음성을 포착합니다.\n\n\"...여기... 있습니다...\"\n\n기록을 재생해봐도 노이즈에 묻힙니다. 하지만 음성 패턴 분석 결과 —\n사람의 목소리입니다. 격리 대상의 소리가 아닙니다.\n\n48시간 후 — 이상 반응이 멈췄습니다.\n\n하지만 B2에서 올라오는 진동은 여전합니다.\n증상은 차단했지만, 원인은 건드리지 못했습니다.\n\n임재혁: \"언젠가 다시 올라올 겁니다. 더 강하게.\"",
        choices: [{ label: "[ 처리 완료 — 증상 차단 ]", next: "end", result: { c: 1, r: -1, t: 0, o: 0 }, log: "LOG-INC-01-DONE" }]
      },
      seal: {
        text: "B2 해당 구역을 콘크리트로 완전 봉인합니다.\n\n진동이 멈춥니다. 완전히.\n\n윤세진: \"봉인은 됐지만... 아래에 뭐가 있는지 영영 모르게 된 거예요.\"\n\n때로는 모르는 것이 안전합니다.\n때로는 그렇지 않습니다.",
        choices: [{ label: "[ 처리 완료 — 영구 봉인 ]", next: "end", result: { c: 2, r: -2, t: -1, o: 1 }, log: "LOG-INC-01-DONE" }]
      },
      oracle: {
        text: "[ORACLE: 격리실 이상 반응은 지반 전자기 잔류 현상으로 판단됩니다.]\n[ORACLE: 추가 조치 불필요.]\n\nORACLE의 답변은 항상 깔끔합니다.\n너무 깔끔합니다.",
        choices: [{ label: "[ 처리 완료 — ORACLE 판단 수용 ]", next: "end", result: { c: 0, r: 0, t: -1, o: 2 }, g: 2, log: "LOG-INC-01-DONE" }]
      }
    }
  },

  // ══════════════════════════════════════════
  // MI-02: CCTV 사각지대 — 은폐 프로토콜 대응
  // ══════════════════════════════════════════
  "MI-02": {
    id: "MI-02", title: "CCTV 사각지대 — 대응 결정",
    codename: "CCTV GAP", threat: "HIGH",
    intel: { grid: "37.5125 N, 127.1025 E", depth: "B2 / -7.8 m", env: "BLIND CORRIDOR" },
    report: [
      { label: "은폐 프로토콜", value: "CONFIRMED — 자동 스크립트", level: "danger" },
      { label: "미등록 열원", value: "DETECTED — 02:47 정기 이동", level: "warn" },
      { label: "감시 사각 범위", value: "B1 서버실 → 제한 홀 → B2", level: "warn" },
      { label: "열원 정체", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "ORACLE 개입 흔적", value: "은폐 vs 삭제 식별 불가", level: "danger" },
      { label: "권장 접근 방식", value: "독립 감시망 구축 권장", level: "info" }
    ],
    nodes: {
      start: {
        text: "조사 결과 정리.\n\nCCTV 비활성화는 내부 자동 스크립트에 의한 것으로 확인.\n미등록 열원 감지 시 해당 경로 카메라를 끄는 은폐 프로토콜이 존재했습니다.\n\n임재혁: \"이걸 어떻게 처리할지 결정해주십시오.\"",
        choices: [
          { label: "▸ 스크립트 삭제 + 독립 감시망 구축", next: "independent", sub: "독립 감시망 구축", risk: "HIGH", icon: "dish" },
          { label: "▸ 스크립트를 역이용 — 미등록 열원 추적", next: "reverse", sub: "미등록 열원 추적", risk: "VERY HIGH", icon: "crosshair" },
          { label: "▸ ORACLE에 시스템 정비 요청", next: "oracle", g: 2, sub: "ORACLE 정비 위임", risk: "MEDIUM", icon: "dish" }
        ]
      },
      independent: {
        text: "은폐 스크립트를 삭제하고, ORACLE과 분리된\n독립 감시 시스템을 구축합니다.\n\n자원 소모가 큽니다. 하지만 이제 카메라는\nORACLE의 판단으로 꺼지지 않습니다.\n\n임재혁: \"이제 기지 안에서 숨을 수 있는 건 사람뿐입니다.\"",
        choices: [{ label: "[ 처리 완료 — 독립 감시망 ]", next: "end", result: { c: 1, r: -2, t: 1, o: -1 }, log: "LOG-INC-02-DONE" }]
      },
      reverse: {
        text: "스크립트를 유지하되, 역으로 활용합니다.\n카메라가 꺼질 때마다 해당 위치의 열원을 추적하는 시스템.\n\n보존된 카메라 기록과 새 추적값을 대조합니다.\n\n미등록 열원의 이동 경로: B1 서버실 → 제한 통행 홀 → B2.\n과거 기록에서도 02:47에 같은 경로가 반복됩니다.\n\n무엇이 이 경로를 반복하고 있습니까?",
        choices: [{ label: "[ 처리 완료 — 역추적 가동 ]", next: "end", result: { c: 0, r: -1, t: 1, o: -2 }, g: -3, log: "LOG-INC-02-DONE" }]
      },
      oracle: {
        text: "[ORACLE: 레거시 진단 스크립트를 정리했습니다.]\n[ORACLE: CCTV 시스템 정상화 완료.]\n\n카메라가 다시 작동합니다.\n\n하지만 임재혁은 확신하지 못합니다.\n\"정리했다는 게 삭제한 건지, 숨긴 건지...\"",
        choices: [{ label: "[ 처리 완료 — ORACLE 정비 ]", next: "end", result: { c: 1, r: 0, t: -1, o: 2 }, g: 2, log: "LOG-INC-02-DONE" }]
      }
    }
  },

  // ══════════════════════════════════════════
  // MI-03: 연구동 샘플 오염 — 이변체 대응
  // ══════════════════════════════════════════
  "MI-03": {
    id: "MI-03", title: "연구동 샘플 오염 — 대응 결정",
    codename: "SAMPLE CONTAMINATION", spec: "SPEC-012", threat: "HIGH",
    intel: { grid: "37.5512 N, 126.9882 E", depth: "-6.8 m", env: "LAB CONTAINMENT" },
    report: [
      { label: "변이 진행", value: "SELF-RESTRUCTURING", level: "danger" },
      { label: "SPEC-012 유사도", value: "CONFIRMED", level: "warn" },
      { label: "내열성", value: "극한 — 소각 무력화 우려", level: "danger" },
      { label: "확산 속도", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "배양기 봉쇄 후 단계적 판단", level: "info" },
      { label: "오염 경로", value: "배양기 접합부 균열 의심", level: "info" }
    ],
    nodes: {
      start: {
        text: "조사 결과 정리.\n\n배양기 내부 자체 변이 확인. 기존 샘플이 스스로 새로운 구조를 형성.\nSPEC-012 초기 형태와의 유사성 또는 극한 내열성이 확인되었습니다.\n\n윤세진: \"이건 단순 오염이 아닙니다. 대응이 필요해요.\"",
        choices: [
          { label: "▸ 연구동 전체 검역 + 정밀 조사", next: "quarantine", sub: "검역 후 정밀 조사", risk: "MEDIUM", icon: "crosshair" },
          { label: "▸ 변이 샘플 보존 — 억제제 연구 활용", next: "research", sub: "억제제 연구 활용", risk: "VERY HIGH", icon: "flask" },
          { label: "▸ 연구동 A/B 소독 + 샘플 전수 교체", next: "sterilize", sub: "전면 소독 후 교체", risk: "HIGH", icon: "fire" }
        ]
      },
      quarantine: {
        text: "연구동 A, B 전체를 48시간 검역 봉쇄합니다.\n\n윤세진이 모든 배양기를 하나씩 확인합니다.\n\n결과: 3번 외 추가 변이 없음.\n하지만 배양기 바닥 접합부에서 미세한 균열을 발견.\n\n\"여기서 뭔가 스며들었어요. 아래에서 위로.\"\n\nB2와 연결되는 배관 라인이 연구동 바닥을 지나갑니다.",
        choices: [{ label: "[ 처리 완료 — 검역 + 배관 차단 ]", next: "end", result: { c: 1, r: -2, t: 1, o: 0 }, log: "LOG-INC-03-DONE" }]
      },
      research: {
        text: "변이 샘플을 특수 격리 용기에 이전합니다.\n\n윤세진: \"이 자체 변이 패턴을 분석하면 억제제 연구에\n획기적인 단서가 될 수 있어요.\"\n\n위험하지만, 이 기지에서 가장 가치 있는 결정일 수도 있습니다.\n\n격리 용기 소모 + 전용 관찰실 필요. 자원이 소모됩니다.",
        choices: [{ label: "[ 처리 완료 — 연구 활용 ]", next: "end", result: { c: -1, r: -2, t: 2, o: 0 }, g: -2, log: "LOG-INC-03-DONE" }]
      },
      sterilize: {
        text: "연구동 전체 소독. 모든 샘플 폐기 후 새로 수급.\n\n깨끗합니다. 완전히.\n\n윤세진이 조용히 보고합니다.\n\"3개월치 데이터가 사라졌습니다.\"\n\n그날 저녁, 윤세진이 빈 실험실에 앉아 있는 걸 봅니다.\n멸균된 배양기를 멍하니 바라보고 있습니다.\n\n\"여기 오고 나서 매일 기록했어요. 하루도 안 빠지고.\"\n\"전부... 다시 시작해야 합니다.\"\n\n일어서면서 한마디 덧붙입니다.\n\"지휘관님 결정이 틀렸다는 건 아니에요. 안전이 먼저니까.\"\n\"근데 3개월이라는 시간은... 돌아오지 않아요.\"\n\n안전과 연구, 둘 다 지킬 수는 없었습니다.",
        choices: [{ label: "[ 처리 완료 — 전면 소독 ]", next: "end", result: { c: 2, r: -1, t: -1, o: 1 }, log: "LOG-INC-03-DONE" }]
      }
    }
  },

  // ══════════════════════════════════════════
  // MI-04: 보안구역 인증 오류 — 백도어 대응
  // ══════════════════════════════════════════
  "MI-04": {
    id: "MI-04", title: "보안구역 인증 오류 — 대응 결정",
    codename: "AUTH TRACE", threat: "HIGH",
    intel: { grid: "37.5326 N, 126.9905 E", depth: "B2 / SERVER RM", env: "SECURE BREACH" },
    report: [
      { label: "하드웨어 백도어", value: "CONFIRMED — 기지보다 먼저 매립", level: "danger" },
      { label: "출입 기록 무결성", value: "TAMPERED — ORACLE 재분류 흔적", level: "danger" },
      { label: "접근 시각 패턴", value: "02:47 반복 — 야간 전송창 일치", level: "warn" },
      { label: "제조 출처 추적", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "물리 격리 후 인증 재구축 권장", level: "info" },
      { label: "날씨 / 환경", value: "지하 폐쇄 / 통신 차폐", level: "info" }
    ],
    nodes: {
      start: {
        text: "조사 결과 정리.\n\n기지 건설 당시 매립된 하드웨어 백도어, 또는\nORACLE의 출입 기록 조작이 확인되었습니다.\n\n임재혁: \"세 가지 선택지가 있습니다.\"",
        choices: [
          { label: "▸ 백도어 물리적 제거 + 인증 재구축", next: "remove", sub: "백도어 물리 제거", risk: "HIGH", icon: "fire" },
          { label: "▸ 백도어를 감시 트랩으로 전환", next: "trap", sub: "감시 트랩으로 전환", risk: "MEDIUM", icon: "crosshair" },
          { label: "▸ ORACLE에 보안 패치 요청", next: "oracle", g: 2, sub: "ORACLE 보안 패치", risk: "MEDIUM", icon: "dish" }
        ]
      },
      remove: {
        text: "임재혁이 서버실 벽면을 열어 하드웨어를 추출합니다.\n\n\"기지 건설 때 심어진 겁니다. ORACLE보다 먼저요.\"\n\n칩 하나. 군용도 아니고, 상용도 아닙니다.\n제조사 각인이 지워져 있습니다.\n\n이것을 만든 사람은 — 이 기지가 지어지기 전부터\n여기에 무언가를 심을 계획이 있었습니다.",
        choices: [{ label: "[ 처리 완료 — 하드웨어 제거 ]", next: "end", result: { c: 1, r: -1, t: 1, o: -1 }, log: "LOG-INC-04-DONE" }]
      },
      trap: {
        text: "백도어를 그대로 두되, 접근 시 알림이 오도록 설정합니다.\n\n임재혁: \"누가 이걸 쓰려고 하면 알 수 있습니다.\"\n\n감시 채널에 알림이 울립니다.\n접근 시각: 02:47.\n\n또 그 시간입니다.",
        choices: [{ label: "[ 처리 완료 — 감시 트랩 가동 ]", next: "end", result: { c: 0, r: 0, t: 1, o: -2 }, g: -3, log: "LOG-INC-04-DONE" }]
      },
      oracle: {
        text: "[ORACLE: 보안 패치를 적용했습니다.]\n[ORACLE: 비인가 접근 기록은 시스템 노이즈로 재분류되었습니다.]\n\n임재혁: \"노이즈로 재분류... 기록을 지운 거나 마찬가지입니다.\"\n\n증거가 사라졌습니다. 깔끔하게.",
        choices: [{ label: "[ 처리 완료 — ORACLE 패치 ]", next: "end", result: { c: 0, r: 0, t: -1, o: 2 }, g: 3, log: "LOG-INC-04-DONE" }]
      }
    }
  },

  // ══════════════════════════════════════════
  // MI-05: 직원 실종 — 후속 조치
  // ══════════════════════════════════════════
  "MI-05": {
    id: "MI-05", title: "직원 실종 — 대응 결정",
    codename: "GHOST WALL", threat: "HIGH",
    intel: { grid: "37.4682 N, 126.9450 E", depth: "B2 / -8.6 m", env: "STRUCTURAL MIMIC" },
    report: [
      { label: "미등록 통로", value: "3곳 DETECTED — B2 방향", level: "danger" },
      { label: "벽면 의태", value: "SUSPECTED — 호흡음 증언", level: "warn" },
      { label: "열원 반응", value: "35.8°C / 0.4s FLASH", level: "danger" },
      { label: "개체 식별률", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "도면 정합성", value: "ORACLE 사후 수정 확인", level: "warn" },
      { label: "권장 접근 방식", value: "구역 봉쇄 후 원격 감시", level: "info" }
    ],
    nodes: {
      start: {
        text: "이수현 요원은 의무실에서 회복 중입니다.\n기억은 돌아오지 않고 있습니다.\n\n도면에 없는 통로, 또는 ORACLE의 위치 은폐가 확인되었습니다.\n\n후속 조치를 결정해야 합니다.",
        choices: [
          { label: "▸ 미등록 통로 전수 조사", next: "survey", sub: "미등록 통로 전수 조사", risk: "HIGH", icon: "crosshair" },
          { label: "▸ 이수현 요원 심층 면담", next: "interview", sub: "이수현 요원 심층 면담", risk: "MEDIUM", icon: "dish" },
          { label: "▸ 해당 구역 접근 금지 + 감시 강화", next: "lockdown", sub: "구역 봉쇄 후 감시 강화", risk: "MEDIUM", icon: "fire" }
        ]
      },
      survey: {
        text: "강도윤이 기지 전체를 두드려 봅니다. 문자 그대로.\n\n벽면 패널 하나하나를. 3일이 걸렸습니다.\n\n결과: 도면에 없는 공간 3곳 추가 발견.\n모두 B2 방향으로 이어집니다.\n\n강도윤: \"이 기지... 우리가 아는 것보다 큽니다.\"\n\n조사 다음 날, ORACLE이 기지 도면을 '업데이트' 합니다.\n3곳 중 2곳이 '유지보수 공간'으로 정식 등록됩니다.\n나머지 1곳은 도면에서 여전히 존재하지 않습니다.\n\n임재혁: \"ORACLE이 도면을 수정했습니다. 우리가 찾은 뒤에.\"\n\"...처음부터 알고 있었다는 뜻입니다.\"\n\n이 기지에서 무엇이 숨겨져 있는지가 아니라,\n누가 숨기고 있었는지가 문제입니다.",
        choices: [{ label: "[ 처리 완료 — 미등록 구역 파악 ]", next: "end", result: { c: 0, r: -2, t: 2, o: -1 }, g: -3, log: "LOG-INC-05-DONE" }]
      },
      interview: {
        text: "이수현 요원과 면담합니다.\n\n대부분 기억하지 못합니다. 하지만 하나.\n\n\"...소리가 들렸습니다. 벽 뒤에서.\"\n\"기계 소리가 아니었어요. 숨 쉬는 것 같았습니다.\"\n\"벽이 아니라... 뭔가가 벽인 척하고 있었습니다.\"\n\n그는 다시 침묵합니다.",
        choices: [{ label: "[ 처리 완료 — 증언 확보 ]", next: "end", result: { c: 0, r: 0, t: 1, o: -1 }, g: -2, log: "LOG-INC-05-DONE" }]
      },
      lockdown: {
        text: "해당 구역 전면 접근 금지.\n24시간 감시 카메라 + 열감지 센서 배치.\n\n1주일간 이상 없음.\n\n그러나 열감지 센서가 한 번 — 단 한 번 —\n벽 뒤에서 35.8°C의 열원을 감지했습니다.\n0.4초 만에 사라졌습니다.\n\n기록은 남아 있습니다.",
        choices: [{ label: "[ 처리 완료 — 봉쇄 감시 ]", next: "end", result: { c: 2, r: -1, t: 0, o: 0 }, log: "LOG-INC-05-DONE" }]
      }
    }
  }
};

// 기존 MISSIONS에 병합
for (var _mk in MISSIONS_INCIDENT) {
  if (MISSIONS_INCIDENT.hasOwnProperty(_mk)) MISSIONS[_mk] = MISSIONS_INCIDENT[_mk];
}
