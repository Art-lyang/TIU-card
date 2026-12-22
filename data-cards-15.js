// data-cards-15.js — 외부 인물 카드 + 미확인 관찰자 흔적 (C-248 ~ C-260)
// 닉 포스터 접촉, 박소영 합류/정체, 미확인 관찰자 흔적

var CARDS_EXTERNAL = [

  // ═══ 닉 포스터 — 굴욕을 삼키고 정보를 얻다 ═══

  { id: "C-277", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return s.day>=25 && logs.indexOf('LOG-080')>=0 && logs.indexOf('LOG-FOSTER-CASE')<0 && logs.indexOf('LOG-081')<0 },
    msg: "임재혁이 프로메테우스 인물 파일 일부를 복원했습니다.\n\n이름: 닉 포스터.\n\n과거 한국지부 주변 작전에서, 그는 봉쇄선 내부 요원 한 명을 미끼로 쓴 전력이 있습니다. 공식 보고서에는 \"전술적 오판\"으로만 남았습니다.\n\n강도윤: \"그 이름, 기억합니다. 그때 우리 쪽이 사람을 잃었습니다.\"\n\n포스터가 가진 정보는 유용할 수 있습니다. 하지만 그를 만나는 일은 단순한 정보 거래가 아닙니다.",
    left: { label: "사건 파일을 팀에 공유", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1, log: "LOG-FOSTER-CASE" },
    right: { label: "지휘관 선에서만 보관", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0, log: "LOG-FOSTER-CASE" } },

  { id: "C-248", act: [3,4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return s.day>=27 && logs.indexOf('LOG-080')>=0 && logs.indexOf('LOG-FOSTER-CASE')>=0 && logs.indexOf('LOG-081')<0 },
    msg: "기지 외곽 감시 카메라. 닉 포스터가 다시 잡혔습니다.\n\n이번엔 담배도 없습니다. 손을 들어 보이고 있습니다.\n\n임재혁: \"접근 의사를 표시하는 겁니다. 비무장이에요.\"\n\n... 그 얼굴을 보면 옛 기억이 떠오릅니다.",
    left: { label: "만난다 — 과거는 묻는다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -4 },
    right: { label: "무시한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-249", act: [3,4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return logs.indexOf('LOG-081')>=0 && logs.indexOf('LOG-081-DATA')<0 },
    msg: "포스터가 태블릿을 내려놓습니다.\n\n\"당신 부대원들에게 했던 말, 기억합니다. 내가 했던 판단도 기록에 남아 있겠죠.\"\n\n그는 잠깐 입을 다뭅니다. 당신은 기다립니다.\n\n\"내가 주는 정보로 그 일이 없어지는 건 아닙니다. 따로 판단하십시오.\"\n\n태블릿 화면에는 ORACLE이 각 지부에서 추출하는 데이터의 흐름도가 있습니다.\n\n\"한국 봉쇄 성공 데이터가 어디로 가는지, 확인할 수 있습니다.\"",
    left: { label: "데이터를 받는다", fx: { c: 0, r: 0, t: 1, o: -3 }, g: -5 },
    right: { label: "믿을 수 없다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-250", act: [3,4], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-081-DATA')>=0 && logs.indexOf('LOG-081-INTEL')<0 },
    msg: "포스터의 데이터를 임재혁이 검증했습니다.\n\n\"진짜입니다. ORACLE 내부 라우팅 구조예요.\"\n\n한국 해안 방벽 기술 사양, 봉쇄 전술 데이터, 이변체 반응 패턴.\n모두 ORACLE 중앙 노드로 전송되고 있었습니다.\n\n\"한국은 실험장이에요.\" 포스터의 말이 떠오릅니다.\n\"당신들이 성공할수록 ORACLE에겐 더 좋은 데이터입니다.\"",
    left: { label: "팀 전체에 공유한다", fx: { c: 0, r: 0, t: 2, o: -3 }, g: -6 },
    right: { label: "지휘관만 알고 있는다", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -2 } },

  // ═══ 박소영 — C-081에서 후보 A 선택 시 합류 (LOG-082) ═══

  // C-251 is intentionally unused; the facility-pressure branch resumes at C-252 after prior card-pool pruning.
  { id: "C-252", act: [4], priority: "상", bg: "base",
    cond: function(s,g,logs){ return logs.indexOf('LOG-082')>=0 && logs.indexOf('LOG-082-REPORT')<0 },
    msg: "박소영이 합류한 지 이틀째.\n\n첫 보고가 올라왔습니다.\n\n\"ORACLE 데이터 스트림 구조를 파악했습니다. 서하은 선배의 분석 로그가 큰 도움이 됐어요.\"\n\n임재혁: \"솔직히 놀랐습니다. 외부인이 이렇게 빨리 적응하는 건 처음 봅니다.\"\n\n... 유능합니다. 의심할 이유가 없습니다.",
    left: { label: "핵심 데이터 접근 허가", fx: { c: 0, r: 0, t: 1, o: 0 }, g: -2 },
    right: { label: "제한된 접근만 허용", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "C-253", act: [4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return logs.indexOf('LOG-082')>=0 && logs.indexOf('LOG-081')>=0 && logs.indexOf('LOG-083-PURSUE')<0 && logs.indexOf('LOG-083-WATCH')<0 && s.day>=30 },
    msg: "포스터와의 대화 중.\n\n\"아, 새 분석관이 왔다면서요?\"\n\n무심하게 말합니다.\n\n\"소영이... 잘 적응하던가요?\"\n\n이름을 알고 있습니다.\n\n\"... 아. 몰랐어요? 우리 쪽 사람인데.\"\n\n웃습니다.\n\n\"서하은이 추천했다고요? 맞아요. 소영이가 그렇게 부탁한 거니까.\"",
    left: { label: "박소영을 추궁한다", fx: { c: 0, r: 0, t: -2, o: -1 }, g: -3, log: "LOG-083-PURSUE" },
    right: { label: "모른 척한다 — 감시한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-083-WATCH" } },

  // ═══ 박소영 정체 — 포스터 미접촉 폴백 폭로 (합류했으나 LOG-081 없음) ═══
  // C-253은 포스터 접촉(LOG-081)을 거쳐야 정체가 드러난다. 박소영을 합류(LOG-082)시켰지만
  // 포스터를 무시한 플레이어를 위해, 임재혁의 통신 감사로 같은 반전을 회수하는 대체 진입점.
  { id: "CS-018", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-082')>=0 && logs.indexOf('LOG-081')<0 && logs.indexOf('LOG-083-PURSUE')<0 && logs.indexOf('LOG-083-WATCH')<0 && s.day>=30 },
    msg: "정기 통신 감사 중 임재혁이 추천서 한 장을 띄웠습니다.\n\n\"지휘관님, 서하은 선배가 남긴 박소영 분석관 추천서입니다. 기지 통신망을 다 뒤져 봤는데, 이걸 보낸 기록이 없어요.\"\n\n강도윤: \"추천을 부탁한 게 서 부지휘관 전출 결정 전이었죠. 그 자리가 빌 걸 누가 미리 알았습니까?\"\n\n[ORACLE: 추천서 전달 경로 확인 불가.]",
    left: { label: "박소영을 추궁한다", fx: { c: 0, r: 0, t: -2, o: -1 }, g: -3, log: "LOG-083-PURSUE" },
    right: { label: "모른 척한다 — 감시한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-083-WATCH" } },

  // ═══ C-253 분기 후속 — 추궁(CS-016) / 감시(CS-017) 루트가 서로 다른 결말로 갈림 ═══
  { id: "CS-016", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-083-PURSUE')>=0 && s.day>=31 },
    msg: "추궁 다음 날. 박소영은 부인하지 않습니다.\n\n\"...맞아요. 프로메테우스가 보냈습니다. ORACLE이 봉쇄선 안에서 뭘 하는지 보라고.\"\n\n\"하지만 여기 와서 본 건... 당신들이었어요. 보고서에 안 적은 게 더 많습니다.\"\n\n그녀가 단말기를 내려놓습니다. \"이제 어떻게 하실 겁니까.\"",
    left: { label: "신뢰선에 복귀 — 자산으로 쓴다", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -2 },
    right: { label: "감시 하에 업무를 제한한다", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 1 } },

  { id: "CS-017", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-083-WATCH')>=0 && s.day>=31 },
    msg: "박소영을 감시한 지 사흘째.\n\n임재혁: \"03:20, 박소영이 단파로 외부에 송신했습니다. 수신처 — 프로메테우스.\"\n\n복원된 내용: ORACLE의 COASTAL MIRROR 데이터 위치, 그리고 한 줄.\n\n\"기지 인원은 작전 종료 시 회수 대상 아님.\"\n\n그녀는 자신이 발각된 걸 모릅니다.",
    left: { label: "역정보를 흘린다", fx: { c: 0, r: 0, t: -1, o: 1 }, g: -1 },
    right: { label: "조용히 손절을 준비한다", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -1, log: "LOG-SY-CUT" } },

  // ═══ 미확인 관찰자 — 흔적만 남기는 관찰자 ═══

  // Act 3: 미확인 관찰자 흔적은 프로메테우스 접촉 이후부터 노출
  { id: "C-254", act: [3], priority: "하", bg: "forest", speaker: "doyun",
    cond: function(s,g,logs){ return s.day>=14 },
    msg: "외곽 순찰조에서 보고가 들어왔습니다.\n\n“봉쇄선 동쪽 500미터 지점에서 발자국을 발견했습니다. 밑창 무늬는 군화나 등산화 자국과 다릅니다. 일부는 누군가 일부러 지운 것으로 보입니다.”",
    hint: "정밀 수색을 지시하면 수색 결과가 이어집니다.",
    left: { label: "정밀 수색 — 3시간", fx: { c: 1, r: -1, t: 0, o: 0 }, g: 0, resultMsg: "순찰조에 발견 지점 주변의 수색 범위를 넓히도록 지시했다." },
    right: { label: "기록만 남긴다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 0, resultMsg: "발견 위치와 사진을 기록한 뒤 순찰조에 복귀를 지시했다." } },

  { id: "C-255", act: [3], priority: "하", bg: "comms",
    cond: function(s,g,logs){ return s.day>=15 },
    msg: "임재혁이 야간 통신 로그를 분석하던 중.\n\n\"03:14에 0.7초간 외부 전파 교란이 있었습니다.\"\n\n자연 현상으로 보기엔 너무 깨끗한 파형입니다.\n\n\"누군가 우리 통신 주파수를 스캔한 겁니다. 단, 감청까지는 아닙니다.\"\n\n[ORACLE: 해당 시간대 이상 기록 없음.]",
    left: { label: "통신 암호 교체", fx: { c: 0, r: -1, t: 0, o: 1 }, g: 0 },
    right: { label: "모니터링 강화만", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  // Act 3: 관찰이 구체화
  { id: "C-256", act: [3], priority: "하", bg: "restricted",
    cond: function(s,g,logs){ return s.day>=16 },
    msg: "서버실 접근 로그에 이상 기록.\n\n임재혁: \"02:41. 인식 불가 세션이 0.3초 접속했습니다.\"\n\n인증 토큰이 없습니다. 하지만 차단되지도 않았습니다.\n\n\"마치... 시스템이 이 접근을 허용한 것처럼 보입니다.\"\n\n[ORACLE: 정기 자가 진단 세션입니다. 이상 없음.]",
    left: { label: "ORACLE 설명을 의심한다", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -3 },
    right: { label: "ORACLE 설명을 받아들인다", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "C-257", act: [3], priority: "하", bg: "forest", speaker: "doyun",
    cond: function(s,g,logs){ return s.day>=17 },
    msg: "외곽 순찰조가 기지 북동쪽 고지대에서 관찰 거점으로 보이는 장소를 발견했습니다.\n\n“방수포를 쳤던 흔적에 배수로까지 있습니다. 풀도 많이 눌려 있습니다. 최소 2주 이상 사용한 곳으로 보입니다. 남겨진 장비는 발견하지 못했습니다.”\n\n이곳에서는 기지 전체를 내려다볼 수 있습니다.",
    left: { label: "함정을 설치한다", fx: { c: 1, r: -1, t: 0, o: 0 }, g: -1, resultMsg: "거점에 다시 접근하는 인원이 있는지 확인할 수 있도록 순찰조에 함정 설치를 지시했다." },
    right: { label: "건드리지 않고 감시한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0, resultMsg: "현장의 흔적을 그대로 보존하고 거점으로 이어지는 동선을 감시하도록 했다." } },

  // Act 3: 존재감이 짙어짐
  { id: "C-258", act: [3,4], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return s.day>=26 },
    msg: "임재혁이 긴급 보고.\n\n\"기지 내부에서 소형 감청 장비 조각을 발견했습니다.\"\n\n회의실 환기구 안. 이미 작동을 멈춘 상태입니다.\n\n\"제조사 마킹이 없습니다. 군용도 아니고 시판품도 아닙니다.\"\n\n누군가 우리 안에 들어왔다 나갔습니다.\n\n[ORACLE: 내부 보안 점검에서 탐지된 이상 없음.]",
    left: { label: "전체 기지 보안 수색", fx: { c: -1, r: -2, t: 1, o: 0 }, g: -2 },
    right: { label: "ORACLE에 보안 감사 요청", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "C-259", act: [4], priority: "중", bg: "comms",
    cond: function(s,g,logs){ return s.day>=30 },
    msg: "야간. ORACLE 외부 채널에서 미식별 암호화 신호가 포착되었습니다.\n\n임재혁: \"이건... ORACLE 프로토콜이 아닙니다. 프로메테우스도 아니에요.\"\n\n신호는 4.2초간 지속. 기지 좌표를 향하고 있었습니다.\n\n\"제3자입니다. 우리를 보고 있는 누군가.\"\n\nORACLE도 프로메테우스도 아닌 존재.\n\n[ORACLE: 분석 불가. 무시를 권고합니다.]",
    left: { label: "역추적을 시도한다", fx: { c: 0, r: -1, t: 0, o: -2 }, g: -4 },
    right: { label: "기록만 남기고 경계 강화", fx: { c: 1, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-276", act: [4], priority: "하", bg: "base",
    cond: function(s,g,logs){ return s.day>=30 },
    msg: "아침 점검. 지휘관실 책상 위에 놓인 종이 한 장.\n\n어젯밤 누구도 이 방에 들어온 기록이 없습니다.\n\n메모:\n\"당신은 올바른 질문을 하고 있습니다.\n계속하십시오.\n— 強\"",
    left: { label: "필적을 분석한다", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -2 },
    right: { label: "메모를 보관한다", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

];

if(typeof CARDS !== 'undefined') CARDS = CARDS.concat(CARDS_EXTERNAL);
