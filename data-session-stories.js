// Live orders are the source of the story. Being dealt a pack, unlocking a
// dossier, or meeting a character in another run does not prove a choice.
var SessionStories=(function(){
  var titles={}, links={}, reports={};
  function topic(ko,en,ids){
    ids.split(' ').forEach(function(id){titles[id]=[ko,en]});
  }
  topic('외부 조달','Supply offers','DG-01 DG-02 DG-03 DG-04 MD-01 MD-02 MD-03 MD-04 SUP-DM-01 SUP-DM-02 SUP-DM-03 CA23-DV-01 CA23-DV-02 CA23-DV-03 CA23-DV-04 CH-DG-04-L-2 CH-MD-03-L-2 CH-SUP-DG-1-R-2 CH-MD-04-R-2 CH-DG-WARN-R-1 CH-MD-04-R-1 CH-DG-WARN-R-2');
  topic('당직 기록','Duty records','CA-SEED-01 CA-SEED-03 CA-SEED-04 A2-FORESHADOW-01 A2-FORESHADOW-02 A2-TRIAGE-01 C-320 C-321 C-322 C-323 C-324');
  topic('후면 통로','Rear corridor','CA-SEED-02 C-325 A3-B3-LINE-01 A3-B3-LINE-02 A4-B3-LINE-01');
  topic('강원 수색 기록','Gangwon search','LJC-PROM-01 LJC-PROM-02 LJC-PROM-03 LJC-PROM-04 LJC-PROM-05 LJC-PROM-06 LJC-PROM-07');
  topic('외곽 교신','Perimeter radio','C-262 C-263');
  topic('비상 설비','Backup systems','HH-01 HH-02');
  topic('감지 공백','Sensor gap','MS-01 MS-02 MS-03');
  topic('남측 수로','South drain','C-273 C-274 C-275');
  topic('포자 발생지','Spore source','C-271 C-272');
  topic('대피소 조사','Shelter inquiry','GOV-ORC-01 GOV-ORC-02 GOV-ORC-03 GOV-ORC-04 GOV-ORC-05 GOV-ORC-06');
  function title(id,en){return titles[id]?titles[id][en?1:0]:''}

  // Each destination is an existing card. A matching order only gives it
  // priority *after* normal eligibility, and never reserves a slot overnight.
  function link(from,to,side){
    (links[to]||(links[to]=[])).push({id:from,side:side});
  }
  link('DG-01','DG-02','left');
  link('DG-02','DG-03','right');
  link('DG-02','DG-04','left');
  link('DG-03','DG-04','left');
  link('MD-01','MD-02','left');
  link('MD-02','MD-03','left');
  link('MD-02','MD-04','left');
  link('DG-02','MD-04','left');
  link('DG-03','MD-04','left');
  link('CA-SEED-01','CA-SEED-03');
  link('CA-SEED-01','CA-SEED-04');
  link('CA-SEED-04','A2-FORESHADOW-02');
  link('CA-SEED-02','C-325');
  link('A2-FORESHADOW-01','A3-B3-LINE-01');
  link('A3-B3-LINE-01','A3-B3-LINE-02');
  link('A3-B3-LINE-02','A4-B3-LINE-01');
  link('LJC-PROM-01','LJC-PROM-02');
  link('LJC-PROM-01','LJC-PROM-05');
  link('LJC-PROM-02','LJC-PROM-06');
  link('LJC-PROM-02','LJC-PROM-03');
  link('LJC-PROM-06','LJC-PROM-07');
  link('LJC-PROM-03','LJC-PROM-04');
  link('HH-01','HH-02');
  ['007','012','013','014','015','016'].forEach(function(n){
    var proposal='FP-FE-'+n,operation='C-FE'+n+'-A';
    topic('비상 설비','Backup systems',proposal+' '+operation);
    link(proposal,'HH-01');
    link('HH-02',proposal,'left');
    link(proposal,operation);
  });
  link('MS-01','MS-02');
  link('MS-02','MS-03');
  link('C-271','C-272');
  link('C-273','C-274');
  link('C-274','C-275');
  link('GOV-ORC-01','GOV-ORC-02');
  link('GOV-ORC-02','GOV-ORC-03');
  link('GOV-ORC-04','GOV-ORC-05');
  link('GOV-ORC-01','GOV-ORC-05');
  link('GOV-ORC-05','GOV-ORC-06');
  link('GOV-ORC-02','GOV-ORC-06');

  function read(){return typeof Journal!=='undefined'?Journal.read():[]}
  function record(rows,id,day,logs){
    var found=null;
    for(var i=rows.length-1;i>=0;i--){
      var e=rows[i];
      if(!e||e.t!=='card'||e.id!==id)continue;
      if(found||!Number.isInteger(e.day)||!(e.day>0&&e.day<=day)||(e.d!=='left'&&e.d!=='right'))return null;
      found=e;
    }
    if(!found)return null;
    var c=getDefinedCard(id);
    if(!c||!c[found.d]||(c.choiceEdition&&found.edition!==c.choiceEdition))return null;
    var flag=c[found.d].log;
    if(typeof flag==='string'&&logs.indexOf(flag)<0)return null;
    if(Array.isArray(flag)&&flag.some(function(key){return logs.indexOf(key)<0}))return null;
    var opposite=c[found.d==='left'?'right':'left'];
    if(typeof flag==='string'&&opposite&&typeof opposite.log==='string'&&
       opposite.log!==flag&&logs.indexOf(opposite.log)>=0)return null;
    return found;
  }
  function source(id,day,logs,rows){
    var parents=links[id];
    if(!parents)return null;
    rows=rows||read();
    var latest=null;
    for(var i=0;i<parents.length;i++){
      var p=parents[i],e=record(rows,p.id,day,logs);
      if(e&&(!p.side||e.d===p.side)&&(!latest||e.day>latest.day))latest=e;
    }
    return latest;
  }
  function prefer(drawn,valid,stats,logs,cd,act,gi){
    if(act<2||!valid.length||!canYieldToStory(drawn,stats,gi,logs))return drawn;
    var deck=getActiveSessionDeck(),day=stats.day;
    if(!deck||!deck.packs||!deck.packs.length)return drawn;
    var rows=read();
    // Give the player space between cases. Only one such promotion a day,
    // including after reload. Naturally drawn cards and forced events still win.
    if(rows.some(function(e){return e&&e.t==='card'&&e.day===day&&titles[e.id]}))return drawn;
    var best=null,rank=-1;
    valid.forEach(function(c){
      if(!links[c.id]||cd[c.id]||c.scheduledOnly||c.endTrigger||c.transReq||cardHasMission(c)||
         deck.packs.indexOf(getCardSessionDeckPack(c))<0)return;
      var prev=source(c.id,day,logs,rows);
      if(!prev||prev.day>=day)return;
      // Facility votes go straight to the facilities ledger, without a cooldown.
      if(cd[prev.id]!==prev.day&&!getDefinedCard(prev.id).isFacilityProposal)return;
      // A follow-up can serve as evidence for another card. Prefer the
      // most recent order and its closing scene when two reports compete.
      var score=prev.day*2+(links[prev.id]?1:0);
      if(score>rank){best=c;rank=score}
    });
    return best||drawn;
  }

  var equipment={
    '007':['비상 대피 벙커','shelter bunker'], '012':['자체 서버룸','local server room'],
    '013':['독립 통신실','independent radio room'], '014':['비상 발전기','backup generator'],
    '015':['차폐 회의실','shielded meeting room'], '016':['무기고','armory']
  };
  // Preserve the officer, mission, sealed-file and SDAC variants already in
  // the body. Where those scenes tell the whole story, only label the case.
  function view(id,day,logs,en,body,rows){
    if(!titles[id]||typeof body!=='string')return null;
    var e=source(id,day,logs,rows),left=e&&e.d==='left';
    function t(ko,english){return en?english:ko}
    function absent(key){return isOfficerAbsent(key,logs)}
    function lead(text){out.msg=text+'\n\n'+body}
    function opener(text){var cut=body.indexOf('\n\n');if(cut>=0)out.msg=text+body.slice(cut)}
    function scene(msg,l,r){
      out.msg=msg;
      if(l&&r){out.leftLabel=l;out.rightLabel=r}
    }
    var out={title:title(id,en),from:e};
    switch(id){
      case 'DG-02':
        if(e&&!absent('haeun'))opener(t('지난번에 연락처를 받아 둔 DG 담당자에게서 제안서가 왔다. 봉쇄선 센서 열두 기를 무상으로 교체해 주겠다는 내용이다.',
          'The DG representative whose number we kept sent a proposal. They’ll replace twelve overdue perimeter sensors for free.'));
        break;
      case 'MD-02':
        if(e)opener(t('관측 자료의 출처를 묻자 메리디언이 동해안 위성 사진 목록을 보내 왔다. 밤사이 열이 감지된 열두 곳 중 세 곳은 지부 보고서에 없다.',
          'When we asked where Meridian got its readings, they sent a satellite image index. Three of last night’s twelve heat signatures are missing from our report.'));
        break;
      case 'MD-03':
        if(e&&logs.indexOf('LOG-SUPPLY-MD')<0)lead(t('메리디언이 위성 사진에서 확인한 세 지점을 직접 조사하고 싶다고 합니다.',
          'Meridian wants a closer look at the three sites we checked against its satellite data.'));
        break;
      case 'CA-SEED-03':
        if(e&&!absent('jaehyuk'))opener((left?t('정비실에 확인해 보니 새벽 2시 47분에 실행된 자가 진단에는 작업 번호가 없었다.',
          'Maintenance found no work order for the 02:47 self-test.'):
          t('야간 당직자가 따로 적어 둔 시각을 대조해 보니 어느 단말에서 자가 진단이 실행됐는지 알 수 있었다.',
          'The times the night watch recorded led us to the terminal that ran the self-test.'))+
          t(' 임재혁이 그 단말의 펌웨어 배포 이력을 띄웠다.',' Lim pulled up its firmware history.'));
        break;
      case 'CA-SEED-04':
        if(e&&!absent('haeun'))opener(left?t('정비실에서도 새벽 2시 47분에 누가 진단을 실행했는지는 알아내지 못했다. 서하은이 그 시각의 근무 기록을 짚었다.',
          'Maintenance couldn’t tell me who ran the 02:47 test. Seo pointed to the duty log for that time.'):
          t('서하은이 일일 보고서에 밑줄을 그어 놨다. 야간 당직자가 따로 적어 둔 자가 진단 시각과 겹치는 대목이었다.',
          'Seo had underlined parts of the daily report. The times matched the self-tests recorded separately by the night watch.'));
        break;
      case 'A2-FORESHADOW-02':
        if(e)lead(left?t('기록이 끊긴 구간을 표시하고 보니, 그 사이에 있었던 일은 현장 진술로만 확인할 수 있었다.',
          'After we marked the gaps, some events could only be pieced together from eyewitness accounts.'):
          t('지난 보고서에는 짧은 기록 공백을 싣지 않았다. 이번엔 대원들이 직접 본 일과 전해 들은 얘기가 한 문단에 섞여 있다.',
          'We left the brief gaps out of the last report. This time the draft mixes eyewitness accounts with secondhand information.'));
        break;
      case 'C-325':
        if(e)lead(left?t('서랍에 넣어 뒀던 쪽지를 다시 꺼냅니다. ‘B2 후면 관리통로.’ 다른 기록에도 같은 장소가 나옵니다.',
          'I took the note out of my drawer. “B2 rear service corridor.” Another record mentions the same place.'):
          t('쪽지를 보고 찾아 둔 도면을 다시 펼칩니다. B2 후면 관리통로를 따라가면 격벽에서 선이 끊깁니다.',
          'I unfolded the plans I checked after finding the note. The line for the rear B2 corridor stopped at a bulkhead.'));
        break;
      case 'A3-B3-LINE-02':
        if(e&&day>=25)lead(left?t('중계 시각과 전력 기록을 대조해 보니 B2 후면으로 전기를 보내는 배선이 하나 더 있습니다. 지금 도면에는 없고 옛 정비표에만 표시돼 있습니다.',
          'We checked the power readings against the relay time. Only an old maintenance sheet showed the line feeding the rear of B2.'):
          t('중계 신호 조사는 요약 보고로 마쳤습니다. 그런데 정기 점검을 나간 정비반이 B2 후면에서 사진을 보내 왔습니다.',
          'I closed the relay inquiry with a summary. Now a crew on a routine inspection has sent photos from the rear of B2.'));
        break;
      case 'A4-B3-LINE-01':
        if(e)lead(left?t('따로 보관해 둔 정비표에서 B2 후면을 지나는 예비 회선을 찾았습니다.',
          'The original maintenance sheet we kept shows a spare line behind B2.'):
          t('위험 구역으로 지정한 통로에는 아무도 들이지 않았습니다. 그쪽 회선은 통신실에서 원격으로 점검할 수 있습니다.',
          'I kept the corridor off limits. Comms tested the line from here.'));
        break;
      case 'LJC-PROM-05':
        if(e)lead(left?t('녹취는 재생하지 않았다. 통신반에는 발신 기록만 넘겼다.',
          'I kept the recording sealed and sent comms just the transmission details.'):
          t('녹취에서 박상훈 중위의 목소리를 찾으려 몇 번을 돌려 들었다. 내가 잡음으로 넘긴 대목에 통신반이 표시를 해 뒀다.',
          'I kept replaying the file, listening for Lieutenant Park. Comms marked a stretch I had dismissed as noise.'));
        break;
      case 'LJC-PROM-02':
        if(e)opener(left?t('지난번 녹취는 아직 열어 보지 못했다. 이번엔 프로메테우스에서 직접 만나자는 전문을 보내 왔다.',
          'A new message appeared below the recording I left unopened. Prometheus wants to meet.'):
          t('녹취를 몇 번이나 들어도 잡음에 묻힌 말은 알아들을 수 없었다. 프로메테우스가 직접 만나자며 연락해 왔다.',
          'I couldn’t make out the words under the static. Now Prometheus wants to meet.'));
        break;
      case 'LJC-PROM-06':
        if(e)scene((left?t('대신 보냈던 대원이 연락을 받았다. 지난번에 만난 쪽에서 구조 기록 한 장을 보내 왔다.',
          'The officer I sent to the meeting received a page of rescue records from our contact.'):
          t('내가 직접 만났던 프로메테우스 측 인사가 구조 기록 한 장을 보내 왔다.',
          'The Prometheus contact I met sent me a page from a rescue log.'))+
          t('\n\n이름은 없다. 날짜와 좌표, 구조하지 못한 인원수뿐이다.\n\n한 줄에서 눈이 멎었다. 박상훈 중위와 교신이 끊긴 시각이었다. 이 사람들이 그때 거기 있었다는 걸 어떻게 확인하지?',
          '\n\nNo names. Just dates, coordinates and the number of people they couldn’t reach.\n\nOne entry matches the moment we lost contact with Lieutenant Park. How can I verify they were there?'));
        break;
      case 'LJC-PROM-07':
        if(e&&!absent('haeun'))scene((left?t('증거로 쓸 수 있을지 검토하라고 맡긴 구조 기록을 서하은이 돌려줬다.',
          'Seo returned the rescue log I’d asked her to assess as evidence.'):
          t('출처를 확인할 때까지 구조 기록을 따로 보관하라는 내 지시를 두고 서하은이 입을 열었다.',
          'Seo asked about my order to set the rescue log aside until we could verify its source.'))+
          t('\n\n“지휘관님은 저쪽 말을 못 믿으시는 거죠?”\n\n“그 시각에 박상훈 중위와 연락이 끊긴 건 맞아. 그렇다고 저 사람들이 거기서 수색을 했다는 증거가 되나?”\n\n“그럼 그 얘기도 남겨 주세요. 나중에 이 기록을 볼 사람이 지휘관님이 왜 망설이셨는지 알 수 있게요.”',
          '\n\n“You don’t trust them, do you, sir?”\n\n“That’s when we lost Lieutenant Park. Does that prove they were out there looking for him?”\n\n“Then put that on the record, too. Whoever reads this later should know why you hesitated.”'));
        break;
      case 'HH-01':
        if(!absent('jaehyuk')){
          var start=t('임재혁이 전력과 통신 계통도를 한 장씩 펼쳤다.','Lim spread out the power and communications diagrams.');
          if(e){
            var item=equipment[e.id.slice(-3)][en?1:0];
            start=left?t('보류해 둔 안건이 마음에 걸렸다. ‘'+item+'’. 임재혁에게 정전이 나면 어떻게 할 생각인지 물었다.',
              'I thought about the '+item+' I had put on hold. I asked Lim how we’d cope in a blackout.'):
              t(item+' 사업을 승인하고 나니 한 가지가 걸렸다. 전력이 끊겨도 다른 설비는 제대로 돌아갈까? 임재혁에게 물었다.',
              'After approving the '+item+', I asked Lim what else would still work if the power went out.');
          }
          scene(start+t('\n\n“정전이 나면 비상 전원으로 넘어갑니다. 그런데 ORACLE 쪽 연결까지 끊기면 어느 초소에 전기가 들어왔는지 여기선 알 수가 없습니다.”\n\n“그럼 초소마다 사람을 보내야 하나?”\n\n“지금대로라면 그렇습니다. 지부에서 직접 확인할 방법을 찾아볼까요?”',
            '\n\n“Backup power takes over in a blackout. But if we also lose the ORACLE link, we can’t tell which posts have power.”\n\n“Would we have to send someone to every post?”\n\n“As things stand, yes. Shall I look into a way to check from here?”'),
            t('여기서 확인할 방법을 찾아봐.','Look into a local check.'),t('지금은 본부 절차를 따르지.','Keep the current procedure.'));
        }
        break;
      case 'HH-02':
        scene((e?(left?t('정전이 나도 지부에서 직접 확인할 방법을 찾아보라고 했다. 당직실에서 점검표를 보내 왔다.',
          'I asked for a way to check locally. The duty office sent a blackout checklist.'):
          t('별도 설비를 마련하는 일은 보류했다. 본부 절차대로 정전 훈련을 마친 당직실에서 점검표를 올렸다.',
          'I put the separate systems proposal on hold and had the watch run a blackout drill under HQ procedures.')):
          t('당직실에서 정전 대비 점검표를 올렸다.','The duty office sent a blackout checklist.'))+
          t('\n\n‘끝 초소 전원 복구 확인.’ 담당자 칸이 비어 있다.\n\n“왜 여기만 비었지?”\n\n“초소에 전기가 들어와도 회선이 끊기면 보고를 못 받습니다. 따로 쓸 전원과 통신 장비를 추려 봤습니다. 검토 안건에 올릴까요?”',
          '\n\n“Confirm power at the far post.” The name box is empty.\n\n“Why is this one blank?”\n\n“Even if they get power back, they can’t call us on a dead line. We’ve listed backup power and radio options. Shall we put them up for review?”'),
          t('그래. 필요한 설비부터 검토하지.','Review the priority items.'),t('일단 점검 결과만 남겨 둬.','Just file the checklist.'));
        break;
      case 'MS-01':
        // This clip can turn up after the ridge report. Keep any earlier
        // field-order echo and do not identify the shape as a known specimen.
        if(logs.indexOf('LOG-MS-GROUP-BARRIER')>=0||logs.indexOf('LOG-MS-GROUP-SAMPLE')>=0)
          lead(t('북측 능선에서 센서가 반응하지 않았던 일이 걸려 외곽 감시 영상도 다시 돌려 봤다.',
            'The silent sensor on the north ridge bothered me. I went back through the perimeter footage.'));
        break;
      case 'MS-02':
        scene((e?(left?t('통제선을 지키던 대원들이 북측 능선을 가리켰다. 폐쇄한 길에서는 한참 떨어진 곳이다.',
          'The guards at the roadblock pointed to the north ridge, well away from the closed road.'):
          t('영상 속 형체가 어디로 갔는지 쫓던 정찰조가 북측 능선에서 촬영한 영상을 보내 왔다.',
          'The patrol tracking the figure sent footage from the north ridge.')):
          t('야간 순찰조가 북측 능선에서 촬영한 영상을 보내 왔다.','The night patrol sent footage from the north ridge.'))+
          t('\n\n이변체들이 일정한 간격을 두고 원을 그리며 걷고 있다.\n\n“가운데 있는 건 뭔가?”\n\n“그게 이상합니다. 풀은 계속 눌리는데 센서에는 아무것도 안 잡힙니다.”\n\n흔적을 채취하려면 저 원 안까지 들어가야 한다.',
          '\n\nThe variants walk in a circle, keeping an even distance apart.\n\n“What’s in the middle?”\n\n“That’s just it, sir. Something keeps pressing the grass down. The sensor reads zero.”\n\nCollecting a sample means stepping inside that circle.'),
          t('경계조는 능선에서 철수해.','Pull back from the ridge.'),t('가운데서 표본을 채취해 봐.','Try to sample the center.'));
        break;
      case 'MS-03':
        scene((e?(left?t('능선에서 철수한 경계조가 임시 검문소에 도착하자마자 무전을 보내 왔다.',
          'The unit I pulled off the ridge radioed from the temporary checkpoint.'):
          t('능선에서 표본을 채취하라고 보낸 조에 연락하려던 참에 검문소에서 무전이 왔다.',
          'I was about to call the ridge sampling team when the checkpoint came on the radio.')):
          t('새벽에 외곽 검문소에서 무전이 왔다.','The outer checkpoint called at dawn.'))+
          t('\n\n“지휘관님, 제 눈앞에 사람이 서 있는데 생체 센서엔 아무것도 안 잡힙니다.”\n\n젖은 방호복 차림의 남자가 숨을 몰아쉰다. 손등에 검은 동그라미가 보인다.\n\n“불 켜지 마세요. 빛이 닿으면 뒤에 있는 것들이 우리 흉내를 내요.”',
          '\n\n“Sir, there’s a man right in front of me. The biosensor still reads zero.”\n\nA man in a soaked protective suit gasps for breath. There’s a black circle on the back of his hand.\n\n“Keep the lights off. When the light hits them, the things behind me start copying us.”'),
          t('격리하고 내가 직접 묻지.','Isolate him. I’ll question him.'),t('ORACLE 격리 절차에 맡겨.','Use ORACLE quarantine.'));
        break;
      case 'C-272':
        if(e)lead(left?t('위치를 찾으러 보냈던 정찰조가 포자 발생 지점의 좌표를 보내 왔다.',
          'The patrol I sent to locate the spore source radioed its coordinates.'):
          t('ORACLE에 맡긴 포자 확산 경로 분석이 끝났다. 출발점은 한 곳이었다.',
          'ORACLE finished tracing the spread of the spores. Every trail led back to one spot.'));
        break;
      case 'C-274':
        if(e)lead(left?t('남측 수로에서 채취한 표본과 정찰조가 찍은 영상의 분석 결과가 나왔습니다.',
          'The lab compared the sample we collected in the south drain with the patrol footage.'):
          t('수로 입구를 봉쇄한 뒤로는 표본을 구할 수 없어 정찰조가 철수 전에 찍은 영상부터 분석했습니다.',
          'I had sealed the drain, so the analysts started with footage from before the patrol withdrew.'));
        break;
      case 'C-275':
        if(e)lead(left?t('열화상 지도에 표시해 둔 매복 지점이 또 바뀌었다. 이번엔 순찰조보다 먼저 와 있었다.',
          'The ambush site shifted on our thermal map. This time it got there before the patrol.'):
          t('순찰로를 바꾸고 미끼를 놔뒀다. 수로 안쪽에서 움직임이 잡혔다.',
          'We moved the patrol and set out bait. There’s movement inside the drain.'));
        break;
      case 'GOV-ORC-01':
        if(logs.indexOf('LOG-GOV-SHELTER-RAW')>=0||logs.indexOf('LOG-GOV-SHELTER-ORACLE')>=0)
          opener(t('드론이 찍혔던 대피소의 습격 사건에 관해 지방청이 추가로 알려 왔다. 해진회라는 집단이 방벽을 열라고 요구하며 대피소를 공격했고, 중계기 일부도 파손됐다고 한다.',
            'The local agency sent more on the attack at the shelter in the drone footage. A group calling itself Haejinhoe demanded the barrier be opened and damaged several repeaters.'));
        break;
      case 'GOV-ORC-02':
        var request=!e?t('국방부 합동상황실에서 대피소 습격 당일의 감지 기록을 요청했다.','The joint operations center requested sensor records from the day of the shelter attack.'):
          left?t('지방청에 보낸 이동 경로를 본 국방부 합동상황실에서 연락이 왔다.','The joint operations center called after reviewing the route we sent to the local agency.'):
            t('지방청에는 확인된 피해만 먼저 알렸다. 국방부 합동상황실에서 정식으로 자료를 요청해 왔다.','We sent a short incident report to the local agency. The joint operations center has now made a formal request for records.');
        scene(request+t('\n\n“대피소가 습격당하기 여섯 시간 전에 외곽 센서에 여러 명이 잡혔다고 들었습니다. 당시 기록을 볼 수 있습니까?”\n\n센서 원본에는 그 시각의 움직임이 남아 있다. ORACLE이 작성한 요약에는 없다. 원본을 내주려면 초소 위치와 근무자 이름부터 가려야 한다.',
          '\n\n“We heard the outer sensors picked up a group six hours before the attack. May we see the readings?”\n\nThe raw data shows movement at that hour. ORACLE’s summary doesn’t. We’d have to redact post locations and names before sending the original.'),
          t('위치와 이름을 가리고 원본을 보내.','Redact and send the readings.'),t('회신은 ORACLE을 통해서만 해.','Route replies through ORACLE.'));
        break;
      case 'GOV-ORC-03':
        scene((!e?t('정부 연락관이 대피소 습격 사건으로 지부를 찾아왔다. 국방부에서 요청했던 자료에 관해 묻고 싶다고 한다.','A government liaison came to ask about the request for records of the shelter attack.'):
          left?t('정부 연락관이 내가 제출한 센서 기록을 들고 왔다. 초소 위치와 대원 이름을 가린 자리에 표시가 돼 있었다.',
          'A government liaison brought the sensor records I’d submitted. The redacted names and post locations were circled.'):
          t('정부 연락관이 외곽 검문소에서 나를 찾았다. 내가 ORACLE을 통해 보낸 회신을 들고 있었다.',
          'A government liaison asked for me at the checkpoint, carrying the reply I’d sent through ORACLE.'))+
          t('\n\n“자료가 더 필요하십니까?”\n\n“아뇨. 대피소가 습격당한 날, 어느 선까지 자료를 내줄지 누가 결정했는지 알고 싶습니다. 지휘관님입니까, ORACLE입니까?”',
          '\n\n“Do you need more records?”\n\n“No. On the day of the shelter attack, who decided what you could release? You or ORACLE?”'),
          t('지부 지휘관인 내가 결정했습니다.','I made that call.'),t('ORACLE 지침을 따랐습니다.','I followed ORACLE guidance.'));
        break;
      case 'GOV-ORC-05':
        var opening=!e?t('지방청이 대피소 주민의 제보와 현장 영상을 보내 왔다.','The local agency sent a question from a shelter resident along with footage of the site.'):e.id==='GOV-ORC-04'?
          (left?t('대피소에 보냈던 담당관이 주민의 질문을 전해 왔다.','The liaison I sent to the shelter relayed a resident’s question.'):
            t('안내문에 적어 둔 신고 번호로 대피소 주민 한 분이 전화를 걸어 왔다.','A resident called the number on our shelter notice.')):
          (left?t('이동 경로를 받은 지방청이 대피소 주민의 제보를 보내 왔다.','After receiving our route data, the local agency forwarded a resident’s question.'):
            t('공식 회신을 받은 지방청이 대피소 주민의 제보를 보내 왔다.','After receiving our official reply, the local agency forwarded a resident’s question.'));
        if(logs.indexOf('LOG-GOV-HAEJIN-LOCAL')<0&&logs.indexOf('LOG-GOV-HAEJIN-ORACLE')<0)
          opening=t('방벽 인근 대피소가 습격당했다. 지방청이 당시 목격자를 찾고 있다. ',
            'The shelter near the barrier came under attack. The local agency is looking for witnesses. ')+opening;
        scene(opening+t('\n\n“대피소가 습격당하기 직전에 지붕 위로 날아간 드론, 그쪽에서 띄운 거예요?”\n\n지방청이 보낸 영상에 작은 드론이 보인다. 지부 장비 목록엔 없다. 같은 시각 ORACLE 보고서에는 ‘기상 잡음’이라고만 적혀 있다.',
          '\n\n“That drone over the roof just before the shelter was attacked. Was it yours?”\n\nThe local agency’s footage shows a small drone. It’s missing from our inventory. ORACLE’s report for that minute says only “weather interference.”'),
          t('영상과 감지 기록을 함께 보내.','Send both records.'),t('드론 항적은 따로 보관해.','Hold the flight path separately.'));
        break;
      case 'GOV-ORC-06':
        var cause=!e?t('합동 점검반에서 대피소 습격 당시 지부의 근무 기록을 열람하고 싶다고 한다.','The inspection team wants to see our duty records from the day of the shelter attack.'):e.id==='GOV-ORC-05'?
          (left?t('우리가 보낸 드론 영상과 감지 기록을 본 합동 점검반에서 연락이 왔다.','The inspection team called after reviewing our drone footage and sensor records.'):
            t('드론 항적을 따로 보관해 뒀는데, 합동 점검반에서 그 시간대의 기록을 보겠다고 한다.','I kept the flight path separate. The inspectors now want the records for that exact interval.')):
          (left?t('합동 점검반이 우리가 낸 센서 원본과 자동 요약을 대조하다가 지부에 연락해 왔다.','The inspectors called after comparing the raw readings we sent with the automatic summary.'):
            t('회신을 ORACLE로 일원화했더니 합동 점검반이 지부에서 직접 작성한 자료도 요청했다.','After we routed all replies through ORACLE, the inspectors asked for the branch’s own records.'));
        scene(cause+t('\n\n“대피소 습격 당시 근무자가 본 화면과 지금 저희가 받은 자료를 한자리에서 대조하고 싶습니다.”\n\n단말 옆에는 환자 이송 대장이 놓여 있다. 어디까지 보여 줄지 먼저 정해야 한다.',
          '\n\n“We want to compare what the watch saw during the shelter attack with what we’ve been sent.”\n\nThe patient transfer register sits beside the terminal. I need to set limits before they arrive.'),
          t('점검 구역을 정해 방문을 허가하지.','Limit access to approved areas.'),t('자료만 원격으로 열람하게 해.','Allow remote review only.'));
        break;
      default:
        if(e&&id.indexOf('FP-FE-')===0)
          lead(t('정전 대비 점검표를 보며 검토하기로 한 설비다. 이번엔 승인 요청서가 올라왔다.','An item from the blackout checklist is now up for approval.'));
        if(e&&id.indexOf('C-FE')===0)
          lead(left?t('한 차례 보류했던 사업이다. 이제 준공까지 마치고 첫 운영 보고가 올라왔다.',
            'I deferred this project once. Construction is now complete and the first operating report is in.'):
            t('승인했던 공사가 끝났다. 시설을 맡은 당직자가 첫 운영 보고를 올렸다.',
            'The work I authorized is complete. The watch has filed its first operating report.'));
    }
    return out;
  }

  // The news screen can carry one concrete observation. If a later order has
  // already moved this case on, never show an earlier question as still open.
  function note(id,koL,koR,enL,enR){reports[id]=[[koL,koR],[enL,enR]]}
  note('DG-01','DG 연락처를 보급 담당자에게 맡겼다. 물자 요청은 조건을 듣고 나서 결정한다.','본부에 DG의 제안서를 넘겼다. 별도 계약을 맺은 건 없다.',
    'Supply has DG’s number. I want their terms before we place an order.','I sent DG’s offer to HQ. We signed no separate agreement.');
  note('MD-01','메리디언에 관측 지점과 촬영 시각부터 요청했다. 우리 기록은 아직 넘기지 않았다.','메리디언과의 비공식 회선을 닫았다. 정식 요청은 외교·보안 절차를 거쳐 받기로 했다.',
    'I asked Meridian for locations and times first. Our own data is still here.','We closed the informal channel. Official requests must go through diplomatic and security channels.');
  note('DG-02','센서 열두 기를 교체하기로 했다. DG에 넘길 기록은 교체 작업 중 수집한 자료로 한정했다.','센서 교체를 거절했다. 본부 물량이 올 때까진 기존 장비로 버텨야 한다.',
    'Twelve sensors. DG gets only the readings collected during replacement.','We declined the swap. Our sensors have to last until HQ delivers.');
  note('MD-02','메리디언이 보낸 좌표 세 곳을 지도에 표시했다. 지부 보고서에는 세 곳 모두 비어 있다.','위성 원본을 받지 않았다. 목록에만 있는 세 지점은 아직 확인할 수 없다.',
    'I marked Meridian’s three coordinates on the map. Our report has no entry for any of them.','We declined the satellite files. We can’t verify those three sites yet.');
  note('CA-SEED-02','쪽지는 서랍에 넣었다. 날짜도 서명도 없는데 장소만은 분명하다. B2 후면 관리통로.','쪽지에 적힌 B2 후면 관리통로를 도면에서 찾았다. 쪽지를 쓴 사람이 누구인지는 아직 모른다.',
    'I put the unsigned note away. One thing is clear. It points to the rear B2 corridor.','I located the rear B2 corridor on the plans. I still don’t know who wrote the note.');
  note('A2-FORESHADOW-01','미등록 회선은 차단했다. 발신지를 확인할 단서는 차단 직전의 수신 기록뿐이다.','미등록 회선은 수신만 허용했다. 같은 신호가 다시 들어오면 중계 경로를 대조할 수 있다.',
    'We blocked the unregistered line. The last reception record is our only lead on the sender.','The line is receive-only. We can compare routes if the signal returns.');
  note('A3-B3-LINE-01','중계 시각을 기준으로 전력 기록을 요청했다. 배선도에서 확인할 곳은 B2 후면이다.','중계 신호 조사는 여기서 멈췄다. 도면에 중계 장비가 없던 이유는 확인하지 못했다.',
    'I requested power readings for the relay time. We’ll start behind B2.','I stopped the inquiry. I still can’t explain why the relay was missing from the plans.');
  note('LJC-PROM-01','박상훈 중위의 마지막 무전이 들어 있을지도 모른다. 오늘은 파일을 열지 못했다.','잡음에 묻힌 몇 초를 거듭 들었다. 그날 수색 기록에 없는 말이 남아 있을까.',
    'It might hold Lieutenant Park’s last call. I couldn’t open it today.','I kept replaying those few seconds of static. What did our search record leave out?');
  note('LJC-PROM-02','대신 보낸 대원에게 녹음을 받아 오라고 했다. 그날 무슨 말이 오갔는지 내 귀로 들어야겠다.','직접 가기로 했다. 박상훈 중위가 마지막으로 무전을 보낸 시각을 수첩에 옮겨 적었다.',
    'I asked my delegate to bring back the recording. I want to hear it myself.','I’ll go in person. I wrote down the time of Lieutenant Park’s last call.');
  note('LJC-PROM-03','수색에 나섰다는 증언은 따로 봉인했다. 그들이 어디까지 갔는지는 확인되지 않았다.','그들도 수색했다는 증언을 작전 기록에 첨부했다. 당시 위치를 뒷받침할 자료가 더 필요하다.',
    'I sealed their account of the search. I don’t know how far they went.','I attached their testimony to the operation file. We still need evidence of their position.');
  note('HH-01','통신이 끊겼을 때 어느 초소까지 지시를 전할 수 있는지부터 확인하기로 했다.','새 설비 검토는 보류했다. 지금 장비로도 끝 초소까지 연락이 닿을지 확인해야 한다.',
    'First we need to know which posts can still receive orders if the link fails.','I held off on new systems. Can the watch still reach the far post under current procedures?');
  note('HH-02','비상 설비를 검토 목록에 올렸다. 실제 공사는 설비별로 따로 승인한다.','점검 결과만 남겼다. 회선이 끊기면 끝 초소의 상황을 확인하기 어렵다.',
    'Backup systems are up for review. Each project still needs separate approval.','I filed the checklist. We could still lose contact with the far post.');
  note('MS-01','길을 막고 통제선을 세웠다. 영상에서 사라진 8초 동안 무엇이 지나갔는지는 모른다.','정찰조에 공백 직전의 한 장면을 보냈다. 센서에 잡히지 않은 형체가 화면 끝에 걸려 있다.',
    'The road is closed. We still don’t know what crossed it in those eight missing seconds.','The patrol has the last frame before the gap. The figure at its edge never registered on the sensor.');
  note('MS-02','경계조를 능선에서 물렸다. 마지막 영상까지도 원 한가운데의 풀은 계속 눌리고 있었다.','능선 중앙에서 표본을 채취하라고 지시했다. 무엇이 풀을 눌렀는지는 아직 모른다.',
    'I pulled the watch back. The grass at the center was still bending in the final frame.','I ordered a sample from the center. We haven’t identified what pressed the grass down.');
  note('MS-03','남자는 격리했다. 직접 물어볼 첫 질문을 적어 뒀다. “뒤에 뭐가 있었습니까?”','남자를 격리 절차에 따라 인계했다. “불을 켜지 마세요.” 검문소 녹음에 그 말이 남았다.',
    'He’s in isolation. My first question will be “What was behind you?”','He went into standard quarantine. The checkpoint recording still holds his plea to leave the lights off.');
  note('GOV-ORC-01','지방청에는 감지 시각과 이동 경로를 보냈다. 초소 위치와 인적 사항은 지웠다.','지방청에는 확인된 피해만 먼저 회신했다. 상세한 감지 기록은 지부에 남아 있다.',
    'The local agency has the times and route. We removed names and post locations.','I sent a summary of confirmed damage. The detailed readings remain at the branch.');
  note('GOV-ORC-02','민감한 부분을 가리고 센서 원본을 제출했다. 자동 요약에서 빠진 시간대도 포함했다.','회신은 ORACLE로 일원화했다. 원본에만 남은 감지 기록은 보내지 않았다.',
    'I submitted redacted readings, including the interval missing from the summary.','We routed the reply through ORACLE. The raw readings stayed here.');
  note('GOV-ORC-04','대피소로 보낸 담당관에게 주민들이 묻는 말도 그대로 적어 오라고 했다.','안내문에 신고 번호를 넣었다. 주민들이 목격한 일을 직접 알려 올 수 있다.',
    'I asked our liaison to write down residents’ questions word for word.','The notice includes a number residents can call to report what they saw.');
  note('GOV-ORC-05','드론이 찍힌 시각과 감지 기록이 빈 시각을 함께 제출했다. 드론의 소속은 확인되지 않았다.','드론 항적은 따로 보관했다. 지부 장비 목록에서 일치하는 기체를 찾지 못했다.',
    'I submitted both times. We still don’t know who flew the drone.','I held the flight path separately. No drone in our inventory matched.');
  function daily(day,logs,en,rows){
    if(day<5)return null;
    rows=rows||read();
    var seen={};
    for(var i=rows.length-1;i>=0;i--){
      var e=rows[i];
      if(!e||e.t!=='card'||e.day!==day||!titles[e.id])continue;
      var name=title(e.id,en);
      if(seen[name])continue;
      seen[name]=true;
      if(reports[e.id]&&record(rows,e.id,day,logs)===e){
        return {id:e.id,title:name,text:reports[e.id][en?1:0][e.d==='left'?0:1]};
      }
    }
    return null;
  }
  // Neutral past-tense receipts also describe the original choices on older saves.
  // Result formatting appends only the changes that actually went through.
  var receipts={
    'MS-01':[['감시 영상이 끊긴 길을 폐쇄했다.','정찰조에 형체의 흔적을 쫓으라고 했다.'],['I closed the road where the feed cut out.','I sent a patrol to track the figure.']],
    'MS-02':[['경계조를 능선에서 철수시켰다.','원 한가운데서 표본을 채취하라고 했다.'],['I pulled the guards back from the ridge.','I ordered a sample from inside the circle.']],
    'MS-03':[['남자를 격리한 뒤 직접 만나기로 했다.','남자를 ORACLE 지침에 따라 격리했다.'],['I asked to see the man in isolation.','We followed ORACLE’s quarantine procedure.']],
    'HH-01':[['지부에서 직접 설비를 점검할 방법을 알아보라고 했다.','설비 운영은 본부 방침을 따르기로 했다.'],['I asked for a way to check the systems locally.','We kept the current procedure.']],
    'HH-02':[['비상 설비를 검토 안건에 올렸다.','추가 설비 검토는 보류했다.'],['I put backup systems up for review.','I deferred the review.']],
    'GOV-ORC-02':[['위치와 이름을 가리고 센서 원본을 제출했다.','회신은 ORACLE을 통해서만 보내기로 했다.'],['I sent the redacted sensor records.','I routed replies through ORACLE.']],
    'GOV-ORC-03':[['자료 공개는 지부 지휘관의 판단이라고 답했다.','ORACLE 지침을 따랐다고 답했다.'],['I took responsibility for releasing the records.','I said I followed ORACLE guidance.']],
    'GOV-ORC-05':[['드론이 찍힌 시각과 센서 기록을 함께 보냈다.','드론의 비행 경로는 따로 보관했다.'],['I sent the footage time and sensor records.','I kept the flight path separate.']],
    'GOV-ORC-06':[['지정한 구역에 한해 현장 점검을 허가했다.','방문 대신 원격 열람만 허가했다.'],['I limited the visit to approved areas.','I approved remote review only.']]
  };
  function receipt(id,dir,en){return receipts[id]?receipts[id][en?1:0][dir==='left'?0:1]:null}
  // The same short responses appear during transmission and in the journal.
  var replies={
    'LJC-PROM-02':[['대신 보낼 대원에게 접선 장소를 알려 줬다.','접선 장소와 시각을 확인했다. 이번엔 내가 간다.'],['I gave my delegate the meeting point.','I confirmed the time and place. This time I’ll go.']],
    'LJC-PROM-03':[['증언은 따로 봉인하고 보고서에서는 뺐다.','수색에 나섰다는 증언을 작전 기록에 첨부했다.'],['I sealed the testimony separately and left it out of the report.','I attached their account of the search to the operation record.']],
    'LJC-PROM-04':[['우리 자료를 내주기 전에 베버에게 그날의 기록부터 요청했다.','우리 기록은 넘기지 않고 베버와의 통신을 끝냈다.'],['I asked Weber to show me his records first.','I ended the call without handing over our records.']],
    'LJC-PROM-05':[['주파수 대조표는 내 수첩에 따로 끼워 뒀다.','대조 결과를 ORACLE에 등록했다. 두 신호의 관련성은 낮게 분류됐다.'],['I slipped the frequency comparison into my notebook.','I filed the comparison with ORACLE. It rated a link unlikely.']],
    'LJC-PROM-06':[['구조 기록은 대조 자료로 남겼다. 출처는 더 확인해 봐야 한다.','출처를 확인할 때까지 구조 기록을 따로 보관하기로 했다.'],['I kept the rescue log for comparison. Its source needs checking.','I set the rescue log aside until we can verify its source.']],
    'LJC-PROM-07':[['저쪽의 말을 믿기 어려운 이유도 일지에 적었다.','개인적인 감정은 빼고 판단만 남겼다.'],['I recorded why I find their story hard to trust.','I recorded my decision and left out my feelings.']]
  };
  function reply(id,dir,en){return replies[id]?replies[id][en?1:0][dir==='left'?0:1]:null}
  return {prefer:prefer,view:view,title:title,source:source,daily:daily,receipt:receipt,reply:reply};
})();
