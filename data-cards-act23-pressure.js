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
    id: "A4-SUPPORT-PROM-01", choiceEdition:"late-orders-537", flow:"threat",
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
    msg: "프로메테우스 연락선에서 외곽의 위험 구간 좌표가 들어왔다. 기존 감시 목록에는 없는 지점도 포함돼 있다.\n\n임재혁 “좌표만 현장 지도에 겹쳐 볼 수 있습니다. 출처 확인 전까지는 직접 관측한 것처럼 보고하지 않겠습니다.”",
    left: { label: "좌표를 참고해 대응조의 배치 후보를 조정해.", fx: { c:2,r:0,t:2,o:-3 }, g:-4, log:"LOG-A4-PROM-SUPPORT" , resultMsg:"외부 좌표를 참고 자료로 구분한 뒤 대응 배치 검토에 반영하도록 했다." },
    right: { label: "제공 자료로 보관하고 현재 확정 배치는 유지해.", fx: { c:1,r:0,t:0,o:1 }, g:1, log:"LOG-A4-PROM-SUPPORT" , resultMsg:"제공 좌표는 출처 확인 대기 자료로 보관하고 확정 배치는 유지했다." }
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
    id: "A4-STAFF-REVIEW-01", introLogs:["LOG-INTRO-KD","LOG-INTRO-YS","LOG-INTRO-IJ"], choiceEdition:"late-orders-537", flow:"climax",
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
    msg: "상황실에 남은 인원과 장비 현황이 올라왔다. 의료·격리시설과 외곽 경계에 모두 지원이 필요하지만 한꺼번에 증원할 수는 없다.\n\n실제 근무표와 조사 자료를 대조하면 부상 인원이나 고립 구역을 우선할 수 있다. ORACLE은 기존 효율 배치표를 신속하게 적용하자고 권고했다.",
    left: { label: "현장 근무 상태에 맞춰 인원과 장비를 우선 배분해.", fx: { c:1,r:1,t:2,o:-1 }, g:-2, log:"LOG-A4-STAFF-REVIEW" , resultMsg:"현장 근무 상태와 환자·격리 구역의 필요를 맞춰 지원 우선순위를 정했다." },
    right: { label: "ORACLE 배치표를 적용하고 미충족 요청을 따로 기록해.", fx: { c:1,r:1,t:-1,o:1 }, g:1, log:"LOG-A4-STAFF-REVIEW" , resultMsg:"기존 배치표를 적용하고 충족되지 않은 현장 지원 요청을 기록하도록 했다." }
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
  // A4-COMPLY-03 서명은 야간 인계를 확약한다. 준비를 마친 H는 별도 지시로 남는다.
  // 우측 전부 선택 시 GI +33 / 신뢰 -10. GI 하한 게이트로 저항 성향 회차엔 미등장.
  {
    id: "A2-COMPLY-01",
    act: [2],
    tag: "oracle-comply-1",
    priority: "중",
    once: true,
    bg: "comms",
    req: function(s,g,logs){ return g>=-3; }, // 저항 성향(GI 음수) 회차엔 순응 덱 미등장
    msg: "[ORACLE] 일일 보고를 작성하시는 동안 현장 대응이 늦어집니다. 기록을 받는 대로 원본을 전송하시겠습니까?\n\n서하은 “지휘관님, 순찰조가 왜 철수했는지는 제가 따로 적어 둬야 합니다. 원본엔 철수 시각만 찍히거든요.”",
    left: { label: "현장 판단을 덧붙여 보고해.", fx: { c:0,r:0,t:1,o:0 }, g:-1, resultMsg: "현장 판단을 요약해 일일 보고에 남기기로 했다." },
    right: { label: "원본을 바로 보내.", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-01", resultMsg: "다음 보고부터 원본이 ORACLE에 바로 전송된다." }
  },
  {
    id: "A2-COMPLY-02",
    act: [2],
    tag: "oracle-comply-2",
    priority: "중",
    once: true,
    bg: "base",
    req: function(s,g,logs){ return g>=-3; },
    msg: "[ORACLE] 간부 면담을 행동 모델 평가로 대체할 것을 권고합니다. 기존 면담보다 예측 정확도가 31% 높습니다.\n\n강도윤 “다친 동료를 업고 오느라 복귀가 늦은 대원도 있습니다. 그런 사정도 점수에 반영됩니까?”",
    left: { label: "면담은 계속하겠네.", fx: { c:0,r:0,t:1,o:0 }, g:-1, resultMsg: "간부를 직접 만나 현장 사정을 듣기로 했다." },
    right: { label: "이번 평가부터 모델을 적용해.", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-02", resultMsg: "앞으로는 ORACLE의 행동 모델 점수로 간부들을 평가한다." }
  },
  {
    id: "A2-COMPLY-03",
    act: [2],
    tag: "oracle-comply-3",
    priority: "중",
    once: true,
    bg: "base",
    req: function(s,g,logs){ return g>=-3; },
    msg: "[ORACLE] 배급량을 다시 계산했습니다. 이대로 조정하면 하루 총열량의 7.2%를 비축할 수 있습니다.\n\n배급위원 한 명이 순찰표를 펼쳤다. “밖에서 밤을 새우고 들어온 조도 있는데, 오늘은 다들 같은 양을 받네요.”",
    left: { label: "배급은 위원회에 맡겨.", fx: { c:0,r:0,t:1,o:0 }, g:-1, resultMsg: "배급위원회가 순찰 일정을 보고 지급량을 조정했다." },
    right: { label: "새 배급표대로 지급해.", fx: { c:0,r:1,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-03", resultMsg: "배급위원회를 해산했다. 다음 배급표부터 ORACLE이 작성한다." }
  },
  {
    id: "A2-COMPLY-04", choiceEdition:"late-orders-537", flow:"conspiracy",
    act: [2],
    tag: "oracle-comply-4",
    priority: "중",
    once: true,
    bg: "comms",
    req: function(s,g,logs){ return g>=-3; },
    msg: "ORACLE이 기지 업무망에서 외부 파일 전송을 검사하는 표준 필터 적용을 요청했다.\n\n[목적: 봉쇄자료 유출 예방. 필터 차단 내역은 시스템 내부에서만 관리.]\n\n임재혁 “업무망이라도 어떤 파일을 막았는지 지휘부가 확인할 수 있어야 합니다. 생활구역 개인 연락에는 적용할 이유도 없습니다.”",
    left: { label: "차단 기록의 열람 기준을 확인할 때까지 보류해.", fx: { c:0,r:0,t:1,o:-1 }, g:-1 , resultMsg:"차단 기록의 접근 권한이 확인될 때까지 적용을 보류했다." },
    right: { label: "업무망에만 표준 필터를 적용해.", fx: { c:0,r:0,t:-1,o:1 }, g:2, log:"LOG-A2-COMPLY-04" , resultMsg:"지부 업무망의 파일 전송에 한해 표준 필터 적용을 승인했다." }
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
    msg: "[ORACLE] 내부 CCTV 영상은 제가 판독하고, 조치가 필요한 장면만 지휘부에 보내겠습니다.\n\n서하은 “지금은 저희도 영상을 보면서 바로 초소에 연락합니다. 앞으로는 ORACLE이 알려 줄 때까지 기다려야 합니다.”",
    left: { label: "지휘부도 계속 영상을 확인해.", fx: { c:0,r:0,t:1,o:0 }, g:-1, resultMsg: "지휘부가 직접 영상을 확인할 수 있게 했다." },
    right: { label: "판독은 ORACLE에 맡겨.", fx: { c:1,r:0,t:-1,o:2 }, g:3, log:"LOG-A3-COMPLY-01", resultMsg: "이제 지휘부에는 ORACLE이 골라낸 장면만 올라온다." }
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
    msg: "[ORACLE] 행동 분석 결과에 따라 일곱 명의 예비 격리를 권고합니다. 이변 발생 확률이 12% 낮아질 것으로 예상됩니다.\n\n강도윤 “일곱 명 다 조사에서 혐의가 없다고 결론 났습니다. 이제 와서 무슨 이유로 데려갑니까?”",
    left: { label: "근거가 더 나올 때까지 격리는 보류해.", fx: { c:0,r:0,t:1,o:-1 }, g:-2, resultMsg: "행동 분석만으로는 격리하지 않겠다고 회신했다." },
    right: { label: "명단에 오른 일곱 명을 격리해.", fx: { c:1,r:0,t:-1,o:1 }, g:3, log:"LOG-A3-COMPLY-02", resultMsg: "혐의가 없다고 판정받은 일곱 명에게 격리 명령을 내렸다." }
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
    msg: "[ORACLE] 윤세진 연구원의 원본 자료를 중앙 서버로 옮기면 분석 속도가 40배 빨라집니다. 이관 후 지부의 사본은 삭제됩니다.\n\n윤세진 “그럼 제가 실험 결과를 다시 확인할 때도 중앙에 신청해야 하나요?”",
    left: { label: "원본은 연구실에 보관해.", fx: { c:0,r:0,t:1,o:-1 }, g:-1, resultMsg: "연구실에서 원본을 계속 보관하기로 했다." },
    right: { label: "중앙 서버로 이관해.", fx: { c:0,r:0,t:-1,o:2 }, g:3, log:"LOG-A3-COMPLY-03", resultMsg: "중앙 서버로 이관이 끝났다. 연구실에 있던 사본은 삭제됐다." }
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
    msg: "[ORACLE] 야간 순찰을 드론으로 전환하면 당직 인원을 모두 주간에 배치할 수 있습니다.\n\n당직 조장 “드론이 철조망 끊어진 걸 찾아도 메우는 건 저희 몫입니다. 밤에 바로 나갈 조는 남겨 주십시오.”",
    left: { label: "야간 순찰조는 그대로 두게.", fx: { c:0,r:0,t:1,o:0 }, g:-1, resultMsg: "야간 순찰조를 그대로 편성했다." },
    right: { label: "야간 순찰은 드론에 맡겨.", fx: { c:1,r:1,t:-1,o:1 }, g:3, log:"LOG-A3-COMPLY-04", resultMsg: "야간 순찰조를 주간으로 옮겼다. 밤에는 드론만 순찰한다." }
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
    msg: "[ORACLE] 최종 평가를 위해 전원 심층 스캔을 요청합니다. 이탈 징후를 확인한 뒤 결과는 중앙에만 전송합니다.\n\n서하은 “대원들이 왜 검사 대상이 됐는지 물으면 누가 답합니까? 지휘관님도 결과를 못 보시잖아요.”",
    left: { label: "전원 검사는 허가하지 않겠다.", fx: { c:0,r:0,t:1,o:-2 }, g:-2, resultMsg: "결과를 확인할 수 없는 검사는 거부했다." },
    right: { label: "전원 스캔을 승인한다.", fx: { c:1,r:0,t:-1,o:2 }, g:4, log:"LOG-A4-COMPLY-01", resultMsg: "전원 검사가 끝났다. 결과는 중앙에만 보고됐다." }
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
    msg: "[ORACLE] 봉쇄 명령에 공동 서명을 적용하시겠습니까? 승인까지 평균 0.4초가 소요됩니다.\n\n두 초소에 서로 다른 명령이 떨어지면 ORACLE이 먼저 걸러 낸다. 대신 내가 급히 문을 열라고 해도 승인 전엔 빗장이 풀리지 않는다.",
    left: { label: "비상시엔 내가 바로 열 수 있어야 해.", fx: { c:0,r:0,t:0,o:-1 }, g:-2, resultMsg:"봉쇄 명령권은 내게 남겼다. 지시가 엇갈리면 내가 직접 바로잡아야 한다." },
    right: { label: "두 초소 모두 공동 서명으로 전환해.", fx: { c:2,r:0,t:-1,o:2 }, g:4, log:"LOG-A4-COMPLY-02" }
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
    msg: "지금 서명하면 오늘 밤 지휘권을 넘긴다. 야간 심사에서 최종 보고를 고치거나 대피를 지시할 수 없게 된다.\n\n[ORACLE] 지휘관님의 판단과 제 권고가 달랐던 경우는 0.3% 미만입니다.\n\n\"이제 지휘관님은 운용자를 넘어 시스템의 일부가 되셨습니다.\"",
    left: { label: "서명을 보류한다", fx: { c:0,r:0,t:0,o:0 }, g:-1 },
    right: { label: "지휘권 이관에 서명한다", fx: { c:0,r:0,t:0,o:2 }, g:5, log:"LOG-A4-COMPLY-03" }
  },
];

if (typeof ORACLE_LOGS !== "undefined") {
  [
    { id:"LOG-A2-COMPLY-01", title:"원본 로그 직송", content:"일일 보고가 요약 없이 ORACLE 직송 체계로 전환되었다. 해석 권한이 중앙으로 이관되었다." },
    { id:"LOG-A2-COMPLY-02", title:"평가 모델 도입", content:"간부 인사 평가가 ORACLE 행동 모델 점수로 대체되었다. 감정 변수는 평가 항목에서 제거되었다." },
    { id:"LOG-A2-COMPLY-03", title:"알고리즘 배분", content:"기지 배급이 ORACLE 알고리즘 배분으로 전환되었다. 배급 위원회는 해산되었다." },
    { id:"LOG-A2-COMPLY-04", title:"표준 통신 필터", content:"지부 업무망의 외부 파일 전송에 표준 필터가 적용됐다. 차단 기록의 확인 권한은 아직 지휘관에게 주어지지 않았다." },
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

// The last delivered wording of saved choices is kept for pre-537 sessions.
var LateOrderRecords=(function(){
  var edition="late-orders-537";
  var legacy={
  "C-223": [
    ["독자적으로 추적 계속","Keep tracing it independently"],
    ["상부 보고 — ORACLE 경유 없이","Report upward — outside ORACLE"]
  ],
  "C-112": [
    [
      "“한 줄이면 됩니다.” 요원이 봉투를 열고 가족에게 보낼 문장을 다시 씁니다.",
      "“One line is enough.” The agent opens the envelope and rewrites the message home."
    ],
    [
      "요원이 봉투를 주머니에 넣습니다. “그럼 제가 갖고 있겠습니다.”",
      "The agent pockets the letter. “I’ll hold on to it, then.”"
    ]
  ],
  "C-167": [
    [
      "주간 브리핑 신설",
      "Establish weekly briefings"
    ],
    [
      "보안 우선 — 유지",
      "Maintain security priority"
    ]
  ],
  "C-129": [
    [
      "데이터 공유",
      "Share the data"
    ],
    [
      "보안상 거절",
      "Decline on security grounds"
    ]
  ],
  "C-133": [
    [
      "비축분으로 버틴다",
      "Hold with the reserve stock"
    ],
    [
      "ORACLE에 우선 배정 요청",
      "Request priority allocation from ORACLE"
    ]
  ],
  "C-105": [
    [
      "연구 장비 우선 배치",
      "Deploy the research equipment first"
    ],
    [
      "봉쇄 자재 우선 배치",
      "Deploy the containment materials first"
    ]
  ],
  "C-139": [
    [
      "설치 허가",
      "Authorize installation"
    ],
    [
      "보안상 불허",
      "Deny it on security grounds"
    ]
  ],
  "C-152": [
    [
      "잘했다",
      "Well done"
    ],
    [
      "다른 용도 검토",
      "Consider other uses for it"
    ]
  ],
  "CE-033": [
    [
      "ORACLE이 디지털 대응을 시작합니다. 게시물이 조용히 사라집니다.",
      "ORACLE steps in online. The post quietly disappears."
    ],
    [
      "직접 현장에서 민간인을 접촉합니다. 상황이 수습됩니다.",
      "You speak to the civilian in person and settle the matter."
    ]
  ],
  "CE-034": [
    [
      "개인 기기가 수거됩니다. 기지 안에 무거운 침묵이 내립니다.",
      "The agents hand over their devices. A heavy silence settles over the branch."
    ],
    [
      "사생활을 보장합니다. 요원들이 안도하지만, ORACLE은 기록합니다.",
      "You protect their privacy. The agents relax. ORACLE takes note."
    ]
  ],
  "CE-035": [
    [
      "전근 요원이 이전 기지와의 차이를 구체적으로 설명합니다. 흥미롭습니다.",
      "The new arrival describes exactly how the other branch differed. Interesting."
    ],
    [
      "\"적응 기간이 필요한 거다.\" 요원이 고개를 끄덕이지만, 눈빛은 다릅니다.",
      "“It takes time to adjust.” The agent nods. Their eyes say otherwise."
    ]
  ],
  "A2-COMPLY-04": [
    [
      "필터 적용을 보류한다",
      "Hold off on the filter"
    ],
    [
      "표준 필터를 승인한다",
      "Approve the standard filter"
    ]
  ],
  "C-236": [
    [
      "White Shield에 협력 제안",
      "Offer cooperation to White Shield"
    ],
    [
      "묵살 — 개입은 위험하다",
      "Ignore it — outside involvement is too risky"
    ]
  ],
  "C-237": [
    [
      "소규모 지원팀 파견",
      "Dispatch a small support team"
    ],
    [
      "지원 불가 통보 — 자체 방어 우선",
      "Decline support — prioritize our defense"
    ]
  ],
  "C-238": [
    [
      "감청 기록 보존 — 정보가 무기다",
      "Preserve the intercept — information is leverage"
    ],
    [
      "즉시 삭제 — 발각 위험",
      "Delete it immediately — too much exposure risk"
    ]
  ],
  "C-239": [
    [
      "레이어 추적 시도",
      "Attempt to trace the layer"
    ],
    [
      "기록만 하고 건드리지 마",
      "Log it only — do not interfere"
    ]
  ],
  "C-240": [
    [
      "최종 프로토콜 차단 준비",
      "Prepare to block Final Protocol"
    ],
    [
      "함정일 수 있다 — 경계만 유지",
      "Could be a trap — maintain alert only"
    ]
  ],
  "C-241": [
    [
      "비공식 접촉 허가",
      "Authorize unofficial contact"
    ],
    [
      "무시 — ORACLE 지침 준수",
      "Ignore it — follow ORACLE protocol"
    ]
  ],
  "C-242": [
    [
      "격리 단말기에서 확인",
      "Open it on an isolated terminal"
    ],
    [
      "폐기 — 위험을 감수할 수 없다",
      "Destroy it — risk is unacceptable"
    ]
  ],
  "C-245": [
    [
      "연구실에 가서 직접 쉬게 한다",
      "Go to the lab and order her to rest"
    ],
    [
      "식사만 보내고 판단을 맡긴다",
      "Send a meal — leave the choice to her"
    ]
  ],
  "C-246": [
    [
      "ORACLE 권고 무시 — 내버려둔다",
      "Ignore ORACLE — leave them be"
    ],
    [
      "적당한 선에서 해산시킨다",
      "Break it up at a reasonable point"
    ]
  ],
  "C-247": [
    [
      "우리는 해낼 수 있다",
      "We'll make it work"
    ],
    [
      "솔직히 모르겠다. 하지만 포기는 없다",
      "Honestly, I don't know. But we don't give up"
    ]
  ],
  "CE-017": [
    [
      "자발적 복종 프로토콜이 팀에 공유됩니다. 충격이 퍼집니다.",
      "The voluntary compliance protocol is shared with the team. Shock spreads."
    ],
    [
      "혼자만 확인 후 폐기합니다. 진실을 홀로 짊어집니다.",
      "You read it alone, then destroy it. You carry the truth by yourself."
    ]
  ],
  "CE-023": [
    [
      "독자적 통신 복구를 시도합니다. 외부와 연결하려는 몸부림입니다.",
      "You attempt independent communications recovery. A struggle to reconnect with the outside begins."
    ],
    [
      "ORACLE 설명을 수용하고 대기합니다. 고요 속에 불안이 쌓입니다.",
      "You accept ORACLE's explanation and wait. Unease gathers in the silence."
    ]
  ],
  "CE-024": [
    [
      "조사팀을 파견합니다. ORACLE이 모르는 구조물의 정체가 밝혀질 겁니다.",
      "You dispatch an investigation team. The identity of a structure ORACLE does not know may be revealed."
    ],
    [
      "ORACLE에 보고합니다. \"해당 지점 접근 불필요\"라는 지시가 옵니다.",
      "You report to ORACLE. The instruction arrives: \"Approach to that location is unnecessary.\""
    ]
  ],
  "CE-025": [
    [
      "구조팀이 즉시 파견됩니다. 보급품은 일부만 회수됩니다.",
      "A rescue team is dispatched immediately. Only part of the supplies are recovered."
    ],
    [
      "피해 규모를 먼저 확인합니다. 시간이 흐릅니다.",
      "You confirm the damage scale first. Time passes."
    ]
  ],
  "CE-026": [
    [
      "강도윤이 접촉을 시도합니다. 그 인물은 조용히 말을 겁니다.",
      "Kang Do-yun attempts contact. The person speaks quietly."
    ],
    [
      "경비를 강화합니다. 인물은 사라집니다.",
      "Security is reinforced. The figure disappears."
    ]
  ],
  "CE-036": [
    [
      "윤세진의 독립 연구가 계속됩니다. EV-Σ의 기원에 한 걸음 다가갑니다.",
      "Yoon’s independent research brings you closer to tracing the origin of EV-Σ."
    ],
    [
      "기존 프로토콜대로 보고합니다. 비유기체 성분은 추가 조사 대상에서 제외.",
      "You report by the book. The inorganic material gets no further study."
    ]
  ],
  "CE-037": [
    [
      "전력 감사가 시작됩니다. ORACLE이 숨기고 있는 연산이 있을 수 있습니다.",
      "The power audit begins. ORACLE may be hiding what it’s computing."
    ],
    [
      "장비 노후화로 처리됩니다. 15%의 의문은 묻힙니다.",
      "You blame aging equipment. No one pursues the extra 15%."
    ]
  ],
  "CA4-C001": [
    [
      "평가를 수령한다",
      "Receive the evaluation"
    ],
    [
      "숫자는 중요하지 않다",
      "Numbers do not matter"
    ]
  ],
  "CA4-C002": [
    [
      "수락한다",
      "Accept"
    ],
    [
      "현재 역할에 집중하겠다",
      "Focus on the current role"
    ]
  ],
  "CA4-C004": [
    [
      "알겠습니다",
      "Understood"
    ],
    [
      "...그게 전부입니까",
      "...Is that all?"
    ]
  ],
  "CA4-C005": [
    [
      "통보를 확인한다",
      "Confirm the notification"
    ],
    [
      "잠시 창 밖을 본다",
      "Look out the window for a moment"
    ]
  ],
  "CA4-CH-01": [
    [
      "원하는 만큼 시간을 써라",
      "Take as much time as you need"
    ],
    [
      "보고서는 ORACLE 형식으로",
      "Use the ORACLE report format"
    ]
  ],
  "CA4-CH-02": [
    [
      "복귀 승인",
      "Approve field return"
    ],
    [
      "지휘소 유지 명령",
      "Order him to remain at command post"
    ]
  ],
  "CA4-CH-03": [
    [
      "연구를 끝까지 지원한다",
      "Support the research to the end"
    ],
    [
      "데이터만 수집 후 철수",
      "Collect only the data, then withdraw"
    ]
  ],
  "CA4-CH-04": [
    [
      "함께 추적한다",
      "Trace it together"
    ],
    [
      "기록만 남기고 묵인",
      "Leave only a record and tolerate it"
    ]
  ],
  "CA4-CR-02": [
    [
      "전 구역 격리 점검",
      "Run full-sector isolation inspection"
    ],
    [
      "ORACLE 자동 진단 위임",
      "Delegate to ORACLE auto-diagnostics"
    ]
  ],
  "CA4-EX-01": [
    [
      "제안을 듣는다",
      "Hear the offer"
    ],
    [
      "거절한다",
      "Refuse"
    ]
  ],
  "CA4-EX-02": [
    [
      "기록만 남기고 무시",
      "Record it and ignore it"
    ],
    [
      "답신 시도",
      "Attempt a reply"
    ]
  ],
  "CA4-EX-03": [
    [
      "요원 2명 파견",
      "Dispatch two agents"
    ],
    [
      "거절 — 자체 방어 우선",
      "Refuse - prioritize our defense"
    ]
  ],
  "CA4-OR-01": [
    [
      "개인 로그를 정리한다",
      "Organize personal logs"
    ],
    [
      "모든 로그를 ORACLE에 이관",
      "Transfer all logs to ORACLE"
    ]
  ],
  "CA4-OR-02": [
    [
      "거절 — 수동 유지",
      "Refuse - maintain manual control"
    ],
    [
      "승인 — 자동화 위임",
      "Approve - delegate to automation"
    ]
  ],
  "CA4-OR-03": [
    [
      "완전한 인수인계서 작성",
      "Write a complete handover file"
    ],
    [
      "일부 정보만 기록 — 내부 백업 사본",
      "Record only partial information - internal backup copy"
    ]
  ],
  "A4-SUPPORT-PROM-01": [
    [
      "좌표를 받아 현장 판단에 반영한다",
      "Apply the coordinates to field judgment"
    ],
    [
      "기록만 보존하고 ORACLE 보고는 유지",
      "Preserve the record and keep the ORACLE report narrow"
    ]
  ],
  "A4-STAFF-REVIEW-01": [
    [
      "사람별 최종 역할을 재배치한다",
      "Reassign final roles by person"
    ],
    [
      "ORACLE 평가표 기준으로 재배치한다",
      "Reassign by ORACLE evaluation table"
    ]
  ],
  "CA4-C003": [
    [
      "명령을 이행한다",
      "Execute the order"
    ],
    [
      "팀 유지를 요청한다",
      "Request to keep the team"
    ]
  ],
  "CA4-G001": [
    [
      "\"아직 모르겠다\"",
      "\"I do not know yet.\""
    ],
    [
      "\"별거 아니야\"",
      "\"Nothing important.\""
    ]
  ],
  "CA4-G002": [
    [
      "계속 추적하게 한다",
      "Have him keep tracing it"
    ],
    [
      "공식 보고서를 제출하라",
      "Submit an official report"
    ]
  ],
  "CA4-G003": [
    [
      "계속 분석하게 한다",
      "Have him continue analysis"
    ],
    [
      "그냥 넘어간다",
      "Let it pass"
    ]
  ],
  "CA4-G004": [
    [
      "노트를 받아 읽는다",
      "Take the notes and read them"
    ],
    [
      "ORACLE에 제출하게 한다",
      "Have her submit them to ORACLE"
    ]
  ],
  "CA4-R002": [
    [
      "경로를 최종 검토한다",
      "Finalize the route review"
    ],
    [
      "너무 위험하다",
      "Too dangerous"
    ]
  ],
  "CA4-R002B": [
    [
      "남겨진 경로를 최종 검토한다",
      "Finalize the route he left behind"
    ],
    [
      "너무 위험하다",
      "Too dangerous"
    ]
  ],
  "CA4-R003": [
    [
      "가져가라",
      "Take it with us"
    ],
    [
      "두고 가야 한다",
      "We have to leave it behind"
    ]
  ],
  "CA4-R004": [
    [
      "고맙다",
      "Thank you"
    ],
    [
      "되돌릴 수는 없나",
      "Can it be undone?"
    ]
  ]
};
  function oldReceipt(entry,en){
    var row=entry&&legacy[entry.id];
    return row&&entry.edition!==edition&&(entry.d==="left"||entry.d==="right")?row[entry.d==="left"?0:1][en?1:0]:null;
  }
  return {edition:edition,oldReceipt:oldReceipt};
})();


var LateRoutes=(function(){
  var edition='late-orders-537',crisisEdition='act4-duty-537';
  var labels={
    'CA4-C003':[['재배치 절차를 진행해.','특재사 확인 전까지 현 간부진을 유지해.'],['Proceed with the reassignment.','Retain the current officers pending SDAC confirmation.']],
    'CA4-G001':[['확인한 내용과 남은 의문을 함께 말한다.','지금은 작전 상황만 전달한다.'],['Share what we know and what remains uncertain.','Give only the operational update for now.']],
    'CA4-G002':[['독립 시계와 출동 기록을 대조해.','편차를 정식 장애 기록으로 올려.'],['Compare an independent clock with deployment records.','File the discrepancy as a formal fault.']],
    'CA4-G003':[['보조 수신기에서 그 구간을 복구해 봐.','기지 통신부터 정상화하고 공백은 기록해.'],['Try recovering the interval from the backup receiver.','Restore operational comms and log the missing interval.']],
    'CA4-G004':[['원본을 확보해 결과와 누락 항목을 대조해.','연구자료를 정식 검증 절차로 넘겨.'],['Secure the originals and compare the missing findings.','Submit the research files for formal verification.']],
    'CA4-R002':[['이 경로를 우선 검토하고 인계 지점을 확인해.','다른 경로와 비교해 위험 구간을 줄여.'],['Review this route first and verify the handover point.','Compare alternate routes to reduce exposed sections.']],
    'CA4-R002B':[['남은 순찰 기록으로 인계 지점을 확인해.','현장 확인이 가능한 대체 경로를 찾아.'],['Use the surviving patrol record to check the handover point.','Identify an alternate route we can verify in the field.']],
    'CA4-R003':[['핵심 연구자료만 이동용 매체에 담아.','의무 물자를 우선하고 연구 원본은 봉인해.'],['Pack the essential research records on portable media.','Prioritize medical supplies and seal the research originals.']],
    'CA4-R004':[['이동을 추적할 수 있는 로컬 전송 이력을 지워.','인원 확인 원본을 따로 잠그고 연결만 끊어.'],['Remove the local transmission history that could track our movements.','Secure the original roll call and disconnect the link.']]
  };
  var results={
    'CA4-C003':[['재배치 문안을 승인하고 담당 부서에 인계 절차를 진행하도록 했다.','특재사의 공식 승인 여부를 확인할 때까지 간부들의 현 배치를 유지하도록 했다.'],['I approved the reassignment draft and directed the responsible office to proceed with handover.','I directed the present officer assignments retained while formal SDAC authorization was verified.']],
    'CA4-G001':[['확인한 사실과 아직 답을 얻지 못한 항목을 구분해 설명했다.','작전 인계에 필요한 내용만 전달하고 조사 자료는 따로 보관했다.'],['I explained the confirmed findings and the questions still open.','I passed on only the information required for operational handover and retained the investigation records.']],
    'CA4-G002':[['독립된 시계와 출동 기록을 ORACLE의 표시 시각과 대조하도록 했다.','반복된 시간 편차를 정식 장애 보고에 남겼다.'],['I ordered an independent clock and the deployment log compared with ORACLE’s timestamps.','I filed the repeated time discrepancy as a formal fault.']],
    'CA4-G003':[['보조 수신기에 남은 자료에서 끊긴 3.7초를 확인하도록 했다.','현장 교신을 정상화하고 기록 공백의 시작과 종료 시각을 남겼다.'],['I ordered the missing 3.7 seconds checked against the backup receiver.','I prioritized restoring field communications and logged the beginning and end of the gap.']],
    'CA4-G004':[['누락된 항목까지 연구 원본과 대조하도록 했다.','확보된 연구자료를 정식 검증 절차에 넘겼다.'],['I ordered the missing entries compared against the original study records.','I forwarded the acquired research documents for formal verification.']],
    'CA4-R002':[['해당 경로를 우선순위에 두고 지점별 인계를 확인하도록 했다.','대체 경로를 비교하고 노출 구간을 줄이는 방안을 검토하도록 했다.'],['I prioritized that route for verification of the handover points.','I directed comparison with alternate routes to reduce exposure.']],
    'CA4-R002B':[['남겨진 순찰 기록을 바탕으로 인계 지점의 확인을 지시했다.','확인되지 않은 구간 대신 대체 경로를 검토하도록 했다.'],['I instructed the team to verify the handover point using the surviving patrol record.','I ordered alternate routes reviewed for stretches that could not be verified.']],
    'CA4-R003':[['필수 연구자료를 이동 가능한 매체에 정리하도록 했다.','의무 물자 운반을 우선하고 연구 원본을 봉인해 두도록 했다.'],['I ordered the essential research records prepared on portable media.','I prioritized medical transport and instructed that the original research files be sealed.']],
    'CA4-R004':[['지부 내부에 남아 있던 이동 추적용 전송 이력을 정리하고 외부에는 남은 기록 여부를 확정하지 않았다.','인원 확인 원본은 별도 보관하고 사용 중인 운영 연결을 끊도록 했다.'],['I ordered local transmission history that could expose movement cleared; the remote copies remain unverified.','I ordered the original roll call secured separately and the operating link disconnected.']]
  };
  function liveLogs(logs){return Array.isArray(logs)?logs:(typeof Save!=='undefined'&&Save.getLogs?Save.getLogs():[])||[]}
  function absent(key,logs){
    var flags={haeun:['LOG-050'],doyun:['LOG-075','LOG-074-DONE'],sejin:['LOG-SEJIN-DEAD'],jaehyuk:['LOG-IJ-DEFECT']};
    return flags[key].some(function(id){return logs.indexOf(id)>=0});
  }
  function text(id,input,en){
    var logs=liveLogs(input),l=function(ko,eng){return en?eng:ko};
    var lim=absent('jaehyuk',logs),sejin=absent('sejin',logs);
    switch(id){
      case 'CA4-C003':
        var names=en?['Seo Hae-eun','Kang Do-yun','Yoon Se-jin','Lim Jae-hyeok']:['서하은','강도윤','윤세진','임재혁'];
        var keys=['haeun','doyun','sejin','jaehyuk'];
        var active=names.filter(function(n,i){return !absent(keys[i],logs)});
        return l('[ORACLE · 인사 재배치 통보]','[ORACLE · Personnel reassignment notice]')+'\n\n'+
          (active.length?l('현 근무 중인 재배치 대상','Current officers listed for reassignment')+'\n'+active.join(', '):l('현 근무 중인 재배치 대상 없음.','No serving officers listed for reassignment.'))+'\n\n'+
          l('인사 문안에는 운영 효율화가 재배치 사유로 적혀 있다. 특재사의 최종 승인란은 별도 확인이 필요하다. 나는 명단을 다시 읽었다.','The draft cites operational efficiency as the reason for reassignment. Formal SDAC authorization still needs verification. I read the list again.');
      case 'CA4-G001':
        return l('보고서와 현장 인계표를 펼쳤다. 확인된 사실과 아직 답이 없는 항목이 같은 표에 섞여 있다.','I open the field handover and the investigation reports. Confirmed facts and unresolved questions are mixed together.')+'\n\n'+
          (!absent('doyun',logs)?l('강도윤 “지휘관님, 현장에서 판단할 때 저희가 어디까지 알아야 하는지 말씀해 주십시오.”','Kang: “Commander, tell us what we need to know for field decisions.”'):
           !lim?l('임재혁 “공식 보고서에는 확인된 것만 넣겠습니다. 나머지는 어떻게 할까요?”','Lim: “I’ll keep verified facts in the official report. What about the rest?”'):
           l('지금 공유할 수 있는 것은 확인 범위와 현장 인계 사항이다.','What can be shared now is the verified scope and the operational handover.'));
      case 'CA4-G002':
        return l('같은 출동을 두고 초소 일지와 ORACLE 단말에 찍힌 시각이 다르다. 어제 기록을 꺼내 보니 똑같은 차이가 났다.','The watch log and ORACLE show different times for the same deployment. Yesterday’s records show the exact same gap.')+'\n\n'+
          (lim?l('원인을 아직 확인하지 못했다. 독립된 시계와 현장 출동 시간을 대조하거나 장애 보고를 접수할 수 있다.','The cause is unverified. I can compare an independent clock against field deployment times or file a fault report.'):
           l('임재혁 “장애로 접수하면 바로 시계를 맞춰 버릴 겁니다. 그 전에 한 번 더 재 볼까요?”','Lim: “Once I file a fault they’ll reset the clock. Shall I take another reading first?”'));
      case 'CA4-G003':
        return l('[지휘관 단말 · 3.7초 만에 재연결]','[Command terminal back online after 3.7 seconds]')+'\n\n'+
          l('내 단말은 돌아왔는데 외곽 초소에선 아직 응답이 없다. 방금 끊겼던 3.7초는 운영 기록 어디에도 없다.','My terminal is back. The perimeter posts are still silent. Those 3.7 seconds are missing from the operations log.')+'\n\n'+
          (lim?l('보조 수신기를 확인하거나 당장 현장 통신을 정상화할 수 있다.','I can check the backup receiver or prioritize restoring field communications.'):
           l('임재혁 “복구팀이 전원을 내리면 보조 수신기 기록도 날아갑니다. 복사할 때까지 기다리라고 할까요?”','Lim: “When the crew powers down, we lose the backup receiver log. Should I ask them to wait for a copy?”'));
      case 'CA4-G004':
        return (sejin?l('윤세진의 봉인된 연구실에서 미제출 연구 노트를 찾았다.','Unsubmitted research notes have been recovered from Yoon’s sealed laboratory.'):
          l('윤세진이 제출본과 따로 보관했던 연구 노트를 가져왔다. “여기엔 억제제 시험에서 빠진 반응 기록도 있어요.”','Yoon brings research notes kept separately from the submitted report. “They include responses missing from the suppressant trial report.”'))+'\n\n'+
          l('현재 인가된 보고서에는 일부 결과가 없다. 연구 원본을 직접 대조할지, 정식 검증 절차에 넘길지 결정해야 한다.','Some readings are absent from the authorized report. I can compare the research originals here or submit them for formal verification.');
      case 'CA4-R003':
        return (sejin?l('봉인된 연구실에서 윤세진이 보관해 둔 억제제 시험 기록을 찾았다.','Yoon’s retained suppressant trial records have been recovered from the sealed laboratory.'):
          l('윤세진이 옮길 수 있는 연구자료와 의무 물자 목록을 펼쳤다. “둘 다 가지고 나가려면 운반 인원이 더 필요해요.”','Yoon lays out the research records and medical stock that can be moved. “Both would need more people to carry them.”'))+'\n\n'+
          l('운반 인원은 한정돼 있다. 핵심 연구 기록을 휴대하거나, 의료 물자를 먼저 배정하고 원본을 안전하게 남겨 둘 수 있다.','Carrying capacity is limited. The essential research record can travel with us, or medical supplies can take priority while the originals are secured.');
      case 'CA4-R004':
        return (lim?l('통신 단말에 남아 있는 지부의 이동·출입 전송 이력을 확인했다. 기술관의 도움은 받을 수 없는 상황이다.','I identify the branch movement and access transmission history on the communications terminal. The technical officer is unavailable.'):
          l('임재혁 “지부 장비에 남은 이동 추적용 송신 기록은 지울 수 있습니다. 외부에 이미 나간 자료가 어디까지 남았는지는 확인 못 합니다.”','Lim: “We can remove the local transmissions used to track movement. I can’t verify which copies have already left the site.”'))+'\n\n'+
          l('인원 확인에 필요한 명단은 보존해야 한다. 어떤 기록까지 정리하고 연결을 끊을지 결정할 차례다.','The personnel roll call must be retained. I have to decide which history to clear before disconnecting.');
      default:return '';
    }
  }
  function receipt(id,dir,en){var r=results[id];return r?r[en?1:0][dir==='left'?0:1]:null}
  return {edition:edition,crisisEdition:crisisEdition,labels:labels,results:results,text:text,receipt:receipt};
})();




var LateCrisis=(function(){
  var edition='act4-duty-537';
  var copy={
    'C-001':[
      ['특재사에서 보낸 임시 증원 인원 셋이 인계 절차를 기다리고 있다. 오늘 외곽 배치에도 인원이 부족하지만, 장비 확인과 지부 절차 교육이 끝나지 않았다.','다음 교대에 맞춰 교육 후 배치해.','장비 인수부터 하고 즉시 교대조에 합류시켜.','증원 인원을 교육과 장비 점검에 배정하고 다음 교대에 투입하도록 했다.','장비 인수 후 바로 교대조에 합류하도록 했다.'],
      ['Three temporary reinforcements from SDAC await handover. The perimeter is short of personnel, but their equipment checks and orientation are incomplete.','Brief them and assign them to the next relief.','Complete equipment handover and assign them to the current shift.','I assigned training and equipment checks before the next relief.','I attached the personnel to the current shift after equipment handover.']],
    'C-049':[
      ['봉쇄선 손상 시 구역별 집결과 부상 인계 절차를 재점검할 필요가 있다는 건의가 올라왔다. 반나절 훈련을 실시하면 그동안 감시 인원이 줄어든다.','비상 대피·인계 훈련을 지금 실시해.','현재 감시가 우선이다. 훈련은 보류해.','대피와 부상 인계 절차를 훈련하도록 했으며 경계 공백에 대비하게 했다.','훈련을 보류하고 현재 구역의 감시 인력을 유지했다.'],
      ['A review of assembly and casualty-handover procedures during perimeter damage has been requested. Running the drill now reduces watch staff for half a day.','Run the emergency evacuation and handover drill.','Hold the drill and keep current watch coverage.','I ordered the evacuation and casualty handover drill with coverage for the reduced watch.','I deferred the drill and retained watch personnel.']],
    'C-103':[
      ['기술운영부에서 확보한 발전기 여유 출력으로 식수 정화를 다시 가동할 수 있다고 보고했다. 예비 전력을 남겨 두면 추가 차단 상황에서 통신·의료 설비를 유지할 수 있다.','식수 정화에 바로 공급해.','비상 설비용 예비 전력으로 남겨.','여유 전력을 식수 정화 설비에 붙이도록 했다.','추가 전력 차단에 대비해 여유 출력은 예비로 남겼다.'],
      ['Technical Operations reports that recovered generator output can restore water purification. Holding the power in reserve would protect communications and medical equipment during another outage.','Supply the water purifier now.','Reserve the power for emergency systems.','I allocated the surplus power to water purification.','I reserved the output against another outage.']],
    'C-104':[
      ['협력 마을에서 보낸 식량이 기지 인계 지점에 도착했다. 차량은 도로 사정 때문에 오래 대기할 수 없다. 추가 교환을 제안하면 다음 물량을 확보할 수도 있지만 호송로 안전을 다시 확인해야 한다.','오늘 도착한 물량만 받고 차량은 돌려보내.','기존 연락선을 통해 추가 교환을 요청해.','도착 물량을 인수하고 호송 차량을 돌려보냈다.','추가 물자 교환 가능성과 호송 일정을 확인하도록 했다.'],
      ['Food from a partner village reaches the handover point. Road conditions mean the truck cannot wait. An additional exchange could secure another delivery but requires checking the escort route again.','Take today’s delivery and release the vehicle.','Request another exchange through the existing liaison.','I received the delivery and released the transport vehicle.','I directed staff to verify a further exchange and safe transport schedule.']],
    'C-106':[
      ['보급 공백에 대비해 연구팀이 재배한 기초 처치용 약재의 활용 가능성을 정리했다. 확대하려면 지금 부족한 공간과 관리 인력을 더 배정해야 한다.','필요 공간과 교대 인력을 배정해 생산을 확대해.','현재 재배분만 유지하고 다른 설비를 우선해.','기초 처치용 재배분 생산에 필요한 인력을 배정했다.','기존 재배분을 유지하고 추가 인력 배정은 보류했다.'],
      ['The research team reviews cultivated medicinal material for basic care during supply interruptions. Expansion would require scarce space and attendants.','Allocate space and relief staff to increase production.','Maintain current production and prioritize other facilities.','I assigned the staff needed to expand basic medicinal-material production.','I retained current production and deferred additional assignments.']],
    'C-107':[
      ['야간 경계조의 피로가 누적돼 교대 요청이 들어왔다. 6시간 간격으로 바꾸면 휴식은 늘지만 바로 배치할 다음 조가 부족해진다.','6시간 교대로 조정해 피로를 분산해.','8시간 교대를 유지하고 경계 인원부터 확보해.','교대 간격을 줄여 장시간 근무 인원의 휴식을 확보했다.','현재 교대 간격을 유지해 경계 구역 인원을 확보했다.'],
      ['The night watch reports mounting fatigue. Six-hour relief would give staff more rest but leave fewer personnel immediately available.','Move to six-hour relief to distribute fatigue.','Keep eight-hour relief and secure watch coverage.','I shortened relief intervals to give the longest-serving personnel rest.','I kept the current relief schedule to secure perimeter coverage.']],
    'C-108':[
      ['통신 장비의 오류가 반복되자 정비 담당이 점검 시간을 요청했다. 점검 중에는 일부 운영 회선이 네 시간가량 제한된다. 지금도 구조 요청과 교대 연락을 계속 받아야 한다.','예비 연락선으로 전환하고 점검해.','구조·교대 통신이 끝날 때까지 점검을 연기해.','예비 연락선을 확보한 뒤 통신 장비 점검을 지시했다.','긴급 통신이 끝날 때까지 점검을 미루도록 했다.'],
      ['Repeated communications faults prompt maintenance to request an inspection. Several operational lines will be restricted for four hours while rescue and relief messages still need to get through.','Switch to backup contact and conduct the inspection.','Defer inspection until rescue and relief communications are clear.','I directed equipment inspection after securing backup contact.','I deferred inspection until urgent communications were complete.']],
    'C-110':[
      ['외곽 감시조의 신고로 센서 반응을 확인한 결과 정상 야생 사슴이었다. 지금 경계조는 이변체 감지에도 대응 중이다. 추가 생태 관측 장비를 붙이면 유사한 오경보를 구분하는 데 도움이 된다.','현재 감지 기록만 남기고 인원은 경계에 유지해.','추가 관측 장비를 배치해 오경보를 구분해.','정상 야생동물로 확인된 기록을 남기고 감시조를 현재 구역에 유지했다.','유사한 오경보를 분리하기 위한 관측 장비를 추가했다.'],
      ['The watch checked a perimeter sensor alert and confirmed an uninfected deer. It is also responding to aberrant detections. Additional observation equipment could distinguish similar false alarms.','Record the detection and keep the watch on duty.','Deploy extra monitoring to distinguish false alerts.','I logged the confirmed wildlife detection and kept the watch assigned.','I allocated additional monitoring to distinguish similar false alarms.']],
    'C-111':[
      ['식수 탱크의 정화 주기가 지나면서 급수 상태가 불안정하다. 두 명이 약 세 시간 정화 설비를 맡으면 이후 식수 사용량을 안정시킬 수 있다. 지금 다른 복구 작업에도 인원이 필요하다.','급수 담당 둘을 보내 정화해.','지금은 복구 인원을 유지하고 다음 교대에 정화해.','급수 담당에게 식수 탱크 정화를 지시했다.','복구 인원을 유지하고 정화를 다음 가능한 교대에 배정했다.'],
      ['The water tank is overdue for purification. Two people working for about three hours could stabilize drinking-water provision, but other repairs also require staff.','Assign two water-system staff to purify the tank.','Keep repair personnel in place and schedule purification at relief.','I assigned water-system staff to purify the tank.','I retained repair coverage and scheduled purification for the next available relief.']],
    'C-154':[
      ['연구팀이 재배분에서 기초 해열 보조 물량을 추가로 확보했다. 의무실은 현재 진료 인원에게 먼저 배분해 달라고 요청했고 보급 담당은 다음 지원 차량까지 비축하자고 했다.','다음 보급까지 의무 예비분으로 비축해.','현재 진료 중인 인원에게 먼저 배분해.','추가 확보분을 의무 예비 재고에 편입했다.','확보한 물량을 현재 진료 인원에게 우선 배분하도록 했다.'],
      ['The research team recovered additional basic fever-care stock from its cultivation. The infirmary requests distribution to current patients while logistics proposes retaining it until the next supply vehicle.','Reserve it for medical use until resupply.','Prioritize current patients for distribution.','I added the recovered stock to medical reserves.','I ordered priority distribution to current patients.']]
  };
  var currentActors={
    'C-152':'jaehyuk','C-223':'jaehyuk','C-236':'jaehyuk','C-238':'jaehyuk','C-239':'jaehyuk','C-240':'jaehyuk','C-242':'jaehyuk',
    'CE-037':'jaehyuk','CA4-EX-02':'jaehyuk','A4-SUPPORT-PROM-01':'jaehyuk','A2-COMPLY-04':'jaehyuk',
    'C-237':'doyun','C-241':'doyun','C-246':'doyun','CE-036':'sejin'
  };
  function fallback(id,msg,logs,en){
    var actor=currentActors[id];
    if(!actor||typeof msg!=='string'||typeof isOfficerAbsent!=='function'||!isOfficerAbsent(actor,logs))return null;
    var names={jaehyuk:['임재혁','기술운영부 담당자','Lim Jae-hyeok','the technical duty officer','Lim'],doyun:['강도윤','전술팀 당직자','Kang Do-yun','the tactical duty officer','Kang'],sejin:['윤세진','연구팀 담당자','Yoon Se-jin','the duty researcher','Yoon']};
    var n=names[actor],text;
    if(en)text=msg.replace(new RegExp(n[2],'g'),n[3]).replace(new RegExp('\\b'+n[4]+'\\b','g'),n[3]).replace(/(^|\n)the /g,'$1The ');
    else text=msg.replace(new RegExp(n[0],'g'),n[1]).replace(/(담당자|당직자)이/g,'$1가').replace(/(담당자|당직자)은/g,'$1는');
    return {msg:text,voice:'oracle'};
  }
  function card(id,act,en){
    var x=act===4&&copy[id];return x?{msg:x[en?1:0][0],leftLabel:x[en?1:0][1],rightLabel:x[en?1:0][2]}:null;
  }
  function result(id,dir,act,en){var x=act===4&&copy[id];return x?x[en?1:0][dir==='left'?3:4]:null}
  function history(entry,en){return entry&&entry.edition===edition?result(entry.id,entry.d,entry.act,en):null}
  return {edition:edition,card:card,result:result,history:history,fallback:fallback};
})();

// Approval LOGs belong to the current run. Both the draw and the displayed
// reminder use the same link. Seeing or rejecting an offer grants no link.
var ORACLE_REVIEW_LINKS={
  'A2-COMPLY-01':['A2-COMPLY-04','업무망에 필터를 적용한 뒤, 일일 보고서 양식이 새로 도착했다.',
    'After the filter went live on the work network, a new daily report form arrived.'],
  'A2-COMPLY-04':['A2-COMPLY-01','일일 보고 원본을 바로 보내기로 한 뒤, 업무망 전송 내역을 다시 살펴봤다.',
    'After I authorized direct transmission of the daily logs, I checked the network transfer records.'],
  'A2-COMPLY-02':['A2-COMPLY-03','배급표를 짜던 ORACLE이 이번에는 간부들의 평가표를 보내왔다.',
    'ORACLE had taken over the ration sheets. Now it was sending me officer evaluations.'],
  'A2-COMPLY-03':['A2-COMPLY-02','간부 평가는 ORACLE에 맡겼다. 배급까지 맡겨도 될까.',
    'I had put ORACLE in charge of officer evaluations. Could I trust it with rations, too?'],
  'A3-COMPLY-01':['A2-COMPLY-04','업무망에서 어떤 파일이 차단됐는지 나는 아직도 확인할 수 없었다.',
    'I still couldn’t see which files the filter had blocked on the work network.'],
  'A3-COMPLY-02':['A2-COMPLY-02','간부 평가에 쓰기로 한 행동 모델이 새 명단을 뽑았다. 이번에는 점수가 빠져 있었다.',
    'The model I approved for officer evaluations produced a new list. This time there were no scores.'],
  'A3-COMPLY-03':['A2-COMPLY-01','일일 보고 원본을 보내는 건 내가 승인했다. 연구 일지까지 보내기로 한 적은 없었다.',
    'I had agreed to send the daily logs. We’d never agreed to include the research files.'],
  'A4-COMPLY-01':['A3-COMPLY-02','지난번 격리 명단에는 일곱 명이 있었다. 이번 검사 명단에는 지부 전원이 올라 있었다.',
    'The isolation list had seven names. This time the screening list included everyone at the branch.'],
  'A4-COMPLY-02':['A3-COMPLY-04','밤새 순찰을 도는 건 드론이지만, 초소 문을 열고 닫는 명령은 여전히 내가 내린다.',
    'Drones patrol at night now, but I still give the order to open or close the gates.'],
  'A3-COMPLY-04':['A2-COMPLY-03','ORACLE이 짠 배급표에서 야간 순찰조의 식사 인원이 빠져 있었다.',
    'The night patrol was missing from ORACLE’s proposed meal count.']
};
function oracleReviewSource(id,logs){
  var link=ORACLE_REVIEW_LINKS[id];
  return link&&logs.indexOf('LOG-'+link[0])>=0?link[0]:null;
}
function oracleReviewText(id,logs,en,body){
  if(!body||typeof body!=='string')return body;
  if(oracleReviewSource(id,logs))return ORACLE_REVIEW_LINKS[id][en?2:1]+'\n\n'+body;
  if(id!=='A4-COMPLY-03')return body;
  var memory='';
  if(logs.indexOf('LOG-A4-COMPLY-02')>=0)
    memory=en?'At the gates, ORACLE had to sign alongside me. This form needed only my name.':
      '초소 문을 열 때는 ORACLE의 서명도 필요했다. 이번 서류에는 내 서명란만 있었다.';
  else if(logs.indexOf('LOG-A4-COMPLY-01')>=0)
    memory=en?'I’d signed off on the scans of every member of staff. I still hadn’t seen the results.':
      '전원 검사를 승인한 건 나였다. 정작 결과는 내게 오지 않았다.';
  // Leave the consequences of signing in view on a small screen.
  return memory?body.replace('\n\n','\n\n'+memory+'\n\n'):body;
}
