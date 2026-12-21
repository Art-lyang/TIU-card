// data-dialogues-susp.js — 간부진 의심 대화 (Act3+, 신뢰 일정 이상에서만 / "느낌" 수준의 위화감)
// ※ 로드 순서 주의: DIALOGUES used-추적이 '인덱스' 기반이므로, 이 대화들은 반드시
//    다른 모든 대화 push 이후(가장 늦게) 로드해 '순수 추가(최고 인덱스)'가 되도록 한다.
//    그래야 기존 대화 인덱스가 밀리지 않아 진행 중 세이브의 usedDlg 호환이 유지된다.
//    (index.html / validator DATA_FILES에서 data-character-arcs.js 뒤에 등록)

(function() {
  if (typeof DIALOGUES === "undefined") return;
  DIALOGUES.push(
    {
      id: "dlg_haeun_susp",
      char: "서하은",
      role: "부지휘관",
      actReq: 3,
      trustReq: function(tr){ return tr.haeun >= 45 },
      lines: [
        "지휘관님, 이건 아직 보고서에 적지 않았습니다.",
        "간신히 교대표를 맞춰 놓으면 ORACLE이 인원을 다시 배치하라고 합니다.",
        "보고가 늦는 부서를 찾아 절차를 줄여 주면, 다음 날 결재가 하나 더 붙습니다.",
        "애써 해결한 일마다 다시 손을 보라니, 우연치고는 좀 이상하지 않습니까?"
      ],
      choices: [
        { label: "나도 이상했어. 최근에 바뀐 것부터 같이 보지.", tag: "공감", reply: "네. 제가 고친 근무표하고 다시 내려온 배치안을 가져오겠습니다.", fx: {}, g: -3, trust: 12 },
        { label: "기지 운영하다 보면 계획이야 늘 바뀌지.", tag: "냉정", reply: "그럴 수도 있습니다. 다음에는 변경 사유도 같이 받아 보겠습니다.", fx: {}, g: 1, trust: -5 }
      ]
    },
    {
      id: "dlg_jaehyuk_susp",
      char: "임재혁",
      role: "정보분석관 / 기술관",
      actReq: 3,
      trustReq: function(tr){ return tr.jaehyuk >= 45 },
      lines: [
        "지휘관님, 오류가 나는 시점이 자꾸 마음에 걸립니다.",
        "ORACLE은 평소에도 센서 수십만 개에서 들어오는 신호를 동시에 처리합니다.",
        "그런데 현장에서 내린 판단을 검토할 때만 꼭 필요한 기록이 빠져 있습니다.",
        "같은 일이 몇 번씩 생기니 이걸 오류라고 보고해도 되는지 모르겠습니다."
      ],
      choices: [
        { label: "누가 일부러 기록을 뺐다고 보나?", tag: "분석", reply: "그럴 가능성이 있습니다. 매번 빠지는 게 하필 우리가 확인하려는 부분입니다.", fx: {}, g: -3, trust: 12 },
        { label: "어떤 장비든 고장은 나. 원인부터 확인해.", tag: "냉정", reply: "예. 장비 문제로 설명되는지 다시 확인하겠습니다.", fx: {}, g: 1, trust: -5 }
      ]
    },
    {
      id: "dlg_sejin_susp",
      char: "윤세진",
      role: "연구원 / 의료관",
      actReq: 3,
      trustReq: function(tr){ return tr.sejin >= 45 },
      lines: [
        "지휘관님, ORACLE에서 이변체 대응 방법을 연구하라고 하잖아요.",
        "그런데 막상 표본을 요청하면 ‘회수 불가’라는 답만 돌아와요.",
        "관찰 기록이라도 보려고 하면 분석이 끝난 자료만 보내 주고요.",
        "그 자료에서 빠진 게 있으면 우린 어떻게 확인해요?"
      ],
      choices: [
        { label: "원본을 못 보게 하는 이유는 물어봤나?", tag: "분석", reply: "네. 왜 필요한지 적어 냈는데, 답은 또 ‘회수 불가’였어요.", fx: {}, g: -3, trust: 12 },
        { label: "안전 규정 때문일 거야.", tag: "냉정", reply: "표본은 그렇다 쳐도, 관찰 기록까지 위험하다는 건 이해가 안 돼요.", fx: {}, g: 1, trust: -5 }
      ]
    },
    {
      id: "dlg_doyun_susp",
      char: "강도윤",
      role: "전술지휘관",
      actReq: 3,
      trustReq: function(tr){ return tr.doyun >= 45 },
      lines: [
        "지휘관님, 요즘 순찰조에서 같은 보고가 여러 번 올라왔습니다.",
        "소리에 놀라 사방으로 흩어지던 짐승들이 갑자기 한쪽으로 방향을 튼답니다.",
        "그때마다 이변체들도 같은 방향으로 움직였고요.",
        "마치 한꺼번에 신호를 받은 것 같습니다."
      ],
      choices: [
        { label: "누가 움직임을 통제한다고 보나?", tag: "분석", reply: "아직 단정할 수는 없습니다. 다음엔 움직이기 직전에 무슨 일이 있었는지 보겠습니다.", fx: {}, g: -3, trust: 12 },
        { label: "무리 지어 다니는 짐승이라면 그럴 수 있어.", tag: "강경", reply: "예. 저도 처음엔 그렇게 봤습니다. 이변체까지 따라 움직이기 전에는요.", fx: {}, g: 1, trust: -5 }
      ]
    }
  );
})();
