// data-cards-15.js — 외부 인물 카드 + 미확인 관찰자 흔적 (C-248 ~ C-260)
// 닉 포스터 접촉, 박소영 합류/정체, 미확인 관찰자 흔적

function parkInquiryOpen(logs){
  return ['LOG-082','LOG-INTRO-SY','LOG-082-REPORT'].every(function(k){return logs.indexOf(k)>=0})&&
    !['LOG-083','ONCE-CS-018','LOG-083-PURSUE','LOG-083-WATCH','ONCE-CS-016','ONCE-CS-017','LOG-SY-CUT'].some(function(k){return logs.indexOf(k)>=0});
}

var CARDS_EXTERNAL = [

  // ═══ 닉 포스터 — 굴욕을 삼키고 정보를 얻다 ═══

  { id: "C-277", speaker:"jungchul", act: [3,4], priority: "상", bg: "restricted",
    cond: function(s,g,logs){ return s.day>=25 && logs.indexOf('LOG-080')>=0 && logs.indexOf('LOG-FOSTER-CASE')<0 },
    msg: "프로메테우스 한국 작전팀의 파일에 낯익은 이름이 있었다. 베버 직속 현장 요원, 닉 포스터.\n\n강원도에서 실종된 부하들을 모욕한 그자였다. 그를 때린 일로 나는 군법회의에 넘겨졌다.\n\n파일에는 별개의 작전이 기록돼 있었다. 한국 측 요원 한 명을 미끼로 썼고, 그 요원은 돌아오지 못했다. 보고서에 남은 말은 ‘전술적 오판’뿐이었다.",
    left: { label: "간부진에게 이 작전 기록을 보여 준다", resultMsg: "간부진과 함께 보고서에서 빠진 당시 피해 내용을 확인했다.", fx: { c: 0, r: 0, t: 1, o: -1 }, g: -1, log: "LOG-FOSTER-CASE" },
    right: { label: "작전 기록은 일단 나만 보관한다", resultMsg: "작전 파일을 내 자료함에 따로 보관했다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0, log: "LOG-FOSTER-CASE" } },

  { id: "C-248", speaker:"jungchul", act: [3,4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return s.day>=27 && logs.indexOf('LOG-080')>=0 && logs.indexOf('LOG-FOSTER-CASE')>=0 && logs.indexOf('LOG-081')<0 },
    msg: "외곽 감시 화면에서 닉 포스터가 두 손을 들어 보였다. 순찰조가 내 지시를 기다렸다.\n\n“지휘관님, 저쪽에서 대화를 요청합니다.”\n\n나도 모르게 오른쪽 눈썹 위의 흉터를 쓸었다. 그날 내가 때린 남자가 지금은 내 부하들 앞에 서 있었다.",
    left: { label: "내가 나가겠다. 경계는 유지해.", resultMsg: "순찰조에 경계를 유지하라고 지시하고 포스터를 만나러 나갔다.", fx: { c: 0, r: 0, t: 1, o: -2 }, g: -4 },
    right: { label: "접근을 막고 돌려보내.", resultMsg: "순찰조가 포스터를 돌려보냈다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-249", speaker:"foster", act: [3,4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return logs.indexOf('LOG-081')>=0 && logs.indexOf('LOG-081-DATA')<0 },
    msg: "약속한 장소에 나가자 포스터가 태블릿을 내밀었다.\n\n“강원도에서 내가 무슨 말을 했는지 기억합니다.”\n\n“그럼 이름도 기억해 둬. 박상훈 중위, 한동혁 일병. 자네가 비웃은 내 부하들이야.”\n\n포스터가 한동안 입을 다물었다.\n\n“이걸로 그 일을 덮자는 얘기는 아닙니다. 해안 방벽 자료가 어디로 넘어갔는지 직접 확인해 보시죠.”",
    left: { label: "자료는 두고 가게. 우리가 확인하지.", resultMsg: "포스터에게서 전송 기록을 받아 왔다. 기지에 남은 기록과 대조해 볼 생각이다.", fx: { c: 0, r: 0, t: 1, o: -3 }, g: -5 },
    right: { label: "가져가게. 자네 자료는 못 믿겠어.", resultMsg: "포스터는 말없이 태블릿을 거뒀다. 자료는 받지 않았다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: 0 } },

  { id: "C-250", speaker:"jungchul", act: [3,4], priority: "상", bg: "comms",
    cond: function(s,g,logs){ return logs.indexOf('LOG-081-DATA')>=0 && logs.indexOf('LOG-081-INTEL')<0 },
    msg: "포스터가 건넨 전송 시각을 지부의 송신 기록과 대조했다. 초 단위까지 일치했다.\n\n해안 방벽의 설계 사양, 봉쇄 전술, 이변체의 반응 기록. 수신처는 모두 ORACLE 중앙 노드였다.\n\n그날 포스터가 한 말은 지금도 용서할 수 없다. 그래도 이 기록을 못 본 셈 칠 수는 없었다.",
    left: { label: "검증 결과를 간부진과 공유한다", resultMsg: "간부진에게 두 기록의 전송 시각이 일치하는 부분을 보여 줬다.", fx: { c: 0, r: 0, t: 2, o: -3 }, g: -6 },
    right: { label: "내 자료함에만 보관한다", resultMsg: "대조 결과와 포스터가 건넨 자료를 내 자료함에 보관했다.", fx: { c: 0, r: 0, t: 0, o: -1 }, g: -2 } },

  // ═══ 박소영 — C-081에서 후보 A 선택 시 합류 (LOG-082) ═══

  // C-251 is intentionally unused; the facility-pressure branch resumes at C-252 after prior card-pool pruning.
  { id: "C-252", speaker:"soyoung", act: [4], priority: "상", bg: "base",
    cond: function(s,g,logs){ return logs.indexOf('LOG-082')>=0 && logs.indexOf('LOG-INTRO-SY')>=0 && logs.indexOf('LOG-SY-CUT')<0 && logs.indexOf('LOG-082-REPORT')<0 },
    msg: "박소영이 첫 보고서를 내밀었다. 서하은이 쓰던 표에 ‘수신 시각’이라는 칸이 하나 더 생겼다.\n\n“지휘관님, 두 초소에서 동시에 보낸 보고인데요. 이쪽만 늦게 들어왔어요. 초소 시계는 둘 다 맞고요.”\n\n“어디서 늦어진 건지 알 수 있나?”\n\n“중계 기록 원본을 보면 어느 구간에서 지체됐는지 알 수 있습니다.”",
    left: { label: "원본을 열어 줄 테니 경로를 확인해.", resultMsg: "중계 기록 원본을 열어 주고 두 보고가 어느 회선을 거쳤는지 확인하라고 했다.", fx: { c: 0, r: 0, t: 1, o: 0 }, g: -2 },
    right: { label: "공개 목록부터 대조해 보게.", resultMsg: "원본은 열어 주지 않았다. 공개 목록에서 접수 번호가 빠진 곳을 찾아보라고 했다.", fx: { c: 0, r: 0, t: 0, o: 1 }, g: 1 } },

  { id: "C-253", speaker:"foster", act: [4], priority: "상", bg: "forest",
    cond: function(s,g,logs){ return logs.indexOf('LOG-081')>=0 && parkInquiryOpen(logs) && (s.day>=30 || ParkInquiry.early(s.day,logs)) },
    msg: "포스터가 대뜸 물었다.\n\n“박소영 씨는 일 잘합니까?”\n\n“내가 새 분석관 이름까지 알려 줬던가?”\n\n“아뇨. 우리 쪽 사람이니까 알죠.”\n\n“서하은이 추천한 사람인데?”\n\n“맞습니다. 그 추천서를 부탁한 사람이 박소영 씨예요. 그 자리가 비기도 전에요.”",
    left: { label: "박소영에게 직접 경위를 묻는다", resultMsg: "포스터의 말만으로 단정할 순 없다. 박소영을 따로 부르기로 했다.", fx: { c: 0, r: 0, t: -2, o: -1 }, g: -3, log: "LOG-083-PURSUE" },
    right: { label: "모르는 척하고 교신 상대를 확인한다", resultMsg: "박소영에게는 알리지 않고 외부 교신을 확인하라고 지시했다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-083-WATCH" } },

  // ═══ 박소영 정체 — 포스터 미접촉 폴백 폭로 (합류했으나 LOG-081 없음) ═══
  // 포스터 미접촉 시 지휘관이 직접 조회한다. 조사 지시와 실제 증거는 다른 단계다.
  { id: "CS-018", speaker:"jungchul", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-081')<0 && parkInquiryOpen(logs) && (s.day>=30 || ParkInquiry.early(s.day,logs)) },
    msg: "정기 통신 감사 중 서하은의 추천서가 눈에 띄었다. 추천 요청은 전출이 결정되기도 전에 들어왔다.\n\n기지 통신망에는 추천서를 보낸 기록이 없다. 누가 먼저 자리가 빌 걸 알았을까?\n\n[ORACLE] 추천서 전달 경로를 확인할 수 없습니다.",
    left: { label: "박소영에게 추천 경위를 묻는다", resultMsg: "추천을 부탁한 경위를 박소영에게 직접 듣기로 했다.", fx: { c: 0, r: 0, t: -2, o: -1 }, g: -3, log: "LOG-083-PURSUE" },
    right: { label: "조용히 외부 교신을 확인한다", resultMsg: "추천서가 전달된 경로를 찾기 위해 외부 교신을 살피기로 했다.", fx: { c: 0, r: 0, t: 0, o: 0 }, g: -1, log: "LOG-083-WATCH" } },

  // ═══ C-253 분기 후속 — 추궁(CS-016) / 감시(CS-017) 루트가 서로 다른 결말로 갈림 ═══
  { id: "CS-016", speaker:"soyoung", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-083-PURSUE')>=0 && s.day>=31 },
    msg: "“박 분석관, 서 부지휘관에게 추천을 부탁했을 때 이미 그 자리가 빌 걸 알고 있었나?”\n\n박소영이 단말을 내려놓았다.\n\n“네. 프로메테우스에서 저를 보냈습니다. ORACLE이 봉쇄선 안에서 뭘 하는지 알아보라고요.”\n\n“여기서 본 걸 전부 보고했나?”\n\n“아뇨. 대원들 얘기는 뺐어요. 보고서에 안 적은 게 더 많습니다.”",
    left: { label: "분석은 계속해. 보고는 내게 먼저 하게.", resultMsg: "박소영에게 다음 보고서는 내가 먼저 읽겠다고 했다.", fx: { c: 0, r: 0, t: 2, o: -2 }, g: -2 },
    right: { label: "당분간 자료 열람을 제한하겠네.", resultMsg: "박소영이 열람할 수 있는 자료를 제한했다.", fx: { c: 0, r: 0, t: -1, o: 2 }, g: 1 } },

  { id: "CS-017", speaker:"jungchul", act: [4], priority: "상", bg: "comms", once: true,
    cond: function(s,g,logs){ return logs.indexOf('LOG-083-WATCH')>=0 && s.day>=31 },
    msg: "외부 교신 기록을 뒤지던 통신반에서 박소영이 새벽 3시 20분에 보낸 단파 전문을 찾아냈다. 수신처는 프로메테우스였다.\n\nCOASTAL MIRROR 자료가 저장된 위치 아래로 문장 하나가 더 복원됐다.\n\n“작전 종료 시 기지 인원은 회수 대상에서 제외.”\n\n박소영은 아직 우리가 이 전문을 읽은 줄 모른다.",
    left: { label: "박소영을 통해 거짓 정보를 흘린다", resultMsg: "박소영이 보게 될 자료에 거짓 정보를 섞도록 했다.", fx: { c: 0, r: 0, t: -1, o: 1 }, g: -1 },
    right: { label: "권한 회수를 준비하고 철수 명단에서 뺀다", resultMsg: "박소영을 철수 명단에서 제외하고 업무를 넘길 준비를 시켰다.", fx: { c: 0, r: -1, t: 1, o: 0 }, g: -1, log: "LOG-SY-CUT" } },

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
