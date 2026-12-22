// 09 · 지시와 귀환 기록. 판정·보상은 원래 임무와 미니게임에서만 처리한다.
var FieldReports=(function(){
  var dispatch=Object.assign({},FieldOfficers.dispatch,FieldDecisions.dispatch,FieldVoices.dispatch,{
    'C-096':{mission:'M-001',left:'burn',right:'sample'},
    'CH-I05A-2':{mission:'MI-05',left:'passage',right:'seal'},
    'CH-I05B-2':{mission:'MI-05',left:'stairs',right:'care'}
  });
  var grades={great:['대성공','Great success'],success:['성공','Success'],partial:['부분 성공','Partial success'],fail:['실패','Failure']};
  var orders={
    burn:['오염원 소각','burn the source'],sample:['격리 후 표본 확보','isolate and collect a sample'],
    passage:['통로 조사','inspect the passage'],seal:['요원 이송 및 통로 봉인','transfer the agent and seal the passage'],
    stairs:['B2 계단 구역 조사','inspect the B2 stairwell'],care:['치료 우선, 상황 보고','prioritize care and file a report']
  };
  function target(id){return id==='M-001'||id==='MI-05'||FieldOfficers.target(id)||FieldDecisions.target(id)||FieldVoices.target(id)}
  function orderFor(id,card,side){
    var d=dispatch[card];
    return d&&d.mission===id&&(side==='left'||side==='right')?d[side]:undefined;
  }
  function restoreOrder(p,saved){
    if(!target(p.missionId))return;
    var id=p.missionId;
    if(saved.order!==undefined){
      if(Object.keys(dispatch).some(function(card){
        var d=dispatch[card];
        return d.mission===id&&(d.left===saved.order||d.right===saved.order);
      }))return saved.order;
      return;
    }
    // 구버전은 같은 회차·날짜의 마지막 카드와 사용일이 일치할 때만 지시를 복구한다.
    if(!p.cooldowns||!p.day||typeof Journal==='undefined')return;
    var entries=Journal.read().filter(function(e){return e&&e.day===p.day&&(e.t==='card'||e.t==='mission')});
    var last=entries[entries.length-1];
    if(!last||last.t!=='card'||last.act!==p.act||p.cooldowns[last.id]!==p.day)return;
    var matches=entries.filter(function(e){return e.t==='mission'?e.id===id:dispatch[e.id]&&dispatch[e.id].mission===id});
    if(matches.length===1)return orderFor(id,last.id,last.d);
  }
  function record(id,node,order,mini,logs){
    if(!target(id))return;
    var field=FieldDecisions.target(id)?FieldDecisions.record(id,node,order,logs||[]):{id:id,node:node,order:order};
    if(id==='M-002'||id==='M-E01')field.gangwonEncounter=true;
    var source=FieldVoices.target(id)?FieldVoices.source(id,node):FieldDecisions.source(id,node);
    if(source&&mini&&mini.missionId===id&&mini.nodeId===source&&Object.prototype.hasOwnProperty.call(grades,mini.rank)){
      field.rank=mini.rank;
      var helper=(id==='M-001'&&node==='doyun_joint')||(id==='M-010'&&node==='dive')?'doyun':FieldOfficers.assists[node];
      if(helper&&mini.trustAssist&&mini.trustAssist.char===helper&&
        ((mini.originalRank==='partial'&&mini.rank==='success')||(mini.originalRank==='success'&&mini.rank==='great')))field.boostedFrom=mini.originalRank;
    }
    return field;
  }
  function local(en){return function(ko,english){return en?english:ko}}
  function present(k,logs){
    return !(k==='doyun'&&logs.indexOf('LOG-DOYUN-MINOR-WOUND')>=0)&&!isOfficerAbsent(k,logs);
  }
  function changed(f){
    if(!f.order||f.id!=='M-001')return false;
    if(f.node==='oracle')return true;
    if(f.node==='capture')return f.order==='burn';
    return f.order==='sample'&&['eliminate','m1_burn','m1_flank'].indexOf(f.node)>=0;
  }
  function tier(f,en){
    if(!f.rank||!Object.prototype.hasOwnProperty.call(grades,f.rank))return '';
    var g=grades[f.rank][en?1:0];
    if(!f.boostedFrom)return g;
    var helper=FieldOfficers.assists[f.node]||'doyun';
    var who={doyun:['강도윤','Do-yun'],sejin:['윤세진','Se-jin'],jaehyuk:['임재혁','Jae-hyeok'],haeun:['서하은','Hae-eun']}[helper][en?1:0];
    return grades[f.boostedFrom][en?1:0]+(en?' → '+g+' with '+who+'’s support':' → '+who+' 지원으로 '+g);
  }
  function bloodPit(f,logs,en){
    var t=local(en),dy=present('doyun',logs),ys=present('sejin',logs),order=f.order;
    var who=dy?t('강도윤','Kang Do-yun'):t('현장반','Field team');
    var change=changed(f)?t('이중철 “앞선 지시는 취소한다. ','Lee Jung-cheol “Cancel my last order. '):'';
    switch(f.node){
      case 'start':
        var opening=order==='burn'?t('이중철 “오염원을 태운다. 확산 범위부터 보고해.”','Lee Jung-cheol “Burn the source. Give me the extent of the spread first.”'):
          order==='sample'?t('이중철 “표본부터 확보한다. 현장은?”','Lee Jung-cheol “The sample comes first. What do you see?”'):
          t('봉쇄선 외곽 2.3km. 드론 영상과 현장을 대조한다.','2.3 km beyond the perimeter. I check the drone feed against the ground.');
        return opening+'\n\n'+who+t(' “드론에 잡힌 선을 넘었습니다. 저 나무 밑까지 전부 점액입니다.”',' “It’s past the line on the drone feed. There’s slime all the way to that tree.”')+
          t('\n\n나무가 기운다. 부풀어 오른 뿌리 아래로 검붉은 점액이 밀려 나온다.','\n\nThe tree tilts. Dark red slime wells up beneath its swollen roots.')+
          t('\n\n[ORACLE] 고순도 표본을 확보하면 단계 전환 연구에 사용할 수 있습니다.','\n\n[ORACLE] A high-purity sample would support phase transition research.');
      case 'eliminate':
        return (change?change+t('소각으로 전환해.”','Burn the source.”'):t('이중철 “소각 준비.”','Lee Jung-cheol “Prepare for incineration.”'))+
          t('\n\n점액 위로 사람 키를 넘는 형체가 솟는다. 뿌리와 이어진 살점이 한꺼번에 떨린다.','\n\nA figure rises taller than a person. The tissue joining it to the roots shudders.')+
          '\n\n'+who+t(' “성체입니다. 오염원에 붙어 있습니다.”',' “An adult. It’s attached to the source.”');
      case 'm1_burn':
        return t('성체가 주저앉는다. 오염 구역을 덮었던 점액까지 재로 변했다.','The adult collapses. The slime covering the area turns to ash.')+
          (ys?t('\n\n윤세진 “성체였어요? 그럼 표본은요?”\n빈 용기를 내려놓자 윤세진이 입을 다문다.','\n\nYoon Se-jin “An adult? Where’s the sample?”\nShe falls silent when I put down the empty container.'):
          t('\n\n표본 용기는 빈 채로 돌아왔다.','\n\nThe sample container came back empty.'))+
          t('\n\n위성 사진을 확대한다. 재 위에 검붉은 점액이 다시 번지고 있다.','\n\nI enlarge the satellite image. Dark red slime is spreading over the ash again.');
      case 'm1_flank':
        return t('오염원이 타들어 가자 성체의 윤곽이 풀어진다. 곧 형체가 사라진다.','As the source burns away, the adult loses its shape. Soon nothing is left of it.')+
          '\n\n'+who+t(' “붙어 있던 자리가 먼저 녹았습니다. 남은 장비는 그대로 가져가겠습니다.”',' “The point of contact dissolved first. We’ll bring back the unused gear.”')+
          t('\n\n이중철 “어디가 붙어 있었는지 사진에 표시해 둬.”','\n\nLee Jung-cheol “Mark the point of contact on the photo.”');
      case 'capture':
        return (change?change+t('표본을 가져간다.”','Bring back a sample.”'):t('이중철 “격리 용기 열어.”','Lee Jung-cheol “Open the sample container.”'))+
          t('\n\n나무 한 그루가 천천히 기운다. 뿌리를 받치던 땅이 녹고 있다.','\n\nA tree leans slowly to one side. The ground beneath its roots is dissolving.')+
          '\n\n'+who+t(' “지휘관님, 발밑입니다!”',' “Commander, your feet!”')+
          t('\n\n뒤로 물러서며 뚜껑을 잠근다. 손을 뗐는데도 용기 안쪽에서 두드리는 소리가 난다. 생체 반응이 계속된다.','\n\nI step back and seal the lid. The tapping continues inside long after I take my hand away. The sample is alive.');
      case 'oracle':
        return (change||t('이중철 “','Lee Jung-cheol “'))+t('전원 물러나. ORACLE, 원격 분석으로 돌려.”','Everyone back. ORACLE, switch to remote analysis.”')+
          t('\n\n드론이 나무 사이를 빠져나온다. 고농도 구역의 영상이 넘어가는 순간 수치가 한 줄 빈다.','\n\nThe drone clears the trees. A row of readings goes blank as the feed crosses the densest patch.')+
          t('\n\n[ORACLE] 분석 완료. 추가 표본은 필요하지 않습니다.','\n\n[ORACLE] Analysis complete. No further samples required.')+
          (ys?t('\n\n윤세진 “잠깐만요. 농도가 제일 높은 데가 왜 비어 있죠?”','\n\nYoon Se-jin “Wait. Why is the densest patch blank?”'):
          t('\n\n분석서에도 그 한 줄이 비어 있다.','\n\nThe same row is blank in the report.'));
      case 'doyun_joint':
        var call=who+t(' “서쪽 확산은 잡았습니다.',' “We’ve stopped the spread on the west side.');
        var line=f.rank==='fail'?t(' 표본은 가져왔습니다만, 회수 장비가 망가졌습니다.”\n\n이중철 “복귀 인원부터 확인해. 장비 손실은 내가 보고한다.”',' We brought back the sample, but the recovery rig is damaged.”\n\nLee Jung-cheol “Count everyone back in. I’ll report the damage.”'):
          f.boostedFrom==='partial'?t(' 용기가 기울어서 제가 받아 냈습니다. 봉인은 멀쩡합니다.”\n\n이중철 “그대로 연구실에 넘겨. 흔들린 시각도 적고.”',' I caught the container as it tipped. The seal held.”\n\nLee Jung-cheol “Send it to the lab. Note when it tipped.”'):
          f.boostedFrom==='success'?t(' 제가 한 번 더 버틴 사이에 중심부까지 닿았습니다.”\n\n이중철 “뚜껑 닫았다. 이제 나와.”',' I held a little longer. That gave you time to reach the core.”\n\nLee Jung-cheol “Lid’s sealed. Come out now.”'):
          f.rank==='great'?t(' 지휘관님 쪽은요?”\n\n이중철 “핵심부까지 담았다. 복귀해.”\n\n무전 너머로 긴 숨이 들린다.',' How did it go on your end?”\n\nLee Jung-cheol “I got the core. Come back.”\n\nA long breath comes over the radio.'):
          f.rank==='partial'?t(' 용기에 든 건 일부입니다. 현장 정리가 더 필요합니다.”',' We only got part of the sample. The site still needs work.”'):
          t(' 표본 용기는 봉인했습니다.”\n\n이중철 “용기부터 넘기고 인원 확인해.”',' The sample is sealed.”\n\nLee Jung-cheol “Hand it over and check the roster.”');
        return call+line;
    }
  }

  function trail(order){
    if(order==='passage'||order==='seal')return 'locker';
    if(order==='stairs'||order==='care')return 'stair';
    return '';
  }
  function ghostWall(f,logs,en){
    var t=local(en),route=trail(f.order),r=f.rank;
    var dy=present('doyun',logs)?t('강도윤','Kang Do-yun'):t('수색반','Search team');
    var ij=present('jaehyuk',logs)?t('임재혁','Lim Jae-hyeok'):t('기술반','Technical team');
    switch(f.node){
      case 'start':
        var clue=route==='locker'?t('탈의실 사물함 뒤, 도면에 없는 통로 끝에서 이수현을 찾았다. 손에 쥐고 있던 메모가 내 책상 위에 있다.\n\n“여기서 들었습니다. 벽 너머에서.”','They found Lee Su-hyeon at the end of an unmarked passage behind the lockers. The note he held is on my desk.\n\n“I heard it here. Beyond the wall.”'):
          route==='stair'?t('이수현을 발견한 곳은 B2 비상계단 입구다. 그 시각에도 ORACLE은 그가 1층 탈의실에 있다고 표시했다.\n\n“내려가면 안 됩니다.” 그가 깨어나서 한 말이다.','They found Lee Su-hyeon at the B2 stairwell. ORACLE still placed him in the 1F locker room.\n\n“Don’t go down there.” His first words when he woke.'):
          t('실종됐던 이수현 요원을 찾았다. 그가 마지막으로 기억하는 건 소리 하나뿐이다.','We found the missing agent, Lee Su-hyeon. All he remembers is a sound.');
        var prior={passage:t('“이수현을 찾은 데서 더 들어가 봐. 어디까지 이어지지?”','“Keep going past the spot where you found him. How far does it go?”'),
          seal:t('“통로는 봉인해 둬. 이수현이 쥐고 있던 메모부터 보자.”','“Keep the passage sealed. Let’s see the note he was holding.”'),
          stairs:t('“B2 계단부터 확인해. 그 시각의 위치 기록도 가져와.”','“Check the B2 stairs. Bring me the location log for that time.”'),
          care:t('“치료가 먼저다. 보고는 내가 맡는다.”','“Let him get treatment first. I’ll file the report.”')};
        return clue+t('\n\n1F에서 의료팀에 인계한 이수현은 B1 의무실에서 회복 중이다.','\n\nThe medical team took him in on 1F. He’s recovering in the B1 infirmary.')+
          (f.order?'\n\n'+t('이중철 ','Lee Jung-cheol ')+prior[f.order]:'');
      case 'survey':
        var scan={
          great:t('“세 군데입니다. 신호가 이어지는 곳까지 표시했습니다. 전부 B2 방향입니다.”','“Three sites. I marked how far each signal goes. All three lead toward B2.”'),
          success:t('“B2 쪽으로 신호가 이어집니다. 끝이 어딘지는 직접 봐야겠습니다.”','“The signal leads toward B2. We’ll have to check where it ends in person.”'),
          partial:t('“두 지점은 잡았습니다. 세 번째는 같은 자리를 짚어도 값이 다릅니다.”','“I have two points. The third gives a different reading every time.”'),
          fail:t('“신호가 끊겼습니다. 여기서부터는 패널을 하나씩 두드려 보겠습니다.”','“Lost the signal. We’ll tap each panel from here.”')
        };
        return dy+' '+(scan[r]||t('“패널을 하나씩 확인하겠습니다.”','“We’ll check each panel.”'))+
          t('\n\n[사후 기록 발췌 · 사흘간의 실사]\n패널 뒤에서 공간 세 곳을 더 찾았다. 모두 B2 쪽이다. 실사 다음 날 ORACLE이 도면을 갱신했다.',
          '\n\n[Later report · three-day inspection]\nThe team found three more spaces behind the panels, all leading toward B2. ORACLE revised the plans the day after the inspection.')+
          '\n\n'+ij+t(' “두 곳은 이제 유지보수 공간으로 나옵니다. 세 번째요? 거긴 아직도 벽입니다.”',' “Two now read ‘maintenance’. The third? It still shows a wall.”');
      case 'lockdown':
        var lock={
          great:t('“반응이 끊긴 지점까지 잡았습니다. 카메라에 같은 위치를 표시해 뒀습니다.”','“I marked the exact spot the signal vanished on the camera feed.”'),
          success:t('“반응이 잡힌 패널을 찾았습니다. 안쪽은 보이지 않습니다.”','“We found the panel that gave the reading. We can’t see behind it.”'),
          partial:t('“벽 앞까지는 확인했습니다. 그 뒤로 신호가 겹칩니다.”','“We have a clean reading up to the wall. Beyond it the signals overlap.”'),
          fail:t('“안쪽 반응을 놓쳤습니다. 출입은 막았지만 벽 너머는 확인할 수 없습니다.”','“Lost the signal inside. The area is closed. We can’t verify what’s behind the wall.”')
        };
        return t('감시반 ','Watch team ')+(lock[r]||t('“출입을 막았습니다.”','“Access is closed.”'))+
          t('\n\n이중철 “감시는 계속해. 화면이 비어도 센서 기록은 남겨.”','\n\nLee Jung-cheol “Keep watch. Save the sensor log even if the camera sees nothing.”')+
          t('\n\n[사후 기록 발췌 · 봉쇄 후 첫 1주]\n영상에 찍힌 사람은 없다. 벽 뒤에서 단 한 번, 35.8°C. 열감지 기록은 0.4초 만에 끊긴다.',
          '\n\n[Later report · first week under lockdown]\nNo one appears on camera. Once, the sensor picked up 35.8°C behind the wall. The reading lasted 0.4 seconds.');
      case 'interview':
        var heard={
          great:t('수색 기록과 어긋난 한 줄을 따로 빼 놓는다. 녹음기에서 손을 떼고 이수현의 대답을 기다린다.','I set aside the line that conflicts with the record. I take my hand off the recorder and wait.'),
          success:t('기록과 어긋난 진술 한 줄을 따로 표시한다. 이수현이 자기 목소리가 나오는 대목에서 재생을 멈춘다.','I flag the line that conflicts with the record. Lee stops playback at the sound of his own voice.'),
          partial:t('표시한 두 줄 가운데 하나는 대조가 더 필요하다. 이수현이 벽 쪽을 바라본다.','One line still needs checking. Lee looks toward the wall.'),
          fail:t('어느 진술이 어긋났는지 가려내지 못했다. 이수현이 이불 끝을 움켜쥔다.','I can’t tell which statement conflicts with the record. Lee tightens his grip on the sheet.')
        };
        var words={
          great:t('“숨을 쉬었어요. 뭔가가 벽인 척하고 있었습니다.”','“It was breathing. Something was pretending to be a wall.”'),
          success:t('“벽 뒤에서요. 누가 숨을 들이쉬는 소리였어요.”','“Behind the wall. It sounded like someone breathing in.”'),
          partial:t('“기계 소리 같지는 않았습니다.”','“It didn’t sound like machinery.”'),
          fail:t('“소리는 기억납니다. 그게 전부예요.”','“I remember a sound. That’s all.”')
        };
        return t('[B1 의무실 · 면담 기록]\n','[B1 infirmary · interview]\n')+(heard[r]||t('녹음기를 내려놓는다.','I set down the recorder.'))+
          t('\n\n이중철 “기억나는 것만 말해도 돼.”\n\n이수현 ','\n\nLee Jung-cheol “Just tell me what you remember.”\n\nLee Su-hyeon ')+(words[r]||words.fail);
    }
  }
  function operation(id,node,en){
    if(FieldVoices.target(id))return FieldVoices.operation(id,node,en);
    if(FieldDecisions.target(id))return FieldDecisions.operation(id,node,en);
    if(FieldOfficers.target(id))return FieldOfficers.operation(id,node,en);
    var t=local(en);
    if(id==='M-001'&&node==='doyun_joint')return t('강도윤과 합동 작전 — 서쪽 확산을 막으며 표본 회수','Joint operation with Do-yun — Contain the west side and collect a sample');
    if(id!=='MI-05')return;
    if(node==='survey')return t('미등록 통로 수색 — 스캔 결과와 도면 대조','Search for passages — Compare scan readings with the plans');
    if(node==='interview')return t('이수현 요원 면담 — 수색 기록과 어긋난 진술 확인','Interview Lee Su-hyeon — Check statements against the search log');
    if(node==='lockdown')return t('구역 봉쇄 후 감시 — 출입을 막고 벽 너머 열원 추적','Lock down the area — Track heat behind the wall');
  }
  function dossier(order,en){
    var t=local(en),route=trail(order);
    return [
      {label:t('발견 위치','Found at'),value:route==='locker'?t('탈의실 뒤 통로','Passage behind lockers'):route==='stair'?t('B2 비상계단 입구','B2 stairwell'):t('기록 대조 중','Checking records'),level:'warn'},
      {label:t('확인할 사항','Open question'),value:route==='locker'?t('도면에 빠진 공간','Unmapped space'):route==='stair'?t('위치 표시 불일치','Location mismatch'):t('실종 중 동선','Missing movements'),level:'danger'},
      {label:t('이수현','Lee Su-hyeon'),value:t('B1 의무실 · 회복 중','B1 infirmary · recovering'),level:'info'},
      {label:t('원인','Cause'),value:t('확인되지 않음','Unconfirmed'),level:'err'}
    ];
  }

  var names={
    doyun_joint:['합동 회수','Joint recovery'],survey:['통로 수색','Passage search'],
    lockdown:['봉쇄 구역 감시','Lockdown watch'],interview:['진술 대조','Statement check'],
    m1_burn:['구역 소각','Area burned'],m1_flank:['오염원 제거','Source removed'],
    capture:['표본 확보','Sample collected'],oracle:['원격 분석','Remote analysis']
  };
  // 원 지시가 분명할 때만 기록의 출처를 남긴다. 구버전·연습은 장소를 단정하지 않는다.
  function origin(f,en){
    var t=local(en);
    switch(f.order){
      case 'burn':return t('소각 지시 · 서쪽으로 한정','Burn order · West side only');
      case 'sample':return t('표본 확보 지시','Sample requested');
      case 'passage':return t('탈의실 통로 조사','Locker room passage');
      case 'seal':return t('탈의실 통로 봉인','Locker room passage sealed');
      case 'stairs':return t('B2 계단 조사','B2 stairwell check');
      case 'care':return t('B2 계단 발견 · 치료 우선','B2 stairs · Care first');
    }
    return '';
  }
  function scene(f,logs,en){
    if(!f)return null;
    if(FieldVoices.target(f.id))return FieldVoices.scene(f,logs,en,tier(f,en),present);
    if(FieldDecisions.target(f.id))return FieldDecisions.scene(f,logs,en,tier(f,en),present);
    if(FieldOfficers.target(f.id))return FieldOfficers.scene(f,logs,en,tier(f,en),present);
    var t=local(en),text=f.id==='M-001'?bloodPit(f,logs,en):ghostWall(f,logs,en);
    if(!text)return null;
    var out={nodeId:f.node,text:text};
    if(['doyun_joint','survey','interview','lockdown'].indexOf(f.node)>=0){
      var topic=names[f.node][en?1:0];
      var lead=origin(f,en);
      if(f.rank)out.text='['+topic+' · '+tier(f,en)+']'+(lead?'\n'+lead:'')+'\n\n'+text;
      out.endLabel=f.id==='M-001'?t('[ 기지 귀환 — 표본 인계 및 장비 보고 ]','[ Return to base — Deliver sample and report on gear ]'):
        t('[ '+topic+' 기록 제출 ]','[ File report — '+topic+' ]');
    }
    return out;
  }
  function intro(id,node,order,en){
    if(FieldVoices.target(id))return FieldVoices.intro(id,node,order,en);
    if(FieldDecisions.target(id))return FieldDecisions.intro(id,node,order,en);
    if(FieldOfficers.target(id))return FieldOfficers.intro(node,en);
    var t=local(en);
    if(id==='M-001'&&node==='doyun_joint'){
      var call=order==='burn'?t('이중철 “소각 범위를 서쪽으로 한정한다. 중심부는 내가 맡는다.”','Lee Jung-cheol “Limit the burn to the west. I’ll take the core.”'):
        order==='sample'?t('이중철 “표본은 내가 맡는다. 서쪽은?”','Lee Jung-cheol “I’ll get the sample. How’s the west side?”'):
        t('이중철 “중심부는 내가 맡는다.”','Lee Jung-cheol “I’ll take the core.”');
      return {title:t('합동 작전 · 시료 회수','Joint operation · Sample recovery'),intro:call+t('\n강도윤 “제가 막겠습니다. 용기 닫히면 바로 알려 주십시오.”','\nKang Do-yun “I’ll hold it. Let me know the moment it’s sealed.”')};
    }
    if(id!=='MI-05')return;
    if(node==='survey')return {title:t('미등록 통로 수색','Search for unmarked passages'),intro:t('이중철 “도면은 잠깐 내려놔. 신호가 이어지는 곳부터 표시해.”','Lee Jung-cheol “Set the plans aside. Mark where the signal leads.”')};
    if(node==='lockdown')return {title:t('봉쇄 구역 열원 감시','Lockdown · Thermal watch'),intro:t('이중철 “출입은 막아 뒀다. 벽 뒤의 반응을 놓치지 마.”','Lee Jung-cheol “The area is closed. Stay with the signal behind the wall.”')};
    if(node==='interview')return {title:t('이수현 면담 · 기록 대조','Lee Su-hyeon · Cross-check'),intro:t('이중철 “수색 기록부터 대조해. 이수현한테 두 번 묻지 않게.”','Lee Jung-cheol “Check the search team’s statements first. I don’t want to make him go through this twice.”')};
  }
  // 기존 세 문항의 정답 위치와 추첨 방식은 유지한다. 실종 당시 동선은 출동 기록으로만 구분한다.
  function statements(order){
    var route=trail(order);
    function file(ko,en,answer,a,b,c){
      return {recordKo:ko,recordEn:en,answer:answer,statements:[a,b,c].map(function(v,i){return {id:'abc'[i],ko:v[0],en:v[1]}})};
    }
    var location=route==='locker'?
      file('수색 기록 · 탈의실 사물함 뒤 통로 끝에서 발견','Search log · Found at the end of a passage behind the lockers.','c',
        ['“사물함 뒤에 패널이 있었습니다.”','“There was a panel behind the lockers.”'],['“통로 끝에 누워 있었습니다.”','“He was lying at the far end.”'],['“발견한 곳은 비상계단이었습니다.”','“We found him on the emergency stairs.”']):
      route==='stair'?
      file('수색 기록 · B2 계단에서 발견 당시 ORACLE은 1F 탈의실을 표시','Search log · Found at the B2 stairs while ORACLE displayed the 1F locker room.','c',
        ['“찾았을 때도 표시가 그대로였습니다.”','“The marker hadn’t moved when we found him.”'],['“계단 입구에서 발견했습니다.”','“We found him at the stairwell.”'],['“찾기 전에 표시가 B2로 바뀌었습니다.”','“The marker moved to B2 before we found him.”']):
      file('점호 기록 · 보급 담당 이수현 한 명 미확인','Roll call · One person missing, supply officer Lee Su-hyeon.','c',
        ['“이수현이 대답하지 않았습니다.”','“Lee didn’t answer.”'],['“비어 있는 자리는 하나였습니다.”','“One place was empty.”'],['“그때 두 명이 없었습니다.”','“Two people were missing.”']);
    return [
      file('휴게실 기록 · 이수현 퇴실 시각 22시','Break room log · Lee Su-hyeon left at 22:00.','b',
        ['“열 시에 나갔다고 적혀 있었습니다.”','“It said he left at ten that night.”'],['“퇴실 시각은 자정으로 찍혔습니다.”','“The exit was logged at midnight.”'],['“나간 시각은 기록에 남아 있습니다.”','“The log shows when he left.”']),
      location,
      file('의료팀 기록 · 1F에서 인계 후 B1 의무실로 이송','Medical log · Received on 1F and transferred to the B1 infirmary.','a',
        ['“의료팀에 인계한 건 B2였습니다.”','“We handed him over to the medics on B2.”'],['“진료는 B1에서 받았습니다.”','“He was treated on B1.”'],['“1층에서 의료팀을 만났습니다.”','“We met the medics on the first floor.”'])
    ];
  }
  function follow(f,en){
    if(f&&f.gangwonEncounter)return FieldOfficers.shellFollow(f,en,tier(f,en));
    if(!f||!Object.prototype.hasOwnProperty.call(grades,f.rank))return null;
    if(FieldVoices.target(f.id))return FieldVoices.follow(f,en,tier(f,en));
    if(FieldDecisions.target(f.id))return FieldDecisions.follow(f,en,tier(f,en));
    if(FieldOfficers.target(f.id))return FieldOfficers.follow(f,en,tier(f,en));
    var t=local(en),r=f.rank,detail,left,right;
    if(f.id==='M-001'&&f.node==='doyun_joint'){
      detail=r==='fail'?t('회수 장비 하나가 멎었다. 빈자리를 다른 조 장비로 채우면 오늘 안에 추적을 이어 갈 수 있다.','The recovery rig is down. Borrowing another team’s gear would let us keep tracking today.'):
        f.boostedFrom?t('강도윤이 벌어 준 시간에 표본을 지켰다. 그가 돌아온 길을 지도에 짚는다.\n“바로 나갈 거면 제가 앞장서겠습니다.”','Do-yun bought time to save the sample. He traces the return route on the map.\n“If we go back now, I’ll take the lead.”'):
        r==='great'?t('표본과 현장 지도가 나란히 놓인다. 서쪽에 강도윤이 그어 둔 연필 자국이 선명하다.','The sample sits beside the field map. Do-yun’s pencil line on the western edge is still fresh.'):
        t('표본은 연구실로 넘어갔다. 복귀한 대원들이 장비를 내려놓고 내 지시를 기다린다.','The lab has the sample. The crew put down their gear and wait for my order.');
      left=t('추적을 바로 이어 간다','Continue tracking now');
      right=t('대원 휴식과 장비 정비','Rest the crew and service the gear');
    }else if(f.id==='MI-05'&&f.node==='survey'){
      detail={great:t('수색도에는 점이 셋이다. 도면에 빠진 세 번째 지점도 현장에 알릴까?','Three dots on the search map. Should the field teams see the blank space under the third?'),
        success:t('신호는 B2 쪽으로 이어진다. 아직 끝을 찾지 못한 선을 어디까지 공유할까?','The signal leads toward B2. Who should see the line before we know where it ends?'),
        partial:t('다시 잡히지 않는 세 번째 지점 옆에 물음표를 달았다. 이대로 수색도를 돌릴까?','I put a question mark by the third point. Do I circulate the map as it stands?'),
        fail:t('스캔 화면에는 선 하나 남지 않았다. 수색반이 손으로 짚은 위치를 현장에 알리려면 다시 확인할 인원이 필요하다.','The scan left no trace. Sharing the team’s hand-marked locations will take people to check them again.')}[r];
      left=t('현장에 수색도 공유','Share the search map with field leads');
      right=t('수색반에서만 대조','Keep the map with the search team');
    }else if(f.id==='MI-05'&&f.node==='lockdown'){
      detail={great:t('반응이 끊긴 자리에 카메라 표시가 남았다. 다음 근무조가 그 자리를 알아볼 수 있게 할까?','The camera marks the point where the signal vanished. Do I show the next shift where to look?'),
        success:t('패널 너머에서 반응이 왔다. 교대할 대원들이 볼 수 있게 위치를 표시할까?','The heat came from behind the panel. Should I mark it for the relief crew?'),
        partial:t('기록지에 선이 두 겹으로 번졌다. 확인한 범위까지만 적어 다음 조에 보낼까?','Two traces overlap. Do I pass on just the stretch we could verify?'),
        fail:t('봉쇄선 안쪽은 여전히 보이지 않는다. 빈 구간을 공개하면 교대 인력도 다시 배정해야 한다.','We still can’t see inside. Reporting the gap will mean reassigning the next shift.')}[r];
      left=t('교대조에 기록을 보낸다','Send the log to the relief crew');
      right=t('감시반에만 남긴다','Keep the log with the watch team');
    }else if(f.id==='MI-05'&&f.node==='interview'){
      detail={great:t('“벽인 척하고 있었습니다.” 그 대목에서 녹음을 멈췄다. 이수현은 내가 다음 질문을 꺼내길 기다린다.','“Pretending to be a wall.” I stop the recording there. Lee waits for my next question.'),
        success:t('숨을 들이쉬었다는 대목에 밑줄을 긋는다. 어디서 들었는지 한 번 더 물을까?','I underline “breathing in.” Do I ask exactly where he heard it?'),
        partial:t('두 진술이 엇갈린다. 이수현에게 확인할 질문 하나를 적어 둔다.','Two accounts differ. I write down one question for Lee.'),
        fail:t('녹음에 남은 건 대부분 내 목소리다. 한 번 더 물으려면 수색반 기록부터 다시 맞춰야 한다.','My questions take up most of the recording. Another interview means going back through the search logs.')}[r];
      left=t('한 대목만 다시 묻는다','Ask about the discrepancy');
      right=t('관찰 표시 후 면담 종료','Flag for observation and let him rest');
    }
    if(!detail)return null;
    var lead=origin(f,en);
    return {msg:t('[현장 후속 카드]','[Field Follow-Up]')+(lead?' '+lead:'')+'\n\n'+names[f.node][en?1:0]+' · '+tier(f,en)+'\n\n'+detail,leftLabel:left,rightLabel:right};
  }

  function note(f,en){
    if(f&&FieldVoices.target(f.id))return FieldVoices.note(f,en,tier(f,en));
    if(f&&FieldDecisions.target(f.id))return FieldDecisions.note(f,en,tier(f,en));
    if(f&&FieldOfficers.target(f.id))return FieldOfficers.note(f,en,tier(f,en));
    if(!f||!target(f.id)||!Object.prototype.hasOwnProperty.call(names,f.node))return '';
    var t=local(en),k=en?1:0,order=orders[f.order],name=names[f.node][k];
    var first=order?order[k]+' → ':'';
    if(changed(f))first+=t('명령 변경 · ','Revised order · ');
    if(f.node==='doyun_joint'&&f.order==='burn')first+=t('서쪽만 소각 · ','West side only · ');
    var extra=f.node==='doyun_joint'&&f.rank==='fail'?t(' · 표본 인계, 장비 손상',' · Sample delivered, gear damaged'):'';
    return f.id+' · '+first+name+(f.rank?' ('+tier(f,en)+')':'')+extra;
  }
  function cardCopy(card,logs,en){
    if(card.field)return follow(card.field,en);
    var shell=FieldOfficers.laterShellCard(card.id,logs,en);
    if(shell)return shell;
    var decision=FieldVoices.cardCopy(card.id,en)||FieldDecisions.cardCopy(card.id,logs,en,present);
    if(decision)return decision;
    var t=local(en);
    if(FieldOfficers.dispatch[card.id]&&(!present('doyun',logs)||!present('sejin',logs)))return FieldOfficers.cardCopy(card.id,en);
    if(card.id==='C-096'&&(!present('doyun',logs)||!present('sejin',logs))){
      return {msg:t('Blood Pit 범위 특정 완료. 지하 수로 세 곳에서 반응이 잡혔다.','Blood Pit mapped. Three sites in the underground channels show activity.')+
        t('\n\n[연구 기록] 살아 있는 표본을 확보하면 단계 전환을 관찰할 수 있다.','\n\n[Research file] A live sample would let us observe the phase transition.')+
        t('\n\n[현장 보고] 오염 범위가 계속 넓어지고 있습니다.','\n\n[Field report] The contaminated area is still expanding.')};
    }
    if(card.id==='C-305'&&!present('doyun',logs))return {msg:t('아침 점호에서 한 명이 대답하지 않았다. 보급 담당 이수현 요원이다.\n\n어젯밤 22시 휴게실을 나간 뒤로 동선이 끊겼다. 숙소에는 펼쳐 놓은 이불만 남아 있다.','One name went unanswered at roll call. Supply officer Lee Su-hyeon.\n\nHis trail ends at the break room door at 22:00 last night. His bed is turned down but unused.')};
    if(card.id==='CH-I05A-1'&&!present('doyun',logs))return {msg:t('수색반이 휴게실에서 동선을 거슬러 확인한다.\n\n탈의실 영상에 22시 03분, 이수현이 들어온다. 22시 07분에는 이미 화면에서 사라졌다.\n\n문은 하나뿐이다. 나가는 모습은 찍히지 않았다.','The search team follows his trail from the break room.\n\nLocker room footage shows Lee entering at 22:03. By 22:07 he is gone.\n\nThere is only one door. No frame shows him leaving.')};
    return null;
  }
  return {target:target,orderFor:orderFor,restoreOrder:restoreOrder,record:record,scene:scene,dossier:dossier,operation:operation,
    intro:intro,statements:statements,follow:follow,note:note,cardCopy:cardCopy};
})();
