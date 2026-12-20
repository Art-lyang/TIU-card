// data-evening-trust-3.js - additional trust/state evening chat variants
// Weber, Foster, and Park So-young variants are provided by the extra evening files.
Object.assign(EVENING_TRUST_LINES, {});

// Kang Do-yun injury state (LOG-074-DONE)
// He survives the night assault, but cannot return to field duty.
var DOYUN_INJURED_LINES = {
  low: [
    "...보고드립니다.",
    "현장 복귀는 불가능합니다.",
    "이상입니다."
  ],
  mid: [
    "...아직 움직일 수는 있습니다.",
    "현장 복귀가 안 되니까... 답답합니다.",
    "지휘관님. 임무 관련이면 말씀하십시오. 머리는 멀쩡합니다."
  ],
  high: [
    "지휘관님.",
    "솔직히... 제가 못 나가는 게 불안합니다. 밖에서 무슨 일이 생기면.",
    "임무 조언이라도 드리겠습니다. 그게 지금 제가 할 수 있는 일입니다.",
    "...옆에 없어도 이해하십시오. 지휘관님의 결정은 따르겠습니다."
  ],
  bond: [
    "지휘관님.",
    "...살아있어도 수행이라고 해야 합니까. 현장을 못 나가니까 미칠 것 같습니다.",
    "그래도 제 머리는 굴러갑니다. 작전이든 인원 배치든 물어봐 주십시오.",
    "...그날 밤 지휘관님이 저를 살려둔 결정은 이해합니다. 잊지 않겠습니다."
  ]
};

var DOYUN_MINOR_WOUND_LINES = {
  low: ["왼팔은 치료받았습니다. 당분간 직접 진입은 어렵습니다."],
  mid: ["팔에 붕대를 감았습니다. 당분간 수중 진입은 다른 조가 맡습니다."],
  high: ["다친 팔은 좀 나아졌습니다. 당분간 저는 밖에서 작전을 지휘하겠습니다."],
  bond: ["무리하지 말라는 윤세진 말, 이번엔 듣기로 했습니다. 제가 퇴로를 맡겠습니다."]
};
