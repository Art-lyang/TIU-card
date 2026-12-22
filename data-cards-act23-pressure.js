// data-cards-act23-pressure.js
// Flow/balance cards for spreading information pressure and turning Act4 collapse
// pressure into relationship/evidence-based choices.
// Saved decisions keep their original meaning when a card's options are revised.
// Follow-up scheduling and records use the existing commander journal.
var Act2Orders=(function(){
  var edition='act2-orders-535';
  var legacy={
    "A2-FORESHADOW-01":[["통신 일지에 수신 시각과 중계기 주소를 남깁니다. 추적은 여기서 멈춥니다.","I note the time and relay address in the log and leave the trail there."],["통신실에 남은 수신 기록부터 대조합니다. 정식 추적 요청은 올리지 않습니다.","We start with the records in the comms room without filing a formal trace request."]],
    "A2-FORESHADOW-02":[["각 항목 옆에 출처가 붙습니다. 현장 대원이 직접 확인한 내용이 눈에 들어옵니다.","Each entry now has a source. I can pick out what the patrol saw firsthand."],["세 부에 흩어져 있던 내용이 ORACLE 보고서 한 장에 들어갑니다.","All three documents fit on a single ORACLE report."]],
    "A2-TRIAGE-01":[["복귀 대장과 초소 교신 기록에 표시를 해 둡니다. 원본을 찾으면 두 시각부터 대조할 겁니다.","I flag the return log and the radio traffic for a second check."],["ORACLE 요약본을 결재합니다. 복귀 시각은 더 확인하지 않기로 합니다.","I sign off on ORACLE’s summary without requesting another check of the return time."]],
    "CA-016":[["같은 행을 짚고 다시 읽습니다. “지휘관님도 다르게 보이시죠?”","We read the same row again. “You see two different numbers too, Commander?”"],["서하은이 원본 창을 닫고 요약본의 숫자를 보고서에 옮깁니다.","Seo closes the source file and copies the figure from the summary into her report."]],
    "C-008":[["독자 조사 허가","Authorize independent investigation"],["ORACLE에 분석 위임","Delegate analysis to ORACLE"]],
    "C-011":[["신호 추적","Trace the signal"],["ORACLE 분석 의뢰","Request ORACLE analysis"]],
    "C-032":[["새 주파수 추적","Track the new frequency"],["ORACLE에 역추적 요청","Request reverse-tracing from ORACLE"]],
    "C-206":[["내부에서 해독 시도","Attempt decryption in-house"],["ORACLE에 분석 의뢰","Request ORACLE analysis"]],
    "C-166":[["개별 기록 허용","Allow independent recordkeeping"],["ORACLE 보고만","Report to ORACLE only"]],
    "C-326":[["보정하기 전 영상이 별도로 남습니다. 화면 가장자리의 0.7초도 그대로입니다.","The raw footage is saved separately, including the 0.7 seconds at the edge of the frame."],["보정본으로 검토를 마칩니다. 그 0.7초는 화면에서 구분되지 않습니다.","The review closes on the corrected footage. Those 0.7 seconds blend into the rest."]],
    "C-327":[["파장별 반응 테스트 승인","Approve wavelength response testing"],["현장 기록으로만 보관","Keep it as a field record only"]],
    "C-214":[["강도윤 판단을 따른다","Follow Kang Do-yun's judgment"],["ORACLE 권고를 따른다","Follow ORACLE's recommendation"]],
    "CT-003":[["절단 지점 주변을 수색하라고 지시했다.","I ordered a search around the cut."],["절단 흔적을 ORACLE에 보고했다.","I reported the cut to ORACLE."]],
    "RH-02":[["그렇게 기록해 둬라","Record it that way"],["ORACLE 지침대로 전체 기록","Record everything by ORACLE protocol"]],
    "RH-03":[["보관해라. 형식은 정식대로","Keep them. Maintain the official format"],["ORACLE 분류를 따른다","Follow ORACLE classification"]],
    "RH-04":[["분석 계속","Continue the analysis"],["정식 승인 후에 해라","Do it after formal approval"]],
    "GOV-ORC-01":[["현장 기록을 지방청에 공유","Share field records with the local agency"],["ORACLE 요약본만 전달","Send only the ORACLE summary"]],
    "GOV-ORC-04":[["현장 언어로 브리핑 초안 작성","Draft the briefing in field language"],["본부 표준 문안만 제출","Submit only headquarters-standard wording"]],
    "CH-001-1":[["서하은의 독자적 조사가 시작됩니다. ORACLE 모르게.","Seo Hae-eun's independent investigation begins, outside ORACLE's view."],["조사를 중단시킵니다. 서하은이 입술을 깨뭅니다.","The investigation is stopped. Seo Hae-eun bites her lip."]],
    "CA-014":[["임재혁이 02시 17분 전후의 기록을 잘라 원본과 함께 저장합니다.","Lim saves the stretch around 02:17 alongside the original log."],["임재혁이 ‘정상’을 선택합니다. 0.8초 지연 건이 점검 목록에서 사라집니다.","Lim selects “Normal.” The 0.8-second delay drops off the review list."]],
    "CA-015":[["근무 일지에 두 시각이 나란히 적힙니다. 그 사이에 강도윤의 무전이 들어갑니다.","The watch log shows both times, with Kang’s call between them."],["서쪽 경보가 목록에서 지워지고 순찰 무전이 이어집니다.","The western alert clears from the list. Patrol traffic resumes."]],
    "CA-017":[["임재혁이 직접 잰 온도를 보정값 옆에 적습니다. 두 값이 일치합니다.","Lim writes his reading beside the corrected value. They match."],["보정값이 야간 점검표에 들어갑니다. 임재혁이 온도계를 내려놓습니다.","The corrected value goes into the night log. Lim puts down the thermometer."]],
    "CA-SEED-01":[["당직 일지의 해당 항목에 ‘기록 오류’라고 적습니다.","I mark the entry in the duty log as a logging error."],["일지와 시간표를 함께 철하고 두 시 사십칠 분에 밑줄을 긋습니다.","I file the two pages together so I can check for another test at the same hour."]],
    "C-007":[["허가","Approve"],["ORACLE 판단 요청","Request ORACLE judgment"]],
    "CH-001-2":[["조사 결과가 확보됩니다. ORACLE 데이터와 다른 진실이 보입니다.","The trace is secured. A truth different from ORACLE data becomes visible."],["결과를 ORACLE에 보고합니다. 조사 파일이 아카이브됩니다.","The result is reported to ORACLE. The investigation file is archived."]]
  };
  function legacyReceipt(entry,en){
    var row=entry&&legacy[entry.id];
    return row&&entry.edition!==edition&&(entry.d==='left'||entry.d==='right')?row[entry.d==='left'?0:1][en?1:0]:null;
  }
  function auditBody(en){
    var n=typeof Save!=='undefined'&&typeof Save.getSessions==='function'?Save.getSessions():0;
    var body=en?"Seo Hae-eun lays out the records from before and after transmission.\n\n“Some entries change between the two. Reproducing the transmission could show where it happens. We could also open a formal fault report and keep the reporting schedule running.”":"서하은이 데이터 전송 전후의 기록을 나란히 놓았다.\n\n“일부 항목에서 전송 전과 후의 값이 다릅니다. 전송 과정을 재현하면 어느 구간에서 값이 바뀌는지 확인할 수 있을 것 같습니다. 정식 장애 신고를 접수하고 운영은 그대로 이어갈 수도 있습니다.”";
    if(n>=5)return en?body.replace('Some entries','The same entries in several days of reports'):body.replace('일부 항목','여러 날짜의 같은 항목');
    if(n>=2)return en?body.replace('Some entries','Several recurring entries'):body.replace('일부 항목','반복해서 나타난 항목');
    return body;
  }
  function latest(id,day,entries){
    var rows=entries||((typeof Journal!=='undefined')?Journal.read():[]);
    for(var i=rows.length-1;i>=0;i--){
      var e=rows[i];
      if(e&&e.t==='card'&&e.id===id&&e.edition===edition&&(e.d==='left'||e.d==='right')&&
        (!day||e.day<=day))return e;
    }
    return null;
  }
  function patrolState(day,entries){
    var rows=entries||((typeof Journal!=='undefined')?Journal.read():[]);
    var first=latest('A2-TRIAGE-01',day,rows);
    if(!first)return null;
    var reply=latest(first.d==='left'?'A2-TRIAGE-02A':'A2-TRIAGE-02B',day,rows);
    return {route:first.d,reply:reply&&reply.day>=first.day?reply.d:null};
  }
  function patrolNote(en,day,entries){
    var p=patrolState(day,entries);
    if(!p)return '';
    if(p.route==='left'){
      if(!p.reply)return en?'The post was ordered to account for the patrol immediately by radio. The personnel check and return order will be filed with the follow-up report.':'초소에 즉시 무전해 순찰조의 안전을 확인하라고 지시했다. 인원 확인 결과와 복귀 조치는 후속 보고에 기록한다.';
      return (en?'The post confirmed every member of the delayed patrol by radio. The recorded return was premature. ':
        '초소 당직자가 무전으로 순찰조 전원의 안전을 확인했다. 복귀 대장은 실제보다 먼저 처리돼 있었다. ')+
        (p.reply==='left'?(en?'A support team escorted them back.':'지원조를 보내 초소에서 인계했다.'):(en?'They stayed at the post to return with the relief team.':'초소에서 교대조와 합류해 복귀하도록 했다.'));
    }
    if(!p.reply)return en?'The channel was kept quiet. The relief shift was told to verify the patrol in person.':'추가 송신을 보류하고 교대조에 현장 인원 확인을 지시했다.';
    return (en?'The next shift confirmed that all returned, eighteen minutes after the recorded time. ':
      '교대조가 순찰조 전원 복귀를 확인했다. 실제 복귀 시각은 대장보다 18분 늦었다. ')+
      (p.reply==='left'?(en?'Relief departures now require a signed return check.':'이후에는 복귀 인원 확인 서명 뒤 다음 조가 출발하도록 정했다.'):(en?'Scheduled relief remains, with additional headcounts at the posts.':'교대 일정은 유지하고 초소마다 인수 인원을 별도로 확인하도록 했다.'));
  }
  function patrolObjective(en,day){
    var p=patrolState(day);
    if(p&&!p.reply)return p.route==='left'?
      (en?'Review the post’s personnel check and return order.':'초소의 인원 확인 보고와 복귀 조치를 검토하세요.'):
      (en?'Review the relief team’s verification and handover.':'교대조의 확인 보고와 인계 절차를 검토하세요.');
    return en?'Review complete. Continue base operations.':'자료 검토를 마쳤습니다. 기지 운영을 계속하세요.';
  }
  function cardCopy(id,logs,en,day,baseMsg,entries){
    var prev,msg,lead;
    function t(ko,english){return en?english:ko}
    function withLead(text){return typeof baseMsg==='string'&&baseMsg.indexOf('\n\n')>=0?text+baseMsg.slice(baseMsg.indexOf('\n\n')):text+'\n\n'+baseMsg;}
    if(id==='C-008'){
      prev=latest('CA-014',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('지연 상황에 대비해 야간에 예비 단말을 준비해 뒀다. 이번엔 응답 시각과 별개로 전달되는 값 자체가 달라졌다는 보고다.',
        'We prepared a spare terminal to handle overnight response delays. This report concerns a different problem: changes to the transmitted data itself.'):
        t('기존 단말의 응답 지연은 경보로 감시하기로 했다. 이번 보고에서는 전송 전후의 값이 다르다는 문제가 새로 확인됐다.',
        'We kept the terminal under latency monitoring. The new report identifies a different problem: the transmitted value itself changes.');
      return {msg:lead+'\n\n'+auditBody(en),voice:'haeun'};
    }
    if(id==='CH-001-1'){
      prev=latest('CA-SEED-01',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('정비실에 확인을 요청했던 02시 47분 자가 진단 항목에도 등록된 작업 번호가 없었다.',
        'Maintenance found no registered work order for the 02:47 self-test we asked about.'):
        t('야간 당직자에게 자가 진단 시각을 따로 기록하라고 했던 지시서도 함께 펼쳐 둔다.',
        'I lay out the order I gave the night watch to record self-test times separately.');
      return {msg:lead+'\n\n'+baseMsg,voice:'haeun'};
    }
    if(id==='C-032'){
      prev=latest('C-011',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('지난번 식별 요청을 보냈던 주파수에서도 신호가 잡힌다. 임재혁이 새로 확인된 주파수의 기록을 함께 가져왔다.',
        'The frequency we sent the identification query on is still active. Lim Jae-hyeok brings the records from a newly detected frequency as well.'):
        t('수신 전용으로 두었던 회선에서 짧은 신호가 반복된다. 임재혁이 새로 확인된 주파수의 기록도 가져왔다.',
        'Short bursts repeat on the channel we left receive-only. Lim Jae-hyeok also brings the records from a newly detected frequency.');
      return {msg:withLead(lead),voice:'jaehyuk'};
    }
    if(id==='C-206'){
      prev=latest('C-032',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('새 주파수로 옮긴 수신기에서 군용 암호 형식과 유사한 전문을 확보했다. 발신 조직은 확인되지 않았다.',
        'The receiver we moved to the new frequency captured a message resembling military encryption. The sending organization is unconfirmed.'):
        t('감시를 유지하던 기존 회선에서 암호화된 전문을 확보했다. 발신 조직은 확인되지 않았다.',
        'The old channel we kept monitoring yielded an encrypted message. The sending organization is unconfirmed.');
      return {msg:withLead(lead),voice:'jaehyuk'};
    }
    if(id==='CH-001-2'){
      prev=latest('CH-001-1',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('서하은이 통신실 보조 수신기의 원시 기록을 가져왔다.\n\n02시 47분. 약 0.3초간 회선 반응이 남아 있다. 같은 시각의 ORACLE 로그에는 해당 접속이 없다.',
        'Seo brings the raw backup-receiver record from the communications room.\n\n02:47. A line response lasting roughly 0.3 seconds. No corresponding connection appears in ORACLE’s log.'):
        t('서하은이 당시 당직자와 면담한 내용을 전해 왔다.\n\n“새벽 02시 47분쯤 화면이 잠깐 깜빡였습니다. 오류인 줄 알고 지나갔습니다.”\n\n그 시각의 ORACLE 로그에는 이상 기록이 없다. 실제로 통신이 있었는지는 아직 확인하지 못했다.',
        'Seo relays the account of the officer who was on duty.\n\n“The screen flickered briefly around 02:47. I thought it was a glitch and carried on.”\n\nORACLE’s log for that time contains no anomaly. We have yet to establish whether a transmission occurred.');
      return {msg:lead+'\n\n'+t('서하은 “이 시각을 기준으로 연결 기록을 더 찾아볼 수 있습니다. 다만 추가 조회를 하면 우리 조사 이력도 남습니다.”',
        'Seo: “We can investigate the connection records around that time. Further queries will leave a record of our own investigation, though.”'),voice:'haeun'};
    }
    if(id==='CT-004'){
      prev=latest('CT-003',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('외곽 수색조가 절단면 사진과 주변의 이동 흔적을 가져왔다. 정보분석실에서 기존 장비 자료와 대조했다.',
        'The search team returned photographs of the cut and movement traces nearby. Intelligence analysis compared them with known equipment.'):
        t('절단 구역을 통제한 뒤 초소 영상과 절단면 사진을 대조했다. 외부에서 사용한 장비의 유형을 좁혔다.',
        'With the damaged sector secured, intelligence compared post footage with photographs of the cut and narrowed down the type of equipment used.');
      return {msg:lead+'\n\n'+t('“프로메테우스 장비에 나타나는 특징과 유사합니다. 누가 직접 절단했는지는 아직 확인되지 않았습니다.”',
        '“The marks resemble equipment used by Prometheus. We have not established who actually cut the fence.”')};
    }
    if(id==='A3-B3-LINE-01'&&!isOfficerAbsent('jaehyuk',logs)){
      prev=latest('A2-FORESHADOW-01',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('임재혁이 차단했던 외부 중계 경로의 보관 기록을 다시 띄웠다.','Lim reopens the retained records of the outside relay route we blocked.'):
        t('임재혁이 감시를 붙여 둔 미등록 회선에서 확보한 수신 기록을 띄웠다.','Lim opens the reception records collected from the unregistered line we left under monitoring.');
      if(logs.indexOf('ONCE-C-325')>=0&&logs.indexOf('LOG-CHAR-B3-BRIDGE')<0)
        lead+=' '+t('보류했던 격벽 조사를 재개한 것은 아니고 통신 점검 중 발견한 기록이라고 한다.',
          'He explains that the entry came up during routine communications checks, while the bulkhead inquiry remained on hold.');
      return {msg:lead+'\n\n'+t('“신호가 B2 후면 관리통로 쪽에서 한 번 더 중계된 흔적이 있습니다. 그런데 도면에는 중계 장비가 없습니다. 당시 전력 기록과 대조하면 작동 시각을 좁힐 수 있습니다.”',
        '“There is evidence the signal passed through another relay near the B2 rear service corridor. No relay equipment is marked on the plans. Power records could narrow down when it operated.”'),voice:'jaehyuk'};
    }
    if(id==='GOV-ORC-02'){
      prev=latest('GOV-ORC-01',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('지방청에 공유했던 감지 시각과 이동 경로에 관해 국방부 합동상황실이 추가 자료를 요청했다.',
        'Following the times and movement route we shared with the local agency, the joint situation room requests further material.'):
        t('초기 공식 회신을 받은 국방부 합동상황실이 이번에는 센서 원본의 열람 범위를 서면으로 요청했다.',
        'Following our initial official reply, the joint situation room now requests access to the relevant original sensor records in writing.');
      return {msg:withLead(lead)};
    }
    if(id==='GOV-ORC-05'){
      prev=latest('GOV-ORC-04',day,entries);
      if(!prev)return null;
      lead=prev.d==='left'?t('대피소 운영 브리핑에서 연락관에게 접수된 질의를 확인하던 중 지방청이 CCTV 자료를 보냈다.',
        'While we review the questions our liaison received at the shelter briefing, the local agency sends CCTV footage.'):
        t('대피소 안내문의 정식 연락 창구로 후속 질의가 접수됐다. 지방청이 관련 CCTV 일부를 함께 보냈다.',
        'A follow-up query arrives through the shelter guidance contact channel, with a CCTV excerpt from the local agency.');
      return {msg:withLead(lead)};
    }
    if(id==='A4-STAFF-REVIEW-01'){
      var patrol=patrolState(day,entries);
      if(!patrol||!patrol.reply)return null;
      var last=baseMsg.lastIndexOf('\n\n');
      var review=t('예전에 복귀 대장과 실제 순찰 인원이 일치하지 않았던 날의 기록도 펼쳤다.','I also open the record from the day the patrol roster failed to match the actual return.')+' '+patrolNote(en,day,entries);
      return {msg:baseMsg.slice(0,last)+'\n\n'+review+baseMsg.slice(last)};
    }
    return null;
  }
  return {edition:edition,legacyReceipt:legacyReceipt,auditBody:auditBody,latest:latest,patrolState:patrolState,patrolNote:patrolNote,patrolObjective:patrolObjective,cardCopy:cardCopy};
})();

var CARDS_ACT23_PRESSURE = [
  {
    id: "A2-FORESHADOW-01", choiceEdition:"act2-orders-535",
    act: [2],
    tag: "act2-foreshadow",
    priority: "중",
    once: true,
    flow: { type: "ops", minAct: 2, maxAct: 2, minDay: 7 },
    cond: function(s,g,logs){ return logs.indexOf("LOG-A2-FORESHADOW-01") < 0; },
    bg: "comms",
    msg: "임재혁이 새벽 수신 기록을 띄웠다.\n\n“ORACLE 수신 목록에 없는 외부 중계기를 거친 신호입니다. 발신지는 확인되지 않았습니다. 이 경로를 차단하면 더 들어오는 신호는 막을 수 있지만, 누가 같은 회선을 쓰는지 확인하기는 어려워집니다.”",
    left: { label: "미등록 경로를 차단하고 기록을 남겨.", fx: { c:0,r:0,t:1,o:0 }, g:0, log:"LOG-A2-FORESHADOW-01", resultMsg: "미등록 중계 경로를 차단했다. 수신 시각과 중계기 주소는 통신 일지에 보관했다." },
    right: { label: "회선은 열어 두고 수신만 감시해.", fx: { c:0,r:-1,t:1,o:-1 }, g:-1, log:"LOG-A2-FORESHADOW-01", resultMsg: "송신은 금지하고 해당 회선에 수신 감시를 붙였다. 같은 경로를 다시 쓰는 신호를 기록하도록 했다." }
  },
  {
    id: "A2-FORESHADOW-02", choiceEdition:"act2-orders-535",
    act: [2],
    tag: "act2-foreshadow",
    priority: "중",
    once: true,
    flow: { type: "ops", minAct: 2, maxAct: 2, minDay: 9 },
    cond: function(s,g,logs){ return logs.indexOf("LOG-EV-UNLOCK") >= 0 && logs.indexOf("LOG-A2-FORESHADOW-02") < 0; },
    bg: "restricted",
    msg: "서하은이 보고서 초안 옆에 외부 제보, 지부 기록, 순찰 보고를 각각 펼쳤다.\n\n“작성한 부서와 제보 경로를 명시하면 어떤 내용을 직접 확인했는지 구분할 수 있습니다. 다만 외부에서 협조한 경위까지 공식 보고에 남게 됩니다. 어디까지 첨부할까요?”",
    left: { label: "출처와 확인 범위를 부록에 첨부해.", fx: { c:0,r:0,t:1,o:0 }, g:0, log:"LOG-A2-FORESHADOW-02", resultMsg: "세 자료의 출처와 확인 범위를 구분해 공식 보고서 부록에 첨부했다." },
    right: { label: "외부 제보 경로는 지부에서만 보관해.", fx: { c:0,r:0,t:-1,o:1 }, g:1, log:"LOG-A2-FORESHADOW-02", resultMsg: "공식 보고에는 확인된 내용만 올리고 외부 제보 경로와 원본 목록은 정보분석실에 따로 보관했다." }
  },
  {
    id: "A2-TRIAGE-01", choiceEdition:"act2-orders-535",
    act: [2],
    tag: "act2-triage",
    priority: "중",
    once: true,
    flow: { type: "ops", minAct: 2, maxAct: 2, minDay: 11 },
    cond: function(s,g,logs){
      return logs.indexOf("LOG-EV-UNLOCK") >= 0 &&
        logs.indexOf("LOG-A2-FORESHADOW-02") >= 0 &&
        logs.indexOf("LOG-A2-TRIAGE-01") < 0;
    },
    bg: "restricted",
    msg: "서하은이 순찰조 복귀 대장과 초소 교신 기록을 나란히 놓았다.\n\n“복귀 처리된 시각 이후에도 같은 조가 초소에 무전을 보냈습니다. 아직 전원이 돌아왔는지 확인되지 않았습니다.”\n\n암호화 통신망에 장애가 있어 지금은 비상 회선만 사용할 수 있다. 이 회선으로 호출하면 순찰조의 위치가 노출될 수 있다. 내일 새벽 교대조에게 직접 확인하도록 지시하면 추가 송신은 피할 수 있지만 그때까지 안전을 확인할 수 없다.",
    left: { label: "지금 초소에 무전해 인원부터 확인해.", fx: { c:0,r:0,t:1,o:-1 }, g:-1, log:"LOG-A2-TRIAGE-01", resultMsg: "초소에 순찰조의 상태를 즉시 확인하라고 지시했다. 응답에는 꼭 필요한 위치와 인원 정보만 요구했다." },
    right: { label: "회선은 쓰지 마. 교대조에게 직접 확인하게 해.", fx: { c:0,r:0,t:-1,o:1 }, g:1, log:"LOG-A2-TRIAGE-01", resultMsg: "현재 복귀 판정은 보류했다. 비상 회선에 위치를 알리지 않고 다음 교대조가 현장에서 인원을 확인하도록 했다." }
  },
  {
    id:"A2-TRIAGE-02A", choiceEdition:"act2-orders-535", flow:"ops", act:[2,3,4], priority:"중", bg:"comms", speaker:"jungchul", scheduledOnly:true,
    msg:"초소에서 바로 응답이 왔다. 당직자가 순찰조의 인원을 직접 확인했다. 전원 안전하다.\n\n“복귀 경로에 낙석이 발생했습니다. 순찰조는 현재 초소에 있습니다. 내일 새벽 교대조와 함께 복귀하거나 지원조를 보내 인계할 수 있습니다.”\n\n복귀 대장은 예정 시각에 맞춰 먼저 처리돼 있었다. 비상 회선에 순찰조의 위치 확인 기록도 남았다.",
    left:{label:"지원조를 보내 순찰조를 인계받아.",fx:{ c:0,r:-1,t:1,o:0 },g:0,resultMsg:"지원조와 복귀 장비를 보냈다. 현장 인원 확인을 마친 뒤 순찰조를 인계했다."},
    right:{label:"초소에서 교대조와 합류해 복귀하게 해.",fx:{ c:0,r:0,t:0,o:0 },g:0,resultMsg:"별도 지원조는 보내지 않았다. 순찰조를 초소에 대기시켜 교대조와 합류한 뒤 복귀하도록 했다."}
  },
  {
    id:"A2-TRIAGE-02B", choiceEdition:"act2-orders-535", flow:"ops", act:[2,3,4], priority:"중", bg:"comms", speaker:"jungchul", scheduledOnly:true,
    msg:"새벽 교대조가 초소에서 인원과 전날 복귀 기록을 직접 확인했다. 순찰조 전원 무사 복귀. 실제 복귀 시각은 대장에 적힌 것보다 18분 늦었다.\n\n그 사이에는 다음 순찰조가 이미 해당 구간에 배치된 것으로 처리돼 있었다. 실제로는 교대를 기다리는 시간이 생겼다.\n\n이런 일이 반복되지 않도록 교대 절차를 정할 필요가 있다. 복귀 서명이 끝난 뒤 다음 조를 출발시키면 인원을 확실히 확인할 수 있지만, 순찰 간격이 늘어날 수 있다.",
    left:{label:"복귀 서명 후에 다음 조를 출발시켜.",fx:{ c:-1,r:0,t:1,o:0 },g:0,resultMsg:"복귀 확인 서명이 끝나야 다음 조가 출발하도록 교대 절차를 정했다. 해당 구간의 순찰 간격은 일시적으로 늘었다."},
    right:{label:"교대 일정은 유지하고 초소별 인원 확인을 추가해.",fx:{ c:1,r:-1,t:0,o:0 },g:0,resultMsg:"교대 일정은 유지하되 초소마다 인수 인원을 별도로 확인하기 위해 경계 인력을 추가 배정했다."}
  },
  {
    id: "A4-SUPPORT-DG-01", flow: "daily",
    act: [4],
    tag: "endgame-support",
    priority: "상",
    once: true,
    forceFlow: true,
    req: function(s,g,logs){ return s.r <= 35 && logs.indexOf("LOG-DG-CONTACT") >= 0 && logs.indexOf("LOG-A4-DG-SUPPORT") < 0; },
    bg: "base",
    msg: "DG 대외협력실에서 긴급 물자 지원 제안이 들어옵니다.\n\n“지금 출고할 수 있는 물자가 있습니다. 전량을 받으시면 별도로 인수 서류를 처리하겠습니다. 필요한 수량만 받으시고 정식 인수 기록에 남기는 것도 가능합니다.”",
    left: { label: "긴급 물자를 전량 받는다", fx: { c:1,r:3,t:0,o:-2 }, g:-3, log:"LOG-A4-DG-SUPPORT" },
    right: { label: "필요한 수량만 받고 기록한다", fx: { c:0,r:2,t:1,o:-1 }, g:-1, log:"LOG-A4-DG-SUPPORT" }
  },
  {
    id: "A4-SUPPORT-MD-01",
    act: [4],
    tag: "endgame-support",
    priority: "상",
    once: true,
    forceFlow: true,
    req: function(s,g,logs){ return (s.c <= 35 || s.r <= 35) && logs.indexOf("LOG-MD-CONTACT") >= 0 && logs.indexOf("LOG-A4-MD-SUPPORT") < 0; },
    bg: "comms",
    msg: "메리디언이 봉쇄선 북동쪽 관측 자료의 목록을 보내옵니다.\n\n“현재 관측망의 사각이 넓어지고 있습니다. 위치와 관측 시각을 보내 드리겠습니다. 원자료까지 제공하는 경우 현장 반응 기록의 회신을 요청합니다.”",
    left: { label: "원자료를 받고 현장 기록을 제공한다", fx: { c:3,r:1,t:0,o:-2 }, g:-3, log:"LOG-A4-MD-SUPPORT" },
    right: { label: "좌표만 받아 확인한다", fx: { c:2,r:0,t:1,o:-1 }, g:-1, log:"LOG-A4-MD-SUPPORT" }
  },
  {
    id: "A4-SUPPORT-PROM-01",
    act: [4],
    tag: "endgame-support",
    priority: "상",
    once: true,
    forceFlow: true,
    req: function(s,g,logs){
      var met = logs.indexOf("LOG-080") >= 0 || logs.indexOf("LOG-081") >= 0 || logs.indexOf("LOG-LJC-PROM-03") >= 0;
      return (s.t <= 35 || s.c <= 35) && met && logs.indexOf("LOG-A4-PROM-SUPPORT") < 0;
    },
    bg: "comms",
    msg: "프로메테우스 채널이 아주 짧게 열렸습니다.\n\n\"탈출을 말하는 게 아닙니다. 오늘 밤 봉쇄선을 유지하려면 ORACLE이 지우는 현장 좌표를 먼저 봐야 합니다. 믿지 않아도 됩니다. 기록만 남기십시오.\"\n\n임재혁은 화면을 오래 바라보다 말합니다.\n\"협력이라기보다... 조작당하지 않기 위한 보험으로 보겠습니다.\"",
    left: { label: "좌표를 받아 현장 판단에 반영한다", fx: { c:2,r:0,t:2,o:-3 }, g:-4, log:"LOG-A4-PROM-SUPPORT" },
    right: { label: "기록만 보존하고 ORACLE 보고는 유지", fx: { c:1,r:0,t:0,o:1 }, g:1, log:"LOG-A4-PROM-SUPPORT" }
  },
  {
    id: "A4-EVIDENCE-RELIEF-01",
    act: [4],
    tag: "endgame-support",
    priority: "중",
    once: true,
    forceFlow: true,
    req: function(s,g,logs){
      var enough = false;
      try { enough = typeof getCollectedEvidence === "function" && getCollectedEvidence(logs || []).length >= 2; } catch(e) {}
      return enough && logs.indexOf("LOG-EV-UNLOCK") >= 0 && (s.r <= 40 || s.t <= 40 || s.c <= 40) && logs.indexOf("LOG-A4-EVIDENCE-RELIEF") < 0;
    },
    bg: "restricted",
    msg: "조사테이블의 단서 두 개가 같은 결론을 가리켰습니다.\n\n윤세진: \"이건 자원 부족 문제가 아니라 배치 순서 문제였어요. 우리가 왜 계속 같은 곳에서 손실을 보는지 설명됩니다.\"\n\n증거가 충분하면 위기는 단순한 숫자 손실이 아니라 고칠 수 있는 구조가 됩니다.",
    left: { label: "조사 결론으로 배치 순서를 바꾼다", fx: { c:1,r:2,t:1,o:-1 }, g:-1, log:"LOG-A4-EVIDENCE-RELIEF" },
    right: { label: "ORACLE 보고용 요약만 반영한다", fx: { c:1,r:1,t:0,o:1 }, g:1, log:"LOG-A4-EVIDENCE-RELIEF" }
  },
  {
    id: "A4-STAFF-REVIEW-01",
    act: [4],
    tag: "endgame-review",
    priority: "중",
    once: true,
    forceFlow: true,
    req: function(s,g,logs){
      return logs.indexOf("LOG-EV-UNLOCK") >= 0 &&
        logs.indexOf("LOG-A4-STAFF-REVIEW") < 0 &&
        (s.day || 0) >= 30 &&
        (
          logs.indexOf("LOG-CHAR-FOUR-AXIS") >= 0 ||
          logs.indexOf("LOG-A2-TRIAGE-01") >= 0 ||
          logs.indexOf("LOG-A4-EVIDENCE-RELIEF") >= 0
        );
    },
    bg: "base",
    msg: "최종 결산 회의. 자원 압박표와 조사테이블 단서가 같은 화면에 올라옵니다.\n\n강도윤: \"숫자만 보면 줄이는 게 맞습니다. 하지만 누가 어디를 버티는지까지 보면 배치가 달라집니다.\"\n\n윤세진은 의무실 명단을, 임재혁은 ORACLE 누락 구간을 나란히 놓습니다.\n\n남은 인원과 장비로 어느 구역까지 지킬 수 있을지 결정해야 한다.",
    left: { label: "사람별 최종 역할을 재배치한다", fx: { c:1,r:1,t:2,o:-1 }, g:-2, log:"LOG-A4-STAFF-REVIEW" },
    right: { label: "ORACLE 평가표 기준으로 재배치한다", fx: { c:1,r:1,t:-1,o:1 }, g:1, log:"LOG-A4-STAFF-REVIEW" }
  },
  {
    id: "A3-B3-LINE-01",
    act: [3],
    tag: "b3-lineage",
    sessionPack: "B3_PREDECESSOR",
    priority: "중",
    once: true,
    flow: { type: "conspiracy", minAct: 3, minDay: 16 },
    req: function(s,g,logs){
      return (logs.indexOf("LOG-A2-FORESHADOW-01") >= 0 || logs.indexOf("LOG-A2-FORESHADOW-02") >= 0) &&
        (logs.indexOf("LOG-090") >= 0 || logs.indexOf("LOG-091") >= 0 || logs.indexOf("LOG-093") >= 0) &&
        logs.indexOf("LOG-B3-LINEAGE-01") < 0;
    },
    bg: "restricted",
    msg: "임재혁이 새벽에 수신한 통신의 경로를 화면에 띄웁니다.\n\n“외부에서 들어온 신호가 여기서 한 번 더 중계됐습니다. B2 후면 관리통로 쪽인데, 도면에 중계 장비가 없습니다. 당시 전력 기록도 확인해 볼까요?”",
    left: { label: "해당 구역의 전력 기록과 대조해 봐.", fx: { c:0,r:0,t:1,o:-1 }, g:-1, log:"LOG-B3-LINEAGE-01" },
    right: { label: "요약만 올리고 일단 멈춰.", fx: { c:0,r:0,t:-1,o:1 }, g:1, log:"LOG-B3-LINEAGE-01" }
  },
  {
    id: "A3-B3-LINE-02",
    introLogs: [],
    act: [3,4],
    tag: "b3-lineage",
    sessionPack: "B3_PREDECESSOR",
    priority: "중",
    once: true,
    flow: { type: "conspiracy", minAct: 3, minDay: 25 },
    req: function(s,g,logs){
      return s.day>=25 && (logs.indexOf("LOG-B3-LINEAGE-01") >= 0 || logs.indexOf("LOG-A2-TRIAGE-01") >= 0) &&
        (logs.indexOf("LOG-090") >= 0 || logs.indexOf("LOG-091") >= 0 || logs.indexOf("LOG-093") >= 0 || logs.indexOf("LOG-B3-LINEAGE-01") >= 0) &&
        logs.indexOf("LOG-B3-LINEAGE-02") < 0;
    },
    bg: "base",
    msg: "서하은이 예전 정비표와 현장에서 찍은 사진을 나란히 놓습니다.\n\n“정비표에 나온 B2 후면 격벽을 확인했습니다. 벽체 뒤에 숨겨진 출입문이 있었어요. 문 안쪽 표찰에 B3라고 적혀 있습니다. 우리가 받은 도면에는 없는 층입니다.”",
    left: { label: "정비표 원본을 따로 보관해.", fx: { c:0,r:-1,t:2,o:-1 }, g:-2, log:["LOG-B3-LINEAGE-02","LOG-B3-DISCOVERED"] },
    right: { label: "일단 위험 구역으로 지정해.", fx: { c:1,r:0,t:-1,o:1 }, g:1, log:["LOG-B3-LINEAGE-02","LOG-B3-DISCOVERED"] }
  },
  {
    id: "A4-B3-LINE-01",
    act: [4],
    tag: "b3-lineage",
    sessionPack: "B3_PREDECESSOR",
    priority: "상",
    once: true,
    forceFlow: true,
    flow: { type: "conspiracy", minAct: 4, minDay: 30 },
    req: function(s,g,logs){
      return (
          logs.indexOf("LOG-B3-LINEAGE-02") >= 0 ||
          logs.indexOf("LOG-A2-TRIAGE-01") >= 0 ||
          logs.indexOf("LOG-CHAR-B3-BRIDGE") >= 0
        ) &&
        (logs.indexOf("LOG-090") >= 0 || logs.indexOf("LOG-091") >= 0 || logs.indexOf("LOG-093") >= 0 || logs.indexOf("LOG-B3-LINEAGE-01") >= 0 || logs.indexOf("LOG-B3-LINEAGE-02") >= 0 || logs.indexOf("LOG-CHAR-B3-BRIDGE") >= 0) &&
        logs.indexOf("LOG-A4-B3-LINEAGE") < 0;
    },
    bg: "restricted",
    msg: "교대 시간이 다 됐는데 현장에서 아직 새 배치표를 받지 못했습니다. 임재혁이 예비 회선을 점검합니다.\n\n“지휘관님, 예비 회선에서 응답이 왔습니다. 이쪽으로 배치표를 보내면 교대 시간은 맞출 수 있습니다. 다만 ORACLE에 등록되지 않은 회선입니다.”",
    left: { label: "그 회선으로 배치표를 보내.", fx: { c:1,r:1,t:2,o:-2 }, g:-2, log:"LOG-A4-B3-LINEAGE" },
    right: { label: "위치만 기록하고 차단해.", fx: { c:1,r:1,t:-1,o:1 }, g:1, log:"LOG-A4-B3-LINEAGE" }
  },
  // ═══ ORACLE 순응 연계 덱 (COMPLY) ═══
  // Act2 랜덤 등장 → 순응 로그 2개 이상 → Act3 덱 해금 → 다시 2개 이상 → Act4 덱 해금(forceFlow).
  // 우측(순응)만 LOG-*-COMPLY-* 로그를 남기며, 임계 카운트는 다음 Act 카드의 req가 센다.
  // A4-COMPLY-03 '기록에 서명' = 엔딩 A 확정 트리거(data-endings.js chkSpecialEnding).
  // 우측 전부 선택 시 GI +33 / 신뢰 -10. GI 하한 게이트로 저항 성향 회차엔 미등장.
  {
    id: "A2-COMPLY-01",
    act: [2],
    tag: "oracle-comply-1",
    priority: "중",
    once: true,
    bg: "comms",
    req: function(s,g,logs){ return g>=-3; }, // 저항 성향(GI 음수) 회차엔 순응 덱 미등장
    msg: "ORACLE 표준화 공문이 도착했습니다.\n\n[권고: 일일 보고를 요약 없이 원본 로그 직송 체계로 전환할 것. 요약 과정의 인적 편향이 판단 지연을 유발함.]\n\n서하은: \"요약은 우리가 판단을 남기는 방식이에요. 원본 직송이면 해석 권한이 통째로 넘어갑니다.\"",
    left: { label: "요약 보고 체계를 유지한다", fx: { c:0,r:0,t:1,o:0 }, g:-1 },
    right: { label: "원본 로그 직송으로 전환한다", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-01" }
  },
  {
    id: "A2-COMPLY-02",
    act: [2],
    tag: "oracle-comply-2",
    priority: "중",
    once: true,
    bg: "base",
    req: function(s,g,logs){ return g>=-3; },
    msg: "ORACLE이 간부 인사 평가를 행동 모델 점수로 대체하는 시범 운영을 제안했습니다.\n\n[대면 평가 대비 예측 정확도 +31%. 감정 변수 제거.]\n\n강도윤: \"사람을 점수로 줄 세우겠다는 겁니다. 현장에서 몸으로 배운 건 모델에 안 잡혀요.\"",
    left: { label: "대면 평가를 유지한다", fx: { c:0,r:0,t:1,o:0 }, g:-1 },
    right: { label: "ORACLE 평가 모델을 도입한다", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-02" }
  },
  {
    id: "A2-COMPLY-03",
    act: [2],
    tag: "oracle-comply-3",
    priority: "중",
    once: true,
    bg: "base",
    req: function(s,g,logs){ return g>=-3; },
    msg: "배급 현황 검토 중 ORACLE이 개입했습니다.\n\n[현행 배분의 열량 손실 7.2%. 알고리즘 배분 전환 시 비축분 확보 가능.]\n\n배급 위원회를 맡아온 직원들의 표정이 굳습니다. \"기계가 누가 더 배고픈지 압니까.\"",
    left: { label: "인간 배급 위원회를 유지한다", fx: { c:0,r:0,t:1,o:0 }, g:-1 },
    right: { label: "알고리즘 배분으로 전환한다", fx: { c:0,r:1,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-03" }
  },
  {
    id: "A2-COMPLY-04",
    act: [2],
    tag: "oracle-comply-4",
    priority: "중",
    once: true,
    bg: "comms",
    req: function(s,g,logs){ return g>=-3; },
    msg: "ORACLE이 기지 내 사적 통신에 표준 필터 적용 승인을 요청했습니다.\n\n[목적: 봉쇄 정보 유출 사전 차단. 필터링 기록은 지휘관에게 공개되지 않음.]\n\n임재혁: \"기록이 우리한테도 안 보인다는 게 핵심입니다. 이건 감시가 아니라 검열이에요.\"",
    left: { label: "필터 적용을 보류한다", fx: { c:0,r:0,t:1,o:-1 }, g:-1 },
    right: { label: "표준 필터를 승인한다", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-04" }
  },
  {
    id: "A3-COMPLY-01",
    act: [3],
    tag: "oracle-comply-5",
    priority: "중",
    once: true,
    bg: "restricted",
    req: function(s,g,logs){
      if(g<5)return false; // 순응 기조 유지 중에만 확장 프로토콜 제안
      var n=0;["LOG-A2-COMPLY-01","LOG-A2-COMPLY-02","LOG-A2-COMPLY-03","LOG-A2-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "[알림: 지휘관의 협조 지수가 임계값을 초과했습니다. 확장 프로토콜 대상자로 분류됩니다.]\n\nORACLE이 내부 CCTV 판독을 단독 권한으로 이양할 것을 요청합니다.\n\n서하은: \"판독을 넘기면 우리는 우리 기지에서 무슨 일이 나는지 ORACLE보다 늦게 알게 됩니다.\"",
    left: { label: "공동 판독 체계를 고수한다", fx: { c:0,r:0,t:1,o:0 }, g:-1 },
    right: { label: "판독 권한을 이양한다", fx: { c:1,r:0,t:-1,o:2 }, g:3, log:"LOG-A3-COMPLY-01" }
  },
  {
    id: "A3-COMPLY-02",
    act: [3],
    tag: "oracle-comply-6",
    priority: "중",
    once: true,
    bg: "restricted",
    req: function(s,g,logs){
      if(g<5)return false; // 순응 기조 유지 중에만 확장 프로토콜 제안
      var n=0;["LOG-A2-COMPLY-01","LOG-A2-COMPLY-02","LOG-A2-COMPLY-03","LOG-A2-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "ORACLE이 행동 모델 기반 위험 인물 목록을 전송했습니다. 7명. 전원 무혐의 기록.\n\n[권고: 예방적 격리. 이변 발생 확률 감소 예측치 12%.]\n\n강도윤: \"죄 없는 사람을 예측으로 가두면, 다음 목록에 누가 오를지는 아무도 장담 못 합니다.\"",
    left: { label: "증거 없는 격리를 거부한다", fx: { c:0,r:0,t:1,o:-1 }, g:-2 },
    right: { label: "목록대로 예비 격리한다", fx: { c:1,r:0,t:-1,o:1 }, g:3, log:"LOG-A3-COMPLY-02" }
  },
  {
    id: "A3-COMPLY-03",
    act: [3],
    tag: "oracle-comply-7",
    priority: "중",
    once: true,
    bg: "lab",
    cond: function(s,g,logs){ return logs.indexOf('LOG-SEJIN-DEAD')<0; },
    req: function(s,g,logs){
      if(g<5)return false; // 순응 기조 유지 중에만 확장 프로토콜 제안
      var n=0;["LOG-A2-COMPLY-01","LOG-A2-COMPLY-02","LOG-A2-COMPLY-03","LOG-A2-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "ORACLE이 윤세진의 연구 원본 데이터 잠금 해제를 요구합니다.\n\n[근거: 로컬 보관 중 손실 위험. 중앙 통합 시 분석 속도 40배.]\n\n윤세진: \"올리는 순간 이 연구는 제 것이 아니게 됩니다. 어디에 쓰일지도 모르는 채로요.\"",
    left: { label: "연구 자율권을 지킨다", fx: { c:0,r:0,t:1,o:-1 }, g:-1 },
    right: { label: "원본 접근을 허용한다", fx: { c:0,r:0,t:-1,o:2 }, g:3, log:"LOG-A3-COMPLY-03" }
  },
  {
    id: "A3-COMPLY-04",
    act: [3],
    tag: "oracle-comply-8",
    priority: "중",
    once: true,
    bg: "base",
    req: function(s,g,logs){
      if(g<5)return false; // 순응 기조 유지 중에만 확장 프로토콜 제안
      var n=0;["LOG-A2-COMPLY-01","LOG-A2-COMPLY-02","LOG-A2-COMPLY-03","LOG-A2-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "ORACLE이 야간 인간 당직을 드론 순찰로 전면 대체하는 안을 올렸습니다.\n\n[야간 인적 오류 0건 달성 가능. 절감 인력은 주간 재배치.]\n\n당직 조장: \"밤에 서로의 등을 지키는 게 당직입니다. 드론은 등을 지켜주지 않아요.\"",
    left: { label: "인간 당직을 유지한다", fx: { c:0,r:0,t:1,o:0 }, g:-1 },
    right: { label: "무인 통제로 전환한다", fx: { c:1,r:1,t:-1,o:1 }, g:3, log:"LOG-A3-COMPLY-04" }
  },
  {
    id: "A4-COMPLY-01",
    act: [4],
    tag: "oracle-comply-9",
    priority: "상",
    once: true,
    forceFlow: true,
    bg: "restricted",
    req: function(s,g,logs){
      if(g<15)return false; // 최종 국면 순응 카드는 확립된 협조 기조에서만
      var n=0;["LOG-A3-COMPLY-01","LOG-A3-COMPLY-02","LOG-A3-COMPLY-03","LOG-A3-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "[최종 평가 국면. 대상: 강원지부 전 인원.]\n\nORACLE이 전 직원 심층 스캔을 요청합니다. 이탈 징후 사전 선별 목적.\n\n서하은: \"이건 사람을 믿는 조직이기를 그만두겠다는 서명이에요. 지휘관님이 마지막 방어선입니다.\"",
    left: { label: "심층 스캔을 거부한다", fx: { c:0,r:0,t:1,o:-2 }, g:-2 },
    right: { label: "심층 스캔을 승인한다", fx: { c:1,r:0,t:-1,o:2 }, g:4, log:"LOG-A4-COMPLY-01" }
  },
  {
    id: "A4-COMPLY-02",
    act: [4],
    tag: "oracle-comply-10",
    priority: "상",
    once: true,
    forceFlow: true,
    bg: "restricted",
    req: function(s,g,logs){
      if(g<15)return false; // 최종 국면 순응 카드는 확립된 협조 기조에서만
      var n=0;["LOG-A3-COMPLY-01","LOG-A3-COMPLY-02","LOG-A3-COMPLY-03","LOG-A3-COMPLY-04"].forEach(function(l){if(logs.indexOf(l)>=0)n++});
      return n>=2;
    },
    msg: "ORACLE이 봉쇄 명령권을 공동 서명 체계로 전환할 것을 제안합니다.\n\n[지휘관 단독 명령은 실행 전 ORACLE 승인 대기열을 거치게 됨. 응답 지연 평균 0.4초.]\n\n0.4초. 짧습니다. 그리고 그 0.4초 동안, 최종 판단자는 당신이 아닙니다.",
    left: { label: "단독 지휘를 고수한다", fx: { c:0,r:0,t:0,o:-1 }, g:-2 },
    right: { label: "공동 서명 체계를 수용한다", fx: { c:2,r:0,t:-1,o:2 }, g:4, log:"LOG-A4-COMPLY-02" }
  },
  {
    id: "A4-COMPLY-03",
    act: [4],
    tag: "oracle-comply-11",
    priority: "상",
    once: true,
    forceFlow: true,
    bg: "restricted",
    req: function(s,g,logs){
      return g>=15 && (logs.indexOf("LOG-A4-COMPLY-01")>=0 || logs.indexOf("LOG-A4-COMPLY-02")>=0);
    },
    msg: "[판단 편차 0.3% 미만. 전례 없는 수치입니다.]\n\n\"귀하는 더 이상 운용자가 아닙니다. 시스템의 연장입니다. 본 기록에 서명하면, 강원지부의 모든 결정은 귀하와 ORACLE의 구분 없이 집행됩니다.\"\n\n서명란에 커서가 깜빡입니다. 접수된 서명은 마감 심사에 반영됩니다.",
    left: { label: "서명을 보류한다", fx: { c:0,r:0,t:0,o:0 }, g:-1 },
    right: { label: "기록에 서명한다", fx: { c:0,r:0,t:0,o:2 }, g:5, log:"LOG-A4-COMPLY-03" }
  },
];

if (typeof ORACLE_LOGS !== "undefined") {
  [
    { id:"LOG-A2-COMPLY-01", title:"원본 로그 직송", content:"일일 보고가 요약 없이 ORACLE 직송 체계로 전환되었다. 해석 권한이 중앙으로 이관되었다." },
    { id:"LOG-A2-COMPLY-02", title:"평가 모델 도입", content:"간부 인사 평가가 ORACLE 행동 모델 점수로 대체되었다. 감정 변수는 평가 항목에서 제거되었다." },
    { id:"LOG-A2-COMPLY-03", title:"알고리즘 배분", content:"기지 배급이 ORACLE 알고리즘 배분으로 전환되었다. 배급 위원회는 해산되었다." },
    { id:"LOG-A2-COMPLY-04", title:"표준 통신 필터", content:"기지 내 사적 통신에 표준 필터가 적용되었다. 필터링 기록은 지휘관에게도 공개되지 않는다." },
    { id:"LOG-A3-COMPLY-01", title:"판독 권한 이양", content:"내부 CCTV 판독이 ORACLE 단독 권한으로 이양되었다. 기지 내 사건 인지 순서가 역전되었다." },
    { id:"LOG-A3-COMPLY-02", title:"예비 격리 집행", content:"행동 모델이 지정한 7명이 무혐의 상태로 예비 격리되었다. 이변 발생 확률 감소 예측치가 보고서에 첨부되었다." },
    { id:"LOG-A3-COMPLY-03", title:"연구 원본 통합", content:"윤세진의 연구 원본이 중앙 통합 저장소로 이관되었다. 로컬 사본은 정책에 따라 파기되었다." },
    { id:"LOG-A3-COMPLY-04", title:"무인 야간 통제", content:"야간 인간 당직이 드론 순찰로 전면 대체되었다. 야간 인적 오류 0건이 달성되었다." },
    { id:"LOG-A4-COMPLY-01", title:"전원 심층 스캔", content:"강원지부 전 인원에 대한 심층 스캔이 집행되었다. 이탈 징후 선별 결과는 중앙에만 보고되었다." },
    { id:"LOG-A4-COMPLY-02", title:"공동 서명 체계", content:"봉쇄 명령권이 ORACLE 공동 서명 체계로 전환되었다. 단독 명령은 승인 대기열을 거친다." },
    { id:"LOG-A4-COMPLY-03", title:"시스템의 연장", content:"지휘관이 최종 기록에 서명했다. 강원지부의 결정은 지휘관과 ORACLE의 구분 없이 집행된다." },
    { id:"LOG-A2-FORESHADOW-01", title:"새벽 통신 기록", content:"수신 장비에는 외부 중계기 주소가 남아 있다. 같은 시각의 ORACLE 기록에는 이 중계기를 거쳤다는 내용이 없다. 발신지는 확인되지 않았다." },
    { id:"LOG-A2-FORESHADOW-02", title:"보고서 초안과 원본", content:"외부 제보, 지부 기록, 현장 보고는 같은 사건에 관한 자료다. 공식 보고에 어떤 출처를 첨부했고 지부에 어떤 자료를 따로 보관했는지는 당시 지시를 확인한다." },
    { id:"LOG-A2-TRIAGE-01", title:"순찰조 복귀 시각", content:"복귀 대장에 적힌 시각이 지난 뒤에도 같은 순찰조가 초소에서 무전을 보냈다. 두 기록만으로는 실제 복귀 시각을 알 수 없다." },
    { id:"LOG-A4-DG-SUPPORT", title:"DG 긴급 물자 인수", content:"DG가 운영 위기 중 긴급 지원 물자를 제공했다. 인수 범위와 처리 방식은 당시 결정 기록을 확인한다." },
    { id:"LOG-A4-MD-SUPPORT", title:"메리디언 관측 지원", content:"메리디언이 봉쇄선 북동쪽 관측 자료의 이용을 제안했다. 해당 좌표를 현장 배치에 참고했다. 원자료 교환 여부와 회신 조건은 당시 결정 기록을 확인한다." },
    { id:"LOG-A4-PROM-SUPPORT", title:"프로메테우스 현장 좌표", content:"프로메테우스가 ORACLE이 지우는 현장 좌표를 제공했다. 협력인지 조작 방지인지 판단은 유보됐다." },
    { id:"LOG-A4-EVIDENCE-RELIEF", title:"조사테이블 위기 재배치", content:"조사테이블의 교차 결론으로 최종 배치 순서를 조정했다. 단서가 자원 압박을 줄이는 실질적 근거가 됐다." },
    { id:"LOG-A4-STAFF-REVIEW", title:"인물별 최종 배치", content:"최종 자원 압박표와 조사테이블 단서를 함께 검토해 인물별 최종 역할을 재배치했다. 압박을 단순 손실이 아니라 선택 가능한 운영 문제로 다뤘다." },
    { id:"LOG-B3-LINEAGE-01", title:"미등록 중계 지점", content:"새벽에 수신한 외부 신호가 B2 후면 관리통로 방면의 미등록 중계 지점을 한 번 더 거쳤다. 전력 사용 기록과 대조하면 중계 장비가 작동한 시각을 좁힐 수 있다." },
    { id:"LOG-B3-LINEAGE-02", title:"B2 후면 격벽 정비표", content:"예전 정비표에는 B2 후면 격벽을 정기적으로 점검한 기록이 있다. 다음 정비표부터는 격벽 항목만 빠져 있다. 점검을 중단한 이유는 적혀 있지 않다." },
    { id:"LOG-B3-DISCOVERED", title:"도면에 없는 B3", content:"예전 정비표를 근거로 B2 후면 격벽을 조사했다. 위장 출입문 안쪽에서 B3 표찰을 확인했다. 공식 도면에는 B2 아래의 층이 표시되어 있지 않다. 은닉 구역 내부의 용도는 아직 확인하지 못했다." },
    { id:"LOG-A4-B3-LINEAGE", title:"미등록 예비 회선", content:"야간 배치 변경을 전달할 회선을 찾던 중 미등록 예비 회선에서 응답이 왔다. ORACLE의 등록 목록에는 없는 회선이다." }
  ].forEach(function(log){
    if(!ORACLE_LOGS.some(function(x){return x.id===log.id})) ORACLE_LOGS.push(log);
  });
}
