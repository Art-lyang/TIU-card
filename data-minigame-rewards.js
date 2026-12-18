(function(){
  var minigames = {
    "M-002": {
      start: {
        analyze: { key: "signal_scan", type: "signal" }
      }
    },
    "MI-01": {
      start: {
        shield: { key: "seal_sequence", type: "sequence" },
        seal: { key: "seal_sequence", type: "sequence" },
        oracle: { key: "seal_sequence", type: "sequence" }
      }
    },
    "MI-04": {
      start: {
        remove: { key: "authority_trace", type: "breach" },
        trap: { key: "worm_inject", type: "crawler" },   // 감시 트랩 전환 = 역침투 웜 주입 (그리드 크롤러)
        oracle: { key: "authority_trace", type: "breach" }
      }
    }
  };

  var rewards = {
    "M-002": {
      great: { result: { o: 1 }, log: ["LOG-MG-011-AUDIO", "LOG-MG-DLG-SEJIN-SIGNAL"] },
      success: { result: { o: 1 }, log: "LOG-MG-011-AUDIO" },
      partial: { result: { o: 0 } },
      fail: { result: { t: -1 } }
    },
    "MI-01": {
      great: { result: { c: 1, o: 1 }, log: ["LOG-MG-INC-01-SEAL", "LOG-MG-DLG-JAEHYUK-SEAL"] },
      success: { result: { c: 1 }, log: "LOG-MG-INC-01-SEAL" },
      partial: { result: { r: -1 } },
      fail: { result: { c: -1, r: -1 } }
    },
    "MI-04": {
      great: { result: { o: 1, t: 1 }, log: ["LOG-MG-INC-04-TRACE", "LOG-MG-DLG-HAEUN-TRACE"] },
      success: { result: { o: 1 }, log: "LOG-MG-INC-04-TRACE" },
      partial: { result: {} },
      fail: { result: { o: -1, t: -1 } }
    }
  };

  var narratives = {
    "M-002": {
      eliminate: {
        great: {
          textSuffix: "[신호 정렬: 대성공]\n정렬된 파형 위로 실제 발성 지점이 하나만 또렷하게 떠오른다.\n강도윤은 망설이지 않고 그 지점을 향해 사격한다.\n총성이 멎은 뒤에도 잔향은 남지만, 적어도 지금 방금 쓰러진 것이 무엇인지는 분명하다.",
          endLabel: "[ 기지 귀환 — 핵심 발성원 제거 ]"
        },
        success: {
          textSuffix: "[신호 정렬: 성공]\n발성 지점이 좁혀진다. 강도윤은 지체 없이 사격하고 숲은 다시 조용해진다.\n개체의 제거는 확인했다. 복제된 목소리만으로 실종자의 마지막 순간까지 알 수는 없다.",
          endLabel: "[ 기지 귀환 — 제거 완료 ]"
        },
        partial: {
          textSuffix: "[신호 정렬: 부분 성공]\n신호는 맞췄지만 잡음이 끝까지 남는다.\n강도윤은 위협을 제거했지만, 당신의 귀에는 부하의 목소리와 비명이 겹친 채 남아 있다.",
          endLabel: "[ 기지 귀환 — 제거 완료 / 음성 잔향 지속 ]"
        },
        fail: {
          textSuffix: "[신호 정렬: 실패]\n판형 정렬에 실패한 채 진입한다. 강도윤은 결국 가장 위험한 지점을 먼저 쏘는 수밖에 없다.\n현장팀이 개체 제거를 확인했다. 잡음 때문에 복제 음성의 세부만은 검증하지 못한다.",
          endLabel: "[ 기지 귀환 — 제거 완료 / 발성 검증 실패 ]"
        }
      },
      capture: {
        great: {
          textSuffix: "[신호 정렬: 대성공]\n정렬된 파형 덕분에 격리 상자를 투입할 타이밍이 정확해진다.\n개체 반응은 거칠지만, 살아 있는 표본과 명확한 발성 패턴이 함께 확보된다.",
          endLabel: "[ 기지 귀환 — 표본 확보 / 발성 패턴 완비 ]"
        },
        success: {
          textSuffix: "[신호 정렬: 성공]\n격리 시점이 맞아떨어진다. 표본은 확보됐고, 발성 패턴 일부도 기록된다.",
          endLabel: "[ 기지 귀환 — 표본 확보 ]"
        },
        partial: {
          textSuffix: "[신호 정렬: 부분 성공]\n포획은 성공하지만 발성 데이터 일부가 잡음에 묻힌다.\n표본은 남았으나 분석 가치는 예상보다 낮다.",
          endLabel: "[ 기지 귀환 — 표본 확보 / 데이터 불완전 ]"
        },
        fail: {
          textSuffix: "[신호 정렬: 실패]\n포획 절차는 유지했지만 발성 정렬이 틀어진다.\n표본은 확보됐으나 핵심 패턴은 놓쳤고, 격리 비용만 커진다.",
          endLabel: "[ 기지 귀환 — 표본 확보 / 핵심 패턴 누락 ]"
        }
      },
      analyze: {
        great: {
          textSuffix: "[신호 정렬: 대성공]\n윤세진의 분석과 현장 정렬값이 정확히 겹친다.\n부하의 음성층과 개체 고유 파형이 분리되며, ORACLE 보고서보다 한 단계 선명한 결론이 남는다.",
          endLabel: "[ 기지 귀환 — 정밀 분석 완료 ]"
        },
        success: {
          textSuffix: "[신호 정렬: 성공]\n분석값이 안정되고 ORACLE 결론을 현장 기준으로 보강한다.\n의미 있는 교차검증이 남는다.",
          endLabel: "[ 기지 귀환 — 분석 완료 ]"
        },
        partial: {
          textSuffix: "[신호 정렬: 부분 성공]\n분석은 끝났지만 신호층이 완전히 분리되지는 않는다.\n결론은 확보됐으나, 기록엔 잡음이 남는다.",
          endLabel: "[ 기지 귀환 — 분석 완료 / 기록 불안정 ]"
        },
        fail: {
          textSuffix: "[신호 정렬: 실패]\nORACLE 분석은 받았지만 현장 교차검증은 무너진다.\n보고서는 남지만, 당신은 그 결론을 완전히 믿지 못한다.",
          endLabel: "[ 기지 귀환 — ORACLE 분석 수신 ]"
        }
      }
    },
    "MI-01": {
      shield: {
        great: {
          textSuffix: "[봉인 시퀀스: 대성공]\n차단 순서가 완벽하게 맞아떨어진다.\n잔류 진동도 빠르게 가라앉고, 임재혁은 이번엔 제대로 막았다고 짧게 중얼거린다.",
          endLabel: "[ 처리 완료 — 증상 차단 안정화 ]"
        },
        success: {
          textSuffix: "[봉인 시퀀스: 성공]\n증상은 차단되고 격리실은 다시 안정권에 들어간다.",
          endLabel: "[ 처리 완료 — 증상 차단 ]"
        },
        partial: {
          textSuffix: "[봉인 시퀀스: 부분 성공]\n차단은 됐지만 보조 잠금이 늦게 걸린다.\n당장 위험하진 않지만, 아래층 잔류 반응은 완전히 죽지 않는다.",
          endLabel: "[ 처리 완료 — 증상 차단 / 잔류 반응 경고 ]"
        },
        fail: {
          textSuffix: "[봉인 시퀀스: 실패]\n차단 절차가 꼬이며 격리실이 한 차례 더 흔들린다.\n현 상황은 수습했지만, 원인부 차단에는 실패했다는 인상이 짙게 남는다.",
          endLabel: "[ 처리 완료 — 임시 차단 / 원인 미확인 ]"
        }
      },
      seal: {
        great: {
          textSuffix: "[봉인 시퀀스: 대성공]\n봉인 절차가 정확히 들어맞으며 B2 하부가 영구 차단 상태로 넘어간다.\n임재혁도 이 정도면 다시 열릴 가능성이 낮다고 판단한다.",
          endLabel: "[ 처리 완료 — 영구 봉인 확정 ]"
        },
        success: {
          textSuffix: "[봉인 시퀀스: 성공]\n하부 구역은 예정대로 영구 봉인된다.",
          endLabel: "[ 처리 완료 — 영구 봉인 ]"
        },
        partial: {
          textSuffix: "[봉인 시퀀스: 부분 성공]\n봉인은 완료됐지만 일부 절차를 수동 보정으로 메웠다.\n겉으로는 닫혔지만, 구조적 불안은 조금 남는다.",
          endLabel: "[ 처리 완료 — 영구 봉인 / 수동 보정 ]"
        },
        fail: {
          textSuffix: "[봉인 시퀀스: 실패]\n예정된 절차대로는 닫지 못해 강제 차단으로 마무리한다.\n외형상 봉인은 됐지만, 당신은 이걸 완전한 봉인으로 부르지 못한다.",
          endLabel: "[ 처리 완료 — 강제 봉인 / 불완전 ]"
        }
      },
      oracle: {
        great: {
          textSuffix: "[봉인 시퀀스: 대성공]\nORACLE 자동 판단과 현장 입력값이 정확히 맞물린다.\n이번엔 기계 판단이 아니라, 기계 판단을 검증한 결과처럼 보인다.",
          endLabel: "[ 처리 완료 — ORACLE 판단 수용 / 검증 완료 ]"
        },
        success: {
          textSuffix: "[봉인 시퀀스: 성공]\nORACLE 판단은 무리 없이 적용된다.",
          endLabel: "[ 처리 완료 — ORACLE 판단 수용 ]"
        },
        partial: {
          textSuffix: "[봉인 시퀀스: 부분 성공]\nORACLE 조치는 수행됐지만 현장 체감은 완전히 따라오지 않는다.\n정리는 됐으나 찝찝함이 남는다.",
          endLabel: "[ 처리 완료 — ORACLE 조치 완료 ]"
        },
        fail: {
          textSuffix: "[봉인 시퀀스: 실패]\nORACLE 조치를 그대로 따랐지만 입력값 교차확인에 실패한다.\n조치는 끝났어도, 정말 정리된 건지 누구도 단언하지 못한다.",
          endLabel: "[ 처리 완료 — ORACLE 조치 / 현장 검증 실패 ]"
        }
      }
    },
    "MI-04": {
      remove: {
        great: {
          textSuffix: "[권한 추적: 대성공]\n하드웨어 제거와 동시에 권한 사슬까지 깨끗하게 추적된다.\n누가 이 장치를 숨겼는지에 가까운 흔적이 남는다.",
          endLabel: "[ 처리 완료 — 하드웨어 제거 / 권한 사슬 확보 ]"
        },
        success: {
          textSuffix: "[권한 추적: 성공]\n하드웨어는 제거됐고, 추적 로그도 기본선은 확보된다.",
          endLabel: "[ 처리 완료 — 하드웨어 제거 ]"
        },
        partial: {
          textSuffix: "[권한 추적: 부분 성공]\n물리 제거는 끝났지만 추적 체인은 도중에 흐려진다.\n증거는 남았으나, 누군가 일부를 지운 흔적이 보인다.",
          endLabel: "[ 처리 완료 — 하드웨어 제거 / 추적 불완전 ]"
        },
        fail: {
          textSuffix: "[권한 추적: 실패]\n제거는 해냈지만 핵심 추적 고리를 놓친다.\n당장 위험은 사라졌어도, 누가 심었는지는 다시 어둠 속으로 들어간다.",
          endLabel: "[ 처리 완료 — 하드웨어 제거 / 추적 실패 ]"
        }
      },
      trap: {
        great: {
          textSuffix: "[권한 추적: 대성공]\n감시 트랩은 그대로 살아 있고, 접근 주체를 특정할 수 있을 만큼 선명한 권한 흔적이 남는다.",
          endLabel: "[ 처리 완료 — 감시 트랩 가동 / 추적선 확보 ]"
        },
        success: {
          textSuffix: "[권한 추적: 성공]\n트랩은 정상적으로 작동 대기 상태에 들어간다.",
          endLabel: "[ 처리 완료 — 감시 트랩 가동 ]"
        },
        partial: {
          textSuffix: "[권한 추적: 부분 성공]\n트랩은 걸었지만 추적 버퍼 일부가 비어 있다.\n다음 접근은 잡을 수 있어도, 이전 흔적은 희미하다.",
          endLabel: "[ 처리 완료 — 감시 트랩 가동 / 버퍼 손실 ]"
        },
        fail: {
          textSuffix: "[권한 추적: 실패]\n트랩은 남겼지만 권한 추적 경로가 무너진다.\n누군가 다시 들어오면 알 수는 있겠지만, 지금까지의 흔적은 건지지 못한다.",
          endLabel: "[ 처리 완료 — 감시 트랩 가동 / 추적 손실 ]"
        }
      },
      oracle: {
        great: {
          textSuffix: "[권한 추적: 대성공]\nORACLE 패치 적용 전후의 권한 흐름이 선명하게 갈린다.\n패치가 무엇을 지웠는지까지 역으로 읽을 수 있을 정도다.",
          endLabel: "[ 처리 완료 — ORACLE 패치 / 흔적 분석 완료 ]"
        },
        success: {
          textSuffix: "[권한 추적: 성공]\n패치는 적용됐고 보안구역은 다시 안정권으로 돌아온다.",
          endLabel: "[ 처리 완료 — ORACLE 패치 ]"
        },
        partial: {
          textSuffix: "[권한 추적: 부분 성공]\n패치는 완료됐지만, 지워진 영역이 생각보다 넓다.\n정리는 됐으나 남은 정보는 적다.",
          endLabel: "[ 처리 완료 — ORACLE 패치 / 정보 일부 손실 ]"
        },
        fail: {
          textSuffix: "[권한 추적: 실패]\n패치는 적용됐지만 추적 흔적은 거의 남지 않는다.\n보안은 봉합됐어도, 이번에도 누가 손댔는지는 흐려진다.",
          endLabel: "[ 처리 완료 — ORACLE 패치 / 추적 불가 ]"
        }
      }
    }
  };

  var staticNodeOverrides = {
    "M-001": {
      oracle: {
        endLabel: "[ 기지 귀환 — ORACLE 원격 분석 완료 ]",
        en: { endLabel: "[ Return to Branch — ORACLE Remote Analysis Complete ]" }
      }
    },
    "M-003": {
      record: {
        endLabel: "[ 기지 귀환 — 비공식 좌표 보관 ]",
        en: { endLabel: "[ Return to Branch — Coordinates Kept Off the Record ]" }
      },
      report: {
        endLabel: "[ 기지 귀환 — ORACLE 보고 완료 ]",
        en: { endLabel: "[ Return to Branch — Report Sent to ORACLE ]" }
      }
    },
    "M-005": {
      retreat: {
        endLabel: "[ 기지 귀환 — 전술 철수 ]",
        en: { endLabel: "[ Return to Branch — Tactical Withdrawal ]" }
      },
      retreat_data: {
        endLabel: "[ 기지 귀환 — ORACLE 데이터 송신 ]",
        en: { endLabel: "[ Return to Branch — Data Sent to ORACLE ]" }
      }
    },
    "M-006": {
      retreat: {
        endLabel: "[ 기지 귀환 — 안개 구역 이탈 ]",
        en: { endLabel: "[ Return to Branch — Exited the Fog Zone ]" }
      }
    },
    "M-008": {
      exit_quick: {
        endLabel: "[ 기지 귀환 — 이상 구역 이탈 ]",
        en: { endLabel: "[ Return to Branch — Exited the Anomalous Zone ]" }
      }
    }
  };

  window.FIELD_MINIGAME_CONFIGS = minigames;
  window.FIELD_MINIGAME_REWARDS = rewards;
  window.FIELD_MINIGAME_NARRATIVES = narratives;
  window.FIELD_MISSION_NODE_OVERRIDES = staticNodeOverrides;

  if (typeof ORACLE_LOGS !== "undefined") {
    ORACLE_LOGS.push(
      {
        id: "LOG-MG-011-AUDIO",
        title: "SPEC-011 음성 분리 기록",
        content: "[현장 신호 분석 기록]\n\n수신 음향 패턴에서 Shell Talker 고유 주파수 대역 일부를 분리했다.\n반복 주기와 잡음층이 구분되며, 유인 신호와 원 신호 사이의 간격이 확인되었다.\n\n윤세진 분석 메모:\n\"가짜 구조 요청과 실제 발성 잔향이 섞여 있었어요. 이제 미끼성 음성에 더 빨리 반응할 수 있습니다.\""
      },
      {
        id: "LOG-MG-INC-01-SEAL",
        title: "격리실 봉인 절차 기록",
        content: "[현장 봉인 절차 기록]\n\nB2 하부 이상 반응 대응 중 봉인 패널 수동 개입 기록.\n자동 프로토콜이 누락한 보조 잠금 순서가 확인되었으며, 수동 입력으로 차압이 안정화되었다.\n\n임재혁 메모:\n\"기본 루틴만 믿었으면 틈이 남았을 겁니다. 누군가 이 절차를 일부러 얕게 설계해둔 느낌입니다.\""
      },
      {
        id: "LOG-MG-INC-04-TRACE",
        title: "보안 백도어 추적 기록",
        content: "[현장 권한 추적 기록]\n\n보안구역 인증 오류 대응 중 미등록 권한 흔적을 역추적했다.\n접근 키 경로 일부가 ORACLE 표준 갱신 패턴과 다르게 이동하며, 내부 승인 없이 재동기화된 구간이 존재했다.\n\n서하은 메모:\n\"삭제된 게 아니라, 흔적이 얇게 덮여 있었어요. 누군가 지운 게 아니라 보이지만 않게 만든 겁니다.\""
      },
      {
        id: "LOG-MG-DLG-SEJIN-SIGNAL",
        title: "윤세진 신호 정렬 후속 메모",
        content: "[현장 분석 후속 기록]\n\nShell Talker 음성층 분리 후 윤세진이 작성한 후속 메모.\n실제 희생자 발성 잔향과 유인 신호의 기준점이 구분되었고, 이후 구조 요청 필터링 기준을 현장 데이터로 보강할 수 있다."
      },
      {
        id: "LOG-MG-DLG-JAEHYUK-SEAL",
        title: "임재혁 봉인 절차 후속 메모",
        content: "[현장 분석 후속 기록]\n\nB2 하부 봉인 패널 분석 후 임재혁이 남긴 후속 메모.\n자동 루틴이 보조 잠금 절차를 건너뛴 정황이 확인되었으며, 봉인 설계 자체의 의도적 축약 가능성이 기록되었다."
      },
      {
        id: "LOG-MG-DLG-HAEUN-TRACE",
        title: "서하은 권한 추적 후속 메모",
        content: "[현장 분석 후속 기록]\n\n보안구역 인증 오류 추적 후 서하은이 정리한 후속 메모.\n삭제가 아니라 정상 패턴 아래에 흔적을 얇게 덮는 은폐 방식이 확인되었고, 유사한 접근 경로를 우선 탐색 대상으로 지정했다."
      }
    );
  }

  if (typeof ARCHIVE_ENTRIES !== "undefined") {
    ARCHIVE_ENTRIES.push(
      {
        id: "ARC-MG-011-AUDIO",
        cat: "현장분석",
        title: "Shell Talker 음성 분리 메모",
        unlock: function(logs){ return logs.indexOf("LOG-MG-011-AUDIO") >= 0; },
        content: "현장 신호 정렬 결과를 기반으로 정리한 메모.\n\nShell Talker의 유인 음성은 단일 파형이 아니라, 희생자 음성 잔향 위에 외부 잡음을 의도적으로 겹친 구조였다.\n실제 발성 잔향과 미끼 신호를 구분할 기준점이 확보되었다.\n\n후속 평가:\n이후 구조 요청 녹음에서 같은 잡음층을 먼저 분리해 보관한다."
      },
      {
        id: "ARC-MG-INC-01-SEAL",
        cat: "시설기록",
        title: "B2 봉인 누락 절차",
        unlock: function(logs){ return logs.indexOf("LOG-MG-INC-01-SEAL") >= 0; },
        content: "격리실 이상 반응 대응 중 확인된 수동 봉인 절차 누락 기록.\n\n자동 봉인 루틴은 주 잠금만 활성화하고 보조 차압 고정을 생략하고 있었다.\n현장 수동 입력으로만 안정화 가능.\n\n판단:\n단순 노후화라기보다 설계 단계 누락 또는 의도적 축약 가능성 존재."
      },
      {
        id: "ARC-MG-INC-04-TRACE",
        cat: "보안감사",
        title: "인증 오류 권한 흔적",
        unlock: function(logs){ return logs.indexOf("LOG-MG-INC-04-TRACE") >= 0; },
        content: "보안구역 인증 오류 조사 중 확보한 권한 흔적.\n\n미등록 경로가 ORACLE 승인 절차를 우회한 뒤, 정상 갱신 패턴처럼 위장되어 있었다.\n겉보기에는 일반 보안 패치처럼 보이지만 실제 이동 경로는 수동 개입 흔적에 가깝다.\n\n판단:\n내부 승인 없이 접근 권한을 재조정할 수 있는 별도 계층 존재 가능."
      }
    );
  }

  if (typeof DIALOGUES !== "undefined") {
    DIALOGUES.push(
      {
        id: "dlg_sejin_04",
        char: "윤세진",
        role: "연구원",
        logReq: "LOG-MG-DLG-SEJIN-SIGNAL",
        lines: [
          "지휘관님, 이번 현장 신호 정렬 결과 봤어요.",
          "Shell Talker가 저장한 음성은 그냥 재생된 게 아니었어요. 실제 희생자 발성 잔향 위에 다른 층을 덮고 있었어요.",
          "이번에 잡아낸 기준점이면 다음엔 미끼성 구조 요청을 더 빨리 걸러낼 수 있습니다.",
          "현장에서 사람이 직접 맞춰 준 데이터라서, ORACLE 모델보다 훨씬 살아 있어요."
        ],
        choices: [
          { label: "좋아. 이걸 현장 기준으로 계속 다듬어", tag: "분석", reply: "알겠습니다. 이번엔 진짜 현장 데이터를 바탕으로 만들 수 있어요.", fx: {}, g: -1, trust: 5 },
          { label: "ORACLE 분석팀에도 바로 공유해", tag: "냉정", reply: "...네. 다만 원본은 따로 보관해두겠습니다.", fx: {}, g: 1, trust: -2 }
        ]
      },
      {
        id: "dlg_jaehyuk_04",
        char: "임재혁",
        role: "기술관",
        logReq: "LOG-MG-DLG-JAEHYUK-SEAL",
        lines: [
          "지휘관님. 이번 봉인 패널 로그, 그냥 넘길 일이 아닙니다.",
          "자동 루틴이 보조 잠금 절차를 건너뛰고 있었어요. 현장에서 손으로 안 눌렀으면 틈이 남았을 겁니다.",
          "노후화라고 보기엔 이상하게 필요한 단계만 빠져 있습니다.",
          "누군가 처음부터 '완전 봉인'이 아니라 '적당히 버티는 봉인'으로 짠 느낌입니다."
        ],
        choices: [
          { label: "원인 추적 계속해. 패널 설계부터 보자", tag: "분석", reply: "예. 설계 로그부터 다시 뜯어보겠습니다.", fx: {}, g: -1, trust: 5 },
          { label: "기록만 남기고 지금은 조용히 묻어둬", tag: "냉정", reply: "...알겠습니다. 그런데 이건 다시 터질 겁니다.", fx: {}, g: 1, trust: -2 }
        ]
      },
      {
        id: "dlg_haeun_05",
        char: "서하은",
        role: "부지휘관",
        logReq: "LOG-MG-DLG-HAEUN-TRACE",
        lines: [
          "보안구역 인증 오류 추적 결과 확인했습니다.",
          "이건 삭제라기보다 은폐에 가까워요. 흔적이 없던 게 아니라, 정상 패턴 아래에 얇게 깔려 있었어요.",
          "겉으로는 ORACLE 유지보수처럼 보이게 덮어놓은 거죠.",
          "이런 식이면 기록을 보는 사람조차 보고 있다는 걸 눈치채기 어렵습니다."
        ],
        choices: [
          { label: "좋아. 이후엔 같은 패턴부터 먼저 찾아", tag: "분석", reply: "네. 숨기는 방식이 보이면, 다음 흔적은 더 빨리 잡을 수 있어요.", fx: {}, g: -1, trust: 5 },
          { label: "증거가 더 모일 때까지 외부 보고는 보류하자", tag: "냉정", reply: "그게 안전하긴 합니다. 대신 원본은 제가 따로 보관하겠습니다.", fx: {}, g: 0, trust: 3 }
        ]
      }
    );
  }
})();

(function(){
  if(typeof window==='undefined')return;
  var narratives=window.FIELD_MINIGAME_NARRATIVES||(window.FIELD_MINIGAME_NARRATIVES={});
  narratives["MI-04"]=Object.assign({},narratives["MI-04"]||{},{
    remove: {
      great: {
        ko: { textSuffix: "[권한 추적: 대성공]\n하드웨어 제거와 동시에 권한 사슬까지 깨끗하게 추적된다.\n누가 이 장치를 숨겼는지에 가까운 흔적이 남는다.", endLabel: "[ 처리 완료 — 하드웨어 제거 / 권한 사슬 확보 ]" },
        en: { textSuffix: "[Authority Trace: Great Success]\nThe hardware is removed while the permission chain is traced cleanly.\nThe remaining trail comes close to identifying who hid the device.", endLabel: "[ Resolution Complete — Hardware Removed / Permission Chain Secured ]" }
      },
      success: {
        ko: { textSuffix: "[권한 추적: 성공]\n하드웨어는 제거됐고, 추적 로그도 기본선은 확보된다.", endLabel: "[ 처리 완료 — 하드웨어 제거 ]" },
        en: { textSuffix: "[Authority Trace: Success]\nThe hardware is removed, and the trace log secures a usable baseline.", endLabel: "[ Resolution Complete — Hardware Removed ]" }
      },
      partial: {
        ko: { textSuffix: "[권한 추적: 부분 성공]\n물리 제거는 끝났지만 추적 체인은 도중에 흐려진다.\n증거는 남았으나, 누군가 일부를 지운 흔적이 보인다.", endLabel: "[ 처리 완료 — 하드웨어 제거 / 추적 불완전 ]" },
        en: { textSuffix: "[Authority Trace: Partial Success]\nThe physical removal is complete, but the trace chain blurs partway through.\nEvidence remains, though someone appears to have erased part of it.", endLabel: "[ Resolution Complete — Hardware Removed / Trace Incomplete ]" }
      },
      fail: {
        ko: { textSuffix: "[권한 추적: 실패]\n제거는 해냈지만 핵심 추적 고리를 놓친다.\n당장 위험은 사라졌어도, 누가 심었는지는 다시 어둠 속으로 들어간다.", endLabel: "[ 처리 완료 — 하드웨어 제거 / 추적 실패 ]" },
        en: { textSuffix: "[Authority Trace: Failure]\nThe device is removed, but the core trace link is lost.\nThe immediate danger is gone, yet whoever planted it slips back into the dark.", endLabel: "[ Resolution Complete — Hardware Removed / Trace Failed ]" }
      }
    },
    trap: {
      great: {
        ko: { textSuffix: "[권한 추적: 대성공]\n감시 트랩은 그대로 살아 있고, 접근 주체를 특정할 수 있을 만큼 선명한 권한 흔적이 남는다.", endLabel: "[ 처리 완료 — 감시 트랩 가동 / 추적선 확보 ]" },
        en: { textSuffix: "[Authority Trace: Great Success]\nThe monitoring trap remains active, and the permission trail is clear enough to identify the next access source.", endLabel: "[ Resolution Complete — Monitoring Trap Active / Trace Line Secured ]" }
      },
      success: {
        ko: { textSuffix: "[권한 추적: 성공]\n트랩은 정상적으로 작동 대기 상태에 들어간다.", endLabel: "[ 처리 완료 — 감시 트랩 가동 ]" },
        en: { textSuffix: "[Authority Trace: Success]\nThe trap enters a normal armed state and waits for the next access attempt.", endLabel: "[ Resolution Complete — Monitoring Trap Active ]" }
      },
      partial: {
        ko: { textSuffix: "[권한 추적: 부분 성공]\n트랩은 걸었지만 추적 버퍼 일부가 비어 있다.\n다음 접근은 잡을 수 있어도, 이전 흔적은 희미하다.", endLabel: "[ 처리 완료 — 감시 트랩 가동 / 버퍼 손실 ]" },
        en: { textSuffix: "[Authority Trace: Partial Success]\nThe trap is armed, but part of the trace buffer is empty.\nThe next access can be caught, though the previous trail remains faint.", endLabel: "[ Resolution Complete — Monitoring Trap Active / Buffer Loss ]" }
      },
      fail: {
        ko: { textSuffix: "[권한 추적: 실패]\n트랩은 남겼지만 권한 추적 경로가 무너진다.\n누군가 다시 들어오면 알 수는 있겠지만, 지금까지의 흔적은 건지지 못한다.", endLabel: "[ 처리 완료 — 감시 트랩 가동 / 추적 손실 ]" },
        en: { textSuffix: "[Authority Trace: Failure]\nThe trap remains, but the permission trace route collapses.\nIf someone enters again, you will know; the trail up to now is lost.", endLabel: "[ Resolution Complete — Monitoring Trap Active / Trace Lost ]" }
      }
    },
    oracle: {
      great: {
        ko: { textSuffix: "[권한 추적: 대성공]\nORACLE 패치 적용 전후의 권한 흐름이 선명하게 갈린다.\n패치가 무엇을 지웠는지까지 역으로 읽을 수 있을 정도다.", endLabel: "[ 처리 완료 — ORACLE 패치 / 흔적 분석 완료 ]" },
        en: { textSuffix: "[Authority Trace: Great Success]\nThe permission flow before and after the ORACLE patch separates cleanly.\nThe trace is clear enough to infer what the patch tried to erase.", endLabel: "[ Resolution Complete — ORACLE Patch / Trace Analysis Complete ]" }
      },
      success: {
        ko: { textSuffix: "[권한 추적: 성공]\n패치는 적용됐고 보안구역은 다시 안정권으로 돌아온다.", endLabel: "[ 처리 완료 — ORACLE 패치 ]" },
        en: { textSuffix: "[Authority Trace: Success]\nThe patch is applied and the security zone returns to a stable state.", endLabel: "[ Resolution Complete — ORACLE Patch Applied ]" }
      },
      partial: {
        ko: { textSuffix: "[권한 추적: 부분 성공]\n패치는 완료됐지만, 지워진 영역이 생각보다 넓다.\n정리는 됐으나 남은 정보는 적다.", endLabel: "[ 처리 완료 — ORACLE 패치 / 정보 일부 손실 ]" },
        en: { textSuffix: "[Authority Trace: Partial Success]\nThe patch is complete, but the erased area is wider than expected.\nThe zone is cleaned up, with less information left behind.", endLabel: "[ Resolution Complete — ORACLE Patch / Partial Data Loss ]" }
      },
      fail: {
        ko: { textSuffix: "[권한 추적: 실패]\n패치는 적용됐지만 추적 흔적은 거의 남지 않는다.\n보안은 봉합됐어도, 이번에도 누가 손댔는지는 흐려진다.", endLabel: "[ 처리 완료 — ORACLE 패치 / 추적 불가 ]" },
        en: { textSuffix: "[Authority Trace: Failure]\nThe patch is applied, but almost no trace remains.\nSecurity is sealed, yet the actor behind the access is blurred again.", endLabel: "[ Resolution Complete — ORACLE Patch / Trace Unavailable ]" }
      }
    }
  });
})();

(function(){
  if(typeof window==='undefined')return;

  Object.assign(window.FIELD_MINIGAME_CONFIGS||(window.FIELD_MINIGAME_CONFIGS={}),{
    "M-010": {
      start: {
        drain: { key: "route_evasion", type: "route" },
        lure: { key: "route_evasion", type: "route" },
        dive: { key: "route_evasion", type: "route" }
      }
    },
    "MI-05": {
      start: {
        survey: { key: "scan_search", type: "scan" },
        lockdown: { key: "scan_search", type: "scan" }
      }
    },
    "MI-03": {
      start: {
        quarantine: { key: "sample_recovery", type: "sample" },
        research: { key: "sample_recovery", type: "sample" }
      }
    }
  });

  Object.assign(window.FIELD_MINIGAME_REWARDS||(window.FIELD_MINIGAME_REWARDS={}),{
    "M-010": {
      great: { result: { c: 1, t: 1 } },
      success: { result: { c: 1 } },
      partial: { result: { t: 1 } },
      fail: { result: { r: -1, o: -1 } }
    },
    "MI-05": {
      great: { result: { o: 1, t: 1 } },
      success: { result: { o: 1 } },
      partial: { result: { t: 1 } },
      fail: { result: { r: -1, t: -1 } }
    },
    "MI-03": {
      great: { result: { t: 1, o: 1 } },
      success: { result: { t: 1 } },
      partial: { result: { r: -1 } },
      fail: { result: { c: -1, r: -1 } }
    }
  });

  Object.assign(window.FIELD_MINIGAME_NARRATIVES||(window.FIELD_MINIGAME_NARRATIVES={}),{
    "M-010": {
      drain: {
        great: {
          ko: { textSuffix: "[경로 선택: 대성공]\n배수 밸브까지 도달하는 동안 매복 지점을 완전히 비켜나간다.\n강도윤은 목표 지점에 도착하자마자 전투 준비를 끝낸다.", endLabel: "[ 기지 귀환 — 배수 경로 확보 ]" },
          en: { textSuffix: "[Route Evade: Great Success]\nThe team reaches the drainage controls without exposing the approach route.\nDo-yun is already in position when the target surfaces.", endLabel: "[ Return to Base — Drain Route Secured ]" }
        },
        success: {
          ko: { textSuffix: "[경로 선택: 성공]\n우회 경로를 유지한 채 목표 지점까지 접근한다.\n기습은 피했고, 작전은 예정대로 이어진다.", endLabel: "[ 기지 귀환 — 배수 작전 진행 ]" },
          en: { textSuffix: "[Route Evade: Success]\nThe target point is reached through a workable bypass route.\nThe ambush is avoided and the operation proceeds on schedule.", endLabel: "[ Return to Base — Drain Operation Proceeded ]" }
        },
        partial: {
          ko: { textSuffix: "[경로 선택: 부분 성공]\n목표에는 닿았지만 위험 구역을 스치며 흔적을 남긴다.\n개체가 완전히 눈치채진 않았어도 접근은 들킨 쪽에 가깝다.", endLabel: "[ 기지 귀환 — 배수 접근 / 흔적 노출 ]" },
          en: { textSuffix: "[Route Evade: Partial Success]\nThe route reaches the objective, but the team brushes a danger tile and leaves a trace.\nThe approach is not fully compromised, but it is no longer clean.", endLabel: "[ Return to Base — Drain Approach / Trace Exposed ]" }
        },
        fail: {
          ko: { textSuffix: "[경로 선택: 실패]\n우회 경로 판단이 늦어지며 개체에게 먼저 동선이 읽힌다.\n배수 작전은 이어졌지만 선제권은 이미 잃었다.", endLabel: "[ 기지 귀환 — 배수 작전 / 선제권 상실 ]" },
          en: { textSuffix: "[Route Evade: Failure]\nThe bypass call comes too late and the target reads the team first.\nThe operation continues, but the initiative is already gone.", endLabel: "[ Return to Base — Drain Operation / Initiative Lost ]" }
        }
      },
      lure: {
        great: {
          ko: { textSuffix: "[경로 선택: 대성공]\n우회 경로를 정확히 잡아 미끼 지점을 선점한다.\n이번엔 개체가 먼저 돌아드는 쪽이 아니라, 당신이 먼저 읽는 쪽이다.", endLabel: "[ 기지 귀환 — 유인 경로 선점 ]" },
          en: { textSuffix: "[Route Evade: Great Success]\nThe team reaches the lure point first and seizes the route cleanly.\nThis time the creature is the one being read, not the other way around.", endLabel: "[ Return to Base — Lure Route Secured ]" }
        },
        success: {
          ko: { textSuffix: "[경로 선택: 성공]\n우회 동선을 유지한 채 유인 위치를 잡는다.\n기습 가능성은 줄었고, 다음 판단은 당신 쪽으로 넘어온다.", endLabel: "[ 기지 귀환 — 유인 경로 확보 ]" },
          en: { textSuffix: "[Route Evade: Success]\nThe lure position is secured through a safe route.\nThe chance of being ambushed drops and the next move belongs to the player.", endLabel: "[ Return to Base — Lure Route Ready ]" }
        },
        partial: {
          ko: { textSuffix: "[경로 선택: 부분 성공]\n목표 위치에는 닿았지만 재머 구역에서 이동을 너무 많이 소모한다.\n함정은 깔 수 있어도 대응 여유가 줄었다.", endLabel: "[ 기지 귀환 — 유인 경로 / 대응 지연 ]" },
          en: { textSuffix: "[Route Evade: Partial Success]\nThe team reaches the lure point, but jammer zones consume too much movement.\nA trap is still possible, though reaction time is reduced.", endLabel: "[ Return to Base — Lure Route / Response Delayed ]" }
        },
        fail: {
          ko: { textSuffix: "[경로 선택: 실패]\n우회 경로가 꼬이며 개체에게 역으로 뒤를 내준다.\n유인 계획은 남아 있어도, 이미 상대가 먼저 움직이고 있다.", endLabel: "[ 기지 귀환 — 유인 경로 붕괴 ]" },
          en: { textSuffix: "[Route Evade: Failure]\nThe bypass collapses and the creature gains the rear angle instead.\nThe lure plan still exists on paper, but the enemy is already moving first.", endLabel: "[ Return to Base — Lure Route Collapsed ]" }
        }
      },
      dive: {
        great: {
          ko: { textSuffix: "[경로 선택: 대성공]\n수중 진입 경로를 완벽히 정리해 잠복 지점 바로 앞까지 들키지 않는다.\n위험한 선택이었지만, 이번만큼은 계산이 먼저였다.", endLabel: "[ 기지 귀환 — 수중 진입 경로 확보 ]" },
          en: { textSuffix: "[Route Evade: Great Success]\nThe underwater entry route is cleaned perfectly and the team closes in without being noticed.\nIt was the riskier option, but this time the numbers held.", endLabel: "[ Return to Base — Dive Route Secured ]" }
        },
        success: {
          ko: { textSuffix: "[경로 선택: 성공]\n수중 진입 경로를 유지하며 접근한다.\n위험은 컸지만 접근 자체는 성립했다.", endLabel: "[ 기지 귀환 — 수중 진입 ]" },
          en: { textSuffix: "[Route Evade: Success]\nThe underwater entry route holds and the team gets close enough to engage.\nThe risk remains high, but the approach works.", endLabel: "[ Return to Base — Dive Entry Executed ]" }
        },
        partial: {
          ko: { textSuffix: "[경로 선택: 부분 성공]\n진입은 했지만 위험 구역을 비껴 지나지 못한다.\n수중 강습은 가능해도 개체가 완전히 무방비였다고 보긴 어렵다.", endLabel: "[ 기지 귀환 — 수중 진입 / 노출 흔적 ]" },
          en: { textSuffix: "[Route Evade: Partial Success]\nThe team enters, but cannot avoid every danger cell.\nThe dive assault is still possible, though the target is no longer fully unaware.", endLabel: "[ Return to Base — Dive Entry / Trace Left ]" }
        },
        fail: {
          ko: { textSuffix: "[경로 선택: 실패]\n진입 경로가 무너지고 수중에서 먼저 움직임이 읽힌다.\n강행은 했지만, 그 시점부터는 정면 충돌에 가깝다.", endLabel: "[ 기지 귀환 — 수중 진입 / 매복 실패 ]" },
          en: { textSuffix: "[Route Evade: Failure]\nThe entry route breaks and the movement is read in the water.\nThe assault still happens, but from that point on it is almost a frontal clash.", endLabel: "[ Return to Base — Dive Entry / Ambush Failed ]" }
        }
      }
    },
    "MI-05": {
      survey: {
        great: {
          ko: { textSuffix: "[스캔 탐색: 대성공]\n열원 중심을 정확히 붙잡으며 미등록 통로의 흐름이 한 번에 이어진다.\n조사는 탐색이 아니라 복원에 가까워진다.", endLabel: "[ 처리 완료 — 미등록 구역 파악 / 경로 복원 ]" },
          en: { textSuffix: "[Scan Search: Great Success]\nThe heat-source center is fixed exactly, and the hidden passage flow connects in a single sweep.\nThe search becomes closer to reconstruction than guesswork.", endLabel: "[ Resolution Complete — Hidden Zone Mapped / Route Restored ]" }
        },
        success: {
          ko: { textSuffix: "[스캔 탐색: 성공]\n이상 반응 지점을 확보해 수색 범위를 크게 줄인다.\n숨은 통로는 더 이상 막연한 추측이 아니다.", endLabel: "[ 처리 완료 — 미등록 구역 파악 ]" },
          en: { textSuffix: "[Scan Search: Success]\nThe abnormal point is secured and the search area narrows sharply.\nThe hidden passage is no longer just a theory.", endLabel: "[ Resolution Complete — Hidden Zone Located ]" }
        },
        partial: {
          ko: { textSuffix: "[스캔 탐색: 부분 성공]\n근처 반응은 잡았지만 중심점을 놓친다.\n도면 밖 공간은 확인됐지만, 연결선은 아직 흐릿하다.", endLabel: "[ 처리 완료 — 미등록 구역 파악 / 경로 불완전 ]" },
          en: { textSuffix: "[Scan Search: Partial Success]\nA nearby reaction is caught, but the center is missed.\nThe off-grid space is real, yet the route is still incomplete.", endLabel: "[ Resolution Complete — Hidden Zone / Route Incomplete ]" }
        },
        fail: {
          ko: { textSuffix: "[스캔 탐색: 실패]\n가짜 반응에 시간을 빼앗기며 핵심 열원을 놓친다.\n통로는 존재하지만, 오늘 조사로는 더 선명해지지 않는다.", endLabel: "[ 처리 완료 — 미등록 구역 파악 / 스캔 실패 ]" },
          en: { textSuffix: "[Scan Search: Failure]\nFalse reactions burn the search window and the core heat source is missed.\nThe passage exists, but this sweep does not make it any clearer.", endLabel: "[ Resolution Complete — Hidden Zone / Scan Failed ]" }
        }
      },
      lockdown: {
        great: {
          ko: { textSuffix: "[스캔 탐색: 대성공]\n벽 뒤 열원 좌표를 거의 오차 없이 집어낸다.\n봉쇄 감시는 단순 대기가 아니라 정확한 감시선으로 바뀐다.", endLabel: "[ 처리 완료 — 봉쇄 감시 / 열원 좌표 확보 ]" },
          en: { textSuffix: "[Scan Search: Great Success]\nThe hidden heat source is pinpointed almost without error.\nThe lockdown shifts from passive waiting to active surveillance.", endLabel: "[ Resolution Complete — Lockdown Surveillance / Heat Signature Secured ]" }
        },
        success: {
          ko: { textSuffix: "[스캔 탐색: 성공]\n열원 반응을 포착해 감시 센서의 위치를 보정한다.\n기록은 더 이상 우연처럼 보이지 않는다.", endLabel: "[ 처리 완료 — 봉쇄 감시 ]" },
          en: { textSuffix: "[Scan Search: Success]\nThe heat reaction is caught and the sensor line is corrected.\nThe record no longer looks like a fluke.", endLabel: "[ Resolution Complete — Lockdown Surveillance ]" }
        },
        partial: {
          ko: { textSuffix: "[스캔 탐색: 부분 성공]\n반응 근처까지는 갔지만 중심점을 붙들지 못한다.\n이상 징후는 남지만 확신은 부족하다.", endLabel: "[ 처리 완료 — 봉쇄 감시 / 반응 불안정 ]" },
          en: { textSuffix: "[Scan Search: Partial Success]\nThe search reaches the reaction zone but never locks the center.\nThe anomaly remains, but certainty does not.", endLabel: "[ Resolution Complete — Lockdown Surveillance / Unstable Signal ]" }
        },
        fail: {
          ko: { textSuffix: "[스캔 탐색: 실패]\n유인 반응만 따라가다 핵심 지점을 놓친다.\n감시 기록은 남아도 무엇을 봤는지는 흐려진다.", endLabel: "[ 처리 완료 — 봉쇄 감시 / 스캔 불발 ]" },
          en: { textSuffix: "[Scan Search: Failure]\nThe sweep chases decoys and misses the true center.\nA record remains, but what it actually saw is blurred.", endLabel: "[ Resolution Complete — Lockdown Surveillance / No Lock ]" }
        }
      }
    },
    "MI-03": {
      quarantine: {
        great: {
          ko: { textSuffix: "[샘플 회수: 대성공]\n변이 샘플을 손상 없이 분리하며 검역 판단에 쓸 수 있는 기준치까지 확보한다.\n검역은 더 이상 막연한 격리가 아니다.", endLabel: "[ 처리 완료 — 검역 + 배관 차단 / 샘플 확보 ]" },
          en: { textSuffix: "[Sample Recovery: Great Success]\nThe mutated sample is isolated intact and secured to a level useful for quarantine judgment.\nThe quarantine is no longer blind containment.", endLabel: "[ Resolution Complete — Quarantine + Pipe Cutoff / Sample Secured ]" }
        },
        success: {
          ko: { textSuffix: "[샘플 회수: 성공]\n유효한 샘플을 확보해 검역 판단 근거가 보강된다.", endLabel: "[ 처리 완료 — 검역 + 배관 차단 ]" },
          en: { textSuffix: "[Sample Recovery: Success]\nA usable specimen is secured and strengthens the quarantine decision.", endLabel: "[ Resolution Complete — Quarantine + Pipe Cutoff ]" }
        },
        partial: {
          ko: { textSuffix: "[샘플 회수: 부분 성공]\n일부 조직만 남겨 검체 가치는 떨어지지만, 오염 방향을 짐작할 정도는 된다.", endLabel: "[ 처리 완료 — 검역 + 배관 차단 / 검체 불완전 ]" },
          en: { textSuffix: "[Sample Recovery: Partial Success]\nOnly part of the tissue remains. Its value drops, but it is enough to estimate the contamination route.", endLabel: "[ Resolution Complete — Quarantine + Pipe Cutoff / Incomplete Specimen ]" }
        },
        fail: {
          ko: { textSuffix: "[샘플 회수: 실패]\n회수 장비가 버티지 못하고 샘플이 무너진다.\n검역은 유지했지만, 무엇이 스며들었는지는 더 흐려진다.", endLabel: "[ 처리 완료 — 검역 + 배관 차단 / 샘플 붕괴 ]" },
          en: { textSuffix: "[Sample Recovery: Failure]\nThe extractor cannot hold and the specimen collapses.\nQuarantine remains in place, but the source becomes even harder to read.", endLabel: "[ Resolution Complete — Quarantine + Pipe Cutoff / Sample Lost ]" }
        }
      },
      research: {
        great: {
          ko: { textSuffix: "[샘플 회수: 대성공]\n활성 샘플을 손상 없이 넘기며 윤세진이 바로 분석 가능한 수준의 상태를 확보한다.\n이번 결정은 위험하지만 값어치가 분명하다.", endLabel: "[ 처리 완료 — 연구 활용 / 고순도 샘플 확보 ]" },
          en: { textSuffix: "[Sample Recovery: Great Success]\nThe active specimen is transferred intact and Se-jin receives it in a condition ready for immediate analysis.\nThe decision is risky, but the value is undeniable.", endLabel: "[ Resolution Complete — Research Use / High-Purity Sample ]" }
        },
        success: {
          ko: { textSuffix: "[샘플 회수: 성공]\n연구에 쓸 수 있는 활성 샘플을 확보한다.", endLabel: "[ 처리 완료 — 연구 활용 ]" },
          en: { textSuffix: "[Sample Recovery: Success]\nAn active specimen viable for study is secured.", endLabel: "[ Resolution Complete — Research Use ]" }
        },
        partial: {
          ko: { textSuffix: "[샘플 회수: 부분 성공]\n연구는 가능하지만 조직 일부가 손상돼 결과 신뢰도는 낮아진다.", endLabel: "[ 처리 완료 — 연구 활용 / 샘플 손상 ]" },
          en: { textSuffix: "[Sample Recovery: Partial Success]\nThe sample is still usable for study, but partial tissue damage lowers confidence in the results.", endLabel: "[ Resolution Complete — Research Use / Sample Damaged ]" }
        },
        fail: {
          ko: { textSuffix: "[샘플 회수: 실패]\n활성 샘플을 붙들지 못해 연구 가치가 크게 깎인다.\n위험만 감수하고 가장 중요한 부분을 잃은 셈이다.", endLabel: "[ 처리 완료 — 연구 활용 / 회수 실패 ]" },
          en: { textSuffix: "[Sample Recovery: Failure]\nThe active specimen cannot be held and most of its research value is lost.\nThe risk is paid, but the core advantage is gone.", endLabel: "[ Resolution Complete — Research Use / Recovery Failed ]" }
        }
      }
    }
  });
})();
(function(){
  if(typeof window==='undefined')return;
  var narratives=window.FIELD_MINIGAME_NARRATIVES||(window.FIELD_MINIGAME_NARRATIVES={});
  // M-002 (SPEC-011 Shelltalker 현장임무) / MI-01 (격리실 봉인 인시던트) 결과 서사 EN 오버레이 — 이전 패치 사이클 누락분 보강.
  narratives["M-002"]=Object.assign({},narratives["M-002"]||{},{
    eliminate: {
      great: {
        ko: { textSuffix: "[신호 정렬: 대성공]\n정렬된 파형 위로 실제 발성 지점이 하나만 또렷하게 떠오른다.\n강도윤은 망설이지 않고 그 지점을 향해 사격한다.\n총성이 멎은 뒤에도 잔향은 남지만, 적어도 지금 방금 쓰러진 것이 무엇인지는 분명하다.", endLabel: "[ 기지 귀환 — 핵심 발성원 제거 ]" },
        en: { textSuffix: "[Signal Alignment: Great Success]\nOn the aligned waveform, a single true source of the voice rises clearly.\nDo-yun fires at that point without hesitation.\nThe echo lingers after the gunshot fades, but at least it is clear what just went down.", endLabel: "[ Return to Base — Primary Voice Source Eliminated ]" }
      },
      success: {
        ko: { textSuffix: "[신호 정렬: 성공]\n발성 지점이 좁혀진다. 강도윤은 지체 없이 사격하고 숲은 다시 조용해진다.\n개체의 제거는 확인했다. 복제된 목소리만으로 실종자의 마지막 순간까지 알 수는 없다.", endLabel: "[ 기지 귀환 — 제거 완료 ]" },
        en: { textSuffix: "[Signal Alignment: Success]\nThe source of the voice narrows down. Do-yun fires without delay and the woods fall quiet again.\nThe elimination is confirmed. A copied voice cannot establish the missing soldiers' final moments.", endLabel: "[ Return to Base — Elimination Complete ]" }
      },
      partial: {
        ko: { textSuffix: "[신호 정렬: 부분 성공]\n신호는 맞췄지만 잡음이 끝까지 남는다.\n강도윤은 위협을 제거했지만, 당신의 귀에는 부하의 목소리와 비명이 겹친 채 남아 있다.", endLabel: "[ 기지 귀환 — 제거 완료 / 음성 잔향 지속 ]" },
        en: { textSuffix: "[Signal Alignment: Partial Success]\nThe signal is found, but the noise never fully clears.\nDo-yun removes the threat, yet in your ears the voice of your subordinate and a scream remain overlaid.", endLabel: "[ Return to Base — Elimination Complete / Voice Echo Persists ]" }
      },
      fail: {
        ko: { textSuffix: "[신호 정렬: 실패]\n판형 정렬에 실패한 채 진입한다. 강도윤은 결국 가장 위험한 지점을 먼저 쏘는 수밖에 없다.\n현장팀이 개체 제거를 확인했다. 잡음 때문에 복제 음성의 세부만은 검증하지 못한다.", endLabel: "[ 기지 귀환 — 제거 완료 / 발성 검증 실패 ]" },
        en: { textSuffix: "[Signal Alignment: Failure]\nYou go in with the waveform alignment failed. In the end Do-yun has no choice but to fire on the most dangerous point first.\nThe field team confirms elimination. Noise prevents verification of the copied voice's finer details.", endLabel: "[ Return to Base — Elimination Complete / Voice Verification Failed ]" }
      }
    },
    capture: {
      great: {
        ko: { textSuffix: "[신호 정렬: 대성공]\n정렬된 파형 덕분에 격리 상자를 투입할 타이밍이 정확해진다.\n개체 반응은 거칠지만, 살아 있는 표본과 명확한 발성 패턴이 함께 확보된다.", endLabel: "[ 기지 귀환 — 표본 확보 / 발성 패턴 완비 ]" },
        en: { textSuffix: "[Signal Alignment: Great Success]\nThe aligned waveform makes the timing to deploy the containment box exact.\nThe specimen reacts violently, but a live sample and a clear vocalization pattern are secured together.", endLabel: "[ Return to Base — Sample Secured / Vocal Pattern Complete ]" }
      },
      success: {
        ko: { textSuffix: "[신호 정렬: 성공]\n격리 시점이 맞아떨어진다. 표본은 확보됐고, 발성 패턴 일부도 기록된다.", endLabel: "[ 기지 귀환 — 표본 확보 ]" },
        en: { textSuffix: "[Signal Alignment: Success]\nThe containment timing lands. The sample is secured, and part of the vocal pattern is recorded.", endLabel: "[ Return to Base — Sample Secured ]" }
      },
      partial: {
        ko: { textSuffix: "[신호 정렬: 부분 성공]\n포획은 성공하지만 발성 데이터 일부가 잡음에 묻힌다.\n표본은 남았으나 분석 가치는 예상보다 낮다.", endLabel: "[ 기지 귀환 — 표본 확보 / 데이터 불완전 ]" },
        en: { textSuffix: "[Signal Alignment: Partial Success]\nThe capture succeeds, but part of the vocal data is buried in noise.\nThe sample remains, though its analytical value is lower than expected.", endLabel: "[ Return to Base — Sample Secured / Data Incomplete ]" }
      },
      fail: {
        ko: { textSuffix: "[신호 정렬: 실패]\n포획 절차는 유지했지만 발성 정렬이 틀어진다.\n표본은 확보됐으나 핵심 패턴은 놓쳤고, 격리 비용만 커진다.", endLabel: "[ 기지 귀환 — 표본 확보 / 핵심 패턴 누락 ]" },
        en: { textSuffix: "[Signal Alignment: Failure]\nThe capture procedure holds, but the vocal alignment slips.\nThe sample is secured, yet the core pattern is lost, and only the containment cost grows.", endLabel: "[ Return to Base — Sample Secured / Core Pattern Missing ]" }
      }
    },
    analyze: {
      great: {
        ko: { textSuffix: "[신호 정렬: 대성공]\n윤세진의 분석과 현장 정렬값이 정확히 겹친다.\n부하의 음성층과 개체 고유 파형이 분리되며, ORACLE 보고서보다 한 단계 선명한 결론이 남는다.", endLabel: "[ 기지 귀환 — 정밀 분석 완료 ]" },
        en: { textSuffix: "[Signal Alignment: Great Success]\nYoon Se-jin's analysis and the field alignment values line up exactly.\nThe subordinate's voice layer separates from the creature's own waveform, leaving a conclusion one step sharper than ORACLE's report.", endLabel: "[ Return to Base — Precise Analysis Complete ]" }
      },
      success: {
        ko: { textSuffix: "[신호 정렬: 성공]\n분석값이 안정되고 ORACLE 결론을 현장 기준으로 보강한다.\n의미 있는 교차검증이 남는다.", endLabel: "[ 기지 귀환 — 분석 완료 ]" },
        en: { textSuffix: "[Signal Alignment: Success]\nThe analysis values stabilize and reinforce ORACLE's conclusion against field data.\nA meaningful cross-check remains.", endLabel: "[ Return to Base — Analysis Complete ]" }
      },
      partial: {
        ko: { textSuffix: "[신호 정렬: 부분 성공]\n분석은 끝났지만 신호층이 완전히 분리되지는 않는다.\n결론은 확보됐으나, 기록엔 잡음이 남는다.", endLabel: "[ 기지 귀환 — 분석 완료 / 기록 불안정 ]" },
        en: { textSuffix: "[Signal Alignment: Partial Success]\nThe analysis is done, but the signal layers do not fully separate.\nA conclusion is secured, though noise remains in the record.", endLabel: "[ Return to Base — Analysis Complete / Record Unstable ]" }
      },
      fail: {
        ko: { textSuffix: "[신호 정렬: 실패]\nORACLE 분석은 받았지만 현장 교차검증은 무너진다.\n보고서는 남지만, 당신은 그 결론을 완전히 믿지 못한다.", endLabel: "[ 기지 귀환 — ORACLE 분석 수신 ]" },
        en: { textSuffix: "[Signal Alignment: Failure]\nYou receive ORACLE's analysis, but the field cross-check falls apart.\nThe report remains, yet you cannot fully believe its conclusion.", endLabel: "[ Return to Base — ORACLE Analysis Received ]" }
      }
    }
  });
  narratives["MI-01"]=Object.assign({},narratives["MI-01"]||{},{
    shield: {
      great: {
        ko: { textSuffix: "[봉인 시퀀스: 대성공]\n차단 순서가 완벽하게 맞아떨어진다.\n잔류 진동도 빠르게 가라앉고, 임재혁은 이번엔 제대로 막았다고 짧게 중얼거린다.", endLabel: "[ 처리 완료 — 증상 차단 안정화 ]" },
        en: { textSuffix: "[Seal Sequence: Great Success]\nThe blocking order falls perfectly into place.\nThe residual tremors subside quickly, and Jae-hyeok mutters that this time it was sealed properly.", endLabel: "[ Resolution Complete — Symptom Containment Stabilized ]" }
      },
      success: {
        ko: { textSuffix: "[봉인 시퀀스: 성공]\n증상은 차단되고 격리실은 다시 안정권에 들어간다.", endLabel: "[ 처리 완료 — 증상 차단 ]" },
        en: { textSuffix: "[Seal Sequence: Success]\nThe symptoms are contained and the isolation room returns to a stable range.", endLabel: "[ Resolution Complete — Symptom Contained ]" }
      },
      partial: {
        ko: { textSuffix: "[봉인 시퀀스: 부분 성공]\n차단은 됐지만 보조 잠금이 늦게 걸린다.\n당장 위험하진 않지만, 아래층 잔류 반응은 완전히 죽지 않는다.", endLabel: "[ 처리 완료 — 증상 차단 / 잔류 반응 경고 ]" },
        en: { textSuffix: "[Seal Sequence: Partial Success]\nThe block holds, but the secondary lock engages late.\nThere is no immediate danger, yet the residual reaction on the lower floor never fully dies.", endLabel: "[ Resolution Complete — Symptom Contained / Residual Reaction Warning ]" }
      },
      fail: {
        ko: { textSuffix: "[봉인 시퀀스: 실패]\n차단 절차가 꼬이며 격리실이 한 차례 더 흔들린다.\n현 상황은 수습했지만, 원인부 차단에는 실패했다는 인상이 짙게 남는다.", endLabel: "[ 처리 완료 — 임시 차단 / 원인 미확인 ]" },
        en: { textSuffix: "[Seal Sequence: Failure]\nThe blocking procedure tangles and the isolation room shakes once more.\nThe situation is handled, but the strong impression remains that the root cause was not sealed.", endLabel: "[ Resolution Complete — Temporary Block / Cause Unidentified ]" }
      }
    },
    seal: {
      great: {
        ko: { textSuffix: "[봉인 시퀀스: 대성공]\n봉인 절차가 정확히 들어맞으며 B2 하부가 영구 차단 상태로 넘어간다.\n임재혁도 이 정도면 다시 열릴 가능성이 낮다고 판단한다.", endLabel: "[ 처리 완료 — 영구 봉인 확정 ]" },
        en: { textSuffix: "[Seal Sequence: Great Success]\nThe seal procedure fits exactly, and the lower B2 crosses into a permanently sealed state.\nEven Jae-hyeok judges that at this level it is unlikely to open again.", endLabel: "[ Resolution Complete — Permanent Seal Confirmed ]" }
      },
      success: {
        ko: { textSuffix: "[봉인 시퀀스: 성공]\n하부 구역은 예정대로 영구 봉인된다.", endLabel: "[ 처리 완료 — 영구 봉인 ]" },
        en: { textSuffix: "[Seal Sequence: Success]\nThe lower zone is permanently sealed as planned.", endLabel: "[ Resolution Complete — Permanent Seal ]" }
      },
      partial: {
        ko: { textSuffix: "[봉인 시퀀스: 부분 성공]\n봉인은 완료됐지만 일부 절차를 수동 보정으로 메웠다.\n겉으로는 닫혔지만, 구조적 불안은 조금 남는다.", endLabel: "[ 처리 완료 — 영구 봉인 / 수동 보정 ]" },
        en: { textSuffix: "[Seal Sequence: Partial Success]\nThe seal is complete, but some steps were filled in by manual correction.\nOn the surface it is closed, though a bit of structural instability remains.", endLabel: "[ Resolution Complete — Permanent Seal / Manual Correction ]" }
      },
      fail: {
        ko: { textSuffix: "[봉인 시퀀스: 실패]\n예정된 절차대로는 닫지 못해 강제 차단으로 마무리한다.\n외형상 봉인은 됐지만, 당신은 이걸 완전한 봉인으로 부르지 못한다.", endLabel: "[ 처리 완료 — 강제 봉인 / 불완전 ]" },
        en: { textSuffix: "[Seal Sequence: Failure]\nIt cannot be closed by the planned procedure, so you finish with a forced shutdown.\nOutwardly it is sealed, but you cannot call this a complete seal.", endLabel: "[ Resolution Complete — Forced Seal / Incomplete ]" }
      }
    },
    oracle: {
      great: {
        ko: { textSuffix: "[봉인 시퀀스: 대성공]\nORACLE 자동 판단과 현장 입력값이 정확히 맞물린다.\n이번엔 기계 판단이 아니라, 기계 판단을 검증한 결과처럼 보인다.", endLabel: "[ 처리 완료 — ORACLE 판단 수용 / 검증 완료 ]" },
        en: { textSuffix: "[Seal Sequence: Great Success]\nORACLE's automated judgment meshes exactly with the field inputs.\nThis time it looks less like a machine's verdict than a machine's verdict verified.", endLabel: "[ Resolution Complete — ORACLE Judgment Accepted / Verified ]" }
      },
      success: {
        ko: { textSuffix: "[봉인 시퀀스: 성공]\nORACLE 판단은 무리 없이 적용된다.", endLabel: "[ 처리 완료 — ORACLE 판단 수용 ]" },
        en: { textSuffix: "[Seal Sequence: Success]\nORACLE's judgment is applied without issue.", endLabel: "[ Resolution Complete — ORACLE Judgment Accepted ]" }
      },
      partial: {
        ko: { textSuffix: "[봉인 시퀀스: 부분 성공]\nORACLE 조치는 수행됐지만 현장 체감은 완전히 따라오지 않는다.\n정리는 됐으나 찝찝함이 남는다.", endLabel: "[ 처리 완료 — ORACLE 조치 완료 ]" },
        en: { textSuffix: "[Seal Sequence: Partial Success]\nORACLE's measures are carried out, but the feel on the ground doesn't fully follow.\nIt is tidied up, yet an unease remains.", endLabel: "[ Resolution Complete — ORACLE Measures Complete ]" }
      },
      fail: {
        ko: { textSuffix: "[봉인 시퀀스: 실패]\nORACLE 조치를 그대로 따랐지만 입력값 교차확인에 실패한다.\n조치는 끝났어도, 정말 정리된 건지 누구도 단언하지 못한다.", endLabel: "[ 처리 완료 — ORACLE 조치 / 현장 검증 실패 ]" },
        en: { textSuffix: "[Seal Sequence: Failure]\nYou follow ORACLE's measures exactly, but the input cross-check fails.\nThe measures are done, yet no one can say for certain it was truly resolved.", endLabel: "[ Resolution Complete — ORACLE Measures / Field Verification Failed ]" }
      }
    }
  });
})();
