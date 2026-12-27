// 귀환 시점에만 판정한다. 같은 임무에서도 실제로 마친 경로의 기록만 열 수 있다.
// 각 항목은 ORACLE 통지 사유와 현장 추가 기록이다. 인물의 재직 여부를 가정하지 않는다.
var FieldReview = (function(){
  var cases = {};
  function entry(id,nodes,koTitle,enTitle,koReason,enReason,koNote,enNote){
    if(!cases[id])cases[id]={};
    nodes.split(' ').forEach(function(node){
      cases[id][node]=[[koTitle,koReason,koNote],[enTitle,enReason,enNote]];
    });
  }
  entry('M-001','m1_flank doyun_joint','성체가 붙어 있던 자리','Point of contact',
    '오염원을 제거했습니다. 땅속에 남은 조직이 있는지 확인해야 합니다.',
    'The source was destroyed. The soil still needs to be checked for tissue.',
    '현장반이 돌아와서 소각 전후의 사진을 맞춰 봤다. 성체가 있던 자리보다 땅에 붙어 있던 부분이 훨씬 넓었다.\n\n“다음엔 이 선 바깥부터 파 보겠습니다.”',
    'The team lined up the photographs taken before and after the burn. The patch attached to the soil was much wider than the adult.\n\n“We’ll start digging outside this line next time.”');
  entry('M-001','m1_burn','재 위에 남은 점','A spot in the ash',
    '소각을 마친 구역에서 점액이 다시 관측됐습니다. 해당 구역을 감시 대상에 복귀시킵니다.',
    'Slime has reappeared in the burned area. Surveillance will resume.',
    '소각이 끝난 시각에 맞춰 위성 사진을 한 장씩 넘겼다. 처음엔 재에 섞인 얼룩인 줄 알았다. 세 장째부터 얼룩의 가장자리가 밖으로 번졌다.',
    'I stepped through the satellite images from the end of the burn. At first it looked like a stain in the ash. By the third frame its edges had spread.');
  entry('M-001','oracle','비어 있는 측정 칸','A missing reading',
    '원격 분석은 끝났습니다. 측정값이 없는 구간은 현장에서 재확인합니다.',
    'Remote analysis is complete. The section without a reading requires a field check.',
    '촬영 시각은 한 번도 끊기지 않았다. 비어 있는 건 드론이 가장 짙은 점액 위를 지날 때의 농도 한 칸뿐이었다.',
    'The timestamps ran without a break. Only the concentration reading from the pass over the thickest slime was missing.');
  entry('M-002','eliminate sejin_decoy analyze','응답을 기다린 시간','Waiting for an answer',
    '교신 기록을 확보했습니다. 같은 목소리를 쓰는 개체가 더 있는지는 확인되지 않았습니다.',
    'The transmission was recovered. We cannot yet rule out other specimens using the same voice.',
    '무전병이 녹음을 멈췄다.\n\n“여기요. 우리 쪽에서 대답할 차례가 되면 꼭 이만큼 기다립니다.”\n\n나는 그 빈 구간까지 남겨 두라고 했다. 목소리만 잘라 보내면 알아차리기 어려울 것 같았다.',
    'The radio operator paused the recording.\n\n“Here. Whenever it’s our turn to answer, it waits exactly this long.”\n\nI asked him to keep the silence. Anyone hearing just the voice would miss it.');
  entry('M-003','oracle_path','산길과 마을 사이','Between the trail and the village',
    '두 지점의 보행 패턴이 일치합니다. 그 사이의 이동 경로는 확인되지 않았습니다.',
    'The gait matches at both sites. The route between them remains unverified.',
    '지도에 산길과 마을을 찍자 단말이 두 곳을 직선으로 이었다. 선 한가운데가 절벽이었다.\n\n“이 선은 지워. 실제로 발자국을 확인한 데만 남겨 두고.”',
    'The terminal drew a line between the trail and the village. Halfway along it was a cliff.\n\n“Erase the line. Keep only the places where we found prints.”');
  entry('M-004','eliminate oracle jaehyuk_tech','건물 바깥쪽','Outside the building',
    '건물에 대한 조치는 끝났습니다. 인접 구역의 열원은 별도로 확인합니다.',
    'Work at the building is complete. Adjacent areas require a separate thermal sweep.',
    '열화상 사진을 책상 위에 펼쳤다. 마지막 사진은 건물 외벽에서 잘려 있었다.\n\n“옆 건물까지 한 장에 나오게 다시 찍어 줘. 골목 쪽이 안 보이는군.”',
    'I spread the thermal prints across the desk. The last one ended at the outer wall.\n\n“Get the next building in the frame too. I can’t see the alley.”');
  entry('M-005','mark retreat_data haeun_intel m5_cover','대열의 맨 뒤','The back of the swarm',
    '군체의 이동 자료를 받았습니다. 무리에서 떨어져 나간 개체는 추적을 계속합니다.',
    'Swarm movement data received. Stragglers remain under observation.',
    '나는 대열 맨 뒤의 드론에 표시를 해 뒀다. 영상을 거꾸로 돌려 보니 앞쪽보다 그놈이 먼저 방향을 틀었다. 다음 순찰조에는 뒤쪽도 화면에 담아 달라고 했다.',
    'I marked the drone at the back. Running the footage in reverse, I could see it had turned before the front row. I asked the next patrol to keep the rear in frame.');
  entry('M-006','record_retreat timed_survey sejin_field','바람이 바뀐 뒤','After the wind shifted',
    '포자 지대의 관측을 마쳤습니다. 풍향이 바뀌어 경계 지점을 다시 측정합니다.',
    'The spore survey is complete. A change in wind direction calls for a new perimeter reading.',
    '복귀한 대원이 지도에 그은 선을 지우려다 멈췄다.\n\n“올 때는 여기까지 안개가 내려왔습니다.”\n\n갈 때 그은 선도 남겨 뒀다. 그 사이에 우리가 세워 둔 차가 있었다.',
    'One of the returning scouts stopped just before erasing a line on the map.\n\n“On our way back the fog had reached here.”\n\nI kept the first line too. Our vehicle had been parked between them.');
  entry('M-007','assault report oracle_tactical','연구동 출입 명부','The research wing register',
    '연구동에 대한 작전이 끝났습니다. 출입 명부와 현장 인원 보고를 대조합니다.',
    'The operation at the lab has ended. The entry register will be checked against the field headcount.',
    '출입 명부 마지막 줄에는 날짜와 서명만 있고 퇴실 시각이 없었다.\n\n“이 사람은 어떻게 처리할까요?”\n\n“일단 비워 둬. 나갔다는 걸 확인한 사람이 있는지부터 알아보자.”',
    'The last line of the register had a date and signature but no departure time.\n\n“What do I put here, sir?”\n\n“Leave it blank. Find out if anyone saw them leave.”');
  entry('M-009','phased','봉쇄선 안쪽','Inside the perimeter',
    '산포체를 제거했습니다. 봉쇄선 아래로 뿌리가 뻗어 있어 해당 구간을 다시 조사합니다.',
    'The Seed Spreader was destroyed. Roots extend beneath the perimeter. The sector needs another survey.',
    '뿌리 사진에 봉쇄선을 그어 봤다. 선 안쪽으로 뻗은 뿌리가 사진 가장자리에서 잘렸다.\n\n“지휘관님, 안쪽 흙도 좀 채취해 봐도 될까요? 이 사진으론 뿌리가 어디까지 뻗었는지 알 수가 없어요.”',
    'I traced the perimeter on the photograph. A root extended inside the line and ran off the edge of the frame.\n\n“Commander, could we sample the soil on our side? We can’t tell how far the roots go from this picture.”');
  entry('M-009','burn_soil','소각선 끝의 흙','At the edge of the burn',
    '토양 소각을 마쳤습니다. 남은 포자의 분포를 확인할 때까지 관측을 계속합니다.',
    'The soil burn is complete. Monitoring continues until the remaining spores have been mapped.',
    '소각반이 마지막으로 불을 붙인 곳에 말뚝을 박았다. 귀환 사진에는 말뚝 바로 옆까지 이어진 장화 자국이 보였다. 바닥에 묻은 흙도 검사해 달라고 했다.',
    'The team drove a stake where the burn ended. In the photo I could see boot prints beside it. I asked the lab to test the dirt on those soles too.');
  entry('M-010','headshot net_capture lure_trap dive','추적 종료 지점','End of the trail',
    '추적 대상의 이동이 멎었습니다. 접근 경로는 수색이 끝날 때까지 열어 둡니다.',
    'The target has stopped moving. Its approach route will remain open to the search team.',
    '추적조가 올린 지도에는 우리가 따라간 길만 그려져 있었다.\n\n“처음 마주쳤을 때 저놈이 어느 쪽에서 왔는지 기억나나?”\n\n대원이 지도를 한 장 더 가져왔다. 첫 번째 지도는 거기서 끝났다.',
    'The map showed only the route we had followed.\n\n“Do you remember which way it came from when we first saw it?”\n\nThe scout brought another sheet. The first map ended there.');
  entry('MI-01','shield seal oracle','마지막 녹색등','The last green light',
    '격리실 점검을 마쳤습니다. 인접 구역에서 진동이 다시 발생하는지 확인합니다.',
    'Isolation check complete. Adjacent sections will be monitored for further vibrations.',
    '마지막 등이 녹색으로 바뀐 뒤에도 대원 한 명이 난간을 붙잡고 서 있었다.\n\n“손에 진동이 남아서요. 제 손이 떨리는 건지, 이게 아직 울리는 건지 모르겠습니다.”',
    'One of the guards kept a hand on the rail after the last light turned green.\n\n“I can still feel it, sir. I can’t tell if it’s my hand shaking or the rail.”');
  entry('MI-02','independent oracle','다시 들어온 화면','When the feed returned',
    '영상 수신이 정상화됐습니다. 녹화가 끊긴 구간은 순찰 기록과 대조합니다.',
    'The video feed is back online. Gaps will be checked against patrol records.',
    '복구한 영상 첫 장에 문이 반쯤 열려 있었다. 다음 장엔 닫혀 있었다. 당직실에 물어보니 그 문은 양쪽에서 밀면 다 열린다고 했다.',
    'In the first recovered frame the door was half open. In the next it was shut. The duty officer told me it swung both ways.');
  entry('MI-03','quarantine sterilize','세 번째 배양기','Incubator three',
    '연구동 방역을 마쳤습니다. 배양기 아래 배관은 별도로 검사합니다.',
    'Lab decontamination is complete. The pipes under the incubator require a separate check.',
    '연구원이 배양기를 밀어낸 자리에 거울을 넣었다. 바닥 이음새가 배관 뒤로 이어졌다.\n\n“여기까지 닦은 건 확인했는데요. 저 뒤에 뭐가 묻었는지는 배관을 들어 봐야 알아요.”',
    'A researcher slid a mirror under the incubator. The seam ran behind a pipe.\n\n“This part is clean. We’ll have to lift the pipe to see what’s behind it.”');
  entry('MI-04','remove','칩이 빠진 자리','The empty socket',
    '인증 장치를 분리했습니다. 같은 구조의 출입문을 추가로 점검합니다.',
    'The device was removed. Doors of the same design will be inspected.',
    '칩을 빼낸 자리에 나사 구멍이 두 개 더 있었다. 사진을 받은 정비반이 예비 부품 상자를 열어 보더니 같은 규격의 문이 몇 개인지 물었다.',
    'Two more screw holes were visible where the chip had been. Maintenance checked the spares and asked how many doors used that fitting.');
  entry('MI-05','lockdown','벽 앞에 남긴 표시','A mark on the wall',
    '구역을 통제했습니다. 벽 안쪽에서 감지된 열원의 위치를 재확인합니다.',
    'Access is restricted. A thermal reading from inside the wall still needs verification.',
    '교대조가 패널에 작은 테이프를 붙여 뒀다.\n\n“사람이 서 있던 자리입니까?”\n\n“아직 몰라. 여기서 반응이 잡혔다는 뜻이야.”\n\n근무일지에는 위치만 옮겨 적었다.',
    'The relief team marked the panel with tape.\n\n“Is that where someone stood?”\n\n“We don’t know yet. That’s where the reading came from.”\n\nI entered only the location in the duty log.');
  entry('M-E01','suppress contain analyze','게이트에서 들린 목소리','The voice at the gate',
    '게이트의 위협을 해소했습니다. 음성만으로 신원을 확인하던 출입 절차를 재검토합니다.',
    'The threat at the gate has been neutralized. Voice-only identification is under review.',
    '초소에서 무전 기록을 두 벌 보내왔다. 한쪽에는 들린 말이, 다른 쪽에는 그때 근무자가 실제로 한 대답이 적혀 있었다.\n\n“누가 말했는지 모르는 줄은 이름을 비워 두겠습니다.”\n\n나는 실종자 명부를 덮었다.',
    'The post sent two sheets. One listed the words heard over the radio, the other the watch’s replies.\n\n“We’ll leave the name blank if we can’t identify the speaker.”\n\nI closed the missing persons register.');
  entry('M-E02','seal flush track','격자 반대편','The far side of the grate',
    '침입 개체를 제거했습니다. 같은 수로에 연결된 다른 흡입구를 점검합니다.',
    'The intruder was eliminated. Other intakes on the same waterway need inspection.',
    '초소에서 보낸 사진에는 멀쩡한 격자만 보였다. 정비반이 수로 쪽에서 찍은 사진을 이어 붙이자 철봉 안쪽에 길게 긁힌 자국이 드러났다.',
    'The grate looked intact in the post’s photograph. In the maintenance crew’s view from the water, long scratches ran down the backs of the bars.');
  entry('M-E03','burn gas command','송풍기 재가동 전','Before the fans restart',
    '환기구 방제를 마쳤습니다. 송풍기를 다시 켜기 전에 연결된 덕트를 확인합니다.',
    'Vent clearance is complete. Connected ducts must be checked before the fans restart.',
    '송풍기를 켜도 되느냐는 연락이 왔다. 옆 구역에서 철판을 두드리자 수화기에서도 같은 소리가 났다.\n\n“잠깐만. 그쪽이랑 여기, 덕트가 어디서 만나는지부터 확인해 줘.”',
    'Someone called to ask if the fans could go back on. A knock on sheet metal in the next sector came through the receiver too.\n\n“Hold on. Find out where our ducts meet first.”');
  entry('M-E04','shoot scan match','검수대의 빈칸','An empty box at intake',
    '위장 개체를 식별해 조치했습니다. 같은 시간대에 반입된 물품을 재검수합니다.',
    'The disguised intruder has been dealt with. Other deliveries from the same shift will be inspected again.',
    '검수표 맨 아래에 작은 칸을 하나 더 그렸다.\n\n“뭘 적으면 됩니까?”\n\n“직접 열어 본 사람이 서명해. 운반한 사람 이름은 옆에 있으니까.”',
    'I drew another box at the foot of the inspection sheet.\n\n“Who signs here?”\n\n“Whoever actually opened it. The carrier’s name is already next to it.”');

  function file(id,node){
    return Object.prototype.hasOwnProperty.call(cases,id)&&Object.prototype.hasOwnProperty.call(cases[id],node)?cases[id][node]:null;
  }
  function successful(grade){return grade==='success'||grade==='great'}
  // 판정 등급과 목표 달성을 모두 확인한다. 시료만 회수한 철수, 표적 도주,
  // 판정이 없는 원격 타격, 등급을 알 수 없는 옛 저장은 완료로 추정하지 않는다.
  function settle(stats,act,id,used,report,order){
    var fx=report.result||{};
    // The marker stores no numeric reward. Resolve only a matching dispatch, then clamp the net result once.
    if(order&&order.day===stats.day&&typeof order.card==='string'&&(order.dir==='right'||order.dir==='left')){
      var card=getDefinedCard(order.card),choice=card&&card[order.dir];
      if(choice&&choice.mission===id&&choice.returnC){
        fx=Object.assign({},fx,{c:(fx.c||0)+choice.returnC});
      }
    }
    var next=missionResultStats(stats,fx,act,id);
    var result={stats:next,review:null};
    if(used||act<2||stats.c<=0||stats.c>=100||next.c!==100||
       next.r<=0||next.t<=0||next.o<=0||!file(id,report.returnNode))return result;
    var rank=report.miniGame&&report.miniGame.rank,roll=report.rollTier;
    if((!rank&&!roll)||(rank&&!successful(rank))||(roll&&!successful(roll)))return result;
    next.c=90;
    result.review={id:id,node:report.returnNode,day:stats.day,pending:true};
    return result;
  }
  // Store the key with this run, not in the progression flags counted by the B/D/G checks.
  function documentFor(review,en){
    var pair=review&&file(review.id,review.node);
    if(!pair)return null;
    var text=pair[en?1:0],note=text[2];
    if(review.id==='M-009'&&review.node==='phased'&&review.sejin){
      note=en?'Yoon Se-jin traced the perimeter on the photograph. A root extended inside the line and ran off the edge of the frame.\n\n“Commander, could we sample the soil on our side? We can’t tell how far the roots go from this picture.”':
        '윤세진이 사진에 봉쇄선을 그었다. 선 안쪽으로 뻗은 뿌리가 사진 가장자리에서 잘렸다.\n\n“지휘관님, 안쪽 흙도 좀 채취해 봐도 될까요? 이 사진으론 뿌리가 어디까지 뻗었는지 알 수가 없어요.”';
    }
    return {id:'LOG-FIELD-REVIEW-'+review.id,hidden:true,title:text[0],reason:text[1],note:note,
      content:'DAY '+review.day+'  /  '+review.id+'\n\n'+note+'\n\n'+(en?'Containment':'봉쇄')+' 100 → 90 (−10)'};
  }
  // Match chkGameOver priority, including simultaneous depletion. Do not guess from raw card fx.
  function orderLimit(before,after,interrupted){
    var k=after.c<=0||after.c>=100?'c':after.r<=0?'r':after.t<=0?'t':after.o<=0?'o':null;
    return k?{key:k,from:before[k],to:after[k],interrupted:!!interrupted}:null;
  }
  return {settle:settle,documentFor:documentFor,orderLimit:orderLimit};
})();
