// data-cards-prometheus-lee.js
// 이중철 개인 서사 보강: 과거 사건 때문에 프로메테우스를 기피하는 감정선

// The commander can read material that his current clearance covers.
// Use the evidence actually obtained earlier when the external recording arrives.
function gangwonRecordContext(logs,en){
  logs=Array.isArray(logs)?logs:(typeof Save!=='undefined'?Save.getLogs():[]);
  logs=logs||[];
  function has(id){return logs.indexOf(id)>=0}
  if(has('LOG-LJC-REC-TRANSCRIPT-PRIVATE')||has('LOG-LJC-REC-TRANSCRIPT-SHARED'))return en?
    'I took out the transcript the military records reply had made available.':'특재사 회신으로 열람한 교신 전사본을 다시 꺼냈다.';
  if(has('LOG-LJC-REC-FIELD-SHARED')||has('LOG-LJC-REC-FIELD-PRIVATE'))return en?
    'I remembered the copy of Kang Do-yun’s team record. It could tell me where his team had been, but not where Park’s had gone.':
    '강도윤이 가져온 당시 팀의 기록이 떠올랐다. 그 기록만으로 박상훈의 분대가 어디로 사라졌는지는 알 수 없었다.';
  if(has('LOG-LJC-REC-SDAC-EXT')||has('LOG-LJC-REC-SDAC-FILE'))return en?
    'The official summary I had read ended at loss of contact and the unsuccessful search.':
    '열람했던 사후 보고서에는 교신 두절과 수색 결과까지만 남아 있었다.';
  if(has('LOG-LJC-REC-LOCAL-EXT')||has('LOG-LJC-REC-LOCAL-FILE'))return en?
    'The branch copy I had found contained only the summary and a list of the source records.':
    '지부에서 확인한 사본에는 사후 보고 요약과 원본 자료의 목록만 남아 있었다.';
  return '';
}
function gangwonShellReview(logs,en){
  logs=Array.isArray(logs)?logs:(typeof Save!=='undefined'?Save.getLogs():[]);
  function has(id){return logs.indexOf(id)>=0}
  var text=en?'Intelligence analysis has reviewed the field report against the accessible records.':'정보분석실에서 현장 보고와 당시의 자료를 대조한 결과를 보내왔다.';
  if(has('LOG-M002-VOICES')){
    text+='\n\n'+(en?'C-14 · The creature reproduced Lieutenant Park’s last report and voices resembling those of his squad.':'C-14 · 현장 개체가 박상훈 중위의 마지막 정상 보고와 분대원들의 목소리를 모방했다는 진술.');
    if(has('LOG-M002-ELIMINATED'))text+='\n'+(en?'Current specimen: Elimination confirmed.':'현재 개체: 제거 완료.');
    else if(has('LOG-M002-CAPTURED'))text+='\n'+(en?'Current specimen: Captured alive and transferred to research.':'현재 개체: 생포 후 연구팀 인계.');
    else if(has('LOG-M002-OBSERVED'))text+='\n'+(en?'Current specimen: Location recorded. No capture or elimination.':'현재 개체: 위치 관측 후 철수. 생포 및 제거 미실시.');
    text+='\n'+(has('LOG-M002-VOICE-MATCH')?(en?'ORACLE compared the patterns and found matches for Park and Han.':'ORACLE 음성 패턴 대조: 박상훈 중위 및 한동혁 일병과 일치.'):
      (en?'No verified historical voice-pattern match is on file.':'당시 음성과의 공식 대조 결과: 미확인.'));
  }else if(has('LOG-ME01-GANGWON-VOICE')){
    text+='\n\n'+(en?'South gate · The commander reported hearing a passage that resembled Park’s report. The gate target was subdued. Its connection to the historic attack remains uncertain.':
      '남측 게이트 · 박 중위의 보고와 유사한 구절을 들었다는 현장 진술. 게이트 개체는 제압했다. 당시 공격 개체와의 연관성은 미확인.');
  }
  if(has('LOG-LJC-REC-TRANSCRIPT-PRIVATE')||has('LOG-LJC-REC-TRANSCRIPT-SHARED')){
    text+='\n\n'+(en?'The words reported by the commander are consistent with the authorized transcript. Access to the original audio still requires permission.':
      '현장에서 들었다는 구절과 앞서 열람한 교신 전사본의 문구가 일치한다. 당시 음성 원본의 열람은 별도 승인이 필요하다.');
  }else{
    text+='\n\n'+(en?'The branch records do not contain the original audio from the eastern Gangwon incident.':'지부에서는 당시 교신의 음성 원본을 열람할 수 없다.');
  }
  var lead=has('LOG-M002-VOICES')?(en?'It seems likely the C-14 creature attacked Park’s squad that day. Identification records from the incident are still missing.':'C-14의 개체가 그날 박 중위의 분대를 습격했을 가능성이 높다. 당시 개체의 식별 자료는 아직 없다.'):
    (en?'The voices from the gate could be connected to the old disappearances.':'게이트에서 들었던 목소리도 당시 실종 사건과 관련이 있을 수 있다.');
  return text+'\n\n'+lead+' '+(en?'Should I submit this comparison to SDAC and ask them to reopen the case?':'이 대조 자료를 첨부해 특재사에 재조사를 요청할까?');
}
function gangwonPrometheusOpening(logs,en){
  logs=Array.isArray(logs)?logs:(typeof Save!=='undefined'?Save.getLogs():[]);
  var context=gangwonRecordContext(logs,en);
  var encounter=logs.indexOf('LOG-M002-VOICES')>=0?
    (logs.indexOf('LOG-M002-VOICE-MATCH')>=0?
      (en?'I also had the C-14 voice comparison. ORACLE had matched voices like Park’s and Han’s to the old military records.':'C-14에서 확보한 음성 대조 결과도 떠올랐다. ORACLE은 박 중위와 한 일병의 과거 음성 패턴과 일치한다고 판정했다.'):
      (en?'I remembered hearing Park’s report and Han’s voice from the creature in C-14.':'C-14 숲에서 개체가 내보냈던 박 중위의 보고와 한 일병의 목소리가 떠올랐다.')):
    logs.indexOf('LOG-ME01-GANGWON-VOICE')>=0?(en?'I remembered the fragment that sounded like Park’s report during the south gate emergency.':'남측 게이트에서 들었던 박 중위의 보고와 닮은 구절이 떠올랐다.'):'';
  if(encounter)context=[context,encounter].filter(Boolean).join('\n\n');
  if(en)return 'A recording arrives over an external channel.\n\nFile: GANGWON-OLD / COASTAL-MIRROR / VOICELOSS\n\n'+
    (context?context+'\n\n':'')+
    'The eastern Gangwon operation. Lieutenant Park Sang-hun reported the point secure, then his squad went silent. I found no survivors or bodies when I searched the site.\n\nORACLE’s summary listed possible involvement by an uncooperative civilian faction. The sender on the screen now bears the name Prometheus.';
  return '외부 채널을 통해 녹취 파일 하나가 들어왔다.\n\n파일명: GANGWON-OLD / COASTAL-MIRROR / VOICELOSS\n\n'+
    (context?context+'\n\n':'')+
    '강원 동부 작전. 박상훈 중위가 포인트를 확보했다고 보고한 뒤 분대의 교신이 끊겼다. 내가 뒤늦게 도착해 수색했을 때는 생존자도, 수습할 시신도 없었다.\n\nORACLE의 사후 요약에는 비협조 민간 세력의 개입 가능성이 적혀 있었다. 지금은 화면에 표시된 발신처에 프로메테우스라는 이름이 붙어 있다.';
}

var CARDS_LJC_PROMETHEUS = [
  // The same appointment grants a legitimate request route or a local review.
  // These reports are delivered by the story scheduler, not random draws.
  {
    id:"LJC-REC-01", act:[1,2], priority:"중", bg:"comms", speaker:"haeun", scheduledOnly:true, once:true,
    cond:function(s,g,logs){
      return s.day>=3&&s.day<=13&&
        logs.indexOf('LOG-INTRO-SH')>=0&&logs.indexOf('LOG-INTRO-IJ')>=0&&logs.indexOf('LOG-INTRO-KD')>=0&&
        (s.day>=5||logs.indexOf('ONCE-CA-005')<0||logs.indexOf('ONCE-CA-012')>=0)&&
        logs.indexOf('LOG-LJC-REC-REQUEST')<0&&logs.indexOf('LOG-LJC-REC-LOCAL')<0;
    },
    msg:"강원 동부 작전 기록을 검색했다. 실종자 명단 맨 위에 박상훈 중위의 이름이 보였다.\n\n군법회의를 거쳐 불명예 전역한 뒤로는 이 명단조차 다시 볼 수 없었다.\n\n“서 부지휘관, 박 중위가 마지막으로 보낸 무전도 남아 있나?”\n\n“사후 보고서는 일부 보실 수 있습니다. 교신 원본은 보관 부서에 열람을 신청해야 합니다.”",
    hint:"다음 근무일에 회신이 옵니다. 전역 경위는 ARC의 개인 기록에서 읽을 수 있습니다.",
    left:{label:"특재사에 원본 열람을 요청한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-REQUEST",
      resultMsg:"서하은에게 특재사 정식 연락선으로 사후 보고서와 원본 교신 기록의 열람을 신청하도록 했다."},
    right:{label:"지부에 있는 기록부터 확인한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-LOCAL",
      resultMsg:"정보분석실에 현재 열람 가능한 사본과 원본 자료의 목록을 정리해 달라고 했다."}
  },
  {
    id:"LJC-REC-02A", act:[1,2,3], priority:"중", bg:"comms", speaker:"sdac", scheduledOnly:true, once:true,
    msg:"특재사에서 열람 요청에 대한 회신이 도착했다.\n\n[부분 열람 승인]\n박상훈 중위 및 소속 분대. 교신 두절 이후 행방 미확인. 현장 수색에서 생존자와 시신을 확보하지 못함.\n\n원본 교신과 부대별 작전일지는 추가 확인이 필요하다는 안내가 붙어 있었다.",
    hint:"원본 교신을 추가 신청하면 별도의 회신이 이어집니다.",
    left:{label:"원본 교신도 추가로 요청한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-SDAC-EXT",
      resultMsg:"사후 보고 요약을 보관하고 박상훈 중위 분대의 마지막 교신 기록까지 추가로 요청했다."},
    right:{label:"요약본을 보관한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-SDAC-FILE",
      resultMsg:"열람한 사후 보고 요약을 지휘관 자료함에 보관했다. 오늘은 추가 신청을 보류했다."}
  },
  {
    id:"LJC-REC-02B", act:[1,2,3], priority:"중", bg:"comms", speaker:"haeun", scheduledOnly:true, once:true,
    img:"card_scene_reports",
    msg:"정보분석실에서 강원 동부 작전의 자료 목록과 사후 보고서 사본을 가져왔다.\n\n“박상훈 중위 쪽은 교신 두절 이후 행방 미확인으로 기록돼 있습니다. 지부에 원본 교신이나 그 분대의 상세 작전일지는 없습니다.”\n\n강도윤도 당시 작전에 참가했다는 사실이 떠올랐다. 그는 다른 팀 소속이었다.",
    hint:"당시 같은 작전에 참가한 강도윤에게 확인을 요청할 수 있습니다.",
    left:{label:"강도윤에게 당시 기록을 부탁한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-LOCAL-EXT",
      resultMsg:"강도윤에게 자기 팀의 기록 중 확인할 수 있는 자료가 있는지 알아봐 달라고 했다."},
    right:{label:"확인한 사본만 보관한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-LOCAL-FILE",
      resultMsg:"지부에 남아 있는 보고서 사본과 자료 목록을 지휘관 자료함에 보관했다."}
  },
  {
    id:"LJC-REC-03A", act:[2,3,4], priority:"중", bg:"comms", speaker:"sdac", scheduledOnly:true, once:true,
    msg:"특재사에서 추가 회신이 왔다.\n\n[교신 전사본 일부 · 열람 승인]\n박상훈 중위\n“주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.”\n\n그날 들은 마지막 보고였다. 음성 원본의 열람 승인은 나지 않았다.",
    left:{label:"전사본을 개인 기록에 보관한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-TRANSCRIPT-PRIVATE",
      resultMsg:"마지막 정상 교신의 전사본을 지휘관 자료함에 별도로 보관했다."},
    right:{label:"정보분석실에 자료 대조를 맡긴다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-TRANSCRIPT-SHARED",
      resultMsg:"열람이 허가된 전사본을 정보분석실에 전달해 사후 보고서와 대조하도록 했다."}
  },
  {
    id:"LJC-REC-03B", act:[2,3,4], priority:"중", bg:"comms", speaker:"doyun", scheduledOnly:true, once:true,
    msg:"강도윤에게서 당시 작전일지와 교신 기록 사본이 도착했다. 그의 팀이 출동하고 복귀한 시각도 적혀 있었다.\n\n강도윤이 메모를 함께 보냈다.\n“저희 팀은 다른 지점에서 작전 중이었습니다. 박 중위 쪽 상황을 직접 목격한 대원은 없습니다.”\n\n이 자료에도 박상훈 중위와 분대원들의 행방은 나와 있지 않았다.",
    left:{label:"정보분석실과 자료를 대조해 보게",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-FIELD-SHARED",
      resultMsg:"강도윤에게 작전일지 사본을 정보분석실로 전달해 기존 보고서와 대조하도록 했다."},
    right:{label:"사본은 내가 보관하지",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-LJC-REC-FIELD-PRIVATE",
      resultMsg:"확인한 범위를 명시한 뒤 사본을 지휘관 자료함에 보관했다."}
  },

  {
    id:"LJC-REC-04", act:[2,3,4], priority:"중", bg:"comms", speaker:"jungchul", scheduledOnly:true, once:true,
    cond:function(s,g,logs){return logs.indexOf('LOG-SHELL-REVIEW-REQUEST')>=0;},
    msg:function(s,g,logs){return gangwonShellReview(logs,false);},
    left:{label:"특재사에 재조사를 요청한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-SHELL-REVIEW-SDAC",
      resultMsg:"현장 보고와 대조 의견서를 첨부해 특재사에 재조사 및 원본 열람을 요청했다. 다음 근무일에 회신을 확인하기로 했다."},
    right:{label:"자료함에 보관한다",fx:{c:0,r:0,t:0,o:0},g:0,log:"LOG-SHELL-REVIEW-LOCAL",
      resultMsg:"대조 의견서를 지휘관 자료함에 보관했다. 재조사 요청은 일단 보류했다."}
  },

  {
    id:"LJC-REC-05", act:[2,3,4], priority:"중", bg:"comms", speaker:"sdac", scheduledOnly:true, once:true,
    msg:"특재사에서 강원 동부 작전 재조사 요청에 대한 회신이 왔다.\n\n“제출하신 현장 보고를 재조사 자료에 첨부했습니다. 교신 전사본 일부의 열람을 승인합니다. 음성 원본과 부대별 작전일지는 추가 심사가 필요합니다.”\n\n[박상훈 중위 · 마지막 정상 교신]\n“주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.”\n\n그날 들었던 말이 문서에도 그대로 남아 있었다.",
    left:{label:"회신과 전사본을 보관한다",fx:{c:0,r:0,t:0,o:0},g:0,log:["LOG-SHELL-REVIEW-ACK","LOG-LJC-REC-TRANSCRIPT-PRIVATE"],
      resultMsg:"특재사의 접수 회신과 열람 가능한 교신 전사본을 지휘관 자료함에 보관했다."},
    right:{label:"정보분석실에도 공유한다",fx:{c:0,r:0,t:0,o:0},g:0,log:["LOG-SHELL-REVIEW-ACK","LOG-LJC-REC-TRANSCRIPT-SHARED"],
      resultMsg:"특재사 회신과 열람이 허가된 전사본을 정보분석실에도 전달해 후속 조사 자료에 포함하도록 했다."}
  },

  {
    id: "LJC-PROM-01",
    speaker: "jungchul",
    act: [2, 3],
    priority: "상",
    bg: "comms",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      // 고순응(GI>30) 회차엔 접선 자체가 오지 않는다 — 상반 덱 동시 노출 방지
      return s.day >= 9 && g <= 30 && logs.indexOf("LOG-LJC-PROM-01") < 0;
    },
    msg: function(s,g,logs){ return gangwonPrometheusOpening(logs,false); },
    left: {
      label: "지금은 열지 않고 보관한다",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 1,
      log: "LOG-LJC-PROM-01",
      resultMsg: "녹취는 재생하지 않았다. 발신 기록과 함께 자료함에 보관했다."
    },
    right: {
      label: "녹취를 직접 확인한다",
      fx: { c: 0, r: 0, t: 1, o: -1 },
      g: -2,
      log: "LOG-LJC-PROM-01",
      resultMsg: "녹취 일부는 잡음에 묻혀 있었다. 원음인지 확인할 수 있도록 기존 교신 기록과 함께 대조 대상으로 남겼다."
    }
  },
  {
    id: "LJC-PROM-02",
    act: [2, 3, 4],
    priority: "상",
    bg: "base",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 16 && logs.indexOf("LOG-LJC-PROM-01") >= 0 && logs.indexOf("LOG-LJC-PROM-02") < 0;
    },
    msg: "프로메테우스에서 만나자는 연락이 왔다.\n\n“그날 교신 기록을 갖고 있습니다. 지휘관님이 직접 들으셨으면 합니다.”\n\n대신 다녀올 사람은 있다. 그런데 그날 박상훈 중위가 마지막으로 무슨 말을 했는지, 이번에도 남한테 전해 들어야 하나.",
    left: {
      label: "대리인을 보낸다",
      fx: { c: 0, r: 0, t: 1, o: 0 },
      g: 1,
      log: "LOG-LJC-PROM-02",
      replyMsg: "[대면 회피: 대리 접촉 프로토콜 가동]"
    },
    right: {
      label: "지휘관이 직접 접촉한다",
      fx: { c: 0, r: -1, t: 1, o: -1 },
      g: -3,
      log: "LOG-LJC-PROM-02",
      replyMsg: "[직접 접촉: 지휘관 심박 상승 기록]"
    }
  },
  {
    id: "LJC-PROM-03",
    act: [3, 4],
    priority: "중",
    bg: "restricted",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 24 && (logs.indexOf("LOG-LJC-PROM-02") >= 0 || logs.indexOf("LOG-081") >= 0) && logs.indexOf("LOG-LJC-PROM-03") < 0;
    },
    msg: "프로메테우스가 보낸 녹음에서 잡음이 걷혔다.\n\n“그날 왜 무전이 끊겼는지는 우리도 모릅니다. 도착했을 땐 이미 늦었어요. 그래도 살아 있는 사람이 있을까 싶어서 찾고 있었습니다.”\n\n찾고 있었다고.\n\n내가 거기 도착했을 땐 박상훈 중위도, 분대원들도 보이지 않았다. 그날 저 사람들도 나처럼 이름을 부르며 돌아다녔을까.",
    left: {
      label: "증언은 봉인해. 보고서에선 빼고.",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 1,
      log: "LOG-LJC-PROM-03",
      replyMsg: "[증언 봉인: 공식 보고 제외]"
    },
    right: {
      label: "작전 기록에 이 증언도 붙여 둬.",
      fx: { c: 0, r: 0, t: 2, o: -1 },
      g: -2,
      log: "LOG-LJC-PROM-03",
      replyMsg: "[증언 보존: 과거 작전 재검토 단서 추가]"
    }
  },
  {
    id: "LJC-PROM-04",
    act: [4],
    priority: "상",
    bg: "comms",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 29 && logs.indexOf("LOG-LJC-PROM-03") >= 0 && logs.indexOf("LOG-LJC-PROM-04") < 0;
    },
    msg: "프로메테우스에서 연락이 왔다. 발신자는 마르쿠스 베버.\n\n“그날 저희가 어디까지 갔는지 궁금하실 겁니다. 서로 가진 기록을 대조해 보시죠.”\n\n박상훈 중위가 무전을 보낸 뒤 그 분대는 사라졌다. 베버가 그때 어디 있었는지, 이번엔 직접 물을 수 있다.",
    left: {
      label: "먼저 그날 기록부터 보여 주게.",
      fx: { c: 0, r: 0, t: 1, o: -1 },
      g: -2,
      log: "LOG-LJC-PROM-04",
      replyMsg: "[협력 전제 기록: 개인적 적대감과 작전상 필요를 분리]"
    },
    right: {
      label: "우리 기록은 못 내줘. 통신은 여기까지다.",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 2,
      log: "LOG-LJC-PROM-04",
      replyMsg: "[협력 보류: 지휘관 개인 판단에 따라 접촉 지연]"
    }
  },
  {
    id: "LJC-PROM-05",
    speaker: "jaehyuk",
    act: [2, 3],
    priority: "중",
    bg: "restricted",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 13 && logs.indexOf("LOG-LJC-PROM-01") >= 0 && logs.indexOf("LOG-LJC-PROM-05") < 0;
    },
    msg: "임재혁이 작성한 대조 보고서를 열었다. 강원 동부 작전 당시의 교신 단절 구간과 최근 프로메테우스 암호 채널을 비교한 자료였다.\n\n“일부 잡음 패턴이 겹칩니다. 일치율은 낮습니다. 이 자료만으로 통신이 끊긴 원인까지 특정할 수는 없습니다.”\n\n나는 두 기록의 시각을 다시 확인했다.",
    left: {
      label: "주파수 대조를 비공식 보관한다",
      fx: { c: 0, r: 0, t: 1, o: -1 },
      g: -1,
      log: "LOG-LJC-PROM-05",
      replyMsg: "[비공식 보관: 과거 교신 단절 구간과 현 채널 잡음 대조]"
    },
    right: {
      label: "ORACLE 표준 분류에 포함한다",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 1,
      log: "LOG-LJC-PROM-05",
      replyMsg: "[표준 분류: 프로메테우스 관련성 낮음으로 정리]"
    }
  },
  {
    id: "LJC-PROM-06",
    act: [3],
    priority: "중",
    bg: "comms",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 20 && logs.indexOf("LOG-LJC-PROM-02") >= 0 && logs.indexOf("LOG-LJC-PROM-06") < 0;
    },
    msg: "프로메테우스 대리 접촉자가 짧은 명단을 보냈습니다.\n\n제목은 없습니다. 날짜와 좌표, 그리고 구조 실패자 수만 적혀 있습니다.\n\n그중 하나가 강원 동부 작전의 누락 시간대와 맞물립니다.\n\n임재혁: \"이 명단이 사실이면, 저쪽도 그날을 덮은 게 아니라 쫓고 있었던 겁니다.\"\n\n이중철은 바로 대답하지 않습니다.",
    left: {
      label: "명단을 증거 후보로 보존한다",
      fx: { c: 0, r: 0, t: 2, o: -1 },
      g: -2,
      log: "LOG-LJC-PROM-06",
      replyMsg: "[증거 후보 보존: 프로메테우스 측 구조 실패자 명단]"
    },
    right: {
      label: "출처 불명 자료로 격리한다",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 1,
      log: "LOG-LJC-PROM-06",
      replyMsg: "[출처 불명 격리: 작전 판단 반영 보류]"
    }
  },
  {
    id: "LJC-PROM-07",
    act: [3, 4],
    priority: "중",
    bg: "base",
    tag: "prometheus-lee",
    once: true,
    cond: function(s, g, logs) {
      return s.day >= 25 && logs.indexOf("LOG-LJC-PROM-06") >= 0 && logs.indexOf("LOG-LJC-PROM-07") < 0;
    },
    msg: "야간 보고가 끝난 뒤, 서하은이 남아 있습니다.\n\n\"지휘관님은 프로메테우스를 믿지 않습니다. 그건 모두가 압니다.\"\n\n그녀는 잠시 말을 고릅니다.\n\n\"하지만 그 불신이 ORACLE이 원하는 방향으로만 쓰이면, 결국 누가 이득을 보는지도 봐야 합니다.\"\n\n이중철은 책상 위 오래된 작전 파일을 닫습니다.",
    left: {
      label: "불신의 이유까지 기록한다",
      fx: { c: 0, r: 0, t: 1, o: -1 },
      g: -1,
      log: "LOG-LJC-PROM-07",
      replyMsg: "[판단 사유 기록: 불신을 작전 근거와 분리]"
    },
    right: {
      label: "감정 기록은 남기지 않는다",
      fx: { c: 0, r: 0, t: -1, o: 1 },
      g: 1,
      log: "LOG-LJC-PROM-07",
      replyMsg: "[감정 기록 제외: 공식 판단만 유지]"
    }
  }
];

if (typeof CARDS_EXTERNAL !== "undefined") {
  CARDS_EXTERNAL = CARDS_EXTERNAL.concat(CARDS_LJC_PROMETHEUS);
}
