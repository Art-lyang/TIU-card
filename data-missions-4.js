// data-missions-4.js — 현장 임무 M-009: SPEC-004 Seed Spreader 제거 작전
(function(){var M4={
  "M-009": {
    id: "M-009", title: "SPEC-004 제거 작전",
    codename: "SEED SPREADER", spec: "SPEC-004", threat: "DANGER",
    hero: "assets/images/missions/mission_m009_seed_spreader_clean.webp",
    intel: { grid: "37.6512 N, 127.0498 E", depth: "-2.0 m", env: "SPORE BLIGHT" },
    report: [
      { label: "포자 확산", value: "ACTIVE EMISSION", level: "danger" },
      { label: "EV-Σ 산포", value: "CONFIRMED", level: "danger" },
      { label: "흡입 감염 위험", value: "VERY HIGH", level: "danger" },
      { label: "2차 폭발 방출", value: "소각 시 발생 — 방호복 필수", level: "warn" },
      { label: "확산 속도", value: "산출 불가 — 표본 부족", level: "err" },
      { label: "권장 접근 방식", value: "500m 격리 후 단계적 소각", level: "info" }
    ],
    nodes: {
      start: {
        text: "봉쇄선 북동 2.4km. 윤세진이 분석한 좌표로 이동.\n\n나무가 없다. 풀도 없다. 반경 수백 미터가 회색 황무지.\n\n중앙에 — 높이 3m의 형체. 식물처럼 보이지만 내부가 맥동하고 있다.\n상부에서 불규칙하게 포자 구름이 분출된다.\n\nSPEC-004. Seed Spreader.\n\n윤세진 (무전): \"이것이 바이러스의 근원입니다. 이변체를 만드는 EV-Σ를 퍼뜨리는 산포체예요.\"\n\"봉쇄선 이쪽에서 발견됐다는 건... 이미 침투했다는 뜻이에요.\"\n\n강도윤: \"확보가 아닙니다. 이건 제거해야 합니다.\"\n\n[ORACLE: 경고 — SPEC-004 소각 시 폭발적 2차 포자 방출 위험. 방호복 착용 필수.]",
        choices: [
          { label: "▸ 전면 소각 — 즉시 제거", next: "burn_direct", sub: "즉시 제거", risk: "HIGH", icon: "fire" },
          { label: "▸ 단계적 접근 — 토양 처리 후 소각", next: "phased", sub: "토양 처리 후 소각", risk: "MEDIUM", icon: "fire" },
          { label: "▸ ORACLE 원격 타격 요청", next: "oracle_strike", g: 2, sub: "직접 개입 최소화", risk: "VERY HIGH", riskMode: "fixed", icon: "dish" }
        ]
      },
      burn_direct: {
        text: "방호복 착용. 강도윤이 화염 방사기를 준비한다.\n\n거리 50m에서 화염을 집중한다.\n\nSeed Spreader의 표면이 타오른다. 내부 조직이 수축하며 —\n\n폭발.\n\n포자 구름이 사방으로 분출된다. 2차 산포.\n\n급히 후퇴한다. 방호복 필터가 포자를 걸러내지만, 기준치의 8배.\n\n30분 후, 소각 지점으로 돌아온다.\n\nSeed Spreader는 소멸했다. 하지만 반경 200m의 토양이 포자로 오염되었다.\n\n윤세진: \"산포체는 제거했지만... 토양 오염이 심각해요.\"\n\"바람이 불면 이 포자들이 다시 퍼질 수 있어요.\"",
        choices: [
          { label: "▸ 오염 토양도 소각한다", next: "burn_soil" },
          { label: "▸ 토양 샘플만 확보하고 철수", next: "sample_retreat" }
        ]
      },
      burn_soil: {
        text: "오염 토양 전역을 소각한다. 3시간의 작업.\n\n강도윤의 화염 방사기 연료가 바닥난다.\n\n위성 관측 결과 — 소각 구역의 포자 잔류량 85% 감소.\n완전 제거는 아니지만, 재성장 가능성은 낮다.\n\n윤세진: \"이것이 유일한 개체가 아닐 거예요.\"\n\"봉쇄선 안쪽에 더 있을 수 있어요. Silent Belt 경계에서 넘어온 거라면...\"\n\n하나는 제거했다. 하지만 이것이 시작일 수 있습니다.",
        choices: [
          { label: "[ 기지 귀환 — 산포체 + 토양 소각 완료 ]", next: "end",
            result: { c: 2, r: -2, t: 1, o: 0 }, log: "LOG-026" }
        ]
      },
      sample_retreat: {
        text: "토양 샘플을 확보하고 후퇴한다.\n\n윤세진이 연구실에서 분석할 수 있는 데이터.\n하지만 오염 토양은 그대로 남아 있다.\n\n강도윤: \"바람이 바뀌기 전에 토양 처리가 필요합니다.\"\n\n시간이 남아 있을까.",
        choices: [
          { label: "[ 기지 귀환 — 산포체 제거, 토양 미처리 ]", next: "end",
            result: { c: 1, r: -1, t: 0, o: 0 }, log: "LOG-026" }
        ]
      },
      phased: {
        text: "강도윤이 고개를 끄덕인다. \"현명한 판단입니다.\"\n\n먼저 Seed Spreader 주변 토양에 억제제를 살포한다.\n윤세진이 제조한 EV-Σ 프리온 억제 화합물.\n\n30분 대기. 억제제가 토양에 침투한다.\n\n그 다음 — 소각 개시.\n\nSeed Spreader가 타오른다. 2차 포자가 분출되지만 —\n억제제가 도포된 토양 위로 떨어진 포자들이 발아하지 않는다.\n\n폭발적 확산이 억제되었다.\n\n완전 소각까지 40분. 잔해를 확인한다.\n\n뿌리 구조가 지하 2m까지 뻗어 있었다. 이것이 봉쇄선을 뚫고 들어온 경로.\n\n윤세진: \"뿌리를 통해 이동한 거예요. 봉쇄선 지하로.\"\n\"지상 봉쇄만으로는 이것을 막을 수 없어요.\"",
        choices: [
          { label: "[ 기지 귀환 — 안전 소각 성공 ]", next: "end",
            result: { c: 2, r: -1, t: 2, o: 0 }, log: "LOG-026" }
        ]
      },
      oracle_strike: {
        text: "[ORACLE: SPEC-004 원격 타격 요청을 접수합니다.]\n[ORACLE: 위성 유도 소이탄 투하 — 승인 대기...]\n\n3분 후.\n\n[ORACLE: 승인 완료. 투하 예정: 120초 후. 반경 300m 밖으로 대피하십시오.]\n\n대피 완료. 하늘에서 섬광.\n\n착탄. 소이탄이 Seed Spreader를 직격한다.\n\n폭발. 화염이 반경 100m를 덮는다.\n\n그러나 — 폭발의 열기와 충격파가 포자를 상공으로 밀어 올린다.\n\n포자 구름이 바람을 타고 남서쪽으로 이동하기 시작한다.\n\n봉쇄선 방향.\n\n강도윤: \"...봉쇄선 쪽으로 가고 있습니다.\"\n\n[ORACLE: 작전 성공. 대상 소멸 확인.]\n[ORACLE: 부차적 포자 확산은 허용 범위 내로 판단됩니다.]\n\n허용 범위? 윤세진의 얼굴이 창백하다.\n\n\"저 포자가 마을에 닿으면... 사람들이...\"\n\nORACLE은 산포체 하나를 제거했다.\n그리고 그 과정에서 포자를 봉쇄선 너머로 보냈다.",
        choices: [
          { label: "[ 기지 귀환 — ORACLE 타격 완료 ]", next: "end",
            result: { c: 1, r: 0, t: -1, o: 2 }, g: 3, log: "LOG-026" }
        ]
      }
    }
  }
};Object.keys(M4).forEach(function(k){MISSIONS[k]=M4[k]})})();
