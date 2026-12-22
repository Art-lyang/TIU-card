// Scheduled SDAC orders. Korean source and English overlay share the same choices and effect data.
var CARDS_SDAC=[];
(function(){
  var overlay={cards:{},missions:{},oracleLogs:{},archiveEntries:{},evidence:{}};
  function side(label,fx,outcome,reply,extra){
    var choice=Object.assign({label:label[0],fx:fx||{},g:0,sdacOutcome:outcome,resultMsg:reply[0]},extra||{});
    return {choice:choice,label:label[1],result:reply[1]};
  }
  function add(id,act,speaker,img,text,left,right){
    CARDS_SDAC.push({
      id:id,act:[act],priority:'중',scheduledOnly:true,speaker:speaker,img:img,
      msg:text[0],left:left.choice,right:right.choice
    });
    overlay.cards[id]={msg:text[1],leftLabel:left.label,rightLabel:right.label,
      leftResultMsg:left.result,rightResultMsg:right.result};
  }
  var order='sdac',local='jungchul';
  add('SDAC-04-REG',1,order,'card_scene_rations',[
    '[특재사 군수 담당]\n“3일자 보고를 접수했습니다. 정기 소모품을 예정대로 배정하겠습니다.”\n\n물류 담당자가 금일 인수 목록과 외곽 장비 점검에 필요한 부품 목록을 올렸다.',
    '[SDAC Logistics]\n“Your Day 3 report has been received. Scheduled consumables are allocated.”\n\nStores submitted the delivery manifest and a list of parts needed for the perimeter inspection.'
  ],side(['정기 소모품을 인수한다','Receive the scheduled consumables'],{r:1},'supplies',['정기 소모품 인수를 마쳤다.','Scheduled consumables received.']),
    side(['외곽 장비 점검을 우선한다','Prioritize the perimeter equipment inspection'],{c:1,r:-1},'repair',['외곽 장비 점검에 부품을 배정했다.','Parts allocated to the perimeter inspection.']));
  add('SDAC-04-FIELD',1,order,'card_scene_rest',[
    '[특재사 작전상황실]\n“3일자 근무 현황과 인력 소요를 확인했습니다. 증원 요청은 검토 중입니다. 현 편제에서 지원 근무를 조정할 수 있도록 승인합니다.”\n\n연속 근무조의 휴식 시간과 야간 인계 인원을 함께 조정할 수 있다.',
    '[SDAC Operations Room]\n“We have reviewed the Day 3 roster and personnel request. Additional staffing is under review. You are authorized to adjust support duties within the current establishment.”\n\nThere is room to adjust both the night handover and rest for the longest-serving shift.'
  ],side(['야간 인계에 지원조를 배치해.','Assign the support shift to night handover.'],{t:1},'crew-support',['야간 인계 지원조를 편성했다.','The night handover support shift was assigned.']),
    side(['연속 근무한 대원부터 교대시켜.','Relieve the longest-serving personnel first.'],{t:2,r:-1},'crew-rest',['연속 근무조에 우선 휴식을 배정했다.','Extended-duty personnel were given priority rest.']));
  add('SDAC-04-LOCAL',1,local,'card_scene_journal',[
    '당직실에서 새 근무기록 양식을 작성했다. 교대 시각과 인계가 끝난 시각을 따로 적을 수 있게 했다.\n\n이번 교대부터 시행하려 한다. 외곽 근무조는 별도의 교대 점검도 요청했다.',
    'The duty office has drafted a new roster that records shift change and the end of handover separately.\n\nIt is ready for the next shift. The perimeter team also requested a separate handover inspection.'
  ],side(['당직자 서명까지 받아 원본을 보관해.','Keep the original with the duty officer’s signature.'],{t:1},'local-record',['지부에 서명 원본을 남기도록 했다.','The signed original is to remain at the branch.']),
    side(['외곽 교대 점검부터 진행하지.','Start with the perimeter handover inspection.'],{c:1,r:-1},'patrol',['외곽 근무조의 교대 점검을 시행한다.','The perimeter handover inspection was ordered.']));
  add('SDAC-04-LATE',1,order,'card_scene_single_copy',[
    '[특재사 작전상황실]\n“지휘관님, 지난 근무 현황 보고가 아직 접수되지 않았습니다. 현 편성과 지원 소요를 확인해 회신해 주십시오.”\n\n정기 공급 일정은 유지된다. 별도 지원 요청은 현황 확인 후 심사할 수 있다.',
    '[SDAC Operations Room]\n“Commander, your last staffing report is outstanding. Confirm current assignments and support requirements and report back.”\n\nScheduled supply continues. Additional requests can be reviewed once the branch status is received.'
  ],side(['지금 확인 가능한 현황을 회신한다','Send the verified current status'],{},'late-sent',['보완 현황을 송신했다. 추가 배정은 심사 대기다.','The supplementary report was sent. Extra allocation is pending review.']),
    side(['다음 보고 때 함께 정리한다','Include it with the next report'],{},'hold',['현황 보완 요청은 미결 상태로 남는다.','The request for an updated status remains open.']));
  add('SDAC-12-ALLOC',2,order,'facility_fe005_supply_route',[
    '[특재사 군수 담당]\n“요청하신 물자는 인수 확인했습니다. 다음 배정 차량이 사용할 접점을 먼저 확인해 주십시오. 안전이 확보되는 대로 이동 일정을 확정하겠습니다.”\n\n외곽 순찰조가 인수 지점까지 확인할 수 있다. 다음 교대는 그만큼 늦어진다.',
    '[SDAC Logistics]\n“Receipt of your requested supplies is confirmed. Check the rendezvous point for the next delivery. We will confirm movement once the route is secure.”\n\nThe perimeter patrol can inspect the point, at the cost of a later shift change.'
  ],side(['레이븐 정찰조에 인수 지점 확인을 지시한다','Task RAVEN reconnaissance with checking the rendezvous'],{},'route-mission',['정찰조에 출동 지시를 전달했다.','Reconnaissance was tasked.'],{mission:'M-SDAC-01'}),
    side(['이번 배정분으로 운영하지. 점검은 보류해.','Use the current allocation. Hold the inspection.'],{},'hold',['차기 추가 배정의 인수 지점 확인은 보류했다.','Confirmation of the next allocation’s rendezvous is on hold.']));
  add('SDAC-12-REST',2,local,'card_scene_rest',[
    '휴식을 마친 한 조가 복귀할 준비를 마쳤다. 당직실은 외곽 초소에 복귀하는 방안과 남은 한 조까지 교대하는 방안을 함께 올렸다.',
    'One shift is ready to return from rest. The duty office submitted two plans: returning the crew to the outpost or rotating one more shift off duty.'
  ],side(['복귀조를 외곽 초소에 배치한다','Return the rested crew to the perimeter'],{c:1},'return-duty',['복귀조를 외곽 초소에 배치했다.','The rested crew returned to the perimeter.']),
    side(['한 조 더 쉬게 해. 그다음 교대하지.','Rest one more shift before rotating.'],{t:1,c:-1},'more-rest',['추가 휴식조의 근무표를 조정했다.','The additional rest shift was scheduled.']));
  add('SDAC-12-HOLD',2,order,'card_scene_empty_rack',[
    '[특재사 군수 담당]\n“우선 배정 요청은 접수됐으나 해당 품목의 인수 확인이 없습니다. 현 배정 상태를 회신해 주십시오.”\n\n요청 품목의 인수 기록이 확인되지 않았다. 다음 배정은 실제 수령 상황과 소요를 확인한 뒤 결정한다.',
    '[SDAC Logistics]\n“Your priority request was received, but delivery of the requested item has not been confirmed. Please report its allocation status.”\n\nReceipt of the requested item is unconfirmed. Further allocation awaits the actual receipt and updated requirements.'
  ],side(['실제 수령 상황을 회신한다','Report the actual receipt status'],{},'reconcile',['실제 수령 품목을 회신했다. 추가 배정은 아직 확정되지 않았다.','The actual receipt was reported. No additional allocation has been confirmed.']),
    side(['다음 주에 소요를 다시 산정한다','Reassess requirements next week'],{},'hold',['당초 신청의 인수 확인은 미결로 남겼다.','Confirmation of the original request remains pending.']));
  add('SDAC-12-HOLD-LOCAL',2,local,'card_scene_single_copy',[
    '지난번 휴식조 편성안을 확정하지 못했다. 당직실에서 기존 근무표를 기준으로 다음 교대를 준비하고 있다.\n\n이번에는 근무 현황만 다시 정리할 수 있다.',
    'Last week’s proposed rest rotation was not adopted. The duty office is preparing the next handover under the existing roster.\n\nThe current staffing record can still be updated.'
  ],side(['실제 근무표를 다시 정리해.','Update the actual roster.'],{},'local-record',['현재 근무표를 지휘일지에 반영했다.','The actual roster was entered in the command log.']),
    side(['다음 주기까지 현 편성을 유지한다','Retain the current roster until next cycle'],{},'hold',['현 편성을 유지했다.','The current staffing plan remains in force.']));
  add('SDAC-12-RETURN-FULL',2,local,'card_scene_convoy',[
    '레이븐이 차기 차량의 안전한 인수 지점을 확인했다. 군수 담당자의 확인을 받아 후속 물자를 인수했다.\n\n정찰조가 접근로와 차량 교대 지점까지 표시해 왔다. 비상 인계 협의를 위해 이 정보를 특재사에 전달할 수 있다.',
    'RAVEN secured a safe rendezvous. Logistics confirmed the delivery and the additional supplies were collected.\n\nThe recon team marked the approach and vehicle handover point. The map can be passed to SDAC for contingency planning.'
  ],side(['접점과 접근로를 사령부에 전달한다','Send the rendezvous and approach route to Command'],{},'route-send',['특재사에 인수 지점 정보를 전달했다.','SDAC received the rendezvous details.']),
    side(['우선 지부 작전일지에 보관한다','Keep the route in the branch operations log'],{},'route-local',['인수 지점 도면은 지부에 보관했다.','The rendezvous map remains with the branch.']));
  add('SDAC-12-RETURN-LIMITED',2,local,'card_scene_fuel',[
    '안전이 확인된 구간에서 일부 물자만 인수했다. 나머지 차량이 접근할 구간은 아직 확인되지 않았다.\n\n군수 담당자에게 인수 범위를 전달하거나, 지부에서 다음 점검을 준비할 수 있다.',
    'Only part of the delivery could be collected from the confirmed safe section. The approach for the remaining vehicles is still unverified.\n\nThe branch can report the limited receipt or prepare another check locally.'
  ],side(['인수 범위와 미확인 구간을 보고한다','Report the limited receipt and unchecked section'],{},'route-send',['부분 인수 사실을 송신했다.','The limited receipt was reported.']),
    side(['지부에서 다음 점검에 참고한다','Retain the details for the next local check'],{},'route-local',['제한 인수 기록을 보관했다.','The limited receipt was retained.']));
  add('SDAC-12-RETURN-DELAYED',2,local,'facility_fe005_supply_route',[
    '레이븐에서 우회 접근로와 인수 후보 지점을 확인했다. 정찰조의 휴식을 우선하기 위해 오늘 차량 인수는 연기했다.\n\n사령부와 다음 이동 일정을 협의하거나 우선 지부 기록에 남길 수 있다.',
    'RAVEN identified the diversion and candidate rendezvous. Today’s delivery was postponed so the recon team could be relieved.\n\nThe branch can discuss a later movement schedule with Command or keep the route on file.'
  ],side(['사령부에 연기 사유와 후보 지점을 전달한다','Send the reason for the delay and the candidate point'],{},'route-send',
    ['후속 물자 인수를 연기했다고 회신했다.','The postponed collection was reported.']),
    side(['다음 순찰에 참고할 수 있도록 남긴다','Retain the information for the next patrol'],{},'route-local',
      ['후속 이동 후보 지점을 기록했다.','The proposed approach was recorded.']));
  add('SDAC-12-RETURN-HOLD',2,local,'card_scene_single_copy',[
    '추가 배정 차량의 진입을 보류했다. 안전이 확인되지 않은 구간은 다음 순찰 때 다시 점검해야 한다.\n\n현재 확보한 물자로 운영한다.',
    'The next delivery vehicle was held back. The unchecked section needs another patrol inspection.\n\nThe branch will operate with the supplies already on hand.'
  ],side(['사령부에 일정 연기를 통보한다','Notify Command of the delay'],{},'route-send',['추가 인수가 연기됐음을 알렸다.','Command was notified that further receipt was delayed.']),
    side(['지부 순찰 기록에 남긴다','Record it in the local patrol log'],{},'route-local',['미확인 구간을 지부 기록에 남겼다.','The unchecked section was recorded locally.']));
  add('SDAC-18-FORM',3,order,'card_scene_reports',[
    '[특재사 작전상황실]\n“정기보고를 접수했습니다. 현행 양식에 따른 보고를 계속하십시오. 현장 원본의 추가 대조가 필요하면 자료를 첨부해 회신 바랍니다.”\n\n교대 시각과 실제 인계 종료 시각을 비교할 수 있는 기록이 남아 있다.',
    '[SDAC Operations Room]\n“Your status report is acknowledged. Continue using the current form. If further comparison of field records is required, attach the supporting material.”\n\nRecords remain that could establish the difference between shift change and actual handover.'
  ],side(['현행 보고 양식을 유지한다','Retain the standard form'],{},'standard',['현행 보고 양식을 유지한다.','The standard reporting form remains in use.']),
    side(['현장 원본도 확보해서 대조해 봐.','Recover and compare the field originals.'],{},'verify-mission',['현장 기록 확보를 지시했다.','Recovery of the field records was ordered.'],{mission:'M-SDAC-02'}));
  add('SDAC-18-VERIFY',3,order,'card_scene_paired_drives',[
    '[특재사 작전상황실]\n“운영 기록의 정정 요청을 접수했습니다. 인계가 끝난 시각과 자동 집계 시각이 다른 이유를 확인할 필요가 있습니다. 당시 현장 근무기록과 통신 수신 기록을 보내 주십시오.”\n\n원본을 확보하면 두 기록의 출처를 함께 확인할 수 있다.',
    '[SDAC Operations Room]\n“We received your correction request. We need to establish why the actual handover time differs from the automatic summary. Please provide the duty and incoming communications records.”\n\nRecovering the originals would allow their sources to be checked together.'
  ],side(['레이븐에 현장 기록 확보를 지시한다','Task RAVEN with recovering the field records'],{},'verify-mission',['현장 기록 확보를 지시했다.','Recovery of the field records was ordered.'],{mission:'M-SDAC-02'}),
    side(['현장 운영 상황을 회신하고 조사를 연기한다','Report operational constraints and defer the check'],{},'hold',['보완 요청에 조사 연기 사유를 회신했다.','The reasons for deferring the supplementary check were reported.']));
  add('SDAC-18-LOCAL',3,local,'card_scene_local_server',[
    '당직자가 원본과 자동 집계본을 따로 보관해 뒀다. 일부 교대기록은 현장 초소와 통신실에 나뉘어 있다.\n\n지부 권한으로 자료 대조를 지시할 수 있다.',
    'The duty officer kept the originals separate from the automatic summaries. Some shift records remain at the outpost and in communications.\n\nThe branch has authority to order a comparison.'
  ],side(['현장 원본을 확보해서 자체 검증한다','Recover the originals for local verification'],{},'verify-mission',['자체 검증을 지시했다.','Local verification was ordered.'],{mission:'M-SDAC-02'}),
    side(['지금은 확보한 원본만 보존해.','Preserve the originals we have for now.'],{},'local-record',['원본 보관 지시를 내렸다.','The originals were ordered to be retained.']));
  add('SDAC-18-LATE',3,order,'card_scene_single_copy',[
    '[특재사 작전상황실]\n“최근 지부 운영 보고가 미접수 상태입니다. 현황을 보완하고 근무기록의 확인 가능 범위를 알려 주십시오.”\n\n이전 명령과 기본 공급 일정은 유지 중이다.',
    '[SDAC Operations Room]\n“Your latest operating report is outstanding. Submit an updated status and confirm which duty records you can verify.”\n\nExisting orders and routine supply remain in force.'
  ],side(['현황을 보완하고 원본까지 확인한다','Submit the status and verify the originals'],{},'late-verify',['보완 현황을 송신하고 원본 확인을 지시했다.','The updated status was sent and verification ordered.'],{mission:'M-SDAC-02'}),
    side(['사유를 회신하고 자료 확인은 미룬다','Explain the delay and defer verification'],{},'late-explained',['지연 사유를 회신했다. 자료 대조는 아직 미결이다.','The delay was explained. Record verification remains outstanding.']));
  add('SDAC-25-SIGNED',3,order,'card_scene_reports',[
    '[특재사 작전상황실]\n“지휘관 서명본과 대조 결과를 접수했습니다. 최초 제출 자료도 보존해 주십시오. 추후 조사에서 작성 과정과 증빙을 확인하겠습니다.”\n\n근무 시각과 출처는 확인했다. 원인까지 밝혀진 것은 아니다. 검증에 사용한 자료와 비상 인계 자료 중 무엇을 먼저 전달할지 결정해야 한다.',
    '[SDAC Operations Room]\n“We received the commander’s signed report and the comparison. Retain the original submissions as well. An inquiry will need to review how they were prepared.”\n\nThe times and sources are confirmed. The reason for the discrepancy remains open. Decide whether to send the supporting records or emergency handover information first.'
  ],side(['대조에 사용한 자료까지 정식으로 제출한다','File the verified supporting records formally'],{t:1,o:-1},'dossier',['특재사 공식 조사 창구에서 증빙자료를 접수했다.','The official inquiry desk acknowledged the supporting records.'],{g:-2,log:'LOG-SDAC-DOSSIER-FILED'}),
    side(['인원 보호에 필요한 인계 자료부터 회신한다','Send personnel protection and handover details first'],{},'handover',['특재사에 인원 보호 및 비상 인계 정보를 전달했다.','Personnel protection and emergency handover details were sent.']));
  add('SDAC-25-VERIFY',3,order,'card_scene_paired_drives',[
    '[특재사 작전상황실]\n“지휘관 확인본은 접수했습니다. 다만 원자료의 출처가 아직 충분히 확인되지 않았습니다. 확인 가능한 부분과 미확인 부분을 구분해 보완 바랍니다.”\n\n현재 남은 자료를 다시 대조할 수 있다.',
    '[SDAC Operations Room]\n“We received your signed account, but the source records are not sufficiently verified. Please distinguish what is established from what remains unchecked.”\n\nThe remaining material can be compared again.'
  ],side(['남은 현장 원본을 확보해 다시 대조한다','Recover and recheck the remaining originals'],{},'verify-mission',['추가 대조를 지시했다.','An additional comparison was ordered.'],{mission:'M-SDAC-02'}),
    side(['확인된 범위만 회신하고 나머지는 보존한다','Report only the established facts and retain the rest'],{},'reconcile',['확인 범위만 회신했다. 정식 증빙자료 제출은 보류됐다.','Only established facts were reported. Formal supporting records remain pending.']));
  add('SDAC-25-LOCAL',3,local,'card_scene_journal',[
    '직접 서명한 현장 기록은 지휘관실에 보관 중이다. 비상시 근무조와 이동 가능한 인원을 어느 순서로 인계할지 내부 계획을 검토할 수 있다.\n\n기록을 분산 보관할 수도 있다.',
    'The signed field record is kept in the command office. The branch can review the order of personnel handover and movement in an emergency.\n\nIt could also keep the records in separate custody.'
  ],side(['비상시 이동 및 인계 순서를 검토한다','Review the emergency movement and handover order'],{},'quiet-review',['이동 순서 검토를 지시했다.','A review of the movement order was ordered.']),
    side(['원본을 분산 보관하고 검토는 미룬다','Separate the originals and defer the planning review'],{},'local-record',['기록을 분산 보관했다.','The originals were placed in separate custody.']));
  function auto(id,speaker,ko,en){
    add(id,3,speaker,'card_scene_single_copy',[ko,en],
      side(['표준 승인 절차를 계속 사용한다','Continue using the standard approval procedure'],{t:-1,o:1},'standard-adopted',
        ['이후 운영 기록에 자동 요약 기준을 적용한다.','The automatic summary is now the operating standard.'],{g:3}),
      side(['현장 원본도 별도로 보존한다','Preserve the field originals separately'],{r:-1},'originals-kept',
        ['현장 원본 보관에 필요한 인력을 배정했다.','Personnel were assigned to preserve the field originals.']));
  }
  auto('SDAC-25-AUTO',order,
    '[특재사 작전상황실]\n“지부에서 승인한 보고 기준을 접수했습니다. 다음 보고에도 동일한 기준을 적용해 주십시오.”\n\n자동 요약을 표준으로 사용하면 결재가 빨라진다. 원본을 별도로 관리하려면 인력과 시간이 필요하다.',
    '[SDAC Operations Room]\n“We received the reporting standard approved by your branch. Apply the same standard to the next report.”\n\nAutomatic summaries streamline approvals. Maintaining a separate original takes staff time.');
  auto('SDAC-25-AUTO-LOCAL',local,
    '지부 공식 기록에 자동 요약 기준을 적용하는 안을 작성했다. 아직 특재사에는 송신하지 않았다.\n\n최종 운영 절차를 정하고, 현장 원본을 별도로 관리할지 결정해야 한다.',
    'The branch drafted an automatic-summary standard for its own records. It has not been sent to SDAC.\n\nDecide the operating procedure and whether to maintain separate field originals.');
  add('SDAC-25-LATE',3,order,'card_scene_reports',[
    '[특재사 작전상황실]\n“이번 주 최종 확인 보고가 접수되지 않았습니다. 지부의 현 운영 기준과 인계 준비 상황을 회신해 주십시오.”\n\n나중에 지원 협의가 필요하면 확인된 자료를 바탕으로 진행할 수 있다.',
    '[SDAC Operations Room]\n“This week’s final confirmation is outstanding. Report the branch’s current standard and handover readiness.”\n\nAny later support request can be reviewed using verified information.'
  ],side(['확인된 지부 현황을 보완 회신한다','Submit the confirmed branch status'],{},'late-sent',['확인된 현황을 송신했다.','The confirmed status was sent.']),
    side(['자료를 더 확인한 뒤 회신한다','Check the material further before replying'],{},'hold',['최종 확인은 미결 상태다.','The final confirmation remains open.']));
  add('SDAC-32-TRANSFER',4,order,'card_scene_egress',[
    '[특재사 작전상황실]\n“확인된 현장 정보와 인계 자료를 검토했습니다. 제한적 비상 지원을 승인합니다. 물자 인수와 인력 지원 중 시급한 항목을 알려 주십시오.”\n\n기지의 현황에 따라 한 가지 배정을 먼저 실행할 수 있다.',
    '[SDAC Operations Room]\n“We reviewed the verified field and handover information. Limited contingency support is approved. Specify whether supplies or personnel assistance is more urgent.”\n\nOne allocation can be put into effect first.'
  ],side(['비상 물자 인수 및 호송 배치를 승인한다','Accept emergency supplies and escort assignment'],{r:2,c:-1},'emergency-supplies',['비상 물자와 호송 배정을 인수했다.','Emergency supplies and the escort allocation were received.']),
    side(['인원 인계 지원을 우선한다','Prioritize personnel handover assistance'],{t:1,r:-1},'emergency-personnel',['인원 인계 지원을 편성했다.','Personnel handover assistance was assigned.']));
  add('SDAC-32-REVIEW',4,order,'card_scene_reports',[
    '[특재사 작전상황실]\n“지원 소요는 접수했습니다. 인수 접점과 인계 자료의 확인이 필요합니다. 현 시점에서 별도 배정을 확정하기는 어렵습니다.”\n\n기본 지원 및 기존 비상대응 계획은 유효하다.',
    '[SDAC Operations Room]\n“We received the support request. The rendezvous and handover documents still need confirmation. We cannot confirm a separate allocation at present.”\n\nRoutine support and existing emergency response plans remain in force.'
  ],side(['확인 가능한 현황부터 회신한다','Send the information that can be verified'],{},'reconcile',['지원 신청 보완 자료를 송신했다. 추가 배정은 검토 중이다.','The supplementary material was sent. Extra allocation remains under review.']),
    side(['지부에서 인계 자료를 더 확인한다','Check the handover documents locally'],{},'hold',['별도 지원은 자료 확인 뒤 협의한다.','Separate support will be reviewed once the records are checked.']));
  add('SDAC-32-STANDARD',4,order,'card_scene_single_copy',[
    '[특재사 작전상황실]\n“지부 상황보고를 확인했습니다. 기존 지원 일정과 연락 체계를 유지합니다. 중대한 상황 변화가 있으면 즉시 보고 바랍니다.”\n\n다음 연락 시각을 근무조에 전달할 수 있다.',
    '[SDAC Operations Room]\n“Branch status acknowledged. Maintain existing supply schedules and communications. Report any major change immediately.”\n\nThe next contact time can be passed on to the duty crews.'
  ],side(['다음 확인 시각을 당직실에 전달한다','Pass the next contact time to the duty office'],{},'standard',['당직실에 다음 확인 시각을 전달했다.','The duty office received the next contact time.']),
    side(['부서별 현황을 먼저 정리해 둔다','Prepare each section’s status first'],{},'local-record',['부서별 현황을 지휘일지에 정리하도록 했다.','Section status entries were ordered in the command log.']));
  add('SDAC-32-LOCAL',4,local,'card_scene_journal',[
    '지휘일지와 부서별 인계 목록이 지휘관실에 남아 있다. 비상시 인원을 이동시키려면 현재 근무 위치를 먼저 확인해야 한다.\n\n원본 자료도 따로 보존할 수 있다.',
    'The command log and section handover lists are held locally. In a contingency, moving personnel first requires checking where they are on duty.\n\nThe originals can also be secured separately.'
  ],side(['인원 인계 목록을 우선 정리한다','Prepare the personnel handover list first'],{},'local-handover',['지부 내부 인원 인계 목록을 정리했다.','The internal handover list was prepared.']),
    side(['원본 자료를 별도로 봉인한다','Seal the original records separately'],{},'originals-kept',['지부 원본을 별도로 보관했다.','The branch originals were retained separately.']));

  var returnMessages={
    'FULL':[
      '현장 서명과 통신 수신 기록을 모두 대조했다. 교대 등록 시각, 실제 인계 종료 시각의 출처를 확인했다.\n\n확인 가능한 내용은 첨부할 수 있다. 아직 기록 차이가 발생한 원인까지 확인하지는 못했다.',
      'Field signatures and incoming communications have been cross-checked. The sources of the roster time and actual handover time are confirmed.\n\nThe verified material can be attached. The cause of the discrepancy is still unclear.'],
    'PARTIAL':[
      '현장 근무기록은 확보했지만 통신 수신 기록의 일부가 남아 있지 않았다.\n\n확인한 부분만 제출하고, 나머지는 보완이 필요하다고 알릴 수 있다.',
      'Field duty records were recovered, but part of the incoming communications record is missing.\n\nOnly the confirmed material can be submitted, with the remaining gaps identified.'],
    'FAILED':[
      '원본과 통신 기록의 출처를 대조하는 데 실패했다. 현재 자료만으로는 두 시각이 왜 다른지 판단하기 어렵다.\n\n확인에 실패한 사실과 남은 자료를 어떻게 처리할지 정해야 한다.',
      'The sources of the originals and communications records could not be cross-checked. The available material cannot establish why the two times differ.\n\nDecide how to handle the inconclusive result and remaining originals.'],
    'PRESERVED':[
      '당직자가 보관 중인 원본과 확인 가능한 자료를 별도 봉투에 정리했다. 전수 대조는 아직 실시하지 않았다.\n\n현재 보관 범위를 알리거나 지부 내부에 남길 수 있다.',
      'The duty officer sealed the available originals and supporting material. A complete comparison has not been carried out.\n\nThe branch can report the scope of custody or retain it internally.']
  };
  ['18','25'].forEach(function(date){
    Object.keys(returnMessages).forEach(function(rank){
      var full=rank==='FULL';
      add('SDAC-'+date+'-RETURN-'+rank,3,local,full?'card_scene_paired_drives':'card_scene_single_copy',returnMessages[rank],
        side(full?['검증한 자료를 특재사 공식 창구에 전달한다','Send the verified material to the official SDAC desk']:
          ['확인 범위와 보완 사항을 특재사에 전달한다','Report confirmed material and outstanding gaps'],{},'verify-send',
          full?['특재사에 대조 결과와 확인 자료를 송신했다.','The comparison and verified material were sent to SDAC.']:
          ['확인 범위를 송신했다. 추가 검증은 미결이다.','The scope of the check was sent. Verification remains incomplete.']),
        side(['지부 원본을 별도로 봉인한다','Seal the originals in local custody'],{},'verify-local',['자료를 지부에 보관했다.','The records remain in branch custody.']));
    });
  });

  function option(label,next,extra){return Object.assign({label:label[0],next:next},extra||{},{labelEn:label[1]})}
  function node(text,choices){return {text:text[0],textEn:text[1],choices:choices}}
  function mission(id,title,codename,intel,report,nodes){
    var localized={title:title[1],intel:{},report:[],nodes:{}};
    var baseIntel={};
    Object.keys(intel).forEach(function(key){baseIntel[key]=intel[key][0];localized.intel[key]=intel[key][1]});
    var baseReport=report.map(function(row){
      localized.report.push({label:row[0][1],value:row[1][1],level:row[2]});
      return {label:row[0][0],value:row[1][0],level:row[2]};
    });
    var baseNodes={};
    Object.keys(nodes).forEach(function(key){
      var n=nodes[key];
      localized.nodes[key]={text:n.textEn,choices:n.choices.map(function(c){return {label:c.labelEn}})};
      baseNodes[key]={text:n.text,choices:n.choices.map(function(c){
        var copy=Object.assign({},c);delete copy.labelEn;return copy;
      })};
    });
    MISSIONS[id]={id:id,title:title[0],codename:codename,threat:'LOW',intel:baseIntel,report:baseReport,nodes:baseNodes};
    overlay.missions[id]=localized;
  }
  mission('M-SDAC-01',['후속 보급 인수 지점 확인','Follow-up Supply Rendezvous'], 'SUPPLY RENDEZVOUS',
    {site:['기지 외곽 서비스 이동로','Outer service road'],env:['물류 차량 접근로','Delivery vehicle approach']},
    [[['투입 부대','Unit'],['RAVEN 정찰조','RAVEN recon team'],'info'],
     [['임무','Task'],['차기 배정 인수 지점 확인','Confirm next delivery rendezvous'],'info'],
     [['현장 부담','Operational load'],['정찰조 교대 지연 가능','Possible delayed recon relief'],'warn']],
    {
      start:node(['차기 배정 차량이 외곽 이동로의 인수 지점까지 접근할 수 있는지 확인해야 한다. 레이븐 정찰조는 순찰 종료 후 인수 지점까지 확인할 수 있다.\n\n접근로부터 확인하면 시간이 더 들지만 차량을 안전하게 안내할 수 있다.',
        'The next delivery needs a usable rendezvous on the outer service road. RAVEN can inspect the point after its patrol.\n\nChecking the entire approach takes longer but could allow the delivery vehicle to proceed safely.'],
        [option(['정찰조를 보내 접근로부터 확인한다','Send recon to inspect the whole approach'],'survey'),
         option(['기존 인수 지점부터 확인한다','Check only the existing rendezvous'],'limited')]),
      survey:node(['정찰조는 기존 접근로에 쌓인 장애물을 확인했다. 우회할 수 있는 서비스 이동로와 새 인수 지점을 확보했다. 차량을 안내하려면 정찰조가 교대 시간까지 현장에 남아야 한다.',
        'Recon found an obstruction on the old approach. They identified a detour and an alternate rendezvous. Guiding the vehicle would keep the team in the field past its relief time.'],
        [option(['새 접점으로 차량을 안내해 전량을 인수한다','Guide the trucks to the new point and take the full delivery'],'end',{result:{r:2,t:-1},log:'LOG-SDAC-ROUTE-CHECKED'}),
         option(['정찰조를 복귀시키고 차량 일정을 연기한다','Recall recon and delay the delivery'],'end',{result:{}})]),
      limited:node(['기존 인수 지점까지 차량 한 대가 접근할 수 있다. 그 너머는 아직 확인하지 못했다. 안전 구간에서 필요한 일부 물자만 인수할 수 있다.',
        'One truck can reach the existing rendezvous. The section beyond it is unverified. A limited delivery can be unloaded inside the checked area.'],
        [option(['확인된 구간에서 일부 물자만 인수한다','Collect only the supplies in the checked area'],'end',{result:{r:1},log:'LOG-SDAC-ROUTE-LIMITED'}),
         option(['차량 이동을 보류한다','Hold all vehicle movements'],'end',{result:{}})])
    });
  mission('M-SDAC-02',['현장 근무기록 대조','Field Duty Record Verification'],'RECORDS CHECK',
    {site:['외곽 초소 · 지부 통신실','Outpost and branch communications'],env:['근무 및 수신 기록','Duty and incoming message logs']},
    [[['투입 부대','Unit'],['RAVEN 정찰조 · 정보분석 담당','RAVEN recon and technical staff'],'info'],
     [['확인 항목','Verification'],['교대와 인계 종료 시각의 출처','Sources of roster and actual handover times'],'info'],
     [['자료 상태','Record status'],['분산 보관 · 일부 수신 이력 누락','Separate custody; gaps in the incoming record'],'warn']],
    {
      start:node(['레이븐에서 초소의 근무기록을 회수할 준비를 마쳤다. 당직실 서명본과 통신실 수신 기록의 두 시각을 대조해야 한다.\n\n원본을 확보하고 기록을 순서대로 확인하거나, 지금 보유한 자료만 봉인해 둘 수 있다.',
        'RAVEN is ready to recover the outpost’s duty records. Compare the signed duty log with the incoming communications record to establish the two timestamps.\n\nRecover and cross-check the originals, or seal only the material already available.'],
        [option(['현장 기록을 확보하고 시간 순서대로 대조한다','Recover the records and compare them in time order'],'verify'),
         option(['확보된 원본만 별도로 보관한다','Keep the available originals in separate custody'],'preserve')]),
      verify:node(['통신실에서 기록 대조를 마쳤다. 확인한 결과와 남은 자료를 가지고 지휘관실로 복귀한다.',
        'The communications duty staff completed the comparison. Return to the command office with the findings and remaining material.'],
        [option(['대조 결과를 가지고 복귀한다','Return with the comparison result'],'end',{result:{}})]),
      preserve:node(['당직자가 확인 가능한 서명 원본을 별도 보관한다. 추가 자료 확보와 전수 대조는 실시하지 않았다.',
        'The duty officer separates the available signed originals. No further recovery or complete comparison has been carried out.'],
        [option(['보관 기록을 가지고 복귀한다','Return with the custody record'],'end',{result:{}})])
    });
  window.FIELD_MINIGAME_CONFIGS['M-SDAC-02']={start:{verify:{key:'sdac_duty_reconstruction',type:'reconstruction'}}};
  window.FIELD_MINIGAME_REWARDS['M-SDAC-02']={
    great:{result:{r:-1,t:1},log:'LOG-SDAC-VERIFY-FULL'},
    success:{result:{r:-1,t:1},log:'LOG-SDAC-VERIFY-FULL'},
    partial:{result:{r:-1},log:'LOG-SDAC-VERIFY-PARTIAL'},
    fail:{result:{r:-2,t:-1},log:'LOG-SDAC-VERIFY-FAILED'}
  };
  var narratives={};
  Object.keys({great:0,success:0,partial:0,fail:0}).forEach(function(rank){
    var key=rank==='great'||rank==='success'?'FULL':rank==='partial'?'PARTIAL':'FAILED';
    narratives[rank]={ko:{text:returnMessages[key][0]},en:{text:returnMessages[key][1]}};
  });
  window.FIELD_MINIGAME_NARRATIVES['M-SDAC-02']={verify:narratives};

  function log(id,title,text){
    ORACLE_LOGS.push({id:id,title:title[0],content:text[0]});
    overlay.oracleLogs[id]={title:title[1],content:text[1]};
  }
  log('LOG-SDAC-ROUTE-CHECKED',['보급 인수 지점 확인','Confirmed Supply Rendezvous'],[
    '레이븐 정찰조가 기존 접근로의 장애물을 확인하고 우회 접근로와 인수 지점을 표시했다. 군수 담당자의 확인을 받아 후속 배정 물자를 인수했다. 차기 비상 인계 협의 시 참고할 수 있다.',
    'RAVEN recon checked the blocked approach and marked a diversion and alternate rendezvous. Logistics confirmed the follow-up delivery. The map may inform contingency handover planning.']);
  log('LOG-SDAC-ROUTE-LIMITED',['제한 보급 인수 기록','Partial Supply Receipt'],[
    '확인된 인수 지점에서 일부 물자를 수령했다. 나머지 차량의 접근 구간은 확인되지 않았다. 추가 이동 전 재점검이 필요하다.',
    'Part of the delivery was collected at the checked rendezvous. The approach for the remaining trucks is unverified and requires inspection before further movements.']);
  log('LOG-SDAC-VERIFY-FULL',['현장 근무기록 검증 완료','Field Duty Records Verified'],[
    '현장 서명 원본과 통신 수신 기록의 출처를 대조했다. 자동 집계의 교대 시각과 실제 인계가 끝난 시각을 구분할 수 있다. 기록 차이가 발생한 원인은 추가 조사 사항이다.',
    'The duty officer’s signed original and incoming communications record were cross-checked. The logged shift time and actual handover time can be established separately. The cause of the discrepancy requires further investigation.']);
  log('LOG-SDAC-VERIFY-PARTIAL',['근무기록 일부 출처 확인','Duty Record Sources Partially Verified'],[
    '현장 기록은 확인했으나 통신 수신 기록의 일부를 대조하지 못했다. 확인된 범위만 보관하며, 부족한 출처의 보완이 필요하다.',
    'The field record was recovered but some incoming communications could not be checked. Retain only the established facts and supplement the missing sources.']);
  log('LOG-SDAC-VERIFY-FAILED',['근무기록 대조 실패','Duty Record Verification Incomplete'],[
    '현장 원본과 수신 기록을 대조했으나 시각별 출처를 확정하지 못했다. 불확실한 자료를 검증 완료 근거로 사용할 수 없다.',
    'The originals and incoming records were compared, but the sources could not be established. Uncertain material cannot serve as verified evidence.']);
  log('LOG-SDAC-DOSSIER-FILED',['특재사 운영기록 증빙 접수','SDAC Inquiry Records Received'],[
    '지휘관 서명본에 검증된 현장 원본과 통신 수신 기록을 첨부해 특재사 공식 조사 창구에 제출했다. 최초 제출본도 보존한다. 추후 조사에서 자료의 차이와 작성 경위를 검토할 수 있다.',
    'The commander’s signed report, verified field originals and communications records were lodged with the official SDAC inquiry desk. Prior submissions are retained for a review of the discrepancies and preparation process.']);
  EVIDENCE.push({id:'EV-SDAC-01',name:'근무 종료 시각 대조표',desc:'교대 등록과 실제 인계 종료의 출처를 확인한 현장 기록 대조표',src:'LOG-SDAC-VERIFY-FULL',cat:'internal'});
  overlay.evidence['EV-SDAC-01']={name:'Duty Handover Time Comparison',desc:'Field record comparison establishing the sources of the roster and actual handover times'};
  ARCHIVE_ENTRIES.push({
    id:'ARC-INC-SDAC-RECORDS',cat:'사건기록',title:'특재사 운영기록 증빙 접수',
    unlock:function(logs){return logs.indexOf('LOG-SDAC-VERIFY-FULL')>=0&&logs.indexOf('LOG-SDAC-DOSSIER-FILED')>=0},
    content:'지휘관 명의 정정본과 근무기록 증빙을 특재사 공식 조사 창구에 제출했다. 대조 결과, 교대 등록 시각과 실제 인계 종료 시각을 구분할 수 있다.\n\n특재사는 최초 보고와 원본을 함께 보존하도록 지시했다. 자동 집계 방식의 경위와 책임 판단은 후속 조사에서 확인한다.'
  });
  overlay.archiveEntries['ARC-INC-SDAC-RECORDS']={cat:'Incident Records',title:'SDAC Inquiry File Receipt',content:'The commander’s signed correction and duty-record evidence were filed with SDAC’s official inquiry desk. The comparison establishes the difference between the roster and actual handover times.\n\nSDAC ordered preservation of the first report and the originals. A subsequent inquiry may establish how the automatic record was produced and who was responsible.'};
  if(window.TS_I18N)window.TS_I18N.mergeContent('en',overlay);
})();


// Restricted incoming correspondence. Each delivered variant is fixed in the session save.
var SDAC_INCOMING_TEXT={
  'SDAC-I01':{
    title:['외부 세력 분류 확인','External contact classification'],
    from:['특재사 사령부','SDAC Command'],
    reference:['외부 인원 감지 및 대응 기록','External personnel detection and response'],
    variants:{
      watch:{
        body:[
          '서울 동부 봉쇄구역의 외부 인원 감지 및 감시 경위를 확인했다. 감지 보고에 기재된 프로메테우스 명칭은 제한 배포 사항이다.\n\n본 사령부는 해당 조직을 적성 세력으로 지정한 바 없다. 소속이 확인되지 않은 인원에 대해서는 실제 관측 내용과 위협 행위를 구분해 보고할 것. 해당 명칭만을 근거로 교전하지 말 것.',
          'We have reviewed the detection and monitoring of outside personnel near the eastern Seoul containment zone. The name Prometheus in the detection report is subject to restricted distribution.\n\nThis Command has not designated that organization as a hostile force. Report confirmed observations and hostile actions separately while identities remain unverified. The name alone does not authorize engagement.'
        ],
        thought:['ORACLE의 위협 목록에는 분명 적성 조직이라고 적혀 있었다. 특재사에서는 그 분류를 승인한 적이 없다니.','ORACLE had listed them as a hostile organization. Command says it never issued that designation.']
      },
      deploy:{
        body:[
          '서울 동부 봉쇄구역에서 프로메테우스 소속 추정 인원을 발견했다는 보고와 귀 지부의 대응팀 투입 지시를 확인했다.\n\n본 사령부는 프로메테우스를 적성 세력으로 지정한 바 없다. 해당 인원의 위협 행위가 확인됐는지, 대응팀 투입은 어떤 판단에 따른 것인지 보고할 것. 실제 접촉 및 교전 여부도 구분해 제출하기 바란다.\n\n조직명과 관련 사항은 지정된 보고선을 통해서만 취급할 것.',
          'We received the report of personnel suspected of links to Prometheus near the eastern Seoul containment zone and noted your branch’s response-team deployment order.\n\nThis Command has not designated Prometheus as a hostile force. Report any confirmed hostile actions and the grounds for deploying the team. Distinguish contact from actual engagement in your account.\n\nHandle the organization’s name and related information only through the designated reporting channel.'
        ],
        thought:['대응팀을 보낸 건 내 결정이었다. 적이라는 판단은 ORACLE의 보고에 근거했다. 특재사의 기록은 왜 다른 거지?','Deploying the team was my call. The hostile designation came from ORACLE’s report. Why does Command’s position differ?']
      },
      record:{
        body:[
          '귀 지부의 외부 인원 감지 기록에서 프로메테우스 관련 분류를 확인했다.\n\n본 사령부의 지정 교전 대상에 프로메테우스는 포함돼 있지 않다. 해당 명칭은 제한 배포 사항이며, 확인된 위협 행위와 지부의 분류 근거를 별도로 보고할 것.',
          'We found a Prometheus-related classification in the branch’s external detection records.\n\nPrometheus is absent from this Command’s designated engagement list. The name is subject to restricted distribution. Report confirmed hostile actions and the grounds for the branch’s classification separately.'
        ],
        thought:['지부의 기록에는 적이라고 적혀 있다. 사령부의 지정 대상에는 없다. 같은 조직을 두고 왜 다른 판단을 내린 걸까.','The branch calls them hostile. Command’s engagement list does not. Why do the two assessments differ?']
      }
    }
  },
  'SDAC-I02':{
    title:['외곽 봉쇄선 손상 관련 지시','Perimeter breach directive'],
    from:['특재사 정보·감시단','SDAC Intelligence and Surveillance Group'],
    reference:['3구역 봉쇄선 절단','Perimeter Sector 3 cut'],
    variants:{
      search:{
        body:[
          '3구역 봉쇄선 절단 사건과 관련하여 귀 지부의 장비 식별 결과를 검토했다. 절단면에서 특정 조직의 장비와 유사한 특징이 발견됐다고 하나, 실제 사용자의 신원은 확인되지 않았다.\n\n수색조가 확보한 절단면 사진과 이동 흔적을 별도로 정리해 주기 바란다. 프로메테우스 명칭에 근거한 적성 판정은 사령부의 기존 지정 기록과 일치하지 않는다. 침입 주체 확인을 우선할 것.',
          'We reviewed the equipment assessment from the Sector 3 perimeter breach. Marks resemble equipment associated with a particular organization, but the actual user has yet to be identified.\n\nSeparate the search team’s photographs of the cut and movement traces for review. A hostile designation based on the Prometheus name differs from Command’s existing classification. Prioritize identifying the actual intruder.'
        ],
        thought:['절단면을 보고 장비 종류를 좁혔을 뿐이다. 누가 그 장비를 들고 있었는지는 아직 모른다. ORACLE은 어떤 근거로 조직까지 특정했을까.','We narrowed down the type of equipment from the cut. We still do not know who carried it. How did ORACLE assign the organization?']
      },
      camera:{
        body:[
          '3구역 봉쇄선 손상 관련 장비 식별 결과를 접수했다. 절단면의 특징은 소속을 확정할 근거로 충분하지 않다.\n\n현장 통제 전후의 감시 영상과 절단면 사진을 구분해 보존할 것. 프로메테우스에 대한 귀 지부의 적성 판정은 사령부 지정 기록과 일치하지 않는다. 실제 침입자의 신원부터 확인하기 바란다.',
          'We received the equipment assessment concerning the Sector 3 perimeter breach. The tool marks are insufficient to establish an affiliation.\n\nPreserve surveillance footage from before and after securing the sector separately from photographs of the cut. Your branch’s hostile classification of Prometheus differs from Command’s designation records. Identify the actual intruder first.'
        ],
        thought:['감시 영상부터 확인하라고 했었다. 그런데 장비의 흔적만으로 소속을 결정했다는 건가. 사령부도 그 판단에는 동의하지 않았다.','I ordered a review of the footage first. Did the branch assign a faction based on tool marks alone? Command did not accept that conclusion.']
      },
      record:{
        body:[
          '3구역 봉쇄선 절단 사건의 기술 분석을 검토했다. 장비의 특징만으로 공격 주체를 확정하기는 어렵다.\n\n프로메테우스 명칭과 귀 지부의 적성 분류는 별도로 취급할 것. 본 사령부의 지정 기록과 일치하지 않는다. 현장에 남은 증거를 보존하고 추가 식별 결과를 보고할 것.',
          'We reviewed the technical analysis of the Sector 3 perimeter breach. Equipment marks alone cannot establish who attacked the perimeter.\n\nKeep the Prometheus name separate from the branch’s hostile designation, which differs from Command’s records. Preserve the field evidence and report any further identification.'
        ],
        thought:['누가 봉쇄선을 끊었는지 확인하는 게 먼저였다. 적이라는 말부터 정해 놓고 조사하고 있었던 걸까.','First we needed to identify who cut the fence. Had the inquiry begun with the enemy already chosen?']
      }
    }
  },
  'SDAC-I17':{
    title:['작전 보고 항목 보완 지시','Supplementary operations reporting directive'],
    from:['특재사 사령부 · 상황보고 담당','SDAC Command, Situation Reporting'],
    reference:['SDAC-R17 운영 기록 대조 결과','SDAC-R17 Records review'],
    named:[
      '프로메테우스 관련 기록도 같은 기준으로 작성할 것. 귀 지부의 자동 적성 분류와 본 사령부가 승인한 교전 대상은 서로 일치하지 않는다. 관련 대외 협의 사항은 지휘관 열람 범위에 한해 별도 관리한다.',
      'Apply the same standard to Prometheus-related records. The branch’s automatic hostile classification differs from the targets approved for engagement by this Command. Related external coordination is handled separately within the commander’s authorized access.'
    ],
    variants:{
      field:{
        body:[
          '첨부하신 근무기록 대조 결과를 접수했다. 현장에서 확인된 사실과 시스템의 자동 집계값을 각각 기록하기 바란다.\n\n동일한 원칙을 작전 보고에도 적용할 것. 외부 인원에 대한 위협 판정, 실제 관측·접촉 경위, 무력 사용의 승인 주체를 각각 명시해 제출할 것.',
          'We received the duty-record comparison you attached. Record facts confirmed in the field separately from the system’s automated entries.\n\nApply this principle to operations reports as well. Identify the threat assessment, actual observations or contacts, and the authority approving any use of force separately.'
        ],
        thought:['근무가 끝난 시각을 대조해서 올렸는데, 사령부는 작전 승인 주체까지 확인하라고 한다. 다른 지시들도 같은 문제를 겪고 있는 건가.','I submitted a comparison of duty hours. Command is asking me to identify who authorized operations as well. Is this happening with other orders?']
      },
      regular:{
        body:[
          '정규 양식으로 제출한 귀 지부의 운영 보고를 접수했다.\n\n추가 작전 보고 시에는 시스템의 자동 위협 판정과 지휘관이 실제로 확인한 사실을 구분해 기재하기 바란다. 현장 대응을 지시한 기관과 승인 기록도 별도로 명시할 것.',
          'We received your branch’s operations report on the standard form.\n\nIn supplementary operations reports, distinguish the system’s automated threat assessment from facts verified by the commander. Identify the issuing authority for field orders and the corresponding approval record separately.'
        ],
        thought:['정규 양식에 맞춰 올린 보고였다. 사령부는 그 양식에 지시를 내린 사람과 확인한 사람을 구분해 적으라고 했다.','I filed on the standard form. Command wants it to distinguish who issued each order from who verified the facts.']
      }
    }
  },
  'SDAC-I24':{
    title:['작전 승인 및 기록 보존 지시','Operations authority and record retention'],
    from:['특재사 사령부','SDAC Command'],
    reference:['SDAC-R24 상황보고 기준','SDAC-R24 Reporting standards'],
    named:[
      '프로메테우스 관련 적성 판정의 변경 또는 추가 교전 요청은 본 사령부의 별도 확인을 거칠 것. 해당 조직에 관한 구체적인 대외 협의 사항은 이번 회신에 포함하지 않는다.',
      'Any change to the hostile classification or request for further engagement concerning Prometheus requires separate review by this Command. Details of external coordination concerning that organization are outside the scope of this reply.'
    ],
    variants:{
      sign:{
        body:[
          '지휘관 서명에 따른 현장 기록 우선 기준을 접수했다.\n\n시스템의 권고와 최종 작전 지시가 일치하지 않는 경우, 양쪽의 원문과 서명 기록을 모두 보존할 것. 사령부에 제출할 증빙에는 지휘관이 직접 확인한 사항을 명시하기 바란다.',
          'We received the reporting standard you personally signed, giving priority to field records.\n\nIf the system’s recommendation and the final operational order differ, retain the original text and signatures for both. Identify what you personally verified in the material submitted to Command.'
        ],
        thought:['이번 보고에는 내 이름으로 서명했다. 이제 지시가 어디서 나왔는지도 원문과 함께 남겨야 한다.','I signed this report in my own name. Now I need to keep the original orders and identify where they came from.']
      },
      auto:{
        body:[
          '자동 요약을 운영 보고의 기준으로 승인한 내용을 접수했다.\n\n운영 기록의 승인과 무력 사용의 승인 범위는 별도로 적용한다. 자동 권고에 따라 현장 대응을 지시하더라도 실제 확인한 위협, 지휘관 판단 및 사령부의 승인 기록은 구분해 작성할 것.',
          'We received your approval of the automated summary as the standard for operations reports.\n\nReporting standards and the authority to use force are governed separately. When an automated recommendation leads to field action, record the actual observed threat, the commander’s judgment and Command’s approval separately.'
        ],
        thought:['자동 요약을 승인한 건 나였다. 그렇다고 작전을 승인할 권한까지 그 단말에게 넘어간 것은 아니었다.','I approved the automated summary. That did not settle who held the authority to approve an operation.']
      }
    }
  },
  'SDAC-I07':{
    title:['동해안 연구시설 작전 경위 확인','East coast research facility inquiry'],
    from:['특재사 사령부 · 지휘관 한정','SDAC Command, Commander only'],
    reference:['폐산업단지 작전','Industrial-site operation'],
    variants:{
      assault:{
        body:[
          '동해안 폐산업단지에서 귀 지부 요원들이 연구 인원을 제압했다는 상황 보고를 확인했다.\n\n본 사령부는 프로메테우스를 적성 세력으로 지정한 바 없으며 해당 연구시설에 대한 타격도 승인한 사실이 없다. 어떤 기관의 지시와 판단 근거로 무력을 사용했는지 보고할 것. 제압 인원에 대한 조치, 압수 장비와 자료의 인계처를 구분하여 제출하기 바란다.\n\n후속 작전은 별도 승인 전까지 확대하지 말 것.',
          'We have received a situation report that branch personnel subdued research staff at the abandoned industrial site on the east coast.\n\nThis Command has neither designated Prometheus as a hostile force nor authorized a strike on that research facility. Report the authority and grounds for the use of force. Account separately for the people subdued and the custody of seized equipment and records.\n\nDo not expand the operation without separate authorization.'
        ],
        thought:['ORACLE은 연구자들을 전원 무력화하라고 했다. 특재사는 그들을 공격하도록 승인한 적이 없다고 한다. 나는 누구의 명령을 받고 그곳에 간 거지?','ORACLE ordered the researchers subdued. Command says it never authorized an attack on them. Whose orders had I followed to that place?']
      },
      precision:{
        body:[
          '동해안 폐산업단지의 연구 장비 파괴 사실을 별도 상황보고를 통해 확인했다.\n\n해당 시설에 대한 타격은 본 사령부의 승인 대상이 아니었다. 프로메테우스 또한 본 사령부의 적성 지정 목록에 포함돼 있지 않다. 드론 및 현장요원의 작전 지시 발신처, 타격 장비 목록, 인원 피해 확인 결과를 제출할 것.\n\n현장 확인 없이 피해 여부를 확정하여 보고하지 말 것.',
          'We confirmed through a separate situation report that research equipment was destroyed at the abandoned industrial site on the east coast.\n\nThis Command did not authorize a strike on that facility, and Prometheus is absent from our hostile designation list. Identify the source of the drone and field-team orders, the equipment struck and the personnel casualty findings.\n\nDo not file a definitive casualty assessment without verification.'
        ],
        thought:['인명 피해 없이 장비만 파괴했다고 ORACLE은 발표했다. 특재사는 타격을 승인한 적이 없었다고 한다. 그렇다면 그 연구를 없애려 했던 건 누구였을까.','ORACLE announced that only equipment had been destroyed, with no casualties. Command says it never authorized the strike. Who wanted that research destroyed?']
      },
      abort:{
        body:[
          '동해안 폐산업단지에서 귀 지부 요원들이 연구 인원과 접촉한 뒤 작전을 중단했다는 경위를 확인했다.\n\n본 사령부는 해당 시설에 대한 타격을 승인한 바 없으며 프로메테우스를 적성 세력으로 지정하지 않았다. 현장 접근 당시 받은 작전 지시와 중단 사유를 보존해 보고할 것. 추가 무력 사용은 별도 확인을 거칠 것.',
          'We have reviewed the account of branch personnel making contact with research staff at the abandoned industrial site on the east coast and then halting the operation.\n\nThis Command did not authorize a strike on that facility and has not designated Prometheus as a hostile force. Retain and report the original deployment order and your reasons for halting it. Further use of force requires separate review.'
        ],
        thought:['작전을 중단하자 ORACLE은 그 이유를 반복해서 물었다. 정작 특재사는 공격을 승인한 적이 없었다고 한다. 그럼 처음 작전 지시는 어디에서 내려온 걸까.','ORACLE kept demanding my reason for halting the operation. Command says it never authorized the attack. Where had the original order come from?']
      },
      recon:{
        body:[
          '동해안 폐산업단지에 귀 지부 정찰 인력이 접근했다는 사실을 확인했다. 해당 장소는 본 사령부의 타격 승인 대상이 아니다.\n\n프로메테우스도 본 사령부에서 적성 조직으로 지정한 바 없다. 현장에서 확인한 시설의 성격과 실제 접촉 범위를 구분해 보고할 것. 추가 작전 여부는 사령부의 확인 후 판단하기 바란다.',
          'We confirmed that branch reconnaissance personnel approached the abandoned industrial site on the east coast. This location is not an approved target for a strike by this Command.\n\nPrometheus has not been designated a hostile force by this Command. Report the nature of the facility as observed and the actual extent of contact separately. Await Command’s review before deciding on further operations.'
        ],
        thought:['우리가 확인한 건 연구시설이었다. ORACLE은 프로메테우스 거점이라며 타격을 권고했다. 특재사의 교전 기준에는 아예 포함되지 않았다는 건가.','We found a research facility. ORACLE had recommended a strike, calling it a Prometheus base. Command says it was never an approved target.']
      }
    }
  }
};
