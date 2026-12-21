// data-evening-trust-3.js - additional trust/state evening chat variants
// Weber, Foster, and Park So-young variants are provided by the extra evening files.
Object.assign(EVENING_TRUST_LINES, {});

// Kang Do-yun injury state (LOG-074-DONE)
// He survives the night assault, but cannot return to field duty.
var DOYUN_INJURED_LINES = {
  low: [
    "지휘관님, 강도윤입니다.",
    "아직 현장에 복귀할 수 없다는 소견을 받았습니다.",
    "작전 관련 지시는 여기서 듣겠습니다."
  ],
  mid: [
    "지휘관님, 이제 거동은 할 수 있습니다.",
    "아직 현장에 나가지는 못합니다. 가만히 있으려니 답답하군요.",
    "작전 계획을 검토하는 일이라면 여기서도 할 수 있습니다."
  ],
  high: [
    "지휘관님, 대원들은 무사합니까?",
    "무전으로만 상황을 듣고 있자니 더 불안합니다.",
    "제가 직접 나가지는 못해도 작전 계획은 같이 검토할 수 있습니다.",
    "필요하시면 언제든 불러 주십시오."
  ],
  bond: [
    "지휘관님, 그날 밤 일은 잊지 않겠습니다.",
    "저를 살려 주셨는데 정작 대원들과 같이 나갈 수가 없으니 미칠 노릇입니다.",
    "여기서라도 제가 할 수 있는 일을 하고 싶습니다.",
    "작전을 짜시거나 인원을 배치하실 때 저도 좀 끼워 주십시오."
  ]
};

var DOYUN_MINOR_WOUND_LINES = {
  low: ["왼팔은 치료받았습니다. 당분간 직접 진입은 어렵습니다."],
  mid: ["팔에 붕대를 감았습니다. 당분간 수중 진입은 다른 조가 맡습니다."],
  high: ["다친 팔은 좀 나아졌습니다. 당분간 저는 밖에서 작전을 지휘하겠습니다."],
  bond: ["이번엔 윤 의료관 말대로 무리하지 않기로 했습니다. 제가 퇴로를 맡겠습니다."]
};
