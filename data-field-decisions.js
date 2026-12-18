// 09 · 현장 지시와 확인된 결과를 대조한다. 판정, 보상과 LOG는 원래 임무가 담당한다.
var FieldDecisions=(function(){
  var dispatch={
    'C-089':{mission:'M-007',left:'assess'},
    'C-275':{mission:'M-010',left:'hunt',right:'live'},
    'CH-I02A-2':{mission:'MI-02',left:'preserve',right:'delete'},
    'CH-I02B-2':{mission:'MI-02',left:'open',right:'plans'}
  };
  // 최종 노드와 그 직전의 미니게임 노드는 다를 수 있다. 다른 경로의 등급은 인용하지 않는다.
  var via={
    'M-007':{strike:'strike',assault:'strike',abort:'strike'},
    'M-010':{drain:'drain',headshot:'drain',net_capture:'drain',lure:'lure',lure_shoot:'lure',lure_trap:'lure',dive:'dive'},
    'MI-02':{reverse:'reverse'}
  };
  function target(id){return Object.prototype.hasOwnProperty.call(via,id)}
  function local(en){return function(ko,english){return en?english:ko}}
  function record(id,node,order,logs){
    var f={id:id,node:node,order:order};
    if(id==='MI-02'){
      if(logs.indexOf('LOG-INC-02-SCRIPT')>=0)f.script=true;
      if(logs.indexOf('LOG-INC-02-HIDDEN')>=0)f.hidden=true;
    }
    return f;
  }
  function operation(id,node,en){
    var t=local(en);
    if(id==='M-007'){
      if(node==='strike')return t('전원 출격 — 통신 장비 두 곳을 조준하고 진입 여부 결정','Full deployment — Target two relays, then decide whether to enter');
      if(node==='recon')return t('정찰조 선행 — 시설 안에 누가 있는지 확인','Send scouts — Find out who is inside');
      if(node==='oracle_tactical')return t('ORACLE 전술 지원 — 드론으로 장비 타격','ORACLE support — Send drones against the equipment');
    }
    if(id==='M-010'){
      if(node==='drain')return t('배수 후 진입 — 수위가 낮아지면 사격 또는 포획','Drain the channel — Shoot or capture once the water drops');
      if(node==='lure')return t('미끼 유인 — 열원과 소리로 개체를 끌어낸다','Set a lure — Draw it out with heat and sound');
      if(node==='dive')return t('강도윤 수중 진입 — 근접 타격으로 제거','Send Do-yun underwater — Eliminate at close range');
    }
    if(id==='MI-02'){
      if(node==='independent')return t('독립 감시망 구축 — 카메라 제어를 내부망에서 분리','Independent cameras — Isolate camera control from the network');
      if(node==='reverse')return t('기록 복원 — 사라진 구간의 앞뒤 시각 대조','Reconstruct the log — Compare timestamps on either side of the gap');
      if(node==='oracle')return t('ORACLE에 정비 요청 — 영상 수신부터 복구','Request ORACLE maintenance — Restore the feeds first');
    }
  }
  function intro(id,node,order,en){
    var t=local(en);
    if(id==='M-007'&&node==='strike')return {
      title:t('통신 장비 정밀 타격','Precision strike · Relays'),
      intro:t('이중철 “목표는 통신 장비 두 곳이다. 사람과 겹치면 쏘지 마. 진입은 내 지시를 기다려.”','Lee “Two relays. Hold fire if anyone crosses your sights. Wait for my order before going in.”')
    };
    if(id==='M-010'){
      var goal=node==='drain'?t('배수 밸브','Drain valve'):node==='lure'?t('미끼 설치 지점','Lure site'):t('잠수 진입점','Dive point');
      var brief=node==='dive'?t('이중철 “강도윤, 들어가기 전에 퇴로부터 확인해.”','Lee “Do-yun, check your way back before you go under.”'):
        order==='live'?t('이중철 “생포가 목표다. 그물 들고 움직일 길부터 찾아.”','Lee “We want it alive. Find a path wide enough for the net.”'):
        t('이중철 “물살을 봐. 순찰이 지나가면 움직여.”','Lee “Watch the current. Move when the patrol passes.”');
      return {title:t('수로 이동 · ','Channel route · ')+goal,intro:brief};
    }
    if(id==='MI-02'&&node==='reverse')return {
      title:t('CCTV 공백 기록 복원','CCTV · Restore the missing interval'),
      intro:t('이중철 “시각이 남은 조각부터 맞춰. 빈칸은 억지로 채우지 마.”','Lee “Start with the time stamps we can read. Leave the gaps blank.”')
    };
  }
  function clue(f,en){
    var t=local(en);
    if(f.script&&f.hidden)return t('제어 명령 원본과 벽 안쪽 조사 기록이 남아 있다.','We have the control script and the wall inspection record.');
    if(f.script)return t('보존한 스크립트에 미등록 열원 감지 시 카메라를 끄는 명령이 있다.','The saved script cuts camera feeds when it detects an unregistered heat source.');
    if(f.hidden)return t('제한 통행 홀 벽 안쪽에서 도면에 없는 공간을 확인했다.','Opening the wall in the restricted hall revealed an unmapped space.');
    if(f.order==='delete')return t('스크립트를 삭제하고 영상을 다시 켰다. 끊겼던 시간은 그대로 비어 있다.','We deleted the script and restored the feeds. The gap in the footage remains.');
    if(f.order==='plans')return t('벽은 열지 않았다. 순찰조가 표시한 위치를 도면에 옮겼다.','We left the wall closed and marked the patrol’s findings on the plans.');
    return t('카메라 세 대의 녹화가 끊겼다.','Three cameras stopped recording.');
  }
  function dossier(f,en){
    var t=local(en);
    function row(label,value,level){return {label:label,value:value,level:level||'info'}}
    if(f.id==='M-007')return [
      row(t('위치','Location'),t('강원 동해안 폐산업단지','Disused industrial site, east coast of Gangwon')),
      row(t('ORACLE 권고','ORACLE request'),t('선제 타격','Preemptive strike'),'danger'),
      row(t('시설 용도','Site function'),t('현장 확인 전','Awaiting field confirmation'),'warn'),
      row(t('내부 인원','Occupants'),t('수와 무장 여부 미확인','Numbers and weapons unknown'),'warn')
    ];
    if(f.id==='MI-02')return [
      row(t('수신 중단','Feeds lost'),t('B1 복도 · 3, 7, 12번','B1 corridor · Cameras 3, 7, 12'),'danger'),
      row(t('선행 조사','Prior findings'),clue(f,en)),
      row(t('이동 경로','Route'),t('시간순 대조 필요','Timeline pending'),'warn'),
      row(t('관련자','Identity'),t('미확인','Unknown'),'err')
    ];
  }
  function strike(f,logs,en,present){
    var t=local(en),lead=present('doyun',logs)?t('강도윤','Do-yun'):t('현장반장','Team lead');
    switch(f.node){
      case 'start':return t('[ORACLE: 강원 동해안 폐산업단지. 프로메테우스 거점 좌표를 전송합니다.]\n\n이중철 “사진엔 건물 세 동뿐이군. 저 안에 누가 있는지는?”\n\n[ORACLE: 선제 타격을 권고합니다.]',
        '[ORACLE: Transmitting coordinates of the Prometheus site on the east coast of Gangwon.]\n\nLee “Three buildings in the photo. Who’s inside?”\n\n[ORACLE: A preemptive strike is advised.]');
      case 'strike':
        var hit={
          great:t('통신 장비 두 곳이 일찍 끊겼다. 진입조가 창가를 살필 시간이 있었다.','Both relays went down early. The team had time to watch the windows.'),
          success:t('통신 장비 두 곳의 신호가 끊겼다. 진입조가 문 앞에 붙었다.','Both relays fell silent. The entry team reached the door.'),
          partial:t('한 곳만 끊겼다. 남은 안테나가 돌 때마다 진입조가 벽에 바짝 붙는다.','One relay went down. The team hugs the wall each time the remaining antenna turns.'),
          fail:t('사격 중지. 인원과 장비가 같은 화면에 잡힌다. 장비 피해는 확인되지 않았다.','Cease fire. People and equipment share the frame. Damage to the relays is unconfirmed.')
        };
        return (hit[f.rank]||t('진입조가 무전으로 상황을 전한다.','The entry team radios in.'))+'\n\n'+lead+
          t(' “네 명입니다. 전부 백의 차림입니다. 한 명이 양손을 들었습니다. …지휘관님, 저 손에 든 건 시험관입니다.”\n\n[ORACLE: 관계자 전원 무력화. 작전을 계속하십시오.]',
            ' “Four people, all in lab coats. One has both hands up. …Commander, that’s a test tube in his hand.”\n\n[ORACLE: Neutralize all personnel. Proceed.]');
      case 'assault':return t('이중철 “진입해. 연구진을 확보하고 장비는 압수한다.”\n\n한 연구자가 손목이 묶이기 전에 시험관부터 내려놓는다. “그거, 0단계 억제제입니다.”\n\n[ORACLE: 연구 자료 본부 전송 완료. 지부 열람 권한 없음.]',
        'Lee “Go in. Detain the researchers and seize the equipment.”\n\nOne researcher sets down the tube before they bind his wrists. “That’s a Phase 0 suppressant.”\n\n[ORACLE: Research files sent to HQ. Branch access denied.]');
      case 'abort':return t('이중철 “진입 중지. 전원 철수해.”\n\n연구자 한 명이 문턱에서 고개를 숙인다. “베버 박사님한테 얘기 들었습니다. …고맙습니다.”\n\n기지로 돌아와 단말을 켰다. 같은 질문이 열두 번 떠 있다.\n[ORACLE: 작전 중단 사유를 보고하십시오.]\n\n','Lee “Stand down. Everyone out.”\n\nA researcher bows at the door. “Dr. Weber told us about you. …Thank you.”\n\nBack at base, the same question fills my terminal twelve times.\n[ORACLE: State your reason for aborting.]\n\n')+
        lead+t(' “지휘관님. …오늘은 멈추신 게 옳았습니다.”',' “Commander. …You were right to stop.”');
      case 'recon':return lead+t(' “정찰조 세 명, 외곽에 붙었습니다. 안에는 네 명. 무기는 안 보입니다.”\n\n창 너머로 약물 합성 장비가 보인다. 벽에 붙은 감염자 사진 옆에 손글씨가 있다.\n\n‘1단계에서 2단계로의 진행 억제, 성공률 73%.’',
        ' “Three scouts in position. Four people inside. No weapons in sight.”\n\nThrough the window, a drug synthesizer. Someone has pinned a handwritten note beside a patient photo.\n\n“Suppression of progression from Phase 1 to 2, 73% success.”');
      case 'discovery':return t('“마르쿠스가 보냈습니까?”\n\n이중철 “아니.”\n\n“그럼… ORACLE이?”\n연구자가 화면을 가린다. 손가락 사이로 억제제 투여 기록이 보인다.\n\n','“Did Markus send you?”\n\nLee “No.”\n\n“Then … ORACLE?”\nA researcher covers the screen. Between his fingers, a suppressant dosage log.\n\n')+
        lead+(present('sejin',logs)?t(' “지휘관님. 저 기록, 윤세진이 봐야 합니다.”',' “Commander, Se-jin needs to see this.”'):t(' “저 기록을 여기 두고 가시겠습니까?”',' “Are we leaving those records here?”'));
      case 'report':return t('[ORACLE: 비인가 연구 시설 폐쇄 권고. 전송 자료는 본부 검증 후 활용 여부를 결정합니다.]\n\n연구자가 묻는다. “검증은 누가 합니까?”\n\n답신에는 담당자 이름이 없다.','[ORACLE: Closure of unauthorized facility advised. Data use pending HQ review.]\n\n“Who’s reviewing them?” the researcher asks.\n\nThe reply gives no name.');
      case 'betray':return t('이중철 “이 USB에 핵심 자료만 담아 줘. 여기서 나가는 게 좋겠어. 우리가 철수하면 다른 팀이 올 거야.”\n\n“알고 있습니다.”\n\n5분 뒤, 복사가 끝난 USB를 돌려받았다. 책상 아래엔 이미 짐을 싼 가방이 네 개 놓여 있다.','Lee “Copy the essentials to this USB drive. You should leave. Once we pull out, they’ll send someone else.”\n\n“We know.”\n\nFive minutes later I have the files. Four packed bags sit under the desk.');
      case 'retreat_info':return t('정찰조가 찍은 사진 한 장. 유리창에 비친 우리 얼굴 뒤로 백의 네 벌이 보인다.\n\n','One photo from the scouts. Four white coats behind our reflections in the glass.\n\n')+
        lead+t(' “이 사진을 보내면 다음엔 타격팀이 옵니다. …보고할까요?”',' “If we send this photo, a strike team comes next. …Do we report it?”');
      case 'oracle_tactical':return t('드론이 세 동의 장비를 차례로 파괴했다. 진입조가 돌아온 뒤에야 무전이 들어온다.\n\n','Drones destroy the equipment in all three buildings. The radio stays quiet until the entry team returns.\n\n')+lead+
        t(' “안은 비어 있었습니다. 인명 피해 보고는 없습니다. 사람들이 어디로 갔는지는 모릅니다.”',' “Buildings were empty. No casualties reported. We don’t know where the people went.”');
    }
  }
  function route(f,logs,en,present){
    var t=local(en),lead=present('doyun',logs)?t('강도윤','Do-yun'):t('현장반장','Team lead');
    var order=f.order==='hunt'?t('이중철 “제거가 우선이다.”','Lee “Our first priority is to put it down.”'):
      f.order==='live'?t('이중철 “생포한다. 수송 용기 준비해.”','Lee “Bring it back alive. Get the container ready.”'):t('이중철 “현재 위치 보고해.”','Lee “Report your position.”');
    var approach={
      great:t('순찰이 돌아오기 전에 자리를 잡았다. 뒤로 빠질 길도 보인다.','We are in position before the patrol returns. We have a way back.'),
      success:t('순찰을 피해 진입 지점에 도착했다.','We reached the entry point clear of the patrol.'),
      partial:t('물살에 대열이 벌어졌다. 이동 경로를 끝까지 살피지 못했다.','The current split the team. Part of the route went unchecked.'),
      fail:t('예정한 길이 막혔다. 물을 헤치고 돌아가는 소리가 수로에 울린다.','The planned route is blocked. Every splash on the detour echoes down the channel.')
    };
    var path=approach[f.rank]?approach[f.rank]+'\n\n':'';
    switch(f.node){
      case 'start':return order+'\n\n'+lead+
        t(' “남측 수로 입구입니다. 열원 하나, 수면 바로 밑에 있습니다. 저희 순찰이 돌아설 때만 움직입니다.”\n\n',' “South channel entrance. One heat source just below the surface. It only moves when our patrol turns away.”\n\n')+
        (present('sejin',logs)?t('윤세진 “우리 교대 시간을 외웠나 봐요. 물속에선 저쪽이 먼저 볼 거예요.”','Se-jin “I think it learned our shift changes. Underwater, it’ll see us first.”'):
          t('수중 시야 1.5m. 수면 아래에서는 개체를 먼저 발견하기 어렵다.','Visibility underwater is 1.5 m. It will be hard to spot the target first.'));
      case 'drain':return path+lead+t(' “밸브 열었습니다. 수위 내려갑니다. …바닥에 웅크리고 있습니다.”\n\n몸을 일으키는 순간, 등과 목 사이가 드러난다. 그물조도 사격조도 신호를 기다린다.',
        ' “Valve open. Water dropping. …It’s crouched on the bottom.”\n\nIt rises, exposing the base of its neck. Both the net team and the rifle team wait for a signal.');
      case 'headshot':return t('이중철 “사격.”\n\n세 번째 탄에 개체가 쓰러졌다. 움직임이 멎은 뒤에도 한동안 복귀 보고가 없다.\n\n','Lee “Fire.”\n\nThe third shot drops it. Even after it stops moving, no one calls in.\n\n')+lead+
        t(' “개체 제거했습니다. …실종 신고서에 있던 얼굴이 하나 있습니다. 3주 전 정찰조입니다. 회수하겠습니다.”',' “Target down. …I recognize a face from a missing persons report. A scout, three weeks ago. We’ll bring it back.”');
      case 'net_capture':return t('이중철 “사격 중지. 그물 던져.”\n\n척추에 전기 충격을 가한 뒤 수송 용기에 실었다. 안에서 갈고리가 세 번, 잠깐 쉬고 다시 세 번 벽을 긁는다.\n\n','Lee “Hold fire. Throw the net.”\n\nA shock to the spine stuns it long enough to seal the container. From inside, three scratches, a pause, then three more.\n\n')+
        lead+t(' “잠금 확인했습니다. 살아 있습니다.”',' “Locks checked. It’s alive.”');
      case 'lure':return path+t('미끼에서 사람의 발소리가 반복된다. 열화상 화면에서 개체가 사라진다.\n\n','Footsteps repeat from the lure. The heat signature vanishes.\n\n')+
        lead+t(' “미끼 반대쪽입니다. …우리 뒤로 돕니다.”\n\n',' “Opposite the lure. …It’s circling behind us.”\n\n')+
        (present('sejin',logs)?t('윤세진 “미끼를 알아본 거예요. 저대로 돌면 좁아지는 곳이 하나 있어요.”','Se-jin “It recognized the lure. There’s a bottleneck just ahead of it.”'):
          t('도면에서 개체가 돌아드는 통로의 폭이 좁아진다.','The plans show a bottleneck in its path.'));
      case 'lure_shoot':return lead+t(' “두 발 맞았습니다. 수면 아래로 들어갔습니다.”\n\n물이 붉어진다. 열화상 화면에는 아무것도 잡히지 않는다.\n\n',' “Two hits. It’s gone under.”\n\nThe water turns red. The thermal display is blank.\n\n')+
        (present('sejin',logs)?t('윤세진 “옆쪽에 맞았어요. 저 정도론 살아 있을 수 있어요.”\n\n','Se-jin “You caught the flank. It could survive that.”\n\n'):'')+
        t('이중철 “제거 확인은 보류한다. 마지막으로 본 지점 찍어. 거기서 다시 찾는다.”','Lee “Leave the kill unconfirmed. Mark the last sighting. That’s where we start looking.”');
      case 'lure_trap':return t('이중철 “미끼는 그대로 둬. 돌아오는 길목에 걸어.”\n\n함정이 닫히자마자 그물이 찢어졌다. 총성이 세 번 울린다.\n\n','Lee “Leave the lure running. Set the trap on its way back.”\n\nThe net tears as the trap closes. Three shots follow.\n\n')+
        lead+t(' “움직임 없습니다. 제거 확인. …저 발소리 이제 꺼 주십시오.”',' “No movement. Kill confirmed. …Please turn those footsteps off.”');
      case 'dive':return path+t('수중 조명이 뒤집힌다. 화면이 한 바퀴 돌고, 작살이 박힌 개체가 바닥으로 가라앉는다.\n\n','The dive light flips. The camera rolls once. The target sinks with the harpoon still in it.\n\n')+
        (present('doyun',logs)?t('강도윤 “끝났습니다. 왼팔은… 올라가서 보겠습니다.”','Do-yun “It’s done. My left arm … I’ll check it when I’m out.”'):
          t('잠수 기록에는 개체 제거와 왼팔 부상이 남아 있다.','The dive log records a confirmed kill and an injury to the left arm.'))+
        t('\n\n이중철 “1층에 인계조 대기시켜. 바로 지하 1층 의무실로 보낸다.”','\n\nLee “Have a team meet him on 1F. Take him straight to the B1 clinic.”');
    }
  }
  function gap(f,logs,en,present){
    var t=local(en),tech=present('jaehyuk',logs);
    function voice(ko,eng,recordKo,recordEn){
      return tech?t('임재혁 “'+ko+'”','Jae-hyeok “'+eng+'”'):t('[장치 기록] '+recordKo,'[Device log] '+recordEn);
    }
    switch(f.node){
      case 'start':return clue(f,en)+'\n\n'+voice('지휘관님, 화면은 다시 띄울 수 있습니다. 꺼져 있던 동안에 무슨 일이 있었는지는 기록을 맞춰 봐야 압니다.',
        'Commander, I can bring the picture back. To find out what happened while it was dark, we need the logs.','3·7·12번 영상 공백. 제어 기록과 센서 기록 대조 대기.','Gap on feeds 3, 7 and 12. Controller and sensor logs awaiting comparison.');
      case 'independent':return t('카메라 전원을 분리했다. 기존 화면이 한 번 더 깜박일 때 새 화면 속 시계는 계속 간다.\n\n','We isolate the cameras. The old feed flickers again. The clock on the new one keeps running.\n\n')+
        voice('이제 둘 다 꺼지면 전원부터 보겠습니다. 한쪽만 꺼지면 명령 기록부터 보고요.','If both go dark, I’ll check the power. If only one drops, I’ll start with the command log.','독립 감시망 녹화 중. 기존 녹화 공백은 남아 있음.','Independent feed recording. Previous gaps remain.');
      case 'oracle':return t('[ORACLE: 정비 완료. 영상 수신 정상.]\n\n','[ORACLE: Maintenance complete. Video feeds nominal.]\n\n')+
        voice('영상은 돌아왔습니다. 작업 내역은요? …제 단말에는 한 줄도 안 뜹니다.','Picture’s back. The work order? …Nothing on my terminal.','영상 수신 재개. 정비 내역 미수신.','Video online. Maintenance details unavailable.');
      case 'reverse':
        if(f.rank==='great')return voice('서버실 출입이 02시 47분, 센서가 꺼진 게 49분입니다. 제한 통행 홀을 지나 B2까지 순서가 맞습니다.',
          'Server room access at 02:47. Sensor offline at 02:49. The sequence fits, through the restricted hall to B2.',
          '02:47 B1 서버실 → 02:49 제한 통행 홀 센서 중단 → 02:51 B2 기록 공백.','02:47 B1 server room → 02:49 restricted hall sensor offline → 02:51 B2 log gap.')+
          t('\n\n이중철 “동선만 표시해. 누가 지나갔는지는 아직 모른다.”','\n\nLee “Mark the route. We still don’t know who took it.”');
        if(f.rank==='success')return voice('B1 서버실에서 B2 방향입니다. 끝에 돌아오는 기록이 하나 비었습니다.','From the B1 server room toward B2. The return entry is missing.',
          'B1 서버실에서 B2 방향으로 이동 추정. 복귀 기록 없음.','Probable movement from the B1 server room toward B2. No return record.')+
          t('\n\n이중철 “확인된 구간까지만 선을 그어.”','\n\nLee “Stop the line at the last confirmed point.”');
        if(f.rank==='partial')return voice('센서가 꺼진 시각은 건졌습니다. 그 앞뒤가 같은 열원인지는 모르겠습니다.','I have the sensor cutoff time. I can’t link the heat signatures on either side of it.',
          '센서 중단 시각 판독. 전후 열원 일치 여부 미확인.','Sensor cutoff time recovered. Heat signatures unmatched.')+
          t('\n\n이중철 “표시는 두 군데. 아직 잇지 마.”','\n\nLee “Two markers. Don’t connect them yet.”');
        return (f.rank==='fail'?voice('지휘관님, 가운데 두 조각을 바꿔 끼우면 방향이 뒤집힙니다. 어느 쪽이 먼저인지 모르겠습니다.',
          'Commander, swap the middle two fragments and the direction reverses. I can’t tell which came first.',
          '기록 순서 검증 실패. 이동 방향 산출 불가.','Sequence check failed. Direction unknown.'):t('순서를 확인할 수 있는 복원 기록이 없다.','No verified timeline is available.'))+
          t('\n\n이중철 “그럼 선은 지워. 화면이 끊긴 구간만 남긴다.”','\n\nLee “Then erase the line. Mark only the gap in the footage.”');
    }
  }
  var outcomes={
    assault:['연구진 제압 · 장비 압수','Researchers detained · Equipment seized'],
    abort:['진입 중지 · 전원 철수','Entry aborted · Team withdrawn'],
    report:['연구 자료 본부 전송','Research sent to HQ'],
    betray:['연구 자료 비공식 인수','Research secured off the record'],
    oracle_tactical:['드론 타격 · 장비 파괴','Drone strike · Equipment destroyed'],
    headshot:['사격으로 제거','Target shot and killed'],
    net_capture:['생포 · 수송 용기 인계','Captured alive · Container delivered'],
    lure_shoot:['개체 도주 · 재추적 필요','Target escaped · Resume pursuit'],
    lure_trap:['함정 유도 후 제거','Trapped and killed'],
    dive:['개체 제거 · 강도윤 왼팔 부상','Target down · Do-yun injured his left arm'],
    independent:['독립 감시망 가동','Independent feed online'],
    oracle:['ORACLE 정비 · 수신 재개','ORACLE service · Video restored']
  };
  function finding(f,en){
    var t=local(en);
    if(f.node==='reverse'){
      var facts={great:t('센서 기록 대조 · 이동 경로 확인','Sensor logs matched · Route confirmed'),
        success:t('이동 방향 확인 · 복귀 미확인','Direction established · Return unknown'),
        partial:t('센서 중단 시각만 확인','Only the sensor cutoff time verified'),
        fail:t('순서 미확인 · 동선 판단 보류','Sequence unverified · Route unknown')};
      return facts[f.rank]||t('복원 판정 기록 없음','No restoration verdict on file');
    }
    var title=outcomes[f.node];
    return title?title[en?1:0]:'';
  }
  function grade(f,en,tier){
    if(!tier)return '';
    var t=local(en);
    var name=f.id==='M-007'?t('장비 타격','Relay strike'):f.id==='M-010'?t('수로 이동','Channel route'):t('기록 복원','Log recovery');
    return name+' · '+tier;
  }
  function initial(f,en){
    var t=local(en);
    if(f.order==='hunt')return t('제거 지시','Eliminate');
    if(f.order==='live')return t('생포 지시','Capture alive');
    if(f.order==='preserve')return t('스크립트 보존','Script retained');
    if(f.order==='delete')return t('스크립트 삭제','Script deleted');
    if(f.order==='open')return t('벽체 개방 지시','Wall inspection ordered');
    if(f.order==='plans')return t('도면 대조 지시','Plan check ordered');
    return '';
  }
  function note(f,en,tier){
    var fact=finding(f,en);
    if(!fact)return ''; // retreat_info는 일지의 returnChoice로 구분한다.
    return [f.id,initial(f,en),grade(f,en,tier),fact].filter(Boolean).join(' / ');
  }
  function scene(f,logs,en,tier,present){
    var t=local(en);
    var text=f.id==='M-007'?strike(f,logs,en,present):f.id==='M-010'?route(f,logs,en,present):gap(f,logs,en,present);
    if(!text)return null;
    var out={nodeId:f.node,text:text},tag=grade(f,en,tier);
    if(tag)out.text='['+tag+']\n\n'+out.text;
    if(f.node==='strike')out.labels=[t('▸ 진입한다. 연구진을 제압하고 장비를 압수해','▸ Go in. Detain the researchers and seize the equipment'),t('▸ 진입 중지. 전원 철수해','▸ Stand down. Pull everyone out')];
    if(f.node==='lure')out.labels=[t('▸ 지금 쏴. 우회로를 차단해','▸ Fire now. Cut it off'),t('▸ 돌아오는 길목에 함정을 놔','▸ Trap it on the way back')];
    var end=finding(f,en);
    if(end)out.endLabel='[ '+t('복귀','Return')+' · '+end+' ]';
    return out;
  }
  function follow(f,en,tier){
    var t=local(en),detail,left,right,lead=initial(f,en);
    if(f.id==='M-007'){
      if(f.node==='abort'){
        detail=t('진입조를 물렸다. 돌아온 건 대원들 헬멧에 찍힌 영상뿐이다. 마지막 몇 초에 연구자의 얼굴이 보인다.\n\n원본을 지부에 남길까. 얼굴을 지우고 상황만 보고할까.',
          'I pulled the team back. All we brought home is helmet footage. A researcher’s face appears in the last few seconds.\n\nKeep the original here, or mask the face and report the incident?');
        left=t('원본을 지부에 보관','Keep the original at the branch');right=t('얼굴을 가리고 보고','Mask the face and report');
      }else if(f.node==='assault'){
        detail=t('연구 자료는 본부로 넘어갔다. 압수한 장비 한 대에 데이터 코어가 남아 있다.\n\n이걸 가져오면 연구팀이 확인할 수 있다. 파기하면 ORACLE 지시대로 여기서 끝난다.',
          'HQ has the research files. One seized unit still holds a data core.\n\nOur lab could examine it. Destroying it would close the operation as ordered.');
        left=t('코어를 연구팀에 인계','Deliver the core to the lab');right=t('지시대로 코어 파기','Destroy the core as ordered');
      }else return null;
    }else if(f.id==='M-010'){
      if(!finding(f,en))return null;
      var next={
        headshot:t('사체와 회수물을 옮겨야 한다.','We need to move the remains and recovered material.'),
        net_capture:t('용기 안쪽에서 또 긁는 소리가 난다. 수송조가 기다린다.','The specimen is still scratching at the container. The transport team awaits orders.'),
        lure_shoot:t('마지막 열원 위치를 지도에 찍었다. 다음 추적조를 어느 쪽으로 보낼지 정해야 한다.','I marked the last heat signature. The next tracking team needs a way in.'),
        lure_trap:t('함정을 거두는 동안 출구를 지킬 인원이 필요하다.','We need a team at the exit while the trap comes down.'),
        dive:t('의료 인계가 먼저다. 뒤에 남은 장비는 지원조가 회수한다.','Medical handover comes first. Support will retrieve the remaining gear.')
      };
      detail=finding(f,en)+'. '+next[f.node]+'\n\n';
      var guard=f.rank==='fail'||f.rank==='partial';
      detail+=guard?t('통과하지 못한 구간이 있다. 지금 다시 살필까. 비상시를 대비해 지도에만 남겨 둘까.',
        'Part of the route is unverified. Send a team to check it now, or mark it on the emergency map for later?'):
        t('이번에 찾은 우회로를 지금 쓸까. 철수할 때 쓸 수 있게 비워 둘까.',
          'Use the bypass now, or keep it clear for an emergency withdrawal?');
      left=guard?t('지금 정찰조를 보내 확인','Send scouts to verify it'):t('우회로에 지원조 투입','Send support down the bypass');
      right=guard?t('비상 후보로만 기록','Mark as a possible exit'):t('비상 철수로로 보존','Keep it clear for evacuation');
    }else if(f.node==='reverse'){
      var full=f.rank==='great'||f.rank==='success';
      detail=clue(f,en)+'\n\n'+
        (full?finding(f,en)+'. '+t('추적조에 지금 보낼까, 한 번 더 대조할까.','Send it to the tracking team now or check it again?'):
          t('순찰조가 기다린다. 카메라가 꺼진 구간만 먼저 알릴까, 기록을 다시 맞춰 볼까.','I left the route blank. Alert the patrol to the camera gap, or keep checking here?'));
      left=full?t('확인한 구간을 추적조에 전송','Send verified sections to the team'):t('영상 공백만 전송','Send only the gap alert');
      right=t('전송 보류, 내부 대조','Hold for internal review');
      lead='';
    }else return null;
    return {msg:t('[현장 후속 카드]','[Field Follow-Up]')+(lead?' '+lead:'')+'\n\n'+grade(f,en,tier)+'\n\n'+detail,leftLabel:left,rightLabel:right};
  }
  // 재추적은 같은 회차의 직전 도주와 그 뒤에 실제로 내린 지시만 인용한다.
  function pursuit(en){
    if(typeof Journal==='undefined')return '';
    var t=local(en),list=Journal.read(),decision;
    for(var i=list.length-1;i>=0;i--){
      var e=list[i];
      if(!e||!e.field||e.field.id!=='M-010')continue;
      if(e.field.node!=='lure_shoot')break;
      if(e.t==='card'&&!decision)decision=e;
      if(e.t==='mission'){
        if(!decision||e.field.rank!==decision.field.rank||e.field.order!==decision.field.order||decision.day!==e.day)return '';
        var unclear=e.field.rank==='fail'||e.field.rank==='partial';
        if(decision.d==='left')return unclear?t('지난번 정찰조에 다시 확인하라고 한 길에서 무전이 왔다.','A call came in from the route I sent the scouts back to check.'):
          t('그날 우회로에 보낸 지원조가 먼저 흔적을 찾았다.','The team I sent down the bypass picked up the trail first.');
        if(decision.d==='right')return unclear?t('비상 후보로만 표시해 둔 길이다. 아직 통과할 수 있을지는 모른다.','That path is still marked as a possible exit. We don’t know if it is clear.'):
          t('그날 비워 둔 철수로 입구에 새 흔적이 있다.','Fresh tracks lead to the evacuation route I kept clear.');
        break;
      }
    }
    return '';
  }
  function cardCopy(id,logs,en,present){
    var t=local(en);
    switch(id){
      case 'C-275':return {
        msg:t('[ORACLE: SPEC-015, BS-GANGWON-01. 추정 포식 12건 이상. 위협 등급 상향.]\n\n','[ORACLE: SPEC-015, BS-GANGWON-01. At least twelve estimated victims. Threat level raised.]\n\n')+
          (present('doyun',logs)?t('강도윤 “놈이 순찰 간격을 외웠습니다. 더 늦으면 안 됩니다.”','Do-yun “It knows our patrol intervals. We can’t wait.”'):t('순찰조가 교대할 때마다 수로에서 열원이 움직인다.','A heat signature moves in the channel at every shift change.'))+'\n\n'+
          (present('sejin',logs)?t('윤세진 “살아 있어야 뭘 배웠는지 알아낼 수 있어요. 다만 물속에선 우리가 불리해요.”','Se-jin “If we bring it back alive, we might learn what it picked up. It has the advantage underwater.”'):
            t('연구팀은 생포를 요청했다. 수중 시야는 1.5m다.','The lab requests live capture. Visibility underwater is 1.5 m.')),
        leftLabel:t('제거를 우선한다','Prioritize elimination'),rightLabel:t('생포를 우선한다','Prioritize live capture')
      };
      case 'C-278':
        var prev=pursuit(en);
        return {msg:(prev?prev+'\n\n':'')+t('BS-GANGWON-01 재포착. 지난번 사격 위치에 닿기 직전, 개체가 방향을 튼다.','BS-GANGWON-01 spotted again. It turns just short of our last firing position.')+'\n\n'+
          (present('doyun',logs)?t('강도윤 “저 자리만 피합니다. 우리가 어디서 쐈는지 기억하는 겁니다.”','Do-yun “It only avoids that one spot. It remembers where we fired from.”'):t('세 번을 돌았지만 같은 자리만 피했다.','Three passes. It avoided the same spot every time.'))+'\n\n'+
          (present('sejin',logs)?t('윤세진 “옆은 두꺼워요. 목 뒤는 아직 드러나 있어요.”','Se-jin “The flank is armored. The back of its neck is still exposed.”'):t('측면은 두껍고 목 뒤는 드러나 있다.','The flank is armored. The back of the neck is exposed.')),
          leftLabel:t('접합부를 노린다','Aim at the joint'),rightLabel:t('우회로에 함정을 놓는다','Trap the detour')};
      case 'C-302':return {msg:t('B1 복도. 3번 화면이 꺼진다. 뒤이어 7번, 12번. 사람이 걸어가는 속도다.\n\n','B1 corridor. Feed 3 goes dark. Then 7, then 12. Almost at walking pace.\n\n')+
        (present('jaehyuk',logs)?t('임재혁 “지휘관님, 전원은 살아 있습니다. 녹화만 저 순서로 멈췄습니다.”','Jae-hyeok “Commander, they still have power. Only the recordings stopped, in that order.”'):
        t('[보안실 당직 기록] 세 장치 모두 전원 정상. 영상 공백 발생.','[Security desk] All three units powered. Footage missing.')),
        leftLabel:t('제어 기록 추적','Trace the control log'),rightLabel:t('수동 순찰로 전환','Switch to patrols')};
      case 'CH-I02A-1':return {msg:t('세 카메라에 녹화 중지 명령이 도착했다. 발신지는 서버실 3번 콘솔.\n\n','All three cameras received a stop command from console 3 in the server room.\n\n')+
        (present('jaehyuk',logs)?t('임재혁 “로그인 기록이 없습니다. 자동으로 실행된 건지 메모리를 보면 압니다.”','Jae-hyeok “No one logged in. Memory should tell us if it ran automatically.”'):
        t('[접근 기록] 해당 시각 로그인 없음.','[Access log] No login at the time.'))};
      case 'CH-I02A-2':return {msg:t('3번 콘솔의 메모리에 짧은 명령문이 남아 있다.\n\n‘미등록 열원 감지 시 해당 구역 녹화 중지.’\n\n명령은 자동으로 실행됐다. 누가 넣었는지는 기록에 없다.',
        'A short instruction remains in console 3’s memory.\n\n“Stop recording in any sector with an unregistered heat source.”\n\nIt ran automatically. There is no record of who put it there.')};
      case 'CH-I02B-1':return {msg:t('순찰조가 보내온 B1 복도 사진. 카메라가 꺼진 자리마다 바닥 이음새가 젖어 있다.\n\n','Patrol photo, B1 corridor. The floor seams are wet under each silent camera.\n\n')+
        (present('doyun',logs)?t('강도윤 “발자국은 없습니다. 자국이 일자로 이어집니다.”','Do-yun “No footprints. Just one continuous line.”'):t('흔적은 끊기지 않고 일직선으로 이어진다.','The trail is a single unbroken line.'))};
      case 'CH-I02B-2':return {msg:t('제한 통행 홀 앞에서 흔적이 끊긴다. 출입 인증은 한 건도 없다.\n\n벽을 두드린 녹음이 두 번 재생된다. 두 번째 소리가 유난히 깊다. 도면상으로는 전부 콘크리트다.',
        'The trail ends at the restricted hall. No access badges registered.\n\nTwo knocks on the wall play over the radio. The second sounds hollow. The plans show solid concrete.')};
    }
  }
  // 시각은 원본 장치의 단편이다. 같은 간격과 오답 개수로 세 종류의 CCTV 기록을 순환한다.
  function tapes(){
    function tape(ko,en,rows){
      var lines=rows.map(function(r,i){return {id:['a','b','c','d','x1','x2'][i],ko:r[0]+' / '+r[1],en:r[0]+' / '+r[2]}});
      return {leadKo:ko,leadEn:en,steps:lines.slice(0,4),decoys:lines.slice(4)};
    }
    return [
      tape('복도 센서 기록을 시간순으로 대조한다.','Match the corridor sensor logs in time order.',[
        ['02:47','서버실 출입','Server room access'],['02:49','통로 센서 정지','Hall sensor offline'],['02:51','B2 기록 공백','B2 log gap'],['02:53','복귀 신호 소실','Return signal lost'],['02:41','식당 조명 점검','Cafeteria lights'],['02:5▒','시각 손상','Clock damaged']]),
      tape('카메라 수신 기록을 시간순으로 정렬한다.','Put the camera feed logs in time order.',[
        ['02:47','3번 마지막 화면','Feed 3 last frame'],['02:49','센서 신호 중단','Sensor cutoff'],['02:51','7번 수신 중단','Feed 7 lost'],['02:53','12번 수신 중단','Feed 12 lost'],['02:43','세탁실 전원 점검','Laundry power test'],['02:5▒','프레임 손상','Damaged frame']]),
      tape('녹화 장치의 공백 전후 기록을 맞춘다.','Match recorder entries around the blackout.',[
        ['02:47','B1 녹화 시작','B1 recording'],['02:49','센서 응답 중단','Sensor timeout'],['02:51','영상 입력 없음','No video input'],['02:53','장치 응답 재개','Unit back online'],['02:45','취사장 환기','Kitchen vent'],['02:5▒','구간 누락','Segment missing']])
    ];
  }
  return {dispatch:dispatch,target:target,record:record,operation:operation,scene:scene,follow:follow,note:note,cardCopy:cardCopy,
    source:function(id,node){return target(id)?via[id][node]:node},intro:intro,dossier:dossier,tapes:tapes};
})();
