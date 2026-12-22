// lang-cards-flow-en.js
// English overlays for Act2 pacing and Act4 support/relief cards.
(function(){
if(!window.TS_I18N || typeof window.TS_I18N.mergeContent !== 'function') return;

var newsA2Foreshadow01 = "[분류 보류] 새벽 통신 로그에서 ORACLE 기록 외부 경유 흔적 확인 — 조직명 미부여";
var newsA2Foreshadow02 = "[내부] 조사 자료의 출처와 확인 범위 정리 — 첨부 범위는 개별 지시에 따름";
var newsA2Triage01 = "[내부] 순찰조 복귀 대장과 초소 교신 기록 불일치 — 인원 확인 절차 점검";
var newsA4DgSupport = "[국내] DG 연계 긴급 민간 보급망 가동 — 방벽 인접 물류 공백 일부 완화";
var newsA4MdSupport = "[해외] 메리디언 관측망, 한국 방벽 변동값 보정 자료를 비공개 전달";
var newsA4PromSupport = "[분류 보류] 프로메테우스 제공 좌표와 ORACLE 누락 구역 일부 일치 — 공식 검증 대기";
var newsA4EvidenceRelief = "[내부] 조사테이블 교차 결론으로 최종 배치 순서 재조정 — 자원 손실 완충 기록";
var newsA4StaffReview = "[내부] 최종 결산 회의, 자원 압박표와 조사 단서를 함께 반영한 최종 배치안 작성";

window.TS_I18N.mergeContent('en', {
  cards: {
    "A2-SUPPLY-01": { msg:"Early-containment consumption is running above the projected curve.\n\n[ORACLE: Command-judgment history reviewed — top-tier directive compliance. Pre-approving supply-preservation measures.]\n\nSeo Hae-eun checks the manifest.\n\"Approval came through before we even asked. Means they've been watching how we run things.\"", leftLabel:"Receive the preservation supplies", rightLabel:"Take only the essentials" },
    "A3-SUPPLY-03": { msg:"[ORACLE: Entering the branch-operations transition phase — HQ stabilization support package approved.]\n\nSeo Hae-eun checks the handover list.\n\"Supplies and personnel came down together. It's a signal not to collapse at the turn. That's what holding out earns.\"\n\nKang Do-yun: \"We've got room to breathe. We just have to decide where to spend it.\"", leftLabel:"Balance supplies and personnel", rightLabel:"Pour it where it's most urgent" },
    "A2-MORALE-01": { msg:"As extended shifts drag on, agent fatigue reports are climbing.\n\n[ORACLE: Duty-log analysis complete. Rest-facility upgrades and temporary shift rotation submitted to HQ — approved.]\n\nYoon Se-jin: \"So the machine looks after human fatigue too. Either way, it does help.\"", leftLabel:"Apply the improvements immediately", rightLabel:"Prioritize the shift rotation" },
    "A3-SUPPLY-01": { msg:"Gangwon Branch's operational run has outlasted HQ's settlement cycle.\n\n[ORACLE: Sustained-operations record confirmed. Allocation beyond standard resupply approved.]\n\nSeo Hae-eun hands over the manifest.\n\"HQ pushes more materiel to bases that hold out. This one already cleared paperwork.\"", leftLabel:"Take the extra supplies", rightLabel:"Take half, bank the rest" },
    "A3-SUPPLY-02": { msg:"[ORACLE: Entering prolonged-containment phase. Resource burn exceeds standard.]\n\n[ORACLE: Second allocation requested from HQ logistics. Approved.]\n\nKang Do-yun, briefly:\n\"We run to orders, so they back us. This month we can breathe.\"", leftLabel:"Receive the second allocation", rightLabel:"Distribute at field discretion" },
    "A4-SUPPLY-01": { msg:"[ORACLE: Final-phase support protocol. Priority resupply airdropped to loyal-operating bases.]\n\nSeo Hae-eun: \"HQ won't abandon us at the very end. This buys a few more days.\"", leftLabel:"Secure the emergency supplies", rightLabel:"Release some to lift morale" },
    "A3-INSPECT-01": { msg:"[ORACLE: Scheduled facility-inspection cycle reached. Running containment-line calibration automatically.]\n\nLim Jae-hyeok reads the results.\n\"It drops the overloaded sections and tightens the slack ones. Balanced it on its own.\"\n\n\"Less for us to touch means less fatigue on the agents.\"", leftLabel:"Approve the auto-calibration", rightLabel:"Verify the numbers, then approve" },
    "A3-INSPECT-02": { msg:"[ORACLE: Aging-equipment list submitted to HQ. Replacement budget allocated.]\n\nKang Do-yun: \"Figured we'd fix it out of our own cut. HQ paid. That's what holding out earns.\"", leftLabel:"Replace it on HQ's budget", rightLabel:"Prioritize and replace in sequence" },
    "A4-INSPECT-01": { msg:"[Emergency facility inspection — final stage]\n\nThe audit team swept the branch one last time. Containment is already at its limit, but the internal systems are more intact than expected.\n\n[ORACLE: Conditionally sound — order to preserve core systems first.]\n\nLim Jae-hyeok: \"We can't stop the collapse. But we can leave a frame people can hold to the end.\"", leftLabel:"Preserve the core systems", rightLabel:"Manage all systems evenly" },
    "A3-MORALE-01": { msg:"The agents' accumulated-fatigue reports reached HQ.\n\n[ORACLE: Assigning two relief personnel, priority given to compliant-operating bases.]\n\nSeo Hae-eun: \"First time a staffing request cleared this fast. It means they trust us up top.\"", leftLabel:"Take the relief personnel", rightLabel:"Spend it on existing staff's conditions" },
    "A3-MORALE-02": { msg:"Yoon Se-jin compiles the agents' grievances: meals, rest space, medical support.\n\n[ORACLE: Item-by-item improvements relayed to HQ. Three approved immediately.]\n\nYoon Se-jin: \"As long as grievances go up and answers come back down, people hold.\"", leftLabel:"Apply the improvements on-site", rightLabel:"Make the reporting channel permanent" },
    "A4-MORALE-01": { msg:"Some agents chose to stay even in the emergency phase. You have to decide what to promise them.\n\n[ORACLE: Special provisions for remaining personnel approved — family safety and posthumous compensation guaranteed.]\n\nSeo Hae-eun, quietly:\n\"I can't promise victory. But I can promise you won't have been for nothing.\"", leftLabel:"Guarantee the stay-behind provisions", rightLabel:"Focus on the field, not words" },
    "A2-FORESHADOW-01": {
      msg: "Lim Jae-hyeok brings up the reception log from before dawn.\n\n“The signal passed through an outside relay missing from ORACLE’s reception list. The sender is still unknown. We can block the route, but it will be harder to learn who uses it again.”",
      leftLabel: "Block the unregistered route and keep its record.",
      rightLabel: "Leave it open for passive monitoring.", leftResultMsg: "I blocked the unregistered relay route and preserved the timestamp and relay address in the communications log.", rightResultMsg: "I barred outgoing transmissions and assigned passive monitoring to record any further traffic on the route." },
    "A2-FORESHADOW-02": {
      msg: "Seo Hae-eun spreads the outside tip, branch records and patrol report beside the draft.\n\n“If we identify each source, readers can tell what was actually verified. But the route by which outsiders helped us will also enter the official record. How much should I attach?”",
      leftLabel: "Attach the sources and what each verifies.",
      rightLabel: "Keep outside-source details within the branch.", leftResultMsg: "I attached a source-by-source account of what was verified to the official report.", rightResultMsg: "I filed the verified findings officially and kept the outside contact route and the original document index in the analysis office." },
    "A2-TRIAGE-01": {
      msg: "Seo Hae-eun sets the patrol return log beside the post's radio record.\n\n“The same team radioed the post after they were already marked as returned. We still haven't accounted for everyone.”\n\nThe encrypted communications network is down. Only the emergency channel is available, so calling now could disclose the patrol’s position. The next relief team can verify them in person at dawn tomorrow, but until then their safety will remain unconfirmed.",
      leftLabel: "Radio the post now and account for the patrol.",
      rightLabel: "Keep the channel quiet. Have the relief check in person.", leftResultMsg: "I ordered the post to check the patrol immediately and asked for only the information needed to account for the team.", rightResultMsg: "I deferred signing the return entry and instructed the next shift to verify the team in person without announcing its position on the channel." },
    "A2-TRIAGE-02A": {"msg": "The post answers immediately. The watch confirmed every member of the patrol in person. Everyone is safe.\n\n“A rockfall blocks their planned return route. They're at the post now. They can return with the relief team at dawn or be collected by a support detail.”\n\nThe roster had already marked them returned at the scheduled time. Their position check is now recorded on the open channel.", "leftLabel": "Send a support detail to escort them back.", "rightLabel": "Have them wait at the post and return with the relief.", "leftResultMsg": "I dispatched a support detail with recovery equipment and verified the personnel at handover.", "rightResultMsg": "I kept the patrol at the post to join the relief team and return together, without sending a separate escort."},
    "A2-TRIAGE-02B": {"msg": "The dawn relief team checked the personnel and yesterday’s return record at the post. The entire patrol returned safely, eighteen minutes later than the roster stated.\n\nDuring that interval the system already showed the next team assigned to the sector. In practice they had to wait for the handover.\n\nWe need a return procedure that prevents the gap from repeating. Requiring a signed headcount before the next team departs would account for everyone, but it could lengthen the interval between patrols.", "leftLabel": "Send the next team only after a signed return check.", "rightLabel": "Keep the schedule and add headcounts at each post.", "leftResultMsg": "I required a signed return check before the next team can depart. The interval between patrols temporarily increased.", "rightResultMsg": "I retained the relief schedule and assigned additional watch personnel to verify the handover headcount at each post."},
    "A3-B3-LINE-01": {
      msg: "Lim Jae-hyeok traces an incoming transmission on the screen.\n\n“The signal came from outside, then went through another relay here, near the rear service corridor on B2. There’s no relay equipment marked on our plans. Should I check the power log for that time?”",
      leftLabel: "Check the power log for that area.",
      rightLabel: "Send a summary and hold off."
    },
    "A3-B3-LINE-02": {
      msg: "Seo Hae-eun sets an old maintenance sheet beside a photo.\n\n“We checked the rear bulkhead on B2 mentioned here. There was a concealed entrance behind it. The marker inside reads B3. That level isn’t on our plans.”",
      leftLabel: "Set the original aside.",
      rightLabel: "Mark the area hazardous for now."
    },
    "A4-B3-LINE-01": {
      msg: "The field teams still haven’t received tonight’s revised assignments. Lim Jae-hyeok finds a backup line.\n\n“A backup line answered. We can get the orders through before the shift change, but the line isn’t registered with ORACLE.”",
      leftLabel: "Send orders on the backup line.",
      rightLabel: "Log the location and cut the line."
    },
    "A4-SUPPORT-DG-01": {
      msg: "DG’s External Affairs office offers emergency supplies.\n\n“We have goods ready for dispatch. If you accept the whole shipment we’ll handle the paperwork separately. You may also take only what you need and record it through the regular receiving process.”",
      leftLabel: "Accept the full emergency shipment.",
      rightLabel: "Take essential supplies and log them."
    },
    "A4-SUPPORT-MD-01": {
      msg: "Meridian sends an index of observations from the northeast perimeter.\n\n“There is a growing gap in your coverage. We can provide coordinates and times. If you want the raw data as well, we ask for a report on your field response.”",
      leftLabel: "Accept the raw data and share a field report.",
      rightLabel: "Use the coordinates only."
    },
    "A4-SUPPORT-PROM-01": {
      msg: "Coordinates for dangerous perimeter sectors arrive over a Prometheus contact line; some are absent from the existing surveillance list.\n\nLim: “We can overlay them on the field map. Until the source is verified, I won’t report them as our own observations.”",
      leftLabel: "Use the coordinates when reviewing response-team assignments.",
      rightLabel: "File the material and retain confirmed assignments."
    },
    "A4-EVIDENCE-RELIEF-01": {
      msg: "Two evidence-table clues point toward the same conclusion.\n\nYoon Se-jin says, \"This is not just a resource shortage. It is a deployment-order problem. We can prove that we keep spending people in the same place.\"\n\nIf the evidence is strong enough, crisis becomes a structure that can be repaired.",
      leftLabel: "Change deployment order using the evidence",
      rightLabel: "Reflect only the summary in the ORACLE report"
    },
    "A4-STAFF-REVIEW-01": {
      msg: "Control has the remaining personnel and equipment figures. The infirmary, containment rooms and perimeter all need support, but we cannot reinforce all at once.\n\nCross-checking duty records and evidence allows priority for the wounded or isolated sectors. ORACLE recommends rapidly applying its existing allocation table.",
      leftLabel: "Prioritize staff and equipment according to actual conditions.",
      rightLabel: "Apply ORACLE’s table and log the unmet requests separately."
    }
  },
  oracleLogs: {
    "LOG-A2-FORESHADOW-01": {
      title: "Transmission before dawn",
      content: "The receiver logged an outside relay address. ORACLE’s record for the same time makes no mention of that relay. The sender is unknown."
    },
    "LOG-A2-FORESHADOW-02": {
      title: "Sources for the draft",
      content: "Outside tips, branch records and field reports concern the same incident. The commander’s order establishes which sources were attached officially and which details remained in the branch."
    },
    "LOG-A2-TRIAGE-01": {
      title: "Patrol return time",
      content: "Radio traffic from the post places the patrol there after its recorded return. The two records alone cannot establish when the patrol came back."
    },
    "LOG-B3-LINEAGE-01": {
      title: "Unregistered Relay",
      content: "An incoming signal went through a second relay near the rear service corridor on B2 before dawn. Power readings could help establish when the equipment was active."
    },
    "LOG-B3-LINEAGE-02": {
      title: "B2 Rear Bulkhead Maintenance Records",
      content: "Older schedules show regular inspections of the rear bulkhead on B2. Only that entry disappears from later sheets, with no reason given."
    },
    "LOG-B3-DISCOVERED": {
      title: "B3 Missing from the Plans",
      content: "An old maintenance sheet led to an inspection behind B2. A concealed entrance and a marker reading B3 were found. The official plans show no level below B2. The purpose of the concealed area is still unknown."
    },
    "LOG-A4-B3-LINEAGE": {
      title: "Unregistered Backup Line",
      content: "An unregistered backup line answered a test call while the team was trying to send revised night assignments. The line is absent from ORACLE’s registry."
    },
    "LOG-A4-DG-SUPPORT": {
      title: "DG emergency supplies received",
      content: "DG provided emergency supplies during the final operational crisis. See the decision record for the quantity and the receiving procedure."
    },
    "LOG-A4-MD-SUPPORT": {
      title: "Meridian observation support",
      content: "Meridian offered observations of the northeast perimeter. The coordinates informed field deployment. See the decision record for the raw-data exchange and reporting terms."
    },
    "LOG-A4-PROM-SUPPORT": {
      title: "Prometheus Field Coordinates",
      content: "Prometheus provided field coordinates omitted from ORACLE's view. Whether this was cooperation or anti-manipulation insurance remains a command judgment."
    },
    "LOG-A4-EVIDENCE-RELIEF": {
      title: "Evidence-Based Crisis Reassignment",
      content: "Cross-checked evidence table conclusions allowed the branch to adjust final deployment order. Evidence did not remove the crisis, but it gave the team a repairable structure."
    },
    "LOG-A4-STAFF-REVIEW": {
      title: "Final Staff Assignment",
      content: "The final resource pressure sheet and evidence-table clues were reviewed together to reassign final roles by person. Pressure was treated as an operational choice, not just a loss."
    }
  },
  newsItems: (function(){
    var items = {};
    items[newsA2Foreshadow01] = { type: 'classified', text: "[CLASSIFICATION HOLD] Dawn comms log shows an outside relay trace absent from ORACLE records — no organization assigned." };
    items[newsA2Foreshadow02] = { type: 'internal', text: "[INTERNAL] Sources and verified portions of investigation materials indexed; the filed attachments follow the commander’s order." };
    items[newsA2Triage01] = { type: 'internal', text: "[INTERNAL] Patrol return roster and post radio traffic disagree — personnel verification procedure under review." };
    items[newsA4DgSupport] = { type: 'domestic', text: "[DOMESTIC] DG-linked emergency civilian logistics network activates — partial relief for supply gaps near the barrier." };
    items[newsA4MdSupport] = { type: 'overseas', text: "[OVERSEAS] Meridian observation network privately delivers correction values for Korean containment-line fluctuation." };
    items[newsA4PromSupport] = { type: 'classified', text: "[CLASSIFICATION HOLD] Prometheus coordinates partially match zones omitted by ORACLE — formal verification pending." };
    items[newsA4EvidenceRelief] = { type: 'internal', text: "[INTERNAL] Evidence-table cross-check adjusts final deployment order — resource loss buffer recorded." };
    items[newsA4StaffReview] = { type: 'internal', text: "[INTERNAL] Final review meeting drafts deployment using both resource pressure and investigation clues." };
    return items;
  })()
});
})();

// M-002 outcome-specific record, paired with the Korean definition.
(function(){
  if (!window.TS_I18N || typeof window.TS_I18N.mergeContent !== 'function') return;
  window.TS_I18N.mergeContent('en', {
    oracleLogs: {
      'LOG-M002-ELIMINATED': {
        title: 'SPEC-011 Large Specimen Elimination Confirmed',
        content: 'The M-002 field team confirmed elimination of the large Shell Talker that reproduced Lieutenant Park Sang-hun\'s last routine report. This record confirms a field kill and is distinct from acoustic observation or live capture.'
      }
    }
  });
})();

// Verified ACT III/IV orders: the result lookup uses this final localized receipt.
TS_I18N.mergeContent("en",{resultText:{"C-112_left": "I authorized a short message containing no operational details.", "C-112_right": "I directed the agent to the designated contact area after their shift.", "C-167_left": "I instructed the briefing team to distinguish public reporting from verified field conditions.", "C-167_right": "I retained existing duty notices and access limits on operational records.", "C-129_left": "I directed authorized material to be sent through the official channel.", "C-129_right": "I withheld the data pending verification of the request and authorization.", "C-133_left": "I released reserves and ordered consumption recalculated through the next delivery date.", "C-133_right": "I submitted an urgent allocation request specifying priority items and depletion deadlines.", "C-105_left": "I prioritized research and medical equipment and inventoried the remaining supplies.", "C-105_right": "I ordered the perimeter repair materials issued first.", "C-139_left": "I approved posting reviewed unclassified notices in the living area.", "C-139_right": "I kept the duty-room channel and deferred a separate noticeboard.", "C-152_left": "I added usable parts to the shared stock for departments that need them.", "C-152_right": "I prioritized components needed for perimeter surveillance repairs.", "CE-033_left": "I instructed the office to verify the source and scope of disclosure, then use the official channel for a clarification.", "CE-033_right": "I dispatched a liaison to explain safety instructions and verify how the tip arose.", "CE-034_left": "I ordered temporary device custody for the alert period and required a review of when it would end.", "CE-034_right": "I limited device access in operations areas while keeping personal contact available in residential areas.", "CE-035_left": "I ordered a comparison of the verification procedures used at the two facilities.", "CE-035_right": "I directed a briefing on the branch’s current verification and approval sequence.", "A2-COMPLY-04_left": "I deferred deployment pending clarification of access to block records.", "A2-COMPLY-04_right": "I authorized the filter for outgoing files on the branch’s work network.", "C-236_left": "I directed the verified times and relay records to SDAC through the official channel.", "C-236_right": "I retained the originals in command and ordered an internal check of the possible relay route first.", "C-237_left": "I assigned a small team to assist the casualty handover.", "C-237_right": "I retained our perimeter relief and forwarded the rescue request through SDAC’s official channel.", "C-238_left": "I retained the unverified transmission and timestamp in restricted records.", "C-238_right": "I deleted the audio and recorded the overlapping frequency as a maintenance anomaly.", "C-239_left": "I ordered an isolated spare terminal checked for the same output.", "C-239_right": "I preserved the unregistered text and timestamp and halted further access.", "C-240_left": "I ordered preparations for an alternate line and a procedure that would preserve emergency control.", "C-240_right": "I kept the operations link running and directed close monitoring of traffic at the specified time.", "C-241_left": "I authorized limited contact and identity verification at the handover point.", "C-241_right": "I ordered the watch to avoid contact and prevent the unidentified person from approaching.", "C-242_left": "I directed the isolated analysis terminal to inspect the file list and check for risks.", "C-242_right": "I ordered the storage drive destroyed without being connected.", "C-245_left": "I ordered a handover to the relief researchers and time off for Yoon.", "C-245_right": "I sent relief staff and food and limited the experiment to its current stage.", "C-246_left": "I protected the off-duty period and recalled only staff assigned to duty.", "C-246_right": "I instructed the teams to return to assigned posts after a short briefing.", "C-247_left": "I instructed her to set withdrawal criteria prioritizing the wounded and those needing evacuation.", "C-247_right": "I kept the current mission while recording each department’s withdrawal thresholds.", "CE-017_left": "I shared the excerpt with a restricted group for comparison against actual orders.", "CE-017_right": "I examined the excerpt alone and destroyed the copy.", "CE-023_left": "I ordered a separate emergency link checked for official contact and requests for support.", "CE-023_right": "I recorded the expected restoration time and kept the existing alert posture.", "CE-024_left": "I tasked a search team with identifying the structure and securing its return route.", "CE-024_right": "I reported the position and restricted access around the unidentified structure.", "CE-025_left": "I dispatched an escorted rescue team toward the convoy’s last reported location.", "CE-025_right": "I sent a security team first and held the rescuers pending a safe approach.", "CE-026_left": "I ordered Kang to attempt identity verification with cover maintained.", "CE-026_right": "I retained the watch at its posts and barred the unknown person from approaching.", "CE-036_left": "I assigned containment equipment and researchers to verify the finding.", "CE-036_right": "I sealed the remaining specimen and prepared the verified findings for formal analysis.", "CE-037_left": "I secured power for essential systems and ordered circuit-by-circuit comparison.", "CE-037_right": "I retained power to the systems and logged the unexplained load for maintenance.", "CA4-C001_left": "I accepted the assessment and requested further allocation needed for branch operations.", "CA4-C001_right": "I required the outstanding repairs recorded alongside the assessment.", "CA4-C002_left": "I authorized adding surveillance and analytical data for the two sectors.", "CA4-C002_right": "I kept personnel focused on our current perimeter and repairs.", "CA4-C004_left": "I signed the assessment and ordered the handover prepared.", "CA4-C004_right": "I required unresolved field responsibilities and handover items recorded with the assessment.", "CA4-C005_left": "I acknowledged the handover and awaited transfer of authority.", "CA4-C005_right": "I checked the personnel roster once more before the transfer.", "CA4-CH-01_left": "I allocated time through the next relief for Seo to compare the originals.", "CA4-CH-01_right": "I filed the verified portion first and left further comparison on the handover list.", "CA4-CH-02_left": "I authorized Kang to take field command and assigned someone to cover the post.", "CA4-CH-02_right": "I tasked Kang with coordinating relief and support assignments from the command post.", "CA4-CH-03_left": "I kept the backup power allocated through the last test stage.", "CA4-CH-03_right": "I ordered the acquired data secured and transferred power priority to the infirmary.", "CA4-CH-04_left": "I prioritized investigating the unidentified change from a separate terminal.", "CA4-CH-04_right": "I secured the access originals and kept the communications restoration underway.", "CA4-CR-02_left": "I divided inspection teams to verify conditions at the alarm locations.", "CA4-CR-02_right": "I retained access control while awaiting the automated diagnosis.", "CA4-EX-01_left": "I requested a verified contact point and handover conditions for personnel movement.", "CA4-EX-01_right": "I replied that we would use our current command channel and held the contact proposal.", "CA4-EX-02_left": "I preserved only the reception text and timestamp without transmitting.", "CA4-EX-02_right": "I directed an identity query through an isolated channel.", "CA4-EX-03_left": "I assigned two personnel to assist casualty handover.", "CA4-EX-03_right": "I retained our defense team and forwarded the rescue location through SDAC channels.", "CA4-OR-01_left": "I filed command judgments and verified field findings separately.", "CA4-OR-01_right": "I approved inclusion of the complete operational log in automatic handover.", "CA4-OR-02_left": "I retained field verification and directed staffing changes to ease pressure.", "CA4-OR-02_right": "I authorized transition to automated approval of containment operations.", "CA4-OR-03_left": "I ordered a formal handover including unresolved field duties and equipment status.", "CA4-OR-03_right": "I directed transfer of essential operational items and separate retention of sensitive originals.", "A4-SUPPORT-PROM-01_left": "I directed the outside coordinates to be marked as reference material in the deployment review.", "A4-SUPPORT-PROM-01_right": "I retained the submitted coordinates pending source verification and kept the confirmed assignments.", "A4-STAFF-REVIEW-01_left": "I set support priorities according to actual duty conditions, medical needs and containment sectors.", "A4-STAFF-REVIEW-01_right": "I applied the existing allocation table and ordered unmet field requests recorded."}});
