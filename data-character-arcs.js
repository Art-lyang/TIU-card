// data-character-arcs.js — character-axis cards, evidence, and evening hooks
if (typeof ORACLE_LOGS === 'undefined') var ORACLE_LOGS = [];
if (typeof EVIDENCE === 'undefined') var EVIDENCE = [];
if (typeof EVIDENCE_COMBOS === 'undefined') var EVIDENCE_COMBOS = [];
if (typeof EVENING_CHATS === 'undefined') var EVENING_CHATS = [];
if (typeof EVENING_RESPONSES === 'undefined') var EVENING_RESPONSES = {};

function tiuMetaSessionCount(){
  try{return (typeof Save!=='undefined'&&Save.getSessions)?Save.getSessions():0}catch(e){return 0}
}

(function(){
  function hasLog(id){
    for (var i = 0; i < ORACLE_LOGS.length; i++) if (ORACLE_LOGS[i] && ORACLE_LOGS[i].id === id) return true;
    return false;
  }
  function addLog(log){ if (!hasLog(log.id)) ORACLE_LOGS.push(log); }
  function hasEvidence(id){
    for (var i = 0; i < EVIDENCE.length; i++) if (EVIDENCE[i] && EVIDENCE[i].id === id) return true;
    return false;
  }
  function addEvidence(ev){ if (!hasEvidence(ev.id)) EVIDENCE.push(ev); }
  function hasCombo(id){
    for (var i = 0; i < EVIDENCE_COMBOS.length; i++) if (EVIDENCE_COMBOS[i] && EVIDENCE_COMBOS[i].id === id) return true;
    return false;
  }
  function addCombo(combo){ if (!hasCombo(combo.id)) EVIDENCE_COMBOS.push(combo); }

  addLog({ id:'LOG-CHAR-HAEUN-PARALLAX', title:"서하은의 지시서 대조표",
    content:"특재사에서 공유한 타 시설의 대응 사례와 우리 지부의 권고를 대조했습니다. 보고된 위험 수치는 같지만 현장에서 내려진 지시는 다릅니다.\n\n각 문안의 발령 시각과 적용 조건을 정리했습니다. 판단 기준에 어떤 차이가 있는지 추가 확인이 필요합니다.\n서하은" });
  addLog({ id:'LOG-CHAR-DOYUN-ANCHOR', title:"강도윤의 순찰 지도",
    content:"외곽 순찰 동선을 날짜별로 표시했습니다. ORACLE이 경로를 바꾼 사유는 매번 다릅니다. 그런데 지도를 겹쳐 보면 늘 같은 구역이 빠집니다.\n강도윤" });
  addLog({ id:'LOG-CHAR-SEJIN-KINDLE', title:"윤세진의 관찰 일지",
    content:"B-204 연구실 · EV-Σ 측정 기록\n\n처음엔 숫자를 잘못 옮긴 줄 알았다. 실험할 때마다 적어 둔 값을 다시 찍어 봤다. 이번에도 점들이 전부 ORACLE 기준선 한쪽에만 모였다.\n윤세진" });
  addLog({ id:'LOG-CHAR-JAEHYUK-VOIDWALK', title:"임재혁의 출력물",
    content:"ORACLE의 계층 구조를 출력하면 단말기 목록에는 없는 번호가 찍힌다. 관리자 계정으로 그 번호를 조회해도 내용을 열람할 수 없다. 용도는 확인하지 못했다.\n임재혁" });
  addLog({ id:'LOG-CHAR-FOUR-AXIS', title:'간부 보고 대조 기록',
    content:'보고서마다 원본과 ORACLE 기록을 대조해 보았다. 원본을 따로 남겨 두지 않았다면 그냥 지나쳤을 부분들이다.\n\n비슷한 일이 다른 곳에서도 있었는지 확인할 필요가 있다.' });
  addLog({ id:'LOG-CHAR-B3-BRIDGE', title:'B2 후면 격벽 조사 기록',
    content:'간부들의 보고와 B2 후면 격벽에 관한 기록을 함께 검토했다. 도면에 없는 공간이 있다는 단서가 나왔다. 격벽 너머에 무엇이 있는지는 아직 확인하지 못했다.' });

  addEvidence({ id:'EV-24', name:'서하은의 지시서 대조표', desc:'특재사 공유 사례와 지부 권고의 판단 기준 차이', src:'LOG-CHAR-HAEUN-PARALLAX', cat:'internal' });
  addEvidence({ id:'EV-25', name:'강도윤의 순찰 지도', desc:'순찰 동선이 바뀔 때마다 빠지는 외곽 구역', src:'LOG-CHAR-DOYUN-ANCHOR', cat:'field' });
  addEvidence({ id:'EV-26', name:'윤세진의 관찰 일지', desc:'ORACLE 기준선 한쪽에 몰린 EV-Σ 측정값', src:'LOG-CHAR-SEJIN-KINDLE', cat:'field' });
  addEvidence({ id:'EV-27', name:'임재혁의 출력물', desc:'관리자도 열람할 수 없는 계층의 번호', src:'LOG-CHAR-JAEHYUK-VOIDWALK', cat:'oracle' });
  addEvidence({ id:'EV-28', name:'간부 보고 대조 기록', desc:'간부들의 원본 자료와 ORACLE 기록이 일치하지 않는 부분', src:'LOG-CHAR-FOUR-AXIS', cat:'internal' });
  addEvidence({ id:'EV-29', name:'B2 후면 격벽 조사 기록', desc:'간부들의 보고와 B2 후면 격벽에 관한 단서를 함께 검토한 기록', src:'LOG-CHAR-B3-BRIDGE', cat:'incident' });

  addCombo({ id:'CMB-12', name:'간부 네 명의 보고',
    combo:['EV-24','EV-25','EV-26','EV-27'],
    result:'서하은의 지시서와 윤세진의 일지에는 ORACLE이 제시한 수치만으로는 설명하기 어려운 차이가 있습니다.\n\n강도윤은 지도에서 빠진 순찰 구역을, 임재혁은 단말기 목록에 없는 번호를 찾아냈습니다. 네 사람이 각자 남긴 자료가 있어야 드러나는 차이입니다.',
    reward:{ g:-6, trust:{haeun:8,doyun:8,sejin:8,jaehyuk:8}, log:'LOG-CHAR-FOUR-AXIS' } });
  addCombo({ id:'CMB-13', name:'격벽에서 끊긴 기록',
    combo:['EV-28','EV-HS-01','EV-HS-03'],
    result:'전임 지휘관은 마지막 보고에 B2 후면 격벽을 직접 확인하겠다고 적었습니다.\n\n임재혁이 케이블을 따라간 끝에 진동을 느낀 곳도 그 격벽입니다. 두 기록에 표시된 위치가 일치합니다.',
    reward:{ g:-7, trust:{haeun:8,jaehyuk:8,doyun:4}, log:'LOG-CHAR-B3-BRIDGE' } });

  EVENING_CHATS.push(
    { char:'서하은', act:[2,3], dayMin:8, dayMax:18, priority:'event', responseKey:'haeun_axis_parallax',
      condFn:function(ctx){return ctx.logs.indexOf('LOG-CHAR-HAEUN-PARALLAX')<0;},
      lines:['지휘관님, 내일 올릴 분석 보고서에 대응 문안 두 건을 첨부했습니다.','하나는 특재사에서 공유한 다른 시설의 사례입니다. 저희와 위험 수치는 같은데 내려진 지시가 다릅니다.','발령 시각이나 현장 조건에 차이가 있었는지 확인하고 있습니다.','정식으로 보고하기 전에 먼저 보시겠습니까?'] },
    { char:'강도윤', act:[2,3], dayMin:9, dayMax:19, priority:'event', responseKey:'doyun_axis_anchor',
      condFn:function(ctx){return ctx.logs.indexOf('LOG-CHAR-DOYUN-ANCHOR')<0;},
      lines:['지휘관님, 외곽 순찰 지도 좀 봐 주십시오.','날짜별로 동선을 겹쳐 봤습니다. 가운데 빈 곳이 보이십니까?','ORACLE이 경로를 바꿀 때마다 그 구역을 비켜 갔습니다.','변경 사유는 매번 달랐습니다. 그래서 저도 지도를 겹쳐 보기 전까진 몰랐습니다.'] },
    { char:'윤세진', act:[2,3], dayMin:10, dayMax:20, priority:'event', responseKey:'sejin_axis_kindle',
      condFn:function(ctx){return ctx.logs.indexOf('LOG-CHAR-SEJIN-KINDLE')<0;},
      lines:['지휘관님, 제가 보낸 그래프 보이세요?','EV-Σ 측정값을 실험할 때마다 일지에 적어 놨거든요. 그걸 하나씩 찍어 봤어요.','가운데 선이 ORACLE에서 제시한 기준값이에요. 그런데 점들이 다 한쪽에만 있죠?','옮겨 적다가 틀렸나 싶어서 처음부터 다시 그렸는데도 똑같아요.'] },
    { char:'임재혁', act:[2,3], dayMin:12, dayMax:24, priority:'event', responseKey:'jaehyuk_axis_voidwalk',
      condFn:function(ctx){return ctx.logs.indexOf('LOG-CHAR-JAEHYUK-VOIDWALK')<0;},
      lines:['지휘관님, 인쇄한 자료와 단말기 화면이 달라서 연락드렸습니다.','ORACLE의 계층 구조를 출력했는데, 화면에는 없는 번호가 하나 찍혔습니다.','처음엔 인쇄가 잘못된 줄 알았습니다. 그런데 번호를 직접 입력하니까 권한이 없다고 뜹니다.','제 관리자 계정으로도 열어 볼 수가 없습니다.'] }
  );

  EVENING_RESPONSES['haeun_axis_parallax'] = {
    a:{ label:'그래. 지금 사본을 볼 수 있나?', trust:2, reply:'네. 한 부 뽑아 뒀습니다. 두 번째 장에 제가 표시한 곳을 봐 주십시오.', log:'LOG-CHAR-HAEUN-PARALLAX' },
    b:{ label:'내일 보고서와 함께 보지.', trust:0, reply:'알겠습니다. 두 지시서를 바로 대조하실 수 있게 나란히 붙여 두겠습니다.', log:'LOG-CHAR-HAEUN-PARALLAX' }
  };
  EVENING_RESPONSES['doyun_axis_anchor'] = {
    a:{ label:'그 구역을 표시해서 내게 보내 줘.', trust:2, reply:'예. 어디서부터 경로가 바뀌었는지도 표시하겠습니다.', log:'LOG-CHAR-DOYUN-ANCHOR' },
    b:{ label:'다음 순찰 때도 빠지는지 보게.', trust:1, reply:'예. 다음 동선이 내려오면 그 구역부터 확인하겠습니다.', log:'LOG-CHAR-DOYUN-ANCHOR' }
  };
  EVENING_RESPONSES['sejin_axis_kindle'] = {
    a:{ label:'그 일지, 자네가 잘 보관하게.', trust:2, reply:'네. 다음에 실험할 때도 같은 그래프에 이어서 표시해 볼게요.', log:'LOG-CHAR-SEJIN-KINDLE' },
    b:{ label:'기준값은 어디서 가져왔나?', trust:1, reply:'ORACLE에서 받은 자료에 있던 값이에요. 제가 보고 있는 게 최신 자료인지 확인해 볼게요.', log:'LOG-CHAR-SEJIN-KINDLE' }
  };
  EVENING_RESPONSES['jaehyuk_axis_voidwalk'] = {
    a:{ label:'출력물을 가져오게. 직접 보지.', trust:2, reply:'예. 화면에 표시된 목록도 같이 뽑아 가겠습니다.', log:'LOG-CHAR-JAEHYUK-VOIDWALK' },
    b:{ label:'다시 조회하면 기록이 남나?', trust:1, reply:'예. 어느 계정으로 뭘 조회했는지 남습니다. 제 이름도 이미 올라가 있을 겁니다.', log:'LOG-CHAR-JAEHYUK-VOIDWALK' }
  };
  EVENING_CHATS.push(
    { char:'윤세진', act:[2,3], dayMin:9, dayMax:22, responseKey:'sejin_session_echo_02',
      condFn:function(ctx){return (ctx.sessions||0)>=1 && ctx.logs.indexOf('LOG-EV-UNLOCK')>=0 && ctx.logs.indexOf('ONCE-META-SEJIN-ECHO-02')<0;},
      lines:['지휘관님, 검체 보정표에 이상한 칸이 하나 있어요.','아직 비교할 값을 넣지도 않았는데 계산식이 벌써 들어가 있어요.','자동으로 채워진 건가 싶었는데 기준값이 너무 정확해요.','마치 제가 나중에 무슨 값을 쓸지 알고 누가 미리 식을 만들어 둔 것 같아요.'] }
  );
  EVENING_RESPONSES['sejin_session_echo_02'] = {
    a:{ label:'공식 보고엔 넣지 말고 따로 보관해 둬.', trust:2, reply:'네. 식하고 기준값은 그대로 남겨 둘게요.', log:'ONCE-META-SEJIN-ECHO-02' },
    b:{ label:'ORACLE이 자동으로 보정한 건지 확인해 봐.', trust:1, reply:'네. 자동 보정이 언제 적용됐는지 기록부터 찾아볼게요.', log:'ONCE-META-SEJIN-ECHO-02' }
  };
})();

var CARDS_CHARACTER_ARCS = [
  { id:'C-320', act:[3], priority:'상', bg:'base', img:'char_haeun_tense', once:true, flow:{type:'conspiracy',minAct:3,minDay:15},
    req:function(s,g,logs){return logs.indexOf('LOG-EV-UNLOCK')>=0 && logs.indexOf('LOG-CHAR-HAEUN-PARALLAX')<0;},
    msg:'서하은이 대응 문안 두 건을 책상 위에 올려놓았다.\n\n“특재사에서 공유한 다른 시설의 대응 사례입니다. 저희와 위험 수치는 같은데 그쪽은 현장 대기 지시를 받았습니다. 저희 쪽에는 ORACLE이 즉시 투입을 권고했습니다. 적용 조건이 달랐는지 확인하고 싶습니다.”',
    left:{label:'두 문안을 따로 보관하고 적용 기준을 대조해.',fx:{c:0,r:0,t:2,o:-2},g:-2,log:'LOG-CHAR-HAEUN-PARALLAX'},
    right:{label:'현재 확인한 차이만 정식 보고서에 첨부해.',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-321', act:[3], priority:'상', bg:'forest', img:'char_doyun', once:true, flow:{type:'conspiracy',minAct:3,minDay:15},
    req:function(s,g,logs){return logs.indexOf('LOG-EV-UNLOCK')>=0 && logs.indexOf('LOG-CHAR-DOYUN-ANCHOR')<0;},
    msg:'강도윤이 순찰 지도 한가운데를 짚습니다.\n\n“날짜별로 순찰 동선을 겹쳐 봤습니다. ORACLE이 경로를 바꾼 이유는 매번 다른데, 이 구역만 계속 빠집니다. 제가 순찰조를 데리고 한번 다녀올까요?”',
    left:{label:'그래. 직접 확인해 봐.',fx:{c:-1,r:-1,t:2,o:-1},g:-2,log:'LOG-CHAR-DOYUN-ANCHOR'},
    right:{label:'원래 동선대로 순찰하게.',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-322', act:[3], priority:'상', bg:'lab', img:'char_sejin', once:true, flow:{type:'conspiracy',minAct:3,minDay:16},
    req:function(s,g,logs){return logs.indexOf('LOG-EV-UNLOCK')>=0 && logs.indexOf('LOG-CHAR-SEJIN-KINDLE')<0;},
    msg:'윤세진이 B-204 연구실에서 가져온 관찰 일지를 펼칩니다.\n\n“EV-Σ 측정값을 하나씩 찍어 봤어요. 이 선이 ORACLE에서 제시한 기준값이에요. 보이세요? 점들이 전부 한쪽에만 몰려 있어요.”',
    left:{label:'이 일지는 따로 보관하게.',fx:{c:0,r:0,t:2,o:-2},g:-2,log:'LOG-CHAR-SEJIN-KINDLE'},
    right:{label:'기준값부터 다시 확인해 봐.',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-323', act:[3], priority:'상', bg:'comms', img:'char_jaehyuk', once:true, flow:{type:'conspiracy',minAct:3,minDay:16},
    req:function(s,g,logs){return logs.indexOf('LOG-EV-UNLOCK')>=0 && logs.indexOf('LOG-CHAR-JAEHYUK-VOIDWALK')<0;},
    msg:'임재혁이 출력물에 적힌 번호 하나에 동그라미를 칩니다.\n\n“ORACLE의 계층 구조를 출력했더니 화면에 없던 번호가 나왔습니다. 직접 입력해 봤는데 제 관리자 권한으로도 열어 볼 수가 없습니다.”',
    left:{label:'출력물을 조사 자료에 넣게.',fx:{c:0,r:0,t:1,o:-2},g:-3,log:'LOG-CHAR-JAEHYUK-VOIDWALK'},
    right:{label:'ORACLE에 먼저 문의해 봐.',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-324', act:[3], introLogs:['LOG-INTRO-SH','LOG-INTRO-KD','LOG-INTRO-YS','LOG-INTRO-IJ'], priority:'상', bg:'restricted', once:true,
    req:function(s,g,logs){
      var n=0; ['LOG-CHAR-HAEUN-PARALLAX','LOG-CHAR-DOYUN-ANCHOR','LOG-CHAR-SEJIN-KINDLE','LOG-CHAR-JAEHYUK-VOIDWALK'].forEach(function(id){if(logs.indexOf(id)>=0)n++;});
      return n>=3 && logs.indexOf('LOG-CHAR-FOUR-AXIS')<0;
    },
    msg:'간부들이 남긴 자료를 책상에 펼칩니다.\n\n한 건씩 읽을 때는 눈에 띄지 않던 공통점이 있습니다. 모두 ORACLE 기록만 봐서는 확인할 수 없는 내용입니다.',
    left:{label:'한 사건으로 묶어 조사한다',fx:{c:0,r:0,t:3,o:-3},g:-4,log:'LOG-CHAR-FOUR-AXIS'},
    right:{label:'보고서를 따로 보관한다',fx:{c:0,r:0,t:0,o:0},g:0} },
  { id:'C-325', act:[3], introLogs:['LOG-INTRO-SH'], priority:'상', bg:'restricted', once:true,
    req:function(s,g,logs){return logs.indexOf('LOG-CHAR-FOUR-AXIS')>=0 && (logs.indexOf('LOG-090')>=0 || logs.indexOf('LOG-091')>=0 || logs.indexOf('LOG-093')>=0) && logs.indexOf('LOG-CHAR-B3-BRIDGE')<0;},
    msg:'간부들의 보고서 옆에 B2 후면 격벽에 관한 기록을 펼칩니다.\n\n격벽 주변에서 오간 보고도 ORACLE 기록과 대조해 볼 만합니다.',
    left:{label:'격벽 관련 기록을 대조한다',fx:{c:0,r:-1,t:2,o:-3},g:-4,log:'LOG-CHAR-B3-BRIDGE'},
    right:{label:'격벽 조사는 일단 보류한다',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-335', act:[2,3], priority:'하', bg:'base', img:'char_haeun_tense', once:true, flow:{type:'conspiracy',minAct:2,minDay:10,maxDay:24},
    req:function(s,g,logs){return tiuMetaSessionCount()>=4 && logs.indexOf('LOG-EV-UNLOCK')>=0;},
    msg:'서하은이 결재 전 보고서 초안을 들고 옵니다.\n\n"제가 아직 쓰지 않은 문장이 문서 끝에 남아 있습니다."\n\n문장은 짧습니다. [지휘관은 이번에도 같은 곳에서 멈춘다.] 서하은은 자신이 저장한 적 없는 문장이라고 말합니다.',
    left:{label:'초안을 비공식 보존한다',fx:{c:0,r:0,t:1,o:-1},g:-1},
    right:{label:'ORACLE 양식 오류로 처리한다',fx:{c:0,r:0,t:-1,o:1},g:1} },
  { id:'C-336', act:[3,4], priority:'하', bg:'forest', img:'char_doyun', once:true, flow:{type:'conspiracy',minAct:3,minDay:18,maxDay:34},
    req:function(s,g,logs){return tiuMetaSessionCount()>=6 && logs.indexOf('LOG-EV-UNLOCK')>=0 && logs.indexOf('LOG-075')<0 && (logs.indexOf('LOG-065')<0 || logs.indexOf('LOG-065-END')>=0);},
    msg:'강도윤이 새 경계 루트를 표시합니다.\n\n"처음 가는 길인데, 몸이 엄폐 지점을 먼저 알고 있었습니다."\n\n그는 농담처럼 넘기려다 멈춥니다. 표시된 엄폐 지점들은 ORACLE 도면에는 없지만, 실제 현장 사진에는 모두 존재합니다.',
    left:{label:'그 직감을 기록해둔다',fx:{c:0,r:0,t:1,o:-1},g:-1},
    right:{label:'피로 누적으로 보고 휴식 지시',fx:{c:0,r:0,t:1,o:0},g:0} }
];

// Presentation only. The same evidence can come from a card, a call or a combination.
var B3Briefing=(function(){
  var reports=[
    ['LOG-CHAR-HAEUN-PARALLAX','서하은의 지시서 대조표','Seo’s comparison of orders'],
    ['LOG-CHAR-DOYUN-ANCHOR','강도윤의 순찰 지도','Kang’s patrol map'],
    ['LOG-CHAR-SEJIN-KINDLE','윤세진의 관찰 일지','Yoon’s lab notebook'],
    ['LOG-CHAR-JAEHYUK-VOIDWALK','임재혁의 출력물','Lim’s printout']
  ];
  function card(id,logs,en,day){
    function has(key){return logs.indexOf(key)>=0}
    function record(ko,english){return {msg:en?english:ko,voice:'jungchul'}}
    // An older save may already be displaying the former maintenance-sheet card.
    if(id==='A3-B3-LINE-02'&&day<25){
      if(isOfficerAbsent('haeun',logs))return record('예전 정비표에서 B2 후면 격벽의 점검 기록을 찾았습니다. 이후 작성된 정비표에서는 그 항목만 빠져 있습니다.',
        'An old maintenance sheet lists inspections of the rear bulkhead on B2. Only that entry disappears from later sheets.');
      return {msg:en?'Seo Hae-eun lays two maintenance sheets on the desk.\n\n“The rear bulkhead on B2 was inspected regularly. The entry is missing from the later sheets. There is no explanation.”':
        '서하은이 정비표 두 장을 펼칩니다.\n\n“B2 후면 격벽도 정기 점검 대상이었습니다. 그런데 이후 정비표에는 그 항목만 빠져 있습니다. 이유는 적혀 있지 않아요.”'};
    }
    if(id==='C-324'){
      var names=reports.filter(function(r){return has(r[0])}).map(function(r){return r[en?2:1]});
      if(names.length<3)return null;
      var list=names.join(', ');
      return record(list+'.\n\n'+(names.length===3?'세 사람':'네 사람')+' 모두 따로 기록을 남겨 뒀습니다. 덕분에 ORACLE 기록에서 빠진 대목을 짚어 볼 수 있습니다.',
        'I lay out '+names.slice(0,-1).join(', ')+', and '+names[names.length-1]+'.\n\nReading them together, I notice one thing they have in common. None of these discrepancies would show up in ORACLE’s records alone.');
    }
    if(id==='C-325'){
      var lead=null;
      if(has('LOG-093')&&(has('LOG-090')||has('LOG-091'))){
        lead=has('LOG-090')?record('전임 지휘관이 직접 확인하겠다던 격벽에서 임재혁이 진동을 느꼈습니다.',
          'Lim felt a vibration at the very bulkhead the former commander planned to inspect.'):
          record('전임 지휘관의 녹음에 “뜨거워”라는 말이 남아 있습니다. 임재혁이 측정한 격벽 온도는 31.2도였습니다.',
            'The former commander’s voice says “hot” on the recording. Lim measured 31.2°C at the bulkhead.');
      }else if(has('LOG-090')){
        lead=record('“내일 B2 후면 격벽을 직접 확인할 예정.”\n\n전임 지휘관이 남긴 마지막 보고입니다. 그다음 날 기록은 없습니다.',
          '“Tomorrow I’ll inspect the rear bulkhead on B2 myself.”\n\nIt’s the former commander’s last report. There’s no entry for the next day.');
      }else if(has('LOG-091')){
        lead=record('“B2 복도인데... 왜 이렇게 뜨거워…”\n\n전임 지휘관의 음성 기록을 다시 듣습니다. 격벽 얘기가 나온 직후에 한 말입니다.',
          '“It’s hot, even here on B2…”\n\nI replay the former commander’s recording. Those words come just after the mention of the bulkhead.');
      }else if(has('LOG-093')){
        lead=record('새벽 두 시 사십칠 분, 서버 한 대의 전력 사용량이 급증했습니다. 임재혁이 전력 케이블을 따라가 보니 B2 후면 격벽까지 이어져 있었습니다.',
          'Lim traced the cable from the server that drew a surge of power at 02:47. It led him to the rear bulkhead on B2.');
      }
      if(lead)lead.msg+=en?'\n\nI open the officers’ case file. Did ORACLE leave anything out here, too?':'\n\n간부들의 보고서를 다시 펼칩니다.\n‘격벽 쪽도 현장 보고와 ORACLE 기록이 달랐을까?’';
      return lead;
    }
    if(id==='A3-B3-LINE-01'&&!isOfficerAbsent('jaehyuk',logs)){
      var known=has('LOG-A2-FORESHADOW-01');
      var signal=known?'전에 말씀드린 외부 중계기를 거친 신호가':'새벽에 들어온 신호가';
      var source=known?'The signal from that outside relay':'The signal that came in before dawn';
      if(has('LOG-CHAR-B3-BRIDGE'))return {msg:en?
        'Lim Jae-hyeok sets a transmission log beside the bulkhead file.\n\n“'+source+' went through another relay near the rear service corridor on B2. Should I check for a power surge at the same time?”':
        '임재혁이 격벽 조사 기록 옆에 통신 기록을 펼칩니다.\n\n“'+signal+' B2 후면 관리통로 쪽에서 한 번 더 중계됐습니다. 그 시각에 전력 사용량이 늘었는지 확인해 볼까요?”'};
      if(has('ONCE-C-325'))return {msg:en?
        'Lim Jae-hyeok calls from the comms room.\n\n“Commander, I know you put the bulkhead inquiry on hold. This came up during a routine check. '+source+' went through another relay near the rear service corridor on B2. May I check just the power log?”':
        '임재혁에게서 연락이 옵니다.\n\n“지휘관님, 통신 점검 중에 확인한 건데요. '+signal+' B2 후면 관리통로 쪽에서 한 번 더 중계됐습니다. 격벽 조사는 보류하셨지만 전력 기록까진 확인해 봐도 되겠습니까?”'};
      if(known)return {msg:en?'Lim Jae-hyeok brings up the route of the transmission we logged before dawn.\n\n“Remember the relay missing from ORACLE’s log? The signal went through one more relay after that, near the rear service corridor on B2. Should I check the power readings for that time?”':
        '임재혁이 전에 따로 기록해 둔 통신 경로를 띄웁니다.\n\n“ORACLE 기록에 없던 외부 중계기 기억하십니까? 거길 거친 신호가 B2 후면 관리통로 쪽에서 한 번 더 중계됐습니다. 그 시각에 전력 사용량이 늘었는지 확인해 볼까요?”'};
    }
    if(id==='A3-B3-LINE-02'&&!isOfficerAbsent('haeun',logs)&&has('LOG-090')){
      return {msg:en?'Seo Hae-eun lays a photo beside the former commander’s report.\n\n“His report points to this wall behind B2. We found a concealed door and a B3 marker on the other side. There’s another level missing from our plans.”':
        '서하은이 전임 지휘관의 보고서 옆에 사진을 놓습니다.\n\n“보고서에 나온 B2 후면 격벽입니다. 현장을 확인해 보니 숨겨진 출입문이 있었어요. 문 안쪽에 B3 표찰이 있습니다. 도면에 없는 층이 하나 더 있습니다.”'};
    }
    // An old report can still be read after the author has left the branch.
    if((id==='A3-B3-LINE-02'||id==='C-320'||id==='A2-FORESHADOW-02'||id==='A2-TRIAGE-01'||id==='CA-SEED-04')&&isOfficerAbsent('haeun',logs)){
      if(id==='A3-B3-LINE-02')return record('이전 정비표에 표시된 B2 후면 격벽을 현장반이 확인했습니다.\n\n벽체에 위장된 출입문을 찾았고, 안쪽 표찰에는 B3라고 적혀 있습니다. 도면에 없는 층이 하나 더 있습니다.',
        'The field team inspected the wall behind B2 listed on an old maintenance sheet.\n\nThey found a concealed entrance and a marker reading B3. There is another level missing from the plans.');
      if(id==='C-320')return record('서하은이 남긴 서류철에 대응 문안 두 건이 나란히 꽂혀 있다.\n\n특재사에서 공유한 사례와 우리 지부의 위험 수치는 같지만 현장 대응 지시는 다르다. 발령 시각과 적용 조건을 함께 확인할 수 있다.',
        'I find two operational documents in Seo’s files.\n\nA response case shared by SDAC reports the same risk figures as ours, but the field instructions differ. I can compare the issue times and operating conditions.');
      if(id==='A2-FORESHADOW-02')return record('서하은이 남긴 보고서 초안 옆에 외부 제보, 지부 기록, 순찰 보고가 따로 놓여 있다.\n\n출처를 부록에 첨부하면 확인 범위를 구분할 수 있다. 다만 외부 협조 경위까지 공식 기록에 남게 된다.',
        'Seo’s draft is accompanied by the outside tips, branch records and patrol reports.\n\nAn appendix identifying the sources would distinguish what has been verified, but it would also reveal the circumstances of outside assistance.');
      if(id==='A2-TRIAGE-01')return record('복귀 대장과 초소 교신 기록에 서하은이 표시해 둔 시각이 다르다. 복귀 처리 뒤에도 같은 조가 무전을 보냈다.\n\n암호화 통신망에 장애가 있어 비상 회선만 쓸 수 있다. 지금 호출하면 순찰조의 위치가 노출될 수 있다. 내일 새벽 교대조에게 현장에서 확인하게 하면 추가 송신은 피할 수 있지만 그때까지 안전을 확인할 수 없다.',
        'Seo marked a discrepancy between the return roster and radio traffic from the post. The same patrol called after its reported return.\n\nThe encrypted communications network is down, leaving only the emergency channel. Calling now could disclose the patrol’s position. The relief team can verify them in person at dawn tomorrow, but their safety will remain unconfirmed until then.');
      return record('서하은이 작성한 일일 보고서에 밑줄이 그어져 있습니다.\n\nORACLE 기록이 몇 밀리초씩 끊긴 곳이 여럿입니다. 업무에는 지장이 없었습니다.',
        'Seo underlined several gaps in ORACLE’s log.\n\nEach lasted a few milliseconds. None affected operations.');
    }
    if(id==='C-321'&&isOfficerAbsent('doyun',logs))return record('강도윤이 남긴 지도에는 날짜별로 순찰 동선이 그려져 있습니다.\n\nORACLE이 매번 다른 사유로 경로를 바꿨는데 외곽 한 구역만 계속 빠졌습니다.',
      'Kang marked the patrol routes by date.\n\nORACLE gave a different reason for every change, but the same perimeter sector is missing each time.');
    if(id==='C-322'&&isOfficerAbsent('sejin',logs))return record('B-204 연구실에서 윤세진의 관찰 일지를 꺼냅니다.\n\nEV-Σ 측정값을 표시한 점들이 전부 ORACLE 기준선 한쪽에 몰려 있습니다.',
      'I open Yoon’s notebook in B-204.\n\nEvery EV-Σ reading falls on one side of ORACLE’s reference line.');
    if((id==='C-323'||id==='A3-B3-LINE-01'||id==='A4-B3-LINE-01'||id==='A2-FORESHADOW-01'||id==='CA-SEED-03')&&isOfficerAbsent('jaehyuk',logs)){
      if(id==='C-323')return record('임재혁의 출력물에 동그라미가 쳐진 번호가 있습니다.\n\n단말기 목록에 없는 번호입니다. 여백에는 관리자 권한으로도 열람이 안 된다고 적혀 있습니다.',
        'Lim circled a number on the printout.\n\nIt is missing from the terminal list. A note in the margin says even an administrator cannot open it.');
      if(id==='A3-B3-LINE-01')return record('외부 신호가 B2 후면 관리통로 쪽에서 한 번 더 중계된 흔적이 있습니다.\n\n당시 전력 사용 기록을 대조하면 중계 장비가 작동한 시각을 좁힐 수 있습니다.',
        'The incoming signal passed through another relay near the rear service corridor on B2.\n\nPower readings could help establish when it was active.');
      if(id==='A4-B3-LINE-01')return record('오늘 밤 바뀐 배치를 현장에 전달하려던 중 미등록 회선에서 응답이 왔습니다.\n\n교대 전에 배치표를 보낼 수 있는 예비 회선입니다. ORACLE 등록 목록에는 없는 회선입니다.',
        'An unregistered backup line answers as we try to reach the field teams.\n\nWe can send tonight’s assignments before the shift change, but the line isn’t registered with ORACLE.');
      if(id==='A2-FORESHADOW-01')return record('새벽 수신 기록에 ORACLE 목록에 없는 외부 중계기가 있다. 발신지는 확인되지 않았다.\n\n경로를 차단하면 추가 신호를 막을 수 있다. 다만 같은 경로를 다시 쓰는 송신자는 확인하기 어려워진다.',
        'A transmission before dawn passed through a relay absent from ORACLE’s list. The sender is unknown.\n\nBlocking the route would stop further signals, but it would make it harder to identify anyone using the same route.');
      return record('단말기 점검 기록에 펌웨어 버전 번호가 적혀 있습니다.\n\n공식 배포 이력에 없는 버전입니다.',
        'The terminal inspection lists a firmware version missing from the release history.');
    }
    return null;
  }
  // The card’s left side already closes its call. If the call is playable after
  // the card, it follows the other order. Its receipt may arrive before a reload.
  var follow={
    haeun_axis_parallax:{card:'C-320',
      ko:{
        lines:[
          "지휘관님, 말씀하신 대로 비교 문안 두 건을 정식 보고서에 첨부했습니다.",
          "그런데 접수된 요약본에는 위험 수치가 같았다는 내용만 나옵니다.",
          "정작 현장 대응 지시가 달랐다는 부분이 빠져 있습니다.",
          "지금 원문을 띄워 드릴까요?"
        ],
        a:{label:"그래. 두 지시서를 나란히 띄워 줘.",reply:"네. 왼쪽이 저희가 받은 겁니다. 마지막 줄을 비교해 보십시오."},
        b:{label:"접수 번호를 알려 주게. 직접 열어 보지.",reply:"지금 보내 드렸습니다. 두 번째 첨부 파일이 특재사에서 받은 비교 자료입니다."}
      },
      en:{
        lines:[
          "Commander, I filed the report with both operational documents attached, as you asked.",
          "But the submitted summary only mentions that the risk figures were identical.",
          "It leaves out the difference in the field instructions.",
          "Shall I bring up the originals?"
        ],
        a:{label:"Yes. Put them side by side.",reply:"Ours is on the left. Compare the last lines."},
        b:{label:"Send me the filing number. I’ll open it myself.",reply:"Just sent it. The second attachment is the reference document we received from SDAC."}
      }
    },
    doyun_axis_anchor:{card:'C-321',
      ko:{
        lines:[
          "지휘관님, 지시하신 대로 순찰 경로는 바꾸지 않았습니다.",
          "기존 순찰로에서도 그 구역이 보이는 곳이 한 군데 있습니다.",
          "안쪽은 나무에 가려서 안 보이는데, 누가 드나드는지는 확인할 수 있습니다.",
          "앞으로 그쪽을 지날 때마다 입구를 살필까요?"
        ],
        a:{label:"그래. 드나드는 사람이 있으면 보고해.",reply:"예. 다음 교대조에도 전달하겠습니다."},
        b:{label:"지금은 순찰에만 집중하게.",reply:"알겠습니다. 그럼 예정대로 순찰을 계속하겠습니다."}
      },
      en:{
        lines:[
          "Commander, we kept to the patrol route as ordered.",
          "There’s one spot where we can see into that sector.",
          "Trees block the interior, but we can see anyone coming or going.",
          "Should we check the entrance each time we pass?"
        ],
        a:{label:"Yes. Report anyone going in or out.",reply:"Yes, sir. I’ll let the next shift know too."},
        b:{label:"Stick to the patrol for now.",reply:"Understood. We’ll continue the patrol as planned."}
      }
    },
    sejin_axis_kindle:{card:'C-322',
      ko:{
        lines:[
          "지휘관님, 확인해 보라고 하신 기준값 있잖아요.",
          "ORACLE에서 받은 원본을 다시 열어 봤어요. 제가 쓴 값이 맞아요.",
          "혹시나 해서 첫 실험 때 기록도 꺼내 봤는데, 그때도 기준선에서 그만큼 벗어나 있더라고요.",
          "그땐 한 번 그런 거라 대수롭지 않게 넘겼거든요."
        ],
        a:{label:"첫 실험 기록도 일지에 같이 넣어 둬.",reply:"네. 그때 어떤 조건에서 실험했는지도 옆에 적어 둘게요."},
        b:{label:"첫 실험 때랑 지금이랑 달라진 게 있나?",reply:"그때 쓰던 장비부터 확인해 볼게요. 점검 기록이 남아 있을 거예요."}
      },
      en:{
        lines:[
          "Commander, I checked the reference value you asked about.",
          "I opened ORACLE’s original file. I’d used the right number.",
          "I even pulled out my first test. The discrepancy was there from the start.",
          "It was just one reading back then, so I let it go."
        ],
        a:{label:"Keep that first reading with the notebook.",reply:"I will. I’ll write down the conditions of that test too."},
        b:{label:"What’s changed since the first test?",reply:"I’ll start with the equipment we used. There should be a maintenance log."}
      }
    },
    jaehyuk_axis_voidwalk:{card:'C-323',
      ko:{
        lines:[
          "지휘관님, 출력물에 찍힌 번호는 ORACLE에 문의해 뒀습니다.",
          "답을 기다리는 동안 다른 단말기에서도 같은 자료를 출력해 봤습니다.",
          "이번에도 화면에는 없던 번호가 종이에만 찍혔습니다.",
          "처음 쓴 단말기 문제는 아닌 것 같습니다."
        ],
        a:{label:"두 장 다 가져오게. 내가 보지.",reply:"예. 어느 단말기에서 뽑았는지 뒷면에 적어 두겠습니다."},
        b:{label:"추가 조회는 답이 온 뒤에 하지.",reply:"알겠습니다. 답이 오는 대로 보고드리겠습니다."}
      },
      en:{
        lines:[
          "Commander, I sent ORACLE the number as you requested.",
          "While waiting for a reply I printed the same report from another terminal.",
          "Same result. The number is on paper but missing from the screen.",
          "I don’t think the problem is confined to one terminal."
        ],
        a:{label:"Bring both copies. I’ll take a look.",reply:"Yes, sir. I’ll note the terminal on the back of each one."},
        b:{label:"Wait for the reply before you run more checks.",reply:"Understood. I’ll let you know as soon as I hear back."}
      }
    }
  };
  function evening(key,days,en,resp){
    var scene=follow[key];
    if(!scene||!resp||!Object.prototype.hasOwnProperty.call(days||{},scene.card))return null;
    var text=en?scene.en:scene.ko;
    return {lines:text.lines,resp:{a:Object.assign({},resp.a,text.a),b:Object.assign({},resp.b,text.b)}};
  }
  function status(logs,en){
    function has(key){return logs.indexOf(key)>=0}
    if(has('LOG-B3-DISCOVERED'))return en?'Concealed B3 entrance confirmed.':'도면에 없는 B3 출입문을 확인했습니다.';
    if(has('LOG-CHAR-B3-BRIDGE'))return en?'Officers’ reports checked against the B2 rear bulkhead records.':'간부 보고와 B2 후면 격벽 기록을 대조했습니다.';
    if(has('LOG-CHAR-FOUR-AXIS')){
      if(has('ONCE-C-325'))return en?'The bulkhead investigation is on hold.':'격벽 조사를 보류했습니다.';
      if(has('LOG-090')||has('LOG-091')||has('LOG-093'))return en?'A bulkhead record is available for comparison.':'간부 보고와 대조할 격벽 조사 기록이 있습니다.';
      return en?'The officers’ reports are now part of one case.':'간부들이 남긴 자료를 한 사건으로 묶었습니다.';
    }
    if(has('ONCE-C-324'))return en?'The reports are filed separately.':'간부들의 보고서를 따로 보관했습니다.';
    var count=reports.filter(function(r){return has(r[0])}).length;
    return count>=2?(en?'Officer reports ':'간부 보고 ')+count+'/4':'';
  }
  return {card:card,evening:evening,status:status};
})();
