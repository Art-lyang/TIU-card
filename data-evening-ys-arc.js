// data-evening-ys-arc.js — 윤세진 연구 지연 누적 시 초조·불안 이브닝 라인
// 지연 카운트(LOG-SEJIN-DELAY-*) 2/3/4 계단으로 격화. priority:'urgent'라 조건 충족 시 최우선 노출.
// 사망(LOG-SEJIN-DEAD) 후엔 condFn + isEveningContactUnavailableByLogs로 이중 차단.
(function(){
  if(typeof EVENING_CHATS==='undefined')return;
  function ysDelay(logs){ return (logs||[]).filter(function(l){ return /^LOG-SEJIN-DELAY-/.test(l); }).length; }
  function gate(min){ return function(p){ var logs=(p&&p.logs)||[]; return logs.indexOf('LOG-INTRO-YS')>=0 && logs.indexOf('LOG-SEJIN-DEAD')<0 && ysDelay(logs)>=min; }; }
  EVENING_CHATS.push(
    { char:'윤세진', act:[2,3], dayMin:11, dayMax:99, priority:'urgent', responseKey:'sejin_anxiety_1', condFn:gate(2),
      lines:[
        "지휘관님, 요즘 잠이 잘 안 와요.",
        "밀린 분석은 자꾸 쌓이는데 제가 다 볼 때까지 이변체가 기다려 주진 않잖아요.",
        "눈만 감으면 너무 늦은 건 아닌가 싶어서 다시 일어나게 돼요."
      ] },
    { char:'윤세진', act:[2,3], dayMin:11, dayMax:99, priority:'urgent', responseKey:'sejin_anxiety_2', condFn:gate(3),
      lines:[
        "장비에 또 경고등이 들어왔어요. 일단은 조치해 뒀는데 얼마나 버틸지 모르겠어요.",
        "솔직히 겁나요. 제가 만지다가 더 큰 문제가 생길까 봐요.",
        "조금만 더 도와주시면 좋겠는데… 아니에요. 일단 제가 다시 볼게요."
      ] },
    { char:'윤세진', act:[2,3], dayMin:11, dayMax:99, priority:'urgent', responseKey:'sejin_anxiety_3', condFn:gate(4),
      lines:[
        "괜찮다고, 아직은 괜찮다고 계속 저한테 얘기하고 있어요.",
        "표본도 얼마 안 남았고 장비도, 저도 한계예요. 그렇다고 여기서 손을 놓을 순 없잖아요.",
        "혹시… 제게 무슨 일이 생기면, 데이터는 꼭 남겨 주세요. 그거면 됩니다."
      ] }
  );
})();
