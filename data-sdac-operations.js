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
