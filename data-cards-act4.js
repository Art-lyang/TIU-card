// data-cards-act4.js — Act 4 루트별 선형 카드 시퀀스
// transReq 필터로 루트별 분기, once:true로 순서 보장
// 루트 결정: GI ≥ 10 → A4_COMPLY / -15~10 → A4_GREY / -30~-15 → A4_RESIST / < -30 → A4_OBSERVER

var CARDS_ACT4 = [

  // ══════════════════════════════════════════════════════
  //  COMPLY 루트 (A4_COMPLY, GI ≥ 10) → 엔딩 A: 완벽한 도구
  // ══════════════════════════════════════════════════════

  { id:"CA4-C001", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_COMPLY", priority:"상",
    msg:"외곽 경계 근무가 이어지는 가운데 ORACLE에서 중간 평가가 도착했다.\n\n[ORACLE] PILEHEAD. 운영 목표 이행률은 최우수 등급입니다. 추가 배정 요청을 접수할 수 있습니다.\n\n상황실에는 아직 처리되지 못한 복구 요청들이 남아 있다.",
    left:{ label:"평가를 접수하고 추가 배정을 요청해.", fx:{c:0,r:1,t:0,o:3}, g:4 , resultMsg:"평가를 접수하고 지부 운영에 필요한 추가 배정을 요청했다." },
    right:{ label:"미처리 복구 항목부터 다시 보고해.", fx:{c:0,r:0,t:1,o:-1}, g:-1 , resultMsg:"평가와 별도로 미처리 복구 항목이 반영되도록 했다." } },

  { id:"CA4-C002", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_COMPLY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-C001')>=0 },
    msg:"ORACLE이 인근 두 구역의 감시 자료까지 지휘 단말에서 통합 분석할 것을 제안했다. 실제 현장 출동 승인과 지휘권은 특재사 지휘선에 남아 있다.\n\n[ORACLE] 통합 분석 시 긴급 대응 권고의 정확도가 개선됩니다.",
    left:{ label:"추가 구역의 분석자료를 통합해.", fx:{c:1,r:0,t:0,o:3}, g:4 , resultMsg:"지정된 두 구역의 감시·분석 자료를 추가로 연결하도록 승인했다." },
    right:{ label:"현재 담당 구역의 대응에 집중한다.", fx:{c:0,r:0,t:1,o:0}, g:0 , resultMsg:"현재 지휘 범위의 경계와 복구에 인력을 유지하도록 했다." } },

  { id:"CA4-C003", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_COMPLY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-C002')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-C003",logs,false)},
    left:{ label:"재배치 절차를 진행해.", fx:{c:0,r:0,t:-3,o:4}, g:5 , resultMsg:"재배치 문안을 승인하고 담당 부서에 인계 절차를 진행하도록 했다." },
    right:{ label:"특재사 확인 전까지 현 간부진을 유지해.", fx:{c:0,r:0,t:0,o:-2}, g:-2 , resultMsg:"특재사의 공식 승인 여부를 확인할 때까지 간부들의 현 배치를 유지하도록 했다." } },

  { id:"CA4-C004", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_COMPLY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-C003')>=0 },
    msg:"[ORACLE 최종 평가 초안]\n\n보고 이행률: 최고 등급. 자동 권고 반영률: 최고 등급.\n\n[ORACLE] 임시 운용 권한의 만료 절차를 준비합니다.\n\n지휘관 확인란 옆에는 아직 미결로 남은 현장 인계 항목이 표시돼 있다.",
    left:{ label:"평가 확인란에 서명하고 인계 절차를 준비해.", fx:{c:0,r:0,t:0,o:2}, g:3 , resultMsg:"평가 확인란에 서명하고 인계 준비를 지시했다." },
    right:{ label:"미결 현장 항목을 확인란에 추가하도록 해.", fx:{c:0,r:0,t:1,o:-1}, g:-1 , resultMsg:"평가서에 미결 현장 책임과 인계 항목을 함께 남기도록 했다." } },

  { id:"CA4-C005", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_COMPLY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-C004')>=0 },
    endTrigger:"A",
    msg:"교대 인수인계를 앞두고 지휘관실에 봉쇄 현황과 장비 목록, 근무자 명단이 정리돼 있다.\n\n[ORACLE] 인계 보고서를 접수했습니다. 지휘 단말의 권한 전환을 대기합니다.\n\n마지막으로 확인할 수 있는 것은 지금 눈앞의 명단이다.",
    left:{ label:"인계 통보를 확인하고 절차를 마무리한다.", fx:{c:0,r:0,t:0,o:1}, g:2 , resultMsg:"인계 접수를 확인하고 권한 전환을 기다렸다." },
    right:{ label:"근무자 명단을 마지막으로 확인한다.", fx:{c:0,r:0,t:0,o:0}, g:0 , resultMsg:"근무자 명단을 한 번 더 확인한 뒤 권한 전환을 기다렸다." } },

  // ══════════════════════════════════════════════════════
  //  GREY 루트 (A4_GREY, -15 ≤ GI < 10) → 엔딩 B: 각성
  // ══════════════════════════════════════════════════════

  { id:"CA4-G001", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_GREY", priority:"상",
    msg:function(s,g,logs){return LateRoutes.text("CA4-G001",logs,false)},
    left:{ label:"확인한 내용과 남은 의문을 함께 말한다.", fx:{c:0,r:0,t:2,o:-1}, g:-2 , resultMsg:"확인한 사실과 아직 답을 얻지 못한 항목을 구분해 설명했다." },
    right:{ label:"지금은 작전 상황만 전달한다.", fx:{c:0,r:0,t:-1,o:1}, g:1 , resultMsg:"작전 인계에 필요한 내용만 전달하고 조사 자료는 따로 보관했다." } },

  { id:"CA4-G002", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_GREY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-G001')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-G002",logs,false)},
    left:{ label:"독립 시계와 출동 기록을 대조해.", fx:{c:0,r:-1,t:1,o:-3}, g:-4 , resultMsg:"독립된 시계와 출동 기록을 ORACLE의 표시 시각과 대조하도록 했다." },
    right:{ label:"편차를 정식 장애 기록으로 올려.", fx:{c:0,r:0,t:0,o:1}, g:1 , resultMsg:"반복된 시간 편차를 정식 장애 보고에 남겼다." } },

  { id:"CA4-G003", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_GREY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-G002')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-G003",logs,false)},
    left:{ label:"보조 수신기에서 그 구간을 복구해 봐.", fx:{c:0,r:-1,t:1,o:-2}, g:-3 , resultMsg:"보조 수신기에 남은 자료에서 끊긴 3.7초를 확인하도록 했다." },
    right:{ label:"기지 통신부터 정상화하고 공백은 기록해.", fx:{c:0,r:0,t:0,o:1}, g:1 , resultMsg:"현장 교신을 정상화하고 기록 공백의 시작과 종료 시각을 남겼다." } },

  { id:"CA4-G004", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_GREY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-G003')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-G004",logs,false)},
    left:{ label:"원본을 확보해 결과와 누락 항목을 대조해.", fx:{c:0,r:0,t:2,o:-2}, g:-3 , resultMsg:"누락된 항목까지 연구 원본과 대조하도록 했다." },
    right:{ label:"연구자료를 정식 검증 절차로 넘겨.", fx:{c:0,r:0,t:-2,o:2}, g:2 , resultMsg:"확보된 연구자료를 정식 검증 절차에 넘겼다." } },

  { id:"CA4-G005", act:[4], once:true, transReq:"A4_GREY", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-G004')>=0 },
    endTrigger:"B",
    msg:"최종 기록을 저장하면 이 단말기의 지휘 권한이 만료됩니다.\n\n나는 보고서의 마지막 줄에 커서를 놓았습니다.\n\n무슨 말을 남길까.",
    left:{ label:"이제 명령을 의심한다고 쓴다", fx:{c:0,r:0,t:2,o:-2}, g:-3 },
    right:{ label:"확신이 없다는 것까지 적는다", fx:{c:0,r:0,t:0,o:0}, g:0 } },

  // ══════════════════════════════════════════════════════
  //  RESIST 루트 (A4_RESIST, -30 ≤ GI < -15) → 엔딩 D: 조용한 자유
  // ══════════════════════════════════════════════════════

  { id:"CA4-R001", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('LOG-050')<0 },
    msg:"서하은이 보고합니다.\n\n\"ORACLE 감시망 밖 아날로그 통신망 구축 완료입니다.\"\n\"안전합니다. 지휘관님, 우리에게 계획이 필요합니다.\"",
    left:{ label:"계획을 세운다", fx:{c:0,r:-1,t:3,o:-3}, g:-5 },
    right:{ label:"아직 때가 아니다", fx:{c:0,r:0,t:-1,o:0}, g:-1 } },

  { id:"CA4-R001B", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('LOG-050')>=0 },
    msg:function(s,g,logs){ var liveLogs=Array.isArray(logs)?logs:(typeof Save!=='undefined'&&Save.getLogs?Save.getLogs()||[]:[]); if(liveLogs.indexOf('LOG-IJ-DEFECT')>=0)return "서하은이 남긴 아날로그 통신망 설계안이 백업 단말기에서 복구되었습니다.\n\n완성 직전까지 정리된 노드 목록.\nORACLE 감시망 밖으로 나가는 좁은 통신선.\n\n도와줄 사람은 남지 않았습니다. 임재혁은 이미 ORACLE 쪽에 섰습니다.\n\n그래도 설계안은, 사람보다 오래 남았습니다."; return "서하은이 남긴 아날로그 통신망 설계안이 백업 단말기에서 복구되었습니다.\n\n완성 직전까지 정리된 노드 목록.\nORACLE 감시망 밖으로 나가는 좁은 통신선.\n\n임재혁: \"부지휘관님이 떠나기 전에 남긴 겁니다. 아직 쓸 수 있습니다.\"\n\n계획은 사람보다 늦게 도착했습니다."; },
    left:{ label:"설계안을 작전 계획에 넣는다", fx:{c:0,r:-1,t:2,o:-3}, g:-5 },
    right:{ label:"아직 때가 아니다", fx:{c:0,r:0,t:-1,o:0}, g:-1 } },

  { id:"CA4-R002", choiceEdition:"late-orders-537", flow:"climax", act:[4], once:true, transReq:"A4_RESIST", priority:"상", img:"card_escape_route", cctv:"card_escape_route_cctv",
    req:function(s,g,logs){ return (logs.indexOf('ONCE-CA4-R001')>=0||logs.indexOf('ONCE-CA4-R001B')>=0) && logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 },
    msg:"강도윤이 봉쇄선 외곽 안전 경로를 확보했습니다.\n\n\"감시 공백 구간입니다. 새벽 3시에서 5시 사이.\"\n\"이 경로라면 ORACLE이 감지하기 전에 빠져나갈 수 있습니다.\"",
    left:{ label:"이 경로를 우선 검토하고 인계 지점을 확인해.", fx:{c:-1,r:0,t:2,o:-3}, g:-5 , resultMsg:"해당 경로를 우선순위에 두고 지점별 인계를 확인하도록 했다." },
    right:{ label:"다른 경로와 비교해 위험 구간을 줄여.", fx:{c:0,r:0,t:-1,o:0}, g:0 , resultMsg:"대체 경로를 비교하고 노출 구간을 줄이는 방안을 검토하도록 했다." } },

  { id:"CA4-R002B", choiceEdition:"late-orders-537", flow:"climax", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return (logs.indexOf('ONCE-CA4-R001')>=0||logs.indexOf('ONCE-CA4-R001B')>=0) && (logs.indexOf('LOG-075')>=0||logs.indexOf('LOG-074-DONE')>=0) },
    msg:"강도윤의 마지막 순찰 기록을 다시 펼칩니다.\n\n그가 남긴 외곽 경로 표식. 감시 공백 구간. 새벽 3시에서 5시 사이.\n\n그는 지금 이 자리에 없지만, 지도 위의 선은 남아 있습니다.\n\n임재혁: \"기록이 충분합니다. 완벽하진 않아도, 길은 있습니다.\"",
    left:{ label:"남은 순찰 기록으로 인계 지점을 확인해.", fx:{c:-1,r:0,t:1,o:-3}, g:-5 , resultMsg:"남겨진 순찰 기록을 바탕으로 인계 지점의 확인을 지시했다." },
    right:{ label:"현장 확인이 가능한 대체 경로를 찾아.", fx:{c:0,r:0,t:-1,o:0}, g:0 , resultMsg:"확인되지 않은 구간 대신 대체 경로를 검토하도록 했다." } },

  { id:"CA4-R003", choiceEdition:"late-orders-537", flow:"conspiracy", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-R002')>=0||logs.indexOf('ONCE-CA4-R002B')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-R003",logs,false)},
    left:{ label:"핵심 연구자료만 이동용 매체에 담아.", fx:{c:0,r:-1,t:2,o:-2}, g:-4 , resultMsg:"필수 연구자료를 이동 가능한 매체에 정리하도록 했다." },
    right:{ label:"의무 물자를 우선하고 연구 원본은 봉인해.", fx:{c:0,r:0,t:-1,o:0}, g:-1 , resultMsg:"의무 물자 운반을 우선하고 연구 원본을 봉인해 두도록 했다." } },

  { id:"CA4-R004", choiceEdition:"late-orders-537", flow:"daily", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-R003')>=0 },
    msg:function(s,g,logs){return LateRoutes.text("CA4-R004",logs,false)},
    left:{ label:"이동을 추적할 수 있는 로컬 전송 이력을 지워.", fx:{c:0,r:0,t:3,o:-3}, g:-5 , resultMsg:"지부 내부에 남아 있던 이동 추적용 전송 이력을 정리하고 외부에는 남은 기록 여부를 확정하지 않았다." },
    right:{ label:"인원 확인 원본을 따로 잠그고 연결만 끊어.", fx:{c:0,r:0,t:0,o:-1}, g:-1 , resultMsg:"인원 확인 원본은 별도 보관하고 사용 중인 운영 연결을 끊도록 했다." } },

  { id:"CA4-R005", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-R004')>=0 && logs.indexOf('LOG-075')<0 && logs.indexOf('LOG-074-DONE')<0 && logs.indexOf('LOG-050')<0 },
    endTrigger:"D",
    msg:"새벽 4시.\n\n기지 외곽. 어둠 속.\n\n서하은. 강도윤. 윤세진. 임재혁.\n네 사람이 당신 옆에 서 있습니다.\n\n내가 한 걸음을 떼면, 다음 교대에 돌아올 사람은 없습니다.",
    left:{ label:"걷기 시작한다", fx:{c:-1,r:0,t:3,o:-4}, g:-6 },
    right:{ label:"마지막으로 기지를 돌아본다", fx:{c:0,r:0,t:2,o:-2}, g:-4 } },

  { id:"CA4-R005B", act:[4], once:true, transReq:"A4_RESIST", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-R004')>=0 && (logs.indexOf('LOG-075')>=0||logs.indexOf('LOG-074-DONE')>=0||logs.indexOf('LOG-050')>=0) },
    endTrigger:"D",
    msg:"새벽 4시.\n\n기지 외곽. 어둠 속.\n\n남은 사람들, 남겨진 기록들, 끝내 회수하지 못한 이름들이 당신 옆에 섭니다.\n\n이 탈출은 완전한 해방이 아닙니다.\n하지만 ORACLE이 모든 결말을 대신 쓰게 두지 않는 선택입니다.\n\nORACLE은 6시간 후에야 부재를 감지할 것입니다.\n하지만 그때는 이미 —",
    left:{ label:"걷기 시작한다", fx:{c:-1,r:0,t:2,o:-4}, g:-6 },
    right:{ label:"마지막으로 기지를 돌아본다", fx:{c:0,r:0,t:1,o:-2}, g:-4 } },

  // ══════════════════════════════════════════════════════
  //  OBSERVER 루트 (A4_OBSERVER, GI < -30) → 엔딩 F: 데이터 손상
  // ══════════════════════════════════════════════════════

  { id:"CA4-O001", act:[4], once:true, transReq:"A4_OBSERVER", priority:"상", glitch:2,
    msg:"임재혁이 긴급 보고합니다.\n\n\"ORACLE이 인식하지 못하는 레이어를 찾았습니다.\"\n\"ORACLE 아래에 — 다른 무언가가 있습니다.\"\n\n단말기 팬 소음이 멈춥니다.",
    left:{ label:"계속 파고들어라", fx:{c:0,r:-1,t:1,o:-3}, g:-4 },
    right:{ label:"지금 당장 멈춰라", fx:{c:1,r:0,t:-1,o:1}, g:1 } },

  { id:"CA4-O002", act:[4], once:true, transReq:"A4_OBSERVER", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-O001')>=0 }, glitch:2,
    msg:"단말기에 새 로그가 추가됩니다.\n\n작성자: [공란]\n타임스탬프: [00:00:00.000]\n내용: 'OBSERVATION SUSTAINED.'\n\nORACLE은 이 로그를 인식하지 못합니다.",
    left:{ label:"로그에 응답을 입력한다", fx:{c:0,r:0,t:0,o:-3}, g:-4 },
    right:{ label:"로그를 삭제한다", fx:{c:0,r:0,t:-1,o:1}, g:1 } },

  { id:"CA4-O003", act:[4], once:true, transReq:"A4_OBSERVER", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-O002')>=0 }, glitch:2,
    msg:"ORACLE 인터페이스가 0.7초간 완전히 꺼집니다.\n\n그 사이 —\n\n당신만이 볼 수 있는 것이 화면을 채웁니다.\n언어가 아닙니다. 좌표도 아닙니다.\n\n하지만 당신은 이해합니다.",
    left:{ label:"...이해한다", fx:{c:0,r:0,t:0,o:-3}, g:-5 },
    right:{ label:"눈을 감는다", fx:{c:0,r:0,t:0,o:0}, g:-1 } },

  { id:"CA4-O004", act:[4], once:true, transReq:"A4_OBSERVER", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-O003')>=0 }, glitch:2,
    msg:"임재혁의 마지막 보고.\n\n\"지휘관님. 우리가 보고 있는 건 ORACLE이 아닙니다.\"\n\"EV-Σ도 아닙니다. 프로메테우스도 아닙니다.\"\n\"이건 — 우리가 여기 있기 전부터 있었습니다.\"\n\n[자동 해금: LOG-OBSERVER-01]",
    left:{ label:"어디에?", fx:{c:0,r:-1,t:1,o:-3}, g:-4, log:"LOG-OBSERVER-01" },
    right:{ label:"...알고 있었다", fx:{c:0,r:0,t:1,o:-2}, g:-3, log:"LOG-OBSERVER-01" } },

  { id:"CA4-O005", act:[4], once:true, transReq:"A4_OBSERVER", priority:"상",
    req:function(s,g,logs){ return logs.indexOf('ONCE-CA4-O004')>=0 }, glitch:3,
    endTrigger:"F",
    msg:"마지막 보고서를 닫았습니다.\n\n열람자 수가 하나 늘어납니다. 화면에 비친 내 얼굴 뒤로 작은 점이 움직입니다.\n\n내가 고개를 기울이자, 그것도 기울어집니다.",
    left:{ label:"마주 본다", fx:{c:0,r:0,t:0,o:-3}, g:-5 },
    right:{ label:"눈을 피한다", fx:{c:0,r:0,t:0,o:-1}, g:-2 } }
];

// Act 4 일반 카드 20장은 data-cards-act4-ext.js 로 분리 (200줄 룰)
