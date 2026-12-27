// The first report is a decision already kept in this run's journal. Do not
// mint evidence LOGs: their count also participates in ending eligibility.
var ParkInquiry=(function(){
  function trace(logs,history){
    if(!logs||logs.indexOf('LOG-082-REPORT')<0)return null;
    var entries=history||(typeof Journal!=='undefined'?Journal.read():[]),report=null,later=false;
    for(var i=0;i<entries.length;i++){
      var e=entries[i];
      if(!e||e.t!=='card')continue;
      if(e.id==='C-252'){
        // A damaged or incomplete old journal cannot establish which files she saw.
        if(report||!(Number(e.day)>0)||(e.d!=='left'&&e.d!=='right'))return null;
        report=e;
      }else if(report&&Number(e.day)>=Number(report.day)&&!isPersonnelFollowUp(e.id))later=true;
    }
    return report?{day:Number(report.day),source:report.d==='left'?'relay':'register',later:later}:null;
  }
  function early(day,logs){
    var lead=day===29&&trace(logs);
    return !!(lead&&lead.day===day&&lead.later);
  }
  function answerDue(id,day,logs,chosen){
    if(day<29||!chosen||(chosen.id!=='C-253'&&chosen.id!=='CS-018'))return false;
    var ask=id==='CS-016';
    if(chosen.dir!==(ask?'left':'right')||logs.indexOf(ask?'LOG-083-PURSUE':'LOG-083-WATCH')<0)return false;
    if(logs.indexOf(chosen.id==='C-253'?'LOG-083':'ONCE-CS-018')<0)return false;
    if(logs.indexOf('LOG-082')<0||logs.indexOf('LOG-INTRO-SY')<0)return false;
    var lead=trace(logs);
    return !!(lead&&lead.day<=day);
  }
  function finding(source,en){
    if(source==='relay')return en?
      '“Both reports reached the relay on time. Only one went through a second line.” I checked that line myself. A request for a recommendation had reached Seo on it.':
      '“중계소엔 둘 다 제때 도착했어요. 한 건만 다른 회선을 거쳐 왔고요.” 박소영이 짚어 준 회선의 기록을 살펴봤다. 서하은 앞으로 온 메일이 눈에 띄었다. 제목은 ‘추천 의뢰’.';
    if(source==='register')return en?
      '“The late report is no. 43. The public register jumps from 41 to 43.” I used my clearance to open no. 42. A recommendation request addressed to Seo.':
      '“늦게 온 보고가 43번인데, 그 앞이 41번이에요. 공개 목록에 42번만 없어요.” 지휘관 권한으로 접수 번호 42번을 조회했다. 서하은 앞으로 온 ‘추천 의뢰’였다.';
    return '';
  }
  function daily(logs,day,en){
    if(!logs)return '';
    // No new decision at night. Without a report Lee has only the application
    // and Park's words. He cannot know who requested the letter or when.
    if(logs.indexOf('LOG-082-REPORT')<0){
      if(logs.indexOf('LOG-082')<0||logs.indexOf('LOG-INTRO-SY')<0||personnelClosed('C-252',logs)||
          logs.indexOf('ONCE-CS-018')>=0||recordedCardDirection('C-081',day)!=='left')return '';
      return en?
        'Park said she had no idea Seo would leave so suddenly. Yet Seo’s letter was already in the file when the candidates’ names came in. When did she write it?':
        '박소영은 서하은이 그렇게 갑자기 떠날 줄 몰랐다고 했다. 그런데 인사과에서 후보 명단을 보내 왔을 땐 이미 서하은의 추천서가 들어 있었다. 언제 써 둔 거지?';
    }
    if(!parkInquiryOpen(logs))return '';
    var lead=trace(logs);
    if(!lead||lead.day!==day)return '';
    return finding(lead.source,en)+(en?
      ' The request came in before Seo’s transfer was approved.':
      ' 의뢰가 들어온 건 서하은의 전출이 결정되기 전이었다.');
  }
  function sceneKey(id,logs){
    if(id==='CS-016'||id==='CS-017'){
      // A later call from Foster doesn't change who supplied the original lead.
      if(logs.indexOf('LOG-083')>=0)return id+'-witness';
      if(logs.indexOf('ONCE-CS-018')>=0)return id+'-audit';
    }
    if(id==='C-253'||id==='CS-018'){
      var lead=trace(logs);
      if(lead)return id+'-'+lead.source;
    }
  }
  return {trace:trace,early:early,answerDue:answerDue,finding:finding,daily:daily,sceneKey:sceneKey};
})();

// Alternate orders keep the same card ID, effects and chain. Save only the
// scene key on the decision so a later loss cannot rewrite an older entry.
var OfficerContinuity=(function(){
  var scenes={};
  function scene(id,actor,ko,en,voice){
    scenes[id]={actor:actor,ko:ko,en:en,voice:voice||'jungchul'};
  }
  // A duty report can survive its author. A live reply cannot.
  scene('C-069','sejin',
    ['윤세진의 관찰 일지에 계산식 하나가 남아 있다. 현장에서 모은 수치를 넣자 ORACLE이 놓친 변수가 보였다.\n\n이 식을 정식으로 등록하면 관찰 일지도 제출해야 한다.',
     '우리끼리 계산해 보고 대조한다','기존 예측값을 기준으로 삼는다',
     '연구팀에 윤세진의 계산식으로도 예측해 보라고 했다. 일지는 지부에 남겼다.','예측에는 기존 모델을 쓰고 윤세진의 계산식은 연구 기록으로 보관했다.'],
    ['I found a formula in Yoon’s observation log. With the field readings plugged in, it picked up a variable ORACLE had missed.\n\nRegistering it would mean submitting her log as well.',
     'Run a separate comparison','Keep the current model','I asked the team to test Yoon’s formula locally. Her log stayed here.','We kept the current model and filed Yoon’s formula with the research notes.']);
  scene('C-208','sejin',
    ['외곽에 표식 없는 보급 상자가 떨어졌다. 투하 예정표에 없는 물자다.\n\n“지휘관님, 아직 아무도 접근하지 않았습니다. 방호복을 갖추고 확인할까요?”',
     '그래. 안에 뭐가 들었는지 확인해.','접근하지 말고 원격 소각해.',
     '방호복을 갖춘 대원들이 상자를 열었다.','대원들을 물리고 안전거리 밖에서 상자를 소각했다.'],
    ['An unmarked crate landed outside the perimeter. No drop was scheduled.\n\n“Commander, nobody has approached it yet. Do we suit up and check?”',
     'Suit up and inspect it.','Stay back. Burn it remotely.','The detail opened the crate in protective gear.','I pulled the detail back and had the crate burned from a distance.']);
  scene('CS-014','sejin',
    ['서하은이 떠나기 전에 만든 분석표가 연구실에 남아 있었다. 빈칸마다 윤세진의 필체로 관찰값이 적혀 있다.\n\n연구팀에서 물어 왔다. “이번 보고서에 두 분 성함을 같이 올려도 되겠습니까?”',
     '두 사람의 기여를 명시한다','분석부터 마치도록 한다',
     '표를 만든 서하은과 관찰값을 남긴 윤세진의 이름을 보고서에 함께 올렸다.','연구팀에 남은 자료로 분석부터 마쳐 달라고 했다.'],
    ['Seo’s analysis sheet was still in the lab. Yoon had filled the empty cells by hand.\n\nThe team noticed both names and asked how to credit the work.',
     'Credit them both','Finish the analysis first','I credited Seo for the method and Yoon for the observations.','I asked the team to finish the analysis with the records on hand.']);
  scene('C-FE001-A','sejin',
    ['냉동고 점검표에 윤세진이 밑줄을 그어 둔 항목이 있었다. Phase 0 표본의 세포 활성도였다.\n\n오늘 다시 측정한 값도 높다. 온도를 더 낮추려면 예비 전력을 써야 한다.',
     '냉각 출력을 높인다','현재 온도를 유지한다',
     '예비 전력을 냉동고에 배정했다.','현재 온도를 유지하고 다음 측정값도 기록하도록 했다.'],
    ['Yoon had underlined a reading on the freezer chart. Cell activity in the Phase 0 samples was unusually high.\n\nToday’s readings are just as high. Further cooling would draw on reserve power.',
     'Increase cooling','Hold the temperature','I allocated reserve power to the freezer.','We held the temperature and scheduled another reading.']);
  scene('GOV-ORC-06','sejin',
    ['마을 습격 이후 합동 점검반이 방문을 요청했다. 지부의 현장 판단과 중앙의 자동 분류 기록을 대조하겠다는 것이다.\n\n의무실에서 연락이 왔다. “격리 기록에는 환자 이름도 있습니다. 어디까지 공개할까요?”',
     '구역을 나눠 현장 점검을 허가한다','필요한 자료만 원격으로 공개한다',
     '점검 구역을 지정하고 환자 기록은 열람 대상에서 뺐다.','점검반에 대조용 사본만 보내고 현장 출입은 보류했다.'],
    ['After the village attack, a joint inspection team asked to compare our field decisions with central classifications on site.\n\nThe infirmary called. “The isolation records include patients’ names. What can they see?”',
     'Limit the inspection area','Allow remote review only','I marked off the inspection area and excluded patient records.','I sent copies for comparison and kept the team off site.']);
  scene('C-093','sejin',
    ['윤세진이 남긴 열화상 영상을 다시 봤다. 마네킹에서 열이 잡힌 건 대원이 3미터 안으로 들어간 순간이었다. 0.8초 만에 체온이 37도까지 올랐다.\n\n사람의 형체만 보고도 반응할까?',
     '원격 카메라를 더 설치한다','인형을 들여보낸다',
     '접근하지 않고도 움직임을 볼 수 있게 카메라를 추가했다.','대원들을 물리고 인형에 반응하는지 관찰했다.'],
    ['I replayed Yoon’s thermal footage. The mannequin gave off no heat until a soldier came within three meters. It reached 37°C in 0.8 seconds.\n\nWould a human outline be enough?',
     'Add remote cameras','Send in a dummy','We added cameras to track its movements at a distance.','We withdrew the team to watch how it reacted to a dummy.']);
  scene('C-095','sejin',
    ['채취한 포자를 윤세진의 분석 기록과 대조했다. 하나씩 흩어져 있을 때는 반응이 없다. 밀도가 높아지면 스포어 팬텀이 형성된다.\n\n공기 표본을 더 모을지, 바람을 거슬러 발생원부터 찾을지 정해야 한다.',
     '채취 지점을 늘린다','풍향 기록으로 발생원을 좁힌다',
     '채취 지점을 늘려 포자가 모이는 구간을 찾기로 했다.','풍향이 바뀐 시각과 검출 지점을 대조해 발생원을 좁혔다.'],
    ['We checked the spores against Yoon’s analysis. They are inert in isolation. Above a certain density they form a Spore Phantom.\n\nWe can collect more air samples or trace the wind back to the source.',
     'Expand air sampling','Trace the wind upstream','We expanded sampling to find where the spores collect.','We compared wind shifts with detections to narrow down the source.']);
  scene('C-027','sejin',
    ['의무실에서 근무표와 함께 수면 기록을 보내 왔다. 하루 평균 4시간 12분.\n\n“어제는 같은 대원이 교대 시간을 두 번이나 놓쳤습니다. 오늘도 그대로 근무시킬까요?”',
     '순번을 정해 쉬게 한다','이번 작전까지는 근무를 유지한다',
     '당직 인원을 줄이고 돌아가며 쉴 시간을 확보했다.','작전이 끝날 때까지 근무표를 유지했다. 휴식은 또 미뤄졌다.'],
    ['The infirmary sent the duty roster with the sleep logs. Four hours and twelve minutes a night on average.\n\n“One soldier missed relief twice yesterday. Are we keeping this schedule?”',
     'Rotate the teams off duty','Hold the roster through the operation','We thinned the watch to rotate the teams off duty.','We kept the roster until the operation ended. Rest would have to wait.']);
  scene('C-068','sejin',
    ['연구실에서 표본 용기가 깨졌다. 당직 연구원이 오염 구역을 표시하고 출입을 막았다.\n\n“소독은 끝났습니다. 규정대로 하루 동안 연구실을 닫으면 분석 일정은 이틀 밀립니다.”',
     '규정대로 연구실을 폐쇄한다','해당 구역만 격리하고 계속한다',
     '연구실을 하루 동안 폐쇄하고 분석 일정을 조정했다.','파손 지점만 격리하고 나머지 구역에서 분석을 계속하도록 했다.'],
    ['A sample container broke in the lab. The researcher on duty marked the spill and sealed the entrance.\n\n“Decontamination is complete. Closing for the required day would put analysis two days behind.”',
     'Close the lab as required','Isolate the spill only','I closed the lab for a day and revised the schedule.','We sealed the spill area and continued work in the rest of the lab.']);
  // Old saves can contain an already drawn order. Its subject is the record.
  scene('CE-014','sejin',
    ['[ORACLE] 윤세진 연구원의 관찰 일지 원본과 첨부 자료를 본부로 이송하십시오.\n\n연구실에 남은 원본은 이 한 권뿐이다. 표지 안쪽에는 윤세진이 직접 적어 둔 대원들의 이름이 있다.',
     '원본 이송을 거부한다','일지와 첨부 자료를 보낸다',
     '원본을 지부에 남기고 본부에 이송 거부 사유를 보냈다.','윤세진이 남긴 일지와 첨부 자료를 봉인해 본부로 보냈다.'],
    ['[ORACLE] Transfer Yoon Se-jin’s original observation log and attachments to headquarters.\n\nThis is the lab’s only original. Inside the cover are names written in Yoon’s hand.',
     'Refuse the transfer','Send the log and attachments','I kept the original here and sent headquarters my reasons.','I sealed Yoon’s log and its attachments for transfer to headquarters.'],'oracle');
  scene('C-230','sejin',
    ['연구팀이 윤세진에게서 이어받은 억제제 연구 결과를 보고했다. 동물 실험은 끝났지만 사람에게도 효과가 있을지는 아직 모른다.\n\n“감염 초기인 대원 한 명이 투여를 자원했습니다. 승인하시겠습니까?”',
     '자원자 투여를 승인한다','투여를 보류하고 연구를 계속한다',
     '연구팀에 자원자 투여를 승인한다고 답했다.','대원에게 투여를 보류한다고 알리고 연구팀에 추가 검토를 맡겼다.'],
    ['The team reported on the inhibitor project they took over from Yoon. Animal trials are complete. Its effect on people remains unknown.\n\n“One soldier in early infection has volunteered. Do we have your authorization?”',
     'Authorize the trial','Defer pending further study','I authorized the trial with the volunteer.','I notified the volunteer of the deferral and asked for further review.']);
  scene('CA4-FL-05','sejin',
    ['의무실 당직자에게서 연락이 왔다.\n\n“치료를 기다리는 대원이 네 명입니다. 전부 진정제를 쓰고 나면 한 명분밖에 안 남습니다.”',
     '네 명 모두에게 쓰도록 한다','다른 처치를 우선한다',
     '의무실에서 네 명을 처치했다. 남은 진정제는 한 번 쓸 분량이다.','의무실에 진정제를 아끼고 다른 처치부터 해 달라고 했다.'],
    ['The infirmary called.\n\n“Four soldiers are waiting for treatment. If we give them all sedatives, we’ll have one dose left.”',
     'Treat all four','Use other measures first','All four received treatment. One dose remains.','I asked the infirmary to conserve the sedatives and use other measures first.']);
  scene('A4-SUPPLY-01','haeun',
    ['[ORACLE] 긴급 보급품 투하 완료.\n\n보급반에서 상자 수를 확인했다. “전량을 비축하면 며칠 더 버팁니다. 야간 근무조에 돌릴 몫을 따로 뺄까요?”',
     '전량을 비상용으로 비축해.','야간 근무조에 일부 지급해.',
     '받은 물자는 전부 비상 창고로 보냈다.','근무조에 먼저 나눠 주고 남은 물자를 비축했다.'],
    ['[ORACLE] Emergency drop complete.\n\nSupply finished the count. “We can hold out a few more days if we store everything. Do we set some aside for the night shift?”',
     'Keep it all in reserve.','Issue some to the night shift.','I sent the entire shipment to emergency storage.','We supplied the night shift and stored the rest.']);
  scene('A4-MORALE-01','haeun',
    ['잔류 명단을 들고 온 당직자가 조심스럽게 물었다.\n\n“지휘관님, 여기 남는 대원들 가족은 누가 책임집니까?”\n\n단말에는 본부의 가족 보호와 사후 보상 승인 내역이 떠 있다.',
     '내 이름으로 보장하겠네.','우선 오늘 맡은 일을 끝내세.',
     '가족 보호와 보상 조건을 명시한 문서에 내가 서명했다.','결과를 장담할 수 없었다. 대원들에게 오늘 맡을 임무부터 설명했다.'],
    ['The duty officer brought the roster. “Commander, who will look after the families of those staying behind?”\n\nHeadquarters has approved family protection and compensation.',
     'I’ll sign the guarantee.','Let’s get through today first.','I signed the guarantee of family protection and compensation.','I couldn’t promise an outcome. I went over today’s assignments with the team.']);
  scene('A3-MORALE-01','haeun',
    ['대원들 수면 기록을 올렸더니 본부에서 교대 인력 두 명을 보내겠다고 한다.\n\n인사과에서 물었다. “두 명을 새로 받으시겠습니까? 그 예산으로 지금 있는 대원들의 근무 여건을 개선할 수도 있습니다.”',
     '교대 인력을 받겠네.','기존 대원들 근무 여건부터 개선해.',
     '새로 온 두 명을 야간 교대조에 배치했다.','배정된 예산을 기존 대원들의 근무 여건을 개선하는 데 쓰기로 했다.'],
    ['Headquarters offered two relief staff after seeing our sleep logs.\n\nPersonnel called. “Should we take both? We could use the funds to improve conditions for the current watch instead.”',
     'Send the relief staff.','Improve conditions here first.','I assigned both newcomers to the night rotation.','I put the funds toward better conditions for the current watch.']);
  scene('A4-COMPLY-01','haeun',
    ['[ORACLE] 이탈 징후를 사전에 확인하기 위해 지부 전원의 심층 스캔을 요청합니다.\n\n승인서 맨 아래에 작은 글씨로 적혀 있다. 검사 결과는 중앙에서만 열람할 수 있다. 누구를 어떤 근거로 지목했는지 나는 확인할 수 없다.',
     '전원 스캔을 거부한다','스캔을 승인한다',
     '결과를 확인할 수 없는 검사는 승인할 수 없다고 회신했다.','전원 스캔을 승인했다. 결과는 중앙으로만 전송됐다.'],
    ['[ORACLE] Requesting deep scans of all branch personnel to screen for signs of defection.\n\nThe fine print says only Central can view the results. I won’t know who was flagged or why.',
     'Decline the scan','Authorize the scan','I refused a screening whose findings I could not review.','I approved the scans. The results went only to Central.']);
  scene('GOV-ORC-03','haeun',
    ['마을 습격 현장을 점검하러 온 정부 연락관이 검문소에서 나를 찾았다.\n\n“지휘관님, 그날 현장에 내린 명령은 누구 결재를 받았습니까? 한국 정부의 지휘계통을 따른 겁니까, ORACLE의 지시였습니까?”',
     '정부 비상시설의 지휘 권한을 설명한다','ORACLE 지시에 따랐다고 답한다',
     '연락관에게 정부 비상시설 지휘관의 권한과 책임을 설명했다.','연락관에게 ORACLE의 지시에 따랐다고 답했다.'],
    ['A government liaison investigating the village attack asked for me at the checkpoint.\n\n“Commander, who authorized your orders that day? Did you follow the Korean chain of command or ORACLE?”',
     'Explain government authority','Cite ORACLE’s orders','I explained my authority as commander of a government emergency facility.','I told the liaison we followed ORACLE’s orders.']);
  scene('A3-SUPPLY-03','haeun',
    ['본부에서 보급품과 교대 인력을 함께 보냈다. 당직자가 인수 목록과 근무표를 내 앞에 놓았다.\n\n“초소마다 나눠 보내면 전부 한 번씩은 쉽니다. 다만 지금 가장 급한 곳은 봉쇄선입니다.”',
     '각 초소에 나눠 보내게.','봉쇄선부터 지원해.',
     '보급품을 나누고 각 초소에 교대 인력을 배치했다.','봉쇄선에 인력과 물자를 먼저 보냈다.'],
    ['Headquarters sent supplies and relief staff together. The duty officer laid out both lists.\n\n“We can give each post a break if we split them up. The perimeter needs them most.”',
     'Divide them among the posts.','Reinforce the perimeter first.','We split the supplies and sent relief to each post.','I sent the staff and supplies to the perimeter first.']);
  scene('A3-SUPPLY-01','haeun',
    ['본부에서 정규 보급 외에 추가 물량을 배정했다. 보급반이 수령 일정을 물어 왔다.\n\n“이번에 절반만 받으면 나머지는 필요할 때 신청할 수 있습니다.”',
     '이번에 전부 받게.','절반은 예비로 남겨 둬.','추가 물량을 모두 수령했다.','절반은 필요할 때 신청하기로 했다.'],
    ['Headquarters approved an extra allocation. Supply wants a delivery date.\n\n“If we take half now, we can request the balance later.”',
     'Take it all now.','Keep half in reserve.','We took the full allocation.','I left half on call.']);
  scene('LJC-PROM-07','haeun',
    ['야간 보고를 마치고 내 결재 기록을 다시 읽었다. 프로메테우스가 보낸 자료에는 유독 자주 ‘보류’라고 적었다.\n\n포스터가 그날 무슨 말을 했는지 기억한다. 그 기억이 내 판단에 얼마나 끼어들었는지도 기록해 둬야 할까?',
     '자료를 의심한 이유까지 남긴다','확인한 사실만 적는다',
     '포스터와의 악연이 판단에 영향을 줬을 가능성도 적었다.','대조한 기록과 확인한 사실만 보고서에 남겼다.'],
    ['After the night report I read through my decisions. “Hold” came up again and again beside material from Prometheus.\n\nI remember what Foster said that day. Should I note how much that memory might have affected my judgment?',
     'Include my reasons for doubt','Record the facts alone','I noted how my history with Foster might have affected my judgment.','I kept the report to verified facts.']);
  // The same perimeter order works for an injured or missing tactical commander.
  scene('CH-005-3','doyun',
    [null,null,'경계 당직자에게 식별 정보를 알린다',null,'접선 경위는 밝히지 않고 경계 당직자에게 순찰조가 확인할 식별 정보만 전달했다.'],
    [null,null,'Brief the officer on watch',null,'I kept the meeting private and sent the watch only the identification details our patrols needed.'],'weber');
  scene('CS-013','doyun',
    ['서하은의 전출 이후 분석에 걸리는 시간이 두 배로 늘었다. 경계조가 기다리던 보고서도 교대가 끝나서야 도착했다.\n\n“지휘관님, 다음 순찰도 결과가 올 때까지 기다립니까?”',
     '확인될 때까지 기다리게.','순찰부터 나가게. 결과는 내가 전하지.',
     '분석을 마칠 때까지 순찰을 늦췄다.','순찰을 먼저 내보내고 분석 결과를 직접 전달하기로 했다.'],
    ['Since Seo’s transfer, analysis takes twice as long. The last report reached the watch after relief.\n\n“Commander, should the next patrol wait for the results too?”',
     'Wait for confirmation.','Go ahead. I’ll relay the results.','I delayed the patrol until analysis was complete.','I sent the patrol ahead and took responsibility for relaying the findings.']);
  scene('LJC-REC-05',null,
    ['특재사에서 재조사 요청에 대한 회신이 왔다.\n\n“보내 주신 현장 보고를 강원 동부 작전 재조사 기록에 추가했습니다. 박상훈 중위의 마지막 보고는 앞서 보내 드린 전사본과 일치합니다.”\n\n음성 원본과 부대별 작전일지는 아직 심사 중이다.',
     '회신을 전사본과 함께 보관한다','회신을 정보분석실에도 보낸다',
     '먼저 받은 전사본에 재조사 접수 회신을 첨부했다.','정보분석실에 기존 전사본과 재조사 접수 회신을 함께 보냈다.'],
    ['SDAC replied to my request to reopen the investigation.\n\n“We added your field report to the eastern Gangwon file. Lieutenant Park’s last report matches the transcript we sent earlier.”\n\nThe audio and unit logs are still under review.',
     'File the reply with the transcript','Share the reply with Analysis',
     'I filed the acknowledgment with the earlier transcript.','I sent Analysis the acknowledgment and the earlier transcript.'],'sdac');
  scene('C-277',null,
    ['포스터와 다시 연락이 닿은 뒤, 베버가 지휘하는 작전팀의 기록을 더 찾아봤다.\n\n강원도 수색과는 다른 작전이었다. 포스터는 한국 측 요원 한 명을 미끼로 썼다. 그 요원은 돌아오지 못했다.\n\n사후 보고서에는 ‘전술적 오판’이라고만 적혀 있었다.'],
    ['After getting back in touch with Foster, I went through more of Weber’s team records.\n\nThis was a separate operation from the Gangwon search. Foster used a Korean operative as bait. The operative never returned.\n\nThe report called it a “tactical error.”']);
  scene('C-053',null,
    ['서하은이 복원한 통신에서 작전명 하나를 짚었다.\n\n“COASTAL MIRROR. 베버가 보여 준 문서에 나온 이름이네요. 나머지도 해독하면 어느 쪽에서 먼저 연락했는지 알 수 있을 겁니다.”'],
    ['Seo pointed out a name in the recovered traffic.\n\n“COASTAL MIRROR. That’s the operation in Weber’s file. The rest may tell us who made contact first.”'],'haeun');
  // These orders still apply when more than one post is vacant.
  scene('C-280',['haeun','jaehyuk'],
    ['자동 승인 목록 맨 아래에 아직 결재가 끝나지 않은 안건이 하나 있다. 이 안건부터 수동 결재로 돌릴 수 있다.\n\n다시 내 손으로 결정하면, ORACLE은 권고를 따르지 않은 것으로 기록한다.',
     '지금부터 내가 직접 결재한다','자동 승인을 유지한다',
     '자동 승인을 해제했다. 다음 안건부터는 내 결재를 기다린다.','자동 승인을 그대로 뒀다. 안건이 하나 더 처리됐다.'],
    ['One item in the automatic approval queue is still pending. I can switch back to manual review starting with this one.\n\nORACLE would record the change as noncompliance.',
     'Resume manual review','Keep automatic approval','I disabled automatic approval. The next order will wait for me.','I left automatic approval on. Another order went through.']);
  scene('CE-036','sejin',
    ['윤세진이 남긴 분석표에 없는 무기질 성분이 검출됐다. 남은 표본으로 같은 결과가 나오는지 확인하려면 격리실을 더 써야 한다.\n\n연구팀에 직접 확인을 맡길까, 표본을 봉인해 정식으로 분석을 의뢰할까?',
     '격리실에서 다시 확인해.','표본을 봉인하고 분석을 의뢰해.',
     '연구팀에 격리실을 더 쓰도록 허가했다.','표본을 봉인해 분석 의뢰서와 함께 보냈다.'],
    ['The lab detected a mineral absent from Yoon’s analysis sheet. Repeating the test here would tie up the isolation room.\n\nShould we try again here or send the sealed sample for analysis?',
     'Repeat the test in isolation.','Seal the sample and send it out.','I gave the lab more time in the isolation room.','We sealed the sample and sent it with the request.']);
  scene('C-094',['doyun','sejin'],
    ['사흘 치 정찰 영상을 지도에 겹쳐 봤다. 브루드 드론 편대가 흩어졌다가도 꼭 한 곳으로 돌아간다. 지하 배수로 입구다.\n\n“둥지가 있다면 저 안일 겁니다. 열원을 찾아볼까요, 입구에서 드나드는 놈들을 지켜볼까요?”',
     '상공에서 열원을 찾아봐.','입구가 보이는 곳에 관찰조를 보내.',
     '상공에서 배수로 주변의 열원을 확인하도록 했다.','관찰조에 배수로를 드나드는 개체 수를 기록하라고 했다.'],
    ['Three days of reconnaissance show the Brood Drones returning to the same drain after every flight.\n\n“If there’s a nest, it’s likely inside. Do we check for heat or watch the entrance?”',
     'Scan for heat from the air.','Send observers to watch the drain.','I ordered an aerial thermal scan.','I sent observers to count the drones entering and leaving the drain.']);
  scene('C-177',['sejin','doyun'],
    ['야간 경보와 함께 외벽이 울렸다. 봉쇄선 4구역에서 다급한 무전이 들어왔다.\n\n“최소 세 마리입니다. 지금도 접근하고 있습니다! 차단벽을 가동할까요, 지원 인원을 보내 주시겠습니까?”',
     '전투 인원을 4구역으로 보내.','전력을 차단벽으로 돌려.',
     '전투 인원을 4구역으로 보냈다.','4구역 차단벽에 전력을 공급했다.'],
    ['The outer wall shook as the alarm sounded. A call came in from Sector 4.\n\n“At least three, still closing! Should we power up the barrier or wait for reinforcements?”',
     'Send a team to Sector 4.','Divert power to the barrier.','I sent a team to Sector 4.','We powered up the barrier in Sector 4.']);
  scene('C-178','sejin',
    ['밤사이 습격을 받은 구역에서 서로 다른 흔적이 나왔다.\n\n녹음에는 사람 목소리를 흉내 내는 소리가 남아 있다. 외벽 밑의 점액은 유기물을 녹인다. 두 개체가 각기 다른 방향으로 빠져나갔다.',
     '목소리를 흉내 낸 개체부터 찾아.','점액이 남은 쪽을 추적해.',
     '순찰조에 녹음된 목소리를 들려주고 추적을 맡겼다.','점액이 이어진 쪽으로 수색 범위를 좁혔다.'],
    ['The night attack left two trails.\n\nThe recording caught something mimicking a human voice. Slime under the wall dissolves organic matter. The two creatures went in different directions.',
     'Track the voice mimic first.','Follow the slime trail.','I played the recording for the patrol and sent them after the mimic.','We narrowed the search to the slime trail.']);
  scene('C-271','sejin',
    ['연구팀이 포자 지대에서 채취한 표본을 확인했다. SPEC-004, 시드 스프레더가 퍼뜨린 포자다.\n\n“채취 위치를 다시 확인했습니다. 봉쇄선 안쪽입니다. 지금도 이 근처에 있을 수 있습니다.”',
     '채취 지점부터 수색해.','ORACLE에 분포 분석을 요청해.',
     '채취 지점을 중심으로 수색을 시작했다.','포자가 검출된 위치를 ORACLE에 보내 분석을 요청했다.'],
    ['The laboratory traced the spores to SPEC-004, the Seed Spreader.\n\n“We double-checked the collection site. It’s inside the perimeter. The source could still be nearby.”',
     'Search around the collection site.','Ask ORACLE to map the spread.','We began searching around the collection site.','I sent ORACLE the detection sites for analysis.']);
  scene('C-269','sejin',
    ['윤세진의 연구 일지 마지막 장에 표본 번호와 97%라는 수치가 적혀 있었다. 사람의 DNA와 얼마나 일치하는지 적어 둔 것이다.\n\n그 아래에는 두 번 밑줄이 그어져 있었다. ‘다른 표본으로도 확인할 것.’ ORACLE에 보고하면 연구가 중단될 수도 있다.',
     '연구팀에 따로 확인을 맡긴다','우선 ORACLE에 보고한다',
     '연구팀에 다른 표본으로 같은 결과가 나오는지 확인해 달라고 했다.','아직 한 차례만 확인한 수치임을 밝혀 ORACLE에 보고했다.'],
    ['On the last page of Yoon’s notes, a sample number and a 97% DNA match with humans.\n\nShe had underlined one line twice. “Check against another sample.” ORACLE might stop the work if I report it.',
     'Have the team check privately','Report to ORACLE first','I asked the team to check a second sample.','I reported the figure to ORACLE as a preliminary result.']);
  scene('CR-002','sejin',
    ['의무실에서 약품 재고를 다시 세어 봤다. 평소대로라면 사흘 치다.\n\n“오늘 부상자가 더 들어오면 내일 쓸 약까지 꺼내야 합니다. 보급로는 지금 다닐 만합니까?”',
     '호위를 붙여 약품을 받아 와.','응급 처치에 쓸 약부터 따로 빼 둬.',
     '보급조에 호위를 붙여 약품을 받으러 보냈다.','의무실에서 응급 약품을 따로 확보하고 남은 재고를 나눴다.'],
    ['The infirmary counted three days of medicine at normal usage.\n\n“If more casualties come in today, we’ll be using tomorrow’s stock. Is the supply road passable?”',
     'Send an escort for the supplies.','Reserve emergency supplies first.','I sent an escort with the supply detail.','The infirmary set aside emergency supplies and rationed the rest.']);
  scene('CS-002','doyun',
    ['서하은의 전출에 이의를 제기한 뒤로 단말에는 ‘검토 중’이라는 문구만 떠 있다.\n\n경계조가 올린 근무표를 보니 분석 인력까지 현장에 나가고 있다. 이 표를 첨부하면 지금 지부에 사람이 얼마나 모자라는지 설명할 수 있다.',
     '근무표를 첨부해 다시 요청한다','이미 제출한 사유로 답을 기다린다',
     '근무표에서 겸직 인원을 표시해 이의 신청서에 덧붙였다.','추가 자료는 보내지 않고 내 이름으로 제출한 신청의 결과를 기다렸다.'],
    ['My objection to Seo’s transfer still reads “Under review.”\n\nEven the analysts are covering field shifts. Attaching the roster would show how thinly we’re stretched.',
     'Submit the roster as evidence','Wait for a ruling','I attached the roster, marking everyone on double duty.','I left the objection as filed and waited.']);
  scene('CS-012',['sejin','jaehyuk'],
    ['서하은이 쓰던 분석표를 보니 일정한 간격으로 수치가 치솟는다. 측정 장비에는 이상이 없다.\n\n“연구실의 관찰 기록과 맞춰 보면 원인을 좁힐 수 있습니다. 다만 지금 하던 분석을 멈춰야 합니다.”',
     '연구팀에 대조를 맡겨.','지금 하던 분석부터 끝내.',
     '연구팀에 관찰 기록과 수치가 튄 시각을 대조해 달라고 했다.','지금 진행 중인 분석부터 끝내도록 했다.'],
    ['Readings in Seo’s table spike at regular intervals. The instruments check out.\n\n“The lab could compare the times against its observations. We’d have to put the current analysis on hold.”',
     'Ask the lab to cross-check.','Finish the current analysis first.','I asked the researchers to cross-check their notes.','I told the team to finish the current analysis first.']);
  scene('CT-T01',['doyun','jaehyuk'],
    ['내가 복도에 들어서자 대화가 뚝 끊겼다. 대원들이 경례를 마치기도 전에 서로 눈치를 본다.\n\n당직자가 뒤따라왔다. “지휘관님, 다들 하고 싶은 말이 있는 모양입니다. 제가 먼저 들어 볼까요?”',
     '내가 직접 듣겠네. 전원 소집해.','자네가 먼저 무슨 일인지 알아봐.',
     '대원들을 불러 모았다. 오늘은 내가 먼저 말을 꺼내지 않았다.','당직자에게 각 근무조의 사정을 따로 들어 보라고 했다.'],
    ['The corridor went quiet as I approached. The soldiers exchanged glances as they saluted.\n\nThe duty officer caught up with me. “Commander, they have something to say. Should I hear them out first?”',
     'Call everyone in. I’ll listen.','Find out what’s wrong first.','I called everyone in and let them speak first.','I asked the duty officer to speak to each watch separately.']);
  scene('CT-C01','doyun',
    ['3구역과 5구역에서 동시에 봉쇄선이 갈라졌다. 현장 무전 뒤로 경보음이 끊이지 않는다.\n\n“두 곳을 다 막으려면 기지에 남은 인원까지 필요합니다. 지원이 늦으면 한쪽으로 모여야 합니다.”',
     '가용 인원 전부 투입해.','방어선을 좁히고 인원을 모아.',
     '가용 인원을 두 구역에 나눠 보냈다.','방어선을 좁히고 흩어져 있던 인원을 한곳에 모았다.'],
    ['Breaches in Sectors 3 and 5. Alarms cut through the radio call.\n\n“We need everyone still at base to hold both. Otherwise we have to fall back to one line.”',
     'Send everyone available.','Consolidate on a shorter line.','I split the available teams between the breaches.','I pulled the teams back to a shorter line.']);
  scene('C-267','doyun',
    ['[ORACLE] 권고 이행에 따른 특별 보급품을 발송했습니다.\n\n보급반이 상자를 옮기는 동안 지급 사유를 다시 읽었다. 다음번에 권고를 거부해도 필요한 물자는 제때 올까?',
     '받았다고 알리고 기존 방침을 유지한다','물자만 받고 다음 판단은 유보한다',
     '보급품 수령과 현 방침 유지 계획을 함께 보고했다.','보급반에 수령 확인만 보내도록 했다.'],
    ['[ORACLE] Special supplies dispatched in recognition of compliance.\n\nI read the notice again as the crates went by. Will we get what we need next time if I refuse a recommendation?',
     'Acknowledge and stay the course','Confirm receipt only','I confirmed receipt and our intention to maintain the policy.','I had Supply acknowledge receipt and nothing more.']);
  scene('CN-005','doyun',
    ['ORACLE의 권고를 받아들인 날도, 프로메테우스가 보낸 자료를 더 믿은 날도 있었다.\n\n결재 기록을 한 장씩 넘기다 손이 멈췄다. 양쪽 말을 다 들어 보겠다던 건 내 방침이었나. 아니면 결정을 미뤄 온 건가.',
     '양쪽을 확인하는 게 내 방침이다','아직 확신이 서지 않는다',
     '어느 쪽에서 오든 현장과 대조한 뒤 판단한다. 그렇게 적었다.','아직 어느 쪽을 믿어야 할지 모르겠다고 적었다.'],
    ['Some days I followed ORACLE. Other days I trusted the files Prometheus sent.\n\nI stopped turning the pages. Was hearing both sides a policy or a way of putting off a decision?',
     'I meant to check both sides','I’m still not sure','I wrote that I would test both sides against the field reports.','I admitted I still didn’t know whom to trust.']);
  scene('CT-011',['doyun','sejin','jaehyuk'],
    ['교대 책임자들이 함께 찾아왔다. 잔류 명단에 각자 서명까지 해 왔다.\n\n“지휘관님, 교대 인력이 오든 안 오든 저희는 끝까지 남겠습니다.”',
     '남아 줘서 고맙네.','남을지는 각자 결정하게.',
     '명단을 받아 들고 한 사람씩 눈을 맞췄다.','서명을 다시 받아 오라고 했다. 이번에는 각자 따로.'],
    ['The shift leads came in together, each signature already on the roster.\n\n“Commander, relief or no relief, we’ll stay to the end.”',
     'Thank you for staying.','Let everyone decide individually.','I took the roster and met each person’s eyes.','I asked for individual decisions in private.']);
  scene('C-173','doyun',
    ['봉쇄선 근처에 텐트가 버려져 있었다. 매듭은 그대로인데 줄이 중간에서 잘렸다.\n\n“칼로 끊은 흔적입니다. 짐을 챙길 틈도 없었던 모양입니다.”',
     '남은 물품에서 표본을 채취해.','현장에서 소각해.',
     '수색조가 잘린 줄 양쪽을 따로 담아 보냈다.','수색조가 현장에서 남은 장비를 소각했다.'],
    ['An abandoned tent by the perimeter. The knots were intact, but the line had been cut.\n\n“Knife marks. They didn’t even have time to pack.”',
     'Take samples from the gear.','Burn it on site.','The search team bagged the cut ends separately.','The search team burned the gear on site.']);
  scene('C-138','doyun',
    ['두 대원이 같은 시간에 서로 다른 구역으로 순찰을 나가겠다고 버틴다. 근무표에는 두 사람 모두 같은 구역에 배정돼 있다.',
     '두 사람을 직접 불러 중재한다','순찰조장에게 조정을 맡긴다',
     '두 사람을 불러 서로의 사정을 듣고 구역을 조정했다.','순찰조장에게 배정 경위부터 확인해 달라고 했다.'],
    ['Two patrol members want different sectors for the same shift. The roster puts them together.',
     'Mediate in person','Leave it to the patrol leader','I heard both sides and adjusted the assignment.','I asked the patrol leader to review the assignment.']);
  scene('LJC-REC-02B','doyun',
    ['정보분석실에서 강원 동부 작전의 사후 보고서 사본을 보내 왔다. 박상훈 중위와 분대원들은 교신이 끊긴 뒤로 행방 미확인. 원본 교신은 자료 목록에만 있다.\n\n당시 강도윤이 속했던 팀의 작전일지도 남아 있을까?',
     '다른 팀의 기록도 찾아보게.','우선 이 사본만 보관하지.',
     '정보분석실에 당시 강도윤이 속했던 팀의 자료를 찾아 달라고 했다.','지부에 남은 보고서 사본과 자료 목록을 보관했다.'],
    ['Analysis sent the eastern Gangwon report. Lieutenant Park and his squad were listed as missing after losing contact. The original audio appeared only in the index.\n\nWould there still be a log from Kang’s team?',
     'Look for the other team’s records.','Keep the copy for now.',
     'I asked Analysis to find the records of Kang’s team.','I kept the report and the index.']);
  scene('LJC-REC-03B','doyun',
    ['강도윤이 속했던 팀의 작전일지와 교신 기록 사본을 펼쳤다. 박 중위의 마지막 보고가 들어온 시각, 그 팀은 다른 지점에 있었다.\n\n그날 누가 어디에 있었는지는 알 수 있었다. 박상훈과 분대원들에게 무슨 일이 있었는지는 여전히 알 수 없었다.',
     '정보분석실에 대조를 맡긴다','내 자료함에 보관한다',
     '정보분석실에 두 팀의 기록을 시간순으로 대조해 달라고 했다.','직접 확인한 범위만 적어 사본과 함께 보관했다.'],
    ['I opened the logs and radio record from Kang’s team. They were elsewhere when Lieutenant Park made his last report.\n\nI could place the teams on the map. I still couldn’t tell what had happened to Park and his squad.',
     'Have Analysis compare the logs','Keep the copies in my file',
     'I asked Analysis to align the two timelines.','I filed the copies with a note of what I could verify.']);
  scene('C-227',['sejin','jaehyuk'],
    ['윤세진의 EV-Σ 연구 자료가 외부로 복사되고 있다. 수신처는 확인되지 않는다.\n\n회선을 끊으면 전송을 멈출 수 있다. 연결을 유지한 채 수치를 바꾸면 상대가 이미 받은 자료까지 의심하게 만들 수 있다.',
     '회선을 끊어.','복사되는 자료에 틀린 값을 섞어.',
     '전송 중인 회선을 차단했다.','원본을 보존하고 외부로 넘어가는 사본의 수치를 바꿨다.'],
    ['Yoon’s EV-Σ files are being copied to an unknown recipient.\n\nWe can stop the transfer by cutting the link. Altering the outgoing copy instead might cast doubt on what they already have.',
     'Cut the link.','Alter the outgoing copy.',
     'We disconnected the line.','We preserved the original and altered the outgoing copy.']);
  scene('CS-010','jaehyuk',
    ['서하은이 쓰던 분석표를 인계받은 담당자가 첫 보고를 올렸다.\n\n“한 번 처리하는 데 전보다 두 배쯤 걸립니다. 현장에서 기다리는 항목부터 먼저 보낼까요?”',
     '시간이 걸려도 전부 확인해.','현장에 필요한 내용부터 보내.',
     '시간이 더 걸리더라도 모든 항목을 확인하도록 했다.','현장에서 기다리는 항목부터 보내도록 했다.'],
    ['The analyst taking over Seo’s work sent a first report.\n\n“Each pass takes twice as long. Should I send the items the field teams need first?”',
     'Check every item.','Prioritize the field teams.',
     'I allowed time for a full review.','I asked for the urgent items first.']);
  scene('CS-015','jaehyuk',
    ['서하은이 추적하던 삭제 기록을 확인했다. 며칠째 비어 있던 담당자 칸에 야간 근무조가 이름을 올려 놨다.\n\n“교대할 때마다 한 구간씩 확인하겠습니다.”',
     '맡아 줘서 고맙네.','정규 근무에 지장이 없도록 해.',
     '추적을 이어 가겠다고 나선 근무조에 고맙다고 전했다.','추적 때문에 휴식까지 미루지 않도록 당부했다.'],
    ['The night shift signed up to trace the deletions Seo had been following.\n\n“We can check one interval each shift.”',
     'Thanks for taking this on.','Keep your regular duties first.',
     'I thanked the shift for continuing the inquiry.','I told them to keep their rest periods.']);
  // A single scene can be read with or without a particular member of the group.
  ['CE-042C','CE-042D','CE-042F'].forEach(function(id){
    var files=id!=='CE-042C',park=id==='CE-042F';
    scene(id,['sejin','jaehyuk'],
      ['새벽에 지휘관실 문을 두드리는 소리가 났다. '+(park?'박소영이 백업 단말기를 안고 서 있었다.':'문 앞에 모인 대원들이 백업 단말기를 내밀었다.')+
       '\n\n“'+(files?'서하은 부지휘관의 분석 기록하고 ':'')+'강도윤 전술지휘관의 마지막 작전 일지까지 챙겼습니다. 지금 출발합니까?”',
       '그래. 같이 가자.','아직은 아니다. 대기해.',
       '기록을 챙긴 대원들과 함께 지휘관실을 나섰다.','출발을 미뤘다. 발소리가 복도 끝으로 멀어졌다.'],
      ['A knock at dawn. '+(park?'Park So-young stood at the door holding a backup terminal.':'The team held out a backup terminal.')+
       '\n\n“We have '+(files?'Deputy Commander Seo’s analysis and ':'')+'Kang’s last operations log. Are we leaving now?”',
       'Yes. We go together.','Not yet. Stand by.',
       'I left the office with the team and the records.','I postponed departure. Footsteps faded down the hall.']);
  });
  // Keep the training failure and the night attack connected even if Kang is gone.
  scene('C-181','doyun',
    ['훈련을 마치기 전에 내보낸 신입이 현장에서 이변체와 마주쳤다. 구조조가 둘을 데리고 돌아왔다.\n\n“신입은 경상입니다. 구하러 들어간 대원이 다리를 다쳤습니다. 적어도 2주는 현장에 나갈 수 없습니다.”',
     '투입을 결정한 건 나다.','경위부터 정리해서 보고해.',
     '훈련을 마치기 전에 투입한 책임이 내게 있다고 밝혔다.','구조조에 당시 상황을 시간순으로 정리해 달라고 했다.'],
    ['A recruit I sent out before training was complete encountered a creature. The rescue team came back with two casualties.\n\n“The recruit has minor injuries. The rescuer hurt a leg and will be off field duty for at least two weeks.”',
     'The deployment was my call.','Report what happened first.',
     'I took responsibility for deploying the recruit early.','I asked the rescue team for a timeline.']);
  scene('C-182','doyun',
    ['야간 경보가 울렸다. 낮에 구조조가 철수한 지점에서 500미터도 안 되는 곳이다.\n\n“2구역에서 진동이 잡힙니다. 부상자를 빼면 지원 인원이 모자랍니다. 다른 구역에서도 차출할까요?”',
     '남은 인원을 모두 보내.','현재 방어 위치를 지켜.',
     '가용 인원을 2구역에 투입했다.','각 구역에 현재 방어 위치를 지키게 했다.'],
    ['An alarm sounded less than 500 meters from the rescue site.\n\n“Vibrations in Sector 2. We’re short after the injuries. Should we pull people from the other sectors?”',
     'Send everyone available.','Hold your positions.',
     'I sent the available personnel to Sector 2.','I ordered each sector to hold its position.']);
  scene('HH-01','jaehyuk',
    ['임재혁이 예전에 그려 둔 계통도를 찾았다. 전력, 통신, 서버가 모두 ORACLE 한 곳으로 이어진다.\n\n그 아래에 연필로 적은 메모가 있다. ‘하루만 연결이 끊겨도 우리 손으로 할 수 있는 일이 얼마나 될까?’',
     '독립 설비를 검토한다','본부 방침을 유지한다',
     'ORACLE 연결 없이 가동할 수 있는 설비부터 확인하게 했다.','계통도를 접어 두었다. 설비 운영 방침은 유지하기로 했다.'],
    ['I found an old diagram by Lim. Power, communications, servers. All three lead to ORACLE.\n\nA pencil note at the bottom reads, “What could we run on our own if the link went down for a day?”',
     'Review independent systems','Keep headquarters policy',
     'I asked for a list of systems we could run offline.','I put the diagram away and kept the current policy.']);
  scene('C-302','jaehyuk',
    ['3번, 7번, 12번 카메라가 차례로 꺼졌다. 하나씩 화면이 사라질 때마다 경비실에서 볼 수 없는 구역이 넓어진다.\n\n“누가 끄고 있는 것 같습니다. 접속 기록부터 확인할까요?”',
     '접속 기록을 추적해.','전 구역에 순찰조를 보내.',
     '경비실에 카메라별 접속 기록을 확인하게 했다.','감시가 끊긴 구역부터 순찰조를 배치했다.'],
    ['Cameras 3, 7 and 12 went dark in sequence. With each loss, a larger area dropped out of view.\n\n“Someone may be turning them off. Should we check the access logs?”',
     'Trace the access logs.','Patrol every sector.',
     'I had Security check access to each camera.','I sent patrols to the blind spots first.']);
  // In routine reports only the speaker changes. Never substitute a name in
  // historical files, memorials or the intentional ORACLE defection scenes.
  var dutyPosts=[
    ['haeun','서하은','분석 담당관',/\b(?:Seo Hae[- ]?eun|Seo Ha[- ]?eun|Seo)\b/gi,'the duty analyst',
      'A3-COMPLY-01 GOV-ORC-01 GOV-ORC-04 C-FE013-A C-FE015-A'],
    ['sejin','윤세진','당직 연구원',/\b(?:Dr\.? )?(?:Yoon Se[- ]?jin|Yun Se[- ]?jin|Yoon|Yun)\b/gi,'the duty researcher',
      'C-047 C-091 C-273 C-274 C-140 C-141 C-174 C-327 C-234 C-235 C-243 C-260 C-261 C-265 KC-03 MS-01 MS-02 CB-03 A3-MORALE-02 C-FE009-A'],
    ['sejin','윤세진','의무관',/\b(?:Dr\.? )?(?:Yoon Se[- ]?jin|Yun Se[- ]?jin|Yoon|Yun)\b/gi,'the medical officer',
      'C-156 C-137 C-142 C-181 C-184 C-189'],
    ['doyun','강도윤','순찰조장',/\b(?:Kang Do[- ]?yun|Kang Do[- ]?yoon|Kang)\b/gi,'the patrol leader',
      'C-010 C-030 C-036 C-044 C-045 C-051 C-054 C-055 C-084 C-273 C-274 C-102 C-153 C-134 C-175 C-179 C-180 C-185 C-205 C-207 C-328 C-225 C-228 C-233 C-235 C-243 C-244 C-260 C-262 C-265 C-268 A3-COMPLY-02 MS-02 MS-03 CB-02 A3-SUPPLY-02 A3-INSPECT-02 C-FE002-A C-FE008-A C-FE016-A CR-003 CT-B02'],
    ['jaehyuk','임재혁','기술 당직관',/\b(?:(?:Lim|Im) Jae[- ]?h(?:yeok|yuk)|Lim)\b/gi,'the duty technician',
      'C-032 C-037 C-040 C-052 C-063 C-076 C-077 C-079 C-086 C-136 C-143 C-144 C-150 CT-010 CS-011 C-171 C-172 C-328 C-221 C-222 C-224 C-226 C-234 C-255 C-256 C-258 C-259 LJC-PROM-06 C-261 C-262 C-264 CA4-FL-03 CA4-HZ-04 KC-02 MS-01 GOV-ORC-02 GOV-ORC-05 A3-INSPECT-01 A4-INSPECT-01 C-FE001-B C-FE010-A C-FE012-A C-FE014-A CR-004 CT-O01 CN-004']
  ];
  var reports={};
  dutyPosts.forEach(function(post){
    post[5].split(' ').forEach(function(id){(reports[id]||(reports[id]=[])).push(post)});
  });
  function relief(id,logs,en,msg){
    if(!reports[id]||typeof msg!=='string')return null;
    var text=msg;
    reports[id].forEach(function(post){
      if(!isOfficerAbsent(post[0],logs))return;
      text=en?text.replace(post[3],post[4]):text.split(post[1]).join(post[2]);
    });
    if(text===msg)return null;
    if(en)text=text.replace(/(^|\n)the /g,'$1The ');
    return {msg:text,voice:'jungchul'};
  }
  // The source of the lead and the source of the eventual proof are distinct.
  function recommendation(source,ko,en){
    scene('C-253-'+source,null,
      [ko+'\n\n“포스터, 박소영을 아나?”\n\n“서 부지휘관한테 추천을 부탁한 친구죠. 전출 명령도 나기 전에요.”\n\n“추천 얘긴 꺼내지도 않았는데, 어떻게 알지?”\n\n“저희 쪽 사람이거든요.”',
       '박소영에게 직접 묻는다','모르는 척하고 교신을 살핀다',
       '포스터의 말이 맞는지 박소영에게 직접 묻기로 했다.','박소영에게는 알리지 않고 통신반에 외부 교신 기록을 요청했다.'],
      [en+'\n\n“Foster, do you know Park So-young?”\n\n“She asked Seo for a letter before the transfer orders came through.”\n\n“I didn’t mention a letter. How did you know?”\n\n“She’s one of ours.”',
       'Ask Park in person','Check her contacts quietly',
       'I wanted to hear Park’s side of Foster’s story.','I asked comms for the external traffic logs without alerting Park.'],'foster');
    scene('CS-018-'+source,null,
      [ko+'\n\n“선배, 지부 분석관 자리에 저를 추천해 주실 수 있을까요?”\n\n보낸 사람은 박소영이었다. 날짜를 두 번 확인했다. 서하은의 전출이 결정되기도 전이었다.\n\n답장을 찾았지만 기지 통신망엔 추천서를 보낸 기록이 없었다.',
       '박소영을 불러 날짜부터 묻는다','외부로 보낸 교신부터 살핀다',
       '자리가 빈다는 걸 언제 알았는지 박소영에게 묻기로 했다.','통신반에 추천 의뢰가 들어온 날부터 외부 교신을 대조해 보라고 했다.'],
      [en+'\n\n“Could you recommend me for the analyst position at the branch?”\n\nPark So-young. I checked the date twice. Seo’s transfer hadn’t even been approved.\n\nI looked for a reply. There was no record of the letter going out on the base network.',
       'Ask Park about the date','Check outbound traffic',
       'I decided to ask Park when she learned the position would open up.','I asked comms to start with outbound traffic from the date of the request.']);
  }
  recommendation('relay',
    '박소영이 짚어 준 우회 회선의 기록을 열었다. 서하은에게 온 메일이 한 통 있었다. ‘추천 의뢰’.',
    'Park traced the delay to a second relay. Seo had received a message on that line. “Recommendation request.”');
  recommendation('register',
    '박소영이 찾아낸 빈 접수 번호, 42번. 지휘관 단말로 열어 보니 서하은 앞으로 온 ‘추천 의뢰’였다.',
    'Park found a gap in the public register. I opened no. 42. A recommendation request addressed to Seo.');

  function resolution(source,question,questionEn,watch,watchEn){
    scene('CS-016-'+source,null,
      [question+'\n\n박소영이 고개를 들었다.\n\n“네. 프로메테우스에서 절 보냈어요. ORACLE을 감시하라고요. 추천은 제가 선배한테 부탁했어요.”\n\n“대원들 이름도 넘겼나?”\n\n“아뇨. 이름은 전부 뺐어요. 보고서에 안 적은 게 더 많습니다.”',
       '앞으론 내게 먼저 보고하게.','당분간 열람 범위를 줄이겠네.',
       '분석은 계속하되 다음 보고서는 내게 먼저 가져오라고 했다.','박소영이 볼 수 있는 자료를 당분간 제한했다.'],
      [questionEn+'\n\nPark looked up.\n\n“Yes. Prometheus sent me to find out what ORACLE does here. I asked Seo for the letter myself.”\n\n“Did you give them the crew’s names?”\n\n“No names. There’s far more I left out of my reports.”',
       'Stay on. I read your reports first.','I’m limiting your access.',
       'Park will bring her next report to me first.','I restricted the files Park could read.'],'soyoung');
    scene('CS-017-'+source,null,
      [watch+'\n\n새벽 3시 20분. 박소영이 프로메테우스로 보낸 전문이었다.\n\nCOASTAL MIRROR 자료의 보관 위치 아래에 한 줄이 더 있었다.\n\n“작전 종료 시 기지 인원은 회수 대상에서 제외.”\n\n박소영은 우리가 이걸 읽은 줄 모른다.',
       '박소영을 통해 거짓 정보를 흘린다','권한 회수를 준비하고 철수 명단에서 뺀다',
       '박소영이 열람할 자료에 거짓 정보를 섞도록 했다.','박소영을 철수 명단에서 빼고 조용히 업무 인계를 준비시켰다.'],
      [watchEn+'\n\n03:20. A shortwave message from Park to Prometheus.\n\nBelow the location of the COASTAL MIRROR files, one more line came through.\n\n“Exclude base personnel from extraction at the end of the operation.”\n\nPark doesn’t know we’ve read it.',
       'Feed Park false intelligence','Cut access and leave her behind',
       'I had false intelligence slipped into the files Park would see.','I took Park off the extraction list and ordered a quiet handover.']);
  }
  resolution('witness',
    '“박 분석관, 포스터가 추천을 부탁한 시점까지 알더군. 그쪽에서 자네를 보냈나?”',
    '“Foster knew exactly when you asked Seo for that letter. Did his people send you?”',
    '포스터가 한 말을 통신반에 옮기진 않았다. 누가 누구와 교신했는지만 확인해 달라고 했다.',
    'I kept Foster’s claim to myself. I asked comms for the sender and recipient.');
  resolution('audit',
    '“박 분석관, 이 메일을 보낼 때 이미 서 부지휘관이 떠날 걸 알고 있었나?”',
    '“You sent this before Seo’s transfer was approved. Did you already know her job would open up?”',
    '추천서의 행방을 쫓던 통신반이 단파 교신 한 건을 복원해 왔다.',
    'Comms couldn’t trace the letter itself, but they managed to recover a shortwave message.');
  function key(id,logs){
    logs=logs||[];
    var inquiry=ParkInquiry.sceneKey(id,logs);
    if(inquiry)return inquiry;
    var rule=scenes[id];
    if(!rule)return;
    var actor=rule.actor;
    if(actor&&(Array.isArray(actor)?actor.some(function(k){return isOfficerAbsent(k,logs)}):isOfficerAbsent(actor,logs)))return id;
    if(id==='LJC-REC-05'&&logs.some(function(k){return k==='LOG-LJC-REC-TRANSCRIPT-PRIVATE'||k==='LOG-LJC-REC-TRANSCRIPT-SHARED'}))return id;
    if(id==='C-053'&&logs.indexOf('LOG-080')>=0)return id;
    if(id==='C-277'&&logs.indexOf('LOG-081')>=0)return id;
    if((id==='GOV-ORC-03'||id==='GOV-ORC-06')&&isOfficerAbsent('jaehyuk',logs))return id;
    if((id==='A3-SUPPLY-03'||id==='C-208')&&isOfficerAbsent('doyun',logs))return id;
  }
  function view(id,logs,en,msg){
    var scene=scenes[key(id,logs)];
    if(!scene)return relief(id,logs,en,msg);
    var fields=en?scene.en:scene.ko,copy={voice:scene.voice};
    ['msg','leftLabel','rightLabel'].forEach(function(k,i){if(fields[i])copy[k]=fields[i]});
    return copy;
  }
  function result(sceneKey,dir,en){
    var rule=scenes[sceneKey];
    return rule&&(en?rule.en:rule.ko)[dir==='left'?3:4];
  }
  return {key:key,view:view,result:result};
})();
