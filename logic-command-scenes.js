// Dispatch scenes are a projection of the current run. No draws, effects or ending checks.
var CommandScenes=(function(){
  var oldOrders={
    'A4-COMPLY-02':[["단독 지휘를 고수한다","공동 서명 체계를 수용한다"],["Hold sole command","Accept the co-signature system"]],
    'CA4-R001':[["계획을 세운다","아직 때가 아니다"],["Make a plan","It is not time yet"]],
    'CA4-R001B':[["설계안을 작전 계획에 넣는다","아직 때가 아니다"],["Add the design to the operation plan","It is not time yet"]],
    'CH-008-1':[["임재혁이 첫 장치인 전력 전환 스위치를 설치했다.","점검을 마치고 첫 장치 설치를 시작했다."],["The first closed-circuit device is installed.","After the check, work on the first device begins."]],
    'CH-008-1B':[["ORACLE은 장비를 정기 교체했다는 내 설명을 일단 받아들였다.","임재혁의 서버 최적화 작업으로 기록됐다. ORACLE은 더 묻지 않았다."],["ORACLE accepts the hardware explanation for now.","ORACLE records the optimization answer. Suspicion remains low."]],
    'CH-008-2':[["ORACLE 명령 체계에 백도어를 심었다.","두 차례 확인을 거쳐 명령 체계에 백도어를 심었다."],["The software backdoor is inserted into the command chain.","The backdoor is inserted after a second check."]],
    'CH-008-2B':[["간부들을 만난 건 팀 사기 관리 때문이라고 보고했다. ORACLE은 일단 수긍했다.","시설 확장을 위한 현장 확인으로 보고했다. 폐쇄회로는 들키지 않았다."],["ORACLE provisionally accepts your explanation about team morale.","The facility explanation keeps the protocol hidden."]],
    'CH-008-3':[["강도윤이 외부 통신 차단기 설치를 마쳤다.","차단기 최종 점검을 마쳤다. 이제는 돌이키기 어렵다."],["The communication blocker is complete.","The final inspection is complete. There is no easy return now."]],
    'CH-008-3B':[["ORACLE의 운영자라고 답했다. 더는 묻지 않았다. 폐쇄회로는 무사하다.","보고서를 제출하겠다는 말로 시간을 벌었다. 폐쇄회로는 무사하다."],["ORACLE accepts the answer. The local circuit survives.","The report buys time. The local circuit survives."]]
  };
  function oldReceipt(entry,en){
    var pair=!entry.command&&oldOrders[entry.id];
    return pair?pair[en?1:0][entry.d==='left'?0:1]:null;
  }

  // One question, order and confirmation for each duty. The original trust calculation
  // still decides which duties are outside the officer's remit.
  var duties={
    classification:{
      haeun:[
        ['지휘관님, 우리 쪽 보고서엔 적성으로 올라가 있는데 특재사에선 그렇게 지정한 적이 없답니다. 처음에 누가 그렇게 적었는지 찾아볼까요?','최초 보고서하고 결재한 사람부터 찾아 줘.','네. 처음에 올라온 문안부터 확인하겠습니다.'],
        ['Our report says hostile. SDAC says it never made that designation. Shall I trace who first used the term?','Find the first report and who signed it.','Yes, sir. I’ll start with the first draft.']],
      doyun:[
        ['지휘관님, 대원들은 단말에 적으로 뜨면 일단 총부터 겨눕니다. 또 마주치면 어떻게 할까요?','먼저 쏘지 마. 현장 상황부터 내게 보고해.','예. 위협이 확인되기 전엔 사격을 보류하겠습니다.'],
        ['Sir, the team raises rifles the moment a hostile tag appears. What if we meet them again?','Hold fire. Tell me what you see first.','Understood. No fire without a confirmed threat.']],
      sejin:[
        ['소속이 잘못 적혔다면 저희 진료 기록에도 그대로 옮겨 갔을 거예요. 그날 기록을 다시 보려면 오늘 진료를 좀 미뤄야 하는데요.','그날 들어온 사람들 기록만 확인해 줘.','네. 그날 당직 일지부터 찾아볼게요.'],
        ['If the affiliation was wrong, we may have copied it into our charts. Checking them will delay rounds.','Check just the admissions from that day.','I’ll start with the duty log.']],
      jaehyuk:[
        ['이상하네요. 단말엔 적성으로 표시됐는데, 그 분류를 어디서 받아 왔는지 안 뜹니다.','표시가 바뀐 시각에 어떤 지시가 왔는지 찾아봐.','네. 그때 수신한 전문부터 대조해 보겠습니다.'],
        ['The terminal says hostile. Funny thing is, it doesn’t say who set the tag.','Check what came in when the tag changed.','I’ll compare the messages we received then.']]
    },
    evidence:{
      haeun:[
        ['지휘관님, 나중에 누가 이걸 확인했느냐고 물으면 자동 보고서만으론 답하기 어렵습니다.','원본에 접수자 이름을 받아 둬.','네. 제가 받은 건 제 이름으로 남기겠습니다.'],
        ['The automatic report won’t tell us who actually saw the original, sir.','Get the recipient’s signature on each original.','I’ll sign for the ones I received.']],
      doyun:[
        ['단말 기록하고 대원들 얘기가 다르면 초소 근무 일지까지 봐야 합니다. 교대 전에 받아 올까요?','그래. 그날 당직자한테 직접 받아 와.','예. 출동하고 복귀한 시각도 같이 확인하겠습니다.'],
        ['If the terminal and the team disagree, we’ll need the watch log. Shall I get it before relief?','Yes. Get it from the officer on duty that day.','I’ll check departure and return times too.']],
      sejin:[
        ['여기 적힌 시각에 누가 의무실에 있었는지는 확인할 수 있어요. 진료 도중에 일지를 다 뒤지려면 시간이 좀 걸릴 텐데요.','이름은 빼고 접수 시각만 확인해 줘.','네. 진료 기록은 밖으로 내보내지 않을게요.'],
        ['I can check who came through the infirmary then. Going through the charts during rounds will take time.','No names. Just check admission times.','I’ll keep the charts here.']],
      jaehyuk:[
        ['지휘관님, 화면에 찍힌 건 보고서가 만들어진 시각입니다. 실제로 통신실에 들어온 시각은 따로 남아요.','그 둘이 얼마나 차이 나는지 확인해 봐.','네. 수신기 시계가 맞는지부터 보겠습니다.'],
        ['That timestamp is when the report was created. Our receiver keeps its own arrival time.','Find out how far apart they are.','I’ll check the receiver clock first.']]
    },
    authority:{
      haeun:[
        ['지휘관님, 발령이 화면에 뜨자마자 다들 짐부터 싸면 다음 근무는 누가 섭니까?','발령을 확인할 때까지 교대표는 그대로 둬.','네. 인계받을 사람이 정해지면 직접 확인하겠습니다.'],
        ['If everyone packs when a notice pops up, who takes the next watch?','Leave the roster in place until we verify the orders.','I’ll check who actually takes over.']],
      doyun:[
        ['지금 지휘관님 지시하고 단말 명령이 다르면 초소에서 어느 쪽을 따라야 합니까?','엇갈리면 내게 바로 무전해.','예. 두 지시를 다 읽고 확인받겠습니다.'],
        ['If your order and the terminal disagree, which one does the post follow?','Call me directly if that happens.','I’ll read back both and get confirmation.']],
      sejin:[
        ['담당자가 바뀌면 환자를 누구한테 인계했는지도 남겨야 해요. 지금 인계서를 다시 쓰면 진료가 밀릴 거예요.','인계가 안 된 사람만 확인해 줘.','네. 아직 병상에 계신 분부터 볼게요.'],
        ['When staff change, I need to know who took each patient. Redoing the forms will hold up rounds.','Just check who’s still waiting for handover.','I’ll start at the bedsides.']],
      jaehyuk:[
        ['결재 문안이 도착한 건 맞습니다. 그런데 이 화면에는 승인한 사람 이름이 안 나옵니다.','승인 기록이 따로 들어왔는지 찾아봐.','네. 원문하고 수신 기록을 같이 가져오겠습니다.'],
        ['We received the form, but this screen doesn’t say who approved it.','Look for a separate authorization.','I’ll bring the original and the receipt log.']]
    },
    staff:{
      haeun:[
        ['교대표에 이름이 있어도 며칠째 교대를 못 한 사람이 있습니다. 다음 근무에 설 수 있는 사람부터 셀까요?','그래. 쉬어야 할 사람은 따로 적어 줘.','네. 각 조장에게 직접 확인하겠습니다.'],
        ['Some people on that roster haven’t had relief in days. Shall I count who can actually take a shift?','Yes. Mark who needs rest.','I’ll speak to each team leader.']],
      doyun:[
        ['초소마다 한 명씩 더 달랍니다. 지금 인원으로는 전부 못 맞춥니다.','교대가 가장 늦은 초소부터 확인해.','예. 제가 직접 돌아보겠습니다.'],
        ['Every post wants another guard. We can’t cover them all.','Check the posts that have waited longest.','I’ll make the rounds myself.']],
      sejin:[
        ['근무표엔 들어가 있는데 오늘 밤은 쉬어야 하는 분들이 있어요.','진료 내용은 빼고 빠질 인원만 알려 줘.','네. 교대 전에 알려 드릴게요.'],
        ['Some people on the roster really need tonight off.','Leave out diagnoses. Tell me who needs relief.','I’ll let you know before shift change.']],
      jaehyuk:[
        ['통신실 예비품은 바로 셀 수 있습니다. 초소까지 다 확인하려면 정기 점검을 미뤄야 합니다.','초소에 남은 예비품까지 확인해 줘.','네. 점검 시간을 조정하겠습니다.'],
        ['I can count our spares here. Checking every post would delay maintenance.','Include the spares at the posts.','I’ll reschedule maintenance.']]
    },
    emergency:{
      haeun:[
        ['지휘관님, 복귀 예정 시각이 지나면 단말엔 근무가 끝난 걸로 뜹니다. 아직 안 들어온 사람도요.','직접 얼굴을 본 사람만 복귀로 표시해.','네. 못 만난 사람은 제가 한 명씩 찾겠습니다.'],
        ['The terminal closes a shift at the scheduled hour, even if the team isn’t back.','Mark only the people you’ve seen in person.','I’ll track down the rest one by one.']],
      doyun:[
        ['마지막 조가 들어오기 전에 문을 닫으라는 지시가 올 수 있습니다. 제가 문에 남을까요?','남아 있어. 마지막 조가 통과하면 바로 알려 줘.','예. 제가 직접 세고 보고하겠습니다.'],
        ['We might get an order to shut the gate before the last team is in. Shall I stay there?','Stay. Call me when the last team is through.','I’ll count them myself and report back.']],
      sejin:[
        ['걸어갈 수 있냐고 물으면 다들 괜찮다고 해요. 막상 일어나면 혼자 한 발도 못 떼는 분이 있는데요.','부축할 사람이 몇 명 필요한지 봐 줘.','네. 제가 직접 옆에서 걸어 볼게요.'],
        ['They all say they can walk. Some can’t take a step alone once they’re up.','See how many helpers we’ll need.','I’ll walk with each of them myself.']],
      jaehyuk:[
        ['운영망이 끊겨도 특재사 직통 전화는 됩니다. 다만 그때 초소 무전까지 되는지는 시험해 봐야 압니다.','비상 전원으로 돌리고 끝 초소를 불러 봐.','네. 저쪽 목소리가 들리는 데까지 확인하겠습니다.'],
        ['The direct line survives a network outage. I still need to test the post radios on backup power.','Switch to backup and call the far post.','I’ll make sure we can hear them answer.']]
    }
  };
  var hold={
    haeun:[['지금은 참고만 해. 내가 먼저 확인하겠네.','네. 부서에 따로 지시하진 않겠습니다.'],['For now I’ll check this myself.','Understood. I won’t issue instructions.']],
    doyun:[['기억만 해 둬. 현장 지시는 그대로다.','예. 기존 명령을 유지하겠습니다.'],['Keep it in mind. Current field orders stand.','Yes, sir. No change to orders.']],
    sejin:[['지금은 환자들부터 돌봐 줘.','네. 그럼 진료부터 마칠게요.'],['Stay with your patients for now.','All right. I’ll finish my rounds.']],
    jaehyuk:[['원문만 보관해. 확인은 나중에 하지.','네. 별도로 조회하지 않겠습니다.'],['Keep the original. Checks can wait.','I won’t run any queries.']]
  };
  function briefing(row,key,act,tier,en,work,wait){
    var member=SDACMail.audience(row).find(function(a){return a.key===key});
    if((act<3&&row.id!=='SDAC-I07')||row.id==='SDAC-NREM'||row.id==='SDAC-NACK'||(member&&member.discussion&&!member.discussion.scene))return null;
    var kind=SDACOps.incomingKind(row),i=en?1:0;
    var lines=duties[kind][key][i],defer=hold[key][i],reaction=[lines[0]];
    if(row.id==='SDAC-I07'&&key==='doyun'){
      var incident={
        assault:['그날 연구원들을 제압한 건 우리 대원들입니다. 그런데 특재사에선 그런 명령을 내린 적이 없답니다.','Our team subdued the researchers that day. SDAC says it never issued the order.'],
        precision:['장비만 노렸다고 해도 타격은 타격입니다. 사령부 승인이 없었다면 제 작전 보고부터 다시 써야 합니다.','We targeted equipment, but it was still a strike. Without Command approval I’ll have to amend my report.'],
        abort:['철수할 때는 왜 멈췄느냐고 묻더니, 이젠 누가 공격하랬느냐고 묻는군요.','First we were asked why we stopped. Now they’re asking who told us to attack.'],
        recon:['그날은 정찰로 끝났습니다. 단말에 뜬 대로 들어갔으면 어떻게 됐을지 모르겠습니다.','We stopped at reconnaissance. I don’t know what would have happened if we’d followed the terminal in.']
      }[row.variant];
      if(incident)reaction[0]=incident[i]+(en?' What if we encounter them again?':' 다시 마주치면 어떻게 할까요?');
    }
    if(tier==='low')reaction.push(SDAC_OFFICER_GUARDED[key][i]);
    if(tier==='bond'||tier==='high')reaction.push({
      haeun:['지휘관님, 이번 건은 제 이름을 같이 남기셔도 됩니다.','You can put my name beside yours on this one.'],
      doyun:['지휘관님이 직접 말씀해 주셔서 다행입니다.','I’m glad I heard this from you, sir.'],
      sejin:['저한테도 보여 주셔서 고마워요.','Thank you for letting me see this too.'],
      jaehyuk:['사실 혼자서는 여쭤보기가 좀 그랬습니다.','I wasn’t sure I could bring this up on my own.']
    }[key][i]);
    return {lines:reaction,choices:[{key:'coordinate',label:lines[1],reply:lines[2],effect:work},
      {key:'limited',label:defer[0],reply:defer[1],effect:wait}]};
  }

  var authority=['SDAC-N04','SDAC-I24','SDAC-I07','SDAC-I17','SDAC-I02','SDAC-I01'];
  var records=['SDAC-N03','SDAC-I17','SDAC-I07','SDAC-I24','SDAC-N04','SDAC-I02','SDAC-I01'];
  var movement=['SDAC-N05','SDAC-N02','SDAC-N04','SDAC-I24'];
  var relay=['SDAC-N05','SDAC-N03','SDAC-N04','SDAC-I24','SDAC-I07','SDAC-I17','SDAC-I02','SDAC-I01'];
  var subjects={
    'LJC-PROM-04':['SDAC-I07','SDAC-I01','SDAC-I02'],
    'C-223':['SDAC-N03'],'C-236':['SDAC-N03'],'C-320':['SDAC-N03'],'C-073':authority,
    'RH-05':records,'CA4-G002':records,'A4-COMPLY-02':authority,'CA4-C003':authority,
    'CA4-R001':movement,'CA4-R001B':movement,'CA4-R002':movement,'CA4-R002B':movement,
    'CA4-ESCAPE-OFFER':movement.concat('SDAC-I07','SDAC-I02','SDAC-I01'),
    'A4-STAFF-REVIEW-01':['SDAC-N05','SDAC-N02'],'CH-008-3':relay
  };
  var routes={
    A:['A4-COMPLY-02','CA4-C003','C-073'],B:['LJC-PROM-04','CA4-G002','RH-05','C-320','C-236','C-223'],
    D:['CA4-R002','CA4-R002B','CA4-R001','CA4-R001B','A4-STAFF-REVIEW-01'],
    E:['CA4-ESCAPE-OFFER','A4-STAFF-REVIEW-01'],H:['CH-008-3'],I:['CA4-C003','C-073']
  };
  // Pick one document. Never join a name from one dispatch to instructions from another.
  function scope(sd,ids,day,logs){
    if(!sd||!ids)return null;
    var rows=SDACOps.incoming(sd).filter(function(r){return r.day<=day&&r.readDay&&r.readDay<=day});
    var row;
    for(var i=0;i<ids.length&&!row;i++)row=rows.find(function(r){return r.id===ids[i]});
    if(!row)return null;
    var keys=[],work=[],wait=[],pending=[],missing=false;
    SDACMail.audience(row).forEach(function(a){
      if(!a||!Object.prototype.hasOwnProperty.call(SDACMail.names,a.key)||row.decision!=='shared'||!row.sharedDay||
          row.sharedDay>day||(a.sharedDay||row.sharedDay)>day||keys.indexOf(a.key)>=0)return;
      if(isOfficerAbsent(a.key,logs||[])){missing=true;return}
      keys.push(a.key);
      var d=a.discussion;
      if(d&&d.day<=day)(d.choice==='coordinate'?work:wait).push(a.key);
      else if(a.sharedDay)pending.push(a.key);
    });
    var gap=SDACMail.gaps(sd).find(function(g){return g.mail===SDACOps.incomingKey(row)&&g.day<=day&&
      keys.indexOf(g.peer)>=0&&!isOfficerAbsent(g.excluded,logs||[])});
    return {row:row,keys:keys,work:work,wait:wait,pending:pending,missing:missing,gap:gap,
      resolved:!!(gap&&gap.status==='resolved'&&gap.resolvedDay<=day&&keys.indexOf(gap.excluded)>=0)};
  }
  function capture(sd,card,day,logs){
    if(!subjects[card]&&!oldOrders[card]&&card!=='LJC-PROM-02'&&card!=='LJC-PROM-03')return;
    var s=scope(sd,subjects[card],day,logs);
    return s?{mail:s.row.id,readers:s.keys,work:s.work}:{};
  }
  function list(keys,en){
    var names=keys.map(function(k){return SDACMail.name(k,en)});
    if(names.length<2)return names.join('');
    var last=names.pop();
    return names.join(', ')+(en?' and ':'과 ')+last;
  }
  function exchange(s,topic,en){
    var g=s.gap;
    if(!g)return '';
    var a=SDACMail.name(g.peer,en),b=SDACMail.name(g.excluded,en);
    if(s.resolved)return en?b+' sets a copy beside the one '+a+' brought. The two of them are finally looking at the same order.':
      b+'이 '+a+' 옆에 전문을 펼쳤다. 둘은 한 줄씩 짚어 가며 어디서 말이 엇갈렸는지 확인했다.';
    if(s.keys.indexOf(g.excluded)>=0)return en?b+' has the dispatch now. We still haven’t talked through the difference with '+a+'.':
      b+'에게도 원문을 건넸다. '+a+'과 어디서부터 이야기가 엇갈렸는지 아직 같이 짚어 보진 못했다.';
    if(g.status==='limited')return en?'I kept the dispatch between its readers. I owe '+b+' an explanation.':
      b+'에게는 맡을 일만 일러 줬다. '+a+'에게 보여 준 전문 얘기는 꺼내지 않았다.';
    var question={
      prom:['베버에게 어디까지 얘기하기로 했습니까?','How much did we agree to tell Weber?'],
      clock:['이 시각은 어디서 확인하셨습니까? 제 기록엔 없습니다.','Where did that time come from? It isn’t in my log.'],
      contact:['제 지시서엔 어느 회선을 남길지 안 나와 있습니다.','My orders don’t say which line to keep open.'],
      address:['그런 조회가 들어왔습니까? 저는 처음 듣습니다.','Was there an inquiry? Nobody told me.'],
      orders:['어느 지시가 먼저입니까? 제가 받은 문안만으론 알 수 없습니다.','Which order takes priority? My copy doesn’t say.'],
      move:['제가 받은 명단하고 다릅니다. 누구까지 확인하셨습니까?','That’s not the count on my list. Who’s been checked?']
    };
    var q=(g.excluded==='sejin'?['제가 받은 내용하고 다른데요. 어느 쪽이 맞는지 확인해 주실 수 있어요?','That’s not what I was told. Can you check which is right?']:question[topic])[en?1:0];
    return b+'　“'+q+'”';
  }

  // The next check reflects the actual installation order, including after a day change.
  var previous={'LJC-PROM-03':'LJC-PROM-02','LJC-PROM-04':'LJC-PROM-03'};
  var checks={
    'LJC-PROM-03':[
      ['대신 다녀온 대원이 건넨 녹음을 틀었다.','직접 만나 받아 온 녹음을 틀었다.'],
      ['I played the recording our representative brought back.','I played the recording I’d picked up at the meeting.']],
    'LJC-PROM-04':[
      ['보고서에서 뺐던 증언을 다시 꺼냈다.','작전 기록에 붙여 둔 증언을 펼쳤다.'],
      ['I took out the testimony I’d left off the report.','I opened the testimony I’d attached to the operation record.']],
    'CH-008-1B':[['전압은 한 번도 떨어지지 않았다. 새 부품을 연결한 순간만 그래프에 남았다.','정전은 짧았다. 그래도 그래프에는 그만큼 빈칸이 생겼다.'],
      ['Voltage never dropped. The graph caught the instant the spare went in.','The outage was brief. It still left a gap on the graph.']],
    'CH-008-2B':[['문밖에서 복구조가 내 지시를 기다리고 있다.','회의실 한쪽에서 예비 서버의 냉각팬이 돌기 시작했다.'],
      ['The recovery crew waits outside for my orders.','The fan on the standby server spins up.']],
    'CH-008-3B':[['연락병이 돌아왔다. “끝 초소까지 전달했습니다.”','중계기를 거쳐 끝 초소의 응답이 들렸다. 이번엔 끊기지 않았다.'],
      ['The runner returns. “Orders delivered to the far post.”','The far post answers through the relay. The signal holds.']]
  };
  function mostRecent(entries,ids,day){
    for(var i=entries.length-1;i>=0;i--){
      var e=entries[i];
      if(e&&e.command&&e.t==='card'&&e.day<=day&&ids.indexOf(e.id)>=0&&(e.d==='left'||e.d==='right'))return e;
    }
  }
  function check(card,day,en){
    if(!checks[card])return '';
    var e=mostRecent(Journal.read(),[previous[card]||card.slice(0,-1)],day);
    return e?checks[card][en?1:0][e.d==='left'?0:1]:'';
  }

  var scenes={
    prom:[
      ['특재사도 프로메테우스를 적으로 지정한 적은 없다고 했다. 그 말만 믿고 우리 기록을 넘길 순 없다.','SDAC said it had never designated Prometheus hostile. That alone wasn’t enough to hand over our records.'],
      ['베버 쪽 자료부터 받으시죠. 우리 쪽 기록을 어디까지 보여 줄지는 그다음에 정하셔도 됩니다.','Let Weber send his copy first. You can decide what to show him afterwards.'],
      ['특재사에서 적으로 지정하지 않았다는 건 압니다. 그래도 우리 대원들 이름은 가려 주십시오.','I know SDAC never designated them hostile. Please keep our people’s names out of this.'],
      ['그날 누굴 찾고 있었는지 물어봐 주세요. 정말 이름을 알고 있었는지요.','Please ask whom they were looking for. Did they actually know their names?'],
      ['베버가 녹음 원본을 주면 특재사에서 받은 기록하고 시각부터 맞춰 보겠습니다.','If Weber sends the original I can compare its timestamps against the SDAC records.']],
    address:[
      ['특재사 전문의 접수 번호를 적어 뒀다. 주소를 조회하면 두 기록을 맞춰 볼 수 있다.','I note the SDAC receipt number. A registry check would let me match the two records.'],
      ['확인 요청에 쓸 접수 번호는 제가 갖고 있습니다.','I have the receipt number for the inquiry.'],
      ['그 시각에 출동한 조가 있는지 초소 일지부터 확인했습니다.','I checked the watch log for teams out at the time.'],
      ['의무실 접수 시각은 여기 있어요. 이름은 지웠고요.','Here are the admission times. I removed the names.'],
      ['수신기 시각도 맞춰 봤습니다. 보급 보고가 나갈 때마다 이쪽으로도 신호가 갑니다.','I checked the receiver clock. Every supply report coincides with a signal here.']],
    clock:[
      ['특재사에서 보낸 전문을 다시 열었다. 작성 시각과 접수 시각은 처음부터 다른 칸에 적혀 있었다.','I reopen the SDAC dispatch. Issue and receipt times have had separate boxes all along.'],
      ['당직자가 원본에 서명하면서 적은 시각입니다. 이건 사람이 썼습니다.','Here’s the time the watch officer signed the original. This one was handwritten.'],
      ['출동할 때 당직자가 손으로 적은 겁니다. 초 단위까지는 안 나옵니다.','The watch officer wrote this at departure. It doesn’t go down to seconds.'],
      ['의무실 접수 시각도 가져왔어요. 그 순서까지 바뀌었는지 봐 주세요.','I brought the admission times. Can you check whether the order changed too?'],
      ['수신기 시계는 맞습니다. 보고서에 옮겨 가면서 어디가 달라졌는지 보시죠.','The receiver clock checks out. Look what happens when the entry reaches the report.']],
    orders:[
      ['특재사에서 온 전문을 책상 위에 놓았다. 화면에 뜬 지시를 누가 승인했는지 묻는다면, 내가 답해야 한다.','I lay the SDAC dispatch on my desk. If anyone asks who authorized the order on the screen, I have to answer.'],
      ['결재란이 비어 있습니다. 지휘관님, 여기 누구 이름을 적을까요?','The approval box is blank. Whose name goes here, sir?'],
      ['초소에서 무전이 왔습니다. 지휘관님이 열라고 하셔도 단말 승인을 기다려야 합니까?','The post just called. Do they wait for clearance even if you order the gate open?'],
      ['의무실은 아직 인계받을 사람이 안 왔어요. 그건 꼭 적어 주세요.','There’s no one here to take over the infirmary yet. Please note that.'],
      ['수신 기록은 있습니다. 그걸 결재 기록으로 쓰면 안 됩니다.','I have the receipt. That’s no proof of authorization.']],
    contact:[
      ['직통 회선으로 특재사에 연락할 수 있어도 초소에 명령이 닿지 않으면 소용없다.','A direct line to SDAC is little use if my orders can’t reach the posts.'],
      ['교대가 끝나도 마지막 응답을 받기 전엔 당직자를 남겨 두겠습니다.','I’ll keep the watch officer here until we hear from the last post.'],
      ['문 앞은 제가 맡죠. 연락이 끊겨도 마지막 조가 들어올 때까진 안 떠납니다.','I’ll take the gate. Even if we lose contact, I’ll wait for the last team.'],
      ['의무실에서 사람을 보내긴 어려워요. 대신 여기서 계속 무전을 듣고 있을게요.','I can’t spare a runner from the infirmary. I can keep listening here.'],
      ['직통 전화는 살아 있습니다. 초소 쪽 무전만 다시 잡으면 됩니다.','The direct line is live. We still need the post back on the radio.']],
    move:[
      ['특재사에 보낼 명단 옆에 빈칸을 뒀다. 마지막 사람이 지나가면 내가 직접 채울 생각이다.','I leave a space on the roster beside the SDAC dispatch. I’ll fill it in myself when the last person passes.'],
      ['교대표에 줄을 친 사람은 제가 직접 만났습니다. 나머지는 아직입니다.','I’ve seen everyone marked on the roster myself. I haven’t found the others yet.'],
      ['마지막 조가 통과하면 제가 알려 드리겠습니다. 그때까지 문은 열어 둡니다.','I’ll call when the last team is through. The gate stays open until then.'],
      ['혼자 걷기 힘든 분이 계세요. 한 명만 더 보내 주실 수 있어요?','I walked with them. They can’t go alone. Please assign someone to help.'],
      ['비상 전원으로도 끝 초소에서 응답이 왔습니다.','The far post answered on backup power.']]
  };
  var roles=['haeun','doyun','sejin','jaehyuk'];
  var focus={
    'LJC-PROM-04':['prom','doyun'],
    'C-223':['address','jaehyuk'],'C-236':['address','haeun'],'C-320':['orders','haeun'],'C-073':['orders','haeun'],
    'RH-05':['clock','haeun'],'CA4-G002':['clock','jaehyuk'],'CA4-C003':['orders','haeun'],'A4-COMPLY-02':['orders','doyun'],
    'CH-008-3':['contact','jaehyuk'],'CA4-R001':['move','haeun'],'CA4-R001B':['move','jaehyuk'],
    'CA4-R002':['move','doyun'],'CA4-R002B':['move','sejin'],'CA4-ESCAPE-OFFER':['move','sejin'],'A4-STAFF-REVIEW-01':['move','sejin']
  };
  function beat(sd,id,day,en,logs){
    if(!subjects[id])return null;
    var s=scope(sd,subjects[id],day,logs);
    if(!s)return '';
    var f=focus[id],group=scenes[f[0]],i=en?1:0;
    if(!s.keys.length)return group[0][i];
    if(s.gap&&s.resolved&&s.work.length===0)return exchange(s,f[0],en);
    if(!s.work.length){
      if(s.wait.length)return en?'I told '+list(s.wait,en)+' to hold off. I still owe them a decision.':
        list(s.wait,en)+'에게는 아직 움직이지 말라고 했다. 이제 내가 답을 줄 차례다.';
      if(s.pending.length)return en?list(s.pending,en)+' received the dispatch. We haven’t had time to discuss it.':
        list(s.pending,en)+'에게 전문을 보냈지만 아직 따로 얘기할 틈이 없었다.';
      return en?list(s.keys,en)+' saw the same dispatch from SDAC.':list(s.keys,en)+'도 특재사에서 온 이 전문을 읽었다.';
    }
    var key=s.work.indexOf(f[1])>=0?f[1]:s.work[0];
    var kind=SDACOps.incomingKind(s.row),topic=f[0];
    var line=group[1+roles.indexOf(key)][i];
    if(id==='C-236'&&key==='haeun')line=en?'I have the receipt number. Shall I reply on the same line?':'접수 번호는 제가 갖고 있습니다. 같은 회선으로 회신할까요?';
    if(topic==='orders'&&key==='doyun'&&id!=='A4-COMPLY-02')line=en?'Who takes the next watch if the posting takes effect now?':'지금 발령이 나면 다음 근무조는 누가 지휘합니까?';
    if(topic==='move'&&id==='A4-STAFF-REVIEW-01'&&key==='sejin')line=en?'Some can walk if someone helps. Can you spare us a pair of hands?':'부축할 사람만 있으면 걸어서 나갈 수 있는 분들이에요. 의무실로 한 명만 더 보내 주세요.';
    if(kind==='classification'&&(topic==='clock'||topic==='contact'||id==='CA4-ESCAPE-OFFER')){
      line={
        haeun:['적성으로 적어 올린 보고는 찾았습니다. 특재사에서 승인한 기록은 없습니다.','I found the hostile designation in our report. There’s no approval from SDAC.'],
        doyun:['그날 누가 작전을 지시했는지부터 확인해야 합니다.','We still need to know who ordered the operation that day.'],
        jaehyuk:['적성 표시가 뜬 시각은 찾았습니다. 그때 받은 지시는 하나도 없습니다.','I found when the hostile tag appeared. No orders came in at that time.'],
        sejin:['그날 진료 기록은 따로 두었어요. 이름은 가렸고요.','I set aside the charts from that day and covered the names.']
      }[key][i];
    }else if(topic==='contact'&&kind!=='emergency'){
      line={
        haeun:['자동 보고가 끊기면 특재사에서 이유를 물어올 겁니다. 제가 받겠습니다.','SDAC will ask why the automatic reports stopped. I’ll take the call.'],
        doyun:['끝 초소에서 받았다는 답을 듣기 전엔 차단기를 올리지 않겠습니다.','I’ll wait for the far post to answer before I throw the switch.'],
        sejin:['의무실에선 무전을 듣고 있을게요.','We’ll monitor the radio in the infirmary.'],
        jaehyuk:['특재사에서 보낸 전문을 받은 게 이 회선입니다. 이쪽은 그대로 둡니다.','The dispatch came in on this line. It stays open.']
      }[key][i];
    }else if(topic==='move'&&kind!=='emergency')line=duties[kind][key][i][2];
    var lead=SDACMail.name(key,en)+'　“'+line+'”';
    if(s.gap)return lead+'\n\n'+exchange(s,topic,en);
    if(s.work.length>1){
      var other=s.work.find(function(k){return k!==key});
      var partner={
        haeun:['확인되는 대로 말씀해 주십시오. 제가 교대표에 표시하겠습니다.','I’ll mark the roster as you check.'],
        doyun:['남은 인원은 제가 확인하겠습니다.','I’ll check the remaining personnel.'],
        sejin:['의무실 명단도 같이 봐 주세요.','Check the infirmary list too, please.'],
        jaehyuk:['응답이 오는 대로 여기에 표시하겠습니다.','I’ll mark off each reply here.']
      };
      if(topic==='move'&&kind==='emergency')return lead+'\n\n'+SDACMail.name(other,en)+'　“'+partner[other][i]+'”';
      if(id==='A4-COMPLY-02'&&key==='doyun'&&s.work.indexOf('jaehyuk')>=0)return lead+(en?'\n\nLim　“If both signatures are required, yes. I can’t give just one post an exemption.”':'\n\n임재혁　“공동 서명을 쓰면 그렇습니다. 한 초소만 예외로 둘 수도 없습니다.”');
      if(topic==='clock'&&key==='jaehyuk'&&s.work.indexOf('haeun')>=0)return lead+(en?'\n\nSeo　“Then let’s keep the handwritten times as well.”':'\n\n서하은　“그럼 당직자가 손으로 적은 시각도 같이 남겨 두죠.”');
    }
    return lead;
  }

  // Capture the decision before clearGame. The dispatch itself stays in this run's
  // mailbox. Reopening an old decision cannot backdate a later disclosure.
  function endingOrder(id,entries,day){
    var path=id==='G'?'B':id==='E_bad'||id==='E_c'?'E':id;
    var e=routes[path]&&mostRecent(entries,routes[path],day);
    return e?{id:e.id,dir:e.d,command:e.command}:null;
  }
  var echoes={
    'LJC-PROM-04':[
      ['베버에게 그날 기록부터 보여 달라고 했다. 그를 믿어서가 아니었다. 박상훈이 마지막으로 무전을 보냈을 때 누가 듣고 있었는지 알고 싶었다.','베버와 통신을 끊은 뒤에도 그가 묻던 말이 남았다. 서로 기록을 맞춰 보지 않겠느냐고.'],
      ['I asked Weber for his records. I still didn’t trust him. I wanted to know who was listening when Park made that last call.','After I cut the call I could still hear Weber asking whether we should compare records.']],
    'CH-008-3':[
      ['차단기에 손을 얹자 끝 초소까지 뛰어갔던 연락병이 아직 숨을 고르는 소리가 들렸다.','차단기에 손을 얹었다. 예비 중계기 너머로 끝 초소의 목소리가 또렷했다.'],
      ['As I reached for the switch I heard the runner from the far post still catching his breath.','My hand rested on the switch. The far post came through clearly over the spare relay.']],
    'A4-COMPLY-02':[
      ['내 명령으로 문을 열 수 있어야 한다고 공동 서명을 거절했다. 그땐 내게 명령권이 있었다.','공동 서명에 걸린다던 0.4초를 기다렸다. 이번에는 내게 서명을 청하는 창조차 뜨지 않았다.'],
      ['I’d insisted I had to be able to open a gate on my own order. Back then I still could.','I waited the promised four tenths of a second for the second signature. This time I wasn’t even asked for mine.']],
    'CA4-C003':[
      ['내가 넘긴 재배치 명단을 마지막 장까지 읽었다. 맨 아래엔 아직 내 이름이 없었다.','발령이 확인될 때까지 간부들을 남겨 두라고 했다. 내 발령 얘기는 그때 한마디도 없었다.'],
      ['I read the reassignment list I’d handed over. My own name wasn’t on it yet.','I’d kept the officers in place pending confirmation. Nobody had mentioned my own transfer.']],
    'CA4-R001':[
      ['마지막 초소는 신호가 일곱 번 울리고 나서야 전화를 받았다. 나는 그 일곱 번을 다 세고 있었다.','그날은 전화 한 통 걸지 않았다. 교대 때마다 문이 열리고, 기다리던 얼굴이 하나씩 나타났다.'],
      ['I remembered the last post to pick up that night. How long a single ring could last.','We made no calls that night. At each change of watch, another face appeared in the doorway.']],
    'CA4-R001B':[
      ['서하은이 설계도 끝에 적어 둔 번호를 눌렀던 손끝에 아직도 힘이 들어가 있었다.','서하은이 남긴 번호로 끝내 전화를 걸지 않았다. 대신 교대하러 온 얼굴들을 하나씩 기억해 뒀다.'],
      ['My fingers were still tense from dialing the last number on Seo’s diagram.','I never dialed the number Seo left. I learned the faces of the relief team instead.']],
    'CA4-R002':[
      ['가장 먼저 살펴보라고 한 인계 지점을 지도에 동그라미로 표시해 뒀다.','노출될 만한 구간을 지울 때마다 지도 위의 길은 조금씩 길어졌다.'],
      ['A circle on my map marked the handover point I’d had checked first.','The route on my map grew longer each time we struck out an exposed stretch.']],
    'CA4-G002':[
      ['따로 맞춰 둔 시계와 출동 일지를 다시 꺼냈다. 그날은 시계가 틀렸다고 생각했다.','장애 신고서에 적힌 시각부터 옮겨 적었다. 그 신고서에도 같은 오차가 있을 수 있었다.'],
      ['I took out the independent clock and the duty log. That day I’d assumed the clock was wrong.','I copied the time off my fault report. Even the report could carry the same error.']],
    'C-236':[
      ['특재사에 보냈던 기록에는 주소를 가린 자리가 남아 있었다. 어디를 가렸는지는 내가 알았다.','그날 지휘관실에 따로 보관해 둔 접속 기록을 다시 펼쳤다.'],
      ['The copy I sent SDAC still had the addresses blacked out. I knew what lay underneath.','I opened the access log I’d kept in my office that day.']],
    'C-223':[
      ['다음 송신까지 지켜보라고 한 주소가 셋이었다. 종이 한 장이면 다 적을 수 있었다.','특재사에 확인을 청했던 주소 세 개를 다시 적었다. 이번에는 그 밑에 내 이름을 썼다.'],
      ['Three addresses I’d kept under watch. They fit easily on one sheet.','I wrote out the three addresses I’d asked SDAC to check. This time I signed underneath.']]
  };
  function echo(e,en){
    var pair=e&&echoes[e.id==='CA4-R002B'?'CA4-R002':e.id];
    return pair?pair[en?1:0][e.dir==='left'?0:1]:'';
  }
  // These are memories of the briefing, not extra escape companions or rescue results.
  var answers={
    A:[
      ['마지막 인계서에 서하은의 글씨가 남았다. ‘지휘관님, 인계받는 사람 이름이 없습니다.’','Seo’s handwriting on the last handover sheet read, “Sir, nobody is named to take over.”'],
      ['강도윤이 무전으로 내 명령을 한 번 더 읽어 줬다. 내가 내린 그대로였다. 단말에는 벌써 다른 지시가 떠 있었다.','Kang read my order back by radio, word for word. The terminal already showed a different order.'],
      ['윤세진이 인계서에 연필로 적어 뒀다. ‘환자들은 내일도 여기 있어요. 누가 올지 알려 주세요.’','Yoon penciled a note on the handover. “The patients will still be here tomorrow. Please tell me who’s coming.”'],
      ['임재혁이 내게 보여 준 마지막 두 줄은 ‘수신 완료’와 ‘승인 완료’였다. 그 사이에 내 이름은 없었다.','The last two lines Lim showed me read RECEIVED and APPROVED. My name was nowhere between them.']],
    H:[
      ['서하은이 새 당직 일지 첫 장에 내 이름을 적었다. “다음 명령부터는 여기 서명해 주십시오.”','Seo put my name on the first page of a fresh watch log. “Sign here for the next order, sir.”'],
      ['무전기에서 강도윤의 목소리가 들렸다. “지휘관님, 초소에서 기다립니다. 이번엔 직접 명령을 내려 주십시오.”','Kang came over the radio. “The posts are waiting, sir. Give them the order yourself.”'],
      ['윤세진이 보낸 쪽지를 스위치 옆에 붙여 뒀다. ‘의무실 불이 잠깐이라도 나가면 바로 전화 주세요.’','I taped Yoon’s note beside the switch. “Call me if the infirmary lights so much as flicker.”'],
      ['임재혁이 수화기 하나를 내 손에 쥐여 줬다. “특재사 직통입니다. 차단기를 올려도 이쪽은 살아 있습니다.”','Lim pressed a handset into my palm. “Direct line to SDAC, sir. It’ll stay live when we throw the switch.”']],
    B:[
      ['서하은은 보고서를 고쳐 쓰지 않았다. 서로 다른 두 문안에 누가 서명했는지 적어 내 앞에 놓았다.','Seo left both versions intact and wrote down who had signed each one.'],
      ['강도윤이 보내 온 근무 일지엔 단말에 없는 한 줄이 있었다. ‘지휘관에게 재확인.’','Kang’s watch log had a line the terminal didn’t. “Checked again with commander.”'],
      ['윤세진이 진료 기록에서 이름을 가려 왔다. 남은 건 환자가 들어온 순서였다. 그 순서만으로도 충분했다.','Yoon covered the names on the charts. The order of arrival was enough.'],
      ['임재혁이 수신 기록 한 장을 돌려줬다. “지휘관님, 이건 단말을 거치기 전 겁니다.”','Lim handed back a receiver log. “Sir, this is what we had before the terminal processed it.”']],
    D:[
      ['서하은이 건넨 명단을 접었다. 직접 얼굴을 본 사람 이름 옆에만 작은 점이 찍혀 있었다.','I remembered Seo putting a small dot beside each name, but only after she had seen the person.'],
      ['문을 지키던 강도윤의 말이 생각났다. “맨 뒤에 오는 사람한테도 문은 열려 있어야 합니다.”','I remembered Kang at the gate. “It has to stay open for the last person too.”'],
      ['윤세진은 함께 걸어 본 환자 이름 옆에 빈칸을 하나씩 더 그렸다. 곁에서 부축할 사람의 자리였다.','Yoon drew another space beside each patient she’d walked with. It was for the person who would steady them.'],
      ['임재혁은 마지막 교신에서 대원 이름 대신 초소 번호를 불렀다. 나도 번호로 답했다.','On the last call Lim used post numbers instead of names. I answered with a number too.']]
  };
  function ending(id,sd,run,en){
    var path=id==='G'?'B':id==='E_bad'||id==='E_c'?'E':id;
    if(!routes[path])return null;
    var order=run&&run.commandOrder,at=order&&order.command,logs=run&&run.logs||[];
    var preferred=path==='H'?relay:path==='B'?records:path==='E'||path==='D'?movement:authority;
    var ids=(at&&at.mail?[at.mail]:[]).concat(preferred,records,movement);
    var s=scope(sd,ids,run&&run.commandDay||35,logs);
    // A selected memory already sets up the ending. Keep the order when it
    // explains a specific disclosure, not as a second, unrelated flashback.
    var opening=run&&run.memory&&!(s&&at&&at.mail===s.row.id)?'':echo(order,en);
    var lines=opening?[opening]:[];
    if(!s)return lines;
    var title=SDACOps.incomingView(s.row,en).title;
    var subject='「'+title+'」'+(/지시$/.test(title)?'를':'을');
    var names=list(s.keys,en),pending=list(s.pending,en),held=list(s.wait,en);
    function l(ko,english){return en?english:ko}
    if(!s.keys.length){
      lines.push(s.missing?l('특재사에서 온 「'+title+'」의 열람 기록을 다시 봤다. 그때 이걸 같이 읽은 사람은 이제 곁에 없다.','I checked the readers of SDAC’s “'+title+'.” None of them were still with me.'):
        l('특재사에서 온 「'+title+'」. 열람란에 적힌 건 내 이름 하나였다.','Only my name appeared on the reader list of SDAC’s “'+title+'.”'));
      lines.push(path==='H'?l('특재사 직통 회선은 남겨 뒀다. 누가 명령했느냐고 물으면 내가 직접 답할 생각이었다.','I kept the direct line open. If SDAC asked who gave the order, I’d answer.'):
        path==='D'||path==='E'?l('누구까지 확인했느냐고 묻는다면, 내가 직접 본 얼굴부터 세야 했다.','If asked whom I could account for, I would have to count the faces I’d seen myself.'):
        path==='A'?l('이 지시까지 읽고도 내가 내린 결정이었다.','I had read that order. I had made my choice.'):
        path==='I'?l('그대로 인계할 수 없는 문서가 한 장 남았다.','One document remained that I couldn’t just hand on.'):
        l('그 문장을 처음 읽었을 때 무슨 생각을 했는지, 내 손으로 적었다.','I wrote down what I’d thought the first time I read it.'));
      return lines;
    }
    var later=at&&at.mail===s.row.id&&Array.isArray(at.readers)&&s.keys.filter(function(k){return at.readers.indexOf(k)<0});
    var extra=later&&later.length?list(later,en):'';
    var who=s.keys.length===4?l('간부 네 사람','all four officers'):names;
    var alone=s.keys.length===1&&!s.missing;
    if(extra)lines.push(l('그 결정을 내린 뒤에야 '+extra+'에게도 '+subject+' 보여 줬다.','Only after that decision did I let '+extra+' see “'+title+'” too.'));
    else if(s.resolved)lines.push(l(SDACMail.name(s.gap.excluded,false)+'에게 뒤늦게 '+subject+' 건넸다. 그제야 '+SDACMail.name(s.gap.peer,false)+'과 말이 엇갈렸던 이유가 분명해졌다.',
      'I finally showed “'+title+'” to '+SDACMail.name(s.gap.excluded,true)+'. That explained the disagreement with '+SDACMail.name(s.gap.peer,true)+'.'));
    else lines.push(l('특재사에서 온 '+subject+' '+who+'에게'+(alone?'만':'')+' 보여 줬다.','I showed SDAC’s “'+title+'” to '+(alone?'only ':'')+who+'.'));
    if(s.gap&&!s.resolved&&!extra){
      var absent=SDACMail.name(s.gap.excluded,en);
      lines.push(s.keys.indexOf(s.gap.excluded)>=0?l(absent+'에게도 전문은 건넸지만, 어디서 지시가 엇갈렸는지는 끝내 함께 짚어 보지 못했다.',
        absent+' received the dispatch, but we never traced the conflicting instructions together.'):
        l(absent+'에게는 끝내 그 지시가 어디서 왔는지 말해 주지 않았다.','I never told '+absent+' where that order came from.'));
    }
    if(s.work.length){
      var rolesByRoute={H:['jaehyuk','doyun'],D:['haeun','doyun'],E:['sejin','doyun'],A:['doyun','haeun'],I:['haeun'],B:['jaehyuk','haeun']};
      var key=rolesByRoute[path].find(function(k){return s.work.indexOf(k)>=0})||s.work[0];
      var endingSet=path==='E'?'D':path==='I'?'A':path;
      var line=answers[endingSet][roles.indexOf(key)][en?1:0];
      if(path==='A'&&s.work.indexOf('doyun')>=0&&s.work.indexOf('jaehyuk')>=0){
        line=l('강도윤이 내 명령을 그대로 읽어 줬다. 임재혁이 단말을 돌려 보여 줬다. 같은 시각에 초소로 나간 명령은 달랐다.',
          'Kang read back my order. Lim turned the screen toward me. The order sent to the posts at that very moment was different.');
      }else if((path==='D'||path==='E')&&s.work.indexOf('sejin')>=0&&s.work.indexOf('doyun')>=0){
        line=l('윤세진이 부축할 사람이 필요하다고 말하자 강도윤이 명단을 받아 들었다. “제가 맨 뒤에 서겠습니다. 그분하고 같이 가죠.”',
          'When Yoon asked for someone to help a patient walk, Kang took the list. “I’ll take the rear. We can walk together.”');
      }else if(path==='H'&&s.work.indexOf('jaehyuk')>=0&&s.work.indexOf('doyun')>=0){
        line=l('“끝 초소, 들립니까?” 임재혁이 송신 버튼에서 손을 떼자 강도윤이 답했다. “잘 들립니다. 이쪽 무전은 계속 열어 두십시오.”',
          '“Far post, do you copy?” Lim released the radio key. “Loud and clear,” Kang answered. “Keep that channel open.”');
      }else if(path==='B'&&s.work.indexOf('haeun')>=0&&s.work.indexOf('jaehyuk')>=0){
        line=l('임재혁이 가져온 수신 기록 옆에 서하은이 원본을 놓았다. “같은 문서입니다. 그런데 이쪽은 제가 받기도 전에 제 이름으로 결재가 났습니다.”',
          'Seo put her copy beside Lim’s receiver log. “Same document. But here I apparently signed it before I received it.”');
      }
      if(held)lines.push(l(held+'에게는 따로 움직이지 말라고 했다.','I asked '+held+' to hold off.'));
      lines.push(line);
    }else if(held)lines.push(l(held+'에게 기다리라고 한 사람은 나였다. 그 뒤로 나는 한 번도 다음 지시를 내리지 않았다.',
      'I was the one who told '+held+' to wait. I never gave the next order.'));
    else if(pending)lines.push(l(pending+'에게 무슨 생각이 들었느냐고 묻지 못한 게 마음에 걸렸다.',
      'I wished I’d asked '+pending+' what they made of it.'));
    return lines;
  }
  function compose(card,base,note,en){
    if(card==='CA4-G002'&&note.indexOf(SDACMail.name('jaehyuk',en)+'　')===0){
      return base.split('\n\n')[0]+'\n\n'+note;
    }
    return base+'\n\n'+note;
  }
  return {compose:compose,briefing:briefing,capture:capture,beat:beat,check:check,endingOrder:endingOrder,ending:ending,oldReceipt:oldReceipt};
})();
