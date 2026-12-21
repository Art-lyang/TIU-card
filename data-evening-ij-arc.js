// data-evening-ij-arc.js — 임재혁 간부 상실 붕괴 이브닝 라인 (urgent · 계단식)
// execLostCount 공용 헬퍼(data-cards-ij-arc.js) 런타임 참조. 전향(LOG-IJ-DEFECT) 후엔 이브닝 접촉 차단(components-evening.js).
// 계단: 상실 1 → 시스템으로 애도 회피 / 상실 2 → ORACLE을 유일한 안정처로 / 상실 2(후일) → 지휘관 판단 재감사(비난의 씨앗).
(function(){
  if(typeof EVENING_CHATS==='undefined'){ return; }
  function lost(logs){ return (typeof window!=='undefined'&&window.execLostCount)?window.execLostCount(logs):0; }
  function gate(min){ return function(ctx){ var logs=(ctx&&ctx.logs)||[]; return logs.indexOf('LOG-IJ-DEFECT')<0 && lost(logs)>=min; }; }

  EVENING_CHATS.push(
    { char:'임재혁', act:[2,3,4], dayMin:5, dayMax:99, priority:'urgent', responseKey:'ij_break_1', condFn:gate(1),
      lines:[
        "한 사람이 빠졌으니 그 사람이 하던 일을 나머지 인원한테 나눠 주면 됩니다. 근무표는 그렇게 고쳤습니다.",
        "그런데 그 이름 하나 지우는 데 한참 걸리더군요. 왜 하필 그 사람이었을까 싶어서요.",
        "당시 기록을 다시 봤습니다. ORACLE이 권고했던 경로는 저희가 택한 길과 달랐습니다."
      ] },
    { char:'임재혁', act:[2,3,4], dayMin:6, dayMax:99, priority:'urgent', responseKey:'ij_break_2', condFn:gate(2),
      lines:[
        "또 한 자리가 비었습니다.",
        "봉쇄선 상태도 자원 소모량도 ORACLE이 예측한 범위 안에 있습니다. 그런데 사람은 자꾸 줄어듭니다.",
        "요즘은 차라리 콘솔 앞에 혼자 있는 게 편합니다. 저건 갑자기 사라질 일은 없으니까요."
      ] },
    { char:'임재혁', act:[3,4], dayMin:8, dayMax:99, priority:'urgent', responseKey:'ij_break_3', condFn:gate(2),
      lines:[
        "밤마다 그날 기록을 다시 봅니다. ORACLE은 뭘 권고했고, 지휘관님은 어떤 결정을 내리셨는지요.",
        "결과가 예측과 달라진 건 매번 사람이 개입한 뒤였습니다.",
        "지휘관님을 탓하려는 게 아닙니다. 몇 번을 다시 봐도 그렇다는 겁니다."
      ] }
  );
})();
