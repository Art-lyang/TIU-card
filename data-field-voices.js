// 09 · 현장에서 확인한 사실만 전달한다. 진행 조건과 정산은 원래 카드와 임무에서 처리한다.
var FieldVoices=(function(){
  var dispatch={
    'C-019':{mission:'M-003',right:'trace'},
    'C-090':{mission:'M-008',left:'inspect'},
    'C-272':{mission:'M-009',left:'ground',right:'request'},
    'CH-I01A-2':{mission:'MI-01',left:'cordon',right:'below'},
    'CH-I01B-2':{mission:'MI-01',left:'decode',right:'record'},
    'CH-I03A-2':{mission:'MI-03',left:'check',right:'isolate'},
    'CH-I03B-2':{mission:'MI-03',left:'remains',right:'encase'},
    'CH-I04A-2':{mission:'MI-04',left:'plans',right:'extract'},
    'CH-I04B-2':{mission:'MI-04',left:'copy',right:'pass'},
    'CT-301':{mission:'M-E01',left:'gate',right:'link'},
    'CT-302':{mission:'M-E02',left:'lower',right:'track'},
    'CT-303':{mission:'M-E03',left:'close',right:'locate'},
    'CT-304':{mission:'M-E04',left:'engage',right:'identify'}
  };
  var orders={
    trace:['단독 추적','Solo pursuit'],inspect:['현장 확인','Site visit'],
    ground:['현장 제거 지시','Ground operation'],request:['원격 타격 요청','Remote strike requested'],
    cordon:['하부 출입 통제','Lower access closed'],below:['B2 현장 확인','B2 inspection'],
    decode:['펄스 해독 시도','Pulse analysis'],record:['전송 시각 기록','Transmission noted'],
    check:['전수 점검 지시','Full inspection'],isolate:['3번 시료 격리','No. 3 isolated'],
    remains:['잔여물 보존','Residue retained'],encase:['잔여물 봉인','Residue sealed'],
    plans:['건설 기록 조회','Construction files requested'],extract:['칩 제거 지시','Chip removal ordered'],
    copy:['출입 기록 사본 보존','Door log copied'],pass:['기록 대조 보류','Log review deferred'],
    gate:['게이트 대응팀 출동','Gate team sent'],link:['음향 대조 요청','Audio check requested'],
    lower:['하층 대응팀 출동','Lower team sent'],track:['차폐와 추적 요청','Tracking requested'],
    close:['소각 준비','Burn ordered'],locate:['지휘 개체 추적 요청','Leader search ordered'],
    engage:['사격조 전개','Shooters deployed'],identify:['열화상 식별 지시','Thermal check ordered']
  };
  var operations={
    'M-003':{
      mountain:['산길을 따라간다 — 흔적이 끊기는 지점 확인','Take the ridge — Find where the trail ends'],
      village:['마을로 내려간다 — 폐가에 남은 단서 분류','Enter the village — Sort the clues in the house'],
      oracle_path:['ORACLE에 분석 요청 — 두 경로의 이동 기록 대조','Ask ORACLE — Compare the two trails']
    },
    'M-008':{
      enter_zone:['경계를 넘는다 — 안쪽에서 직접 확인','Cross the boundary — Inspect the clearing'],
      perimeter:['외곽에 계측기 설치 — 경계 밖에서 측정','Set up sensors — Take readings from outside'],
      oracle_remote:['ORACLE에 원격 분석 요청 — 현장 대기','Request a remote scan — Hold position']
    },
    'M-009':{
      burn_direct:['산포체부터 소각 — 토양 처리는 현장에서 결정','Burn the spreader first — Decide on the soil afterward'],
      phased:['토양부터 처리 — 억제제가 스며들면 소각','Treat the soil — Burn after the inhibitor soaks in'],
      oracle_strike:['원격 타격 승인 — 현장반을 철수시킨다','Authorize the strike — Pull the team back']
    },
    'MI-01':{
      shield:['격리실 차폐 — 간섭을 줄이고 관측을 계속한다','Shield the room — Keep monitoring through the interference'],
      seal:['B2 하부 봉인 — 해당 구역 출입을 막는다','Seal off lower B2 — Restrict access'],
      oracle:['ORACLE 진단 — 현장에서는 차단 순서를 확인한다','Request diagnostics — Check the interlocks on site']
    },
    'MI-03':{
      quarantine:['연구동 검역 — 48시간 출입 통제, 시료 채취','Quarantine the labs — Restrict access for 48 hours and collect samples'],
      research:['연구용 시료 회수 — 억제제 연구에 쓸 물질 확보','Recover a specimen — Retain material for inhibitor research'],
      sterilize:['연구동 전면 소독 — 남은 시료를 모두 폐기한다','Sterilize both labs — Discard all remaining stock']
    },
    'MI-04':{
      remove:['칩 제거 — 연결을 끊고 인증 체계를 다시 세운다','Remove the chip — Disconnect it and rebuild authentication'],
      trap:['접근 감시 — 통로를 남겨 두고 신호를 추적한다','Monitor access — Leave the channel open and trace its traffic'],
      oracle:['ORACLE에 패치 요청 — 적용 전후 기록 대조','Request a patch — Compare the logs before and after']
    },
    'M-E01':{
      suppress:['즉시 사격 — 조명탄으로 표적을 확인한다','Open fire — Light the target with a flare'],
      contain:['근무조 철수 — 목소리를 잡음으로 덮고 포위한다','Withdraw the watch — Mask the voices and surround the target'],
      analyze:['음성 대조 — ORACLE 지원으로 원거리 제압','Match the voices — Engage from behind the barrier']
    },
    'M-E02':{
      seal:['양쪽 차폐문 폐쇄 — 하층 통로에서 제압','Shut both doors — Engage in the lower passage'],
      flush:['배수 펌프 역회전 — 흡입구 그물로 유인','Reverse the pumps — Drive it into the intake net'],
      track:['열원 추적 — ORACLE 좌표로 원거리 제압','Track its heat — Engage from a distance using ORACLE coordinates']
    },
    'M-E03':{
      burn:['환기 중단 — 감염 구획 덕트를 소각한다','Stop ventilation — Burn the affected ducts'],
      gas:['구획별 방제 — 대피 후 한 구획씩 처리한다','Clear one section at a time — Evacuate before treatment'],
      command:['지휘 개체부터 제거 — ORACLE로 분기점 탐색','Target the leader — Have ORACLE locate the junction']
    },
    'M-E04':{
      shoot:['사격으로 제압 — 대원들을 사선에서 물린다','Open fire — Clear personnel from the line of fire'],
      scan:['열화상 대조 — 체온이 다른 형체를 격리한다','Check body heat — Isolate the odd reading'],
      match:['생체 정보 대조 — ORACLE로 미등록 대상 식별','Compare biometrics — Have ORACLE identify the unregistered figure']
    }
  };
  function target(id){return Object.prototype.hasOwnProperty.call(operations,id)}
  function pick(pair,en){return pair?pair[en?1:0]:''}
  function operation(id,node,en){return pick(operations[id][node],en)}
  function source(id,node){
    if(id==='M-003'&&(node==='record'||node==='report'))return 'village';
    if(id==='MI-01'||(id==='MI-03'&&node!=='sterilize')||id==='MI-04')return operations[id][node]?node:null;
    return id==='M-003'&&node==='village'?'village':null;
  }
  function local(en){return function(ko,english){return en?english:ko}}
  function crew(logs,en,present){
    var names={doyun:['강도윤','Do-yun'],sejin:['윤세진','Se-jin'],jaehyuk:['임재혁','Jae-hyeok'],haeun:['서하은','Hae-eun']};
    return function(who,ko,english,offKo,offEn){
      if(!present(who,logs))return en?offEn:offKo;
      return pick(names[who],en)+' “'+(en?english:ko)+'”';
    };
  }
  var moduleNames={
    evidence:['단서 분류','Clue sorting'],sequence:['봉인 회로','Seal circuit'],sample:['시료 회수','Specimen recovery'],
    breach:['접근 추적','Access trace'],crawler:['감시 신호','Monitor signal']
  };
  function moduleFor(f){
    if(!source(f.id,f.node))return;
    if(f.id==='M-003')return 'evidence';
    if(f.id==='MI-01')return 'sequence';
    if(f.id==='MI-03')return 'sample';
    return f.node==='trap'?'crawler':'breach';
  }
  function grade(f,en,tier){
    var name=moduleFor(f);
    return name&&tier?pick(moduleNames[name],en)+' · '+tier:'';
  }
  function intro(id,node,order,en){
    var t=local(en),kind=moduleFor({id:id,node:node});
    if(!kind)return;
    var text={
      evidence:t('이중철 ‘여기서 뭘 했는지 보자. 흔적이 남았을 거야.’','Lee ‘What were they doing here? They must have left something behind.’'),
      sequence:t('이중철 “위에 뜨는 순서를 외워 둬. 표시가 사라지면 그대로 눌러.”','Lee “Memorize the sequence above. Repeat it once it disappears.”'),
      sample:t('이중철 “시료를 놓치지 마. 과부하가 오기 전에 잠깐씩 손을 떼.”','Lee “Keep the sample in the collector. Ease off before it overloads.”'),
      breach:t('이중철 “접속 기록이 남아 있는 데까지 따라가 봐.”','Lee “Get what’s left of the access log. Let’s see where it leads.”'),
      crawler:t('이중철 “감시 신호가 돌아와야 쓸 수 있어. 끝까지 확인해.”','Lee “We need a return signal. Follow it all the way back.”')
    };
    return {title:pick(moduleNames[kind],en),intro:text[kind]};
  }
  function dossier(f,en){
    var t=local(en),r=[];
    function add(ko,eng,a,b,level){r.push({label:t(ko,eng),value:t(a,b),level:level||'info'})}
    switch(f.id){
      case 'M-003':
        add('흔적','Trail','기지 인근에서 같은 패턴 재탐지','Same pattern near the base');
        add('갈림길','Fork','산길과 해안 마을','Ridge and coastal village');
        add('신원','Identity','등록 자료와 일치하지 않음','No match in the registry','warn');break;
      case 'M-008':
        add('위치','Location','기지 남동쪽 1.2km','1.2 km southeast of the base');
        add('현장','Site','반경 약 30m, 눈이 녹은 원형 지대','Circular thaw, radius about 30 m');
        add('관찰','Observation','사슴 한 마리, 30분째 같은 자리','One deer stationary for 30 minutes','warn');
        add('원인','Cause','현장 확인 전','Pending investigation','err');break;
      case 'MI-01':
        add('격리실','Chamber','연구동 B, 6분간 급격한 온도 하락','Lab B, temperature plunged in six minutes');
        add('신호','Signal','격리실 하부 간섭','Interference below the chamber','warn');
        add('음성','Voice','발신자 미확인','Source unverified');break;
      case 'MI-03':
        add('위치','Location','연구동 3번 배양기','Lab incubator 3');
        add('관찰','Observation','시료 내부에 검은 섬유 구조','Black filaments inside specimen','warn');
        add('범위','Extent','다른 배양기 확인 필요','Check remaining incubators');break;
      case 'MI-04':
        add('위치','Location','제한 통행 홀 출입문','Restricted hall door');
        add('인증','Authorization','통과 승인, 등록 인원과 불일치','Access granted, no matching staff','danger');
        add('확인 필요','Open question','발급 경로와 원본 기록','Issuer and original records');break;
      case 'M-E01':
        add('위치','Location','봉쇄선 남측 게이트','South perimeter gate');
        add('무전','Radio','실종자와 비슷한 목소리','Voices resembling missing personnel','warn');
        add('인원','Personnel','육안 확인 전','No visual confirmation');break;
      case 'M-E04':
        add('위치','Location','야간 보급 창고','Supply warehouse, night shift');
        add('점검','Count','명부보다 한 명 많음','One more than the roster','warn');
        add('식별','Identification','구석의 형체, 체온 미확인','Figure in corner, temperature unverified');break;
    }
    return r.length?r:null;
  }
  // 복귀 버튼과 지휘관 일지는 같은 결과를 읽는다. 새 증거 해금 여부는 기존 LOG가 결정한다.
  var findings={
    'M-003':{
      mountain:['산길에서 금속 조각 수거','Metal fragment recovered on the ridge'],
      record:['벽의 좌표를 개인 단말에 저장','Coordinates saved on personal terminal'],
      report:['좌표 전송 후 기밀 지정','Coordinates submitted and classified'],
      oracle_path:['두 경로를 ORACLE에 이관','Both trails handed to ORACLE']
    },
    'M-008':{
      witness:['화면 저장','Screen captured'],witness_memory:['문구만 기억','Words recalled, no image'],
      exit_quick:['경계에서 철수','Withdrew at the boundary'],override:['상위 권한에서 차단','Access blocked at a higher level'],
      comply:['본부 이관 후 장비 회수','Equipment retrieved after HQ transfer'],local_save:['계측 원본을 지부에 보관','Readings retained at the branch'],
      denied:['원격 분석 거부 후 철수','Withdrew after scan was denied']
    },
    'M-009':{
      burn_soil:['토양 소각, 포자 잔류','Soil burned, residual spores'],sample_retreat:['시료 반출, 토양 미처리','Sample recovered, soil untreated'],
      phased:['토양 처리 후 소각','Soil treated before burn'],oracle_strike:['원격 타격 후 포자 확산','Spores spread after strike']
    },
    'MI-01':{shield:['차폐 후 관측 계속','Monitoring through shielding'],seal:['하부 출입 제한','Lower access restricted'],oracle:['ORACLE 진단 수신','ORACLE diagnosis received']},
    'MI-03':{quarantine:['연구동 검역 유지','Labs under quarantine'],research:['연구용 시료 채취 시도','Research collection attempted'],sterilize:['전면 소독, 시료 폐기','Labs sterilized, stock discarded']},
    'MI-04':{remove:['칩 분리, 인증 재구축','Chip removed, access rebuilt'],trap:['통로 유지, 감시 시도','Channel kept open for monitoring'],oracle:['패치 적용, 기록 재분류','Patch deployed, log reclassified']},
    'M-E01':{suppress:['게이트 앞 개체 사살','Gate target killed'],contain:['근무조 철수 후 포위 제압','Watch withdrawn, target subdued'],analyze:['음성 대조 후 원거리 제압','Voices matched, target neutralized']},
    'M-E02':{seal:['차폐문 사이에서 제거','Target killed between doors'],flush:['흡입구로 유인해 제거','Target killed at intake'],track:['열원 추적 후 제거','Heat source tracked and eliminated']},
    'M-E03':{burn:['덕트 소각, 지휘 개체 미확인','Ducts burned, leader unaccounted for'],gas:['구획 방제, 지휘 개체 제거','Sections cleared, leader eliminated'],command:['지휘 개체 우선 제거','Leader eliminated first']},
    'M-E04':{shoot:['사격 후 위장 확인','Disguise confirmed after firing'],scan:['열화상 대조 후 격리','Isolated by thermal scan'],match:['명부 대조 후 제거','Roster checked, intruder eliminated']}
  };
  function finding(f,en){
    var t=local(en),full=f.rank==='great'||f.rank==='success';
    if(f.id==='MI-03'&&f.node==='research'&&f.rank){
      if(full)return t('연구용 시료 확보','Research sample secured');
      return f.rank==='partial'?t('시료 일부만 회수','Only part of the sample recovered'):t('연구용 시료 회수 실패','No viable research sample');
    }
    if(f.id==='MI-04'&&f.node==='trap'&&f.rank){
      if(full)return t('감시망에서 접근 신호 포착','Access signal captured');
      return f.rank==='partial'?t('신호 일부만 수신','Fragmentary signal'):t('감시 신호 수신 실패','No monitoring signal received');
    }
    return pick(findings[f.id][f.node],en);
  }
  function note(f,en,tier){
    var fact=finding(f,en);
    if(!fact)return '';
    var start=pick(orders[f.order],en);
    if(f.id==='M-008'&&f.viaRemote)start=local(en)('분석 거부 뒤 직접 진입','Entered after scan denial');
    return [f.id,start,grade(f,en,tier),fact].filter(Boolean).join(' / ');
  }
  function trace(f,t,say){
    switch(f.node){
      case 'start':return t('발자국이 갈라진다. 산길 쪽은 솔잎으로 덮어 놨고, 마을로 난 길에는 뒤축이 깊이 찍혀 있다.\n\n이중철 “지우다 만 건가. 이쪽으로 오라는 건가.”',
        'The trail forks. Pine needles cover the tracks up the ridge. Deep heel marks lead down to the village.\n\nLee “Did they run out of time, or do they want me to follow?”');
      case 'mountain':return t('삼백 미터쯤 올라가자 발자국이 뚝 끊긴다. 돌아서는데 소매가 걸린다.\n\n가지 끝에 얇은 금속 조각이 박혀 있다. 우리 장구류에는 이런 부품이 없다. 장갑을 낀 채 봉투에 넣고 위치를 찍는다.',
        'Three hundred metres up, the tracks stop. My sleeve catches as I turn.\n\nA metal sliver is wedged in a branch. Nothing on our kit looks like it. I bag it with my gloves on and mark the spot.');
      case 'village':
        var evidence={
          great:t('식수병의 먼지 자국과 무전기 받침 자국이 한 자리에 겹친다. 누군가 오래 앉아 있던 자리다.','The water bottle and radio stand left overlapping marks in the dust. Someone sat here a long time.'),
          success:t('뜯어 낸 무전기 선 끝에 회반죽이 묻어 있다. 선을 따라 벽을 훑는다.','Plaster clings to the torn radio wire. I follow it along the wall.'),
          partial:t('식수병 한 개. 언제 놓고 갔는지는 모르겠다.','One water bottle. No telling when it was left.'),
          fail:t('발밑에 널린 물건들로는 누가 머물렀는지 짐작조차 안 된다.','The debris underfoot tells me nothing about who stayed here.')
        };
        return t('폐가의 방문이 반쯤 열려 있다. ','The door of the abandoned house stands ajar. ')+(evidence[f.rank]||'')+
          t('\n\n문을 끝까지 밀자 가려져 있던 숫자 두 줄이 보인다. 지도에 대 보니 해안선 위다.','\n\nI push it all the way open. Behind it are two rows of digits. They plot to the coast.');
      case 'record':return t('전송창을 닫고 개인 단말에 좌표를 옮긴다. 마지막 두 자리가 흐리다.\n\n벽을 옆에서 비추자 숫자를 새긴 홈에 그림자가 진다. 마지막 두 자리를 고쳐 적고 단말을 넣는다.',
        'I close the transmit window and copy the coordinates to my own terminal. The last two digits are faint.\n\nI shine the light across the wall. Shadows fill the grooves. I correct the last two digits and pocket the terminal.');
      case 'report':return t('[ORACLE: 좌표 수신. 해안 방벽의 비공개 노드와 일치합니다. 본 자료를 기밀로 지정합니다.]\n\n내가 방금 보낸 숫자 두 줄이 검은 칸으로 바뀐다. 벽에는 그대로 남아 있다.',
        '[ORACLE: Coordinates received. Match found for a classified coastal barrier node. Access restricted.]\n\nThe two rows I just sent turn into black bars. On the wall, I can still read them.');
      case 'oracle_path':return t('[ORACLE: 산길과 마을에서 동일한 보행 패턴을 확인했습니다. 이후 추적은 본부가 담당합니다.]\n\n이중철 “한 사람이 양쪽을 다 다녔다는 건가?”\n\n[ORACLE: 추가 열람 권한이 없습니다.]',
        '[ORACLE: Matching gait patterns on both trails. HQ will assume responsibility for tracking.]\n\nLee “One person took both paths?”\n\n[ORACLE: Further access denied.]');
    }
  }
  function zone(f,t,say,logs){
    switch(f.node){
      case 'start':return t('숲에 눈이 녹은 원이 하나 있다. 원 한가운데 사슴 한 마리가 서 있다. 콧김이 올라오기를 기다리다 나도 모르게 숨을 참았다.\n\n',
        'A circle of snow has melted in the woods. A deer stands at its centre. Waiting to see its breath, I catch myself holding mine.\n\n')+
        say('doyun','지휘관님, 저 앞발 보이십니까? 삼십 분째 들고 있습니다.','Commander, see that front hoof? It’s been off the ground for thirty minutes.',
          '[관측 기록] 왼쪽 앞발을 든 채 30분 경과.','[Watch log] Left foreleg raised for thirty minutes.');
      case 'enter_zone':return (f.viaRemote?t('분석 거부 통보를 끄고 경계를 넘는다. ','I dismiss the denial and step across. '):t('한 걸음 들어서자 바람 소리가 멎는다. ','One step in, the wind falls silent. '))+
        t('사슴의 옆구리가 겨우 한 번 부푼다. 손목시계는 벌써 14분이 흘렀다고 한다.\n\n','The deer’s flank rises once. Fourteen minutes have passed on my watch.\n\n')+
        say('doyun','경계 밖은 3분입니다. 지휘관님, 시계는 건드리지 마십시오. 나가서 다시 맞춰 보겠습니다.','Three minutes out here. Don’t adjust your watch, Commander. We’ll compare them when you’re out.',
          '[경계 밖 계측기] 진입 후 3분 경과.','[Outside timer] Three minutes since entry.');
      case 'anomaly':return t('하얗게 바랜 나무 밑에서 발바닥이 울린다. 꺼 뒀던 단말에 한 줄이 뜬다.\n\n[관측 종료. 세션 범위 초과.]\n\n엄지가 저장 키 위에 있다.',
        'The ground hums beneath a bleached tree. A line appears on the terminal I switched off.\n\n[Observation ended. Session scope exceeded.]\n\nMy thumb rests on the capture key.');
      case 'witness':return t('화면이 꺼졌다. 사진 한 장이 남았다. 문장 앞에 있어야 할 발신자 표시가 없다.\n\n곧바로 한 줄이 더 뜬다. 이번엔 누가 보냈는지 보인다.\n\n[ORACLE: 즉시 귀환하십시오. 명령입니다.]',
        'The screen goes dark. One image survives. The space where the sender should be is empty.\n\nAnother line appears. This time I know who sent it.\n\n[ORACLE: Return immediately. This is an order.]');
      case 'witness_memory':return t('“관측 종료. 세션 범위 초과.”\n\n화면이 꺼진 뒤에도 입 안에서 몇 번을 되풀이한다. 사진은 없다.',
        '“Observation ended. Session scope exceeded.”\n\nI mouth it again and again after the screen goes dark. I have no image.')+
        (logs.indexOf('LOG-055')>=0?t(' 서하은의 USB에서 본 단어 하나가 떠오른다. GRANT.',' One word comes back from Hae-eun’s USB. GRANT.'):t(' 돌아오는 길에 한 번도 다른 말을 하지 않았다.',' I say nothing else all the way back.'));
      case 'exit_quick':return t('뒤로 두 발 물러서자 바람 소리가 한꺼번에 돌아온다. 바깥 시계로는 4분.\n\n숲을 돌아보니 사슴이 이제 막 앞발을 내려놓는다.',
        'Two steps back and the wind rushes into my ears. Four minutes by the outside clock.\n\nI look back. The deer is just setting its hoof down.');
      case 'perimeter':return t('경계 안쪽은 바깥보다 7.3도 낮다. 눈은 안쪽만 녹았다. 센서에 0.7Hz 진동이 잡힌다.\n\n',
        'It’s 7.3 degrees colder inside. Only the snow inside has melted. The sensor picks up a 0.7 Hz vibration.\n\n')+
        say('jaehyuk','센서를 바꿔 봤습니다. 두 대가 똑같이 찍힙니다.','I swapped the sensor. Both units give the same reading.',
          '[계측 기록] 예비 센서와 측정값 일치.','[Instrument log] Backup sensor agrees.');
      case 'readings':return t('[ORACLE: 자료 수신. 관할을 본부로 이관합니다.]\n\n전송이 끝나자 파형이 사라진다. 계측기는 아직 내 손에서 떨린다.\n\n[ORACLE: 지부 열람 권한이 만료되었습니다.]',
        '[ORACLE: Data received. Jurisdiction transferred to HQ.]\n\nThe waveform vanishes as the upload ends. The meter is still vibrating in my hand.\n\n[ORACLE: Branch access has expired.]');
      case 'override':return say('jaehyuk','지휘관님, 권한을 돌려놓을 수가 없습니다. ORACLE도 여기서는 승인을 받아야 합니다.','Commander, I can’t restore access. Even ORACLE needs approval here.',
        '[권한 조회] 복구 거부. ORACLE 상위 승인 필요.','[Access check] Restore denied. Approval above ORACLE required.')+
        t('\n\n이중철 “그럼 승인란에 누구 이름이 뜨지?”\n\n그 칸만 비어 있다.','\n\nLee “Then whose name is on the approval line?”\n\nThat’s the only empty field.');
      case 'comply':return t('이중철 “장비 걷어. 본부에 넘긴다.”\n\n말뚝을 뽑은 자리에 눈이 쌓인다. 원의 안쪽은 여전히 젖어 있다.\n\n',
        'Lee “Pack up. HQ has it now.”\n\nSnow fills the holes left by the stakes. The ground inside the circle is still wet.\n\n')+
        say('doyun','함경북도 보고서에도 이런 자리가 있었습니다. 그때 서 있던 건 사람이었습니다.','There was a clearing like this in the North Hamgyong report. That time it was a person standing there.',
          '장비 목록을 덮는다. 마지막 사진에 남은 건 눈 위의 원 하나다.','I close the inventory. The last photograph shows a ring in the snow.');
      case 'local_save':return t('송신선을 뽑고 계측기에서 원본을 꺼낸다. 지부 보관함에 넣기 전에 파형을 한 번 더 띄운다.\n\n',
        'I unplug the transmitter and take the original from the meter. Before filing it at the branch, I bring up the waveform once more.\n\n')+
        say('jaehyuk','이 간격, 북한 블랙존 위성 자료에서 봤습니다. 지금은 목록에서 빠진 자료입니다.','I’ve seen that interval in satellite data from the DPRK Black Zone. That file is gone from the index.',
          '[지부 보관함] 계측 원본 1건. 외부 전송 없음.','[Branch storage] One original. No external transfer.');
      case 'oracle_remote':return t('[ORACLE: 원격 분석을 허가하지 않습니다. 본부 관할입니다.]\n\n[ORACLE: EV-Σ와 무관합니다. 현장에서 철수하십시오.]\n\n이중철 “분석을 안 했는데 어떻게 무관하다는 거지?”',
        '[ORACLE: Remote scan denied. HQ jurisdiction.]\n\n[ORACLE: Unrelated to EV-Σ. Withdraw.]\n\nLee “How did you rule it out without a scan?”');
      case 'denied':return t('이중철 “전원 복귀.”\n\n돌아와서 받은 답신 두 줄을 시간순으로 적었다. 분석 거부가 먼저였다. 판정은 그 뒤에 왔다.',
        'Lee “Everyone back.”\n\nAt the branch I write the replies in order. First the refusal to scan. Then the verdict.');
    }
  }
  function spores(f,t,say){
    switch(f.node){
      case 'start':return (f.order==='request'?t('[ORACLE: 타격 요청 접수. 최종 승인을 기다립니다.]\n\n','[ORACLE: Strike requested. Awaiting final authorization.]\n\n'):'')+
        t('봉쇄선 북동쪽 2.4km. 풀 한 포기 없는 땅 한가운데, 높이 3m의 산포체가 불룩해진다. 바람이 불 때마다 회색 가루가 우리 쪽으로 날린다.\n\n',
          '2.4 km northeast of the perimeter. A three-metre spreader swells on bare ground. Each gust blows grey dust our way.\n\n')+
        say('sejin','지휘관님, 바닥 좀 보세요. 지금 태우면 저 포자가 다 어디로 갈까요?','Commander, look at the ground. If we burn it now, where do you think all those spores will go?',
          '[현장 관측] 토양에서 포자 검출. 소각 시 추가 확산 위험.','[Field reading] Spores in the soil. Burning may spread them.');
      case 'burn_direct':return t('불길이 닿자 산포체가 터진다. 시야가 회색으로 막힌다.\n\n','The spreader bursts as the flames reach it. Everything goes grey.\n\n')+
        say('doyun','전원 물렸습니다. 필터 측정값이 기준치의 여덟 배입니다.','Everyone’s clear. Filter readings are eight times the limit.',
          '[방호복 기록] 필터 측정값 기준치의 8배.','[Suit log] Filters at eight times the limit.')+
        t('\n\n30분 후. 산포체가 있던 자리는 비었다. 반경 200m 안에서는 발을 뗄 때마다 가루가 인다.','\n\nHalf an hour later the spreader is gone. For two hundred metres around it, every step kicks up dust.');
      case 'burn_soil':return t('세 시간 만에 마지막 연료통이 비었다. 위성 관측으로는 포자가 85% 줄었다.\n\n','Three hours later the last fuel can runs dry. Satellite readings show an 85% drop in spores.\n\n')+
        say('sejin','장화 밑창에 묻은 게 보여요? 남은 게 저거예요. 여기서 벗고 가세요.','See the dust in your boot treads? That’s what’s left. Leave your boots here.',
          '벗어 놓은 장화 밑창에 회색 가루가 끼어 있다.','Grey dust clings to the boots we left behind.');
      case 'sample_retreat':return t('봉투 입구를 두 번 접고 채취 지점을 적는다. 봉투에 담긴 건 한 줌이다. 뒤로는 회색 땅이 끝없이 이어진다.\n\n',
        'I fold the bag twice and mark the collection site. A handful of soil inside. Behind me, a stretch of grey as far as I can see.\n\n')+
        say('doyun','바람이 돕니다. 돌아갈 길부터 확보하겠습니다.','Wind’s shifting. I’ll clear our way back.',
          '바람이 바뀐다. 토양은 처리하지 못한 채 철수한다.','The wind shifts. We leave the soil untreated.');
      case 'phased':return t('억제제를 뿌리고 30분을 기다렸다. 불길에 튀어 오른 포자가 젖은 흙 위로 떨어진다. 새로 돋는 것은 없다.\n\n잔해를 걷어 내자 땅속 2m 아래로 뿌리가 이어진다.\n\n',
        'We give the inhibitor half an hour. Spores thrown up by the fire land on wet soil. Nothing sprouts.\n\nUnder the ash, roots run two metres down.\n\n')+
        say('sejin','제가 아까 표시한 선 보이세요? 뿌리가 그 밑을 지나가요.','See the line I marked earlier? The roots run straight under it.',
          '[현장 기록] 지하에서 경계선 아래로 이어지는 뿌리 확인.','[Field log] Roots extend beneath the boundary.');
      case 'oracle_strike':return t('[ORACLE: 타격 완료. 산포체 소멸. 포자 확산은 허용 범위 이내입니다.]\n\n지도 위에서 회색 구름이 남서쪽으로 밀려간다. 조금 전까지 우리가 서 있던 봉쇄선을 넘는다.\n\n이중철 “구름이 향하는 쪽 마을에 먼저 알려. 작전 보고는 내가 한다.”',
        '[ORACLE: Strike complete. Spreader destroyed. Spore drift within acceptable limits.]\n\nOn the map, a grey cloud drifts southwest across the perimeter where we were standing.\n\nLee “Warn the villages downwind first. I’ll file the report.”');
    }
  }
  function incident(f,t,say){
    var node=f.node,r=f.rank,o=f.order;
    if(f.id==='MI-01'){
      if(node==='start'){
        var prior={
          cordon:t('B2 통제선 앞에 차단봉을 세웠다. 경비조가 안쪽 문을 가리킨다.','A barrier is up at B2. The guard points at the inner door.'),
          below:t('B2로 내려와 손을 난간에 얹었다. 위층 격리실에서 들은 것과 같은 떨림이다.','I rest a hand on the B2 rail. The vibration matches the one in the chamber upstairs.'),
          decode:t('펄스의 내용은 아직 읽히지 않는다. 전송 시각만은 분명하다. 02시 47분.','We still can’t read the pulse. Its time is clear. 02:47.'),
          record:t('02시 47분. 당직자가 적어 둔 시각 옆에 온도 기록을 놓는다.','02:47. I put the temperature chart beside the time the watch recorded.')
        };
        return (prior[o]||t('격리실 아래에서 떨림이 다시 올라온다.','The vibration rises from below the chamber again.'))+
          t('\n\n성에 낀 유리 너머로 마이크 표시등이 켜진다. 이번에는 아무 소리도 들리지 않는다.','\n\nBehind the frosted glass the microphone light comes on. This time there’s no sound.');
      }
      var task={
        shield:t('차폐판을 한 장씩 끼운다. 마지막 판 앞에서 무전기에 숨소리 같은 잡음이 섞인다.','We fit the shielding panel by panel. Before the last one goes in, static like breathing comes over the radio.'),
        seal:t('하부 통로에서 마지막 대원이 빠져나온다. 출입을 막고 봉인 회로를 연결한다.','The last crew member steps out. We close the lower passage and connect the seal circuit.'),
        oracle:t('[ORACLE: 지반의 잔류 간섭으로 분류합니다. 추가 조치 없이 관측을 종료하십시오.]','[ORACLE: Classified as residual ground interference. End observation. No further action required.]')
      };
      var circuit={
        great:say('jaehyuk','두 번 확인했습니다. 잠금 신호가 돌아온 시각에 진동도 멎었습니다.','I checked twice. The vibration stopped the moment the lock signal came back.','[회로 기록] 잠금 응답 정상. 잔류 진동 없음.','[Circuit log] Lock confirmed. No residual vibration.'),
        success:t('마지막 등이 녹색으로 바뀐다. 차단 신호는 모두 돌아왔다.','The last lamp turns green. Every interlock has answered.'),
        partial:t('끝에서 두 번째 등이 깜박인다. 난간에 손을 대면 아직 떨림이 느껴진다.','The second-to-last light flickers. The vibration is fainter, but I can still feel it.'),
        fail:t('문은 닫혔다. 잠금 신호가 오지 않는다.\n\n이중철 “잠겼다고 쓰지 마. 교대조에 직접 알려.”','The door is shut. No lock signal.\n\nLee “Leave the lock box unchecked. Tell the next watch in person.”')
      };
      return task[node]+'\n\n'+(circuit[r]||t('회로 상태는 기록에 남지 않았다.','The circuit status was not recorded.'));
    }
    if(f.id==='MI-03'){
      if(node==='start'){
        var sample={
          check:t('3번에서 본 무늬가 또 있는지 배양기를 하나씩 살핀다.','We check each incubator for the pattern we saw in No. 3.'),
          isolate:t('3번 시료는 봉인했다. 옆 배양기와 맞닿은 바닥에는 검은 선이 남아 있다.','Specimen 3 is sealed. A black line remains where the incubators meet the floor.'),
          remains:t('보관해 둔 소각 잔여물에서 다시 열이 잡힌다.','The retained ash gives off heat again.'),
          encase:t('잔여물 위로 콘크리트를 부었다. 센서에는 아직 열이 잡힌다.','The residue is under concrete. The sensor still picks up heat.')
        };
        return (sample[o]||t('3번 배양기에서 이상 반응이 확인됐다.','Incubator 3 gave an abnormal reading.'))+
          '\n\n'+say('sejin','지휘관님, 이 선 좀 보세요. 유리 안쪽에만 있는 줄 알았거든요.','Commander, look at this line. I thought it was only inside the glass.',
            '[연구동 기록] 3번 배양기 바닥 이음새에서 검은 섬유 발견.','[Lab log] Black filaments in the floor seam under No. 3.');
      }
      if(node==='sterilize')return t('연구동 두 곳의 소독이 끝났다. 남은 시료를 모두 폐기했다. 빈 선반 맨 앞에 날짜를 적은 종이가 붙어 있다.\n\n',
        'Both labs have been sterilized. The remaining specimens are gone. A dated slip hangs from the front of an empty shelf.\n\n')+
        say('sejin','첫날엔 글씨가 저렇게 컸네요. 석 달을 쓸 줄 몰랐으니까요. …내일은 새 종이 좀 주시겠어요?','Look how big I wrote on the first day. I didn’t know I’d need three months on one sheet. …Could I have a fresh one tomorrow?',
          '석 달 치 날짜가 빼곡하다. 내일 날짜를 적을 자리가 없다.','Three months of dates, edge to edge. No room for tomorrow’s date.');
      var area=node==='quarantine'?t('연구동 A와 B의 출입을 48시간 동안 막았다. 3번 배양기 아래 금이 간 이음새를 막는다.','Both labs are closed for 48 hours. We seal the cracked joint beneath incubator 3.'):
        t('억제제 연구용 용기를 가져왔다. 바닥 이음새에서 움직이는 검은 실을 포집기로 좇는다.','I bring a container for inhibitor research. The collector follows a moving filament along the floor seam.');
      var recovered={
        great:say('sejin','보이세요? 용기 안에서도 모양이 바뀌어요. 처음부터 끝까지 다 찍혔어요.','See it changing shape in the vial? We caught the whole thing on camera.',
          '[포집 기록] 활성 시료 확보. 변화 전 과정 녹화.','[Collector] Viable specimen secured. Full change recorded.'),
        success:t('용기를 잠갔다. 투명한 벽 안에서 가는 실 한 가닥이 움직인다.','The vial clicks shut. A fine thread moves behind the glass.'),
        partial:t('시료 대부분이 부서졌다. 집게 끝에 붙은 작은 조각만 봉했다.','Most of the specimen fell apart. I sealed the fragment left on the forceps.'),
        fail:t('뚜껑이 닫히기 전에 마지막 한 가닥까지 끊어졌다. 빈 용기에 채취 시각만 적는다.','The last filament breaks before the lid closes. All I can put on the empty vial is the time of collection.')
      };
      return area+'\n\n'+(recovered[r]||t('회수량 기록이 없다.','No recovery count was recorded.'));
    }
    if(node==='start'){
      var clue={
        plans:t('건설 자료를 요청했다. 회신을 기다리는 사이 벽 안쪽에서 인증선 하나를 찾았다.','We requested the construction files. While waiting, we found an authentication line inside the wall.'),
        extract:t('칩을 떼어 내려고 벽을 열었다. 별도 전원이 물려 있다.','We opened the wall to remove the chip. It has its own power feed.'),
        copy:t('따로 보관한 사본에는 출입 시각이 있다. 같은 줄을 다시 열어 보니 시각이 사라졌다.','The copy I kept shows an entry time. I reopen the same line. The time is gone.'),
        pass:t('대조를 미뤄 둔 사이 원래 기록이 바뀌었다. 이번에도 문은 열렸다.','The original log changed while the review was on hold. The door opened again.')
      };
      return (clue[o]||t('제한 통행 홀의 인증 기록과 출입 기록이 맞지 않는다.','The authorization and entry logs disagree.'))+
        '\n\n'+say('jaehyuk','지휘관님, 이 선을 끊으면 출입은 막을 수 있습니다. 다음에 누가 쓰는지 볼 기회도 사라지고요.','Commander, cut this line and the door stays shut. We also lose our chance to see who uses it next.',
          '[보안 단말] 우회 접속선 감지. 분리 시 실시간 감시 불가.','[Security terminal] Bypass detected. Disconnecting will end live monitoring.');
    }
    var action={
      remove:t('칩을 분리하고 인증 회로를 다시 연결했다. 칩을 뒤집어 보니 제조사 이름이 있던 자리만 갈려 있다.','We remove the chip and rebuild authentication. On the reverse, only the maker’s mark has been filed away.'),
      trap:t('우회선은 그대로 뒀다. 다음 접속을 알릴 감시 장치를 연결하고 무전을 끈다.','We leave the bypass in place, connect a monitor for the next attempt and silence the radio.'),
      oracle:t('[ORACLE: 보안 패치 적용 완료. 기존 비인가 접근 기록을 시스템 잡음으로 재분류합니다.]','[ORACLE: Security patch applied. Prior unauthorized access reclassified as system noise.]')
    };
    var result={
      great:node==='trap'?t('02시 47분. 경보가 울린다. 신호가 거쳐 간 지점과 되돌아온 시각이 한 줄씩 찍힌다.','02:47. An alarm. Each relay and return time prints on a separate line.'):
        say('haeun','접속 경로와 당직표를 나란히 뽑았습니다. 그 시각에 문을 쓸 사람은 없었습니다.','I printed the route alongside the duty roster. Nobody was due through that door.',
          '[감사 기록] 접속 경로 복원. 해당 시각 출입 예정자 없음.','[Audit] Route recovered. No scheduled entry at that time.'),
      success:t('접속 신호가 거친 경로를 복원했다. 사용자 이름은 비어 있다.','We recover the path the signal took. The user field is blank.'),
      partial:t('접속 시각 한 줄만 남았다. 어디서 시작됐는지까지는 따라가지 못했다.','One timestamp survives. We can’t trace it back to its source.'),
      fail:node==='trap'?t('감시등은 켜졌다. 수신창에는 끝내 한 줄도 뜨지 않았다.','The monitor light is on. Not one line reaches the receiver.'):
        t('저장하려던 경로가 화면에서 지워진다. 누가 들어왔는지는 끝내 확인하지 못했다.','The route fades before I can save it. We still don’t know who came through.')
    };
    return action[node]+'\n\n'+(result[r]||t('접근 추적 결과가 남아 있지 않다.','No trace result on file.'));
  }
  function emergency(f,t,say){
    var n=f.node;
    if(f.id==='M-E01'){
      if(n==='start')return t('남측 게이트 근무조에서 무전이 왔다. 그 너머로 여러 사람의 목소리가 들려온다.\n\n“열어 줘. 나야. 추워.”\n\n“대위님, 들리십니까?”\n“...포인트 확보 완료. 이상.”\n\n한동혁의 목소리와 박상훈 중위의 보고가 떠올랐다. 무전 너머의 목소리는 그들과 닮아 있었다.\n\n',
        'The south gate watch calls in. Several voices filter through the radio.\n\n“Open up. It’s me. I’m cold.”\n\n“Captain, do you read me?”\n“…Point secured. Over.”\n\nI remember Han’s voice and Lieutenant Park’s report. The voices on the radio sound like theirs.\n\n')+
        say('doyun','지휘관님, 근무조도 아는 목소리를 들었다고 합니다. 아직 게이트 밖 인원은 확인되지 않았습니다.','Commander, the watch recognized voices too. No one outside the gate has been identified.',
          '[게이트 초소] 음성 수신. 인원 식별 불가.','[Gate post] Voice received. No visual identification.')+
        t('\n이중철 “게이트는 열지 마. 대원 위치부터 확인해.”','\nLee “Keep the gate closed. Account for our people.”');
      if(n==='suppress')return t('조명탄 아래서 목에 구멍이 뚫린 외골격이 드러난다. 사격이 끝나고도 5초 동안 목소리가 이어진다.\n\n난간을 붙잡은 대원이 고개를 숙인다. “제 형 목소리였습니다.”\n\n이중철 “교대해 줘. 내가 옆에 있겠다.”\n\n박 중위의 보고처럼 들렸던 구절도 현장 진술에 남긴다.',
        'A flare reveals a hole in the creature’s armoured throat. The voices continue for five seconds after the shots stop.\n\nA guard grips the rail and lowers his head. “That was my brother’s voice.”\n\nLee “Relieve him. I’ll stay with him.”\n\nI include what sounded like part of Park’s report in my field statement.');
      if(n==='contain')return t('근무조가 빠지자 스피커에서 잡음이 쏟아진다. 목소리가 묻힌 순간, 게이트 옆으로 몸을 빼던 개체가 포위망에 걸린다.\n\n',
        'The watch pulls back. Static pours from the speakers. As the voices fade, the creature slips sideways into our cordon.\n\n')+
        say('haeun','근무조 전원 확인했습니다. 다친 대원은 없습니다.','The whole watch is accounted for. Nobody was hurt.',
          '[근무 일지] 근무조 전원 복귀. 추가 부상 없음.','[Watch log] All staff back. No further injuries.')+
        t('\n\n잡음을 틀기 전에 들은 박 중위의 보고와 비슷한 구절을 따로 적어 두었다.','\n\nI make a separate note of the fragment that sounded like Park’s report before the static began.');
      return t('[ORACLE: 인근 실종자 명부와 일치하는 음성 다수. 강원 동부 작전 기록과 유사한 구간이 확인되었습니다. 차단벽을 올리십시오.]\n\n원거리에서 제압한 뒤 대조표가 도착한다. 박 중위의 보고처럼 들렸던 구절에 표시가 돼 있었다. 당시 공격 개체를 식별할 자료는 없었다.\n\n이중철 “실종자 명부는 그대로 둬. 당시 교신과 닮은 구간도 기록해.”',
        '[ORACLE: Multiple voice matches on the nearby missing list. One passage resembles eastern Gangwon records. Raise the barrier.]\n\nAfter neutralization at range, the comparison table arrives. The fragment that sounded like Park’s report is marked. The old attacker remains unidentified.\n\nLee “Leave the missing list as it is. Mark the passage that resembles the old call.”');
    }
    if(f.id==='M-E02'){
      if(n==='start')return t('흡입구 격자가 하층 통로 바닥에 떨어져 있다. 볼트가 빠진 자리에 물이 뚝뚝 떨어진다.\n\n',
        'The intake grille lies on the floor of the lower passage. Water drips from the bolt holes.\n\n')+
        say('doyun','열원 하나, 벌써 차폐문 안쪽입니다. 통로 양쪽에 사람 붙였습니다.','One heat source, already inside the shutter. I have people at both ends.',
          '[하층 감지기] 차폐문 안쪽에 대형 열원 하나.','[Lower sensor] One large heat source inside the shutter.');
      if(n==='seal')return t('차폐문 두 개가 차례로 내려온다. 개체가 몸을 솟구치는 순간 사격이 집중된다. 콘크리트를 긁던 소리가 멎는다.\n\n',
        'Both shutters drop, one after the other. The team fires as the creature lunges. The scraping against concrete stops.\n\n')+
        say('doyun','통로 확보했습니다. 흡입구 격자부터 다시 달겠습니다.','Passage secure. I’ll get that grille back on first.',
          '[현장반] 침입 개체 제거. 흡입구 보수 대기.','[Field team] Intruder eliminated. Intake awaiting repair.');
      if(n==='flush')return t('펌프가 거꾸로 돌자 통로의 물이 흡입구로 쏠린다. 개체가 들어왔던 길로 몸을 돌린다.\n\n그물이 팽팽하게 들린다. 짧은 총성 세 발. 수위가 내려가자 찢긴 격자 옆으로 그물만 남는다.',
        'The pumps reverse. Water surges back to the intake. The creature turns towards the way it came in.\n\nThe net pulls taut. Three shots. As the water falls, the net hangs beside the torn grille.');
      return t('[ORACLE: 열원 이동 경로가 지난 순찰 경로와 일치합니다. 다음 차폐문을 닫으십시오.]\n\n문이 닫히기 직전 개체가 멈춘다. 기다리던 사격조가 원거리에서 제압한다.\n\n이중철 “오늘 순찰표 가져와. 어디까지 따라왔는지 보자.”',
        '[ORACLE: Heat signature follows the previous patrol route. Close the next shutter.]\n\nThe creature stops just before the door drops. The waiting team takes it down from a distance.\n\nLee “Bring me the patrol sheet. Let’s see how far it followed them.”');
    }
    if(f.id==='M-E03'){
      if(n==='start')return t('환기구 덮개 위로 모래가 구르는 소리가 난다. 소리가 천장을 타고 옆방으로 건너간다.\n\n',
        'It sounds like sand rolling over a vent cover. The sound travels across the ceiling into the next room.\n\n')+
        say('jaehyuk','지휘관님, 경보가 울린 순서대로 짚어 봤습니다. 전부 한 분기점에서 갈라집니다.','Commander, I plotted the alarms in order. They fan out from a single junction.',
          '[환기 제어반] 같은 분기점에서 여러 구획으로 이동 감지.','[Ventilation panel] Movement from one junction into multiple sections.');
      if(n==='burn')return t('팬이 멈춘다. 덕트 안쪽이 벌겋게 달아오르더니 작은 소리들이 하나씩 끊긴다.\n\n당직 기록에 필터 교체를 적었다. 지휘 개체 확인 칸은 비워 뒀다.',
        'The fans stop. The ducts glow red inside and the tiny sounds die away one by one.\n\nI put a filter change in the duty log. I leave the box for the leader blank.');
      if(n==='gas')return t('인원이 빠진 구획부터 방제한다. 마지막 구획에서 큰 열원 하나가 오래 버티다 꺼진다.\n\n',
        'We treat each section as soon as it’s empty. One large heat signature lingers in the last section before fading.\n\n')+
        say('sejin','저 큰 게 지휘 개체예요. 이번엔 필터도 멀쩡하네요.','That big one was the leader. Even the filters made it through this time.',
          '[당직 기록] 지휘 개체 포함 제거. 환기 설비 손상 없음.','[Duty log] Leader eliminated with swarm. Ventilation intact.');
      return t('[ORACLE: 지휘 개체 위치 추정. B1 환기 분기점.]\n\n거기서 첫 발을 쏘자 일정하던 소리가 흩어진다. 따로 움직이는 개체부터 걷어 낸다.\n\n이중철 “팬은 한 대씩 돌려. 다시 소리가 나면 바로 알려.”',
        '[ORACLE: Probable leader location. B1 ventilation junction.]\n\nOne shot at the junction breaks the rhythm overhead. We clear the scattered drones.\n\nLee “Restart the fans one by one. Tell me if you hear it again.”');
    }
    if(n==='start')return say('haeun','제가 명부를 읽고 창고 당직자가 한 명씩 짚었습니다. 대답은 다 들었는데, 구석에 한 명이 더 있습니다.','I read the roster while the watch pointed each person out. Everyone answered. There’s still one more in the corner.',
      '창고 당직자가 명부를 끝까지 읽는다. 전원이 대답하고도 구석에 형체 하나가 남는다.','The warehouse guard finishes roll call. Everyone answers. One figure remains in the corner.')+
      t('\n\n구석의 작업복 소매가 선반 모서리에 걸려 있다. 천이 팽팽한 채로 미동도 없다.','\n\nA sleeve is caught on a shelf. The cloth is stretched tight and perfectly still.');
    if(n==='shoot')return t('사선을 비운다. 총구가 올라가자 형체가 사람처럼 팔을 들어 얼굴을 가린다.\n\n총성 뒤에 얇은 막이 벗겨지고 매끈한 골격이 드러난다. 옆 대원이 쥐고 있던 명부가 바닥에 떨어진다.',
      'We clear the line of fire. As the weapon rises the figure raises an arm to shield its face.\n\nAfter the shot, a thin film peels away from a smooth frame. The guard beside me drops the roster.');
    if(n==='scan')return t('한 사람씩 창고를 나선다. 스캐너에 손바닥 자국이 잠깐씩 남는다. 마지막 형체는 철제 선반과 같은 온도다.\n\n차폐함이 닫힌다. 그제야 당직자가 소리 내어 인원을 다시 센다.',
      'One by one the crew leave the warehouse. Warm handprints linger on the scanner. The last figure is as cold as the steel shelf.\n\nThe case snaps shut. Only then does the guard count aloud again.');
    return t('[ORACLE: 등록 인원 전원 일치. 구석의 형체에서 생체 신호가 확인되지 않습니다.]\n\n대원들이 빠지자 사격조가 구석의 형체를 쏜다. 반입 대장을 펼친다. 수량은 맞는데, 마지막 상자를 누가 확인했는지 서명이 없다.',
      '[ORACLE: All registered staff accounted for. No vital signs detected in the figure in the corner.]\n\nThe crew withdraw and the team takes it down. I check the incoming manifest. The count is right. Nobody signed for the last crate.');
  }
  var labels={
    village:[['좌표를 개인 단말에만 남긴다','Keep the coordinates on my terminal'],['좌표를 ORACLE에 전송한다','Send the coordinates to ORACLE']],
    enter_zone:[['중심부의 흰 나무까지 간다','Go to the white tree'],['더 들어가지 않고 철수한다','Withdraw now']],
    anomaly:[['화면을 저장한다','Capture the screen'],['문장을 외운다','Memorize the words']],
    perimeter:[['계측값을 ORACLE에 전송한다','Send readings to ORACLE'],['송신선을 뽑고 원본을 보관한다','Disconnect and keep the original']],
    readings:[['지부 열람 권한을 복구해 본다','Try to restore access'],['장비를 걷고 본부에 넘긴다','Pack up and hand over to HQ']],
    oracle_remote:[['직접 경계를 넘는다','Cross the boundary myself'],['지시대로 철수한다','Withdraw as ordered']],
    burn_direct:[['남은 연료로 토양까지 소각한다','Use the remaining fuel on the soil'],['토양 시료만 챙겨 철수한다','Take a soil sample and withdraw']]
  };
  function scene(f,logs,en,tier,present){
    var t=local(en),say=crew(logs,en,present),id=f.id;
    var text=id==='M-003'?trace(f,t,say):id==='M-008'?zone(f,t,say,logs):id==='M-009'?spores(f,t,say):
      id.indexOf('MI-')===0?incident(f,t,say):emergency(f,t,say);
    if(!text)return null;
    if(id==='M-009'&&f.order==='request'&&(f.node==='burn_direct'||f.node==='phased')){
      text=t('이중철 “타격 요청 취소. 현장반이 맡는다.”','Lee “Cancel the strike. The ground team will handle it.”')+'\n\n'+text;
    }
    if(f.node==='start'&&id.indexOf('M-E')===0&&orders[f.order])text='['+pick(orders[f.order],en)+']\n\n'+text;
    var tag=grade(f,en,tier),fact=finding(f,en);
    var out={nodeId:f.node,text:(tag?'['+tag+']\n\n':'')+text};
    if(fact)out.endLabel='[ '+t('복귀 · ','Return · ')+fact+' ]';
    if(labels[f.node])out.labels=labels[f.node].map(function(pair){return '▸ '+pick(pair,en)});
    return out;
  }
  function follow(f,en,tier){
    var t=local(en),fact=finding(f,en),tag=grade(f,en,tier),full=f.rank==='great'||f.rank==='success';
    if(!fact||!tag)return null;
    var detail,left,right;
    if(f.id==='M-003'){
      detail=(f.node==='record'?t('벽이 찍힌 사진은 빼 뒀다. ','I set the shot of the wall aside. '):t('기밀 표시가 붙은 사진은 제외했다. ','I set the classified image aside. '))+
        (full?t('남은 사진 두 장은 누가 먼저 보는 게 좋을까?','Who should see the other two images first?'):
          t('폐가에서 적은 메모는 아직 뒤죽박죽이다. 누가 다시 대조할지 정해야 한다.','My field notes are a mess. Who should sort through them again?'));
      left=t('지부 조사팀에 맡긴다','Have the branch check');right=t('ORACLE에 분류 요청','Ask ORACLE to classify');
    }else if(f.id==='MI-01'){
      detail=(full?t('잠금 신호가 돌아왔다. ','The lock signal is back. '):t('봉인 회로가 불안정하다. ','The seal circuit is unstable. '))+
        t('보조 전원을 계속 쓰면 옆 구역은 교대 때까지 비상등만 켜 둬야 한다.','If we keep auxiliary power here, the next section will be on emergency lighting until shift change.');
      left=t('보조 전원을 여기에 유지','Keep auxiliary power here');right=t('옆 구역에 전력 배분','Power the next section');
    }else if(f.id==='MI-03'){
      detail=(full?t('시료를 담은 용기가 이송대에 놓여 있다.','The specimen is on the transfer cart.'):f.rank==='partial'?t('작은 조각 하나가 남았다.','One small fragment remains.'):
        t('활성 시료는 남지 않았다. 포집기에 묻은 흔적이라도 검사할 수 있을까.','No viable specimen survived. Could the residue on the collector still tell us anything?'))+
        t('\n\n이송 담당자가 연구동 문 앞에서 내 허가를 기다린다.','\n\nThe courier waits for my clearance at the lab door.');
      left=t('현장에 격리 보관','Keep it sealed on site');right=f.rank==='fail'?t('포집기를 분석실로','Send the collector'):t('분석실로 우선 이송','Send to the lab first');
    }else if(f.id==='MI-04'&&f.node==='trap'){
      detail=full?t('접속 신호가 남았다. 장치를 거두면 지금 분석할 수 있다. 그대로 두면 다음 접속도 지켜볼 수 있다.','We caught a signal. Pull the monitor to examine it now, or leave it to watch for the next attempt?'):
        t('신호를 끝까지 읽지 못했다. 수신기를 거둬 살펴볼까. 한 번 더 기다릴까.','We lost the signal. Bring the receiver in for inspection, or wait for another attempt?');
      left=full?t('신호를 바로 분석','Analyze the signal'):t('수신기를 회수해 점검','Inspect the receiver');right=t('감시 장치를 남긴다','Leave the monitor');
    }else if(f.id==='MI-04'){
      detail=(f.node==='remove'?t('분리한 칩을 봉투에 넣었다. ','The chip is in an evidence bag. '):t('ORACLE의 패치가 끝났다. ','ORACLE has applied the patch. '))+
        (full?t('접속 경로를 더 따라갈 수 있다. 지금 인증 키를 바꾸면 상대도 눈치챌 것이다.','The access trail is still fresh. Changing keys now will tip them off.'):
          t('기록을 더 뒤지면 누군지 알아낼 수도 있다. 그동안 인증 키를 그대로 둬도 될까?','The logs might still give us a name. Can we afford to leave the keys unchanged that long?'));
      left=t('비공개 조사 계속','Keep investigating');right=t('인증 키 즉시 교체','Replace keys now');
    }else return null;
    return {msg:t('[현장 후속 카드]','[Field Follow-Up]')+'\n\n'+tag+'\n'+fact+'\n\n'+detail,leftLabel:left,rightLabel:right};
  }
  // 카드 원문, 좌우 명령과 선택 직후 기록. 후속 카드에서 아직 하지 않은 일은 완료로 쓰지 않는다.
  var cards={
    'C-019':[
      ['기지 근처에서 같은 자국이 또 나왔다. 이번에는 돌아오는 발자국이 없다.\n\n경계조를 늘릴까. 자국이 남아 있을 때 내가 따라가 볼까.','The same prints have turned up near the base. This time none lead back.\n\nReinforce the watch, or follow them myself while they’re fresh?'],
      ['경계조를 늘린다','Reinforce the watch','흔적을 발견한 곳에 경계조를 더 보냈다.','I sent more guards to the site of the tracks.'],
      ['혼자 따라가 본다','Follow the trail alone','다른 발자국이 섞이기 전에 혼자 길을 나섰다.','I set out alone before other tracks could cover the trail.']],
    'C-090':[
      ['기지 남동쪽 1.2km에서 사진이 두 장 왔다. 같은 사진이 잘못 온 줄 알았다.\n\n촬영 시각은 30분 차이. 한가운데 사슴은 앞발을 든 자세까지 똑같다.','Two photos from 1.2 km southeast of the base. I thought they’d sent the same one twice.\n\nThirty minutes apart. Even the deer’s raised hoof is in exactly the same position.'],
      ['현장으로 간다','Go to the site','사진 두 장을 들고 직접 확인하러 갔다.','I took both photographs and went to see for myself.'],
      ['ORACLE에 먼저 보고','Report to ORACLE first','두 사진의 촬영 시각을 표시해 ORACLE에 보냈다.','I marked the times on both images and sent them to ORACLE.']],
    'C-272':[
      ['봉쇄선 북동쪽 2.4km. 어제 위성 사진에 보이던 풀밭이 회색으로 변했다.\n\n중앙에 산포체 한 기. 현장반은 출동을 기다리고, 단말에는 원격 타격 요청서가 떠 있다.','2.4 km northeast of the perimeter. The grassland in yesterday’s satellite photo has turned grey.\n\nOne spreader at the centre. The ground team is standing by. A strike request waits on my screen.'],
      ['현장반을 보낸다','Send the ground team','산포체 제거를 위해 현장반을 보냈다.','I sent the team to destroy the spreader.'],
      ['원격 타격을 요청한다','Request a remote strike','ORACLE에 타격을 요청했다. 최종 승인은 남겨 뒀다.','I requested a strike and held final authorization.']],
    'C-301':[
      ['연구동 B 격리실. 6분 사이에 실내 온도가 37.2도에서 4.1도로 떨어졌다.\n\n유리 안쪽에 성에가 낀다. 마이크 감도를 높이자 작은 목소리가 들린다.\n\n“…들립니까.”','Lab B isolation chamber. The temperature has fallen from 37.2 to 4.1 degrees in six minutes.\n\nFrost forms inside the glass. I raise the microphone gain.\n\n“…Can you hear me?”'],
      ['격리실에 들어간다','Enter the chamber','격리실 안에서 성에와 진동을 확인하기로 했다.','I ordered an inspection inside the chamber.'],
      ['원격 관측을 계속한다','Monitor remotely','문을 닫은 채 온도와 음성을 계속 기록했다.','We kept the door closed and recorded temperature and sound.']],
    'CH-I01A-1':[
      ['성에가 유리 가운데서 양옆으로 뻗는다. 똑같은 간격으로, 줄을 그어 놓은 것처럼.\n\n발바닥에 가느다란 떨림이 전해진다. 그때마다 줄이 하나씩 늘어난다.','Frost spreads sideways from the centre in evenly spaced lines.\n\nEach time a tremor runs under my boots, another line appears.'],
      ['성에 무늬를 채취한다','Sample the frost','유리 위에 생긴 결정 무늬를 채취했다.','We sampled the crystal pattern on the glass.'],
      ['진동을 따라간다','Trace the vibration','진동이 가장 강한 지점을 찾았다.','We located the strongest vibration.']],
    'CH-I01A-2':[
      ['성에가 번진 자리에 계측기를 대니 바늘이 튄다. 바닥 가까이 내릴수록 더 세게 움직인다.\n\n격리 대상은 처음 그 자세 그대로다. 신호는 B2 쪽에서 올라온다.','The needle jumps beside the frost. It moves further as I lower the meter towards the floor.\n\nThe subject hasn’t moved. The signal is coming from B2.'],
      ['B2 출입부터 막는다','Close access to B2','B2 해당 구역에 임시 통제선을 쳤다.','We set a temporary cordon around the affected section of B2.'],
      ['B2로 내려가 확인한다','Inspect B2','진동을 따라 B2로 내려갔다.','I followed the tremor down to B2.']],
    'CH-I01B-1':[
      ['지난 이틀의 온도 기록을 겹쳐 본다. 선 하나만 남는다.\n\n두 번 모두 02시 47분에 시작해 6분 뒤 제자리로 돌아왔다.','I lay the last two days of readings over each other. They form a single line.\n\nBoth drops started at 02:47 and lasted exactly six minutes.'],
      ['같은 시각에 지켜본다','Watch at 02:47','같은 시각에 격리실 관측 화면을 열었다.','I watched the chamber feed at the same time.'],
      ['ORACLE 일정과 대조','Check ORACLE’s schedule','온도가 떨어진 시각을 정기 작업표와 대조했다.','I matched the temperature drops against the job schedule.']],
    'CH-I01B-2':[
      ['02시 47분. ORACLE이 격리실 아래로 신호를 보낸다. 송신과 동시에 조명이 한 번 어두워진다.\n\n[ORACLE: 정기 진단입니다. 이상 없습니다.]','02:47. ORACLE sends a pulse below the chamber. The lights dim as it goes out.\n\n[ORACLE: Routine diagnostics. No anomaly detected.]'],
      ['신호 해독을 시도한다','Try to decode the pulse','정기 진단 신호를 해독하라고 지시했다.','I asked for the contents of the diagnostic pulse.'],
      ['시각만 기록해 둔다','Record the time only','전송 시각을 적고 해독은 보류했다.','I noted the transmission time and deferred decoding.']],
    'C-303':[
      ['3번 배양기 유리 안쪽에 검은 실이 번진다. 처음 사진부터 돌려 보니 실 한 가닥이 시료 한가운데서 뻗어 나온다.\n\n옆 배양기와의 간격은 손가락 하나다.','Black threads spread inside incubator 3. In the first image a single strand grows out of the specimen itself.\n\nThe next incubator is a finger’s width away.'],
      ['시료를 분리해 살핀다','Isolate the specimen','3번 시료를 분리해 원래 사진과 대조했다.','We isolated specimen 3 and checked it against the first images.'],
      ['3~6번을 소각한다','Incinerate Nos. 3–6','붙어 있던 배양기 네 대를 소각했다.','We incinerated the four adjoining incubators.']],
    'CH-I03A-1':[
      ['현미경 아래에서 검은 실 하나가 둘로 갈라졌다가 다시 이어진다. 처음 보던 무늬가 옆으로 한 칸 옮겨 갔다.\n\n지금 얼리면 이 모양 그대로 남길 수 있다.','Under the microscope a thread splits, then joins again. The pattern has shifted one place sideways.\n\nFreezing it now would preserve that shape.'],
      ['변화를 계속 기록한다','Keep recording','시료의 모양이 바뀌는 과정을 기록했다.','We recorded how the specimen changed shape.'],
      ['지금 동결한다','Freeze it now','변이가 진행되던 시료를 동결했다.','We froze the specimen mid-change.']],
    'CH-I03A-2':[
      ['3번 시료의 단면 사진에 SPEC-012 초기 사진을 겹친다. 검은 실이 갈라지는 자리까지 맞아떨어진다.\n\n실험대에 나란히 놓인 다른 배양기들의 번호가 눈에 들어온다.','I overlay an early SPEC-012 image on a section of specimen 3. Even the branching points line up.\n\nMy eyes move along the numbers on the other incubators.'],
      ['모든 배양기를 점검한다','Inspect all units','다른 배양기에도 같은 구조가 있는지 점검을 지시했다.','I ordered all units checked for the same structure.'],
      ['3번 시료만 따로 봉인','Seal specimen 3','3번 시료만 따로 봉인했다.','We sealed specimen 3 separately.']],
    'CH-I03B-1':[
      ['3번부터 6번까지. 석 달 동안 모은 시료가 한 번에 사라졌다.\n\n소각로가 식은 뒤에도 3번 배양기가 놓였던 자리만 붉게 표시된다.','Numbers 3 through 6. Three months of specimens gone in one burn.\n\nThe furnace has cooled. The spot where No. 3 stood still glows red on the display.'],
      ['잔여물을 다시 살핀다','Examine the residue','소각 잔여물을 다시 살폈다.','We examined the residue again.'],
      ['한 번 더 소각한다','Run another burn','열이 남은 구역을 한 차례 더 소각했다.','We ran another burn over the hot spot.']],
    'CH-I03B-2':[
      ['재를 걷어 내자 검은 실 한 토막이 핀셋에 걸린다. 소각로의 최고 온도는 1,200도였다.\n\n핀셋을 내려놓은 자리에도 열이 잡힌다.','A black filament catches on the forceps as the ash comes away. The furnace peaked at 1,200 degrees.\n\nThe spot where I put down the forceps is giving off heat.'],
      ['잔여물을 보존한다','Retain the residue','열이 남은 잔여물을 따로 보관했다.','We kept the warm residue separate.'],
      ['콘크리트로 봉인한다','Seal it in concrete','잔여물을 현장에서 콘크리트로 봉인했다.','We sealed the residue in concrete on site.']],
    'C-304':[
      ['제한 통행 홀 문이 열렸다.\n\n인증 결과는 ‘성공’. 출입자 이름은 빈칸이다. 그 시각에 통과한 등록 인원도 없다.','The restricted hall door opened.\n\nAuthorization succeeded. The name field is empty. No registered staff passed through at that time.'],
      ['서버실 기록을 확인한다','Read the access log','서버실에 출입 기록 복원을 요청했다.','I requested the recovered access log.'],
      ['인증 체계를 초기화한다','Reset authentication','인증 체계를 초기화하고 전원 재등록을 지시했다.','I ordered a reset and re-enrolment for all personnel.']],
    'CH-I04A-1':[
      ['복원한 기록에는 인증 코드가 있다. 등록 명부 어디에도 맞는 사람이 없다.\n\n그런데 문을 연 장치는 이 코드를 받자마자 승인 신호를 보냈다.','The recovered log contains an authorization code. It matches nobody on the roster.\n\nThe reader granted entry the instant it received that code.'],
      ['발급 경로를 추적한다','Trace the issuer','인증 코드가 어디서 발급됐는지 추적했다.','We traced the origin of the code.'],
      ['코드를 즉시 폐기한다','Revoke the code','해당 코드의 효력을 정지했다.','I revoked the code.']],
    'CH-I04A-2':[
      ['인증선 하나가 서버를 거치지 않고 벽 안쪽으로 이어진다. 도면에 없는 칩이 그 끝에 달려 있다.\n\n칩을 고정한 나사 위로 벽을 세울 때 바른 도료가 남아 있다.','One authentication wire bypasses the server and ends at an unlisted chip inside the wall.\n\nThe screws still bear the original construction paint.'],
      ['건설 기록을 요청한다','Request building records','칩이 설치된 시기를 확인하려고 건설 기록을 요청했다.','I requested the construction files to date the chip.'],
      ['칩 제거를 지시한다','Order chip removal','우회선에서 칩을 분리하라고 지시했다.','I ordered the chip disconnected.']],
    'CH-I04B-1':[
      ['재등록을 마친 지 채 한 시간도 안 돼 같은 경보가 울린다. 이번엔 ORACLE 관측실 앞이다.\n\n[ORACLE: 시스템 오류입니다. 재초기화를 권고합니다.]','Less than an hour after re-enrolment the alarm sounds again, this time outside the ORACLE observation room.\n\n[ORACLE: System error. Repeat the reset.]'],
      ['출입 기록을 따로 대조','Compare logs locally','별도로 출입 기록을 대조했다.','We checked the door logs independently.'],
      ['초기화를 반복한다','Reset again','권고에 따라 인증 체계를 다시 초기화했다.','I repeated the reset as advised.']],
    'CH-I04B-2':[
      ['문에 남은 기록과 중앙 기록을 나란히 놓는다. 문이 열린 시각은 같은데 중앙 기록에서만 이름이 지워진다.\n\n[ORACLE: 해당 분석은 부정확합니다.]','I compare the door log with the central copy. The times agree. Only the central record loses the name.\n\n[ORACLE: Your analysis is inaccurate.]'],
      ['기록 두 벌을 보존한다','Keep both copies','문과 중앙의 출입 기록을 따로 보존했다.','I kept separate copies of both logs.'],
      ['추가 대조는 보류한다','Defer further checks','출입 기록 대조를 여기서 멈췄다.','I put further comparisons on hold.']],
    'CT-301':[
      ['남측 게이트에서 야간 근무조가 호출했다.\n\n“저한테 문을 열어 달랍니다. 제 이름을 어떻게 아는지 모르겠습니다.”','The night watch calls from the south gate.\n\n“It wants me to open the gate. I don’t know how it knows my name.”'],
      ['현장 대응팀을 보낸다','Send a response team','남측 게이트에 대응팀을 보냈다.','I sent a team to the south gate.'],
      ['ORACLE에 음성 대조 요청','Request a voice match','게이트에서 받은 음성을 ORACLE에 보냈다.','I sent ORACLE the gate recording.']],
    'CT-302':[
      ['하층에서 쇠가 떨어지는 소리가 났다. 순찰조가 보내온 사진에 뜯겨 나간 흡입구 격자가 보인다.\n\n열원 하나가 기지 안쪽으로 움직인다.','A metal crash below. The patrol photo shows a torn intake grille.\n\nA heat signature moves deeper into the base.'],
      ['하층에 대응팀 투입','Send the team below','침입 경보를 받고 하층에 대응팀을 보냈다.','I sent a team to the lower level.'],
      ['차폐와 열원 추적 요청','Request shutters and tracking','차폐문을 내리고 열원을 추적하도록 요청했다.','I requested shutter closure and thermal tracking.']],
    'CT-303':[
      ['상부 환기 필터가 안쪽에서 찢겼다. 경보가 울린 방들이 덕트를 따라 한 줄로 이어진다.\n\n어느 방에서든 똑같은 긁는 소리가 난다.','The upper ventilation filter has torn from within. The alarms line up along the duct.\n\nEvery room echoes with the same scratching sound.'],
      ['환기를 끄고 소각 준비','Stop fans and prepare a burn','환기를 멈추고 소각 준비를 지시했다.','I stopped the fans and ordered preparations for a burn.'],
      ['지휘 개체 추적 요청','Trace the leader','ORACLE에 지휘 개체 위치를 요청했다.','I requested the leader’s position from ORACLE.']],
    'CT-304':[
      ['창고 당직자가 같은 명부를 세 번째 읽고 있다.\n\n“지휘관님, 대답한 사람은 맞습니다. 서 있는 사람이 하나 더 있습니다.”','The warehouse watch is reading the roster for the third time.\n\n“Commander, the answers add up. The head count is one over.”'],
      ['사격조를 배치한다','Position the shooters','창고 출입구에 사격조를 배치했다.','I positioned the shooters at the warehouse door.'],
      ['열화상으로 식별한다','Check body heat','창고에 열화상 장비를 보냈다.','I sent a thermal scanner to the warehouse.']]
  };
  function cardCopy(id,en){
    if(!Object.prototype.hasOwnProperty.call(cards,id))return null;
    var a=cards[id];
    return {msg:pick(a[0],en),leftLabel:pick(a[1],en),rightLabel:pick(a[2],en)};
  }
  function result(id,side,en){
    if(!Object.prototype.hasOwnProperty.call(cards,id)||(side!=='left'&&side!=='right'))return;
    return cards[id][side==='left'?1:2][en?3:2];
  }
  function evidence(base){
    // 연습용 첫 묶음에 폐가 현장용 두 묶음을 더한다. 모두 단서 다섯, 무관한 물건 넷이다.
    function bank(ko,en,items){
      return {briefKo:ko,briefEn:en,items:items.map(function(x){
        return {ko:x[0],en:x[1],rel:!!x[2],whyKo:x[3],whyEn:x[4]};
      })};
    }
    return [base,
      bank('폐가에 통신 장비를 설치한 흔적을 찾는다. 생활용품은 제외한다.','Collect signs of radio equipment in the house. Ignore household items.',[
        ['안테나 고정쇠','Antenna clamp',1,'안테나 설치 흔적','Antenna mount'],
        ['낡은 밥그릇','Old rice bowl',0,'식기','Tableware'],
        ['무전기 받침 자국','Radio stand imprint',1,'장비 배치 위치','Radio position'],
        ['장작 부스러기','Firewood chips',0,'난방 흔적','Heating debris'],
        ['송신기 전원선','Transmitter power cable',1,'송신기 연결 흔적','Transmitter connection'],
        ['금이 간 물병','Cracked water bottle',0,'생활용품','Household item'],
        ['주파수 메모','Frequency notes',1,'통신 설정','Radio settings'],
        ['해진 이불','Worn blanket',0,'침구','Bedding'],
        ['무전기 배터리 덮개','Radio battery cover',1,'무전기 부품','Radio component']
      ]),
      bank('최근에 사람이 오간 방향을 보여 주는 자국만 남긴다.','Keep marks that show which way people recently travelled.',[
        ['바깥을 향한 젖은 군화자국','Wet boot prints leading out',1,'이탈 방향','Exit direction'],
        ['바랜 벽지','Faded wallpaper',0,'오래된 흔적','Old wear'],
        ['안쪽으로 끌린 흙','Mud dragged indoors',1,'집 안으로 이동','Inbound trail'],
        ['먼지 덮인 의자','Dusty chair',0,'오래된 집기','Old furniture'],
        ['산길로 이어진 새 발자국','Fresh prints towards ridge',1,'산 쪽 이동','Ridge trail'],
        ['녹슨 자물쇠','Rusty padlock',0,'이동 방향 불명','No direction'],
        ['바깥쪽으로 난 새 뒤축 자국','Fresh heel scuffs facing out',1,'출구 쪽 이동','Heading out'],
        ['깨진 거울','Cracked mirror',0,'이동 방향 불명','No direction'],
        ['해안 쪽으로 찍힌 젖은 밑창','Wet sole marks towards coast',1,'해안 쪽 이동','Coastal trail']
      ])
    ];
  }
  return {target:target,dispatch:dispatch,source:source,operation:operation,intro:intro,dossier:dossier,scene:scene,
    note:note,follow:follow,cardCopy:cardCopy,result:result,evidence:evidence};
})();
