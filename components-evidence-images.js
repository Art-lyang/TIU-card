// Evidence identifiers never confer access. The table, log and archive supply
// only records unlocked by the current session. No game state is written here.
var EvidenceMedia = (function(){
  var captions = {
    'EV-01': ["같은 시각의 두 기록이다. 표시한 구간에서만 값이 0.03% 어긋난다.","The two traces differ by 0.03% in the marked interval."],
    'EV-02': ["야간 당직자가 수신기에 연결한 기록지에 신호가 잡힌 구간을 표시했다.","The night operator circled a burst of signals on the receiver printout."],
    'EV-03': ["시기별로 그린 오염 경계를 겹쳐 보니 저지대를 따라 범위가 넓어졌다.","Successive survey outlines show the affected area spreading across low ground."],
    'EV-04': ["두 음성의 파형을 겹쳐 보니 말소리가 끊기는 지점이 같다. 이 자료만으로는 누가 말했는지 알 수 없다.","Both recordings break off at the same points. The waveforms alone cannot identify the speaker."],
    'EV-05': ["추적 경로의 일부가 해안 방벽 관측 지점과 겹친다.","Part of the trail crosses observation points along the coastal barrier."],
    'EV-06': ["처음 조회했을 때만 맨 아래에 이름이 없는 항목이 나타났다.","An unnamed entry appeared at the bottom of the first readout only."],
    'EV-07': ["호출 경로를 따라가면 관측 신호가 내부 구조도 바깥까지 이어진다.","The observation signal follows a path beyond the boundary of the internal diagram."],
    'EV-08': ["운용 절차 일부에 밑줄이 그어져 있다. 발행처와 승인자는 확인할 수 없다.","The excerpt marks a section of the procedures. Its issuer and signatory are unknown."],
    'EV-09': ["방벽 지도와 베버가 건넨 자료를 나란히 놓았다. 표시한 곳은 미분류 구간이다.","We laid Weber’s document beside the barrier map. The marked sector was unclassified."],
    'EV-10': ["서하은이 공식망 밖에 보관한 사본이다. 권한 항목에서는 GRANT만 읽힌다.","Seo kept this copy offline. Only GRANT remains legible in the permissions field."],
    'EV-11': ["격리 구역 하부의 신호가 ORACLE의 정기 처리 시각인 02시 47분과 맞물린다.","The signal below containment coincides with ORACLE’s scheduled run at 02:47."],
    'EV-12': ["복도에 열원이 잡힌 직후부터 영상이 끊긴다.","The camera cuts out just after a heat source appears in the corridor."],
    'EV-13': ["배양기에서 나온 시료의 가장자리가 SPEC-012의 초기 관찰 사진과 닮았다.","The edge of the incubator sample resembles the early photographs of SPEC-012."],
    'EV-14': ["장치의 가장자리와 배선이 콘크리트에 묻혀 있다.","Concrete surrounds the edges of the device and its wiring."],
    'EV-15': ["도면에는 벽으로 표시된 곳이다. 사물함을 옮기자 좁은 통로가 드러났다.","The plan shows a solid wall. Moving the lockers revealed a narrow passage."],
    'EV-16': ["격리실 바닥에 측정기를 대자 진동과 함께 간섭 신호가 잡혔다.","The probe on the isolation room floor picked up interference along with the vibration."],
    'EV-17': ["같은 시각의 출입 기록을 대조했다. 관측실에 남은 사본에서 한 줄이 바뀌었다.","One row differs between the original access record and the observation room copy."],
    'EV-18': ["제한 통행 홀의 기둥 뒤편이다. 카메라에서는 출입구가 보이지 않는다.","The camera cannot see the doorway behind the column in the restricted hall."],
    'EV-19': ["1,200°C로 소각한 뒤 남은 재다. 확대해 보니 미세한 구조가 남아 있다.","A fine structure is still visible under magnification in the ash left after incineration at 1,200°C."],
    'EV-20': ["같은 카메라에서 뽑은 연속 화면이다. 서 있던 개체가 순식간에 유리 앞까지 접근했다.","Three frames from one camera show the motionless specimen suddenly closing the distance to the glass."],
    'EV-21': ["보고 양식은 그대로다. 현장 판단이 적힌 항목만 뒤로 옮겼다.","The form is unchanged. The field assessment has moved lower on the page."],
    'EV-22': ["야간 순찰 때 찍은 사진이다. 나뭇가지가 시야를 가려 철책이 꺾이는 곳부터 보이지 않는다.","On the night patrol, branches obscured the fence beyond the bend."],
    'EV-23': ["윤세진이 따로 모아 둔 관찰 기록이다. 대원 이름은 가렸다.","Yoon kept these observations separately. The personnel names are masked."],
    'EV-24': ["위험 수치가 같은 두 지시서다. 서하은이 대응 기준이 다른 대목에 밑줄을 그었다.","Both orders cite the same risk level. Seo underlined the different response criteria."],
    'EV-25': ["강도윤이 날짜별 순찰로를 겹쳐 그렸다. 어느 경로도 표시한 구역을 지나지 않는다.","Kang overlaid the patrol routes from several days. All of them skirt the marked area."],
    'EV-26': ["윤세진이 측정값을 다시 찍어 봤다. 이번에도 모든 점이 기준선 한쪽에 모였다.","Yoon plotted the readings again. Every point still falls on the same side of the reference line."],
    'EV-27': ["임재혁이 단말 목록에 없는 계층을 표시했다. 번호로 조회해도 내용은 열리지 않는다.","Lim circled a layer missing from the terminal list. Looking up its number returned no content."],
    'EV-28': ["네 사람이 보관한 원본과 중앙 기록에서 서로 다른 부분을 표시했다.","The marks show where the four officers’ originals differ from the central records."],
    'EV-29': ["간부들이 지목한 곳과 측정 지점이 B2 후면 격벽에서 만난다. 그 너머는 확인하지 못했다.","The reports and readings converge on the rear bulkhead on B2. What lies beyond it is unknown."],
    'EV-30': ["같은 구간을 조회해도 감시가 덜한 경로가 있다. 임재혁이 그 경로를 실선으로 이었다.","Lim traced a route with less monitoring for the same query."],
    'EV-31': ["같은 안건에 대해 ORACLE과 현장 지휘부가 내린 판단을 나란히 적었다.","ORACLE’s recommendation and the field command’s decision appear side by side."],
    'EV-32': ["명령을 집행하기 전에 대원들에게 설명할 시간을 따로 잡았다.","The revised schedule makes time to brief the team before carrying out the order."],
    'EV-33': ["자동화 승인서에 현장 인원 재교육 비용이 별도 항목으로 잡혀 있다.","The automation approval includes a separate budget line for retraining field personnel."],
    'EV-34': ["보고서 뒤에 붙인 부록이다. 대원들의 피로와 불안 증세가 이름 없이 적혀 있다.","An anonymous appendix records signs of fatigue and anxiety among the personnel."],
    'EV-35': ["ORACLE이 개입한 지점부터 실제 수치가 예상 경로에서 벗어났다.","The actual reading diverged from the projection when ORACLE stepped in."],
    'EV-SDAC-01': ["왼쪽은 자동 집계한 교대 시각, 오른쪽은 현장 서명으로 확인한 인계 완료 시각이다. 두 기록의 기준이 다르다.","The shift change on the left was logged automatically. The signed record on the right marks the actual end of the handover."],
    'EV-HS-01': ["삭제된 발신 문서에서 격벽 점검 계획 일부를 복구했다. 지휘관의 이름은 지워져 있다.","Part of the bulkhead inspection plan survived in a deleted dispatch. The commander’s name is missing."],
    'EV-HS-02': ["02시 47분부터 38초간 남은 기록이다. 서버 랙 C-3의 전력 사용량이 평소의 340%까지 치솟았다.","The capture covers 38 seconds from 02:47. Power draw at rack C-3 reached 340% of normal."],
    'EV-HS-03': ["B2 후면 격벽의 열 분포와 진동 기록이다. 같은 위치에서 0.7 Hz 진동이 잡혔다.","The thermal scan and the 0.7 Hz vibration trace come from the same point on the rear bulkhead on B2."]
  };
  // Explicit links, not all archive entries whose unlock condition uses this LOG.
  var links = {
    'ARC-SPEC-001':'EV-20', 'ARC-SPEC-011':'EV-04', 'ARC-SPEC-012':'EV-03',
    'ARC-INC-SHELL-VOICE':'EV-04', 'ARC-INC-BLOODPIT-SPREAD':'EV-03',
    'ARC-SHELL-GANGWON-ENCOUNTER':'EV-04', 'ARC-SYS-PROXY':'EV-08',
    'ARC-SYS-COASTAL':'EV-09', 'ARC-INC-COASTAL-MIRROR':'EV-09',
    'ARC-INC-OBSERVER-PROTO':'EV-06', 'ARC-INC-STAFF-REVIEW':'EV-28',
    'ARC-INC-B3-PREDECESSOR':'EV-HS-01', 'ARC-SYS-RESOURCE-FAILSAFE':'EV-35'
  };
  function src(id,small){
    if(!Object.prototype.hasOwnProperty.call(captions,id))return null;
    return 'assets/images/evidence/'+(small?'thumbs/':'records/')+id.toLowerCase()+'.webp';
  }
  function description(id){var text=captions[id];return text?evidenceText(text[0],text[1]):''}

  // Limit requests even in the long, nested scrolling list. Offscreen images
  // keep their space. Unmounting a tab cancels pending observations.
  function Thumb(p){
    var ref=React.useRef(null),visible=useState(false),failed=useState(false);
    useEffect(function(){
      if(typeof IntersectionObserver==='undefined'){visible[1](true);return}
      var observer=new IntersectionObserver(function(rows){
        if(rows.some(function(r){return r.isIntersecting})){
          visible[1](true);observer.disconnect();
        }
      });
      observer.observe(ref.current);
      return function(){observer.disconnect()};
    },[]);
    var url=src(p.id,true);
    return h('span',{ref:ref,className:'ev-thumb','aria-hidden':true},
      visible[0]&&url&&!failed[0]?h('img',{src:url,alt:'',decoding:'async',onError:function(){failed[1](true)}}):
        h('span',null,p.id));
  }
  function thumb(id){return h(Thumb,{id:id,key:id})}

  function Lightbox(p){
    var ref=React.useRef(null),zoom=useState(false);
    React.useLayoutEffect(function(){
      var d=ref.current;
      if(d.showModal)d.showModal();else d.setAttribute('open','');
      function keys(e){
        if(e.key==='Escape'){e.preventDefault();e.stopPropagation();p.close()}
      }
      window.addEventListener('keydown',keys,true);
      return function(){
        window.removeEventListener('keydown',keys,true);
        if(d.close&&d.open)d.close();
      };
    },[]);
    var zoomLabel=zoom[0]?evidenceText('화면에 맞추기','Fit image'):evidenceText('원본 크기','Actual size');
    return h('dialog',{ref:ref,className:'ev-lightbox','aria-label':p.ev.name,
      onCancel:function(e){e.preventDefault();p.close()},onClick:function(e){if(e.target===ref.current)p.close()}},
      h('div',{className:'ev-lightbox-body'},
        h('div',{className:'ev-lightbox-head'},
          h('strong',null,p.ev.name),
          h('button',{type:'button',className:'ev-image-close',onClick:p.close},evidenceText('닫기','Close'))),
        h('div',{className:'ev-lightbox-view'+(zoom[0]?' is-zoomed':''),tabIndex:0},
          h('img',{src:src(p.ev.id),alt:description(p.ev.id),draggable:false,onError:p.close})),
        h('div',{className:'ev-lightbox-foot'},
          h('span',null,description(p.ev.id)),
          h('button',{type:'button',onClick:function(){zoom[1](!zoom[0])}},zoomLabel))));
  }
  function Detail(p){
    var id=p.ev.id,url=src(id),failed=useState(false),opened=useState(false);
    if(!url)return null;
    function close(){opened[1](false)}
    return h('figure',{className:'ev-figure','data-evidence':id},
      !failed[0]&&h('button',{type:'button',className:'ev-enlarge',
        'aria-label':evidenceText('이미지 확대 · ','Enlarge image · ')+p.ev.name,'aria-haspopup':'dialog',
        onClick:function(){opened[1](true)}},
        h('img',{src:url,alt:'',width:960,height:640,decoding:'async',onError:function(){failed[1](true)}}),
        h('span',null,evidenceText('확대','Enlarge'))),
      h('figcaption',null,description(id)),
      opened[0]&&h(Lightbox,{ev:p.ev,close:close}));
  }
  function figure(ev){return ev?h(Detail,{key:ev.id,ev:ev}):null}
  function related(logs,logId,entry){
    var id=entry&&links[entry];
    if(!id&&!logId)return null;
    var ev=getCollectedEvidence(logs||[]).find(function(e){return id?e.id===id:e.src===logId});
    return ev?figure(localizeEvidenceRecord(ev)):null;
  }
  // These comparisons cite only records in hand. Reading them never reserves
  // evidence or grants the reward for an existing combo.
  function comparison(id,logs){
    function has(key){return logs.indexOf(key)>=0}
    var L=evidenceText;
    if(id==='EV-04'&&has('LOG-M002-VOICES')){
      return has('LOG-M002-VOICE-MATCH')?
        L('강원 동부에서 들은 목소리가 당시 교신과 일치한다. 같은 개체였는지는 아직 확인할 수 없다.',
          'The voices heard in eastern Gangwon match the old transmission. The identity of the specimen is still unconfirmed.'):
        L('현장에서 박상훈 중위의 보고를 들었다. 당시 교신과 목소리가 일치한다는 판정은 아직 없다.',
          'We heard Lieutenant Park’s report in the field. No voice match with the original transmission has been confirmed.');
    }
    if(id==='EV-19'&&has('LOG-005'))return L('서식지 자료에는 오염이 퍼진 범위가, 소각 기록에는 열을 가한 뒤 남은 구조가 보인다. 잔여물이 살아 있는지는 알 수 없다.',
      'The survey shows the spread of contamination. The ash shows a structure that survived heating. Neither establishes whether the residue is alive.');
    if(id==='EV-13'&&has('LOG-005'))return L('배양기 시료가 초기 관찰 사진과 닮았다. 모양만으로 같은 곳에서 왔다고 단정할 수는 없다.',
      'The culture resembles the early survey images. Shape alone cannot establish a common origin.');
    if(id==='EV-20'&&has('LOG-013'))return L('드론에는 열원 네 곳이 잡혔다. 이 화면만으로는 네 개체가 모두 같은 행동을 보였다고 볼 수 없다.',
      'The drone detected four heat sources. These frames do not show whether all four subjects behaved the same way.');
    if(id==='EV-23'&&has('LOG-CHAR-SEJIN-KINDLE'))return L('관찰 일지에서 기준선을 확인했다. 이 기록에는 이름이 없어 개인별 측정값과 연결할 수 없다.',
      'The notebook supplies a reference line. The anonymous cases cannot be assigned to individual readings.');
    if(id==='EV-31'&&has('LOG-CHAR-HAEUN-PARALLAX'))return L('서하은의 대조표를 보면 위험 수치가 같아도 지시가 달라진다. 이 메모에는 지휘부가 다른 결정을 내린 이유가 남아 있다.',
      'Seo’s comparison shows different orders at the same risk level. This note preserves the field command’s reasoning.');
    if(id==='EV-35'&&has('LOG-CB-STABILITY'))return L('대원 설명회는 지부가 정한 절차다. 수치를 직접 보정한 쪽은 ORACLE이었다.',
      'The branch scheduled the briefing. ORACLE made the adjustment to the readings.');
    if(id==='EV-SDAC-01'&&has('LOG-RH-SUMMARY'))return L('우선순위를 조정한 보고서와 교대 시각표는 따로 보관한다. 두 기록에서 차이가 생긴 이유가 같다는 근거는 없다.',
      'Keep the reordered report and the shift log separate. There is no evidence that the two discrepancies have the same cause.');
    if(id==='EV-29'&&has('LOG-093'))return L('간부들이 짚은 위치에서 열과 진동이 확인됐다. 격벽 안쪽을 직접 본 사람의 기록은 없다.',
      'The heat and vibration were recorded at the point identified by the officers. There is no eyewitness account of the other side in these records.');
    return '';
  }
  function compare(ev,logs){
    if(logs.indexOf(ev.src)<0)return null;
    var note=comparison(ev.id,logs);
    return note?h('div',{className:'ev-reference'},h('strong',null,evidenceText('기록 대조','Record comparison')),note):null;
  }
  return {thumb:thumb,figure:figure,related:related,compare:compare,description:description,src:src,archiveLinks:links};
})();
