// 출동 때 정한 목표와 현장에서 확인한 사실을 구분한다. 보상과 출현 조건은 원본 임무를 따른다.
var FieldOfficers=(function(){
  var dispatch={
    'C-097':{mission:'M-002',left:'silence',right:'takeLive'},
    'C-098':{mission:'M-004',left:'remote',right:'isolate'},
    'C-099':{mission:'M-005',left:'nest',right:'leader'},
    'C-100':{mission:'M-006',left:'source',right:'collect'}
  };
  var orders={
    silence:['제거 지시','Eliminate'],takeLive:['생포 지시','Capture alive'],
    remote:['원거리 무력화 지시','Neutralize remotely'],isolate:['비접촉 격리 지시','Isolate without contact'],
    nest:['둥지 소각 지시','Burn the nest'],leader:['지휘 개체 포획 지시','Capture the leader'],
    source:['발생원 소각 지시','Burn the source'],collect:['채취 후 소각 지시','Collect before burning']
  };
  var routes={
    'M-002':{
      eliminate:['제거 확인','Elimination confirmed'],capture:['생체 표본 인계','Live specimen delivered'],
      analyze:['음성 대조','Voice comparison'],sejin_decoy:['유인 음성 정렬','Decoy alignment']
    },
    'M-004':{
      eliminate:['무력화 · 건물 손상','Neutralized · Building damaged'],capture:['4체 격리','Four contained'],
      oracle:['건물 전체 격리','Building sealed'],jaehyuk_tech:['열원 판독','Thermal scan']
    },
    'M-005':{
      mark:['지휘 개체 위치 기록','Leader located'],retreat:['철수 · 대형 유지','Withdrawal · Formation intact'],
      retreat_data:['상공 자료 확보','Aerial data secured'],haeun_intel:['군체 기록 대조','Swarm records'],
      m5_cover:['지휘 개체 제거 · 군체 분산','Leader down · Swarm dispersed'],m5_retreat_fight:['좌표 확보 후 철수','Withdrawal with coordinates']
    },
    'M-006':{
      retreat:['즉시 철수','Immediate withdrawal'],burn:['소각 후 재확산','Spread after burn'],
      record_retreat:['관측 후 철수','Observation and withdrawal'],timed_survey:['발생원 추정 사진','Possible source photographed'],
      sejin_field:['현장 시료 회수','Field sample recovery']
    }
  };
  var assists={sejin_decoy:'sejin',jaehyuk_tech:'jaehyuk',haeun_intel:'haeun',sejin_field:'sejin'};
  function target(id){return Object.prototype.hasOwnProperty.call(routes,id)}
  function local(en){return function(ko,english){return en?english:ko}}
  function revised(f){
    if(!f.order)return false;
    if(f.id==='M-002')return f.node==='analyze'||(f.node==='eliminate')!==(f.order==='silence');
    if(f.id==='M-004')return f.node==='oracle'||(f.node==='eliminate')!==(f.order==='remote');
    if(f.id==='M-005')return true;
    return f.node!=='burn'||f.order==='collect';
  }
  function heading(f,en){
    var t=local(en),order=orders[f.order];
    if(!order)return '';
    return order[en?1:0]+(revised(f)?t(' · 명령 변경',' · Revised order'):'');
  }
  function outcome(f,en){
    var t=local(en),good=f.rank==='great'||f.rank==='success';
    if(!f.rank)return '';
    switch(f.node){
      case 'analyze':return good?t('음향 기록 보존 · 관측 종료','Audio archived · Observation only'):t('위치 보고 · 관측 종료','Position logged · Observation only');
      case 'sejin_decoy':return good?t('생포 · 음향 기록 보존','Captured · Audio archived'):t('생체 표본 인계','Live specimen delivered');
      case 'jaehyuk_tech':return good?t('4체 격리','Four contained'):t('4체 격리 · 좌측 방 재확인 필요','Four contained · Left room needs review');
      case 'haeun_intel':return good?t('대형 해산 · 원본 보관','Formation broken · Source retained'):t('군체 후퇴 · 원인 미확인','Swarm withdrew · Cause unclear');
      case 'sejin_field':return good?t('시료 확보 · 전원 복귀','Sample secured · All back'):t('시료 상태 미확인 · 전원 복귀','Sample unverified · All back');
    }
    return '';
  }
  function note(f,en,tier){
    var row=routes[f.id][f.node],k=en?1:0;
    if(!row)return '';
    var first=heading(f,en),last=outcome(f,en);
    return f.id+' · '+(first?first+' → ':'')+row[k]+(tier?' ('+tier+')':'')+(last?' · '+last:'');
  }
  function cardCopy(id,en){
    var t=local(en),msg;
    switch(id){
      case 'C-097':msg=t('C-14에서 실종된 요원의 구조 요청이 반복되고 있다. 수색 범위를 숲 안쪽으로 좁혔다.\n\n[현장 보고] 음성 모방형 개체가 의심됩니다. 음성만 듣고 사람이라고 판단하면 안 됩니다. 현장 확인을 위해 작전조 투입을 요청합니다.','The plea for help from the missing C-14 agent keeps repeating. The search area has been narrowed down to the woods.\n\n[Field report] Possible vocal mimic. Do not approach a contact based on voice alone. Requesting a team for visual confirmation.');break;
      case 'C-098':msg=t('2층 건물 안에서 열원 넷이 잡혔다. 모두 34°C 안팎이다.\n\n[연구 기록] 마네킹은 Phase 1에서도 접촉에 반응한다. 비접촉 격리를 검토할 수 있다. 회복 가능성은 확인되지 않았다.','Four heat signatures in a two-story building. All near 34°C.\n\n[Research file] Even in Phase 1 a Mannequin reacts to contact. Remote containment may be possible. Recovery is unconfirmed.');break;
      case 'C-099':msg=t('봉쇄선 남쪽에서 Brood Drone 둥지를 찾았다. 마흔이 넘는 개체가 한꺼번에 방향을 튼다.\n\n[관측 기록] 지휘 개체가 대형을 유지하는 것으로 추정된다.','A Brood Drone nest south of the perimeter. More than forty turn in unison.\n\n[Observation log] A lead organism appears to be holding the formation together.');break;
      case 'C-100':msg=t('안개 속에서 포자 발생원으로 보이는 지점을 찾았다.\n\n[연구 기록] 소각으로 밀도를 낮출 수 있을지는 현장에서 확인해야 한다. 시료를 회수하면 차단제 연구에 쓸 수 있다.','A possible spore source has been located in the fog.\n\n[Research file] Whether a burn reduces density remains untested. A sample could help with research into a blocker.');break;
    }
    return msg?{msg:msg}:null;
  }
  // Later reports keep the C-14 individual separate from new sightings of the species.
  function laterShellCard(id,logs,en){
    if(['C-028','C-031','C-065'].indexOf(id)<0)return null;
    logs=logs||[];
    var t=local(en),killed=logs.indexOf('LOG-M002-ELIMINATED')>=0;
    var captured=!killed&&(logs.indexOf('LOG-M002-CAPTURED')>=0||logs.indexOf('LOG-RES-011')>=0);
    var observed=logs.indexOf('LOG-M002-OBSERVED')>=0,gate=logs.indexOf('LOG-ME01-GANGWON-VOICE')>=0,msg,detail;
    if(!killed&&!captured&&!observed&&!gate)return null;
    if(id==='C-028'){
      msg=t('봉쇄선 북측 감시 장비에 사람 목소리처럼 들리는 음성이 잡혔다.\n\n[음향 분석] 석 달 전 실종된 인접 셀 요원의 목소리와 유사. SPEC-011 계열 발성으로 추정.',
        'Surveillance equipment north of the perimeter has picked up a voice that sounds human.\n\n[Acoustic analysis] Resembles an agent from an adjacent cell who disappeared three months ago. Possible SPEC-011 vocalization.');
      detail=killed?t('C-14에서 박 중위의 보고를 재현한 개체는 제거했다. 북측 음성을 낸 개체는 따로 확인해야 한다.','The C-14 creature that reproduced Park’s report was eliminated. We need to identify the separate source of the northern signal.'):
        captured?t('C-14에서 생포한 개체는 연구팀에 인계했다. 북측에서 잡힌 음성의 발성원은 따로 확인해야 한다.','The live C-14 specimen was delivered to research. The northern voice has a source of its own to identify.'):
        observed?t('C-14에서 관측했던 개체가 북측으로 이동한 것인지는 아직 확인되지 않았다.','We do not yet know whether the creature observed in C-14 has moved north.'):
        t('남측 게이트의 개체는 제압했다. 북측에서 잡힌 음성의 출처를 확인해야 한다.','The south gate creature was subdued. We need to identify the source of the voice to the north.');
    }else if(id==='C-031'){
      msg=t('윤세진이 지난 일주일간의 봉쇄선 관측 결과를 가져왔다.\n\n“SPEC-011이 관측된 범위가 40% 정도 넓어졌어요. 여러 지점에서 포착된 신호를 합쳐서 계산한 수치예요.”',
        'Yoon Se-jin brings the perimeter observations from the past week.\n\n“The area where SPEC-011 was detected has expanded by about 40%. That figure combines signals from several observation points.”');
      detail=killed?t('“C-14에서 제거한 개체는 이번 집계에서 제외했어요. 다른 개체들의 활동 범위를 더 확인해야 해요.”','“These observations exclude the creature eliminated in C-14. We need to track the other specimens’ movements.”'):
        captured?t('“생포한 C-14 개체는 이 이동 자료에 포함하지 않았어요. 외부에서 활동 중인 개체들을 관측한 결과예요.”','“The captive C-14 specimen is excluded. This chart tracks creatures active outside.”'):
        observed?t('“C-14에서 관측했던 개체가 이 신호들을 낸 것인지, 여러 개체인지 확인해 볼게요.”','“I’ll check whether those signals came from the C-14 creature or from several specimens.”'):
        t('“게이트에서 제압한 개체는 이 자료에 포함되지 않았어요. 봉쇄선 다른 지점의 활동을 확인해 볼게요.”','“The gate creature we subdued is excluded. I’ll check activity at the other perimeter sites.”');
    }else{
      msg=t('윤세진이 SPEC-011 발성 분석 자료를 가져왔다.','Yoon Se-jin brings the SPEC-011 voice analysis.');
      detail=killed?t('“C-14 개체는 제거됐으니 남은 현장 기록부터 분석하고 있어요. 그 개체가 말을 반복할 때 일정한 간격으로 나타나는 소리가 있어요.”','“The C-14 specimen was eliminated, so I’m working from the field records. A sound recurs at regular intervals when the creature repeats speech.”'):
        captured?t('“C-14에서 인계받은 개체는 격리 용기 안에서도 목소리를 반복해요. 현장 녹음과 비교하면서 모방할 때 나타나는 고유한 소리를 기록하고 있어요.”','“The C-14 specimen keeps repeating voices inside the case. I’m comparing the behavior with our field records and logging the sounds distinctive to its mimicry.”'):
        observed?t('“C-14에서 확보한 자료를 분석했어요. 반복되는 음성 아래 같은 소리가 남아 있더라고요. 발성 판별의 기준으로 쓸 수 있을 것 같아요.”','“I analyzed the C-14 records. The same sound recurs beneath the repeated voices. We may be able to use it to assess mimicry.”'):
        t('“남측 게이트에서 수신한 음성 자료를 분석했어요. 모방 음성에서 반복되는 발성 특징을 기록하고 있어요.”','“I analyzed the gate recording. I’m cataloguing recurring traits in the mimicked speech.”');
      if(logs.indexOf('LOG-M002-VOICE-MATCH')>=0)detail+='\n\n'+t('“박 중위와 한 일병의 과거 음성 패턴과 일치한 구간은 따로 보관해 뒀어요.”','“I’ve kept the passages matched to Park’s and Han’s historical voice patterns separate.”');
      if(logs.indexOf('LOG-SHELL-FIELD-WARN')>=0)detail+='\n\n'+t('“현장조에 배포했던 음성 모방 경고에도 이 자료를 반영할 수 있어요.”','“We can use this to update the precautions already circulated to the field teams.”');
      else detail+='\n\n'+t('“실제 구조 요청을 오판하지 않도록 다른 자료와 충분히 비교한 뒤 판별 기준을 만들어 볼게요.”','“We’ll compare it with other recordings before building a method, so real distress calls aren’t misclassified.”');
    }
    return {msg:msg+'\n\n'+detail,voice:id==='C-028'?'jungchul':'sejin'};
  }
  function operation(id,node,en){
    var t=local(en);
    switch(node){
      case 'eliminate':return id==='M-002'?t('사격 허가 — 발성 개체를 제거한다','Open fire — Eliminate the source'):undefined;
      case 'capture':return id==='M-002'?t('비접촉 포획 — 생체 표본을 확보한다','Capture alive — Secure the specimen without contact'):undefined;
      case 'analyze':return t('ORACLE에 음성 대조 요청 — 관측 후 철수','Request ORACLE voice comparison — Observe and withdraw');
      case 'sejin_decoy':return t('윤세진의 유인 음성 사용 — 생포 시도','Use Se-jin’s decoy recording — Attempt live capture');
      case 'jaehyuk_tech':return t('임재혁과 원격 스캔 — 열원 확인 후 개별 격리','Scan with Jae-hyeok — Locate and isolate each contact');
      case 'haeun_intel':return t('서하은과 기록 대조 — 군체가 움직인 시점 확인','Check records with Hae-eun — Trace the swarm’s movements');
      case 'sejin_field':return t('윤세진과 시료 회수 — 소각 보류, 현장 반응 확인','Collect with Se-jin — Hold the burn and observe');
    }
  }
  function intro(node,en){
    var t=local(en);
    switch(node){
      case 'analyze':return {title:t('C-14 · 음성 대조','C-14 · Voice comparison'),intro:t('이중철 “방금 들은 음성부터 분리해. ORACLE에 당시 교신 자료와 대조해 달라고 해.”','Lee Jung-cheol “Isolate the voices we just heard. Have ORACLE check them against the old radio records.”')};
      case 'sejin_decoy':return {title:t('C-14 · 유인 음성 정렬','C-14 · Decoy alignment'),intro:t('윤세진 “제 목소리를 먼저 틀게요. 끝나고도 같은 말이 들리면 알려 주세요.”','Yoon Se-jin “I’ll play my voice first. Tell me if you hear the same words after it stops.”')};
      case 'jaehyuk_tech':return {intro:t('임재혁 “화면엔 넷입니다. 복도에서 몇이 보이는지 먼저 말씀해 주십시오.”','Im Jae-hyeok “Four on screen. Tell me how many you can see from the hall.”')};
      case 'haeun_intel':return {controls:{ko:'화면 위 기준에 맞는 기록은 [채증], 나머지는 [폐기]를 누른다. 4.5초가 지나면 자동으로 폐기된다.',en:'Collect records that match the rule above. Discard the rest. A record is discarded after 4.5 seconds.'},title:t('남측 봉쇄선 · 기록 대조','South perimeter · Records'),intro:t('서하은 “보고서에 첨부가 빠졌습니다. 원본은 제가 갖고 있습니다. 현장 기록과 대조해 주십시오.”','Seo Hae-eun “The attachment is missing. I have the original. Check it against the field log.”')};
      case 'sejin_field':return {title:t('포자 지대 · 시료 회수','Spore zone · Sample recovery'),intro:t('윤세진 “저쪽만 형체가 풀려요. 보이세요? 사라지기 전에 한 번만 더 볼게요.”','Yoon Se-jin “See it coming apart over there? Let me get one more look before it goes.”')};
    }
  }
  // 현장반은 관측한 사실을, 지원 간부는 자신이 확인한 범위만 말한다.
  function scene(f,logs,en,tier,present){
    var t=local(en),n=f.node,o=f.order,r=f.rank,boost=!!f.boostedFrom;
    function voice(key,ko,name,altKo,altEn){return (present(key,logs)?t(ko,name):t(altKo,altEn))+' '}
    var team=voice('doyun','강도윤','Kang Do-yun','현장반','Field team');
    var lab=voice('sejin','윤세진','Yoon Se-jin','분석 기록','Analysis log');
    var tech=voice('jaehyuk','임재혁','Im Jae-hyeok','장치 기록','Device log');
    var deputy=voice('haeun','서하은','Seo Hae-eun','대조 기록','Comparison log');
    var cmd=t('이중철 ','Lee Jung-cheol '),line='',topic=routes[f.id][n],end;
    function order(a,first,second,neutral){return cmd+(!o?neutral:o===a?first:second)}
    if(f.id==='M-002'){
      switch(n){
        case 'start':
          line=order('silence',t('“제거한다. 사격은 표적을 확인한 뒤에.”','“We’ll eliminate it. Identify the target before firing.”'),t('“가능하면 생포한다. 전원 거리를 유지해.”','“Capture it alive if we can. Everyone, keep your distance.”'),t('“전원 대기. 표적부터 확인해.”','“Hold here. Identify the target first.”'));
          if(logs.indexOf('LOG-M002-PREP-AUDIO')>=0)line+=t('\n\n원격 음향 센서에 잡힌 발성 지점을 따라 C-14 숲 안쪽으로 들어갔다.','\n\nWe follow the sound source picked up by the remote sensors into the C-14 woods.');
          else if(logs.indexOf('LOG-M002-PREP-VISUAL')>=0)line+=t('\n\n드론으로 확인한 이동 경로를 따라 C-14 숲 안쪽으로 들어갔다.','\n\nWe follow the movement trail mapped by the drone into the C-14 woods.');
          else line+=t('\n\nC-14 숲. 수풀 저편에서 구조 요청이 들려온다.','\n\nC-14 woods. A cry for help comes from beyond the undergrowth.');
          line+=t('\n\n“지휘관님, 여기입니다. 도와주십시오.”\n\n사흘 전 실종된 C-14 요원의 목소리다. 이내 낯익은 목소리가 이어진다.\n\n“대위님, 들리십니까?”\n\n한동혁 일병의 목소리다. 강원 동부 작전 때 박상훈 중위와 함께 실종된 내 부하. 분대원들의 낯익은 목소리가 겹친다.\n\n“대위님, 저희도 여기 있습니다.”\n\n잠시 후 또렷한 보고가 이어진다.\n\n“주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.”\n\n박상훈 중위의 목소리였다. 그날 무전으로 들었던 마지막 정상 보고.\n\n나무 사이로 긴 목과 큰 등껍질이 드러난다.\n',
            '\n\n“Commander, over here. Please help me.”\n\nThe C-14 agent who disappeared three days ago. Then a painfully familiar voice.\n\n“Captain, do you read me?”\n\nPrivate Han Dong-hyeok. One of my men who went missing with Lieutenant Park Sang-hun in eastern Gangwon. Familiar voices from the squad overlap.\n\n“Captain, we’re here too.”\n\nThen one clear report comes through.\n\n“No aberrants detected nearby. Point secured. Over.”\n\nLieutenant Park. The last routine transmission I heard from him that day.\n\nA long neck and a large shell emerge between the trees.\n')+
            team+t('“소리가 전부 저 개체에서 나옵니다.”\n','“All the voices are coming from that creature.”\n')+
            t('\n그날 박 중위의 분대를 습격한 개체가 눈앞에 있다는 생각이 들었다.\n\n','\nI have the terrible feeling I’m looking at the creature that attacked Park’s squad that day.\n\n')+
            cmd+t('“누가 불러도 대답하지 마. 서로 위치부터 확인해.”','“Don’t answer, whoever calls you. Check each other’s positions.”');break;
        case 'eliminate':
          line=t('“포인트 확보 완료. 이상.”\n\n박 중위의 보고가 다시 들려온다. 그날 현장에 도착했을 때 박상훈과 한동혁을 비롯한 분대원들은 사라진 뒤였다.\n\n발성 개체가 몸을 일으킨다. 나는 사격 신호를 보냈다. 총성이 멎고, 목소리도 끊겼다.\n\n','“Point secured. Over.”\n\nPark’s report begins again. By the time I reached the site that day, he, Han and the rest of the squad were gone.\n\nThe creature rises. I give the signal to fire. The shooting stops, and so do the voices.\n\n')+
            team+t('“개체 제거 확인했습니다. 지휘관님, 아시는 목소리였습니까?”\n','“Target down, confirmed. Commander, did you recognize those voices?”\n')+
            cmd+t('“그래. 예전에 실종된 내 부하들이야. 발성 내용도 보고서에 남겨. 우선 복귀 인원부터 확인한다.”\n\n그날 그 분대와 이 개체가 무슨 관계였는지는 확인해야 했다.','“Yes. Men of mine who went missing. Include what it said in the report. First, account for everyone coming back.”\n\nI need to establish what ties this creature to my missing squad.');break;
        case 'capture':
          line=t('격리 장비를 펼치고 개체가 접근하기를 기다린다. 발성 지점을 확인한 현장반이 포획망을 닫는다.\n\n“포인트 확보 완료. 이상.”\n\n격리 상자 안에서 박 중위의 보고가 또 들려온다. 그 사이에 한동혁의 목소리도 섞여 있다.\n\n','We deploy the isolation gear and wait for the creature to approach. The field team confirms the source and closes the capture net.\n\n“Point secured. Over.”\n\nPark’s report comes from inside the case again. Han’s voice is mixed in with it.\n\n')+
            team+t('“격리 완료. 생체 반응 있습니다.”\n','“Containment complete. We have vital signs.”\n')+
            cmd+t('“연구팀에 인계해. 저 개체가 내 부하들 목소리를 어디서 얻었는지도 알아봐야겠다.”\n\n살아 있는 SPEC-011 한 개체를 확보했다. 실종된 분대의 행방은 여전히 확인하지 못했다.','“Hand it over to research. We need to find out how it acquired my men’s voices.”\n\nOne live SPEC-011 is secured. The squad’s whereabouts are still unknown.');break;
        case 'analyze':
          line=t('한동혁의 목소리와 박 중위의 마지막 보고를 분리해 본다. ORACLE에 과거 교신 자료와의 대조를 요청했다.\n\n','We try to isolate Han’s voice and Park’s last report. I ask ORACLE to compare them with the historical radio records.\n\n')+
            (r==='great'?t('[ORACLE: 한동혁 일병 및 박상훈 중위의 음성 패턴 일치. 두 음성의 분리 구간 확보.]\n\n박 중위가 말을 마친 뒤에도 낮은 소리가 남는다. 한 일병의 목소리 아래에도 같은 소리가 깔려 있다. 현장 원음과 분리한 음성을 모두 보관했다.','[ORACLE: Voice patterns match Private Han Dong-hyeok and Lieutenant Park Sang-hun. Both voices isolated.]\n\nA low note remains after Park stops speaking, and the same note lies beneath Han’s voice. I preserve the field recording and both isolated tracks.'):
            r==='success'?t('[ORACLE: 한동혁 일병 및 박상훈 중위의 음성 패턴 일치.]\n\n대조에 성공한 구간과 현장 원음을 보관했다. 당시 교신의 음성 원본에 대한 열람 권한은 별개였다.','[ORACLE: Voice patterns match Private Han Dong-hyeok and Lieutenant Park Sang-hun.]\n\nI preserve the matched passage and the field recording. Access to the historical audio itself remains a separate authorization.'):
            r==='partial'?t('박 중위가 보고를 끝맺던 부분만 겨우 대조할 수 있었다. 한동혁의 목소리는 잡음과 겹쳐 확인되지 않았다. 들었던 내용과 분석 결과를 구분해 적는다.','Only the end of Park’s report can be compared. Noise prevents verification of Han’s voice. I distinguish what I heard from what the analysis established.'):
            t('박 중위와 한동혁의 이름이 떠올랐지만, 잡음 때문에 음성 대조는 실패했다. 현장에서 들은 내용만 내 진술로 남긴다.','Park and Han came to mind, but noise defeats the voice comparison. I can only file my own account of what I heard.'))+
            '\n\n'+cmd+t('“오늘은 관측까지만 한다. 개체 위치 보고하고 철수해.”\n\n그날 실종된 분대와 개체의 관계를 조사할 단서는 얻었다. 개체는 C-14 숲에 남아 있다.','“Observation only today. Report its position and withdraw.”\n\nWe have a lead connecting the voices to the incident. The creature has not been killed or captured.');
          end=t('위치 보고 후 철수','File position and withdraw');break;
        case 'sejin_decoy':
          line=lab+(r==='great'?(boost?t('“제가 넣어 둔 무음 구간 뒤에 개체가 따라 말한 부분이 남았어요. 두 음성을 분리할 수 있어요.”','“The gap I left caught the creature repeating my words. I can separate the voices.”'):
            t('“제 녹음이 끝났는데 같은 말이 한 번 더 나왔어요. 두 음성이 따로 잡혔어요.”','“My recording ended, and then the same words came again. We captured both voices separately.”')):
            r==='success'?t('“유인 음성이 끝난 시점부터 개체의 발성을 구분할 수 있어요.”','“We can distinguish the creature’s voice from the moment the decoy stops.”'):
            r==='partial'?t('“유인에는 반응했는데 두 음성이 겹쳐서 정확히 구분하기가 어려워요.”','“It took the bait, but the two voices overlap too much to separate cleanly.”'):
            t('“유인 음성이 중간에 끊겼어요. 이후 녹음은 다시 확인해야 할 것 같아요.”','“The decoy cut out midway. We’ll need to review the recording that followed.”'))+
            '\n\n'+team+(r==='fail'?t('“예정보다 깊이 들어갔습니다. 격리 완료, 개체는 살아 있습니다.”','“We had to go farther in. Containment complete. The specimen is alive.”'):t('“격리 상자 닫았습니다. 생체 반응 있습니다.”','“Case sealed. We have vital signs.”'))+
            t('\n\n상자 안에서 한동혁의 목소리가 새어 나오고, 박 중위의 보고가 반복된다. 유인 실험의 결과만으로 당시 실종 사건까지 확인할 수는 없었다.\n','\n\nHan’s voice escapes from the case, followed by Park’s repeated report. The decoy test alone cannot establish what happened to the squad.\n')+
            cmd+((r==='great'||r==='success')?t('“개체는 연구팀에 넘겨. 유인 음성과 현장에서 들은 음성을 같이 기록해 둬.”','“Hand it to research. Keep both the decoy and the voices we heard in the field.”'):t('“개체부터 연구팀에 넘겨. 녹음은 확인된 부분까지만 기록해.”','“Hand over the specimen first. Record only the portions of the audio we can establish.”'));
          end=t('생체 표본 인계','Deliver live specimen');break;
      }
    }else if(f.id==='M-004'){
      switch(n){
        case 'start':
          line=order('remote',t('“거리 유지해. 무력화 지시는 그대로다.”','“Keep your distance. The order to neutralize stands.”'),t('“접촉 없이 격리한다. 몇이 보이나?”','“No contact during containment. How many can you see?”'),t('“접촉하지 마. 몇이 보이나?”','“No contact. How many can you see?”'))+
            t('\n\n2층 복도 끝. 사람이 서 있다. 드론이 처음 찍은 자리에서 한 발짝도 움직이지 않았다.\n\n','\n\nSomeone stands at the end of the second-floor hall. They haven’t moved an inch since the first drone image.\n\n')+
            team+t('“하나입니다. 화면엔 34도짜리가 넷인데요.”','“One. The screen shows four at 34 degrees.”');break;
        case 'eliminate':
          line=team+t('“넷 모두 움직임 없습니다. 복도 천장이 내려앉았습니다.”\n','“All four have stopped moving. The ceiling in the hall has come down.”\n')+
            cmd+t('“건물 피해도 같이 올려. 내 지시였다.”','“Include the building damage. It was my order.”');break;
        case 'capture':
          line=team+t('“왼쪽 방에 셋 더 있습니다. 동공이 전부 이쪽을 향합니다.”\n\n복도의 한 개체를 격리하자 방 안의 셋이 동시에 고개를 돌린다. 네 개의 용기에서 차례로 잠금음이 들린다.\n','“Three more in the room on the left. All eyes are on us.”\n\nWhen the one in the hall is contained, three heads turn at once. Four cases click shut in succession.\n')+
            cmd+t('“넷 확인했다. 연구팀에 넘겨.”','“Four accounted for. Hand them to research.”');break;
        case 'oracle':
          line=t('[ORACLE] 2층 복도 1체. 좌측 실내 3체. Phase 1.\n\n건물 외곽을 따라 격리선이 그어진다. 복도 끝의 형체는 아직 제자리에 있다.\n','[ORACLE] One in the second-floor hall. Three in the left room. Phase 1.\n\nThe isolation line closes around the building. The figure at the end of the hall is still there.\n')+
            cmd+t('“건물 전체를 통제한다. 이송할 개체는 없다.”','“Seal the building. No transfers.”');
          end=t('건물 격리 보고','Report building isolation');break;
        case 'jaehyuk_tech':
          line=tech+(r==='great'?(boost?t('“겹친 프레임을 한 장씩 떼어 봤습니다. 마지막 하나는 문 뒤에서 움직입니다.”','“I split the overlapping frames. The last one is moving behind the door.”'):
            t('“복도 하나, 좌측 방 셋. 넷이 움직인 순서까지 찍혔습니다.”','“One in the hall, three on the left. We even have the order they moved in.”')):
            r==='success'?(boost?t('“빈 구간을 직전 영상과 맞춰 봤습니다. 왼쪽 방에 셋입니다.”','“I matched the gap to the previous frame. Three in the left room.”'):t('“열원 넷을 분리했습니다. 왼쪽 방부터 확인해 주십시오.”','“Four distinct signatures. Check the room on the left first.”')):
            t('“복도까지만 읽힙니다. 왼쪽 방은 현장에서 다시 확인해 주십시오.”','“I can only read the hall. Please check the left room on site.”'))+
            '\n\n'+team+t('“복도 하나, 방 안 셋. 네 개체 모두 격리했습니다.”\n','“One in the hall, three in the room. All four contained.”\n')+
            cmd+((r==='great'||r==='success')?t('“화면하고 현장 숫자가 맞는다. 인계해.”','“The two counts agree. Hand them over.”'):t('“넷은 인계해. 좌측 방은 재확인 표시 남겨.”','“Hand over all four. Flag the left room for another scan.”'));
          end=t('4체 격리 보고','Report four contained');break;
      }
    }else if(f.id==='M-005'){
      switch(n){
        case 'start':
          line=order('nest',t('“둥지는 잠깐 보류한다. 저 대형부터 봐.”','“Hold off on the nest. Look at that formation.”'),t('“지휘 개체를 산 채로 데려가려면 먼저 찾아야 한다.”','“If we want the leader alive, we’ll have to find it first.”'),t('“선두가 움직인 시각을 짚어 봐.”','“Check when the first one moved.”'))+
            t('\n\n봉쇄선 남쪽 500m. 마흔이 넘는 Brood Drone이 일제히 방향을 튼다. 맨 뒤 한 줄만 잠깐 늦는다.\n\n','\n\nFive hundred meters south of the perimeter, over forty Brood Drones turn together. The back row is a fraction late.\n\n')+
            team+t('“뒤쪽입니다. 저기서 먼저 신호가 옵니다.”','“There, at the back. That’s where the signal starts.”');break;
        case 'disrupt':
          line=t('대형이 벌어진다. 몇이 무리 바깥으로 떠돈다.\n\n30초 뒤, 흩어졌던 개체들이 제자리로 돌아온다.\n','The formation opens. A few drift away.\n\nThirty seconds later, every stray is back in place.\n')+
            team+t('“같은 순서로 돌아옵니다. 아직 누가 지휘하고 있습니다.”','“Same order as before. Something’s still directing them.”');break;
        case 'hunt':
          line=t('대형 뒤편 폐건물 옥상에 큰 등껍질이 보인다. 길게 뻗은 목이 한 번 떨리자 맨 뒤 한 줄이 방향을 튼다.\n\n','On a rooftop behind the formation, a large shell comes into view. The long neck trembles once. The back row turns.\n\n')+
            team+t('“Shell Talker입니다.”','“Shell Talker.”');break;
        case 'snipe':
          line=t('옥상에서 긴 목이 들린다. 대형에서 열두 개체가 떨어져 나와 우리 쪽으로 몰려온다.\n\n','The long neck rises. Twelve break formation and close on us.\n\n')+
            team+t('“지휘 개체가 아직 움직입니다. 계속할까요?”','“The leader’s still moving. Do we stay?”');break;
        case 'retreat':
          line=team+t('“다시 줄을 맞췄습니다. 전원 봉쇄선 안쪽입니다.”\n','“They’re back in formation. All our people are inside the perimeter.”\n')+
            cmd+t('“철수로 보고해. 남쪽은 아직 비지 않았다.”','“Report a withdrawal. The south is still occupied.”');
          end=t('철수 보고','Report withdrawal');break;
        case 'mark':
          line=t('폐건물 옥상에 표시를 남긴다. 마지막 줄이 방향을 바꾸는 시각과 지휘 신호가 겹친다.\n\n','I mark the rooftop. The last row turns just as the command signal comes through.\n\n')+
            cmd+t('“위치는 확인했다. 오늘은 여기까지다.”','“Position confirmed. That’s enough for today.”');break;
        case 'retreat_data':
          line=t('ORACLE 영상이 도착했다. 옥상의 개체가 움직일 때마다 무리의 뒤쪽부터 흐트러진다.\n\n','The ORACLE footage comes in. Each time the figure on the roof moves, the back rows shift first.\n\n')+
            cmd+t('“상공 영상과 좌표를 같이 보내. 전원 철수한다.”','“Send the footage with the coordinates. Everyone back.”');break;
        case 'm5_cover':
          line=team+t('“지휘 개체 움직임 멎었습니다. …다섯 초. 이제 흩어집니다.”\n\n','“The leader’s stopped moving. …Five seconds. They’re scattering now.”\n\n')+
            t('[72시간 뒤 관측 기록] 남측에서는 더 잡히지 않았다. 동쪽과 서쪽에서 작은 무리가 새로 포착됐다.','[Observation log, 72 hours later] No further sightings in the south. Small groups appeared to the east and west.');break;
        case 'm5_retreat_fight':
          line=team+t('“옥상 좌표는 남겼습니다. 드론들은 다시 모이고 있습니다.”\n','“I have the rooftop coordinates. The drones are regrouping.”\n')+
            cmd+t('“인원 확인하고 복귀해. 다시 모인 시각까지 적어 둬.”','“Count everyone and come back. Log the time they regrouped.”');break;
        case 'haeun_intel':
          line=deputy+(r==='great'?(boost?t('“빠진 페이지를 찾았습니다. 마지막 줄이 돌아선 시각까지 원본과 일치합니다.”','“I found the missing page. Even the time the rear line turned matches the original.”'):
            t('“원본에 세 번의 방향 전환이 있습니다. 현장 기록과 세 번 다 맞습니다.”','“The original shows three turns. All three match the field log.”')):
            r==='success'?(boost?t('“누락된 시각은 제가 갖고 있던 사본에서 확인했습니다. 대형이 바뀐 순간입니다.”','“I recovered the missing time from my copy. That’s when the formation changed.”'):t('“원본에서 대형이 바뀐 시각을 확인했습니다.”','“The original confirms when they changed formation.”')):
            t('“첨부가 빠진 건 확인했습니다. 어느 기록이 현장과 맞는지는 확인하지 못했습니다.”','“The attachment is missing. I couldn’t verify which entry matches the field report.”'))+
            '\n\n'+team+((r==='great'||r==='success')?t('“마지막 줄부터 풀립니다. 남측 대형 해산 확인했습니다.”','“The back row’s peeling away. The southern formation has broken up.”'):t('“무리가 물러납니다. 왜 돌아섰는지는 여기서도 모르겠습니다.”','“They’re pulling back. We can’t see what turned them either.”'))+
            '\n'+cmd+t('“본 것까지만 적어. 원본은 내가 확인한다.”','“Write down what you saw. I’ll check the original.”');
          end=t('남측 관측 기록 제출','File the southern watch log');break;
      }
    }else if(f.id==='M-006'){
      var count=team+t('“인원 맞습니다. 제가 마지막입니다.”','“All accounted for. I’m the last one out.”');
      switch(n){
        case 'start':
          line=order('source',t('“발생원을 찾으면 소각한다. 시야는?”','“Burn the source once we find it. Visibility?”'),t('“소각 전에 시료부터 챙긴다. 시야는?”','“Sample first, then the burn. Visibility?”'),t('“시야는?”','“Visibility?”'))+
            '\n'+team+t('“30미터도 안 됩니다. 잠깐, 앞에 한 명 있습니다.”\n\n안개 속에서 사람이 걸어온다. 발밑에 쌓인 포자가 내 발자국에만 푹 팬다.','“Under thirty meters. Wait. One person ahead.”\n\nSomeone walks toward us through the fog. The only prints in the dust are mine.');break;
        case 'light':
          line=t('조명에 닿은 형체가 풀린다. 3초 뒤, 훨씬 가까운 곳에서 다시 모인다. 이번에는 둘이다.\n\n','The figure dissolves in the light. Three seconds later, much closer, it gathers again. This time there are two.\n\n')+
            team+t('“우리 쪽은 같은 인원입니다. 앞에 보이는 둘은 어느 조에도 없습니다.”','“Our count hasn’t changed. Neither of those two is on the roster.”');break;
        case 'retreat':
          line=t('우리가 물러서자 형체도 걸음을 멈춘다. 안개 밖에서 이름을 하나씩 부른다.\n\n','We step back. The figure stops. Outside the fog I call each name.\n\n')+count+
            '\n'+cmd+t('“시료 없이 철수한 건 내 판단이다.”','“Leaving without a sample was my call.”');break;
        case 'burn':
          line=t('형체가 사라진 자리에 새 안개가 밀려든다. 철수 명령을 내린다.\n\n','Fresh fog rolls into the space where the figure stood. I call everyone back.\n\n')+count+
            t('\n\n[귀환 후] 필터 잔류량은 기준치의 네 배. 위성 관측에서 소각 구역의 포자 밀도가 30% 늘었다.\n','\n\n[After return] Filter residue is four times the limit. Satellite readings show a 30% rise in spore density over the burn site.\n')+
            cmd+t('“증가 수치도 올려. 내가 소각을 지시했다.”','“Include the increase. I gave the order to burn.”');break;
        case 'record_retreat':
          line=t('빛에 닿아 흩어졌다가 다시 모이는 데 3초. 영상을 멈추면 사람 둘이 서 있다.\n\n','Three seconds from scattering to reforming. Freeze the footage and two people stand there.\n\n')+count+
            '\n'+cmd+t('“영상만 넘긴다. 저 둘은 인원표에서 빼.”','“Send the footage. Leave those two off the roster.”');break;
        case 'timed_survey':
          line=t('남은 시간 12분. 세 미터쯤 되는 구조물 위로 구름이 피어오른다. ORACLE이 사진에 SPEC-004 추정 표시를 붙인다.\n\n','Twelve minutes left. A cloud rises above a three-meter structure. ORACLE tags the photograph as a possible SPEC-004.\n\n')+
            cmd+t('“사진이면 됐다. 돌아간다.”\n','“The photo is enough. We’re leaving.”\n')+count;end=t('발생원 추정 사진 제출','Submit possible source photograph');break;
        case 'sejin_field':
          line=cmd+t('“소각은 보류한다. 시료는?”\n','“Hold the burn. How’s the sample?”\n')+
            lab+(r==='great'?(boost?t('“용기를 닫기 직전에 한 번 더 봤어요. 형체가 풀리는 순간도 찍혔어요.”','“I took one last look before the case closed. We caught the instant the figure came apart.”'):
            t('“시료도 있고, 형체가 풀리는 장면도 있어요. 여기요. 이 구간에서만 모이지 않아요.”','“We have the sample and the footage. See? This is the only spot where it won’t gather.”')):
            r==='success'?(boost?t('“끝에 남은 건 제가 받았어요. 이만하면 판독할 수 있어요.”','“I caught the last of it. There’s enough to read.”'):t('“시료는 챙겼어요. 형체가 흩어진 건 여기서만 확인했어요.”','“I have the sample. I only saw the figure break up here.”')):
            t('“용기 안에 남은 걸로는 판독하기 어려워요. 형체가 잠깐 풀린 것만 봤어요.”','“There’s too little left in the case for a reading. I only saw the figure come apart for a moment.”'))+
            '\n\n'+cmd+t('“거기까지. 안개 밖에서 다시 센다.”\n','“That’s enough. Count again outside the fog.”\n')+count;
          end=t('복귀 인원 확인 · 회수 보고','File headcount and recovery report');break;
      }
    }
    // 구버전의 정산 등급이 누락된 경우에는 임무 자체의 확정 결과만 보여 준다.
    if(!r&&(assists[n]||n==='analyze')){
      line={
        analyze:t('박 중위의 마지막 보고와 한동혁의 목소리처럼 들린 내용을 기록했다. 음향 대조 결과가 남아 있지 않아 이름은 확인 보류. 개체의 위치를 보고하고 철수한다.','We logged what sounded like Park’s last report and Han’s voice. No comparison result is on file. We report the creature’s position and withdraw.'),
        sejin_decoy:t('격리 상자에서 박 중위의 보고와 한동혁의 목소리가 반복된다. 유인 음성 대조 결과가 남아 있지 않다. 생체 반응을 확인한 SPEC-011 한 개체를 연구팀에 인계한다.','Park’s report and Han’s voice repeat from the case. No decoy comparison result is on file. One live SPEC-011 with confirmed vital signs goes to research.'),
        jaehyuk_tech:t('복도 하나, 왼쪽 방 셋. 현장반이 네 개체의 격리를 확인했다.','One in the hall and three on the left. All four contained.'),
        haeun_intel:t('남측 봉쇄선에서 군체가 물러났다. 현장 관측 기록을 제출한다.','The swarm withdrew from the south perimeter. Field observations filed.'),
        sejin_field:t('안개 밖에서 복귀 인원을 확인했다. 현장 관측 기록을 제출한다.','Headcount complete outside the fog. Field observations filed.')
      }[n];
    }
    if(!line)return null;
    // 이미 정산된 예전 체크포인트에서는 현재 부재인 간부의 이름을 재호출하지 않는다.
    if(r&&assists[n]&&!present(assists[n],logs))line=t('[현장 기록 발췌]\n','[Field log extract]\n')+line;
    if(topic){
      var head=heading(f,en);
      if(r)head+=(head?'\n':'')+'['+topic[en?1:0]+' · '+tier+']';
      if(head)line=head+'\n\n'+line;
    }
    return {nodeId:n,text:line,endLabel:end?'[ '+end+' ]':undefined};
  }
  function signalDialogue(logs,en){
    if(logs.indexOf('LOG-M002-VOICES')<0)return null;
    var t=local(en),matched=logs.indexOf('LOG-M002-VOICE-MATCH')>=0,captured=logs.indexOf('LOG-M002-CAPTURED')>=0;
    return [
      t('지휘관님, C-14에서 확보한 음성 자료를 다시 확인했어요.','Commander, I reviewed the voice recordings from C-14 again.'),
      matched?t('ORACLE 대조 결과, 박상훈 중위와 한동혁 일병의 음성 패턴이 각각 일치했어요.','ORACLE matched the voice patterns to two people: Lieutenant Park and Private Han.'):
        captured?t('유인용 제 목소리와 개체가 따라 한 목소리는 구분했어요. 박 중위와 한 일병의 목소리는 당시 자료와 따로 대조해야 해요.','I separated my lure recording from the creature’s voice. Park and Han’s voices still need comparison with the old records.'):
          t('지휘관님이 알아들으신 음성은 기록에 남아 있어요. 당시 자료와 대조할 수 있도록 구분해 놨어요.','I kept the voices you recognized separate on the record, so they can be compared with the old material.'),
      t('다만 목소리가 남아 있다는 것만으로 그날 무슨 일이 있었는지 알 수는 없어요.','The voices alone can’t tell us what happened to them that day.'),
      t('그래도 개체 특유의 발성 특징은 분리했어요. 다른 현장에서 구조 요청을 받을 때도 이 자료를 참고할 수 있겠어요.','We did isolate some traits of the creature’s voice. Those may help us assess distress calls at other sites.')
    ];
  }
  function voiceMatchLog(f){
    return f&&f.id==='M-002'&&f.node==='analyze'&&(f.rank==='great'||f.rank==='success')?'LOG-M002-VOICE-MATCH':null;
  }
  // The disposition of the live encounter and the quality of its evidence travel with the saved card.
  function shellFollow(f,en,tier){
    if(!f||!f.gangwonEncounter)return null;
    var t=local(en),n=f.node,r=f.rank,good=r==='great'||r==='success',detail;
    if(f.id==='M-002'){
      switch(n){
        case 'eliminate':
          detail=t('현장팀이 그 큰 개체의 제거를 확인했다. 보고서에 박상훈 중위와 한동혁 일병의 목소리를 들었다고 적었다.\n\n그날 이후 단 한 번도 찾지 못했던 분대의 흔적을 여기서 들을 줄은 몰랐다.',
            'The field team confirmed the kill of the large specimen. I put Park’s and Han’s voices in my report.\n\nI hadn’t expected to hear any trace of the squad again, after all this time.');break;
        case 'capture':
          detail=t('생포한 개체를 연구팀에 인계했다. 격리 상자에서도 박 중위의 보고가 반복됐다.\n\n저 개체가 어디서 분대원들의 발성을 얻었는지 조사할 단서가 생겼다.',
            'Research has the live specimen. Park’s report kept repeating even inside the case.\n\nWe finally have something to investigate: where it acquired the voices of my squad.');break;
        case 'analyze':
          detail=r==='great'?t('박 중위와 한동혁의 음성을 각각 분리한 기록과 ORACLE의 대조 결과를 확보했다. 그 목소리들을 가진 개체는 아직 C-14에 있다.',
            'We have isolated recordings of Park and Han, along with ORACLE’s comparison. The creature carrying those voices is still in C-14.'):
            good?t('ORACLE 대조 결과 두 사람의 음성 패턴이 일치했다. 일부 구간을 분리했지만 개체를 생포하거나 제거하지는 못했다.',
            'ORACLE found a pattern match for both men. We isolated some of the audio, and the creature remains in the woods.'):
            r==='partial'?t('박 중위의 보고로 들린 구간 일부만 대조했다. 한동혁의 음성은 확인되지 않았다. C-14에서 관측한 위치와 내 진술이 이번에 확보한 자료다.',
            'We could compare only part of the sound I recognized as Park’s report. Han’s voice remains unverified. The material we have is our observed location and my statement.'):
            t('두 사람의 목소리라고 생각했다. 하지만 음성 대조에서는 확인하지 못했다. C-14 관측 위치와 내가 들은 내용을 기록에 남겼다.',
            'I thought I heard both men. The voice analysis couldn’t establish that. I recorded the position in C-14 and my account of what I heard.');break;
        case 'sejin_decoy':
          detail=(good?t('생포한 SPEC-011의 발성과 유인용 녹음을 분리한 자료를 확보했다. 박 중위와 한동혁의 목소리는 당시 교신 자료와 별도로 대조해야 한다.',
            'We have separate tracks for the captured SPEC-011 and the decoy. Park’s and Han’s voices still need comparison with the historical records.'):
            t('개체는 생포했지만 유인 음성과 모방 음성이 깨끗하게 분리되지 않았다. 박 중위와 한동혁의 목소리를 들었다는 진술은 개체 인수 기록과 구분해 남겼다.',
            'We captured the creature, though the decoy and mimic could not be separated cleanly. I filed my account of hearing Park and Han separately from the specimen receipt.'));break;
      }
    }else if(f.id==='M-E01'){
      switch(n){
        case 'suppress':detail=t('게이트 앞 개체를 제거했다. 무전 중 박 중위의 보고로 들린 구절을 적었다. 당시 공격 개체의 행방과 연결할 자료가 더 필요하다.',
          'The gate target was killed. I noted the fragment that sounded like Park’s report. More evidence is needed to connect it to the creature from the old incident.');break;
        case 'contain':detail=t('근무조는 무사히 복귀했다. 잡음을 틀기 전에 박 중위의 보고처럼 들린 구절이 있었다. 그 부분과 현장반의 포위 기록을 따로 보관했다.',
          'The watch returned unharmed. Before we played the masking noise, I heard what sounded like part of Park’s report. I filed that account separately from the containment report.');break;
        case 'analyze':detail=t('게이트 음향 대조표와 원거리 제압 보고가 왔다. 박 중위의 보고로 들렸던 구절은 당시 교신 기록과 유사하다고 표시돼 있다. 과거 공격 개체의 식별 자료는 없었다.',
          'The gate comparison table and remote suppression report have arrived. The fragment that sounded like Park’s report is marked as resembling the historical radio record. The old attacker remains unidentified.');break;
      }
    }
    if(!detail)return null;
    return {
      msg:t('[현장 보고 · 강원 동부 실종 사건]','[Field report · Eastern Gangwon disappearances]')+(tier?'\n'+tier:'')+'\n\n'+detail+'\n\n'+
        t('현장조에는 음성에 응답하지 말라고 지시했다. 이제 실종 사건의 단서도 조사할까?',
          'The teams have been told not to answer unseen voices. Do I pursue the lead from the old operation?'),
      leftLabel:t('강원 동부 기록을 대조한다','Review the Gangwon records'),
      rightLabel:t('음성 모방 경고만 공유한다','Share the mimicry warning'),
      leftLog:'LOG-SHELL-REVIEW-REQUEST',
      rightLog:'LOG-SHELL-FIELD-WARN',
      leftResultMsg:t('정보분석실에 현재 현장 보고와 강원 동부 작전 당시의 열람 가능한 자료를 대조하도록 지시했다.','I ordered intelligence analysis to compare our field report with the accessible eastern Gangwon records.'),
      rightResultMsg:t('실종자 이름과 개인 진술은 제외하고 음성 모방에 대한 경계 절차를 현장조에 전달했다.','I circulated the voice-mimicry precautions to the field teams, omitting the names and my personal account.')
    };
  }

  // 후속 카드는 저장된 현장 기록만 사용한다. 지원 간부의 새 교신을 만들어 내지 않는다.
  function follow(f,en,tier){
    var t=local(en),k=en?1:0,row=routes[f.id][f.node],great=f.rank==='great',good=great||f.rank==='success';
    var detail,left,right;
    if(!row)return null;
    switch(f.node){
      case 'analyze':
        detail=great?t('박상훈의 말이 끝난 자리에 낮은 소리가 남았다. 현장조가 이 차이를 들을 수 있을까.','A low note lingers after Park’s last word. Could the field teams pick it out?'):
          good?t('“포인트 확보 완료.” 그 한마디를 현장조가 알아두면, 누가 불러도 잠깐 멈출 수 있다.','“Point secured.” If the teams know that line, they might pause before answering.'):
          f.rank==='partial'?t('끝소리만 일치한다. 어디까지 들었는지 표시해 두었다.','Only the last syllable matches. I marked the point where we lost it.'):
          t('확인하지 못한 이름은 보고서에서 뺐다. 현장조에 보낼 수 있는 건 음성 모방 경고뿐이다.','I crossed out the unverified names. All we can send is a warning about mimicry.');
        left=good?t('녹음을 현장조에 공유','Share audio with field teams'):t('모방 경고만 공유','Share warning only');
        right=t('분석실에만 남긴다','Keep in analysis');break;
      case 'sejin_decoy':
        detail=great?t('상자 번호 옆에 두 녹음이 나란히 붙었다. 사람 목소리가 끝난 뒤에도 다음 문장이 시작된다.','Two tracks sit beside the case number. The next sentence begins after the human voice stops.'):
          good?t('생체 표본은 이미 인계했다. 현장조에 보낼 녹음에는 유인 음성이 끝난 자리를 표시했다.','The live specimen is with research. I marked where the decoy voice stops on the field copy.'):
          t('생체 표본 인수증은 왔다. 유인 음성이 끊긴 시각만 따로 적었다. 다음 조가 같은 실수를 할 수 있다.','The receipt confirms a live specimen. I noted when the decoy cut out. The next team could make the same mistake.');
        left=good?t('구별 지점을 공유','Share the voice markers'):t('유인 중단 경위 공유','Share the interruption');
        right=t('분석실에서 재검토','Review in analysis');break;
      case 'jaehyuk_tech':
        detail=great?t('네 개체가 움직인 순서를 도면에 옮겼다. 문 하나를 사이에 두고 현장에서 보인 건 하나였다.','I plotted all four movements. From the hall, with a single door in the way, we could see only one.'):
          good?t('복도 하나, 왼쪽 방 셋. 인계서의 숫자와 판독값이 맞아떨어진다.','One in the hall, three on the left. The transfer sheet matches the scan.'):
          t('인계서에는 넷. 열상 지도엔 왼쪽 방이 비었다. 다음 조가 빈방으로 읽지 않게 표시했다.','Four on the transfer sheet. A blank room on the scan. I flagged it so nobody mistakes blank for empty.');
        left=good?t('열상 지도를 현장에 공유','Share the scan'):t('사각 위치를 현장에 공유','Share blind spots');
        right=t('감시조에만 전달','Send to watch only');break;
      case 'haeun_intel':
        detail=great?t('방향이 바뀐 시각마다 원본에 줄을 그었다. 정식 보고서에는 그 페이지가 없다. 빠진 이유는 아직 모른다.','I marked each turn on the original. That page is missing from the official report. We still don’t know why.'):
          good?t('원본과 현장 기록이 한 시각에서 만난다. 다음 보고 때 누가 두 장을 나란히 볼 수 있을까.','The original and our log agree on one time. Who gets to see both pages at the next briefing?'):
          t('남쪽에서 무리가 물러난 건 확인했다. 원인을 적을 칸에 첨부 누락 사실만 남겼다.','We saw the swarm pull back. Under cause, I could only note the missing attachment.');
        left=t('독립 조사팀에 넘긴다','Send for independent review');
        right=t('ORACLE에 등록한다','File with ORACLE');break;
      case 'sejin_field':
        detail=great?t('복귀 명단 마지막 칸을 채웠다. 시료와 영상에는 형체가 풀린 순간이 함께 남았다.','The last name is checked off. The sample and the footage both captured the moment the figure came apart.'):
          good?t('전원 돌아왔다. 시료를 어디에 둘지 결정하면 오늘 회수 보고를 닫을 수 있다.','Everyone is back. One detail left for the report. Where do we keep the sample?'):
          t('전원 돌아왔다. 회수 용기에는 잔여물만 남았다. 판독할 수 있는지는 아직 모른다.','Everyone is back. Only residue remains in the case. We don’t know if it can be read.');
        left=good?t('현장 격리 보관','Keep in field isolation'):t('용기를 격리 보관','Isolate the case');
        right=good?t('연구실 우선 이송','Send to the lab first'):t('잔여물 판독 의뢰','Send residue to lab');break;
      default:return null;
    }
    var head=heading(f,en);
    return {msg:t('[현장 후속 카드]','[Field Follow-Up]')+(head?' '+head:'')+'\n\n'+row[k]+' · '+tier+'\n\n'+detail,leftLabel:left,rightLabel:right};
  }

  // M-005 전용. 공용 분류의 세 묶음, 묶음당 채증 5건과 폐기 4건, 추첨·제한시간은 그대로 둔다.
  function evidence(){
    function file(ko,en,reason,why,items){
      return {briefKo:ko,briefEn:en,items:items.map(function(x){
        return {ko:x[0],en:x[1],rel:!!x[2],whyKo:x[2]?reason:'대조 대상 외',whyEn:x[2]?why:'outside the brief'};
      })};
    }
    return [
      file('군체가 대형을 바꾸는 장면만 채증하십시오.','Collect only changes in swarm formation.','대형 변화','formation change',[
        ['뒤쪽 두 줄 합류','Back rows merge',1],['교대조 출발','Shift departs'],['선두 무리 방향 전환','Front group turns',1],
        ['남측 카메라 점검','South camera check'],['왼쪽 무리 이탈','Left group breaks away',1],['구름 이동','Clouds drift'],
        ['대열 간격 좁아짐','Rows close ranks',1],['정찰조 복귀','Patrol returns'],['흩어진 개체 재합류','Strays rejoin formation',1]
      ]),
      file('두 기록의 시각이 어긋난 항목만 채증하십시오.','Collect entries with mismatched times only.','기록 시각 불일치','times differ',[
        ['선두 회전 14:02 / 14:12','Turn 14:02 / 14:12',1],['정지 14:03 / 14:03','Stop 14:03 / 14:03'],['분리 14:04 / 14:05','Split 14:04 / 14:05',1],
        ['집결 14:06 / 14:06','Gather 14:06 / 14:06'],['남하 14:08 / 14:18','South 14:08 / 14:18',1],['관측 14:09 / 14:09','Watch 14:09 / 14:09'],
        ['이탈 14:10 / 14:01','Break 14:10 / 14:01',1],['복귀 14:12 / 14:12','Return 14:12 / 14:12'],['선회 14:13 / 14:31','Circle 14:13 / 14:31',1]
      ]),
      file('남측 봉쇄선에서 온 기록만 채증하십시오.','Collect records from the south perimeter only.','남측 관측 자료','southern observation',[
        ['남측 봉쇄선 · 열상','South · Thermal image',1],['동측 봉쇄선 · 영상','East · Footage'],['남측 봉쇄선 · 점호','South · Roll call',1],
        ['서측 봉쇄선 · 점호','West · Roll call'],['남측 봉쇄선 · 대형도','South · Formation chart',1],['북측 봉쇄선 · 열상','North · Thermal image'],
        ['남측 봉쇄선 · 상공 사진','South · Aerial photo',1],['동측 봉쇄선 · 대형도','East · Formation chart'],['남측 봉쇄선 · 교신','South · Radio log',1]
      ])
    ];
  }
  return {dispatch:dispatch,target:target,assists:assists,operation:operation,intro:intro,scene:scene,follow:follow,shellFollow:shellFollow,voiceMatchLog:voiceMatchLog,signalDialogue:signalDialogue,note:note,cardCopy:cardCopy,laterShellCard:laterShellCard,evidence:evidence};
})();
