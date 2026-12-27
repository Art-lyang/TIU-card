// TERMINAL SESSION — components-evening.js
// EveningChat (i18n-ready)
var tt=function(path,params,fallback){if(typeof t==='function'){var v=t(path,params);return(v&&v!==path)?v:(fallback||path)}return fallback||path};
function localizeFactionRelation(r){
  if(!r)return r;
  if(!window.TS_I18N||window.TS_I18N.getLocale()!=='en')return r.id==='meridian'?Object.assign({},r,{name:'메리디언'}):r;
  var v=r.value||0;
  var statusMap={
    oracle:v>=75?'Surveillance aligned':v>=55?'Command link stable':v>=35?'Suspicion rising':'Defection risk',
    prometheus:v>=70?'Cooperation possible':v>=50?'Contact maintained':v>=35?'Mutual distrust':'Hostile memory',
    dg:v>=75?'High dependency':v>=55?'Active dealings':r.status==='지원 계약'?'Support accepted':v>=40?'In talks':'Contact opened',
    meridian:r.status==='자료 접근 제한'?'Access restricted':v>=70?'High dependency':v>=50?'Data exchange':r.status==='지원 계약'?'Support accepted':v>=35?'Contact maintained':'Strained relations'
  };
  var hintMap={
    oracle:v>=75?'Control-friendly':'Independent judgment margin',
    prometheus:'Truth / escape route',
    dg:'Supply terms and operational influence',
    meridian:'Data and access requests'
  };
  return Object.assign({},r,{status:statusMap[r.id]||r.status,hint:hintMap[r.id]||r.hint});
}
function FactionRelationPanel(p){
  if(typeof getFactionRelations!=='function')return null;
  var rows=getFactionRelations(p.logs||[],p.gi||0).map(localizeFactionRelation);
  if(!rows||rows.length===0)return null;
  return h('div',{className:'evening-relations'},
    h('div',{className:'evening-relations-head'},
      h('span',null,tt('evening.factions',null,'FACTION RELATIONS')),
      h('span',null,tt('evening.liveMatrix',null,'LIVE MATRIX'))),
    h('div',{className:'evening-relations-grid'},
    rows.map(function(r){return h('div',{key:r.id,className:'evening-relation-card',style:{borderColor:r.tone}},
      h('div',{className:'evening-relation-top'},
        h('span',{className:'evening-relation-name',style:{color:r.tone}},r.name),
        h('span',{className:'evening-relation-value'},String(r.value).padStart(2,'0'))),
      h('div',{className:'evening-relation-bar',title:r.hint},
        h('div',{style:{width:r.value+'%',height:'100%',background:r.tone,boxShadow:'0 0 8px '+r.tone}})),
      h('div',{className:'evening-relation-status'},r.status)
    )})
    )
  );
}

// One full-width target. An internal log entry must never look like a sent report.
function EveningReportButton(p){
  var l=SDAC.l,record=p.record;
  var note=record
    ?(record.to==='in'?l('지휘일지에 보관','Filed locally'):l('특재사 송신 완료','Sent to SDAC'))
    :l('후속 지원 및 지시에 반영 · 통화와 별도','Informs support and orders · No call used');
  return h('button',{type:'button',className:'sd-open','aria-haspopup':'dialog',
      'data-state':record?'success':'ready',disabled:p.disabled,onClick:p.onOpen},
    h('svg',{className:'sd-document',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',
        strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:'false'},
      h('path',{d:'M14 2.5H5.5a1 1 0 0 0-1 1v17a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V8L14 2.5ZM14 2.5V8h5.5'}),
      h('path',{d:record?'m8.5 14 2.5 2.5 4.5-5':'M8.5 8h2M8.5 12H15.5M8.5 16H13'})),
    h('span',{className:'sd-caption'},
      h('strong',null,l('특재사 정기보고','SDAC report')),h('small',null,note)),
    h('span',{className:'sd-action-label'},record?l('기록 보기','View record'):l('작성하기','Write'),
      h('svg',{viewBox:'0 0 16 16',fill:'none',stroke:'currentColor',strokeWidth:1.7,
          strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:'false'},
        h('path',{d:'m6 3.5 4.5 4.5L6 12.5'}))));
}


function EveningIncomingButton(p){
  var l=SDAC.l,unread=p.rows.filter(function(row){return !row.readDay});
  var pending=p.rows.filter(SDACOps.pendingIncoming);
  var selected=unread[0]||pending[0]||p.rows[p.rows.length-1];
  if(!selected)return null;
  return h('button',{type:'button',className:'sd-open sd-incoming-open','aria-haspopup':'dialog',
      'data-state':(unread.length||pending.length)?'ready':'success',disabled:p.disabled,onClick:function(){p.onOpen(SDACOps.incomingKey(selected))}},
    h('svg',{className:'sd-document',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',
      strokeWidth:1.5,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:'false'},
      h('path',{d:'M3 14v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5M3 14h5l2 3h4l2-3h5M12 3v9m-4-4 4 4 4-4'})),
    h('span',{className:'sd-caption'},
      h('strong',null,l('특재사 수신 전문','SDAC received dispatch')),
      h('small',null,unread.length?l('미열람 '+unread.length+'건',unread.length+' unread')+
        (pending.length>unread.length?l(' · 처리 대기 '+(pending.length-unread.length)+'건',' · '+(pending.length-unread.length)+' awaiting action'):''):
        pending.length?l('처리 대기 전문 '+pending.length+'건',pending.length+' dispatches awaiting action'):l('오늘 받은 전문','Today’s dispatch'))),
    h('span',{className:'sd-action-label'},unread.length?l('열람','Read'):pending.length?l('처리','Review'):l('다시 보기','Review'),
      h('svg',{viewBox:'0 0 16 16',fill:'none',stroke:'currentColor',strokeWidth:1.7,
        strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,focusable:'false'},
        h('path',{d:'m6 3.5 4.5 4.5L6 12.5'}))));
}

// Resolve the original response once by scene, never by today's date. Only translate copy.
function localizeEveningResponse(ec,resp){
  if(!resp||typeof tc!=='function'||!window.TS_I18N||window.TS_I18N.getLocale()!=='en')return resp;
  var key=getEveningResponseKey(ec);
  var loc=key&&tc('eveningResponses',key,null);
  if(!loc)return resp;
  function side(base,en){
    if(!base||!en)return base;
    return Object.assign({},base,{label:en.label||base.label,reply:en.reply||base.reply});
  }
  return {a:side(resp.a,loc.a),b:side(resp.b,loc.b)};
}
function eveningDayCap(key,tier){
  // These contacts have no early chats. Keep the trust-specific lines, but use the full date window.
  if(key==='soyoung'||key==='weber'||key==='foster')return 99;
  return ({low:10,mid:24,high:99,bond:99})[tier]||99;
}
function isEveningContactUnavailableByLogs(c,logs){
  return !c||isOfficerAbsent(c.key,logs);
}
function EveningChat(p){
  var s1=useState(null),selChar=s1[0],setSelChar=s1[1];
  var s2=useState(0),li=s2[0],setLi=s2[1];
  var s3=useState(false),done=s3[0],setDone=s3[1];
  var _doneToday=useState({}),doneToday=_doneToday[0],setDoneToday=_doneToday[1];
  var _skipC=useState(false),showSkipConfirm=_skipC[0],setShowSkipConfirm=_skipC[1];
  var chars=[{name:'서하은',key:'haeun',role:'부지휘관 / 데이터분석관'},{name:'강도윤',key:'doyun',role:'전술지휘관'},{name:'윤세진',key:'sejin',role:'연구원 / 의료관'},{name:'임재혁',key:'jaehyuk',role:'정보분석관 / 기술관'},{name:'마르쿠스 베버',key:'weber',role:'프로메테우스'},{name:'닉 포스터',key:'foster',role:'프로메테우스'},{name:'박소영',key:'soyoung',role:'분석관'}];
  var INTRO_LOG_BY_CONTACT_KEY={haeun:'LOG-INTRO-SH',doyun:'LOG-INTRO-KD',sejin:'LOG-INTRO-YS',jaehyuk:'LOG-INTRO-IJ'};
  var available=chars.filter(function(c){var reqIntro=INTRO_LOG_BY_CONTACT_KEY[c.key];if(reqIntro&&p.logs.indexOf(reqIntro)<0&&p.act<2)return false;if(isEveningContactUnavailableByLogs(c,p.logs))return false;if(c.name==='서하은'&&p.logs.indexOf('LOG-050')>=0)return false;if(c.name==='강도윤'&&p.logs.indexOf('LOG-075')>=0)return false;if(c.name==='마르쿠스 베버'&&(p.logs.indexOf('LOG-080')<0||p.act<4||p.day<29))return false;if(c.name==='닉 포스터'&&(p.day<27||p.act<3||(p.logs.indexOf('LOG-081')<0&&p.logs.indexOf('LOG-080')<0)))return false;if(c.name==='박소영'&&(p.logs.indexOf('LOG-082')<0||p.logs.indexOf('LOG-INTRO-SY')<0||p.act<4||p.day<29))return false;return true});
  var usedEv=p.usedEvening||[];
  var ecBaseKey=function(ec){return ec.char+'_'+ec.act[0]+'_'+ec.dayMin+'-'+ec.dayMax};
  var _ecKeyCounts={};EVENING_CHATS.forEach(function(ec){var k=ecBaseKey(ec);_ecKeyCounts[k]=(_ecKeyCounts[k]||0)+1});
  var ecKey=function(ec){var base=ecBaseKey(ec);return ec.responseKey||base+'_'+(ec.historyPrefix||String((ec.lines&&ec.lines[0])||'').slice(0,28))};
  var ecUsed=function(ec){if(ec&&ec.responseKey==='jaehyuk_2_5-99'&&p.logs&&p.logs.indexOf('LOG-EV-UNLOCK')<0)return false;var base=ecBaseKey(ec);return usedEv.indexOf(ecKey(ec))>=0||((_ecKeyCounts[base]||0)<=1&&usedEv.indexOf(base)>=0)};
  var charKeyMap2={'서하은':'haeun','강도윤':'doyun','윤세진':'sejin','임재혁':'jaehyuk','마르쿠스 베버':'weber','닉 포스터':'foster','박소영':'soyoung'};
  var INTRO_LOG_MAP={'서하은':'LOG-INTRO-SH','강도윤':'LOG-INTRO-KD','윤세진':'LOG-INTRO-YS','임재혁':'LOG-INTRO-IJ'};
  function getChatI18nKey(ec){
    if(!ec) return '';
    if(ec.responseKey) return ec.responseKey;
    var ck = charKeyMap2[ec.char] || '';
    return ck ? (ck + '_' + ec.act[0] + '_' + ec.dayMin + '-' + ec.dayMax) : '';
  }
  function localizeChatLines(ec, fallbackLines){
    var key = ec.lineKey || getChatI18nKey(ec);
    var loc = (typeof tc==='function')?tc('eveningChats',key,null):null;
    return (loc && loc.lines) ? loc.lines : fallbackLines;
  }
  var chat=null;
  if(selChar){
    var ck=charKeyMap2[selChar.name]||'';
    var tier=(typeof getTrustTier==='function'&&ck)?getTrustTier(p.trust,ck):'mid';
    var dayCap=eveningDayCap(ck,tier);
    var sortByDay=function(a,b){return a.dayMin-b.dayMin};
    var introLog=INTRO_LOG_MAP[selChar.name];
    var introDone=introLog&&p.logs.indexOf(introLog)>=0;
    var skipIntro=function(ec){return !(introDone&&ec.dayMin===1&&ec.act.indexOf(1)>=0)};
    var evalCond=function(ec){
      if(!ec.condFn)return true;
      try{return ec.condFn({logs:p.logs,trust:p.trust,facility:p.facility,day:p.day,act:p.act,gi:p.gi})}catch(e){return true}
    };
    var deckCond=function(ec){
      try{return (typeof sessionDeckEveningOk!=='function')||sessionDeckEveningOk(ec,{logs:p.logs,trust:p.trust,facility:p.facility,day:p.day,act:p.act})}catch(e){return true}
    };
    var matches=EVENING_CHATS.filter(function(ec){
      return ec.char===selChar.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&ec.dayMin<=dayCap&&!ecUsed(ec)&&skipIntro(ec)&&evalCond(ec)&&deckCond(ec)
    }).sort(sortByDay);
    var urgentMatches=matches.filter(function(ec){return ec.priority==='urgent'});
    var eventMatches=matches.filter(function(ec){return ec.priority==='event'});
    if(urgentMatches.length>0){chat=urgentMatches[0]}
    else if(eventMatches.length>0){chat=eventMatches[0]}
    else if(matches.length>0){chat=matches[0]}
    else{
      matches=EVENING_CHATS.filter(function(ec){return ec.char===selChar.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&ec.dayMin<=dayCap&&!ecUsed(ec)&&skipIntro(ec)&&evalCond(ec)&&deckCond(ec)}).sort(sortByDay);
      if(matches.length>0){chat=matches[0]}
      else{
        matches=EVENING_CHATS.filter(function(ec){return ec.char===selChar.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&skipIntro(ec)&&evalCond(ec)&&deckCond(ec)}).sort(sortByDay);
        if(matches.length>0)chat=matches[matches.length-1];
        else{
          matches=EVENING_CHATS.filter(function(ec){return ec.char===selChar.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&skipIntro(ec)&&evalCond(ec)&&deckCond(ec)}).sort(sortByDay);
          chat=matches.length>0?matches[matches.length-1]:null
        }
      }
    }
  }
  var chatLines=chat?localizeChatLines(chat,chat.lines||[]):[];
  var resp=(chat)?localizeEveningResponse(chat,(typeof getEveningResponse==='function')?getEveningResponse(chat,p.trust):null):null;
  var noChat=selChar&&(!chat||chatLines.length===0);
  var noChatText=tt('evening.noAvailableChat',null,'오늘은 추가 대화 기록이 없습니다.');
  var s4=useState(0),ci=s4[0],setCi=s4[1];
  var _ch=useState(false),choiceDone=_ch[0],setChoiceDone=_ch[1];
  var _rl=useState(''),replyLine=_rl[0],setReplyLine=_rl[1];
  useEffect(function(){if(selChar){setLi(0);setCi(0);setDone(false);setChoiceDone(false);setReplyLine('')}},[selChar]);
  useEffect(function(){if(!chat||!selChar||chatLines.length===0)return;
    var curLine=chatLines[li];if(!curLine)return;
    if(ci<curLine.length){var spd=curLine[ci]==='.'||curLine[ci]==='…'?80:35;var t=setTimeout(function(){setCi(function(v){return v+1})},spd);return function(){clearTimeout(t)}}
    else{if(li<chatLines.length-1){var t2=setTimeout(function(){setLi(function(v){return v+1});setCi(0)},500);return function(){clearTimeout(t2)}}
    else{var t3=setTimeout(function(){setDone(true)},400);return function(){clearTimeout(t3)}}}},[li,ci,chat,selChar]);
  var isEveningContactDisabled=function(c){
    if(!c)return true;
    if(isEveningContactUnavailableByLogs(c,p.logs))return true;
    var completed=!!doneToday[c.name];
    var locked=Object.keys(doneToday).length>0&&!completed;
    return completed||locked;
  };
  var pickChar=function(c){
    if(isEveningContactDisabled(c))return;
    setSelChar(c);if(p.onChat)p.onChat(c.name);
    var ck2=charKeyMap2[c.name]||'';var tier2=(typeof getTrustTier==='function'&&ck2)?getTrustTier(p.trust,ck2):'mid';
    var dayCap2=eveningDayCap(ck2,tier2);
    var sortD=function(a,b){return a.dayMin-b.dayMin};
    var il2=INTRO_LOG_MAP[c.name];var id2=il2&&p.logs.indexOf(il2)>=0;var si2=function(ec){return!(id2&&ec.dayMin===1&&ec.act.indexOf(1)>=0)};
    var ec2=function(ec){if(!ec.condFn)return true;try{return ec.condFn({logs:p.logs,trust:p.trust,facility:p.facility,day:p.day,act:p.act,gi:p.gi})}catch(e){return true}};
    var dc2=function(ec){try{return (typeof sessionDeckEveningOk!=='function')||sessionDeckEveningOk(ec,{logs:p.logs,trust:p.trust,facility:p.facility,day:p.day,act:p.act})}catch(e){return true}};
    var m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&ec.dayMin<=dayCap2&&!ecUsed(ec)&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
    if(m2.length===0)m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&ec.dayMin<=dayCap2&&!ecUsed(ec)&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
  };
  var pickResp=function(opt){
    var cn=selChar.name;if(p.onResponse)p.onResponse(cn,opt.trust||0);
    if(opt.log&&p.onLog)p.onLog(opt.log);
    setReplyLine(opt.reply||'');setChoiceDone(true)
  };
  var returnToEvening=function(){
    if(selChar)setDoneToday(function(prev){var next=Object.assign({},prev);next[selChar.name]=true;return next});
    if(chat&&p.onMarkEvening)p.onMarkEvening(ecKey(chat));
    setSelChar(null);setShowSkipConfirm(false);
  };
  useEffect(function(){
    var onKey=function(e){
      if(!selChar){
        if(showSkipConfirm){
          if(e.key==='Enter'||e.key===' '||e.key==='2'||e.code==='Numpad2'){e.preventDefault();p.onDone();return}
          if(e.key==='Escape'||e.key==='Backspace'||e.key==='1'||e.code==='Numpad1'){e.preventDefault();setShowSkipConfirm(false);return}
        }
        var n=-1;
        if(/^[0-9]$/.test(e.key))n=parseInt(e.key,10);
        else if(e.code&&/^Numpad[0-9]$/.test(e.code))n=parseInt(e.code.slice(6),10);
        if(n>=1&&n<=available.length&&!isEveningContactDisabled(available[n-1])){e.preventDefault();pickChar(available[n-1])}
        else if(Object.keys(doneToday).length>0&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setShowSkipConfirm(true)}
      }else if(done&&!choiceDone&&resp){
        var idx=-1;
        if(e.key==='1'||e.code==='Numpad1'||e.key==='ArrowLeft')idx=0;
        else if(e.key==='2'||e.code==='Numpad2'||e.key==='ArrowRight')idx=1;
        if(idx<0)return;
        var opt=idx===0?resp.a:resp.b;
        if(opt){e.preventDefault();pickResp(opt)}
      }else if((noChat||done)&&(!resp||choiceDone)){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();returnToEvening()}
        else if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();returnToEvening()}
      }
    };
    window.addEventListener('keydown',onKey);
    return function(){window.removeEventListener('keydown',onKey)};
  },[selChar,done,choiceDone,resp,available,doneToday,showSkipConfirm,noChat]);
  if(!selChar)return h(React.Fragment,null,
    h('div',{className:'screen'},
      h('div',{className:'title-frame'},h('span',null,'ORACLE // EVENING')),
      h('div',{style:{fontFamily:"var(--font-ui)",fontSize:16,color:'rgba(var(--ui-rgb),.9)',textAlign:'center',margin:'12px 0 4px',letterSpacing:1}},'DAY '+Math.max(1,(p.day||1)-1)+' '+tt('evening.dayEnd',null,'종료')),
      h('div',{style:{fontSize:13,color:'rgba(var(--ui-rgb),.6)',textAlign:'center',marginBottom:20}},tt('evening.selectChar',null,'간부진 한 명과 대화할 수 있습니다.')),
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(2, minmax(96px, 112px))',gap:'16px 18px',justifyContent:'center',maxWidth:260,margin:'0 auto'}},
        available.map(function(c,idx){var portrait=CHAR_IMG[c.name]||null;return h('div',{key:c.name,onClick:function(){pickChar(c)},style:{cursor:'pointer',textAlign:'center',padding:'14px 10px 10px',border:'1px solid rgba(var(--ui-rgb),.15)',borderRadius:8,background:'rgba(var(--ui-rgb),.045)',width:'100%',minHeight:128,transition:'all 0.2s',position:'relative',boxSizing:'border-box'}},
          h('span',{style:{position:'absolute',top:4,left:6,fontFamily:"var(--font-ui)",fontSize:10,color:'rgba(240,160,48,.7)',letterSpacing:1}},'['+(idx+1)+']'),
          portrait?h('img',{src:portrait,style:{width:60,height:60,borderRadius:'50%',border:'2px solid rgba(var(--ui-rgb),.3)',display:'block',margin:'0 auto 6px',objectFit:'cover'}}):h('div',{style:{width:60,height:60,borderRadius:'50%',background:'var(--ui-border)',margin:'0 auto 6px'}}),
          h('div',{style:{fontSize:13,color:'var(--ui)',fontWeight:'bold'}},c.name),
          h('div',{style:{fontFamily:"var(--font-ui)",fontSize:9,color:'var(--ui-dim)',marginTop:2}},c.role))})),
      (p.logs&&p.logs.indexOf('LOG-EV-UNLOCK')>=0)&&h('button',{className:'btn evening-evidence-open',onClick:function(){if(p.onOpenEvidence)p.onOpenEvidence()},style:{display:'block',margin:'16px auto 0',fontSize:12,padding:'10px 24px',letterSpacing:1.5}},tt('evening.openEvidence',null,'▸ 조사 테이블 — 증거 조합')),
      !showSkipConfirm&&h('button',{className:'btn',style:{display:'block',order:20,margin:'20px auto 0',fontSize:11,padding:'8px 20px',opacity:0.5},onClick:function(){setShowSkipConfirm(true)}},'[ '+tt('evening.skip',null,'건너뛰기')+' ]')),
    showSkipConfirm&&h('div',{style:{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,.5)',zIndex:9998},onClick:function(){setShowSkipConfirm(false)}}),
    showSkipConfirm&&h('div',{style:{position:'fixed',top:'50%',left:'50%',transform:'translate(-50%,-50%)',zIndex:9999,maxWidth:320,maxHeight:'92dvh',overflowY:'auto',width:'90%',boxSizing:'border-box',border:'1px solid rgba(var(--ui-rgb),.25)',background:'rgba(3,7,8,.98)',borderRadius:4,padding:'18px 20px',textAlign:'center',boxShadow:'0 4px 24px rgba(0,0,0,.6)'}},
      h('div',{style:{fontSize:13,color:'var(--ui-text)',lineHeight:1.6,marginBottom:14}},tt('evening.skipConfirm',null,'대화를 건너뛰시겠습니까?')),
      h('div',{style:{display:'flex',gap:10,justifyContent:'center'}},
        h('button',{className:'btn',style:{fontSize:11,padding:'8px 20px',opacity:0.7},onClick:function(){setShowSkipConfirm(false)}},tt('common.cancel',null,'취소')),
        h('button',{className:'btn btn-amber',style:{fontSize:11,padding:'8px 20px'},onClick:p.onDone},tt('common.confirm',null,'확인')))));
  var portrait=CHAR_IMG[selChar.name]||null;
  return h('div',{className:'screen'},
    h('div',{className:'title-frame'},h('span',null,'ORACLE // EVENING')),
    h('div',{style:{textAlign:'center',margin:'8px 0',flexShrink:0}},
      portrait&&h('img',{src:portrait,className:'portrait',style:{width:80,height:80,borderRadius:'50%',objectFit:'cover'}}),
      h('div',{style:{fontSize:15,color:'var(--ui)',fontWeight:'bold',marginTop:4}},selChar.name),
      h('div',{style:{fontFamily:"var(--font-ui)",fontSize:10,color:'var(--ui-dim)',marginTop:2}},selChar.role)),
    h('div',{className:'oracle-card',style:{width:'100%',maxWidth:440,flex:1,minHeight:80,padding:'18px 20px',cursor:'default',display:'flex',flexDirection:'column',overflowY:'hidden',marginBottom:0,userSelect:'none',WebkitUserSelect:'none',touchAction:'none'}},
      h('div',{className:'oracle-card__glow'}),
      chatLines.length>0?h(React.Fragment,null,
        chatLines.slice(0,li).map(function(l,i){return h('div',{key:i,style:{fontSize:14,lineHeight:1.7,color:'rgba(var(--ui-rgb),.9)',marginBottom:8}},l)}),
        li<chatLines.length&&h('div',{key:'typing-'+li,style:{fontSize:14,lineHeight:1.7,color:'rgba(var(--ui-rgb),.9)',marginBottom:8}},chatLines[li].substring(0,ci),!done&&h('span',{style:{color:'var(--ui)',animation:'blink 1s infinite',marginLeft:1}},'█')),
        replyLine&&h('div',{style:{fontSize:13,lineHeight:1.7,color:'var(--ui)',marginTop:8,fontStyle:'italic'}},replyLine)
      ):h('div',{style:{fontSize:13,color:'rgba(var(--ui-rgb),.55)',lineHeight:1.7}},noChatText)),
    done&&!choiceDone&&resp&&h('div',{style:{width:'100%',maxWidth:440,flexShrink:0,display:'flex',flexDirection:'column',gap:8,padding:'8px 0',margin:'0 auto'}},
      [resp.a,resp.b].map(function(opt,i){var bdrCol=i===0?'rgba(var(--ui-rgb),.55)':'rgba(var(--ui-rgb),.35)';return h('button',{key:i,style:{background:'rgba(var(--ui-rgb),.045)',border:'1px solid '+bdrCol,color:'var(--ui)',fontFamily:'inherit',fontSize:14,padding:'10px 20px',cursor:'pointer',textAlign:'center',minHeight:44,display:'flex',flexDirection:'column',alignItems:'center',gap:2,transition:'all 0.3s ease'},onClick:function(){
        var cn=selChar.name;if(p.onResponse)p.onResponse(cn,opt.trust||0);
        if(opt.log&&p.onLog)p.onLog(opt.log);
        setReplyLine(opt.reply||'');setChoiceDone(true)}},h('span',null,opt.label))})),
    (noChat||done)&&(!resp||choiceDone)&&h('button',{className:'btn btn-amber',style:{display:'block',margin:'12px auto',padding:'10px 28px'},onClick:p.onDone},'[ '+tt('evening.proceedNextDay',null,tt('common.next',null,'다음'))+' ]'));
}

// Story calls are eligible on a particular night. Keep that opportunity until
// the player takes the call, while still checking live personnel and prerequisites.
var EveningStory=(function(){
  var contacts=[{name:'서하은',key:'haeun',role:'부지휘관 / 데이터분석관'},{name:'강도윤',key:'doyun',role:'전술지휘관'},{name:'윤세진',key:'sejin',role:'연구원 / 의료관'},{name:'임재혁',key:'jaehyuk',role:'정보분석관 / 기술관'},{name:'마르쿠스 베버',key:'weber',role:'프로메테우스'},{name:'닉 포스터',key:'foster',role:'프로메테우스'},{name:'박소영',key:'soyoung',role:'분석관'}];
  var intros={haeun:'LOG-INTRO-SH',doyun:'LOG-INTRO-KD',sejin:'LOG-INTRO-YS',jaehyuk:'LOG-INTRO-IJ'};
  function available(c,p){
    var logs=p.logs||[],intro=intros[c.key],has=function(id){return logs.indexOf(id)>=0};
    if((intro&&!has(intro)&&p.act<2)||isOfficerAbsent(c.key,logs))return false;
    if(c.key==='weber')return has('LOG-080')&&p.act>=4&&p.day>=29;
    if(c.key==='foster')return p.day>=27&&p.act>=3&&(has('LOG-081')||has('LOG-080'));
    // Legacy saves can have a completed inquiry but no introductory scene.
    // Do not award an unseen interview or replay one after a confrontation.
    if(c.key==='soyoung')return has('LOG-082')&&p.act>=4&&p.day>=29&&
      (has('LOG-INTRO-SY')||has('LOG-083-WATCH')||has('LOG-083-PURSUE'));
    return true;
  }
  function baseKey(ec){return ec.char+'_'+ec.act[0]+'_'+ec.dayMin+'-'+ec.dayMax}
  function key(ec){return ec.responseKey||baseKey(ec)+'_'+(ec.historyPrefix||String((ec.lines&&ec.lines[0])||'').slice(0,28))}
  function used(ec,p){
    if(ec.responseKey==='jaehyuk_2_5-99'&&(p.logs||[]).indexOf('LOG-EV-UNLOCK')<0)return false;
    var list=p.usedEvening||[],base=baseKey(ec),id=key(ec);
    if(p.progress&&p.progress.finished&&p.progress.chatKey===id)return true;
    return list.indexOf(id)>=0||(list.indexOf(base)>=0&&EVENING_CHATS.filter(function(other){return baseKey(other)===base}).length===1);
  }
  function linked(ec){
    var response=typeof getEveningResponse==='function'?getEveningResponse(ec):null;
    return ec.priority==='urgent'||ec.priority==='event'||!!(response&&((response.a&&response.a.log)||(response.b&&response.b.log)));
  }
  function permitted(ec,p,origin){
    var contact=contacts.find(function(c){return c.name===ec.char});
    if(!contact||!available(contact,p)||used(ec,p))return false;
    // The offer date established eligibility. Conditions on people, records,
    // trust and facilities still use the current campaign state.
    var context=origin?Object.assign({},p,{day:origin.day}):p;
    try{
      if(ec.condFn&&!ec.condFn(context))return false;
      if(typeof sessionDeckEveningOk==='function'&&!sessionDeckEveningOk(ec,p))return false;
    }catch(e){return false}
    return true;
  }
  function collect(p){
    var previous=p.pendingEvening||{},out={};
    EVENING_CHATS.filter(linked).forEach(function(ec){
      var id=key(ec),origin=previous[id];
      if(used(ec,p))return;
      if(origin&&Number.isInteger(origin.day)&&origin.day>=ec.dayMin&&origin.day<=ec.dayMax&&origin.day<=p.day&&ec.act.indexOf(origin.act)>=0){
        out[id]=origin;
      }else if(ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&permitted(ec,p,null)){
        out[id]={day:p.day,act:p.act};
      }
    });
    var ids=Object.keys(out);
    return ids.length===Object.keys(previous).length&&ids.every(function(id){return out[id]===previous[id]})?previous:out;
  }
  function pending(p,queue,name){
    function rank(ec){return ec.priority==='urgent'?0:ec.priority==='event'?1:2}
    return EVENING_CHATS.filter(function(ec){
      return (!name||ec.char===name)&&queue[key(ec)]&&permitted(ec,p,queue[key(ec)]);
    }).sort(function(a,b){return rank(a)-rank(b)||queue[key(a)].day-queue[key(b)].day||a.dayMin-b.dayMin});
  }
  return {contacts:contacts,intros:intros,available:available,key:key,used:used,collect:collect,pending:pending};
})();

function EveningChat2(p){
  var state=useState(function(){return FirstDuty.restoreOrder(p,FirstDuty.restoreReport(p,p.progress||{}))}),visit=state[0],setVisit=state[1];
  var visitRef=useRef(visit);
  function record(next){
    visitRef.current=next;
    if(p.onProgress)p.onProgress(next);
    setVisit(next);
  }
  var s2=useState(visit.line||0),li=s2[0],setLi=s2[1];
  var s3=useState(!!visit.read),done=s3[0],setDone=s3[1];
  var _skipC=useState(!!visit.lastOrder),showSkipConfirm=_skipC[0],setShowSkipConfirm=_skipC[1];
  // 첫 도달 안내 — 연구/시설/조사 탭과 동일한 패턴 (ts_eveningHelpSeen, ? 버튼으로 재열람)
  var help=useRlabHelp('ts_eveningHelpSeen',false);
  var reportDay=p.day-1,commandSummary=SDACCommandSummary(p.sdac,reportDay,p.logs);
  var hasUnreadIncoming=commandSummary.count>0;
  var inputCovered=!!(p.modalActive||help.open);
  var _isEnH=(typeof window!=='undefined'&&window.TS_I18N&&window.TS_I18N.getLocale&&window.TS_I18N.getLocale()==='en');
  var LH=function(ko,en){return _isEnH?en:ko};
  var helpRows=[
    [LH('야간 통신','COMMS'),LH('하루의 판단이 끝난 밤, 간부 1인과 대화할 수 있습니다. 대화는 하루 한 번뿐입니다.','After the day\'s decisions, you may speak with one officer. One conversation per night.')],
    [LH('지휘관 직통 단말','COMMAND TERMINAL'),LH('특재사 보고와 회신, 전문 공개 및 후속 협의는 간부와의 일일 대화 횟수에 포함되지 않습니다. 미회신 기록은 계속 남으며 기한이 지나면 지연 일수가 표시됩니다.','Reports, dispatch replies, disclosures and their briefings are separate from your daily officer call. Unanswered correspondence remains available and displays overdue days.')],
    [LH('신뢰','TRUST'),LH('응답 선택에 따라 그 간부의 신뢰가 오르내립니다. 신뢰는 인물 사건과 엔딩 분기에 영향을 줍니다.','Your replies raise or lower that officer\'s trust. Trust shapes personal arcs and ending branches.')],
    [LH('단서','LEADS'),LH('특정 대화에서 조사테이블·연구 콘솔이 해금되고, 새 기록과 증거가 열립니다.','Certain conversations unlock the evidence table and research console, plus new records.')],
    [LH('조합','COMBINE'),LH('증거 조합은 야간 통신에서만 가능합니다. 아래 [조사 테이블 — 증거 조합] 버튼을 눌러 [증거 조합] 탭에서 증거 여러 개를 선택해 교차 분석하세요. 보드/목록 보기 전환도 가능합니다.','Evidence can only be combined during night comms. Tap the EVIDENCE TABLE button below, then pick multiple records in the COMBINE tab for cross-analysis. Board/list views are toggleable.')],
    [LH('건너뛰기','SKIP'),LH('대화를 건너뛰면 오늘 밤 간부와 신뢰를 쌓을 기회를 놓칩니다.','Skipping the conversation costs you tonight’s chance to build trust with an officer.')]
  ];
  var chars=EveningStory.contacts,INTRO_LOG_BY_CONTACT_KEY=EveningStory.intros;
  var available=chars.filter(function(c){return EveningStory.available(c,p)});
  var contact=chars.find(function(c){return c.key===visit.contact});
  var selChar=visit.finished?null:contact;
  var doneToday={};
  if(visit.finished&&contact)doneToday[contact.name]=true;
  var ecKey=EveningStory.key,ecUsed=function(ec){return EveningStory.used(ec,p)};
  var pendingStories=React.useMemo(function(){return EveningStory.collect(p)},
    [p.pendingEvening,p.day,p.act,p.logs,p.trust,p.facility,p.gi,p.sessions,p.usedEvening]);
  function storyCalls(c){return EveningStory.pending(p,pendingStories,c&&c.name)}
  var charKeyMap2={'서하은':'haeun','강도윤':'doyun','윤세진':'sejin','임재혁':'jaehyuk','마르쿠스 베버':'weber','닉 포스터':'foster','박소영':'soyoung'};
  var INTRO_LOG_MAP={'서하은':'LOG-INTRO-SH','강도윤':'LOG-INTRO-KD','윤세진':'LOG-INTRO-YS','임재혁':'LOG-INTRO-IJ'};
  function getChatI18nKey(ec){
    if(!ec) return '';
    if(ec.responseKey) return ec.responseKey;
    var ck = charKeyMap2[ec.char] || '';
    return ck ? (ck + '_' + ec.act[0] + '_' + ec.dayMin + '-' + ec.dayMax) : '';
  }
  function linesSame(a,b){
    if(!Array.isArray(a)||!Array.isArray(b)||a.length!==b.length)return false;
    for(var i=0;i<a.length;i++)if(a[i]!==b[i])return false;
    return true;
  }
  function localizeChatLines(ec, fallbackLines){
    var baseLines=resolveChatLines((ec&&ec.lines)||[]);
    var adjustedLines=resolveChatLines(fallbackLines);
    if(!linesSame(baseLines,adjustedLines))return adjustedLines;
    var loc=locale==='en'&&typeof tc==='function'&&tc('eveningChats',ec.lineKey||getChatI18nKey(ec),null);
    return resolveChatLines((loc && loc.lines) ? loc.lines : adjustedLines);
  }
  function eveningContext(){
    return {logs:p.logs||[],trust:p.trust,facility:p.facility,day:p.day,act:p.act,sessions:p.sessions||0,gi:p.gi||0};
  }
  function resolveChatLines(lines){
    if(typeof lines==='function'){
      try{return lines(eveningContext())||[]}catch(e){return []}
    }
    return Array.isArray(lines)?lines:[];
  }
  function localizeCharName(charObj){
    if(!charObj)return '';
    var loc=(typeof tc==='function')?tc('charNames',charObj.key,null):null;
    return (loc&&loc.value)||charObj.name;
  }
  function localizeCharRole(charObj){
    if(!charObj)return '';
    var loc=(typeof tc==='function')?tc('charRoles',charObj.key,null):null;
    return (loc&&loc.value)||charObj.role;
  }
  var chat=React.useMemo(function(){
    if(!selChar||!visit.chatKey)return null;
    return EVENING_CHATS.find(function(ec){return ec.char===selChar.name&&ecKey(ec)===visit.chatKey})||null;
  },[visit.contact,visit.chatKey,visit.finished]);
  var locale=window.TS_I18N&&window.TS_I18N.getLocale();
  var chatState=React.useMemo(function(){
    if(!chat)return {lines:[],resp:null};
    var atContact=visit.initialTrust||p.trust;
    var adjusted=chat.lines;
    try{if(typeof getEveningLines==='function')adjusted=getEveningLines(chat,atContact,p.logs||[])||adjusted}catch(e){}
    var response=typeof getEveningResponse==='function'?getEveningResponse(chat,atContact):null;
    var body=localizeChatLines(chat,adjusted);
    var update=eveningWoundUpdate(chat,atContact,p.logs);
    if(chat.responseKey==='foster_early_27-30'&&ecUsed(chat)){
      // Same contact key, same consequences. A call back is initiated by Lee.
      var en=locale==='en',again=localizeEveningResponse(chat,response);
      return {lines:en?['Commander Lee? I thought you said we were done.','I still have the transfer record. If you want to see it, I’ll bring it myself.']:
        ['지휘관님? 지난번엔 다시 볼 일 없다고 하시더니, 마음이 바뀌셨습니까?','전송 기록은 아직 제가 갖고 있습니다. 직접 보시겠다면 가져가죠.'],
        resp:{a:Object.assign({},again.a,{label:en?'Bring the record. Just the facts.':'그 기록을 보겠네. 어디서 만날까?',reply:en?'I’ll send the location over this channel.':'이 회선으로 접선 장소를 보내겠습니다.'}),
          b:Object.assign({},again.b,{label:en?'Keep it. We’re done for now.':'아직은 아니야. 기록은 갖고 있게.',reply:en?'Understood. You know how to reach me.':'알겠습니다. 필요하면 이쪽으로 연락하십시오.'})}};
    }
    var follow=B3Briefing.evening(chat.responseKey,p.cooldowns,locale==='en',response);
    return {lines:update.concat(follow?follow.lines:body),resp:follow?follow.resp:localizeEveningResponse(chat,response)};
  },[chat,locale,p.cooldowns]);
  var chatLines=chatState.lines,resp=chatState.resp;
  if(visit.report&&!visit.duty)chatLines=[FirstDuty.summary(visit.report)].concat(chatLines);
  var noChat=selChar&&(!chat||chatLines.length===0);
  var noChatText=tt('evening.noAvailableChat',null,'오늘은 추가 대화 기록이 없습니다.');
  var evidenceUnlocked=!!(p.logs&&p.logs.indexOf('LOG-EV-UNLOCK')>=0);
  var choiceDone=visit.choice==='a'||visit.choice==='b';
  // 'read' is a completed contact, even when the old text had fewer lines.
  if(done&&chatLines.length)li=chatLines.length-1;
  var replyLine=choiceDone&&resp&&resp[visit.choice]?resp[visit.choice].reply:'';
  var s4=useState(0),ci=s4[0],setCi=s4[1];
  var textRef=useRef(null);
  function moveToLine(n,read){
    setLi(n);setCi(read?(chatLines[n]||'').length:0);setDone(read);
    record(Object.assign({},visitRef.current,{line:n,read:read}));
  }
  useEffect(function(){
    if(visit.duty||!chat||!selChar||!chatLines.length||done)return;
    var curLine=chatLines[li]||'',timer;
    if(ci<curLine.length){
      var ch=curLine[ci],speed=(ch==='.'||ch==='!'||ch==='?')?80:35;
      timer=setTimeout(function(){setCi(function(v){return v+1})},speed);
    }else if(li<chatLines.length-1){timer=setTimeout(function(){moveToLine(li+1,false)},500)}
    else{timer=setTimeout(function(){moveToLine(li,true)},400)}
    return function(){clearTimeout(timer)};
  },[li,ci,chat,done,chatLines]);
  // 이브닝 챗 라인 블립 제거 — 실기기 테스트에서 매 라인 반복음이 소음으로 확인됨 (BUILD 426)
  useEffect(function(){var el=textRef.current;if(el)el.scrollTop=el.scrollHeight},[li,ci,replyLine,done,choiceDone,selChar]);
  var isEveningContactDisabled=function(c){
    if(!c)return true;
    if(isEveningContactUnavailableByLogs(c,p.logs))return true;
    var completed=!!doneToday[c.name];
    var locked=Object.keys(doneToday).length>0&&!completed;
    return completed||locked;
  };
  function nextChat(c){
    var pending=storyCalls(c);
    if(pending.length)return pending[0];
    var ck2=charKeyMap2[c.name]||'';var tier2=(typeof getTrustTier==='function'&&ck2)?getTrustTier(p.trust,ck2):'mid';
    var dayCap2=eveningDayCap(ck2,tier2);
    var sortD=function(a,b){return a.dayMin-b.dayMin};
    var il2=INTRO_LOG_MAP[c.name];var id2=il2&&p.logs.indexOf(il2)>=0;var si2=function(ec){return!(id2&&ec.dayMin===1&&ec.act.indexOf(1)>=0)};
    var ec2=function(ec){if(!ec.condFn)return true;try{return ec.condFn(eveningContext())}catch(e){return true}};
    var dc2=function(ec){try{return (typeof sessionDeckEveningOk!=='function')||sessionDeckEveningOk(ec,eveningContext())}catch(e){return true}};
    var m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&ec.dayMin<=dayCap2&&!ecUsed(ec)&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
    // urgent > event > 일반 — 렌더 경로(EveningChat2 상단 chat 선택)와 동일 우선순위.
    // urgent 누락 시 세진 불안·임재혁 붕괴 등 아크 계단 대화가 일반 잡담에 밀리는 회귀(BUILD 440 수정).
    var ur2=m2.filter(function(ec){return ec.priority==='urgent'});
    var ev2=m2.filter(function(ec){return ec.priority==='event'});
    var chosen=ur2.length>0?ur2[0]:(ev2.length>0?ev2[0]:(m2.length>0?m2[0]:null));
    if(!chosen){
      m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&ec.dayMin<=dayCap2&&!ecUsed(ec)&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
      if(m2.length>0)chosen=m2[0];
      else{
        m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&p.day<=ec.dayMax&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
        if(m2.length>0)chosen=m2[m2.length-1];
        else{
          m2=EVENING_CHATS.filter(function(ec){return ec.char===c.name&&ec.act.indexOf(p.act)>=0&&p.day>=ec.dayMin&&si2(ec)&&ec2(ec)&&dc2(ec)}).sort(sortD);
          chosen=m2.length>0?m2[m2.length-1]:null;
        }
      }
    }
    return chosen;
  }
  function signal(c,disabled){
    var pending=FirstDuty.pendingReports(p,c.key);
    if(pending.length)return h('div',{className:'duty-signal'},(disabled?FirstDuty.label('임무 인계 대기','DEBRIEF PENDING'):FirstDuty.label('임무 인계','DEBRIEF'))+
      (pending.length>1?' · '+pending.length:''));
    var stories=storyCalls(c);
    if(stories.length){
      var gangwon=stories[0].responseKey==='doyun_gangwon_record';
      return h('div',{className:'duty-signal'},(gangwon?FirstDuty.label('작전 기록','OPERATION RECORD'):
        FirstDuty.label('연계 대화','STORY CALL'))+(disabled?FirstDuty.label(' 대기',' PENDING'):'')+(stories.length>1?' · '+stories.length:''));
    }
    var orders=FirstDuty.pendingOrders(p,c.key);
    if(orders.length)return h('div',{className:'duty-signal'},(disabled?FirstDuty.label('지시 후속 대기','ORDER FOLLOW-UP PENDING'):
      FirstDuty.label('지시 후속','ORDER FOLLOW-UP'))+(orders.length>1?' · '+orders.length:''));
    if(disabled)return null;
    var chosen=nextChat(c);
    if(!chosen)return null;
    if(chosen.responseKey==='doyun_gangwon_record')return h('div',{className:'duty-signal'},FirstDuty.label('작전 기록','OPERATION RECORD'));
    if(!p.duty||!FirstDuty.allowed(c.key,p.logs))return null;
    var duty=SDAC.contact(p,c.key,FirstDuty.contact(p,c.key,chosen,ecUsed(chosen)),null);
    if(!(duty&&(duty.side||duty.recall)))return null;
    return h('div',{className:'duty-signal'},FirstDuty.label('오늘 지시','ORDERS'));
  }
  var pickChar=function(c){
    if(inputCovered||showSkipConfirm||(visitRef.current.contact&&contact)||isEveningContactDisabled(c))return;
    var report=FirstDuty.followup(p,c.key),chosen=nextChat(c);
    var order=!storyCalls(c).length&&FirstDuty.pendingOrders(p,c.key)[0];
    if(order){
      var base=EVENING_CHATS.find(function(ec){return ec.char===c.name&&getEveningResponseKey(ec)===FirstDuty.officers[c.key].chat});
      if(base)chosen=base;else order=null;
    }
    if(report&&chosen&&ecUsed(chosen)&&!order)chosen=null;
    commitScene(function(){
      record({contact:c.key,chatKey:chosen?ecKey(chosen):null,initialTrust:p.trust,line:0,read:false,
        duty:order?FirstDuty.orderDuty(order,p.trust):SDAC.contact(p,c.key,FirstDuty.contact(p,c.key,chosen,chosen&&ecUsed(chosen)),report),
        report:report,orderFollowup:order||null});
      // A completed base call must not grant additional trust when a later order is reviewed.
      if(p.onChat&&!(report&&!chosen)&&!(order&&ecUsed(chosen))&&(!p.relationshipV2||(chosen&&!ecUsed(chosen)&&!INTRO_LOG_MAP[c.name])))p.onChat(c.name);
    });
    setLi(0);setCi(0);setDone(false);
  };
  var pickResp=function(opt,updated){
    if(inputCovered||!selChar||!resp||visitRef.current.choice||visitRef.current.finished)return;
    var side=opt===resp.a?'a':'b';
    commitScene(function(){
      record(Object.assign({},updated||visitRef.current,{choice:side,read:true}));
      var intro=chat.dayMin===1&&chat.act.indexOf(1)>=0&&INTRO_LOG_MAP[selChar.name];
      if(p.onResponse&&!(visitRef.current.orderFollowup&&ecUsed(chat))&&(!p.relationshipV2||(!intro&&!ecUsed(chat)&&opt.trust)))p.onResponse(selChar.name,opt.trust||0);
      if(opt.log&&p.onLog)p.onLog(opt.log);
    });
  };
  var returnToEvening=function(){
    if(!selChar||visitRef.current.finished)return;
    commitScene(function(){
      var report=visitRef.current.report;
      record(Object.assign({},visitRef.current,{finished:true}));
      if(chat&&p.onMarkEvening)p.onMarkEvening(ecKey(chat));
      if(report&&report.reportKey&&p.onMarkEvening)p.onMarkEvening(report.reportKey);
      if(visitRef.current.orderFollowup&&p.onMarkEvening)p.onMarkEvening(visitRef.current.orderFollowup.key);
    });
    setShowSkipConfirm(false);
  };
  var closing=showSkipConfirm&&p.resolveEvening?p.resolveEvening():null;
  var chooseOrder=!!(closing&&(closing.handover||(closing.routes&&closing.routes.length>1))&&!selChar&&!inputCovered);
  useEffect(function(){
    if(chooseOrder)return;
    var onKey=function(e){
      if(inputCovered||e.repeat||(selChar&&(visit.duty||(visit.report&&!chat)))||(e.target.closest&&e.target.closest('.sd-open')))return;
      if(!selChar){
        if(showSkipConfirm){
          if(e.key==='Enter'||e.key===' '||e.key==='2'||e.code==='Numpad2'){e.preventDefault();p.onDone();return}
          if(e.key==='Escape'||e.key==='Backspace'||e.key==='1'||e.code==='Numpad1'){e.preventDefault();setShowSkipConfirm(false);return}
          return;
        }
        var n=-1;
        if(/^[0-9]$/.test(e.key))n=parseInt(e.key,10);
        else if(e.code&&/^Numpad[0-9]$/.test(e.code))n=parseInt(e.code.slice(6),10);
        if(n>=1&&n<=available.length&&!isEveningContactDisabled(available[n-1])){e.preventDefault();pickChar(available[n-1])}
        else if(Object.keys(doneToday).length>0&&(e.key==='Enter'||e.key===' ')){e.preventDefault();setShowSkipConfirm(true)}
      }else if(done&&!choiceDone&&resp){
        var idx=-1;
        if(e.key==='1'||e.code==='Numpad1'||e.key==='ArrowLeft')idx=0;
        else if(e.key==='2'||e.code==='Numpad2'||e.key==='ArrowRight')idx=1;
        if(idx<0)return;
        var opt=idx===0?resp.a:resp.b;
        if(opt){e.preventDefault();pickResp(opt)}
      }else if((noChat||done)&&(!resp||choiceDone)){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();returnToEvening()}
        else if(e.key==='Escape'||e.key==='Backspace'){e.preventDefault();returnToEvening()}
      }
    };
    window.addEventListener('keydown',onKey);
    return function(){window.removeEventListener('keydown',onKey)};
  },[selChar,done,choiceDone,resp,available,doneToday,showSkipConfirm,noChat,inputCovered,chat,visit.duty,visit.report,p.onDone,chooseOrder]);
  var hasPendingDebrief=!selChar&&available.some(function(c){return FirstDuty.pendingReports(p,c.key).length>0});
  var hasPendingStory=!selChar&&(storyCalls().length>0||available.some(function(c){return FirstDuty.pendingOrders(p,c.key).length>0}));

  // Rewards have advanced the counter. The evening still belongs to the previous day.
  var orders=React.useMemo(function(){
    return p.act>=3?FinalOrders.read(p.logs,reportDay):null;
  },[p.act,reportDay,p.logs]);
  var signedOff=visit.finished&&contact&&visit.chatKey&&INTRO_LOG_MAP[contact.name]&&
    EVENING_CHATS.some(function(ec){return ec.char===contact.name&&ecKey(ec)===visit.chatKey});
  var note=orders&&!selChar?FinalOrders.evening(orders,p.act,reportDay,signedOff?contact.key:null,locale==='en'):'';
  if(orders&&!note&&!selChar&&!signedOff)note=FinalOrders.followUp(orders.command,p.act,reportDay,locale==='en');
  if(chooseOrder)return h(LastOrderPanel,{
    day:reportDay,routes:closing.routes,handover:closing.handover,context:finalOrderContext(closing.routes,closing.logs,reportDay),
    unread:hasPendingDebrief||hasPendingStory||hasUnreadIncoming,progress:visit.lastOrder,
    save:function(next){
      var state=Object.assign({},visitRef.current,{lastOrder:next});
      if(p.onProgress)p.onProgress(state);
    },
    cancel:function(){
      var state=Object.assign({},visitRef.current);
      delete state.lastOrder;
      record(state);setShowSkipConfirm(false);
    },
    commit:p.onDone
  });
  var callFinished=Object.keys(doneToday).length>0;
  var nightWarning='',nightCue=endingNightCue(closing,locale==='en');
  var transfer=closing&&closing.ending==='A',expiry=closing&&closing.ending==='TIME_UP';
  var closingLabel=transfer?(orders&&orders.command.signed?
    LH('지휘권을 넘긴다','Complete handover'):LH('종료 통보 확인','Acknowledge notice')):
    expiry?LH('마지막 보고 마감','Close final report'):'';
  if(orders&&closing&&closing.ending)nightCue=FinalOrders.closing(closing.ending,orders,locale==='en')||nightCue;
  if(closing&&(closing.ending||closing.go)){
    nightWarning=closing.ending==='TIME_UP'
      ?(locale==='en'?'This is the last day of your assignment.':'오늘이 파견 마지막 날입니다.')
      :(locale==='en'?'Closing this report will end your command.':'이 보고를 마감하면 지휘가 종료됩니다.');
  }
  if(transfer)nightWarning=orders&&orders.command.signed?
    LH('야간 통신을 마치면 서명한 대로 지휘권을 넘깁니다.','Closing night comms completes the transfer you signed.'):
    LH('근무 평가에 따라 지휘 권한이 종료됩니다. 별도의 서명은 필요하지 않습니다.','Your final assessment ends your command. No signature is required.');
  if(!selChar)return h(React.Fragment,null,
    h('div',{className:'screen',inert:p.modalActive?'':undefined},
      h('div',{className:'title-frame'},h('span',null,'ORACLE // EVENING')),
      h('span',{style:{position:'absolute',right:14,top:'max(10px, env(safe-area-inset-top))',zIndex:5}},h(RlabHelpButton,{onClick:help.show,title:LH('야간 통신 안내','Night comms guide')})),
      h(RlabHelpOverlay,{open:help.open,onClose:help.close,title:LH('야간 통신 안내','NIGHT COMMS'),ok:LH('확인','GOT IT'),rows:helpRows}),
      h('div',{style:{fontFamily:"var(--font-ui)",fontSize:16,color:'rgba(var(--ui-rgb),.9)',textAlign:'center',margin:'12px 0 4px',letterSpacing:1}},'DAY '+Math.max(1,(p.day||1)-1)+' '+tt('evening.dayEnd',null,'END')),
      h('div',{style:{fontSize:13,color:'rgba(var(--ui-rgb),.6)',textAlign:'center',marginBottom:note?8:20}},callFinished?
        LH('오늘 밤 대화를 마쳤습니다.','You’ve finished tonight’s conversation.'):tt('evening.selectChar',null,'You can speak with one senior officer.')),
      note&&h('div',{className:'evening-command-note','aria-live':'polite'},
        h('span',null,note.indexOf('　')>=0?LH('교신 끝에','SIGN-OFF'):LH('이중철','LEE')),note),
      !showSkipConfirm&&h('button',{className:'btn',style:{display:'block',order:20,margin:'18px auto 0',fontSize:11,padding:'8px 20px',opacity:callFinished?0.85:0.5},onClick:function(){setShowSkipConfirm(true)}},'[ '+(callFinished?(p.act===4?LH('야간 통신 종료','End night comms'):tt('evening.proceedNextDay',null,'다음 DAY 진행')):tt('evening.skip',null,'SKIP'))+' ]'),
      h(FactionRelationPanel,{logs:p.logs,gi:p.gi}),
      p.onOpenTerminal&&h(SDACCommandButton,{day:reportDay,sdac:p.sdac,logs:p.logs,
        disabled:!!(inputCovered||showSkipConfirm),onOpen:p.onOpenTerminal}),
      h('div',{className:'evening-select-grid'},
        available.map(function(c,idx){var portrait=CHAR_IMG[c.name]||null;var _emoP=(typeof resolveEveningEmotionImg==='function')?resolveEveningEmotionImg(c.key,{tier:(typeof getTrustTier==='function')?getTrustTier(p.trust,c.key):'mid',act:p.act,logs:p.logs}):null;if(_emoP)portrait=_emoP;var completed=!!doneToday[c.name];var locked=Object.keys(doneToday).length>0&&!completed;var disabled=isEveningContactDisabled(c);return h('div',{key:c.name,onClick:disabled?undefined:function(){pickChar(c)},className:'evening-contact-card'+(completed?' is-complete':'')+(locked?' is-locked':''),'aria-disabled':disabled?'true':undefined},
          h('span',{className:'evening-contact-index'},'0'+(idx+1)),
          portrait?h('img',{src:portrait,className:'evening-contact-portrait'}):h('div',{className:'evening-contact-portrait evening-contact-portrait-empty'}),
          h('div',{className:'evening-contact-name'},localizeCharName(c)),
          signal(c,disabled),
          h('div',{className:'evening-contact-role'},completed?tt('evening.completedRole',null,'오늘 대화 완료했습니다'):(locked?tt('evening.lockedRole',null,'오늘은 대화 불가'):localizeCharRole(c))))}),
        // 상실 간부는 무언의 증발 대신 '응답 없는 채널'로 표시 — 최대 서사 이벤트(사망/전향/전출)의 잔향.
        // 사유는 중립 문구로 통일(스포일러·히든 은닉 안전). 소개 이전(intro log 미보유)엔 표시하지 않음.
        chars.filter(function(c){var il=INTRO_LOG_BY_CONTACT_KEY[c.key];return il&&p.logs.indexOf(il)>=0&&isEveningContactUnavailableByLogs(c,p.logs)}).map(function(c){
          return h('div',{key:'lost_'+c.name,className:'evening-contact-card is-locked','aria-disabled':'true',style:{opacity:.42,pointerEvents:'none'}},
            h('span',{className:'evening-contact-index',style:{color:'rgba(255,90,90,.7)'}},'--'),
            CHAR_IMG[c.name]?h('img',{src:CHAR_IMG[c.name],className:'evening-contact-portrait',style:{filter:'grayscale(1) brightness(.5)'}}):h('div',{className:'evening-contact-portrait evening-contact-portrait-empty'}),
            h('div',{className:'evening-contact-name',style:{color:'rgba(255,255,255,.5)'}},localizeCharName(c)),
            h('div',{className:'evening-contact-role',style:{color:'rgba(255,90,90,.62)',fontFamily:"var(--font-ui)"}},tt('evening.channelLost',null,'// 채널 응답 없음')))})),
      evidenceUnlocked&&h('button',{className:'btn evening-evidence-open',onClick:function(){if(p.onOpenEvidence)p.onOpenEvidence()},style:{display:'block',margin:'16px auto 0',fontSize:12,padding:'10px 24px',letterSpacing:1.5}},tt('evening.openEvidence',null,'▸ 조사 테이블 — 증거 조합')),
      callFinished&&evidenceUnlocked&&p.onOpenEvidence&&h('div',{className:'evening-complete-note'},
        LH('통신을 마치기 전까지 조사 테이블을 이용할 수 있습니다.','The evidence table is available until you close night comms.'))),
    showSkipConfirm&&h('div',{style:{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,.5)',zIndex:9998},onClick:function(){setShowSkipConfirm(false)}}),
    showSkipConfirm&&h('div',{style:{position:'fixed',top:'50%',left:'50%',transform:'translate(-50%,-50%)',zIndex:9999,maxWidth:320,maxHeight:'92dvh',overflowY:'auto',width:'90%',boxSizing:'border-box',border:'1px solid rgba(var(--ui-rgb),.25)',background:'rgba(3,7,8,.98)',borderRadius:4,padding:'18px 20px',textAlign:'center',boxShadow:'0 4px 24px rgba(0,0,0,.6)'}},
      nightCue&&h('div',{className:'evening-final-cue'},nightCue),
      nightWarning&&h('div',{role:'alert',className:'evening-final-notice',style:{fontSize:14,color:'#ffc36b',lineHeight:1.6,marginBottom:10}},nightWarning),
      h('div',{style:{fontSize:13,color:'var(--ui-text)',lineHeight:1.6,marginBottom:14}},
        closingLabel?((hasPendingDebrief||hasPendingStory||hasUnreadIncoming)?
          LH('아직 확인하지 않은 보고나 연락이 있습니다. 계속하면 이번 회차가 끝납니다.','You have unread reports or messages. Continuing ends the session.'):
          LH('계속하면 이번 회차가 끝납니다.','Continuing ends the session.')):
        (hasUnreadIncoming||Object.keys(doneToday).length)?LH('오늘 야간 통신을 종료할까요?','End tonight’s communications?'):tt('evening.skipConfirm',null,'Skip tonight\'s conversation?')),
      hasUnreadIncoming&&!nightWarning&&h('div',{className:'sd-unread-note'},LH('미처리 보고·전문 및 협의는 다음 근무일에도 직통 단말에 남습니다. 회신 기한은 계속 경과합니다.','Pending reports, dispatches and briefings remain in the command terminal. Reply deadlines continue to advance.')),
      hasPendingDebrief&&!nightWarning&&h('div',{className:'sd-unread-note'},LH('미확인 임무 보고는 다음 야간 통신에도 남습니다.','Unread mission debriefs remain available on later nights.')),
      hasPendingStory&&!nightWarning&&h('div',{className:'sd-unread-note'},LH('남은 연계 대화는 이후 조건이 유지되는 동안 확인할 수 있습니다.','Pending story calls stay available while their prerequisites still hold.')),
      closingLabel?h('div',{className:'last-order-actions'},
        h('button',{className:'btn btn-amber last-order-commit',type:'button',onClick:p.onDone},closingLabel),
        h('button',{className:'btn last-order-back',type:'button',onClick:function(){setShowSkipConfirm(false)}},LH('야간 통신으로 돌아간다','Return to night comms'))):
      h('div',{style:{display:'flex',gap:10,justifyContent:'center'}},
        h('button',{className:'btn',style:{fontSize:11,padding:'8px 20px',opacity:0.7},onClick:function(){setShowSkipConfirm(false)}},tt('common.cancel',null,'Cancel')),
        h('button',{className:'btn btn-amber',style:{fontSize:11,padding:'8px 20px'},onClick:p.onDone},tt('common.confirm',null,'Confirm')))));
  if(visit.report&&!chat)return h(DutyReader,{
    key:visit.report.reportKey||visit.report.mission,day:reportDay,night:true,blocked:inputCovered,progress:visit,
    build:function(state){return [FirstDuty.reportLine(state.report)]},
    exitLabel:FirstDuty.label('통신 종료','End call'),save:record,finish:returnToEvening
  });
  if(visit.duty&&chat&&resp)return h(DutyReader,{
    key:visit.chatKey,day:Math.max(1,p.day-1),night:true,blocked:inputCovered,progress:visit,
    build:function(state){return FirstDuty.evening(state,chatLines,resp)},exitLabel:FirstDuty.label('통신 종료','End call'),
    save:function(next,which){if(which!=null)pickResp(which===0?resp.a:resp.b,next);else record(next)},
    finish:returnToEvening
  });
  var portrait=CHAR_IMG[selChar.name]||null;
  var _emoPortrait=(typeof resolveEveningEmotionImg==='function')?resolveEveningEmotionImg(selChar.key,{tier:(typeof getTrustTier==='function')?getTrustTier(p.trust,selChar.key):'mid',act:p.act,chatKey:(chat&&typeof getChatI18nKey==='function')?getChatI18nKey(chat):'',logs:p.logs}):null;
  if(_emoPortrait)portrait=_emoPortrait;
  var skipChat=function(){if(chatLines.length&&!done)moveToLine(chatLines.length-1,true)};
  return h('div',{className:'screen dialogue-screen evening-dialogue-screen',onClick:skipChat,style:(chatLines.length&&!done)?{cursor:'pointer'}:null},
    h('div',{className:'title-frame'},h('span',null,'ORACLE // EVENING')),
    h(CharacterCommPanel,{nameKey:selChar.name,charKey:selChar.key,displayName:localizeCharName(selChar),role:localizeCharRole(selChar),portrait:portrait}),
    h('div',{className:'oracle-card dialogue-card'},
      h('div',{className:'oracle-card__glow'}),
      h('div',{className:'dialogue-scroll',ref:textRef},
      visit.report&&h('div',{className:'evening-report-date'},FirstDuty.reportTitle(visit.report)),
      chatLines.length>0?h(React.Fragment,null,
        chatLines.slice(0,li).map(function(l,i){return h('div',{key:i,className:'dialogue-line'},l)}),
        li<chatLines.length&&h('div',{key:'typing-'+li,className:'dialogue-line'},chatLines[li].substring(0,done?undefined:ci),!done&&h('span',{style:{color:'var(--ui)',animation:'blink 1s infinite',marginLeft:1}},'_')),
        choiceDone&&resp&&resp[visit.choice]&&h(CommanderLine,{text:resp[visit.choice].label}),
        replyLine&&h('div',{className:'dialogue-reply dialogue-reply--evening'},h('strong',{className:'reply-speaker'},localizeCharName(selChar)),replyLine)
      ):h('div',{style:{fontSize:13,color:'rgba(var(--ui-rgb),.55)',lineHeight:1.7}},noChatText))),
    done&&!choiceDone&&resp&&h('div',{className:'dialogue-choices'},
      [resp.a,resp.b].map(function(opt,i){return h('button',{key:i,className:'dialogue-choice-btn',onClick:function(){pickResp(opt)}},h('span',null,opt.label))})),
    (noChat||done)&&(!resp||choiceDone)&&h('div',{className:'dialogue-choices'},h('button',{className:'btn btn-amber',style:{display:'block',margin:'4px auto 0',padding:'10px 28px'},onClick:returnToEvening},'[ '+tt('evening.returnToEvening',null,'이브닝 화면으로 돌아가기')+' ]')));
}
