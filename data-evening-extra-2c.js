// data-evening-extra-2c.js — Part C (외부 3명: 베버/포스터/박소영)
// ═══════════════════════════════════════════════════════════════
// 외부 3명 — 이브닝 챗 추가 (각 5개 목표)
// ═══════════════════════════════════════════════════════════════

// ─── 마르쿠스 베버 (+3 → 총 5) ────────────
EVENING_CHATS.push(
  { char: '마르쿠스 베버', act: [4], dayMin: 29, dayMax: 30,
    responseKey: 'weber_4c_29-30',
    lines: [
      "프로메테우스는 정부가 아닙니다. 민간 조직입니다.",
      "가입이 아니라 — 협조를 요청하는 겁니다.",
      "그 차이를 이해하는 사람이 드뭅니다.",
      "당신은 이해할 거라고 생각했습니다."
    ] },
  { char: '마르쿠스 베버', act: [4], dayMin: 31, dayMax: 33,
    responseKey: 'weber_4c_31-33',
    lines: [
      "당신네 나라 해안 방벽 — 설계도를 우리가 보강했습니다.",
      "기술적인 부분입니다. 보상 없이.",
      "왜? — 한국이 무너지면 동아시아 전체가 무너지니까.",
      "우리도 이해관계가 있습니다. 정확합니다."
    ] },
  { char: '마르쿠스 베버', act: [4], dayMin: 34, dayMax: 35,
    responseKey: 'weber_4c_34-35',
    lines: [
      "내가 독일에서 프로메테우스에 들어온 이유 — 별거 없습니다.",
      "형이 라인강 이변체 사고로 죽었습니다. 2029년.",
      "ORACLE은 그 사고를 '행정 오류'로 분류했고요.",
      "그 뒤로는 — 계산이 아니라 집념입니다."
    ] }
);

// ─── 닉 포스터 (+3 → 총 5) ────────────────
EVENING_CHATS.push(
  { char: '닉 포스터', act: [3,4], dayMin: 27, dayMax: 30,
    responseKey: 'foster_early_27-30',
    condFn: function(ctx){ var logs=ctx.logs||[]; return logs.indexOf('LOG-080')>=0 && logs.indexOf('LOG-081')<0; },
    priority: 'event',
    lines: [
      "외부 채널에 짧은 음성 패킷이 들어옵니다.",
      "발신자는 이름을 밝히지 않습니다. 하지만 억양과 말투는 기록과 일치합니다.",
      "\"닉 포스터입니다. 직접 만나자는 말은 아닙니다.\"",
      "\"당신이 베버의 말을 들었다면, 이제 내 쪽 이야기도 들어야 합니다.\""
    ] },
  { char: '닉 포스터', act: [4], dayMin: 29, dayMax: 30,
    responseKey: 'foster_4c_29-30',
    condFn: function(ctx){ var logs=ctx.logs||[]; return logs.indexOf('LOG-081')>=0; },
    lines: [
      "이중철. 내가 그때 당신 부대 찾아간 거 — 실수였습니다.",
      "오해하지 마세요. 사과 아닙니다. 분석 결과예요.",
      "그때 당신이 저지하지 않았다면 — 작전 자체가 틀어졌을 거고요.",
      "우리 둘 다 여기까진 못 왔을 겁니다."
    ] },
  { char: '닉 포스터', act: [4], dayMin: 31, dayMax: 33,
    responseKey: 'foster_4c_31-33',
    condFn: function(ctx){ var logs=ctx.logs||[]; return logs.indexOf('LOG-081')>=0; },
    lines: [
      "베버는 전략가입니다. 나는 — 그 밑에서 일하는 사람이고요.",
      "차이는 분명합니다. 베버는 죽어도 대체됩니다.",
      "나 같은 건 — 죽으면 그냥 끝나요.",
      "그래서 더 조심합니다. 그것만 알아두세요."
    ] },
  { char: '닉 포스터', act: [4], dayMin: 34, dayMax: 35,
    responseKey: 'foster_4c_34-35',
    condFn: function(ctx){ var logs=ctx.logs||[]; return logs.indexOf('LOG-081')>=0; },
    lines: [
      "당신이 내 정보를 쓰든 말든 — 제 책임은 다한 겁니다.",
      "다만, 부탁 하나만.",
      "필라델피아 쪽 지휘관은 — 당신 같은 사람이 아니었어요.",
      "그쪽은 이미 늦었습니다. 한국은 — 아직 아닙니다."
    ] }
);

// ─── 박소영 (+3 → 총 5) ─────────────────
EVENING_CHATS.push(
  { char: '박소영', act: [4], dayMin: 29, dayMax: 30,
    responseKey: 'soyoung_4c_29-30',
    lines: [
      "지휘관님, 서하은 선배 소식 들으셨어요?",
      "문서상 다른 시설로 전출되셨어요. 그런데 인계 후에는 연락이 잘 닿지 않아요.",
      "...선배도 알고 계셨을 거예요, 이 결과.",
      "저는 — 선배가 못 끝낸 걸 대신 하고 싶을 뿐입니다."
    ] },
  { char: '박소영', act: [4], dayMin: 31, dayMax: 33,
    responseKey: 'soyoung_4c_31-33',
    lines: [
      "ORACLE 쿼리 구조 보다가 — 반복되는 패턴 하나 발견했어요.",
      "매 세션마다 지휘관의 '이례적 판단'을 카탈로그화하고 있습니다.",
      "지휘관님이 하신 결정들 — 전부 분류되어 저장 중이라는 거예요.",
      "...이건 단순 로깅이 아닙니다."
    ] },
  { char: '박소영', act: [4], dayMin: 34, dayMax: 35,
    responseKey: 'soyoung_4c_34-35',
    lines: [
      "지휘관님. 저는 — 여기 오기까지 여러 이유가 있었어요.",
      "서하은 선배의 부탁도, 제 궁금증도, 그리고 — 다른 이유도.",
      "하지만 지금은 — 여기 사람들이 좋아서 남는 게 가장 큽니다.",
      "그것만은 진짜입니다. 믿어주세요."
    ] },

  // ═══ 루트 반응형 — 플레이어의 노선(GI/순응 로그)에 따라 밤 대화가 달라진다 ═══
  // ORACLE 순응 기조 (gi 상승 or COMPLY 로그) — 간부들이 변해가는 기지를 감지한다
  { char: '강도윤', act: [3], dayMin: 15, dayMax: 24,
    responseKey: 'doyun_route_comply',
    condFn: function(ctx){ return (ctx.gi||0)>=15; },
    lines: [
      "지휘관님, 방금 전진 명령이 내려왔습니다.",
      "그런데 순찰조에서 길이 끊겨서 우회해야 한다고 무전을 보내왔습니다.",
      "명령대로라면 그 길로 진입해야 합니다.",
      "이렇게 현장 상황과 명령이 다를 땐 누구한테 확인하면 되겠습니까?"
    ] },
  { char: '서하은', act: [3], dayMin: 15, dayMax: 26,
    responseKey: 'haeun_route_comply',
    condFn: function(ctx){ var n=0;['LOG-A2-COMPLY-01','LOG-A2-COMPLY-02','LOG-A2-COMPLY-03','LOG-A2-COMPLY-04'].forEach(function(l){if(ctx.logs.indexOf(l)>=0)n++}); return n>=2||(ctx.gi||0)>=20; },
    lines: [
      "지휘관님, 오늘 올린 보고서에 제가 덧붙인 의견을 보셨습니까?",
      "순찰 인원을 줄여도 된다는 권고에 제가 반대했습니다.",
      "그런데 본부에 도착한 보고서에는 순찰 횟수와 인원만 나옵니다.",
      "제가 왜 반대했는지 적은 대목이 통째로 빠졌습니다."
    ] },
  { char: '윤세진', act: [3,4], dayMin: 18, dayMax: 33,
    responseKey: 'sejin_route_comply',
    condFn: function(ctx){ return ctx.logs.indexOf('LOG-A3-COMPLY-03')>=0; },
    lines: [
      "중앙 서버로 자료를 보내면 분석이 마흔 배나 빠르다고 했거든요.",
      "그런데 저한테 오는 건 매번 ‘분석 완료’라는 알림뿐이에요.",
      "결과를 봐야 제 가설이 맞았는지 틀렸는지 알 텐데요.",
      "지휘관님이 요청하시면 결과를 받아 볼 수 있을까요?"
    ] },
  { char: '임재혁', act: [2,3], dayMin: 9, dayMax: 24,
    responseKey: 'jaehyuk_route_comply',
    condFn: function(ctx){ return ctx.logs.indexOf('LOG-A2-COMPLY-04')>=0||(ctx.gi||0)>=18; },
    lines: [
      "무전이 자꾸 중간에 끊겨서 송신기를 점검해 봤습니다.",
      "기계에는 이상이 없었습니다. 대원들이 말하다 말고 송신 버튼에서 손을 뗀 겁니다.",
      "무슨 말이 필터에 걸릴지 몰라서 차라리 말하지 않는답니다.",
      "이러다가는 현장에 위험이 닥쳐도 제때 알리지 못할 수 있습니다."
    ] },
  // 저항/이탈 기조 (gi 하락) — 간부들이 조용히 곁을 내준다
  { char: '강도윤', act: [3], dayMin: 15, dayMax: 26,
    responseKey: 'doyun_route_resist',
    condFn: function(ctx){ return (ctx.gi||0)<=-10; },
    lines: [
      "지휘관님, 요즘 ORACLE 권고와 다른 명령을 자주 내리시더군요.",
      "그때마다 지휘관님이 좋지 않은 평가를 받으시는 걸 압니다.",
      "그런데 그 명령 덕에 살아 돌아온 대원들도 있습니다.",
      "다음에도 지시가 엇갈리면 저는 지휘관님 명령을 따르겠습니다."
    ] },
  { char: '서하은', act: [3], dayMin: 16, dayMax: 27,
    responseKey: 'haeun_route_resist',
    condFn: function(ctx){ return (ctx.gi||0)<=-12; },
    lines: [
      "이번 주에 지휘관님이 ORACLE 권고를 따르지 않은 건을 모아 봤습니다.",
      "목록만 읽으면 아무 이유 없이 명령을 거부하신 것처럼 보입니다.",
      "그래서 요약본에 그때 현장에서 무슨 일이 있었는지 덧붙였습니다.",
      "결재 전에 그 부분을 한번 봐 주시겠습니까?"
    ] },
  { char: '윤세진', act: [3], dayMin: 17, dayMax: 28,
    responseKey: 'sejin_route_resist',
    condFn: function(ctx){ return (ctx.gi||0)<=-10; },
    lines: [
      "지휘관님, 요즘 연구 자료를 중앙에 보내기 전에 사본을 하나씩 남겨요.",
      "규정에 어긋나는 건 알아요.",
      "그런데 중앙에서 돌아온 요약본에 제가 관찰한 반응이 통째로 빠져 있었어요.",
      "원본까지 없어지면 그걸 어떻게 증명하겠어요?"
    ] },
  { char: '임재혁', act: [2,3], dayMin: 10, dayMax: 25,
    responseKey: 'jaehyuk_route_resist',
    condFn: function(ctx){ return (ctx.gi||0)<=-10; },
    lines: [
      "지휘관님, 동쪽 통신탑 근처에서 위성 기록이 비는 시간대를 찾았습니다.",
      "새벽 두 시부터 사십 분간입니다. 위성이 궤도를 보정하는 동안이죠.",
      "그 시간에 탑 바로 아래에 서면 위성에는 안 잡힙니다.",
      "이 얘기는 지휘관님께 먼저 드리는 게 좋겠다고 생각했습니다."
    ] }
);

EVENING_CHATS.push(
  { char: '강도윤', act: [2], dayMin: 8, dayMax: 14, responseKey: 'doyun_route_comply_a2',
    condFn: function(ctx){ return (ctx.gi||0)>=8; },
    lines: [
      "지휘관님, 요즘은 보고서를 올리자마자 승인이 납니다.",
      "오늘은 제가 첨부한 지도도 열어 보지 않았더군요.",
      "제 보고서를 누가 읽긴 하는 겁니까?"
    ] },
  { char: '강도윤', act: [2], dayMin: 8, dayMax: 14, responseKey: 'doyun_route_resist_a2',
    condFn: function(ctx){ return (ctx.gi||0)<=-6; },
    lines: [
      "지휘관님, 이번에는 ORACLE 권고를 따르지 않으셨더군요.",
      "대원들이 그러더군요. 이번엔 누가 우리 보고서를 끝까지 읽어 본 것 같다고요.",
      "다음 작전 때도 현장 의견을 먼저 말씀드려도 되겠습니까?"
    ] },
  { char: '서하은', act: [2], dayMin: 8, dayMax: 14, responseKey: 'haeun_route_comply_a2',
    condFn: function(ctx){ return (ctx.gi||0)>=8 || ctx.logs.indexOf('LOG-A2-COMPLY-01')>=0; },
    lines: [
      "지휘관님, 요즘은 제가 쓴 요약본과 현장 보고서 원본을 본부에 함께 보냅니다.",
      "그런데 답장에는 원본에 적힌 숫자 얘기뿐입니다.",
      "제가 왜 그런 판단을 했는지까지 전달되고 있는지 모르겠습니다."
    ] },
  { char: '서하은', act: [2], dayMin: 8, dayMax: 14, responseKey: 'haeun_route_resist_a2',
    condFn: function(ctx){ return (ctx.gi||0)<=-6; },
    lines: [
      "오늘 지휘관님이 권고를 따르지 않은 이유를 직접 적어 주셨더군요.",
      "부임하시기 전 석 달 동안 저는 그 자리에 늘 ‘이의 없음’이라고 썼습니다.",
      "다른 의견을 적어도 된다는 게 이렇게 반가울 줄 몰랐습니다."
    ] }
);
