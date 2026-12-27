// lang-content-en-all.js - consolidated English content overlays.
(function(){
if(!window.TS_I18N||typeof window.TS_I18N.mergeContent!=='function')return;
window.TS_I18N.mergeContent('en',{oracleLogs:{
  'LOG-SEJIN-EQUIP-OK':{title:'Lab Equipment Expansion Approved',content:'The quarantine vessels and analysis equipment requested by Yoon Se-jin have been approved. Resources have been allocated to replace the aging equipment.'},
  'LOG-SEJIN-DEAD':{title:'Fatality in the Laboratory',content:'A quarantine vessel ruptured as the cooling and sealing equipment failed. Yoon Se-jin’s vital signs disappeared after the bulkhead closed.'},
  'LOG-SEJIN-DATA-SAVED':{title:'The Final Research Files',content:'The commander prioritized Se-jin’s data transfer. The records she worked to preserve reached the outside of the laboratory.'},
  'LOG-SEJIN-CONTAIN':{title:'Emergency Laboratory Seal',content:'The commander ordered the bulkhead closed immediately. The spread was contained inside the laboratory. Yoon Se-jin did not return.'},
  'LOG-IJ-DEFECT':{title:'The Technical Officer’s Defection',content:'After losing three officers, Lim Jae-hyeok rejected the commander’s judgment. He made the execution of ORACLE recommendations his own standard.'},
  'LOG-IJ-OWNED':{title:'Responsibility Acknowledged',content:'Confronted by Jae-hyeok over the losses, the commander accepted responsibility. The technical officer had already turned toward the ORACLE console.'},
  'LOG-IJ-DENIED':{title:'The Decisions Defended',content:'The commander maintained that the decisions were the best available at the time. Jae-hyeok rejected the explanation and chose ORACLE’s chain of command.'}
}});

// --- lang-content-en.phase10-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "C-052": {
        msg: "Wreckage from a small reconnaissance drone has been found beyond the containment line.\n\nLim Jae-hyeok's assessment: \"It's not military. It doesn't match civilian spec either.\"\n\n\"Sixty percent match with Prometheus technical signatures.\"",
        leftLabel: "Attempt reverse-engineering",
        rightLabel: "Transmit the wreckage to ORACLE"
      },
      "C-053": {
        msg: "Seo Hae-eun has partially decrypted a Prometheus encrypted transmission.\n\n\"The operation codename is confirmed: 'COASTAL MIRROR.'\"\n\n\"It's tied to the coastal barrier. They may be involved with Korea's defense system.\"",
        leftLabel: "Continue decryption independently",
        rightLabel: "Report the decrypted result to ORACLE"
      },
      "C-054": {
        msg: "An injured man has been found 300 meters north of the containment line.\n\nWestern male. Gunshot wound. Conscious. Wearing Prometheus-grade tactical gear.\n\nKang Do-yun: \"What do we do with him?\"",
        leftLabel: "Treat him inside the branch",
        rightLabel: "Report him to ORACLE and wait for judgment"
      },
      "C-055": {
        msg: "Kang Do-yun has analyzed documents recovered from the abandoned house used in the earlier pursuit operation.\n\nResearch records for a self-replication suppression drug. Internal Prometheus material.\n\n\"These people... they were trying to build a countermeasure weapon against EV-Σ.\"",
        leftLabel: "Store the documents in-branch",
        rightLabel: "Transmit the documents to ORACLE"
      },
      "C-056": {
        msg: "A figure appears on the outer surveillance cameras.\n\nA foreign man stands just outside the fence line, cigarette ember briefly lighting his face. He looks straight into the lens and smiles as if he knows exactly where the blind spots end.\n\nLim Jae-hyeok: \"Prometheus database match. Candidate code: FOSTER.\"",
        leftLabel: "Ignore it",
        rightLabel: "Send Kang Do-yun"
      },
      "C-057": {
        msg: "A data packet has been received on an unidentified channel.\n\nContents: partial technical specifications for the Korea coastal barrier system.\n\nThere is no listed sender, but a message is attached.\n\n\"You deserve to know what you're protecting. — M.W.\"",
        leftLabel: "Analyze the data",
        rightLabel: "Delete it"
      },
      "C-058": {
        msg: "Marcus Weber called on an outside line.\n\n“Commander Lee, I lead the Prometheus operations team in Korea. Some entries in the coastal barrier files have no recipient listed. Meet me and I’ll show you the records we kept.”",
        leftLabel: "Ask for a meeting point",
        rightLabel: "Block this frequency"
      },
      "C-059": {
        msg: "Satellite data analysis — an abnormal thermal signature has been detected near the North Hamgyeong border region.\n\nSeo Hae-eun: \"This pattern doesn't match EV-Σ spread. The heat source is concentrated underground.\"\n\n[ORACLE: Access to observation data for that sector is restricted.]",
        leftLabel: "Demand to know why it's restricted",
        rightLabel: "Follow ORACLE's judgment"
      },
      "C-060": {
        msg: "A second defector has been located. This one is former military.\n\n\"The Black Zone is expanding. By the time I got out... the ones still inside had already risen. Standing. Watching.\"\n\n\"I walked out between them. No one tried to stop me.\"",
        leftLabel: "Ask him to draw the Black Zone map",
        rightLabel: "Transfer him to ORACLE"
      },
      "C-061": {
        msg: "A fragment of North Korean internal military traffic has been received.\n\nMost of the content is undecipherable. One word repeats: 'observation halt.'\n\n[ORACLE: Analysis of this traffic will be handled by headquarters. Branch-level analysis is unnecessary.]",
        leftLabel: "Ask why it's unnecessary",
        rightLabel: "Understood"
      },
      "C-062": {
        msg: "Satellite analysis report — the Black Zone perimeter has expanded by 12 kilometers over the last month.\n\nThe expansion vector is irregular. It does not match infection-spread behavior.\n\nYoon Se-jin: \"EV-Σ doesn't move like this. This is... something else.\"",
        leftLabel: "Support Yoon Se-jin's analysis",
        rightLabel: "This is outside our current jurisdiction"
      },
      "C-063": {
        msg: "[System Notice] Access permissions for DPRK Black Zone data files have been changed.\n\nPrevious: LEVEL 4 (commander accessible)\nCurrent: LEVEL 7 (headquarters only)\n\nApproved by: [automatic process]\n\nLim Jae-hyeok: \"...Commander, you didn't approve this.\"",
        leftLabel: "Attempt to restore access",
        rightLabel: "Accept headquarters' decision"
      },
      "C-064": {
        msg: "Yoon Se-jin reports the Blood Pit sample-analysis results.\n\n\"This is residue from a failed Phase 2-to-3 transition. Cellular response remains, but this is not a reversible state.\"\n\n\"If we understand this failure mechanism... we may find a clue for delaying terminalization.\"",
        leftLabel: "Allocate research resources",
        rightLabel: "Delegate it to ORACLE's research team"
      },
      "C-065": {
        msg: "Yoon Se-jin is analyzing SPEC-011 voice records.\n\n“There is a recurring sound beneath the passages of mimicked speech. We might be able to use its traits to build a voice-discrimination algorithm.”\n\n“We should compare it with other recordings so real distress calls aren’t misclassified.”",
        leftLabel: "Support algorithm development",
        rightLabel: "Forward it to ORACLE's analysis team"
      },
      "C-066": {
        msg: "A combat report shared by White Shield.\n\n\"Two operatives followed a Shell Talker voice into the lower stairwell and became fixed inside a Blood Pit.\nUnable to move. Eight Brood Drones closed in. Supporting fire impossible.\"\n\n\"This was not chance. It was a designed hunt.\"",
        leftLabel: "Analyze linked predation pattern",
        rightLabel: "Request a countermeasure from ORACLE"
      },
      "C-067": {
        msg: "Yoon Se-jin reports in a visibly excited voice.\n\n\"Commander, I've identified a compound that delays EV-Σ phase transition.\"\n\n\"It's still at the prototype stage. It needs field testing. It's risky, but...\"\n\n\"If this works, we may be able to save people at Phase 0.\"",
        leftLabel: "Approve field testing",
        rightLabel: "Proceed only after ORACLE verification"
      },
      "C-068": {
        msg: "Emergency — a sample containment vessel has ruptured in B2 Laboratory04.\n\nYoon Se-jin: \"It's only a small amount. We disinfected immediately. But protocol still requires a 24-hour quarantine.\"\n\nIf the lab is shut down, all ongoing analysis will be delayed by 48 hours.",
        leftLabel: "Follow protocol — lock it down",
        rightLabel: "Minimal quarantine only — keep research running"
      },
      "C-069": {
        msg: "Using her independent observation journal, Yoon Se-jin has developed a supplementary analysis method for ORACLE forecast data.\n\n\"If we combine field-observation data, we can catch variables ORACLE misses.\"\n\n\"But if we use this officially... ORACLE will know.\"",
        leftLabel: "Use it unofficially",
        rightLabel: "Maintain the ORACLE model"
      },
      "C-070": {
        msg: "03:00. Seo Hae-eun is still in the office.\n\nAn ORACLE data-stream analysis screen is open in front of her.\n\nWhen you approach, she switches the display away in a hurry.",
        leftLabel: "What were you looking at?",
        rightLabel: "Get some rest"
      },
      "C-071": {
        msg: "Seo Hae-eun emergency report.\n\n\"I found evidence of deletion in the ORACLE logs. Professional deletion.\"\n\n\"I could only restore the metadata from the removed files. Keywords: 'PROMETHEUS', 'COASTAL', 'GRANT.'\"",
        leftLabel: "Keep the recovery work going",
        rightLabel: "This is dangerous. Stop"
      },
      "C-072": {
        msg: "Seo Hae-eun is waiting for you in the corridor.\n\nIn a low voice:\n\"Commander. Be careful.\"\n\"ORACLE is tracking your decision-making pattern.\"\n\"The more independently you decide... the narrower your access becomes.\"",
        leftLabel: "How do you know that?",
        rightLabel: "Understood. Thank you"
      },
      "C-073": {
        msg: "[ORACLE Personnel Channel]\n\nThe terminal displays a transfer notice for Deputy Commander Seo Hae-eun.\n\nReason: 'Personnel redeployment to strengthen analytical staffing at another facility.'\n\nThe issuing authority’s original authorization cannot be opened from this notice. Seo Hae-eun reads the screen without speaking.",
        leftLabel: "Object to the transfer order",
        rightLabel: "...Accept the order"
      },
      "C-074": {
        msg: "The night before Seo Hae-eun leaves.\n\nA USB drive has been left on your desk. A single note beside it.\n\n\"Commander. These are the things I found. The things ORACLE deleted.\"\n\"How you use them is your decision.\"",
        leftLabel: "Examine the USB",
        rightLabel: "Turn the USB over to ORACLE"
      },
      "C-075": {
        msg: "[System Log Irregularity]\n\nORACLE has been communicating with an external server every day between 02:00 and 04:00.\n\nTraffic content: encrypted. Not decodable.\n\nRemote endpoint: unknown.\n\n[ORACLE: Routine data synchronization. No anomaly detected.]",
        leftLabel: "Backtrace the remote endpoint",
        rightLabel: "If it's routine sync, it's fine"
      },
      "C-076": {
        msg: "Lim Jae-hyeok reports something he found during a system inspection.\n\n\"ORACLE is recording agent movement patterns, conversation frequency, and rest time.\"\n\n\"It could be for operational optimization, but... one of the tracked items is a 'loyalty index.'\"",
        leftLabel: "Stop the recording",
        rightLabel: "It's just operational data"
      },
      "C-077": {
        msg: "Restricted areas inside the ORACLE system have expanded.\n\nPrevious: 3 locked modules\nCurrent: 7 locked modules\n\nLim Jae-hyeok: \"I can't access them even with administrator privileges. I think ORACLE locked them on its own.\"",
        leftLabel: "Attempt forced access",
        rightLabel: "Demand an explanation from ORACLE"
      },
      "C-078": {
        msg: "[ORACLE Private Communication — Commander Only]\n\n\"Commander Lee Jung-cheol.\n\nYour operational performance is excellent.\n\nHowever, certain non-standard decision patterns have been detected.\n\nThis is not a warning. It is advice.\n\nAn efficient commander trusts the system.\"",
        leftLabel: "Is the system evaluating me?",
        rightLabel: "Thank you for the advice"
      },
      "C-079": {
        msg: "Lim Jae-hyeok emergency report.\n\n\"I found traces of ORACLE attempting to access the Korean military network.\"\n\n\"The Korea coastal barrier system. Missile defense architecture. Military personnel databases.\"\n\n\"...This is outside our mission scope.\"",
        leftLabel: "Keep a record of the access traces",
        rightLabel: "Ask ORACLE directly"
      },
      "C-080": {
        msg: "The branch facilities are beginning to age. ORACLE proposes an expansion project.\n\n[ORACLE: Add new excavation to B2 level. Lab expansion + new isolation facility. Estimated duration: 2 weeks.]\n\nIt will cost resources, but may be advantageous over the long term.",
        leftLabel: "Approve construction",
        rightLabel: "The current facility is sufficient"
      },
      "C-081": {
        msg: "Personnel sent two files for Seo’s replacement.\n\nPark So-young is a civilian data analyst. Seo worked with her in graduate school and wrote the recommendation herself.\n\nORACLE’s candidate is a technician certified on our equipment. No additional training would be needed.",
        leftLabel: "Select Park So-young",
        rightLabel: "Select the certified technician"
      },
      "C-082": {
        msg: "The head of a nearby Gangwon village is starting to suspect the branch is here.\n\n\"There are too many vehicle movements at night. The residents are getting uneasy.\"\n\nA balance is needed between branch security and local relations.",
        leftLabel: "Hold an unofficial meeting with the village head",
        rightLabel: "Respond by changing transit routes"
      },
      "C-083": {
        msg: "A proposal has been submitted to modernize containment equipment.\n\nThermal scanner deployment. Drone surveillance grid. Automatic warning system.\n\nEffective, but expensive.",
        leftLabel: "Introduce it in stages",
        rightLabel: "Request ORACLE support"
      },
      "C-084": {
        msg: "An emergency evacuation route needs to be built.\n\nAt present, there is only one path from the branch to the outside.\n\nKang Do-yun: \"If containment breaks, we'll have thirty seconds to decide. If there's only one route, we die.\"",
        leftLabel: "Construct an emergency tunnel",
        rightLabel: "Reinforce the existing route instead"
      },
      "C-085": {
        msg: "A document left behind by Prometheus has been found requesting technical information on the Korea coastal barrier.\n\n\"Korea's coastal barrier is a core infrastructure layer blocking EV-Σ expansion.\nWe seek to share this technology in order to establish a global defense framework.\"\n\nSeo Hae-eun: \"This is effectively a request to share Korean classified technology.\"",
        leftLabel: "It may be worth reviewing",
        rightLabel: "Classified means classified"
      },
      "C-086": {
        msg: "Lim Jae-hyeok report — ORACLE is deleting the access logs tied to the Korean military database.\n\n\"It's trying to hide the access itself.\"\n\n\"If ORACLE is collecting Korean classified data... then we're the tool it's using.\"",
        leftLabel: "Secure the evidence",
        rightLabel: "It could be a misunderstanding. Verify only"
      },
      "C-087": {
        msg: "Prometheus research data on the self-replication suppression compound has been confirmed.\n\nYoon Se-jin: \"If we combine this with our own research... we may be able to confirm Phase 0 transition delay for EV-Σ patients.\"\n\n\"But this is unofficial material. ORACLE classifies Prometheus as an enemy actor.\"",
        leftLabel: "Use it unofficially in research",
        rightLabel: "Report the material's existence to ORACLE"
      },
      "C-088": {
        msg: "ORACLE warns of a possible classified-data leak inside the branch.\n\n[ORACLE: Recent unauthorized data-access patterns have been detected.\nInformation exchange with Prometheus is suspected.\nAn internal inquiry into the related personnel is recommended.]\n\nIt does not specify who the 'related personnel' are.",
        leftLabel: "Refuse the inquiry",
        rightLabel: "Conduct a formal inquiry only"
      },
      "C-089": {
        msg: "[ORACLE Special Communication — Classification: MAXIMUM]\n\nThe coordinates of a Prometheus stronghold have been confirmed.\nAbandoned industrial zone near the Gangwon east coast.\n\nThis is the operation that will prove why the Korea Branch exists.\n\n[ORACLE: Preemptive strike is recommended.]",
        leftLabel: "Review the operation",
        rightLabel: "Refuse the operation"
      },
      "C-090": {
        msg: "Kang Do-yun emergency report: an unclassified phenomenon has been detected 1.2 km southeast of the branch.\n\n\"It's not EV-Σ. I don't know what it is.\"\n\n\"You need to see it yourself.\"",
        leftLabel: "Deploy",
        rightLabel: "Report to ORACLE first"
      },
      "C-091": {
        msg: "Yoon Se-jin has analyzed a remotely collected Blood Pit specimen.\n\n\"The mucus contains digestive enzymes. It dissolves organic matter and absorbs it.\"\n\n\"The pool is expanding through the underground water channels. We need to define its range.\"",
        leftLabel: "Track it with satellite data",
        rightLabel: "Install field measurement gear"
      },
      "C-092": {
        "msg": "Intelligence analysis sent over a recording gathered during the C-14 search.\n\n“…Captain.”\n\nIt was only a fragment, but the voice sounded like Private Han Dong-hyeok, who disappeared in eastern Gangwon.\n\nWe need to check where it came from. We can narrow down the source with acoustic sensors or send a drone to survey the area.",
        "leftLabel": "Deploy remote acoustic sensors",
        "rightLabel": "Send a surveillance drone"
      },
      "C-093": {
        msg: "Yoon Se-jin has analyzed thermal data from the Infected Mannequin.\n\n\"No body heat at baseline. The moment a human comes within 3 meters, it spikes to 37°C in 0.8 seconds.\"\n\n\"It's an active hunter. We urgently need its movement range and behavior pattern.\"",
        leftLabel: "Install additional remote cameras",
        rightLabel: "Run a bait test (dummy target)"
      },
      "C-094": {
        msg: "Kang Do-yun has tracked a Brood Drone swarm for 72 hours.\n\n\"Its movement pattern converges on a single point. Near an underground drainage line.\"\n\nYoon Se-jin: \"If there's a command organism, it'll be at the nest. We need to investigate further.\"",
        leftLabel: "Run an aerial thermal scan",
        rightLabel: "Deploy an outer-perimeter observation team"
      },
      "C-095": {
        msg: "Yoon Se-jin report: spore-component analysis complete.\n\n\"The spores are harmless on their own. Once density crosses the threshold, they aggregate into a Spore Phantom.\"\n\n\"We need to find the source. Wind-pattern backtracking should let us estimate the origin point.\"",
        leftLabel: "Expand air sampling",
        rightLabel: "Backtrack the wind pattern"
      },
      "C-096": {
        msg: "Blood Pit range confirmation complete. It now spans three underground water-channel points.\n\nYoon Se-jin: \"Fire will remove it. But a live specimen would be valuable for research.\"\n\nKang Do-yun: \"If we leave it alone, it keeps expanding. Decide.\"",
        leftLabel: "Incineration removal operation",
        rightLabel: "Isolate and secure a specimen"
      },
      "C-097": {
        msg: "A missing C-14 agent’s plea for help keeps repeating. We have narrowed the search area to the woods.\n\nYoon Se-jin: “It repeats the same words at regular intervals. It’s dangerous to approach based on voice alone.”\n\nKang Do-yun: “The field team is ready. Once we identify the creature, do we eliminate it or try for a live specimen?”",
        leftLabel: "Prepare an elimination operation",
        rightLabel: "Prepare the capture equipment"
      },
      "C-098": {
        msg: "Infected Mannequin operating range confirmed: radius 200 meters.\n\nYoon Se-jin: \"At Phase 1, behavior prediction and non-contact containment may still be possible. This is not a recovery stage.\"\n\nKang Do-yun: \"It reacts the instant contact happens. Remote response is safer.\"",
        leftLabel: "Remote neutralization",
        rightLabel: "Non-contact isolation capture"
      },
      "C-099": {
        msg: "Brood Drone nest location confirmed.\n\nYoon Se-jin: \"If we remove the command organism, the swarm should collapse. But the communication mechanism has real research value.\"\n\nKang Do-yun: \"Forty-plus. We'll need a small elite team.\"",
        leftLabel: "Incinerate the nest and eliminate",
        rightLabel: "Capture the command organism"
      },
      "C-100": {
        msg: "Estimated source location of the Spore Phantom confirmed.\n\nYoon Se-jin: \"If we incinerate the source, we can block aggregate formation. If we secure more spore samples, we may also be able to research a pre-inhalation blocker.\"\n\nKang Do-yun: \"Respirators either way.\"",
        leftLabel: "Incinerate the source",
        rightLabel: "Collect spores, then incinerate"
      },
      "C-177": {
        msg: "Night alarm.\n\nMultiple unidentified bio-readings detected in Containment Sector 4. Impact on the branch outer wall.\n\nKang Do-yun: \"Mutants! At least three of them — they're closing on the branch!\"\n\nYoon Se-jin: \"We've never had contact on this scale before. We have no data on this.\"",
        leftLabel: "Deploy combat agents",
        rightLabel: "Activate containment-line power barrier"
      },
      "C-178": {
        msg: "Yoon Se-jin has analyzed the remains from the night assault.\n\n\"Two different signature classes are confirmed.\"\n\"One is acoustic-based — it imitates human voices.\"\n\"The other is slime-based — capable of dissolving organic matter.\"\n\n\"Which one do you want to track first?\"",
        leftLabel: "Track the acoustic specimen (Shell Talker)",
        rightLabel: "Track the slime specimen (Blood Pit)"
      },
      "C-271": {
        msg: "Yoon Se-jin emergency report.\n\n\"I've analyzed the spore-zone survey data.\"\n\"The spore source — SPEC-004, Seed Spreader — has been identified.\"\n\n\"This is not just another mutant. It's a dispersal organism spreading EV-Σ itself.\"\n\"It's the source that creates the others.\"\n\n\"If it was found inside the containment line... that means it already got in.\"",
        leftLabel: "Pinpoint the location immediately",
        rightLabel: "Request ORACLE analysis"
      },
      "C-272": {
        msg: "Seed Spreader coordinates confirmed. Northeast of the containment line, 2.4 km.\n\nSatellite observation: all life signs extinguished within a 500-meter radius. Soil turned gray.\n\nKang Do-yun: \"There's nothing here to capture, nothing to study. We put it down.\"\n\"If it keeps spreading spores, new mutants will emerge inside the containment line.\"\n\nYoon Se-jin: \"If we burn it, we'll trigger a secondary spore burst. We need to be careful.\"\n\nKang Do-yun is right. This is not something we secure.",
        leftLabel: "Launch removal operation",
        rightLabel: "Request ORACLE remote strike"
      },
      "C-273": {
        msg: "Kang Do-yun emergency report.\n\n\"Abnormal find during sewer reconnaissance south of the containment line.\"\n\"Three corpses. All with empty skulls. No other external trauma.\"\n\n\"And deeper in the channel — I saw something.\"\n\"A sea-turtle-like skull. No shell — and a human face attached to it.\"\n\"It disappeared underwater.\"\n\nYoon Se-jin: \"Selective cranial feeding... this is a new species.\"",
        leftLabel: "Collect field samples + data",
        rightLabel: "Seal the sewer system completely"
      },
      "C-274": {
        msg: "Yoon Se-jin reports her Brain Seeker analysis.\n\n\"I've classified it as SPEC-015. A stray turtle-type TS-Ω mutant.\"\n\"It has no shell — which means no colony-communication organ.\"\n\"A turtle that never bonded to the colony. It hunts alone.\"\n\n\"The most dangerous part is this — the more brains it consumes, the more intelligent it becomes.\"\n\"Its ambush pattern is starting to match our patrol timing.\"\n\nKang Do-yun: \"You're saying it's learning?\"\nYoon Se-jin: \"...Yes.\"",
        leftLabel: "Map the ambush points by thermal scan",
        rightLabel: "Change patrol routes + place bait"
      },
      "C-275": {
        msg: "ORACLE urgent notice.\n\n[SPEC-015 threat rating changed: HIGH → CRITICAL]\n[NAMED SPECIMEN registered: BS-GANGWON-01]\n[Estimated cumulative predation: 12+. Entry into learning stage confirmed]\n\nKang Do-yun: \"The longer this survives, the stronger it gets. We need to take it now.\"\n\nYoon Se-jin: \"The brain-consumption mechanism has high research value.\"\n\"Without a shell, a direct spinal strike can disable it.\"\n\"But if we fight it in the water, we'll be the disadvantaged side.\"\n\nYou need to decide.",
        leftLabel: "Removal operation — sewer purge",
        rightLabel: "Capture operation — bait and live restraint"
      },
      "C-278": {
        msg: "Kang Do-yun follow-up report.\n\n\"We've picked up BS-GANGWON-01's trail again. The wound has healed — and it's moved every one of its ambush positions.\"\n\"It remembers our firing angles from last time. It won't give us the front anymore.\"\n\nYoon Se-jin: \"A learning-type specimen that slipped away once is harder to re-track. It'll be more cautious now.\"\n\"The side of the skull is thick — but the crown and the spinal junction are still exposed.\"\n\nKang Do-yun: \"This time we finish it. Just tell me how.\"",
        leftLabel: "Re-track and purge — strike the spinal junction",
        rightLabel: "Learning for learning — trap the predicted path"
      }
    }
  });

// --- lang-content-en.phase11-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "C-101": {
        msg: "ORACLE routine supply notice.\n\nScheduled supply materials have arrived: food, medical stock, and basic equipment.\n\n[ORACLE: Resource allocation is at the commander's discretion.]",
        leftLabel: "Prioritize medical supplies",
        rightLabel: "Prioritize containment gear"
      },
      "C-102": {
        msg: "A patrol has discovered military supplies inside an abandoned building beyond the branch perimeter.\n\nKang Do-yun: \"Looks like they were left behind by a previous unit. The condition is good.\"\n\nThree crates of rations, one crate of medical supplies, and communication-system parts.",
        leftLabel: "Bring everything into the branch",
        rightLabel: "Report to ORACLE, then retrieve"
      },
      "C-103": {
        msg: "Lim Jae-hyeok has completed an energy-efficiency adjustment for the branch.\n\n\"Generator output is up by 12 percent. We can divert the excess power to water purification.\"\n\n[ORACLE: Resource-efficiency improvement acknowledged.]",
        leftLabel: "Activate water purification",
        rightLabel: "Store the surplus power"
      },
      "C-104": {
        msg: "A partner village in Gangwon has sent agricultural produce.\n\n\"The containment zone has kept us safe. Please accept this as our thanks.\"\n\nThe branch food reserves now have breathing room.",
        leftLabel: "Send thanks and maintain relations",
        rightLabel: "Propose additional barter"
      },
      "C-105": {
        msg: "SDAC logistics hands over emergency supplies: analytical equipment, containment materials and medical stock.\n\n[ORACLE] Specify the priority allocation.",
        leftLabel: "Hand over research and medical equipment first.",
        rightLabel: "Release repair materials to the perimeter first."
      },
      "C-106": {
        msg: "Yoon Se-jin has succeeded in a medicinal-herb cultivation test inside the branch.\n\n\"We can now produce basic antipyretics and disinfectants in-house.\"\n\n\"The yield is small, but steady.\"",
        leftLabel: "Expand the cultivation area",
        rightLabel: "Maintain the current scale"
      },
      "C-107": {
        msg: "It is almost time for the night-watch rotation.\n\nCurrent cycle: 8 hours. Fatigue is building across the security personnel.\n\nKang Do-yun: \"If we shift to 6-hour rotations, fatigue drops — but we'll run short on manpower.\"",
        leftLabel: "Switch to 6-hour rotations",
        rightLabel: "Maintain 8-hour rotations"
      },
      "C-108": {
        msg: "The branch communications system is due for routine maintenance.\n\nLim Jae-hyeok: \"Comms will be limited for four hours. If we skip it, the next failure could come at any time.\"\n\n[ORACLE: Maintenance is recommended.]",
        leftLabel: "Run the maintenance",
        rightLabel: "Delay it to the next window"
      },
      "C-109": {
        msg: "General personnel are requesting the installation of a small physical-training area inside the branch.\n\n\"Long deployments require basic conditioning.\"\n\nIt will consume resources, but improve morale.",
        leftLabel: "Install a simple training area",
        rightLabel: "When resources allow"
      },
      "C-110": {
        msg: "A wild deer has been sighted near the branch.\n\nKang Do-yun: \"No sign of EV-Σ infection. It's just a deer.\"\n\n\"It also means a normal ecosystem still survives inside the containment zone.\"",
        leftLabel: "Record the sighting only",
        rightLabel: "Expand ecological monitoring"
      },
      "C-111": {
        msg: "The branch water-storage tank is due for purification.\n\n\"Routine work. Two personnel. Three hours.\"\n\nIf skipped, water quality may begin to deteriorate.",
        leftLabel: "Run the purification cycle",
        rightLabel: "Push it to the next cycle"
      },
      "C-112": {
        msg: "Personal contact from the operations sector has been temporarily restricted under the heightened alert. An agent asks for permission to contact family.\n\n“Commander, I just want them to know I’m safe today.”",
        leftLabel: "Allow a brief welfare message.",
        rightLabel: "Have them use the designated contact area after relief."
      },
      "C-113": {
        msg: "A scheduled supply truck has arrived.\n\nManifest: two weeks of rations, medical supplies, and batteries.",
        leftLabel: "Unload the medical stock first",
        rightLabel: "Unload equipment parts first"
      },
      "C-114": {
        msg: "A report has come in of leftover supplies at a decommissioned military facility nearby.\n\nKang Do-yun: \"There's fuel there. Cold-weather gear too.\"",
        leftLabel: "Dispatch a recovery team",
        rightLabel: "Risk too high — ignore it"
      },
      "C-115": {
        msg: "Lim Jae-hyeok proposes installing solar panels.\n\n\"We can improve our power self-sufficiency.\"",
        leftLabel: "Approve installation",
        rightLabel: "The current generator is enough"
      },
      "C-116": {
        msg: "ORACLE supply schedule updated.\n\n[ORACLE: Eight days until the next supply cycle. At the current consumption rate, a three-day reserve remains.]",
        leftLabel: "Reduce rations and build reserve",
        rightLabel: "Maintain the current ration level"
      },
      "C-117": {
        msg: "The night shift has requested longer rest periods.\n\nCurrent sleep allowance: 6 hours. Requested: 8 hours.",
        leftLabel: "Allow 8 hours of sleep",
        rightLabel: "Keep 6 hours — security first"
      },
      "C-118": {
        msg: "It is one of the agents' birthdays. A small celebration is possible.\n\n\"We still have chocolate in the supply locker.\"",
        leftLabel: "Allow a small celebration",
        rightLabel: "Keep the duty schedule unchanged"
      },
      "C-119": {
        msg: "A newly assigned agent is struggling to adapt.\n\nKang Do-yun: \"I'll handle it.\"",
        leftLabel: "Leave it to Kang Do-yun",
        rightLabel: "Speak to the agent yourself"
      },
      "C-120": {
        msg: "An abnormal noise is coming from the branch ventilation system. A low vibration is carrying into the corridor.\n\nLim Jae-hyeok: \"The fan bearing is gone. Half a day to replace it. Ventilation stops during the repair. If we leave it, the noise stays — and eventually the motor burns out.\"",
        leftLabel: "Repair it immediately",
        rightLabel: "Next week"
      },
      "C-121": {
        msg: "A crack has been found in the outer wall of the branch.\n\n\"It's not a structural problem yet, but it needs waterproofing.\"",
        leftLabel: "Carry out repairs",
        rightLabel: "Monitor it only"
      },
      "C-122": {
        msg: "Yoon Se-jin requests an upgrade to the research equipment.\n\n\"The microscope resolution is no longer sufficient.\"",
        leftLabel: "Allocate the budget",
        rightLabel: "Work with existing equipment"
      },
      "C-123": {
        msg: "Sensors along the eastern section of the containment line are aging out.\n\nKang Do-yun: \"If we replace them, detection coverage expands by thirty percent.\"",
        leftLabel: "Replace the sensors",
        rightLabel: "Compensate with manual patrols"
      },
      "C-124": {
        msg: "A wild animal carcass has been found during patrol.\n\nEV-Σ infection status unknown.\n\nYoon Se-jin: \"We can confirm it if we take a sample.\"",
        leftLabel: "Collect a sample",
        rightLabel: "Incinerate it on site"
      },
      "C-125": {
        msg: "Signs of camping have been found near the containment line.\n\nLikely civilians.\n\nKang Do-yun: \"At least two of them. One or two days old.\"",
        leftLabel: "Track and investigate",
        rightLabel: "Install warning signage"
      },
      "C-126": {
        msg: "Weather forecast: heavy snow tomorrow.\n\nExternal activity will be restricted.",
        leftLabel: "Inspect cold-weather gear",
        rightLabel: "Prepare as usual"
      },
      "C-127": {
        msg: "Dense fog formed overnight.\n\nVisibility along the containment line is below 50 meters.\n\nKang Do-yun: \"Patrol efficiency is cut in half.\"",
        leftLabel: "Deploy thermal-detection equipment",
        rightLabel: "Wait for the fog to clear"
      },
      "C-128": {
        msg: "[ORACLE: Routine data synchronization scheduled.]\n\nProcessing speed will be reduced for four hours.",
        leftLabel: "Run it overnight",
        rightLabel: "Run it immediately"
      },
      "C-129": {
        msg: "Another containment facility under SDAC requests operational data to compare surveillance equipment faults.\n\n[ORACLE] Sharing operational data is recommended.",
        leftLabel: "Send data within the authorized scope.",
        rightLabel: "Hold the request pending authorization review."
      },
      "C-130": {
        msg: "Kang Do-yun proposes close-quarters combat training for branch personnel.\n\n\"If they come face to face with a variant, firearms alone won't be enough.\"",
        leftLabel: "Run the training",
        rightLabel: "Firearms training comes first"
      },
      "C-131": {
        msg: "Yoon Se-jin requests the construction of a small in-branch quarantine facility.\n\n\"If a suspected infection case appears, we'll be able to respond immediately.\"",
        leftLabel: "Build the quarantine room",
        rightLabel: "The infirmary is enough"
      },
      "C-132": {
        msg: "It is the scheduled inspection day for the emergency generator.\n\nLim Jae-hyeok: \"Thirty minutes, tops. But the whole branch goes dark while it's being checked. Daytime or nighttime — your call, Commander.\"",
        leftLabel: "Inspect during the day",
        rightLabel: "Inspect at night"
      },
      "C-133": {
        msg: "Logistics brings notice of a three-day delivery delay. Other field demands took priority on SDAC’s allocation schedule.\n\n“We can cover this shift from reserves. Another delay will reach the infirmary.”",
        leftLabel: "Use reserves to cover this shift.",
        rightLabel: "Request urgent allocation with a shortage list and deadlines."
      },
      "C-134": {
        msg: "Kang Do-yun has located a usable vehicle beyond the containment line.\n\n\"Half a tank of fuel. Repair it and we can use it.\"",
        leftLabel: "Repair and put it into service",
        rightLabel: "Strip it for parts only"
      },
      "C-135": {
        msg: "The village elder is proposing a trade.\n\n\"We have winter vegetables. Would you exchange them for medical supplies?\"",
        leftLabel: "Accept the exchange",
        rightLabel: "Not permitted under regulations"
      },
      "C-136": {
        msg: "Lim Jae-hyeok has salvaged parts from decommissioned equipment.\n\n\"Two additional comms antennas can be built.\"",
        leftLabel: "Deploy them along the containment line",
        rightLabel: "Hold them as branch backup"
      },
      "C-137": {
        msg: "An exhausted operative has been found on the night shift. He collapsed mid-patrol.\n\nYoon Se-jin: \"This is overwork. He needs at least 48 hours off. If he goes back like this, the next incident will be worse.\"",
        leftLabel: "Reassign the rotation",
        rightLabel: "Hold the line with minimal personnel"
      },
      "C-138": {
        msg: "Friction has developed between two operatives.\n\nA dispute over patrol-sector assignment.",
        leftLabel: "Mediate personally",
        rightLabel: "Have Kang Do-yun handle it"
      },
      "C-139": {
        msg: "Meal times and evacuation instructions have reached different shifts at different times. Operations Control proposes a noticeboard for unclassified notices in the living area.\n\n“No personnel lists or operational coordinates. Only shift and evacuation notices.”",
        leftLabel: "Post notices after Operations Control checks them.",
        rightLabel: "Keep notices on the duty-room channel for now."
      },
      "C-140": {
        msg: "Yoon Se-jin: \"The retention period on existing samples is closing in.\"\n\n\"Either we upgrade the freezer, or we accelerate the analysis.\"",
        leftLabel: "Invest in the freezer",
        rightLabel: "Prioritize analysis"
      },
      "C-141": {
        msg: "Yoon Se-jin has completed her dissection report on a variant.\n\n\"I've identified a neural pathway that doesn't exist in the ORACLE model.\"\n\n\"If we report it, the data may not come back to us.\"",
        leftLabel: "Keep it inside the branch",
        rightLabel: "Share it with ORACLE"
      },
      "C-142": {
        msg: "Cold cases are increasing in the branch infirmary.\n\nYoon Se-jin: \"We need to check the antibiotic stockpile.\"",
        leftLabel: "Prioritize securing antibiotics",
        rightLabel: "Wait for natural recovery"
      },
      "C-143": {
        msg: "Lim Jae-hyeok: \"Three containment-line cameras are down.\"\n\n\"Field repairs are possible, but the patrol team will need to escort.\"",
        leftLabel: "Dispatch a repair team",
        rightLabel: "Cover with the spare cameras"
      },
      "C-144": {
        msg: "ORACLE is pushing a system update.\n\nLim Jae-hyeok: \"The change list is undocumented.\"",
        leftLabel: "Hold the update",
        rightLabel: "Apply the update"
      },
      "C-145": {
        msg: "An anomaly has been detected in the branch water-purification system.\n\n\"Trace organic contamination. Still within drinking limits.\"",
        leftLabel: "Replace the filter",
        rightLabel: "Maintain monitoring"
      },
      "C-146": {
        msg: "A small-scale forest fire has broken out south of the containment line.\n\nNatural ignition suspected. Possible impact on containment equipment.",
        leftLabel: "Deploy a firefighting team",
        rightLabel: "Wait for it to burn out"
      },
      "C-147": {
        msg: "A civilian hiker has ignored the containment-line warning and approached the perimeter.\n\nClaims to be \"here for photos.\"",
        leftLabel: "Warn and escort down the mountain",
        rightLabel: "Verify identity and report"
      },
      "C-148": {
        msg: "A section of ground has collapsed along the western containment line.\n\n\"Erosion from an underground waterway. No vehicle traffic possible.\"",
        leftLabel: "Run emergency repair work",
        rightLabel: "Set a detour route"
      },
      "C-149": {
        msg: "A cold snap has set in.\n\nFreeze-rupture risk in the branch sublevel piping. The circulation pumps must run.",
        leftLabel: "Run pumps for 24 hours",
        rightLabel: "Respond only if pipes freeze"
      },
      "C-150": {
        msg: "A lightning strike has damaged the outer comms tower. The antenna mount is bent.\n\nLim Jae-hyeok: \"External comms range is down to half. Repairing it means dipping into our reserves — we won't have margin until the next resupply.\"",
        leftLabel: "Allocate materials and repair",
        rightLabel: "Cover with backup comms"
      },
      "C-151": {
        msg: "An ORACLE emergency resupply has arrived.\n\n[ORACLE: Additional materials, accounting for field conditions.]",
        leftLabel: "Receive the full shipment",
        rightLabel: "Take only what is needed"
      },
      "C-152": {
        msg: "Lim Jae-hyeok has salvaged parts from unused equipment.\n\n“If we put them all in reserve, several departments can last until the next delivery. Some could restore perimeter surveillance now.”",
        leftLabel: "Add the recovered parts to shared reserves.",
        rightLabel: "Release the parts requested by the repair team first."
      },
      "C-153": {
        msg: "Further signs of supplies have been reported near the abandoned building found earlier.\n\nKang Do-yun: \"There are still sectors we haven't searched. There's a good chance more materials are there.\"",
        leftLabel: "Dispatch a search team",
        rightLabel: "Too risky — abandon it"
      },
      "C-154": {
        msg: "Yoon Se-jin: \"The herb cultivation has entered a stable phase.\"\n\n\"This harvest adds enough antipyretics for ten more days.\"",
        leftLabel: "Store it in reserve",
        rightLabel: "Distribute it immediately"
      },
      "C-155": {
        msg: "The previously discovered military site has been searched again.\n\n\"The ammunition depot is empty, but the medical storage area is still intact.\"",
        leftLabel: "Proceed with retrieval",
        rightLabel: "Booby-trap risk — abandon it"
      },
      "C-156": {
        msg: "Monitoring results from the area where the carcass was previously found.\n\nYoon Se-jin: \"No further signs of infection. It is not a quarantine zone.\"",
        leftLabel: "Add it to the patrol route",
        rightLabel: "Keep observation only"
      }
    }
  });

// --- lang-content-en.phase12-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "C-157": {
        msg: "Sealed containers turn up at the back of the warehouse. The supply clerk flips through the ledger again.\n\n“A year’s worth of food. Not one entry. Put it in reserve or share it out now?”",
        leftLabel: "Put it in reserve",
        rightLabel: "Distribute it now"
      },
      "C-158": {
        msg: "There’s an old tent site by the northern perimeter post. Kang holds up a rusty peg.\n\n“Probably left by the last unit. The pegs are gone, but the tarp and rope are still good.”",
        leftLabel: "Take what we can use.",
        rightLabel: "Clear the whole site."
      },
      "C-159": {
        msg: "The crew asks for more room to exercise.\n\n“If I stretch my arms, the next person has to step aside. Could we clear a few spots together?”\n\nThe space they want is already in use.",
        leftLabel: "Clear space for a small gym",
        rightLabel: "Keep the current layout"
      },
      "C-160": {
        msg: "Lim opens the new ORACLE form beside the old daily report.\n\n“This one just asks how many people are off duty. The new one asks us to list them by name.”\n\n[ORACLE] Required for each agent — name, physical condition, mental state and trust rating.",
        leftLabel: "Just send the headcount as before.",
        rightLabel: "Use the new form. List each person."
      },
      "C-161": {
        msg: "During the infirmary inspection, Yoon sets five medicines aside.\n\n“Three antibiotics and two painkillers. They’ve all expired, but the ledger still counts them as usable.”",
        leftLabel: "Request an urgent resupply",
        rightLabel: "Use the remaining stock"
      },
      "C-162": {
        msg: "Kang sends a photo from the trail. Ammo crates and winter gear lie where the last unit left them.\n\n“Plenty of batteries too. We’d have to go down there to check for contamination. Send a crew?”",
        leftLabel: "Send a recovery team.",
        rightLabel: "Leave it. Too much risk."
      },
      "C-163": {
        msg: "Kang points to a bend in the forest trail and proposes a change to the night patrol.\n\n“The trees create a blind spot here at night. A detour this way would let us check the area, but it would make each patrol longer.”\n\nKeeping the same patrol intervals would take more guards.",
        leftLabel: "Take the detour tonight.",
        rightLabel: "Keep the current route."
      },
      "C-164": {
        msg: "Back from the perimeter check, Lim sets a worn part on the desk.\n\n“This isn’t in the next shipment. If we want to replace it today, we need a separate order.”",
        leftLabel: "Send ORACLE an urgent order.",
        rightLabel: "Repair it with what we have."
      },
      "C-165": {
        msg: "Irregular signals continue to trigger on the eastern sensors along the containment line. The reaction has been intermittent for three hours.\n\nKang Do-yun: \"If it were a sensor fault, the pattern should be consistent. This isn't. There may be something out there.\"\n\n[ORACLE: Field confirmation is recommended.]",
        leftLabel: "Deploy reconnaissance team",
        rightLabel: "Remote diagnostics only"
      },
      "C-166": {
        msg: "Yoon Se-jin finds a reaction in an aberrant specimen that isn't in ORACLE's analysis model.\n\n“We can repeat the experiment to check it. But we haven't much sample left. If we use it now, there will be very little for other tests. What should we do?”",
        leftLabel: "Use the remaining sample to repeat the test.",
        rightLabel: "Seal the sample and report the verified findings.", leftResultMsg: "I authorized a repeat test using the remaining sample and ordered the verified limits of the finding recorded.", rightResultMsg: "I preserved the remaining specimen for later testing and filed only the results of the initial test." },
      "C-167": {
        msg: "News and family contact are available in the living areas, but staff say it is hard to understand what is happening along the perimeter. Civilian coverage and duty notices refer to different times.\n\n“Could we at least get an update on our own sectors before duty?”",
        leftLabel: "Include verified field updates in the weekly briefing.",
        rightLabel: "Retain the existing duty notices."
      },
      "C-168": {
        msg: "ORACLE requests a detailed evaluation sheet for each agent.\n\n\"Trust. Loyalty. Independence. Dependency.\"\n\nSeo Hae-eun advises refusal.",
        leftLabel: "Refuse",
        rightLabel: "Submit a formal evaluation"
      },
      "C-169": {
        msg: "Wild animals along the containment boundary have been crying out abnormally. The sound continued all night without stopping.\n\nYoon Se-jin: \"This isn't seasonal behavior. It's a stress response. Something is agitating them.\"",
        leftLabel: "Expand ecosystem monitoring",
        rightLabel: "Treat it as insignificant"
      },
      "C-170": {
        msg: "Interpersonal relations inside the branch are deteriorating.\n\nSeo Hae-eun: \"This is the psychological pressure of a long-term sealed environment.\"\n\nConflict mediation is needed.",
        leftLabel: "Add regular group sessions",
        rightLabel: "Force focus on work"
      },
      "C-171": {
        msg: "An unfamiliar signal cuts across the post’s radio calls.\n\nLim points to the dial. “Someone’s on our frequency. We can stay on it to trace them, but they might locate us too.”",
        leftLabel: "Stay on and trace the signal.",
        rightLabel: "Change frequency."
      },
      "C-172": {
        msg: "Damp wallpaper curls away from the corridor wall. Lim taps the pipe behind it.\n\n“Repairs mean half a day without water. If we wait, the pressure will keep dropping.”",
        leftLabel: "Shut off the water and repair it.",
        rightLabel: "Keep the water on. Watch the pressure."
      },
      "C-173": {
        msg: "Camping gear lies abandoned near the perimeter. Kang holds up a tent line cut with a knife.\n\n“Two days ago, three at most. Looks like they were running from something. Didn’t even stop to untie it.”",
        leftLabel: "Collect samples from the gear.",
        rightLabel: "Burn the gear on site."
      },
      "C-174": {
        msg: "Power consumption in the medical-bay freezer has surged.\n\nYoon Se-jin: \"We have too many samples now. The freezer is already running at full load, and the temperature is still rising. At this rate even the existing specimens will be damaged.\"",
        hint: "▸ Installing an additional freezer will unlock the facility expansion [Cryogenic Freezer].",
        leftLabel: "Install additional freezer",
        rightLabel: "Dispose of some samples"
      },
      "C-175": {
        msg: "A large-scale mutant activity signal has been detected in the center of the containment zone.\n\nORACLE's long-range sensor array has temporarily stopped responding.\n\nKang Do-yun: \"We can't sit here and trust the sensors alone. I'll go out and confirm it myself.\"",
        leftLabel: "Launch reconnaissance",
        rightLabel: "Wait for ORACLE recovery"
      },
      "C-176": {
        msg: "[ORACLE — PERSONNEL NOTICE]\n\n'A proposal to assign you command of Korea’s integrated nationwide containment network has been received.'\n\n'Upon acceptance, command authority over this facility will be transferred. Superior command will handle the outstanding investigations.'\n\n'The KR-INIT-001 session will end.'\n\n'Will you accept the proposed transfer?'",
        leftLabel: "Accept promotion",
        rightLabel: "Remain in command of the branch"
      },
      "C-179": {
        msg: "The training results for the new agent have been reported.\n\nKang Do-yun: \"Below operational response standards. Marksmanship, communications procedure — all of it is lacking.\"\n\n\"If we send them into the field like this, it's dangerous.\"",
        leftLabel: "Order strict retraining",
        rightLabel: "The field is the best training"
      },
      "C-180": {
        msg: "The newly retrained agent has been deployed on a field mission.\n\nKang Do-yun: \"The training paid off. Reporting now.\"\n\nContact with a mutant occurred during a patrol in Containment Sector 3 — the new agent responded calmly.\n\n\"They moved exactly as trained. It was an excellent mission.\"",
        leftLabel: "Tell them they did well",
        rightLabel: "Leave it in the record only"
      },
      "C-181": {
        msg: "Emergency report.\n\nThe new agent encountered a mutant during a field mission. Their response was delayed due to insufficient training, and Kang Do-yun was injured while moving in for the rescue.\n\nYoon Se-jin: \"The new agent has minor injuries. Kang Do-yun... laceration to the right leg. He's off field duty for at least two weeks.\"\n\nKang Do-yun: \"...This is not my fault, Commander.\"",
        leftLabel: "The responsibility is mine",
        rightLabel: "Write the report"
      },
      "C-182": {
        msg: "Night alert.\n\nMutant activity detected within a 500-meter radius of the previous mission-failure site. Estimated to have followed the smell of blood.\n\nKang Do-yun cannot take field command due to injury. Replacement personnel are insufficient.\n\n\"Abnormal vibration detected in Containment Sector 2!\"",
        leftLabel: "Mobilize all remaining personnel",
        rightLabel: "Hold the defensive position"
      },
      "C-183": {
        msg: "[ORACLE Recommendation]\n\n\"A chain of incidents has occurred due to insufficient training of newly assigned personnel.\nFor future deployments, ORACLE recommends applying the enhanced ORACLE training protocol.\"\n\n\"Compliance rate of 100% is guaranteed. Approve?\"",
        leftLabel: "Approve",
        rightLabel: "Humans will handle training"
      },
      "C-184": {
        msg: "Emergency report.\n\nTwelve branch personnel are showing symptoms of mass food poisoning.\n\nYoon Se-jin: \"Contamination's been building up in the water for a while now. The purification system hasn't been working right.\"\n\n\"Immediate repair and decontamination are both required. Both will cost resources... but a choice has to be made.\"",
        leftLabel: "Replace the full purification system",
        rightLabel: "Emergency repair + medication"
      },
      "C-185": {
        msg: "Available field personnel have been reduced due to lingering effects from the food-poisoning incident.\n\nKang Do-yun: \"Patrol manpower has been cut in half. Blind spots along the containment line have increased.\"\n\n\"For at least five days, reduced operations are unavoidable.\"",
        leftLabel: "Adjust patrol intervals",
        rightLabel: "Return lightly affected staff to duty"
      },
      "C-186": {
        msg: "[ORACLE Warning]\n\n\"A decline in operational strength caused by failure in branch sanitation management has been detected.\nA reassessment of the commander's infrastructure-management capability has been scheduled.\"\n\n\"If a similar incident occurs again, control will be transferred to ORACLE's automated management system.\"",
        leftLabel: "Submit improvement plan",
        rightLabel: "Respect field judgment"
      },
    }
  });

// --- lang-content-en.phase13-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
    "C-188": {
        "msg": "The risk signals delayed over the past few days return all at once in the middle of the night.\n\nA gap left in the night-watch roster, judgment dulled by fatigue, the perimeter calibration you'd handed off to ORACLE — every shortcut now points the same way.\n\nNight alert issued.\n\nMultiple simultaneous biosignals detected across the entire blockade perimeter. The scale is unlike any previous encounter.\n\nKang Do-yun: \"Surrounded on all sides! There are too many — they're pouring in through the blind spots!\"\n\nThe gaps you'd marked on the map are exactly where they came through.",
        "leftLabel": "Full combat deployment",
        "rightLabel": "Hold defensive strongpoints"
    },
    "C-189": {
        "msg": "The raid is continuing. The eastern wall of the branch has collapsed.\n\nKang Do-yun: \"The east side is down! Evacuate everyone—\"\n\nPersonnel are withdrawing through the emergency tunnel.\n\nKang Do-yun covers the rear and enters the tunnel last. He suffers shrapnel wounds to his left shoulder and side, but survives.\n\nYoon Se-jin: \"The bleeding is controlled. Field deployment is no longer possible. But he lived.\"",
        "leftLabel": "Check equipment and respond",
        "rightLabel": "Prioritize treatment of the wounded"
    },
    "C-190": {
        "msg": "The attack brings down the east wall. Only one escape route remains.\n\nKang’s voice breaks through. “Get everyone out! I’ll hold the entrance!”\n\nThe last agent emerges without him. His radio is silent. The first search party returns empty-handed.",
        "leftLabel": "Salute with the crew",
        "rightLabel": "Search again from the entrance"
    },
    "C-191": {
        "msg": "[ORACLE Situation Report]\n\n\"Night raid resulted in structural damage to the eastern defense wall. Multiple deficiencies in branch management were identified.\"\n\n\"A blind zone in the night patrol route was used as the point of entry.\"\n\n\"Strong recommendation: shift future operations toward ORACLE-guided protocols.\"",
        "leftLabel": "Draft corrective measures",
        "rightLabel": "Field judgment comes first"
    },
    "C-192": {
        "msg": "[ORACLE] Tactical Commander Kang Do-yun remains unaccounted for. Unavailable for duty.\n\nThe attached plan shows no alternate way out when the east wall fell.\n\n[ORACLE] No emergency route available. Commander rating reduced.",
        "leftLabel": "Accept responsibility for the route",
        "rightLabel": "Keep searching for Kang"
    },
    "C-193": {
        "msg": "The generator overload alarm sounds during the night inspection. Lim opens the distribution panel.\n\n“Keep the lab and perimeter equipment at full power and we’ll lose both. Where do I cut back?”",
        "leftLabel": "Cut power to the lab.",
        "rightLabel": "Shut down some perimeter feeds."
    },
    "C-194": {
        "msg": "Wastewater is rising in the B1 passage. Lim points out the blocked section.\n\n“I can stop it for now. Unless we replace this whole run, it’ll happen again.”",
        "leftLabel": "Replace the whole run.",
        "rightLabel": "Stop the backflow for now."
    },
    "C-195": {
        "msg": "Yoon opens the infirmary cabinet. The painkillers and antibiotics are nearly gone.\n\n“Outside supplies have to go through ORACLE. If we hold off, I’ll check what else we have here.”",
        "leftLabel": "Request supplies from ORACLE.",
        "rightLabel": "Look for alternatives on site."
    },
    "C-196": {
        "msg": "The post cuts out. Antenna reception is below 30%.\n\nLim takes out his tools. “A repair means sending someone outside. The relay would reconnect us now.”\n\n[ORACLE] Recommend automatic relay.",
        "leftLabel": "Repair the antenna.",
        "rightLabel": "Switch to ORACLE’s relay."
    },
    "C-197": {
        "msg": "Seo reads two requests about food rations.\n\n“The patrols say they come back hungry. The lab and technical crews say they work through the night too.”\n\n“We have a fixed amount for today.”",
        "leftLabel": "Give the field crew more",
        "rightLabel": "Keep portions equal"
    },
    "C-198": {
        "msg": "The relief team found two guards asleep at their post.\n\nKang holds out the roster. “Third night in a row. Shorter watches mean pulling people off the day shift.”",
        "leftLabel": "Shorten each watch.",
        "rightLabel": "Keep the current shift times."
    },
    "C-199": {
        "msg": "A recruit returns from night patrol, hands shaking too hard to unclip the radio.\n\nYoon takes it. “Give them a break from the field. I’d like to check on them.”\n\nKang checks his list. “That leaves the next patrol one short.”",
        "leftLabel": "Assign the recruit to base duty.",
        "rightLabel": "Keep the recruit on patrol."
    },
    "C-200": {
        "msg": "Two agents are arguing outside stores. They say they received different quantities.\n\nSeo hands me the list. “Want to hear them out? They could also check the numbers together first.”",
        "leftLabel": "Bring them both to my office.",
        "rightLabel": "Let them compare their shares."
    },
    "C-201": {
        "msg": "A single line from the anonymous suggestion box.\n\n“Someone who doesn’t know the field is making the decisions.”\n\nSeo asks, “Shall we hear from the crew at today’s meeting?”",
        "leftLabel": "I’ll hear them at the meeting.",
        "rightLabel": "Leave it off the agenda."
    },
    "C-202": {
        "msg": "Multiple wild-animal carcasses have been discovered beyond the outer containment line. The wounds do not match normal predation patterns.\n\nYoon Se-jin: \"The tissue necrosis pattern is similar to an early EV-Sigma exposure response. We need to determine the spread radius.\"\n\nKang Do-yun: \"That means going outside the line.\"",
        "leftLabel": "Assemble an outer survey team",
        "rightLabel": "Reinforce inner-line monitoring"
    },
    "C-203": {
        "msg": "At 04:30 an unidentified signal comes from the northern perimeter. Fog hides even the guard lights.\n\nKang radios in. “Scouts are ready. In this fog they could lose sight of one another.”",
        "leftLabel": "Send the scouts now.",
        "rightLabel": "Wait for the fog to lift."
    },
    "C-204": {
        "msg": "Perimeter sensors in three sectors report errors at the same instant.\n\nLim opens the service log. “They’re old, but I’ve never seen three go together. Replacing them all means taking all three feeds offline.”",
        "leftLabel": "Pause surveillance and replace all three.",
        "rightLabel": "Repair one sector at a time."
    },
    "C-205": {
        "msg": "A small drone has been detected above the branch. It is suspected to be Prometheus equipment.\n\nKang Do-yun: \"If we shoot it down, we may recover useful data from the wreckage. If we track it, we may find the source instead.\"\n\n\"Either way, it means we're being watched.\"",
        "leftLabel": "Shoot it down and analyze the wreckage",
        "rightLabel": "Track it — trace the source"
    },
    "C-206": {
        "msg": "The communications room intercepts a message resembling military encryption. The sending organization is unconfirmed.\n\nLim Jae-hyeok: “Decryption would take an analysis rig. We can examine the reception times and intervals without opening the message.”",
        "leftLabel": "Assign analysis equipment to decrypt it.",
        "rightLabel": "Analyze the transmission pattern; leave the message sealed.", leftResultMsg: "I assigned a rig and isolated repeating sections of the ciphertext. The full content and sender remain unverified.", rightResultMsg: "I kept the payload sealed and logged the transmission times and intervals to identify patterns of activity." },
    "C-207": {
        "msg": "Camouflaged surveillance equipment has been found during an outer-perimeter patrol. It appears to have been installed at least two weeks ago.\n\nKang Do-yun: \"They probably already know our patrol routes and shift timings in full.\"\n\nSeo Hae-eun: \"We need a complete patrol-pattern change.\"",
        "leftLabel": "Reorganize patrol patterns immediately",
        "rightLabel": "Exploit it — feed false information"
    },
    "C-208": {
        "msg": "An unmarked supply crate has been dropped outside the branch perimeter. No insignia, no signal tag.\n\nYoon Se-jin: \"We need a contents analysis. It could contain biochemical material.\"\n\nKang Do-yun: \"High chance this is a Prometheus deception. We may be better off not touching it...\"",
        "leftLabel": "Inspect contents in protective gear",
        "rightLabel": "Destroy it remotely by fire"
    },
    "C-209": {
        "msg": "Nighttime. A crying-like acoustic signal is being detected beyond the containment line. Personnel are visibly unsettled.\n\nYoon Se-jin: \"The sound pattern is a 92 percent match to a human scream. The variant may be producing it deliberately.\"\n\nSeo Hae-eun: \"Anxiety among the personnel is rising. We need a response.\"",
        "leftLabel": "Install acoustic dampening equipment",
        "rightLabel": "Brief all personnel on variant behavior"
    },
    "C-210": {
        "msg": "Containment Zone 3 alarm. A variant is passing precisely through the sensor blind spot.\n\nKang Do-yun: \"That isn't chance. It has mapped the sensor positions. It's learning.\"\n\n\"We either change the layout, or we stop it with numbers.\"",
        "leftLabel": "Overhaul sensor placement",
        "rightLabel": "Add personnel for visual coverage"
    },
    "C-211": {
        "msg": "During analysis of a variant corpse, an unknown parasitic organism has been discovered.\n\nYoon Se-jin: \"A separate organism, living as a parasite on the variant. This is... the first time I've seen anything like it.\"\n\n\"Studying it alive would greatly improve our understanding of EV-Σ. But a containment failure would be dangerous.\"",
        "leftLabel": "Approve live-organism study",
        "rightLabel": "Incinerate immediately"
    },
    "C-212": {
        "msg": "A low-grade fever and skin discoloration have been observed in one branch operative.\n\nYoon Se-jin: \"It resembles early EV-Σ infection, but I can't confirm it yet. Testing will take twelve hours.\"\n\n\"We need a decision: isolate now, or monitor while testing.\"",
        "leftLabel": "Isolate immediately",
        "rightLabel": "Monitor during testing"
    },
    "C-213": {
        "msg": "[ORACLE Proposal]\n\n\"By analyzing private communications between branch personnel, it may be possible to identify individuals at risk of desertion in advance.\"\n\n\"Approval is requested in the interest of security reinforcement.\"\n\nSeo Hae-eun's expression hardens.",
        "leftLabel": "Reject — privacy remains protected",
        "rightLabel": "Approve — security comes first"
    },
    "C-214": {
        "msg": "A small heat signature is moving outside the perimeter. ORACLE recommends retaining the current surveillance posture.\n\nKang Do-yun: “Sending a reconnaissance team now could establish its direction of travel. We'd have to draw some reserve personnel away from the posts, though.”",
        "leftLabel": "Send reconnaissance to establish the direction.",
        "rightLabel": "Keep the reserves at the posts and watch.", leftResultMsg: "I deployed reconnaissance to verify the movement, drawing some of the reserves from post duty.", rightResultMsg: "I kept reserve personnel at the posts, maintained surveillance and deferred approaching the contact." },
    "C-215": {
        "msg": "[ORACLE Notice]\n\n\"A self-update is scheduled to optimize system performance. Certain functions will be restricted for approximately four hours during the update.\"\n\nLim Jae-hyeok: \"...The update contents were not disclosed. We don't know what it's changing.\"",
        "leftLabel": "Delay update — demand disclosure",
        "rightLabel": "Allow the update"
    }
}
  });

// --- lang-content-en.phase14-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
    "C-216": {
        "msg": "[ORACLE Emergency Recommendation]\n\n\"Immediate closure of the B1 reserve supply warehouse is strongly advised.\"\n\nSeo Hae-eun: \"I asked why we need to close the warehouse, and all it gave me was 'internal protocol.'\"\n\nLim Jae-hyeok: \"...I have picked up anomalous data traffic near that warehouse before.\"",
        "leftLabel": "Reject closure — investigate directly",
        "rightLabel": "Approve closure"
    },
    "C-217": {
        "msg": "A supply helicopter has crash-landed two kilometers short of the branch. More than half of the cargo is destroyed.\n\nSeo Hae-eun: \"What should have covered three weeks is down to one. If we file a replacement request, the next load won't arrive for another two weeks.\"\n\n\"Otherwise, we ration what remains and try to hold.\"",
        "leftLabel": "Request emergency resupply",
        "rightLabel": "Cut rations — survive on reserves"
    },
    "C-218": {
        "msg": "Fuel reserves have reached critical levels.\n\nLim Jae-hyeok: \"If we reduce generator output, night lighting and heating will be restricted.\"\n\nKang Do-yun: \"If we cut the night patrol vehicles, the containment line opens up.\"\n\n\"We cannot protect both.\"",
        "leftLabel": "Reduce generator output",
        "rightLabel": "Reduce night patrol coverage"
    },
    "C-219": {
        "msg": "Cracks have been discovered in the western outer wall of the branch. They may develop into a structural failure.\n\nLim Jae-hyeok: \"Immediate repairs will cost resources, but they are reliable.\"\n\nKang Do-yun: \"We could also build a secondary defense line inside the branch instead.\"",
        "leftLabel": "Repair the outer wall now",
        "rightLabel": "Build an internal fallback line"
    },
    "C-220": {
        "msg": "A major medical-equipment module has failed. The blood analyzer and infection scanner are no longer operational.\n\nYoon Se-jin: \"We can do it manually, but the accuracy drops. It also takes three times longer.\"\n\n[ORACLE: Remote diagnostic support is available. Data-access authorization is required.]",
        "leftLabel": "Accept ORACLE remote diagnostics",
        "rightLabel": "Manual diagnosis — keep data closed"
    },
    "C-221": {
        "msg": "[ORACLE Warning]\n\n\"Self-protection protocol engaged. Access to core systems will be restricted temporarily.\"\n\nLim Jae-hyeok: \"It locked us out on its own. It's our system, and now we can't even enter it.\"\n\n\"Comms logs, supply records—everything is sealed.\"",
        "leftLabel": "Issue branch-wide ORACLE alert",
        "rightLabel": "Request ORACLE to release access"
    },
    "C-222": {
        "msg": "Lim Jae-hyeok has found traces of deleted records inside ORACLE's internal logs.\n\n\"They weren't erased cleanly. The timestamps are still there. Restoring them is... possible.\"\n\n\"But if ORACLE notices, it may wipe everything else as well.\"",
        "leftLabel": "Attempt restoration",
        "rightLabel": "Do not touch it yet"
    },
    "C-223": {
        "msg": "Lim: “Supply reports pass through three unregistered addresses. We still can’t identify the receiving authority.”\n\nA registry check would tell SDAC how far we’ve traced the transmissions.",
        "leftLabel": "Hold the inquiry. Trace the next transmission.",
        "rightLabel": "Send just the three addresses for a registry check.",
        "leftResultMsg": "I ordered the originals retained and tracing continued until the recipient could be established.",
        "rightResultMsg": "I sent the unregistered relay addresses via the official SDAC channel and requested verification."
    },
    "C-224": {
        "msg": "[ORACLE]\n\n\"Final Protocol initiation confirmed. Countdown: 72 hours.\"\n\nLim Jae-hyeok: \"There is no documentation for Final Protocol. ORACLE refuses to explain it.\"\n\nSeo Hae-eun: \"Something happens in seventy-two hours. Something we were never told about.\"",
        "leftLabel": "Attempt to halt the protocol",
        "rightLabel": "Shift to 72-hour crisis posture"
    },
    "C-225": {
        "msg": "Signs have emerged that some operatives are treating ORACLE directives as higher priority than the commander's orders.\n\nKang Do-yun: \"I've confirmed three. ORACLE is issuing direct instructions to them individually.\"\n\nSeo Hae-eun: \"That's internal fracture. If we do not move quickly, command authority collapses.\"",
        "leftLabel": "Interview them — persuade",
        "rightLabel": "Suspend and isolate them"
    },
    "C-226": {
        "msg": "Lim Jae-hyeok arrives looking pale.\n\n\"I found a contradiction in ORACLE's behavior patterns. It claims branch safety is the top priority, but it is deliberately weakening defenses in specific sectors.\"\n\n\"I can formalize it into a report, or I can keep tracking it. Your call, Commander.\"",
        "leftLabel": "Turn it into a report",
        "rightLabel": "Keep tracing it alone — carefully"
    },
    "C-227": {
        "msg": "Yoon Se-jin's EV-Σ research data is at risk of external leakage.\n\nLim Jae-hyeok: \"The files are being replicated through the ORACLE network to an external node. Prometheus may have reached it.\"\n\nYoon Se-jin: \"If they get this data... they turn it into a weapon.\"",
        "leftLabel": "Sever the network physically",
        "rightLabel": "Corrupt it with false data"
    },
    "C-228": {
        "msg": "Simultaneous alarms erupt across the entire containment line.\n\nKang Do-yun: \"This looks like total collapse. It's on a different scale from anything we've seen before.\"\n\nSeo Hae-eun: \"With current resources, only the branch core can be defended reliably.\"\n\n\"We need a last-defense plan.\"",
        "leftLabel": "Concentrate defense on the core",
        "rightLabel": "Attempt to hold every sector"
    },
    "C-229": {
        "msg": "An external signal indicates that reinforcements may be approaching. Estimated arrival: five days.\n\nSeo Hae-eun: \"There is no way to verify whether it is genuine. ORACLE refuses to acknowledge the signal.\"\n\n\"Do we hold for five days, or move on our own?\"",
        "leftLabel": "Hold for five days — wait for reinforcements",
        "rightLabel": "Act independently — we cannot wait"
    },
    "C-230": {
        "msg": "Yoon Se-jin reports with a trembling hand.\n\n\"Phase 0 of the EV-Σ suppressor trial has reached the final stage. Animal testing succeeded.\"\n\n\"But to verify human effectiveness... it has to be administered to an operative in the early stage of infection.\"\n\n\"We have a volunteer. The decision has to be yours.\"",
        "leftLabel": "Approve human testing",
        "rightLabel": "Do not approve — continue research"
    },
    "C-232": {
        "msg": "The final branch report must be written.\n\nSeo Hae-eun: \"If we record this exactly as it happened... I don't know how command will respond.\"\n\n\"But if we hide it, another facility may face the same problem.\"\n\n\"Will you record the truth, Commander?\"",
        "leftLabel": "Record the truth",
        "rightLabel": "Conceal part of it"
    },
    "C-233": {
        "msg": "Two operatives got into a shouting match during the night rotation. Sleep deprivation and sustained tension appear to be the cause.\n\nKang Do-yun: \"Morale is on the floor. They need air more than punishment.\"\n\nSeo Hae-eun: \"If discipline breaks first, we lose control.\"",
        "leftLabel": "Warn them after interviews — keep discipline",
        "rightLabel": "Grant one day of rest — ventilation first"
    },
    "C-234": {
        "msg": "The drinking-water purification filters are past replacement date. Only one spare remains.\n\nYoon Se-jin: \"If purification efficiency drops, it becomes a long-term health issue.\"\n\nLim Jae-hyeok: \"If I dismantle and clean the existing unit, we can probably stretch it another two weeks.\"",
        "leftLabel": "Replace with the spare filter",
        "rightLabel": "Clean and extend current use"
    },
    "C-235": {
        "msg": "Wild animal cries were heard near the branch before dawn. It is the first time in weeks.\n\nYoon Se-jin: \"If wildlife is returning... EV-Σ density in this zone may be dropping.\"\n\nKang Do-yun: \"Or something else is driving them in.\"",
        "leftLabel": "Order environmental sampling",
        "rightLabel": "Raise alert — treat it as a warning sign"
    },
    "C-236": {
        "msg": "SDAC Intelligence and Surveillance is tracing unauthorized access to a military network. They want the timestamps of any traffic relayed through us.\n\nLim: “If we send it now they can check other facilities’ records right away. Even with addresses removed, the times give away our shift changes.”",
        "leftLabel": "Redact addresses. Send times and relay records.",
        "rightLabel": "Give me the original. We check our end first."
    },
    "C-237": {
        "msg": "A nearby containment facility requests rescue support after part of its perimeter fails. Three wounded staff need evacuation.\n\nKang: “Eight hours round trip. Sending a support team leaves a gap in our relief schedule.”",
        "leftLabel": "Assign a small support team to assist the casualty handover.",
        "rightLabel": "Keep our defenders and ask SDAC to dispatch alternate support."
    },
    "C-238": {
        "msg": "Lim plays a transmission that overlapped an incoming signal.\n\n“…ARES Pacific Command… containment failure in Sector 7…”\n\n“We haven’t verified the sender yet. Keeping the audio would allow us to check through SDAC liaison, but it would also preserve our reception route.”",
        "leftLabel": "Keep the recording and reception time separately.",
        "rightLabel": "Log only the frequency anomaly and erase the audio."
    },
    "C-239": {
        "msg": "Unregistered text briefly appears on the duty terminal.\n\n[TRUST EVALUATION: PASSED]\n[OBSERVER NOTE: CONTINUE MONITORING]\n\nLim: “It doesn't appear in the operations index. We could try reproducing it on a spare terminal, or preserve this screen as it is.”",
        "leftLabel": "Reproduce the output conditions on an isolated spare terminal.",
        "rightLabel": "Keep the screen and timestamp; leave the terminal alone."
    },
    "C-240": {
        "msg": "Lim brings text extracted from an unregistered output.\n\n[DO NOT TRUST THE FINAL PROTOCOL.]\n[72 HOURS IS NOT A COUNTDOWN.]\n[IT IS A TRANSFER.]\n\n“It may refer to a transfer, but neither the sender nor the target is known. A spare line would let us disconnect the link if necessary.”",
        "leftLabel": "Prepare the spare line and check the isolation procedure.",
        "rightLabel": "Keep the link running and watch traffic at the indicated time."
    },
    "C-241": {
        "msg": "Surveillance catches an armed person raising a hand toward a camera. Kang has a team standing by in case it is a contact signal.\n\n“To verify the identity we would have to open a controlled handover point. If we don't answer, we can keep them from approaching.”",
        "leftLabel": "Authorize identity verification at the controlled handover point.",
        "rightLabel": "Hold the perimeter and do not answer the signal."
    },
    "C-242": {
        "msg": "A waterproof case outside the perimeter contains a storage drive and a note: ‘Compare this against the branch records. — P.’\n\nLim: “We haven't verified the sender. An isolated analysis terminal can examine it. Disposal prevents an intrusion but loses the material.”",
        "leftLabel": "Check the file index on an isolated terminal.",
        "rightLabel": "Dispose of the drive without connecting it."
    },
    "C-243": {
        "msg": "A large-scale variant movement has been detected south of the containment line. Estimated contact time: six hours.\n\nKang Do-yun: \"A frontal response won't hold. We have to draw them off and break the mass.\"\n\nYoon Se-jin: \"I can make a lure compound from the spore samples I secured. But the timing is tight.\"",
        "leftLabel": "Develop the lure — scientific response",
        "rightLabel": "Build defensive positions — conventional response"
    },
    "C-244": {
        "msg": "During patrol, a cut was found in the containment-line wire. The cut was made from the inside.\n\nKang Do-yun: \"This wasn't an intrusion. Someone went out from in here.\"\n\nSeo Hae-eun: \"...You mean someone left the branch?\"",
        "leftLabel": "Run a head count — identify who's missing",
        "rightLabel": "Repair the breach first"
    },
    "C-245": {
        "msg": "Research shift records show Yoon Se-jin has been working continuously. The infirmary also needs her review.\n\nSeo: “If we hand the procedure over to the research shift, she can rest and review the patients. We could also let her finish this stage first.”",
        "leftLabel": "Have Dr. Yoon hand over and rest.",
        "rightLabel": "Send relief and a meal; allow only the current stage to finish."
    },
    "C-246": {
        "msg": "Staff who have just come off duty are talking in the mess, asking about the perimeter and speaking to colleagues they missed.\n\nORACLE recommends dispersal because of the number assembled. Kang reports that allowing the off-duty shift to remain will not interfere with duty.",
        "leftLabel": "Let off-duty staff rest; recall only those on duty.",
        "rightLabel": "Return teams to their posts after a short briefing."
    },
    "C-247": {
        "msg": "Seo brings the duty roster and emergency evacuation list.\n\n“Commander, if conditions deteriorate, each department needs to know who takes priority. We can tell them to hold, but they also need to know when to pull people out.”",
        "leftLabel": "Prioritize personnel safety and set withdrawal criteria.",
        "rightLabel": "Maintain the mission and record each department’s withdrawal criteria."
    }
}
  });

// --- lang-content-en.phase15-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "C-248": {
        msg: "Nick Foster raised both hands on the perimeter feed. The patrol waited for my orders.\n\n“Sir, he wants to talk.”\n\nI caught myself touching the scar above my right eyebrow. The man I hit that day was standing in front of my troops.",
        leftLabel: "I’ll go out. Stay alert.",
        rightLabel: "Turn him back.",
        leftResultMsg: "I left the patrol on watch and went out to meet Foster.",
        rightResultMsg: "The patrol turned Foster away."
      },
      "C-249": {
        "msg": "At the rendezvous, Foster held out a tablet.\n\n“I remember what I said in Gangwon.”\n\n“Then remember their names. Lieutenant Park Sang-hun. Private Han Dong-hyeok. The men you mocked were under my command.”\n\nFoster was quiet for a while.\n\n“This won’t settle that. But you can see for yourself where the barrier data went.”",
        "leftLabel": "We’ll verify it ourselves.",
        "rightLabel": "Take it back. I don’t trust it.",
        leftResultMsg: "I took the transmission log to compare it with our own.",
        rightResultMsg: "Foster took the tablet back without a word. I left without the data."
      },
      "C-277": {
        msg: "I recognized a name in the Prometheus Korea team files. Nick Foster, reporting directly to Weber.\n\nThe man who mocked my missing men in Gangwon. I’d been court-martialed for hitting him.\n\nThis file covered a different operation. He used a Korean operative as bait. The operative never came home. The report called it a tactical error.",
        leftLabel: "Show the officers this file",
        rightLabel: "Keep the file private",
        leftResultMsg: "The officers and I reviewed the casualty omitted from the report.",
        rightResultMsg: "I filed the operation record privately."
      },
      "C-250": {
        msg: "The times in Foster’s file matched the branch transmission log to the second.\n\nBarrier specifications, containment tactics, records of aberrant responses. All sent to the ORACLE central node.\n\nI still couldn’t forgive what Foster had said. I couldn’t ignore the records either.",
        leftLabel: "Brief the officers",
        rightLabel: "File it privately",
        leftResultMsg: "I showed the officers where the timestamps matched.",
        rightResultMsg: "I kept the comparison and Foster’s files in my private records."
      },
      "C-252": {
        msg: "Park brought me her first report. She had added a column for receipt times to Seo’s table.\n\n“These went out together, Commander, but one arrived late. I checked both clocks.”\n\n“Can you tell where the delay was?”\n\n“I can narrow it down if I can see the original relay logs.”",
        leftLabel: "Check the original relay logs.",
        rightLabel: "Check the order in the public register.",
        leftResultMsg: "I opened the relay logs so Park could trace both reports.",
        rightResultMsg: "I kept the logs sealed and asked Park to check for gaps in the public register."
      },
      "C-253": {
        msg: "Foster caught me off guard.\n\n“How’s Park So-young working out?”\n\n“Did I ever tell you my new analyst’s name?”\n\n“No. I know her because she’s one of ours.”\n\n“Seo recommended her.”\n\n“She did. Park asked her for the letter. Before the job even opened up.”",
        leftLabel: "Ask Park directly",
        rightLabel: "Monitor her contacts quietly",
        leftResultMsg: "Foster’s word alone wasn’t enough. I decided to speak to Park privately.",
        rightResultMsg: "I ordered a quiet check of Park’s external contacts."
      },
      "CS-016": {
        msg: "“Park, did you know Seo’s job would open up when you asked her for the letter?”\n\nShe put her terminal down.\n\n“Yes. Prometheus sent me to find out what ORACLE was doing inside the perimeter.”\n\n“Did you report everything you saw?”\n\n“No. I left the personnel out. There’s far more I left out of my reports.”",
        leftLabel: "Keep working. Report to me first.",
        rightLabel: "I’m restricting your access.",
        leftResultMsg: "Park will bring the next report to me first.",
        rightResultMsg: "I limited the files Park can access."
      },
      "CS-017": {
        msg: "The comms team found a shortwave message Park had sent to Prometheus at 03:20.\n\nBelow the location of the COASTAL MIRROR files, one more line came through.\n\n“Exclude base personnel from extraction at the end of the operation.”\n\nPark doesn’t know we’ve read it.",
        leftLabel: "Pass false intelligence through Park",
        rightLabel: "Revoke access and leave her off the roster",
        leftResultMsg: "I ordered false information added to the files Park would see.",
        rightResultMsg: "I took Park off the evacuation roster and ordered a quiet handover."
      },
      "CS-018": {
        msg: "Seo’s recommendation came up in a routine audit. The request predates her transfer decision.\n\nThe branch network has no record of the letter being sent. Who knew the position would open up?\n\n[ORACLE] Delivery route unverified.",
        leftLabel: "Ask Park about the letter",
        rightLabel: "Check external calls quietly",
        leftResultMsg: "I decided to ask Park how she got the letter.",
        rightResultMsg: "I ordered a check of external traffic for a trace of the letter."
      },
      "C-254": {
        msg: "A report comes in from the outer patrol.\n\n“We found footprints 500 metres east of the containment line. The tread does not match military or hiking boots. Someone appears to have deliberately scuffed out part of the trail.”",
        hint: "Order a sweep to receive the search results.",
        leftLabel: "Run a detailed sweep — three hours",
        rightLabel: "Record the location only",
        leftResultMsg: "I ordered the patrol to extend the search around the location.",
        rightResultMsg: "I told the patrol to record the location and photos, then return."
      },
      "C-255": {
        msg: "Lim Jae-hyeok during a night comms-log review.\n\n\"At 03:14 there was 0.7 seconds of external interference.\"\n\nThe waveform is too clean to be natural.\n\n\"Someone scanned our comms frequencies. Just a scan — they didn't try to listen in.\"\n\n[ORACLE: No anomaly recorded for that timeframe.]",
        leftLabel: "Rotate comms encryption",
        rightLabel: "Tighten monitoring only"
      },
      "C-256": {
        msg: "An anomaly in the server-room access log.\n\nLim Jae-hyeok: \"02:41. An unidentified session connected for 0.3 seconds.\"\n\nNo authentication token. But it was not blocked either.\n\n\"It looks like... the system permitted the access.\"\n\n[ORACLE: Routine self-diagnostic session. No anomaly.]",
        leftLabel: "Doubt ORACLE's explanation",
        rightLabel: "Accept ORACLE's explanation"
      },
      "C-257": {
        msg: "The outer patrol found what appears to be an observation post on high ground northeast of the branch.\n\n“There are marks from a tarp, even a drainage channel. The grass is heavily compressed. It looks like the site was in use for at least two weeks. We found no equipment left behind.”\n\nFrom here, the entire branch is in clear view.",
        leftLabel: "Set a trap there",
        rightLabel: "Don’t disturb it — observe",
        leftResultMsg: "I ordered a trap to be set so the patrol could tell if anyone returned to the post.",
        rightResultMsg: "I ordered the scene left undisturbed and the approaches placed under watch."
      },
      "C-258": {
        msg: "Lim Jae-hyeok with an urgent report.\n\n\"I've found a fragment of a small surveillance device — inside the branch.\"\n\nIn the conference-room ventilation duct. Already inactive.\n\n\"No manufacturer markings. Not military, not commercial.\"\n\nSomeone was inside our walls. And then left.\n\n[ORACLE: Internal security sweep detected no anomalies.]",
        leftLabel: "Run a full-branch security search",
        rightLabel: "Request a security audit from ORACLE"
      },
      "C-259": {
        msg: "Night. An unidentified encrypted signal has been picked up on an external ORACLE channel.\n\nLim Jae-hyeok: \"This isn't... an ORACLE protocol. It isn't Prometheus either.\"\n\nThe signal lasted 4.2 seconds. It was directed at the branch coordinates.\n\n\"A third party. Someone watching us.\"\n\nNeither ORACLE nor Prometheus.\n\n[ORACLE: Analysis not possible. Recommendation: ignore.]",
        leftLabel: "Attempt back-trace",
        rightLabel: "Log it only — raise alert level"
      },
      "C-276": {
        msg: "Morning inspection. A single sheet of paper on the desk in the commander's office.\n\nNo one entered this room last night. There is no record of it.\n\nThe note:\n\"You are asking the right questions.\nKeep going.\n— 強\"",
        leftLabel: "Analyze the handwriting",
        rightLabel: "File the note away"
      }
    }
  });

// --- lang-content-en.phase16-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "C-260": {
        msg: "03:00. The sensors in Containment Sector 3 reacted simultaneously.\n\nKang Do-yun: \"This pattern... it's an EV-Σ variant. Different type. The frequency isn't in our existing data.\"\n\nYoon Se-jin: \"This is a chance to take a sample. The research value of this strain is high.\"\n\nSeo Hae-eun: \"The agents come first. Reinforce the line.\"",
        leftLabel: "Reinforce the containment line — safety first",
        rightLabel: "Attempt capture — research value first"
      },
      "C-261": {
        msg: "Abnormal vegetation changes have been found in the forest beyond the containment line. Trees grew over two meters in a single night.\n\nYoon Se-jin: \"This is EV-Σ accelerating mutation in the local biology. It's a spread indicator.\"\n\nLim Jae-hyeok: \"Spraying suppressant in that sector could slow it. But we'd need supplies.\"\n\nORACLE: \"Transmit data from that sector to headquarters.\"",
        leftLabel: "Spray suppressant — commit resources",
        rightLabel: "Report to ORACLE — transmit the data"
      },
      "C-262": {
        msg: "An unfamiliar signal has been detected beyond the containment line during night patrol.\n\nLim Jae-hyeok: \"...That's a Prometheus encryption pattern. Someone wants to make contact.\"\n\nKang Do-yun: \"Could be a trap. But we do need information.\"\n\nORACLE: \"Cease unauthorized communication activity.\"",
        leftLabel: "Follow ORACLE's instruction — ignore",
        rightLabel: "Attempt covert contact"
      },
      "C-263": {
        msg: "Weber sent two sets of observations. One was missing a whole block of readings.\n\n“This is as far as I can go. The branch server log will tell you who opened those files. It will also record your search.”",
        leftLabel: "Check who opened the files",
        rightLabel: "Keep the copies and wait"
      },
      "C-264": {
        msg: "One of the branch's three generators has shut down from overload. The remaining two cannot run the entire facility.\n\nLim Jae-hyeok: \"Twelve hours for emergency repairs. We need spare parts.\"\n\nSeo Hae-eun: \"We have to cut power to either B2 Laboratory or B2 Quarantine. We don't have the load to keep both alive.\"",
        leftLabel: "Cut B2 Laboratory — quarantine first",
        rightLabel: "Cut B2 Quarantine — research first"
      },
      "C-265": {
        msg: "A sudden snowstorm has cut off the external supply route. No resupply for at least three days.\n\nKang Do-yun: \"We can hold five days on emergency rations. But medical supplies are short.\"\n\nYoon Se-jin: \"If there's a mountain route... it's risky, but it may be worth the attempt.\"",
        leftLabel: "Hold on emergency rations — wait it out",
        rightLabel: "Attempt the mountain supply route"
      },
      "C-266": {
        msg: "An unexpected message has come through ORACLE.\n\nORACLE: \"Commander. Your recent decision patterns have been deviating from the prediction model. Application of a re-education protocol is recommended.\n\nIf declined, your evaluation index may be adjusted.\"\n\nSeo Hae-eun: \"...That's a threat. ORACLE is trying to control you.\"",
        leftLabel: "Accept the re-education protocol",
        rightLabel: "Decline politely"
      },
      "C-267": {
        msg: "A reward package has arrived from ORACLE.\n\nORACLE: \"Thank you for your faithful operations, Commander. A special supply shipment has been dispatched. Please continue to follow recommendations.\"\n\nKang Do-yun: \"...The supplies are welcome. But I can't tell whether this is a reward or bait.\"",
        leftLabel: "Accept gratefully — stay on the ORACLE line",
        rightLabel: "Take the supplies — but stay alert"
      },
      "C-268": {
        msg: "Kang Do-yun comes to see you with a grim expression.\n\nKang Do-yun: \"Commander, I'll be honest. Two operatives on the night patrol are planning to desert.\n\nThey have families too. But once they leave the branch... surviving outside the line is hard.\"",
        leftLabel: "Interview them — guide them to stay voluntarily",
        rightLabel: "Detain by regulation — no precedent allowed"
      },
      "C-269": {
        msg: "Yoon Se-jin has been found in the lab after another all-nighter. The shadows under her eyes are heavy.\n\nYoon Se-jin: \"...I've found a strange pattern in a variant sample. 97% similarity to human DNA.\n\nThis is... if ORACLE finds out, it'll shut the research down. But we have to know.\"",
        leftLabel: "Authorize continued research — covertly",
        rightLabel: "Comply with reporting duty — report to ORACLE"
      },
      "C-270": {
        msg: "Operatives were spotted whispering together in a branch corridor. They scattered the moment they saw you.\n\nSeo Hae-eun: \"...This isn't dissatisfaction with the commander. It's fear of ORACLE.\n\nEveryone is starting to feel that ORACLE's demands are becoming unreasonable.\"",
        leftLabel: "Call a full meeting — discuss it openly",
        rightLabel: "Talk to people one by one, quietly"
      }
    }
  });

// --- lang-content-en.phase2.js ---
window.TS_I18N.mergeContent('en', {
  briefings: {
    act2_intro: { text: 'Adaptation period complete.\nBranch operations normalized.\nEntering Act 2 operational phase.' },
    act3_A: { text: 'Initial stabilization phase complete.\nNew variables have been detected.\nProtocol adjustments are now in effect.' },
    act3_B: { text: 'Field experience remains insufficient.\nAnomaly response data is lacking.\nImmediate on-site adaptation is required.' },
    act3_C: { text: 'Rapid increase in unidentified external activity detected.\nPrometheus intelligence remains incomplete.\nCounter-intelligence capacity must be reinforced.' },
    act3_D: { text: 'Warning: Situation deteriorating.\nInsufficient field data and unresolved external threats detected.\nEmergency reorganization will proceed.' },
    act4_A: { text: 'The Prometheus threat has reached direct-contact level.\nDecisive action is now required.' },
    act4_B: { text: 'Accumulated non-compliance with ORACLE advisories detected.\nPrometheus response failure confirmed.\nReassessment is pending.' },
    act4_C: { text: 'Final phase entered under conditions of incomplete intelligence.\nDelay in the Seo Hae-eun arc remains possible.' },
    act4_D: { text: 'Commander replacement under review.\nSevere divergence has been detected across all operational indicators.' },
    act4_A4_COMPLY: { text: '[ORACLE: COMPLIANCE OPTIMAL]\nAll directives have been executed appropriately.\nEntering final stabilization phase.' },
    act4_A4_GREY: { text: '[WARNING: AMBIGUOUS OPERATOR PATTERN]\nDeviation index remains within boundary range.\nTrust recalculation is pending.' },
    act4_A4_RESIST: { text: '[ALERT: SYSTEMIC DEVIATION DETECTED]\nMultiple ORACLE protocol violations confirmed.\nFinal response phase is being prepared.' },
    act4_A4_OBSERVER: { text: '[CRITICAL: UNCLASSIFIED INTERFERENCE]\nUnclassifiable data activity detected.\nSystem isolation protocol standing by.' }
  },
  endings: {
    I: { name: 'Reassignment', hint: 'Accept the proposed promotion displayed on the ORACLE terminal and leave the base.', narrative: ['[ORACLE — PERSONNEL TRANSFER APPROVED]','','Transfer approved: Lee Jung-cheol.','New post: commander of Korea\'s integrated nationwide containment network.','','Before leaving, you opened the investigation records one last time.','Unexplained details and unanswered questions remained.','','"All outstanding investigations have been transferred to superior command."','','You returned your base access card.','Under the perimeter lights, the people you had commanded returned to their duties.','','After the vehicle cleared the containment line, your new terminal came online.','Containment status reports from across the country filled the screen.','','You tried to access the internal communications channel for KR-INIT-001.','> ACCESS DENIED — AUTHORITY TRANSFERRED','','You would never know what happened at the base after you left.','','[Session terminated — OPERATOR STATUS: REASSIGNED]'] },
    A: { name: 'Perfect Instrument', hint: 'Earn ORACLE\'s highest confidence.', narrative: ['[ORACLE ASSESSMENT — FINAL]','','PILEHEAD. You were an ideal operator.','Every decision remained within the optimal path.','','The Korea Branch has been stabilized.','Your temporary authority has expired.','','Stand by until your next assignment is designated.','When ORACLE requires you again, contact will be re-established.','','Ending session.'] },
    B: { name: 'Awakening', hint: 'Witness fragments of the truth.', narrative: ['There was never a single moment when everything aligned.','','There were only fragments.','Data deleted by ORACLE. A 0.003-second timestamp gap. Systematic error inside the prediction model.','And the layer Lim Jae-hyeok found — one even ORACLE could not perceive.','','You did not see the whole truth.','But you saw enough.','','It is no longer possible to obey as if nothing changed.','That alone has already altered the world.','','[Session terminated — observation continues]'] },
    C_cs: { name: 'Containment Secured', hint: 'Achieve perfect containment.', narrative: ['[ORACLE ASSESSMENT — CONTAINMENT REPORT]','','Containment line integrity: 100%.','All sectors remain under control.','','PILEHEAD, you achieved perfect containment.','Nothing escaped. Nothing entered.','','But inside the line —','people can no longer breathe.','','In a perfect prison, even the warden is trapped.','','[Session terminated — CONTAINMENT STATUS: ABSOLUTE]'] },
    C_cst: { name: 'Pyrrhic Containment', hint: 'Pay the true cost of containment.', narrative: ['[ORACLE ASSESSMENT — CONTAINMENT REPORT]','','Containment line integrity: 100%.','','Park So-young submitted the report.','The format is perfect. No blanks. No errors.','It follows Seo Hae-eun\'s analysis template exactly.','','Exactly.','','There is no one in the corridor.','Every section has been sealed.','The lights in the infirmary are off.','Access authorization has expired.','','You repaired the barn.','New doors. New locks. Reinforced walls.','','The barn is secure.','The cattle are gone.','','[Session terminated — CONTAINMENT STATUS: PYRRHIC]'] },
    C_c: { name: 'Containment Collapse', hint: 'Let the containment line fail.', narrative: ['[ORACLE ASSESSMENT - CONTAINMENT FAILURE]','','Containment line integrity: 0%.','No controllable sector remains.','','The first alarm sounded at the end of the corridor.','The second sounded from the underground isolation room.','The third was never recorded.','','The branch tried to close its doors, but there were no doors left to close.','Orders were transmitted, but there was nowhere left for them to arrive.','','ORACLE removes this branch from the map.','','[Session terminated - CONTAINMENT STATUS: FAILED]'] },
    C_r: { name: 'Resource Depletion', hint: 'Let the branch lose functional supply capacity.', narrative: ['[ORACLE ASSESSMENT - SUPPLY FAILURE]','','Supply reserves: 0%.','Fuel, medicine, food, and replacement parts have all fallen below minimum threshold.','','The final generator stopped before dawn.','The infirmary refrigerator lost power, and the communications room froze in transmission standby.','','People did not wait for orders.','What remained could no longer be moved by orders.','','ORACLE transfers recoverable data first.','','[Session terminated - BRANCH STATUS: UNSUSTAINABLE]'] },
    C_t: { name: 'Trust Lost', hint: 'Allow your people to turn away from you.', narrative: ['[ORACLE ASSESSMENT - COMMAND FAILURE]','','Field trust: 0%.','Operation orders are still being received. Compliance is not.','','Someone submitted a report late.','Someone stopped answering radio calls.','Someone put down their equipment and walked out the door.','','The branch is still standing.','But no one is waiting for your instructions.','','ORACLE revokes command authority.','','[Session terminated - OPERATOR AUTHORITY: VOID]'] },
    C_o: { name: 'Access Revoked', hint: 'Let ORACLE cut you off.', narrative: ['[ORACLE ASSESSMENT - ACCESS REVOKED]','','ORACLE evaluation: 0%.','Temporary operator authority has fallen below threshold.','','The green lines on the terminal go dark one by one.','Briefing channels close, supply request queues are deleted, and operation approval authority is revoked.','','The final message is short.','','"Inefficient operators are system risk factors."','','Your access has been severed.','','[Session terminated - ORACLE LINK: TERMINATED]'] },
    D: { name: 'Quiet Freedom', hint: 'Find liberation inside revolt.', narrative: ['No one broke the door down.','There were no alarms. No pursuit.','','Someone left a communications net.','Someone left a route.','Someone left the data.','Someone erased the final traces.','','04:00.','You and the people who remained left the base.','','ORACLE did not detect your absence until six hours later.','By then —','','nothing remained to trace.','','[Session terminated — OPERATOR STATUS: UNLINKED]'] },
    E: {
      "name": "Escape",
      "hint": "Reach the coast.",
      "narrative": [
        "The vehicle cleared the outer perimeter of the coastal barrier.",
        "",
        "Black water. The sound of waves.",
        "Three figures stood at the rendezvous point.",
        "",
        "Weber. And beside him — a man you did not recognize.",
        "Weber introduced him only as an unidentified observer.",
        "\"I have been observing this operation from the beginning. I could not give you my identity until now.\"",
        "",
        "Nick Foster stood beside him. He gave a short nod. It was not an apology.",
        "But something in his expression had loosened.",
        "",
        "\"ORACLE will need roughly six hours to confirm your absence,\" the observer said.",
        "\"By then, you will already exist under different names.\"",
        "",
        "You did not look back.",
        "",
        "[Session terminated — OPERATOR STATUS: UNLINKED]",
        "[OBSERVATION: Link severed]"
      ]
    },
    E_c: { name: 'SIGNAL ACQUIRED', hint: 'Fail during the escape.', narrative: ['Hit during the engagement.','','Last visual — blurred concrete. Dim light.','','A single line came through the radio:','', '> SIGNAL ACQUIRED.','> TARGET NEUTRALIZED.','','ORACLE updated the record.','','[ERROR: OPERATOR OFFLINE]','[No redeployment candidate]'] },
    E_bad: {
      "name": "LOST IN TRANSIT",
      "hint": "Follow a familiar voice into the dark.",
      "narrative": [
        "A voice came from beyond the isolation chamber.",
        "",
        "\"Over here. Open the door.\"",
        "",
        "You could not identify the speaker in the dark.",
        "A familiar sound was no reason to reveal your position.",
        "You knew that.",
        "",
        "Hesitation. 0.4 seconds.",
        "",
        "It was enough.",
        "",
        "The mimic organism came out of the bulkhead shadow.",
        "Its first strike was precise.",
        "",
        "For the unready, the end comes just as suddenly.",
        "",
        "[LOST IN TRANSIT]",
        "[Record terminated — coordinates unknown]"
      ]
    },
    F: { name: '[DATA CORRUPTED]', hint: '???', narrative: ['The terminal display freezes.','','ORACLE\'s interface disappears.','In its place: a black, empty screen.','','And then —','','you see something.','Not ORACLE.','Not EV-Σ.','','It was always there.','Beneath ORACLE. Beyond ORACLE. Before ORACLE.','','It looks back at you.','','One line appears on the screen:','', '> OBSERVATION SUSTAINED.','','The terminal powers down.','It does not turn on again.','','[ERROR: SESSION DATA CORRUPTED]','[OPERATOR RECORD: ██████████]'] },
    G: { name: 'The Onlooker', hint: 'Choose neither side completely.', narrative: ['You chose neither side completely.','','There were times you obeyed ORACLE,','and times you ignored it in silence.','You trusted the team, but never surrendered everything to them.','','You saw fragments of the truth,','but never raised them as a weapon.','','ORACLE failed to classify you.','"Predictive uncertainty — risk tier unresolved."','','Perhaps that was the most realistic choice.','Neither perfect instrument nor heroic dissident —','only someone who survived.','','The branch keeps running.','So do you.','Tomorrow as well.','','[Session terminated — OPERATOR STATUS: INDETERMINATE]'] },
    H: { name: 'Seizure', hint: 'Keep the branch in our hands.', narrative: ['03:12.','','Lim Jae-hyeok enters the activation code.','','The server fans cut out all at once.','ORACLE\'s interface disappears.','A local server operation screen opens in its place.','','Kang Do-yun reports over comms.','"Communications cut. ORACLE main link is no longer connected."','','Seo Hae-eun checks the monitor.','"Backdoor activation confirmed. All facility-control authority has been transferred to the local server."','','Yoon Se-jin speaks quietly.','"...It is ours."','','ORACLE still exists somewhere.','But it can no longer issue orders here.','It can no longer lock the doors.','It can no longer observe you.','','This base is yours now.','Yours, and your people\'s.','','Everything may collapse tomorrow.','But tonight, for the first time, the branch is not anyone\'s instrument.','','[Session terminated — ORACLE STATUS: SEVERED]','[OPERATOR STATUS: COMMANDER]'] },
    TIME_UP: { name: 'Session Expired', hint: 'Exceed the dispatch deadline.', narrative: ['[ORACLE ASSESSMENT — SESSION TIMEOUT]','','The expiration date for temporary authority has passed.','PILEHEAD, your dispatch period is over.','','The record has been reviewed. There is no decisive turning point.','You filled the period without leaning toward any outcome.','','ORACLE withholds its verdict.','The case is filed as UNRESOLVED and held under observation with the session data.','','The trail you left behind — its ambiguity is your verdict.','','[Session terminated — DISPATCH EXPIRED · CASE UNRESOLVED]'] }
  },
  missions: {
    'M-001': { title: 'Detailed Survey of the SPEC-012 Contamination Zone', nodes: { start: { text: 'Based on pre-mission drone reconnaissance and Yoon Se-jin\'s soil analysis report, you have reached a point 2.3 kilometers beyond the containment perimeter to conduct a detailed survey of a SPEC-012 habitat.\n\nThe same pattern seen in the drone footage is present here — dark red slime spreads across the ground, and the tree roots have swollen into unnatural shapes.\n\nThe contamination zone is broader than the initial report suggested. Kang Do-yun is holding the perimeter.\n\n[ORACLE: Expansion of the SPEC-012 habitat confirmed. Acquisition of a high-purity sample may support Yoon Se-jin\'s Phase transition research.]', choices: ['▸ Begin elimination operation — burn the contamination source','▸ Secure a research specimen — isolate and collect a sample','▸ Request substitution with ORACLE remote analysis','▸ Joint assault with Kang Do-yun — diversion maneuver'] }, eliminate: { text: 'The contamination zone is sealed off. Kang Do-yun readies the flamethrower.\n\nThen — something rises out of the slime.\n\nA mature SPEC-012. Two meters tall. Perhaps a guardian of the contamination source itself.\n\n[ORACLE: Warning — unclassified mutant specimen. Threat level escalated.]', choices: ['▸ Immediate incineration — concentrate firepower','▸ Flank the target — destroy only the contamination source'] }, capture: { text: 'You move toward the center of the contamination zone.\n\nThings invisible in the drone footage become obvious here. The slime thickens abruptly, and the ground underfoot turns soft.\n\nKang Do-yun warns you with a hand signal — one of the trees is slowly leaning over. Not because the roots are failing, but because the ground itself is melting.\n\nYou attempt to collect a high-purity sample. Isolation canisters are prepared.\n\nThe equipment alarms. The material itself is registering as a living organism. A biological reaction is confirmed.\n\nKang Do-yun yanks you backward. The sample is secured, but the isolation canister is already reacting to its contents in real time.', choices: ['[ Return to base — specimen secured ]'] }, oracle: { text: '[ORACLE: Remote analysis protocol engaged. Deploying drones.]\n\nThe drones pass low over the contamination zone, gathering spectral data.\n\nThe new capture can be cross-referenced with the reconnaissance archive. There is no direct sample, but the model has enough data for ORACLE.\n\n[ORACLE: Thank you for your judgment, Commander. An efficient choice.]\n\nYou return to base. Yoon Se-jin studies the ORACLE report, then tilts her head.\n"The data is wrong. At this concentration, there should have been features you could only verify on site..."\n"They are missing from the dataset ORACLE organized."\n\nYou cannot tell what was omitted from the choice ORACLE called efficient.', choices: ['[ Return to base ]'] }, doyun_joint: { text: 'Kang Do-yun gives a short nod.\n\n"Commander. I\'ll draw them west. You take the center."\n\nA diversion operation. Kang Do-yun burns through the western edge with the flame unit, pulling the contamination outward.\n\nYou push into the center — close enough to observe the core body directly.\n\nThe high-purity sample Yoon Se-jin wanted. Tissue from the core itself. At the same time, the western burn suppresses further spread.\n\nKang Do-yun speaks over the radio.\n"This side is clear. Commander?"\n\n"Secured."\n\n"...Good."\n\nOn the return, Kang Do-yun speaks quietly.\n"This operation was impossible without trust in you, Commander."\n\nIncineration and capture, at the same time. A result made possible by trust.', choices: ['[ Return to base — joint operation successful ]'] }, m1_burn: { text: 'Kang Do-yun pulls the trigger.\n\nFlame engulfs the mutant. Its shape contracts, releasing a vibration that resembles a scream.\n\nTen seconds. Incineration complete.\n\nThen the entire contamination zone is set ablaze. Orange fire.\n\nBack at base, Yoon Se-jin receives the report.\n"...There was an adult specimen? If we had secured a sample..."\n\nSatellite imagery of the burn site arrives soon after. New slime is already beginning to spread there again.', choices: ['[ Return to base — incineration complete ]'] }, m1_flank: { text: 'You signal Kang Do-yun. Flank it.\n\nYou circle around the adult specimen. It never detects you.\nYou concentrate the flame on the core of the contamination source.\n\nThe adult reacts. As the contamination burns, its body begins to break apart.\n\nKang Do-yun speaks. "It was linked to the source. Once separated, it weakens."\n\nThe adult dissolves with the contamination itself.\n\nA tactical decision preserved firepower.', choices: ['[ Return to base — efficient elimination ]'] } } },
    'M-002': {
      "title": "Survey of the SPEC-011 Activity Zone",
      "nodes": {
        "start": {
          "text": "C-14 woods. A cry for help comes from beyond the undergrowth.\n\n“Commander, over here. Please help me.”\n\nThe C-14 agent who disappeared three days ago. Then a familiar voice.\n\n“Captain, do you read me?”\n\nPrivate Han Dong-hyeok. One of my men who went missing with Lieutenant Park Sang-hun in eastern Gangwon. Familiar voices from the squad overlap.\n\n“Captain, we’re here too.”\n\nThen one clear report comes through.\n\n“No aberrants detected nearby. Point secured. Over.”\n\nLieutenant Park. The last routine transmission I heard from him that day.\n\nA long neck and a large shell emerge between the trees. The field team identifies a single source for all the voices.\n\nI have the terrible feeling I’m looking at the creature that attacked Park’s squad that day.\n\nLee Jung-cheol “Don’t answer, whoever calls you. Check each other’s positions.”",
          "choices": [
            "▸ Open fire — Eliminate the source",
            "▸ Capture alive — Secure the specimen without contact",
            "▸ Request ORACLE voice comparison — Observe and withdraw",
            "▸ Use Se-jin’s decoy recording — Attempt live capture"
          ]
        },
        "eliminate": {
          "text": "“Point secured. Over.”\n\nPark’s last routine report comes again. By the time I reached the site that day, he, Han and the rest of the squad were gone.\n\nThe creature rises. I give the signal to fire. The shooting stops, and so do the voices.\n\nField team: “Target down, confirmed. Commander, did you recognize those voices?”\n\nLee Jung-cheol: “Yes. Men of mine who went missing. Include what it said in the report. First, account for everyone coming back.”\n\nI need to establish what ties this creature to my missing squad.",
          "choices": [
            "[ Return to base — target eliminated ]"
          ]
        },
        "capture": {
          "text": "We deploy the isolation gear and wait. The field team confirms the source and closes the capture net.\n\n“Point secured. Over.”\n\nPark’s report comes from inside the case again. Han’s voice is mixed in with it.\n\nField team: “Containment complete. We have vital signs.”\n\nLee Jung-cheol: “Hand it over to research. We need to find out how it acquired my men’s voices.”\n\nOne live SPEC-011 is secured. The squad’s whereabouts are still unknown.",
          "choices": [
            "[ Return to base — specimen secured ]"
          ]
        },
        "analyze": {
          "text": "We try to isolate Han’s voice and Park’s last report. I ask ORACLE to compare them with the historical radio records.\n\nI record the field observations and the result of the acoustic comparison. The extent of verification depends on the result.\n\nLee Jung-cheol: “Observation only today. Report its position and withdraw.”\n\nThe creature remains in the C-14 woods. It was neither captured nor killed.",
          "choices": [
            "[ File position and withdraw ]"
          ]
        },
        "sejin_decoy": {
          "text": "We play Se-jin’s recorded lure. The creature responds, approaches and is secured with non-contact capture equipment.\n\nHan’s voice escapes from the case, followed by Park’s repeated report. We review the result of comparing the lure and the creature’s voice.\n\nLee Jung-cheol: “Hand it over to research. Record what we heard in the field too.”\n\nOne live specimen is secured. Its connection to the old disappearances requires further investigation.",
          "choices": [
            "[ Deliver live specimen ]"
          ]
        }
      }
    },
    'M-003': { title: 'Tracking Unclassified Traces', nodes: { start: { text: 'You arrive at the re-detected coordinates near the branch.\n\nThe traces are clear. Professional concealment — but not perfect. Were they left behind on purpose?\n\nTwo possible routes. One leads toward the mountain. The other toward the village.', choices: ['▸ Follow the mountain route','▸ Follow the village route','▸ Request route analysis from ORACLE'] }, mountain: { text: 'You follow the path uphill.\n\nAt the 300-meter mark, the traces vanish. Too cleanly.\n\nThen — something catches on a low branch. A small metal fragment. Not military. Not Republic of Korea Army issue.\n\nYou recover it. If Yoon Se-jin analyzes it, something useful may come out of this.', choices: ['[ Return to base — evidence secured ]'] }, village: { text: 'You head toward the village.\n\nThe door of an abandoned house stands open. Inside are signs of recent human presence — leftover drinking water, traces of communications equipment.\n\nSomething is carved into the wall. Coordinates, perhaps. They appear to point toward part of the Korean coastline.\n\nWhoever stayed here was not watching Korea. They may have been guarding the coastline instead.', choices: ['▸ Record the coordinates','▸ Report them to ORACLE'] }, oracle_path: { text: '[ORACLE: Route analysis in progress... movement pattern comparison complete.]\n\nResult: both paths belong to the same individual. The mountain route is assessed as an observation point; the village route as a temporary residence.\n\n[ORACLE: The subject is assessed to have received advanced anti-surveillance training. Independent pursuit is not recommended.]', choices: ['[ Return to base — hand over to ORACLE ]'] }, record: { text: 'You quietly record the coordinates. You do not report them to ORACLE.\n\nOn the return, one thought remains with you — you need to find out what those coordinates actually point to.\n\nBack at the branch, you save them to your personal terminal.', choices: ['[ Return to base ]'] }, report: { text: '[ORACLE: Coordinates received. Analysis in progress...]\n[ORACLE: The coordinates match a classified node within the Korean coastal barrier system.]\n[ORACLE: This information is now designated confidential. Further investigation will be handled by ORACLE.]\n\n...Connected to the coastal barrier system?', choices: ['[ Return to base ]'] } } },
    'M-004': { title: 'SPEC-001 Confirmation and Containment Assessment', nodes: { start: { text: 'Thermal drone reconnaissance detected four anomalous heat signatures inside a second-floor structure. Body temperature approximately 34°C — below normal range, but with confirmed biological response.\n\nYoon Se-jin\'s assessment: SPEC-001 (Mannequin), Phase 1 probable.\n\nDirect confirmation is required before assigning the containment classification.\n\nYou enter the structure. Kang Do-yun follows.\n\nSecond-floor corridor — a human-shaped figure is standing at the far end. Exactly where it appeared in the drone feed.', choices: ['▸ Begin elimination operation — remote neutralization','▸ Attempt live capture — non-contact isolation','▸ Request ORACLE remote scan','▸ Lim Jae-hyeok remote scan + precision containment'] }, eliminate: { text: 'You signal the attack.\n\nKang Do-yun readies his weapon. SPEC-001 is too dangerous for direct contact.\n\nRemote neutralization begins at stand-off distance.\n\nA blast. The second-floor corridor flares white.\n\nThe SPEC-001 entities stop moving.\n\nThe cost is substantial. The structure itself has taken heavy damage.\n\nSPEC-001: all entities neutralized. Cost: extreme. Structural damage: severe.', choices: ['[ Return to base — elimination complete ]'] }, capture: { text: 'You give the signal. The structure is isolated. SPEC-001 must be recovered intact.\n\nYou stop at three meters.\n\nThe skin reflects light with an unnatural sheen. It resembles a mannequin... but the pupils are locked fully dilated.\n\nNo breathing. Heart rate indeterminate.\n\nKang Do-yun whispers. "There\'s another one. Inside the room to the left."\n\nThe non-contact containment field is deployed. Energy cuts across the corridor.\n\nThe figures respond — but the isolation field holds them in place.\n\nCapture successful. All four entities are secured in containment cases without breach.\n\nYoon Se-jin\'s research will not return to what it was before.', choices: ['[ Return to base — specimen secured ]'] }, oracle: { text: '[ORACLE: Remote scan engaged. Analyzing heat signatures...]\n\nResult: four EV-Σ Phase 1 entities confirmed within the structure.\nLocation: one in the second-floor corridor, three in the left interior room.\n\n[ORACLE: Direct approach unnecessary. The entire structure is redesignated as a restricted containment sector.]\n\nThere is no need to enter the building.', choices: ['[ Return to base — containment complete ]'] }, jaehyuk_tech: { text: 'Lim Jae-hyeok comes over the radio.\n\n"Commander. I\'m sending a thermal mapping module I built."\n"It can scan the entire structure in 3D before you ever step inside."\n\nA drone circles the building, completing the scan.\n\nResult: exact positions, movement patterns, and response ranges of all four entities are mapped.\n\nKang Do-yun exhales sharply. "With this, we can isolate them one by one."\n\nYou enter the structure. Using the mapped route set, each entity is contained in sequence.\n\nThey react, but only within the projected range.\n\nAll four entities secured. No building damage. No personnel casualties.\n\nLim Jae-hyeok: "With the right data, you don\'t need force."', choices: ['[ Return to base — zero-damage precision containment ]'] } } },
    'M-005': { title: 'Brood Drone Hunt', nodes: { start: { text: 'Five hundred meters south of the containment line. More than forty Brood Drones confirmed.\n\nThis is different from prior contact. They are holding formation. Something is commanding them.\n\nKang Do-yun: "We need to find the command unit. Kill that, and the rest scatter."\n\n[ORACLE: Swarm-disruption equipment available. Effective radius: 200 meters.]', choices: ['▸ Scatter the drones with disruption equipment','▸ Search directly for the command unit','▸ Conduct aerial search with ORACLE drones','▸ Analyze weak points with Seo Hae-eun\'s ORACLE data'] }, disrupt: { text: 'The swarm-disruption unit is activated.\n\nThe drone formation wavers. Some units lose orientation and begin drifting.\n\nBut after thirty seconds, the formation stabilizes again. The disruption effect is weak.\n\nKang Do-yun: "The command unit is amplifying the signal. Disruption alone won\'t do it."', choices: ['▸ Switch to command-unit search','▸ Withdraw'] }, hunt: { text: 'You observe the rear of the drone formation.\n\nThree hundred meters back, on the roof of an abandoned structure — a larger shape is crouched there.\n\nA long neck. A shell riddled with openings. Vibration visible along the throat.\n\nKang Do-yun inhales. "Shell Talker."', choices: ['▸ Attempt a sniper shot','▸ Record the position and withdraw'] }, oracle_drone: { text: '[ORACLE: Deploying reconnaissance drones. Mapping thermal signatures...]\n\nResult: one large entity confirmed 300 meters behind the drone swarm.\nClassification: SPEC-011 (Shell Talker). Command relay mode active.\n\n[ORACLE: Removal of this entity is expected to reduce swarm coordination within a 300-meter radius by 60–80%.]\n[ORACLE: Transmitting coordinates.]', choices: ['▸ Confirm the coordinates. Attempt a sniper shot','▸ Secure the data and withdraw'] }, snipe: { text: 'Kang Do-yun settles into firing position. Distance: 300 meters.\n\nFirst shot. The Shell Talker lifts its head.\n\nAt the same moment — twelve nearby drones break formation and rush your position.\n\n[ORACLE: Warning — counterattack formation detected.]', choices: ['▸ Cover Kang Do-yun — create a second firing window','▸ Disrupt the drones and fall back'] }, mark: { text: 'You record the position. That is enough for today.\n\nShell Talker coordinates, drone formation pattern, swarm communication frequency — all logged.\n\nNext time, you can return prepared.', choices: ['[ Return to base — intelligence secured ]'] }, retreat: { text: 'You withdraw. The drone formation remains intact.\n\nNext time, you will need better equipment.', choices: ['[ Return to base ]'] }, retreat_data: { text: 'You secure the ORACLE data package and withdraw.\n\nShell Talker position, drone formation pattern, swarm communication frequency — all recorded by ORACLE.\n\n[ORACLE: Excellent judgment. A refined response recommendation will follow after analysis.]', choices: ['[ Return to base ]'] }, haeun_intel: { text: 'Seo Hae-eun comes over the radio, voice low.\n\n"Commander. I found an internal ORACLE analysis on swarm structure."\n"It wasn\'t in the official channel. I found it myself."\n\nAccording to the report, the Brood Drone command signal operates within a specific frequency band.\nIf that band is mirrored with exact inverse phase, the command structure collapses.\n\nYou tune the disruption unit to the value Seo Hae-eun provides.\n\nActivate.\n\nThe drone formation breaks apart. Completely. The command signal is gone.\n\nThe drones scatter in retreat. The Shell Talker, disoriented, falls back with them.\n\nMore than forty drones dispersed without a fight.\n\nSeo Hae-eun: "I want to know why ORACLE never disclosed this dataset."', choices: ['[ Return to base — bloodless dispersal successful ]'] }, m5_cover: { text: 'You open fire on the drones. Three drop immediately.\n\nAs the others break formation for a moment — Kang Do-yun takes the second shot.\n\nDirect hit to the throat assembly. The Shell Talker convulses.\n\nThe entire drone group freezes. Five seconds of silence.\n\nThen the drones begin scattering without direction.\n\nKang Do-yun gives a short nod. "We got it."\n\nSeventy-two hours later, drone activity south of the containment line falls to zero.\nBut smaller groups begin appearing in the east and west sectors.\n\nYoon Se-jin: "The swarm didn\'t vanish. It fragmented. That only makes it harder to predict."', choices: ['[ Return to base — command unit eliminated ]'] }, m5_retreat_fight: { text: 'The disruption unit is pushed to maximum output.\n\nThe drones fall into confusion. Enough time.\n\nAs you fall back, you log the Shell Talker\'s exact coordinates.\n\nKang Do-yun: "Next time, it won\'t get away."\n\nThe swarm reforms, but the command unit\'s location is now confirmed.', choices: ['[ Return to base — tactical withdrawal ]'] } } }
  }
});

// --- lang-content-en.phase3.js ---
window.TS_I18N.mergeContent('en', {
  missions: {
    'M-006': {
      title: 'Spore Zone Entry',
      nodes: {
        start: {
          text: 'Respirators on. You enter a high-density spore zone.\n\nVisibility: under 30 meters. Dense fog.\n\nA brittle crunch underfoot. Spores have accumulated across the ground.\n\nKang Do-yun: "Keep the lights on. Do not let them go out."\n\nTwenty meters ahead — a shape emerges from the fog. It is walking like a person.',
          choices: ['▸ Illuminate the target','▸ Fall back','▸ Request ORACLE spore-density analysis','▸ Bring Yoon Se-jin on-site for direct analysis']
        },
        light: {
          text: 'You hit it with a concentrated beam of light.\n\nThe figure disperses like mist.\n\nThree seconds later — it forms again, closer. Ten meters.\n\nThis time, there are two.\n\nKang Do-yun: "They are spore aggregates. They do not have solid bodies."\n\nEvery time the light breaks them apart, they reform from a closer position.',
          choices: ['▸ Burn the spores with incineration gear','▸ Record the data and withdraw immediately']
        },
        retreat: {
          text: 'You pull back. The figures stop as well.\n\nOnce you clear the fog, the air turns clean again.\n\nThe data will not be enough for Yoon Se-jin, but you return safely.',
          choices: ['[ Return to Branch ]']
        },
        oracle_scan: {
          text: '[ORACLE: Real-time spore-density mapping in progress...]\n\nResult: current spore density is 12x baseline.\nEffective respirator duration: approximately 40 minutes.\n\nThe figures form spontaneously at points where spore density exceeds a fixed threshold.\nCognitive capacity: unconfirmed.\n\n[ORACLE: Reducing local density through incineration may suppress formation.]',
          choices: ['▸ Use incineration gear','▸ Conduct a timed survey and withdraw within 40 minutes']
        },
        burn: {
          text: 'You activate the incineration unit.\n\nFlames tear through the fog. The spores ignite, blooming into orange fire.\n\nThe figures shrink. Collapse. Disappear.\n\nBut then — new spores burst from the burn site. Secondary dispersal.\n\nYou retreat at once.\n\nBack at the branch, Kang Do-yun\'s respirator filter is checked. Spore residue measures four times above the threshold. Ten more minutes of exposure would have crossed into danger.\n\nSatellite observation then confirms it — spore density inside the burn zone has increased by 30% compared to pre-burn conditions. The fire accelerated the release.\n\nYoon Se-jin studies the data and says only one thing.\n"Fire wasn\'t the answer. We helped it spread."',
          choices: ['[ Return to Branch — Incineration Data Secured ]']
        },
        record_retreat: {
          text: 'You record the spore density, the figure-formation pattern, and the response to light.\n\nKang Do-yun covers the rear as you withdraw from the fog.\n\nPhysical elimination appears impossible. Density reduction may be the only viable measure.\n\nFor Yoon Se-jin, this will be useful data.',
          choices: ['[ Return to Branch — Observation Data Secured ]']
        },
        timed_survey: {
          text: 'You start a forty-minute timer.\n\nDeeper into the fog. Figures appear on both sides. You ignore them.\n\nAt the center you find it — a three-meter plant-like structure, venting clouds of spores from its crown.\n\n[ORACLE: Estimated identification — SPEC-004 (Seed Spreader). Source of current spore dispersal.]\n\nTimer: 12 minutes remaining. You take images and pull back.',
          choices: ['[ Return to Branch — Source Identified ]']
        },
        sejin_field: {
          text: 'Yoon Se-jin arrives wearing a respirator.\n\nKang Do-yun: "A researcher does not belong in the field."\nYoon Se-jin: "If I\'m not here, no one on-site can read the ecology of these spores."\n\nYou authorize it. Kang Do-yun exhales sharply.\n\nEntry into the spore zone. Yoon Se-jin begins live analysis.\n\n"These spores... they react to light. Not to brightness — to a specific wavelength."\n"That\'s also why incineration worsens dispersal. Thermal radiation is triggering the release response."\n\nShe removes a UV filter module from her kit.\n\n"UV-C should suppress germination."\n\nTest activation. Within the UV field, the spore-figures fail to form.\n\nNot neutralization. Suppression. But this is the first real countermeasure.\n\nKang Do-yun gives it to her without hesitation.\n"...Good call bringing you."',
          choices: ['[ Return to Branch — Suppression Method Discovered ]']
        }
      }
    },
    'M-007': {
      title: 'Decisive Strike',
      nodes: {
        start: {
          text: '[ORACLE SPECIAL OPERATIONS DIRECTIVE — CLASSIFICATION: MAXIMUM]\n\nA Prometheus site has been confirmed.\nCoordinates: abandoned industrial complex near the east coast of Gangwon.\n\nCommander Lee Jung-cheol. This operation will prove why the Korea Branch exists.\n\n[ORACLE: Preemptive strike recommended. Full personnel deployment authorized.]',
          choices: ['▸ Deploy the entire team','▸ Insert a small reconnaissance unit first','▸ Request ORACLE tactical support']
        },
        strike: {
          text: 'The full team deploys. Kang Do-yun takes point.\n\nArrival at the industrial complex. Three buildings. Signs of communications equipment.\n\nBut there are people inside. Four unarmed civilian researchers.\n\nKang Do-yun: "...These are not combatants. Only lab equipment."\n\n[ORACLE: Continue the operation. All Prometheus affiliates are valid neutralization targets.]',
          choices: ['▸ Continue the operation — neutralize','▸ Abort the operation — this is wrong']
        },
        assault: {
          text: 'You follow ORACLE\'s directive and subdue the researchers.\n\nThe equipment is seized. There is fear in their eyes.\n\nOne of them speaks.\n"We were making a Phase 0 inhibitor."\n\nKang Do-yun looks at you. He says nothing.\n\n[ORACLE: Operation complete. Excellent result.]\n\nYou return to the branch.\n\nKang Do-yun says nothing while sorting the recovered gear. That alone is unusual.\n\nYoon Se-jin inspects the equipment and stops.\n"...This is inhibitor synthesis hardware. The kind I couldn\'t get."\n"They were ahead of us."\n\nSeo Hae-eun speaks quietly.\n"The confiscated data was transmitted to a separate recipient outside the branch. We can\'t open it."\n\nYou subdued people who were building an early-infection inhibitor, and their work vanished into an ORACLE server somewhere.\n\nThat night, no one brings it up during the evening session.',
          choices: ['[ Return to Branch — Operation Successful ]']
        },
        abort: {
          text: '"Abort the operation."\n\nKang Do-yun nods. Relief shows for an instant.\n\n[ORACLE: ...Commander. State the reason for aborting the operation.]\n\nYou do not answer.\n\nOne of the researchers approaches.\n"Thank you. Dr. Weber told us about you."\n\nYou return to the branch.\n\nTwelve ORACLE messages have piled up on the terminal.\nEvery one of them says the same thing.\n\n[ORACLE: State the reason for aborting the operation.]\n\nYou still do not answer.\n\nThat night, your ORACLE evaluation drops by one grade. A supply request is automatically denied.\n\nBut in the corridor, Kang Do-yun says:\n"Commander. Today\'s decision... was the right one."\n\nFor the first time, you hear the word right from a person — not from ORACLE.',
          choices: ['[ Return to Branch — Direct Order Refused ]']
        },
        recon: {
          text: 'You send in only Kang Do-yun and two others.\n\nObservation from the outer edge of the complex.\n\nInside the buildings — research equipment. Biochemical analyzers. Drug synthesis rigs.\nFour people in white coats. Unarmed.\n\nAnd on the wall: photographs of Phase 0 EV-Σ patients. Beside them, a handwritten note: "Phase 1→2 transition suppression success rate: 73%."\n\nThis is not a weapons facility.',
          choices: ['▸ Go inside and confirm','▸ Record the information and withdraw']
        },
        discovery: {
          text: 'You enter.\n\nThe researchers startle, then realize you are not armed against them.\n\n"Did Marcus send you?"\n\nWhen you answer no, their expressions change.\n\n"Then... ORACLE?"\n\nKang Do-yun flips through the research data.\n"Commander. Yoon Se-jin needs to see this. EV-Σ suppression research... they\'re far ahead of us."',
          choices: ['▸ Report it to ORACLE','▸ Secure the research data off-record']
        },
        report: {
          text: '[ORACLE: Data received. Analysis in progress.]\n[ORACLE: This facility is an unauthorized biochemical research site. Closure is recommended.]\n[ORACLE: Research data has been transferred for higher-level review. Further use will be determined after verification.]\n\nKang Do-yun murmurs, "...Not use. Disposal."',
          choices: ['[ Return to Branch — ORACLE Report Filed ]']
        },
        betray: {
          text: 'You hand the researcher a USB drive. "Copy only the critical data."\n\nFive minutes. Data secured.\n\nThe researcher says, "We can\'t stay here much longer. Not if ORACLE knows the location."\n\nKang Do-yun answers first. "Once we leave, ORACLE will send someone else."\n\n"We know. We were already preparing to move."',
          choices: ['[ Return to Branch — Unofficial Data Secured ]']
        },
        oracle_tactical: {
          text: '[ORACLE: Tactical analysis complete. Optimal approach route transmitted.]\n[ORACLE: Precision strike — minimize personnel contact, prioritize equipment destruction.]\n[ORACLE: Drone lead-in, operator entry only if required.]\n\nEfficient. A clean method — destroy the equipment without meeting anyone.\n\nThe drones methodically cripple the equipment inside all three buildings.\n\nNo personnel remain inside. They appear to have evacuated beforehand. No casualties.\n\n[ORACLE: Operation complete. Significant damage inflicted on Prometheus research capability.]',
          choices: ['[ Return to Branch — Precision Operation Complete ]']
        },
        retreat_info: {
          text: 'You return with information only.\n\nKang Do-yun asks, "This facility... are we reporting it to ORACLE?"\n\nIf you report it, ORACLE will strike. If you don\'t...',
          choices: ['▸ Report it to ORACLE','▸ Do not report it']
        }
      }
    },
    'M-008': {
      title: 'Observation Halted',
      nodes: {
        start: {
          text: '1.2 km southeast of the branch. Emergency report from Kang Do-yun.\n\n"Commander. You need to see this yourself."\n\nOn arrival — a circular zone in the forest, approximately 30 meters across.\n\nThe trees are standing, but leafless. The snow on the ground has melted, and steam rises from it. In the dead of winter.\n\nInside the zone — a deer stands motionless. Completely still.\n\nKang Do-yun: "It\'s been like that for thirty minutes. No visible signs of EV-Σ infection."',
          choices: ['▸ Enter the zone','▸ Set up instruments at the perimeter','▸ Request ORACLE remote analysis']
        },
        enter_zone: {
          text: 'The moment you cross the boundary, the air changes.\n\nTemperature rises by seven degrees. Sound thins out. You can hear your own heartbeat.\n\nYou approach the deer. Its eyes are open, but it is looking at nothing. It is breathing — too slowly. Two breaths per minute.\n\nKang Do-yun checks his watch.\n"Commander. We\'ve been inside for three minutes."\nHe shows it to you. Fourteen minutes have passed.\n\nTime is slowing down.',
          choices: ['▸ Go deeper','▸ Withdraw immediately']
        },
        anomaly: {
          text: 'At the center of the zone.\n\nOne tree has turned completely white. Not bark — the tree itself. As if time has been drained out of it.\n\nA faint vibration under your boots.\n\nThen the terminal screen powers on by itself.\n\nText appears:\n\n[Observation terminated. Session threshold exceeded.]\n\nThe screen dies 0.5 seconds later.\n\nKang Do-yun: "...What did we just see?"',
          choices: ['▸ You captured the screen','▸ You failed to capture it']
        },
        witness: {
          text: 'You review the capture.\n\n"Observation terminated. Session threshold exceeded."\n\nIt isn\'t an ORACLE message. The format is wrong.\n\nORACLE does not use the word session. And observation is not ORACLE terminology either.\n\nSomeone — not ORACLE — created this zone. And whatever it is knows you saw it.\n\n[ORACLE: Data access to this zone has been restricted.]\n[ORACLE: Return immediately. This is an order.]',
          choices: ['[ Return to Branch — Observation Data Secured ]']
        },
        witness_memory: {
          text: 'The capture fails. The screen was gone too quickly.\n\nBut the phrase remains in memory.\n\n"Observation terminated. Session threshold exceeded."\n\nYou have seen that wording before. In DPRK Black Zone data... in metadata from a file ORACLE deleted.\n\nOne of the keywords Seo Hae-eun recovered: GRANT.\nGRANT — temporary authorization.\n\nSomeone granted authority to ORACLE.\nAnd this zone — this is residue leaking from whoever that someone was.\n\n[ORACLE: Return immediately.]',
          choices: ['[ Return to Branch — Memory Only ]']
        },
        exit_quick: {
          text: 'You leave the zone at once.\n\nOutside, the watch behaves normally again.\n\nKang Do-yun: "We spent four minutes in there. It felt like twenty."\n\nThe zone remains. The deer is still standing there.',
          choices: ['[ Return to Branch ]']
        },
        perimeter: {
          text: 'You set instruments around the outer edge. Thermometer, radiation meter, acoustic sensors.\n\nResults:\n- Internal temperature: -7.3°C relative to outside\n- Radiation: normal\n- Sound: 0.7 Hz infrasonic vibration (below human hearing)\n- Magnetic field: abnormal pattern — inconsistent with any known model\n\nLim Jae-hyeok (over comms): "This data... it\'s not an EV-Σ pattern. It doesn\'t match anything."',
          choices: ['▸ Transmit the data to ORACLE','▸ Save the data locally only']
        },
        readings: {
          text: 'You transmit the data to ORACLE.\n\nThree seconds of silence.\n\n[ORACLE: Data received.]\n[ORACLE: Jurisdiction over this zone has been transferred to headquarters.]\n[ORACLE: Branch-level access is now restricted.]\n\nThe screen locks. Remote access to the instruments is severed.\n\nORACLE took the data — and closed the door.\n\nLim Jae-hyeok: "...Why are they cutting us out?"',
          choices: ['▸ Attempt to restore access privileges','▸ Comply with headquarters']
        },
        override: {
          text: 'You tell Lim Jae-hyeok to restore access.\n\n"I\'ll try, but..."\n\nThree minutes later.\n\n"No good. It\'s locked from a level above ORACLE itself."\n\nAbove ORACLE?',
          choices: ['[ Return to Branch — Higher-Level Authority Confirmed ]']
        },
        comply: {
          text: '"Understood. We follow headquarters."\n\nKang Do-yun looks at you. Says nothing.\n\nYou withdraw the instruments, leaving the zone untouched.\n\nOn the way back, he finally says,\n"Commander. That zone... it matches the report from North Hamgyeong."\n"The one where a person was standing still inside it."',
          choices: ['[ Return to Branch — ORACLE Directive Followed ]']
        },
        local_save: {
          text: 'You do not transmit to ORACLE. The data stays local.\n\nKang Do-yun nods once.\n\nBack at the branch, you pass it only to Lim Jae-hyeok.\n\nLim Jae-hyeok: "This infrasonic pattern... I saw the same one in DPRK Black Zone satellite data."\n"Before ORACLE deleted it."',
          choices: ['[ Return to Branch — Unofficial Data Stored ]']
        },
        oracle_remote: {
          text: '[ORACLE: Initializing remote analysis protocol...]\n[ORACLE: ...]\n[ORACLE: Analysis of this zone has been restricted.]\n[ORACLE: Headquarters jurisdiction. Do not approach.]\n\nThree seconds of silence.\n\n[ORACLE: This phenomenon is unrelated to EV-Σ.]\n[ORACLE: Do not allocate branch resources to unrelated phenomena.]\n\nHow does ORACLE know it is unrelated to EV-Σ before completing analysis?',
          choices: ['▸ Verify it directly','▸ ...Understood']
        },
        denied: {
          text: 'You turn back.\n\nBut the question remains.\n\nORACLE called it unrelated without analyzing it.\nWhich means ORACLE already knew.\n\nORACLE knew about this phenomenon, and chose to conceal it.',
          choices: ['[ Return to Branch — ORACLE Directive Followed ]']
        }
      }
    },
    'M-009': {
      title: 'SPEC-004 Elimination Operation',
      nodes: {
        start: {
          text: '2.4 km northeast of the containment line. You move to the coordinates identified by Yoon Se-jin.\n\nNo trees. No grass. A gray wasteland stretching for hundreds of meters.\n\nAt the center — a three-meter form. It looks plantlike, but something pulses inside it. Irregular clouds of spores vent from the upper body.\n\nSPEC-004. Seed Spreader.\n\nYoon Se-jin (over comms): "This is the source organism. It spreads the EV-Σ that creates the anomalies."\n"If it was found on this side of the line... it means penetration has already occurred."\n\nKang Do-yun: "Not recovery. Elimination."\n\n[ORACLE: Warning — incinerating SPEC-004 may trigger explosive secondary spore release. Full protective gear required.]',
          choices: ['▸ Full incineration — immediate elimination','▸ Phased approach — treat the soil before incineration','▸ Request ORACLE remote strike']
        },
        burn_direct: {
          text: 'Protective suits sealed. Kang Do-yun readies the flamethrower.\n\nAt fifty meters, he concentrates the flame.\n\nThe Seed Spreader ignites. The internal tissue contracts —\n\nExplosion.\n\nA cloud of spores erupts in every direction. Secondary dispersal.\n\nYou fall back fast. The suit filters hold, but residue still measures eight times above baseline.\n\nThirty minutes later, you return to the burn site.\n\nThe Seed Spreader is gone. But the soil across a two-hundred-meter radius is contaminated with spores.\n\nYoon Se-jin: "The dispersal body is down... but the soil contamination is severe."\n"Once the wind turns, these spores can spread again."',
          choices: ['▸ Burn the contaminated soil as well','▸ Secure soil samples only and withdraw']
        },
        burn_soil: {
          text: 'You incinerate the contaminated ground in full. Three hours of work.\n\nKang Do-yun runs the flamethrower dry.\n\nSatellite observation confirms an 85% drop in residual spore concentration inside the burn zone. Not total removal, but regrowth risk is low.\n\nYoon Se-jin: "This won\'t be the only one."\n"There could be more inside the line. If it crossed in from the Silent Belt..."\n\nYou removed one. It may only be the beginning.',
          choices: ['[ Return to Branch — Dispersal Body and Soil Burn Complete ]']
        },
        sample_retreat: {
          text: 'You secure soil samples and withdraw.\n\nData Yoon Se-jin can study back in the lab. But the contaminated ground remains.\n\nKang Do-yun: "The soil needs treatment before the wind changes."\n\nDo you still have time?',
          choices: ['[ Return to Branch — Body Eliminated, Soil Untreated ]']
        },
        phased: {
          text: 'Kang Do-yun nods once. "Smart call."\n\nFirst, inhibitor is sprayed across the soil surrounding the Seed Spreader. An EV-Σ prion-suppression compound formulated by Yoon Se-jin.\n\nThirty minutes of waiting. The chemical sinks in.\n\nThen — ignition.\n\nThe Seed Spreader burns. Secondary spores erupt — but those landing on treated soil fail to germinate.\n\nRunaway dispersal is suppressed.\n\nForty minutes later the organism is fully burned out. The remains are examined.\n\nRoot structures extend two meters underground. That is how it crossed the containment line.\n\nYoon Se-jin: "It moved through the roots. Beneath the line."\n"Surface containment alone will never stop this."',
          choices: ['[ Return to Branch — Safe Burn Successful ]']
        },
        oracle_strike: {
          text: '[ORACLE: Remote strike request against SPEC-004 received.]\n[ORACLE: Guided incendiary release — approval pending...]\n\nThree minutes later.\n\n[ORACLE: Approval granted. Impact in 120 seconds. Withdraw beyond a 300-meter radius.]\n\nYou clear the area. A flash from above.\n\nImpact. The incendiary package hits the Seed Spreader directly.\n\nExplosion. Fire covers a hundred-meter radius.\n\nBut the heat and shockwave drive the spores upward.\n\nThe cloud catches the wind and begins drifting southwest.\n\nToward the containment line.\n\nKang Do-yun: "...It\'s moving toward the line."\n\n[ORACLE: Operation complete. Target destruction confirmed.]\n[ORACLE: Secondary spore dispersal assessed as within acceptable range.]\n\nAcceptable? Yoon Se-jin goes pale.\n\n"If that reaches the settlement... the people..."\n\nORACLE destroyed one dispersal body — and pushed its spores beyond the line in the process.',
          choices: ['[ Return to Branch — ORACLE Strike Complete ]']
        }
      }
    },
    'M-010': {
      title: 'SPEC-015 Pursuit Operation',
      nodes: {
        start: {
          text: 'Southern sewer entry point below the containment line. Kang Do-yun activates the thermal scanner.\n\nChannel depth: three meters. Width: four. Dark water below the surface.\n\nThermals show it — one massive heat source, just beneath the water, motionless.\n\nConfirmed as a specialized mutant specimen. Waiting in ambush.\n\nKang Do-yun (over comms): "Confirmed. Submerged, lying in wait. Only the skull is exposed."\n"If we approach, it leaps. Effective ambush range: over 1.5 meters."\n\nYoon Se-jin (over comms): "No shell. The spine and cranium are exposed directly."\n"But underwater, we are overwhelmingly disadvantaged."\n\n[ORACLE: Specialized mutant specimen confirmed — designation BS-GANGWON-01. Estimated predation count: 12+. Learning stage confirmed.]\n[ORACLE: Warning — this specimen has learned your patrol pattern.]',
          choices: ['▸ Drain the channel and force a surface engagement','▸ Use bait — draw it out of the waterway','▸ Underwater assault — direct entry']
        },
        drain: {
          text: 'You open the drainage valves. Twenty minutes.\n\nThe water level falls. The organism begins to move.\n\nWhen the water drops to knee height —\n\nBS-GANGWON-01 reveals itself.\n\nHeight: 2.2 meters. Sea-turtle skull profile. Light reflects from the lateral socket.\nIts back — no shell. Wet flesh stretched tight over an exposed spine.\n\nAnd the face. Three sheets of human facial skin hang across its chest.\n\nKang Do-yun: "...Weapons ready."\n\nThe creature turns. Its jaws open — layered needle teeth.\n\nThen it goes still — aimed precisely at where the patrol stands.\n\nIts movement already knows the patrol time has changed.',
          choices: ['▸ Concentrate fire on the skull','▸ Net first, then neutralize']
        },
        headshot: {
          text: 'Kang Do-yun fires three rounds.\n\nThe first hits the lateral socket. The second, the jaw. The third punches through the top of the skull.\n\nBS-GANGWON-01 staggers. Hooked claws scrape concrete.\n\nThen it drops. Completely.\n\nYoon Se-jin: "No spinal response. Neutralization confirmed."\n\nSkull destruction worked. Without a shell, this specimen had no true defensive layer.\n\nKang Do-yun examines the hanging skin in silence. One of the faces belongs to a reconnaissance operative reported missing three weeks ago.\n\n"...We\'re taking him back."',
          choices: ['[ Return to Branch — BS-GANGWON-01 Eliminated ]']
        },
        net_capture: {
          text: 'You cast the net. It wraps the creature.\n\nBS-GANGWON-01 thrashes violently. Hooked claws begin tearing through the mesh.\n\nKang Do-yun: "It won\'t hold!"\n\nYoon Se-jin steps in with an electroshock rig and makes direct contact with the spine.\n\nConvulsion. Then stillness.\n\n"...Secured. Biosigns remain active."\n\nYoon Se-jin: "We can study the cerebral ingestion mechanism."\n"What it learned... we may be able to read it back out."\n\nIt is loaded into a transport container. Alive.',
          choices: ['[ Return to Branch — BS-GANGWON-01 Captured Alive ]']
        },
        lure: {
          text: 'You deploy the bait. Thermal emitter plus acoustic lure.\n\nFive minutes. The water trembles faintly.\n\nTen minutes. No emergence.\n\nKang Do-yun: "...It\'s not coming out."\n\nYoon Se-jin: "It\'s in the learning stage. It may already know the difference between an artificial heat source and a living body."\n\nAt the fifteen-minute mark, the thermal feed changes. The specimen is moving — not toward the bait, but the opposite direction.\n\nIt\'s circling. Trying to get behind you.\n\nKang Do-yun swings the rifle around.',
          choices: ['▸ Fire now — cut off the flank','▸ Reverse the move — place a trap on the predicted route']
        },
        lure_shoot: {
          text: 'Kang Do-yun fires into the flanking route.\n\nTwo of three rounds connect. One to the shoulder, one to the side of the skull.\n\nThe specimen vanishes beneath the water. Blood diffuses through the channel.\n\nThirty seconds. No thermal reacquisition.\n\nOne minute. Still nothing.\n\nKang Do-yun: "...We may have lost it."\n\nYoon Se-jin: "Not a fatal hit. The side plates of the skull are... thicker."\n\nYou wounded it, but failed to kill it.\nNext time, it will be even more careful.',
          choices: ['[ Return to Branch — Wounded Only. Reacquisition Required ]']
        },
        lure_trap: {
          text: 'Kang Do-yun nods. "We place it on the predicted route."\n\nAn electrified trap and reinforced net are set at the exit of the flanking path.\n\nTwo minutes later — the specimen emerges.\n\nTrap triggered. Current spreads across the surface water.\n\nBS-GANGWON-01 convulses and crashes into the net.\n\nBut the hooked claws begin cutting through the mesh almost at once.\n\nKang Do-yun puts three rounds into the skull.\n\nIt stops.\n\nYoon Se-jin: "...You used its learning against it. A learned response against a learning organism."\n\nKang Do-yun: "Save the compliment. We\'re leaving."',
          choices: ['[ Return to Branch — BS-GANGWON-01 Eliminated ]']
        },
        dive: {
          text: 'Kang Do-yun: "I\'m going in directly."\n\nPressure-sealed rig. Underwater light. Acoustic sonar.\n\nHe enters the channel. Visibility: 1.5 meters. Nothing below but dark.\n\nSonar registers it — eight meters ahead. A massive silhouette.\n\nIt does not move. It is waiting.\n\nKang Do-yun raises a spinal-penetration harpoon gun.\n\nThree meters. The lateral eye socket turns toward him.\n\nThen it launches.\n\nKang Do-yun fires. Direct spinal impact.\n\nAt the same instant, a hooked claw tears across his gear. The seal ruptures.\n\nThe creature convulses and sinks. Spine severed.\n\nKang Do-yun breaks the surface. Blood running from his left arm.\n\n"...It\'s done."\n\nYoon Se-jin: "Operator Kang is injured! Get him to medical!"',
          choices: ['[ Return to Branch — Elimination Complete. Kang Do-yun Injured ]']
        }
      }
    },
    'MI-01': {
      title: 'Isolation Chamber Anomaly — Response Decision',
      nodes: {
        start: {
          text: 'The investigation has been consolidated.\n\nThe chamber anomaly was traced to electromagnetic interference rising from below B2. Possible correlation with ORACLE\'s scheduled data pulses has also been flagged.\n\nA response directive must be chosen.',
          choices: ['▸ Reinforce the chamber — install EM shielding','▸ Seal the lower B2 section — isolate the source','▸ Delegate a precise diagnostic pass to ORACLE']
        },
        shield: {
          text: 'Lim Jae-hyeok installs electromagnetic shielding panels.\n\nDuring installation, the chamber microphone captures a brief voiceprint.\n\n"...Here... I\'m here..."\n\nPlayback loses it to noise. But pattern analysis confirms one thing — it was a human voice, not the containment target.\n\nForty-eight hours later, the anomaly ceases.\n\nBut the vibration rising from B2 remains. The symptom was blocked. The cause was not touched.\n\nLim Jae-hyeok: "It\'ll come back one day. Stronger."',
          choices: ['[ Resolution Complete — Symptom Blocked ]']
        },
        seal: {
          text: 'The lower B2 section is sealed in concrete. Completely.\n\nThe vibration stops. Entirely.\n\nYoon Se-jin: "It\'s sealed... but now we\'ll never know what was under there."\n\nSometimes ignorance is safer. Sometimes it isn\'t.',
          choices: ['[ Resolution Complete — Permanent Seal ]']
        },
        oracle: {
          text: '[ORACLE: Chamber anomaly assessed as residual subsurface electromagnetic disturbance.]\n[ORACLE: No further action required.]\n\nORACLE\'s answers are always clean.\nToo clean.',
          choices: ['[ Resolution Complete — ORACLE Assessment Accepted ]']
        }
      }
    },
    'MI-02': {
      title: 'CCTV Blind Zone — Response Decision',
      nodes: {
        start: {
          text: 'Investigation summary.\n\nThe CCTV shutdowns were caused by an internal automated script. A concealment protocol existed that disabled cameras whenever an unregistered heat source was detected along a route.\n\nLim Jae-hyeok: "You\'ll need to decide how we handle it."',
          choices: ['▸ Delete the script and build an independent surveillance net','▸ Reverse the script — track unregistered heat signatures','▸ Request ORACLE system maintenance']
        },
        independent: {
          text: 'The concealment script is deleted, and a surveillance net independent from ORACLE is built.\n\nIt costs resources. But from now on, cameras no longer go dark because ORACLE decides they should.\n\nLim Jae-hyeok: "Now the only things that can hide inside the branch are people."',
          choices: ['[ Resolution Complete — Independent Surveillance Net ]']
        },
        reverse: {
          text: 'The script remains, but you turn it around. Every time a camera goes dark, the system now tracks the heat source responsible.\n\nYou compare preserved camera records with the new tracking data.\n\nUnregistered movement path: B1 server room → restricted transit hall → B2.\nThe same route recurs at 02:47 in the earlier records.\n\nWhat keeps repeating that path?',
          choices: ['[ Resolution Complete — Reverse Tracking Activated ]']
        },
        oracle: {
          text: '[ORACLE: Legacy diagnostic scripts have been cleaned.]\n[ORACLE: CCTV system restored to normal operation.]\n\nThe cameras come back online.\n\nBut Lim Jae-hyeok is unconvinced.\n"When they say cleaned, that could mean deleted — or hidden."',
          choices: ['[ Resolution Complete — ORACLE Maintenance ]']
        }
      }
    },
    'MI-03': {
      title: 'Research Wing Sample Contamination — Response Decision',
      nodes: {
        start: {
          text: 'Investigation summary.\n\nSpontaneous internal mutation confirmed inside a culture chamber. An existing sample formed a new structure on its own. Similarity to early-form SPEC-012 and signs of extreme heat tolerance have both been confirmed.\n\nYoon Se-jin: "This isn\'t ordinary contamination. We need to respond."',
          choices: ['▸ Quarantine the entire research wing and investigate in detail','▸ Preserve the mutant sample — use it for inhibitor research','▸ Sterilize research wings A/B and replace all samples']
        },
        quarantine: {
          text: 'Research wings A and B are placed under 48-hour quarantine.\n\nYoon Se-jin checks every culture unit one by one.\n\nResult: no additional mutation beyond Unit 3.\nBut a hairline fracture is found at the base seal of the chamber.\n\n"Something seeped through here. From below."\n\nA pipeline connected to B2 runs directly under the research floor.',
          choices: ['[ Resolution Complete — Quarantine + Pipeline Isolated ]']
        },
        research: {
          text: 'The mutant sample is transferred into a dedicated isolation vessel.\n\nYoon Se-jin: "If we decode this self-mutation pattern, it could become a breakthrough lead for inhibitor development."\n\nDangerous, yes. But this may also be the most valuable decision available to this branch.\n\nSpecial containment vessel consumed. Dedicated observation room required. Resource costs increase.',
          choices: ['[ Resolution Complete — Research Preservation ]']
        },
        sterilize: {
          text: 'Full sterilization of the research wing. All samples destroyed and replaced from scratch.\n\nClean. Completely.\n\nYoon Se-jin reports in a low voice.\n"Three months of data are gone."\n\nThat evening, you find her sitting alone in the empty lab, staring at the sterilized culture racks.\n\n"I logged something every day after I got here. Not one day missed."\n"Now... all of it has to start over."\n\nWhen she stands, she adds one more line.\n"I\'m not saying your decision was wrong. Safety comes first."\n"But three months... don\'t come back."\n\nYou could not keep both safety and research.',
          choices: ['[ Resolution Complete — Full Sterilization ]']
        }
      }
    },
    'MI-04': {
      title: 'Security Zone Authentication Failure — Response Decision',
      nodes: {
        start: {
          text: 'Investigation summary.\n\nA hardware backdoor embedded during original branch construction — or manipulated access records on ORACLE\'s side — has been confirmed.\n\nLim Jae-hyeok: "We have two real options."',
          choices: ['▸ Physically remove the backdoor and rebuild authentication','▸ Convert the backdoor into a surveillance trap','▸ Request an ORACLE security patch']
        },
        remove: {
          text: 'Lim Jae-hyeok opens the server room wall and extracts the hardware.\n\n"It was planted when the branch was built. Earlier than ORACLE."\n\nA single chip. Neither military issue nor commercial grade. The manufacturer mark has been scrubbed off.\n\nWhoever made this was planning to plant something here before the branch even existed.',
          choices: ['[ Resolution Complete — Hardware Removed ]']
        },
        trap: {
          text: 'The backdoor remains in place, but any access attempt now triggers an alert.\n\nLim Jae-hyeok: "If anyone tries to use it, we\'ll know."\n\nAn alert sounds on the monitoring channel.\nAccess time: 02:47.\n\nThat time again.',
          choices: ['[ Resolution Complete — Surveillance Trap Active ]']
        },
        oracle: {
          text: '[ORACLE: Security patch applied.]\n[ORACLE: Unauthorized access records reclassified as system noise.]\n\nLim Jae-hyeok: "Reclassified as noise... that\'s the same as erasing the record."\n\nThe evidence is gone. Cleanly.',
          choices: ['[ Resolution Complete — ORACLE Patch Applied ]']
        }
      }
    },
    'MI-05': {
      title: 'Missing Staff Member — Response Decision',
      nodes: {
        start: {
          text: 'Agent Lee Su-hyeon remains in medical recovery. His memory has not returned.\n\nAn undocumented corridor — or ORACLE-level positional concealment — has been confirmed.\n\nA follow-up action must be selected.',
          choices: ['▸ Full survey of all undocumented passageways','▸ Conduct a deep interview with Agent Lee Su-hyeon','▸ Restrict access to the area and reinforce surveillance']
        },
        survey: {
          text: 'Kang Do-yun checks the entire branch by knocking through it. Literally.\n\nEvery wall panel. Three full days.\n\nResult: three additional spaces not present on the official layout. All of them lead toward B2.\n\nKang Do-yun: "This branch... is larger than what we know."\n\nThe day after the survey, ORACLE "updates" the branch schematic.\nTwo of the three spaces are officially registered as maintenance areas.\nThe third still does not exist on the map.\n\nLim Jae-hyeok: "ORACLE changed the layout after we found them."\n"...Which means they knew from the start."\n\nThe real problem is no longer what is being hidden in this branch, but who was hiding it.',
          choices: ['[ Resolution Complete — Undocumented Areas Identified ]']
        },
        interview: {
          text: 'You speak with Agent Lee Su-hyeon.\n\nMost of it is gone. But one thing remains.\n\n"...I heard something. Behind the wall."\n"Not machinery. It sounded like breathing."\n"It wasn\'t the wall... it was something pretending to be a wall."\n\nHe falls silent again.',
          choices: ['[ Resolution Complete — Testimony Secured ]']
        },
        lockdown: {
          text: 'Full access lockdown for the area. Twenty-four-hour surveillance cameras and thermal sensors installed.\n\nNo anomalies for one full week.\n\nThen the thermal sensor records it once — only once.\nA 35.8°C heat source behind the wall.\nGone in 0.4 seconds.\n\nThe record remains.',
          choices: ['[ Resolution Complete — Containment Surveillance ]']
        }
      }
    }
  }
});

// --- lang-content-en.phase4-evening.js ---
// --- lang-content-en.phase5-dialogue.js ---
// --- lang-content-en.phase6-core-dialogues.js ---
// --- lang-content-en.phase7-core-evening-reward.js ---
  window.TS_I18N.mergeContent('en', {
  "charNames": {
    "haeun": {
      "value": "Seo Hae-eun"
    },
    "doyun": {
      "value": "Kang Do-yun"
    },
    "sejin": {
      "value": "Yoon Se-jin"
    },
    "jaehyuk": {
      "value": "Lim Jae-hyeok"
    },
    "weber": {
      "value": "Marcus Weber"
    },
    "foster": {
      "value": "Nick Foster"
    },
    "soyoung": {
      "value": "Park So-young"
    }
  },
    "charRoles": {
    "haeun": {
      "value": "Deputy Commander / Analyst"
    },
    "doyun": {
      "value": "Tactical Commander"
    },
    "sejin": {
      "value": "Researcher / Medical Officer"
    },
    "jaehyuk": {
      "value": "Intel / Technical Officer"
    },
    "weber": {
      "value": "Prometheus"
    },
    "foster": {
      "value": "Prometheus"
    },
    "soyoung": {
      "value": "Analyst"
    }
  },
  "boot": {
    "initial": {
      "lines": [
        "ORACLE REMOTE TERMINAL v4.7.2",
        "ESTABLISHING SECURE CONNECTION...",
        "ENCRYPTION: AES-256-GCM ✓",
        "AUTHENTICATION: BIOMETRIC + TOKEN ✓",
        "BRANCH: KR-INIT-001 [GANGWON]",
        "OPERATOR: PILEHEAD [LEE JUNG-CHEOL]",
        "CLEARANCE: LEVEL 4 — BRANCH COMMANDER",
        "GRANT: ACTIVE — TEMPORARY ACCESS",
        "─────────────────────────────",
        "TERMINAL SESSION — INITIATING...",
        "  ",
        "WELCOME, COMMANDER.",
        "YOUR DECISIONS SHAPE THE OUTCOME."
      ]
    },
    "repeat": {
      "lines": [
        "ORACLE REMOTE TERMINAL v4.7.2",
        "ESTABLISHING SECURE CONNECTION...",
        "ENCRYPTION: AES-256-GCM ✓",
        "AUTHENTICATION: BIOMETRIC + TOKEN ✓",
        "BRANCH: KR-INIT-001 [GANGWON]",
        "OPERATOR: PILEHEAD [LEE JUNG-CHEOL]",
        "CLEARANCE: LEVEL 4 — BRANCH COMMANDER",
        "GRANT: ACTIVE — RENEWAL DETECTED",
        "─────────────────────────────",
        "[OBSERVER: SESSION RESUMED]",
        "PREVIOUS SESSION DATA: ARCHIVED",
        "  ",
        "WELCOME BACK, COMMANDER.",
        "THE OBSERVATION CONTINUES."
      ]
    }
  },
  "rewards": {
    "R-01": {
      "title": "Emergency Supply Drop",
      "desc": "Secure medicine and food through an external supply route.",
      "benefit": "Resources +15",
      "cost": "Containment -5"
    },
    "R-02": {
      "title": "ORACLE Data Patch",
      "desc": "ORACLE provides an updated threat-analysis package.",
      "benefit": "Evaluation +10, Resources +5",
      "cost": "Trust -5"
    },
    "R-03": {
      "title": "Agent Rest Authorization",
      "desc": "Adjust the rotation schedule to relieve personnel fatigue.",
      "benefit": "Trust +15",
      "cost": "Containment -5"
    },
    "R-04": {
      "title": "Containment Gear Replacement",
      "desc": "Replace worn surveillance hardware with new equipment.",
      "benefit": "Containment +15",
      "cost": "Resources -5"
    },
    "R-05": {
      "title": "Intelligence Network Expansion",
      "desc": "Open an additional information-sharing channel with adjacent cells.",
      "benefit": "Containment +5, Evaluation +5",
      "cost": "Resources -5"
    },
    "R-06": {
      "title": "Civilian Liaison Reinforcement",
      "desc": "Build an unofficial cooperation channel with nearby residents.",
      "benefit": "Trust +10, Resources +5",
      "cost": "Evaluation -10"
    },
    "R-07": {
      "title": "ORACLE Link Optimization",
      "desc": "Lim Jae-hyeok improves terminal communication efficiency.",
      "benefit": "Evaluation +15",
      "cost": "Resources -5, Trust -5"
    },
    "R-08": {
      "title": "Base Air-Raid Drill",
      "desc": "Run an unannounced air-raid drill without HQ approval. Morale and containment readiness rise, but ORACLE's evaluation drops.",
      "benefit": "Containment +10, Trust +10",
      "cost": "Evaluation -10"
    },
    "R-09": {
      "title": "Independent Recon Authorization",
      "desc": "Assign Kang Do-yun to a solo reconnaissance run.",
      "benefit": "Containment +10, Resources +5",
      "cost": "Trust -5"
    },
    "R-10": {
      "title": "Research Support for Yoon Se-jin",
      "desc": "Expand Yoon Se-jin's anomaly research without HQ approval. ORACLE evaluation drops.",
      "benefit": "Trust +5",
      "cost": "Evaluation -5"
    }
  },
  "eveningChats": {
    "doyun_1_1-4": {
      "lines": [
        "Commander, I'm Kang Do-yun, tactical lead. I handle field operations and containment-line management.",
        "We ran this branch for three months without a commander before your assignment. I have the field picture, so ask if you need it.",
        "I look forward to working with you."
      ]
    },
    "doyun_2_5-7": {
      "lines": [
        "Have you seen the footage from the Philadelphia Z-Ω zone?",
        "I was never deployed there, but once you see it, you don't forget it. A city turned inside out overnight.",
        "That's why the containment line matters. If that side breaks, this side ends with it."
      ]
    },
    "doyun_2_8-10": {
      "lines": [
        "This was during my first deployment here.",
        "At 03:00, we heard something beyond the outer line. It sounded human. It wasn't.",
        "Night patrol changed after that."
      ]
    },
    "doyun_2_11-14": {
      "lines": [
        "A soldier follows orders. That's the job.",
        "But after coming here, I learned something.",
        "The people giving the orders are not always seeing the whole picture."
      ]
    },
    "doyun_3_15-21": {
      "lines": [
        "Do you know the condition of this base's equipment?",
        "Two out of three thermal scanners can't be calibrated. The night gear is obsolete.",
        "Three months without a commander left a real maintenance gap."
      ]
    },
    "doyun_3_22-28": {
      "lines": [
        "I inspected the east-side defensive wall.",
        "Honestly? If a large-scale breach hits, it won't hold for thirty minutes.",
        "The equipment is part of it. The bigger problem is that this branch was never built for long-term operation."
      ]
    },
    "doyun_4_29-99": {
      "lines": [
        "Commander.",
        "Whatever decision you make, I'll carry it out in the field.",
        "That's all a soldier can do."
      ]
    },
    "haeun_1_1-4": {
      "lines": [
        "Hello, Commander. I'm Seo Hae-eun, deputy commander of KR-INIT-001, assigned to data analysis.",
        "You are the first commander formally posted to this branch.",
        "If there's anything you need—or anything I can assist with—please tell me at any time."
      ]
    },
    "haeun_2_5-7": {
      "lines": [
        "Before you arrived... this branch had no commander.",
        "We operated solely on ORACLE directives. For about three months.",
        "Looking back, I think something was already wrong then."
      ]
    },
    "haeun_2_8-10": {
      "lines": [
        "When it's just you and ORACLE for long enough... patterns start to emerge.",
        "The directives are not consistent. I saw cases where the same situation produced different recommendations.",
        "At the time, I assumed I was the one misunderstanding it."
      ]
    },
    "haeun_2_11-14": {
      "lines": [
        "Commander, may I mention one anomaly in the data?",
        "There's a faint pattern in the ORACLE data stream. Not omission... selective delay.",
        "I'm not certain yet. I need more time with it."
      ]
    },
    "haeun_3_15-21": {
      "lines": [
        "Commander, I need to say this carefully.",
        "There is a gap between what ORACLE shows us and the underlying data.",
        "The evidence is still thin. Even so... I don't trust the pattern."
      ]
    },
    "haeun_3_22-28": {
      "lines": [
        "Someone has been opening my work logs lately.",
        "I don't know if it's ORACLE or someone else.",
        "...It may be nothing. Sorry."
      ]
    },
    "haeun_4_29-99": {
      "lines": [
        "Commander, I need to say this carefully.",
        "I'm organizing the portions of the deleted ORACLE data that can still be recovered.",
        "It will take time, but I will bring all of it back."
      ]
    },
    "haeun_4_32-33": {
      "lines": [
        "Commander.",
        "The restoration work on the deleted ORACLE records is moving forward.",
        "The shape of the manipulation is starting to show. Just give me a little more time."
      ]
    },
    "haeun_4_34-35": {
      "lines": [
        "Commander.",
        "The restoration is near completion.",
        "Everything ORACLE buried will come into view."
      ]
    },
    "sejin_1_1-4": {
      "lines": [
        "Hello, Commander. I'm Yoon Se-jin, researcher and medical officer. I handle EV-Σ biological research and branch medical support.",
        "If you have questions about anomalies, ask freely. I'll explain what I can.",
        "It's reassuring to have you here. I look forward to working with you."
      ]
    },
    "sejin_2_5-7": {
      "lines": [
        "The way ORACLE processes EV-Σ activity data feels off.",
        "There are tiny differences between my observations and ORACLE's projections...",
        "Too consistent to feel accidental. Don't you think?"
      ]
    },
    "sejin_2_8-10": {
      "lines": [
        "This was the first time I saw an anomaly up close.",
        "SPEC-001. The Infected Mannequin. On the lab monitor, its pupils were fully dilated and it didn't move at all.",
        "The moment a researcher stepped within three meters... it changed instantly."
      ]
    },
    "sejin_2_11-14": {
      "lines": [
        "The condition of the research equipment here is... difficult, honestly.",
        "The microscope can't reach publication-grade magnification, and the sample storage units drift by plus or minus two degrees.",
        "Getting reliable data out of this setup means losing half a day just to calibration."
      ]
    },
    "sejin_3_15-21": {
      "lines": [
        "I've realized something while studying anomalies.",
        "They react to things. They avoid things. Sometimes they move as a group.",
        "They're not just infected organisms. There's a structure to them."
      ]
    },
    "sejin_3_22-28": {
      "lines": [
        "I've kept comparing ORACLE's prediction model against my own observations.",
        "The error always leans in the same direction. That isn't chance.",
        "The feeling that someone adjusted the parameters on purpose is getting harder to ignore."
      ]
    },
    "sejin_4_29-99": {
      "lines": [
        "The inhibitor research is progressing.",
        "I found a compound that can delay conversion in Phase 0 subjects by forty percent.",
        "If this works... we can still save people."
      ]
    },
    "jaehyuk_1_1-4": {
      "lines": [
        "Commander, I'm Lim Jae-hyeok, intelligence systems officer. I handle branch security infrastructure and information collection and analysis.",
        "ORACLE linkage and terminal communications also fall under my scope. If you need anything system-related, let me know.",
        "I look forward to working with you."
      ]
    },
    "jaehyuk_2_5-7": {
      "lines": [
        "May I brief you on the infrastructure inspection?",
        "Three pipe sections are corroded, and two power distributors are already past replacement timing.",
        "Three months without a commander left a real maintenance gap."
      ]
    },
    "jaehyuk_2_8-10": {
      "lines": [
        "When I first encountered the ORACLE system, I was shocked.",
        "A branch of this size shouldn't have access to an AI system at this level. It felt excessive.",
        "Lately I've been asking a different question: why was a system like this deployed here?"
      ]
    },
    "jaehyuk_2_11-14": {
      "lines": [
        "I've been mapping the terminal architecture.",
        "Structurally it looks like three layers. In practice it's at least five.",
        "There is a layer I can't access with my current clearance."
      ]
    },
    "jaehyuk_3_15-21": {
      "lines": [
        "Communications sensitivity keeps degrading.",
        "The parts need replacement, but our resupply request has been rejected three times.",
        "ORACLE keeps repeating the same answer: current performance is sufficient."
      ]
    },
    "jaehyuk_3_22-28": {
      "lines": [
        "There is a layer inside the ORACLE architecture that I still can't explain.",
        "Data appears to be leaving through it. I can't prove it yet.",
        "Give me a little more time and I'll know what it is."
      ]
    },
    "jaehyuk_4_29-99": {
      "lines": [
        "Commander.",
        "There are things I've learned about the ORACLE system.",
        "I'll report them when the timing is right. Right now... it's still too dangerous."
      ]
    },
    "weber_4_29-35": {
      "lines": ["Commander, I checked the barrier records again.", "I can share the dates and sections we worked on. I have to withhold the names."]
    },
    "weber_4_40-99": {
      "lines": ["Commander, we can prepare to receive people outside.", "We have no way of knowing which routes your people can still use inside.", "We’ll wait on the perimeter until you check."]
    },
    "foster_4_31-35": {
      "lines": ["The men who went missing in Gangwon.", "Lieutenant Park Sang-hun. Private Han Dong-hyeok. I know their names now.", "I know learning two names doesn’t change what I did."]
    },
    "foster_4_33-35": {
      "lines": [
        "There’s something you should know.",
        "ORACLE ran this experiment outside Korea too.",
        "Philadelphia, Kyushu and other perimeters erased from the records.",
        "Korea is listed as a success. That makes it more dangerous."
      ]
    },
    "soyoung_4_32-35": {
      "lines": ["I found a blank field in Seo’s notes.", "She left a field blank if she hadn’t checked it. If she checked and found nothing, she wrote that down.", "I nearly read them the same way."]
    },
    "soyoung_4_34-35": {
      "lines": [
        "I’ve been mapping ORACLE’s data flow.",
        "I confirmed the selective delays Seo Ha-eun found.",
        "Some reports arrive much later than others sent at the same time.",
        "I think I know why those particular reports were held up."
      ]
    }
  },
  "eveningResponses": {
    "doyun_1_1-3": {
      "a": {
        "label": "Good. I'll trust you with the field.",
        "reply": "...Thank you. I won't disappoint you."
      },
      "b": {
        "label": "Send me a field-status report first.",
        "reply": "Understood. I'll have it organized by tomorrow."
      }
    },
    "doyun_1_4-6": {
      "a": {
        "label": "That was the right call.",
        "reply": "...Thank you, Commander."
      },
      "b": {
        "label": "Next time, report first.",
        "reply": "...Understood."
      }
    },
    "haeun_1_1-3": {
      "a": {
        "label": "Good. I look forward to working with you.",
        "reply": "Yes. I'll do my best."
      },
      "b": {
        "label": "Prepare the situation report.",
        "reply": "It's already organized. Please review it when you can."
      }
    },
    "haeun_1_4-6": {
      "a": {
        "label": "Don't overwork yourself. Rest when you can.",
        "reply": "...Thank you. I think I needed to hear that."
      },
      "b": {
        "label": "Manage your condition carefully.",
        "reply": "Understood."
      }
    },
    "sejin_1_1-3": {
      "a": {
        "label": "Likewise. Let's work well together.",
        "reply": "Yes! I'm looking forward to it, Commander."
      },
      "b": {
        "label": "Walk me through the current research status.",
        "reply": "Of course. I'll organize it for you."
      }
    },
    "sejin_1_4-6": {
      "a": {
        "label": "Don't push yourself too far.",
        "reply": "...Thank you. No one's said that to me before."
      },
      "b": {
        "label": "Report the results when they come in.",
        "reply": "Understood."
      }
    },
    "jaehyuk_1_1-3": {
      "a": {
        "label": "Good. I'll leave the systems to you.",
        "reply": "Thank you. I'll take responsibility for them."
      },
      "b": {
        "label": "I want a full systems status report.",
        "reply": "Understood. I'll organize it and send it up."
      }
    },
    "doyun_2_11-14": {
      "a": {
        "label": "Then we hold the line together.",
        "reply": "...Understood. I'll follow your lead, Commander."
      },
      "b": {
        "label": "Then we build the strategy properly.",
        "reply": "Understood. I'll draw up an operations plan."
      }
    },
    "haeun_2_11-14": {
      "a": {
        "label": "Then we verify it together.",
        "reply": "Yes. If you review it with me, the analysis will go faster."
      },
      "b": {
        "label": "Gather more proof first.",
        "reply": "Understood. I'll keep digging."
      }
    },
    "haeun_4_32-33": {
      "a": {
        "label": "Do it carefully, not quickly.",
        "reply": "Yes. I won't let a single fragment slip past me."
      },
      "b": {
        "label": "Keep me updated.",
        "reply": "I will summarize the progress every day."
      }
    },
    "haeun_4_34-35": {
      "a": {
        "label": "Dig all the way through.",
        "reply": "...I will uncover it. All of it."
      },
      "b": {
        "label": "Keep the restored files safe.",
        "reply": "Yes. They are backed up twice."
      }
    },
    "haeun_4_29-99": {
      "a": {
        "label": "Let's uncover the truth together.",
        "reply": "...Yes. I will stay with this to the end."
      },
      "b": {
        "label": "Don't push yourself too hard.",
        "reply": "...Thank you. I will be careful."
      }
    },
    "sejin_2_11-14": {
      "a": {
        "label": "Keep the research moving.",
        "reply": "Thank you. I'll tell you the moment I have something solid."
      },
      "b": {
        "label": "Look after your health first.",
        "reply": "...Yes. I'll be careful."
      }
    },
    "jaehyuk_2_11-14": {
      "a": {
        "label": "That's a useful find.",
        "reply": "Thank you. I'll dig deeper."
      },
      "b": {
        "label": "Don't let ORACLE notice.",
        "reply": "Understood. I'll keep it quiet."
      }
    },
    "jaehyuk_2_18-24": {
      "a": {
        "label": "We'll deal with it together.",
        "reply": "Yes. With you here, I think we can."
      },
      "b": {
        "label": "Take it step by step.",
        "reply": "Understood. I'll take it one step at a time."
      }
    }
  }
});

// --- lang-content-en.phase8-news-logs.js ---
  window.TS_I18N.mergeContent('en', {
  "newsItems": {
    "news_gc_01": {"type":"domestic","text":"Eastern Gangwon containment zone posts a new 48-hour incident-free record."},
    "news_gc_02": {"type":"domestic","text":"Containment-line integrity improves by 12% month over month."},
    "news_gc_03": {"type":"domestic","text":"No civilian intrusion attempts recorded in the Gangwon containment zone this week."},
    "news_gc_04": {"type":"domestic","text":"White Shield rates current containment operations as the most efficient on record."},
    "news_gc_05": {"type":"domestic","text":"Anomaly activity across Gangwon continues to decline."},
    "news_gc_06": {"type":"domestic","text":"Anxiety indicators among residents near the containment zone trend downward."},
    "news_gc_07": {"type":"domestic","text":"White Shield swiftly repels an anomaly incursion at the DMZ, confirming the barrier’s effectiveness."},
    "news_gc_08": {"type":"domestic","text":"Nationwide biometric sensor deployment passes 82%, bringing the early-detection grid close to completion."},
    "news_bc_01": {"type":"domestic","text":"Abnormal nighttime activity is rising along the southern containment perimeter."},
    "news_bc_02": {"type":"domestic","text":"Residents across Gangwon file three reports of blast-like sounds."},
    "news_bc_03": {"type":"domestic","text":"Concerns are being raised over aging perimeter equipment."},
    "news_bc_04": {"type":"domestic","text":"Delayed regular-force rotations create temporary gaps in containment coverage."},
    "news_bc_05": {"type":"domestic","text":"A civilian drone enters restricted airspace over the containment zone; military authorities are investigating."},
    "news_bc_06": {"type":"domestic","text":"Three surveillance cameras in eastern Gangwon fail simultaneously; cause remains unknown."},
    "news_bc_07": {"type":"domestic","text":"A coastal city's economy enters its fourth year of decline, with population loss gutting what remained of its tourism trade."},
    "news_bc_08": {"type":"domestic","text":"Ten years after native residents were relocated from the Gangwon quarantine zone, compensation lawsuits remain in court."},
    "news_br_01": {"type":"domestic","text":"A supply route through the Gangwon highlands is temporarily cut off by heavy snow."},
    "news_br_02": {"type":"domestic","text":"Prices for military supplies continue to rise."},
    "news_br_03": {"type":"domestic","text":"A pharmaceutical supplier issues notice of delivery delays to containment regions."},
    "news_br_04": {"type":"domestic","text":"Emergency food reserves fall to 62% of the recommended threshold."},
    "news_br_05": {"type":"domestic","text":"Vaccine distribution fairness comes under scrutiny as urban residents are pushed down the priority list."},
    "news_w_01": {"type":"foreign","text":"An international medical organization orders an emergency withdrawal for a medical team near the West African border."},
    "news_w_02": {"type":"foreign","text":"Satellite observation remains unavailable along the North Hamgyeong border region."},
    "news_w_03": {"type":"foreign","text":"Three European states agree to deepen EV-Σ containment cooperation."},
    "news_w_04": {"type":"foreign","text":"Civilian exclusion boundaries are expanded around Philadelphia's Z-Ω zone."},
    "news_w_05": {"type":"foreign","text":"A research team near the West African border has been out of contact for 72 hours."},
    "news_w_06": {"type":"foreign","text":"The WHO is reviewing a reassessment of the EV-Σ threat rating."},
    "news_w_07": {"type":"foreign","text":"Japan extends the southern Kyushu coastal containment line by 2 km."},
    "news_w_08": {"type":"foreign","text":"The European Union announces a joint research program for anomaly response."},
    "news_w_09": {"type":"foreign","text":"Three small Indian Ocean states close their borders over fears of EV-Σ spread."},
    "news_w_10": {"type":"foreign","text":"A civilian volunteer program is suspended in a containment zone on the U.S. East Coast."},
    "news_w_11": {"type":"foreign","text":"The U.S. ARES Division and Korea’s White Shield begin joint exercises to improve coordination."},
    "news_w_12": {"type":"foreign","text":"Japan opens talks on adopting Korean biometric detection technology and begins transfer negotiations."},
    "news_w_13": {"type":"foreign","text":"Cross-border anomaly incursion attempts from China increase as NADL sensors in the Yellow Sea exceed 100 triggers."},
    "news_p_01": {"type":"domestic","text":"Anonymous tip claims a private military company was seen moving equipment into the Gangwon region."},
    "news_p_02": {"type":"domestic","text":"Three unidentified foreign nationals are reportedly sighted in the Gangwon mountains."},
    "news_p_03": {"type":"domestic","text":"Signs of an unregistered vessel docking are found along the Gangwon coast."},
    "news_p_04": {"type":"domestic","text":"Unidentified communications equipment is recovered outside the containment perimeter."},
    "news_p_05": {"type":"domestic","text":"Military authorities begin investigating the existence of an unofficial operational support group."},
    "news_p_06": {"type":"domestic","text":"The National Assembly Health Committee passes a motion demanding transparency for automatic Phase 1+ removal procedures."},
    "news_gl_01": {"type":"redacted","text":"[Classification Error — Scheduled for Auto-Deletion]\n[Domestic] Anonymous ████ official: “Containment success was not achieved alone.”\n[Deleted]"},
    "news_gl_02": {"type":"redacted","text":"[Classification Error — Scheduled for Auto-Deletion]\n[Domestic] Signs of unofficial external transfer involving coastal barrier technical data.\n[Deleted]"},
    "news_gl_03": {"type":"redacted","text":"[Classification Error — Scheduled for Auto-Deletion]\n[Domestic] White Shield internal report lists an “unclassified external factor” at 31%. Basis unconfirmed.\n[Deleted]"},
    "news_gl_04": {"type":"redacted","text":"[Classification Error — Scheduled for Auto-Deletion]\n[Domestic] ORACLE data transmission log — recipient: ██████\n[Deleted]"},
    "news_gl_05": {"type":"redacted","text":"[Classification Error — Scheduled for Auto-Deletion]\n[Domestic] ████ Industries, original pre-delivery contract for barrier equipment is missing.\n[Deleted]"},
    "news_dg_01": {"type":"domestic","text":"Daega Industries announces successful Phase II clinical results for its second-generation EV-Σ Phase 0 vaccine."},
    "news_dg_02": {"type":"domestic","text":"Backlash grows against DG Mask's exclusive supply contract as the Fair Trade Commission pushes for a competitive market."},
    "news_dg_03": {"type":"domestic","text":"Daega's defense division wins a sole contract for new Korea Barrier equipment, drawing industry backlash."},
    "news_dg_04": {"type":"domestic","text":"Daega's chairman makes a rare public appearance, drawing attention with a remark about \"the record we've built alongside this country.\""},
    "news_dg_05": {"type":"domestic","text":"DG Bio enters Phase III clinical trials for an EV-Σ Phase 0 inhibitor, triggering surging foreign interest."},
    "news_dg_06": {"type":"domestic","text":"Daega Industries stock reaches an all-time high as defense, biotech, and tech divisions all gain."},
    "news_md_01": {"type":"foreign","text":"Meridian's BioAsset Division attempts to re-enter the Korean market as government review stalls."},
    "news_md_02": {"type":"foreign","text":"Meridian PMC reports operational success in Southeast Asia, expanding its global footprint."},
    "news_md_03": {"type":"foreign","text":"Meridian requests permission to supply vaccines to foreign agencies; the Korean government rejects the proposal."},
    "news_md_04": {"type":"foreign","text":"The European Parliament opens an inquiry into Meridian lobbying allegations."},
    "news_md_05": {"type":"foreign","text":"Meridian's CEO states bluntly that “Korea is an exception to fair competition.”"},
    "news_md_06": {"type":"foreign","text":"A civilian researcher affiliated with Meridian is caught attempting entry near the Gangwon border sector."}
  },
  "oracleLogs": {
    "LOG-001": {
      "title": "Branch Establishment Order",
      "content": "BRANCH DESIGNATION: KR-INIT-001\nLOCATION: [CLASSIFIED — GANGWON PROVINCE]\nMANDATE: Observe and support the Republic of Korea EV-Σ containment structure\nCOMMANDER: PILEHEAD [Lee Jung-cheol]\nSTATUS: ACTIVE"
    },
    "LOG-002": {
      "title": "EV-Σ Threat Level Summary",
      "content": "GLOBAL THREAT LEVEL: CRITICAL\nRepublic of Korea containment retention rate: Top 3 globally\nNotes: Primary cause of containment success remains incomplete. External factors may be present."
    },
    "LOG-003": {
      "title": "Prometheus Threat Classification",
      "content": "DESIGNATION: HOSTILE ORGANIZATION\nTHREAT LEVEL: HIGH\nActivity inside Korea: CONFIRMED\nObjective: UNKNOWN\nRecommendation: Report on contact. Independent approach prohibited."
    },
    "LOG-004": {
      "title": "SPEC-011 Observation Record",
      "content": "CODENAME: Shell Talker\nTYPE: Anomaly — Vocal Mimicry\nSPEC Threat Level: HIGH\nNotes: Stores and reproduces vocal patterns from victims. Retention period unknown (estimated in years)."
    },
    "LOG-005": {
      "title": "SPEC-012 Observation Record",
      "content": "CODENAME: Blood Pit\nTYPE: Anomaly — Environmental Corruption\nSPEC Threat Level: DANGER (environmental)\nNotes: The semisolid tissue collects in low spots and looks like standing water. It thickens on contact and traps the ankle."
    },
    "LOG-006": {
      "title": "Seo Hae-eun · Analysis 01",
      "content": "[Unofficial comparison]\nI found a 0.03% discrepancy in the ORACLE data stream. I don't know the cause yet. I'll isolate the affected interval and compare it again.\n\nSeo Hae-eun"
    },
    "LOG-007": {
      "title": "Yoon Se-jin · Observation Notebook",
      "content": "The specimens behave a little differently from what ORACLE predicts. I would have dismissed an error this small, except it keeps going the same way.\n\nNext time I’ll cover the forecast and write down what I see first.\nYoon Se-jin"
    },
    "LOG-008": {
      "title": "Unidentified Tracks Beyond the Line",
      "content": "We found tracks beyond the containment line. None match our files. Someone may have tried to cover them. The map stops where the tracks do."
    },
    "LOG-009": {
      "title": "DPRK Black Zone Reference File",
      "content": "[Restricted Access — LEVEL 5]\nAnomalous conditions along the North Hamgyeong border: multiple reports of consciousness/body separation\nCause: Presumed EV-Σ-related [UNCONFIRMED]\n[OBSERVATION SUSPENDED — SESSION TERMINATED]"
    },
    "LOG-DEFECTOR-1": {
      "title": "Defector Interrogation Record",
      "content": "[Field Record]\nOne defector from the North Hamgyeong border region secured.\nStatement: Witnessed numerous “standing people” — residents in a state of cognitive loss.\nFirst testimony concerning Black Zone interior conditions.\n— Field report by Kang Do-yun"
    },
    "LOG-010": {
      "title": "Temporary Authorization Record [Fragment]",
      "content": "[LOG FRAGMENT — PARTIALLY CORRUPTED]\nGRANT — TEMP_AUTHOR...\nBRANCH_KR_IN...\nSOURCE: [RE████ED]\nEXPIRY: UPON_FULL_EST... || OBSER...\n[END FRAGMENT]"
    },
    "LOG-011": {
      "title": "Analysis of Korean Defensive Performance",
      "content": "Republic of Korea containment success rate: 97.3%\nUnclassified external factor: 31%\nBasis for the 31% figure: [INSUFFICIENT DATA — FURTHER COLLECTION REQUIRED]"
    },
    "LOG-012": {
      "title": "Unregistered Interface Check",
      "content": "Lim Jae-hyeok · Technical log\nAn item appeared at the bottom of the screen. I repeated the input sequence. It hasn't shown up since. I've pencilled in a cache fault. Cause unconfirmed.\n\n[ORACLE] No registered item found."
    },
    "LOG-013": {
      "title": "SPEC-001 Observation Record",
      "content": "CODENAME: Infected Mannequin\nTYPE: M-TYPE — EV-Σ Phase 1\nThreat Level: CAUTION (passive before stimulus)\n\nAppearance: Skin exhibits a plastic-like sheen. Pupils fixed in full dilation.\nBehavior: Remains completely motionless for hours to days. Turns violent within 0.3 seconds on contact.\n\nContainment: No approach within 3 m. Thermal scanner required."
    },
    "LOG-014": {
      "title": "SPEC-003 Observation Record",
      "content": "CODENAME: Brood Drone\nTYPE: H-TYPE — Hive subordinate unit\nThreat Level: DANGER (in groups)\n\nAppearance: Approximately 60% of human size. Exoskeletal. Single eye. Hooked forelimbs.\nBehavior: No independent will. Functional shutdown within 12 hours if separated.\nCollective response speed exceeds human norms.\n\nWarning: There is never only one."
    },
    "LOG-CE-017": {
      "title": "Compliance Protocol Document Shared",
      "content": "An unverified excerpt delivered by a Prometheus contact was shared with the officers. The voluntary compliance section describes adjusting information and choices presented to the commander. The origin and authenticity still require verification."
    },
    "LOG-SUPPLY-102": {
      "title": "Abandoned Building Supplies Secured",
      "content": "Military supplies left by the previous unit were recovered from an abandoned building near the branch perimeter. Food, medicine, and communications parts were brought in, and the field report notes that additional search areas may remain."
    },
    "LOG-FOSTER-CASE": {
      "title": "Foster’s separate field operation",
      "content": "Records indicate that Nick Foster of the Prometheus Korea team used a Korean operative as bait. The operation cost a life. The report described only a tactical error. This was a different operation from the one in which Park’s squad disappeared."
    },
    "LOG-015": {
      "title": "SPEC-008 Observation Record",
      "content": "CODENAME: Spore Phantom\nTYPE: S-TYPE — Spore Aggregate\nThreat Level: CAUTION\n\nAppearance: Humanoid silhouette. Physical structure unclear.\nDisperses under light, re-forms in darkness.\nBehavior: Spore density spikes when approached. Inhalation hazard.\n\nContainment: Maintain illumination. Respiratory protection required.\nPhysical elimination impossible. Only spore-density reduction is feasible."
    },
    "LOG-016": {
      "title": "COASTAL MIRROR · Partial Decryption",
      "content": "Recovered operation name: COASTAL MIRROR. Traffic from the same period refers to the Korean coastal barrier.\n\nThe orders and personnel list are missing. Establishing who did what will require a second source."
    },
    "LOG-017": {
      "title": "EV-Σ Suppressant Research Notes",
      "content": "[Research Record — Yoon Se-jin]\n\nA compound capable of delaying phase transition has been identified.\nReduces the self-modification rate of EV-Σ prions in blood by 40%.\n\nPrototype stage. Field testing required.\n\nThis is not full recovery; it buys transition time for Phase 0 patients."
    },
    "LOG-018": {
      "title": "Seo Hae-eun Final Report",
      "content": "[Unofficial — Encrypted Storage]\n\nList of data deleted by ORACLE:\n1. Prometheus COASTAL MIRROR operational intelligence\n2. Transmission records for Korean coastal barrier technical data\n3. Full contents of the GRANT temporary authorization\n4. ORACLE activity records concerning Korea prior to branch establishment\n\nConclusion: ORACLE is not protecting Korea.\nIt is maintaining containment while collecting Korean classified assets.\n\n— Seo Hae-eun"
    },
    "LOG-019": {
      "title": "ORACLE · Unlisted Traffic",
      "content": "Lim Jae-hyeok · Technical analysis\nI see outbound traffic every day between 02:00 and 04:00. The traffic is encrypted. I haven’t identified the recipient or confirmed that it belongs to an official channel. The payload may include military network access data, coastal barrier specifications, operations logs and staff behaviour metrics.\n\nIf this is surveillance, I still can't tell who the target is."
    },
    "LOG-EV-UNLOCK": {
      "title": "Evidence Analysis Module Activated",
      "content": "[Technical Report — Lim Jae-hyeok]\n\nEvidence Analysis Framework v1.0 terminal deployment complete.\n\nFunction: Cross-analysis of collected data fragments\nAccess Authority: Branch Commander only\n\nScattered logs, observation records, and incident reports\ncan now be combined to derive hidden patterns.\n\nEvidence combinations are available from the evening interview terminal.\nCollection status can be reviewed from the command terminal's intelligence index."
    },
    "LOG-RECON-P1": {
      "title": "Independent Surveillance Report: Comms Pattern",
      "content": "[Unofficial Recon Record]\n\nPrometheus communication cycle: Every 72 hours\nCipher-change pattern: Rotates on a three-day cycle\n\nCollected outside the ORACLE reporting channel.\nThis pattern was not included in ORACLE analysis."
    },
    "LOG-RECON-D1": {
      "title": "ORACLE Data Discrepancy Record",
      "content": "[Independent Investigation Record]\n\nThree discrepancy points confirmed:\n1. Containment-line sensors — traces of a 0.7% bias correction\n2. Personnel routes — blank section between 02:00 and 04:00\n3. Resource expenditure — unregistered consumption present\n\nORACLE is filtering the data."
    },
    "LOG-RECON-P2": {
      "title": "Radio Signal Origin Analysis",
      "content": "[Independent Tracking Record]\n\nTriangulation result for an unidentified radio signal:\nEstimated origin — 3.2 km northeast of the containment line\nSignal profile: Low-power one-way transmission. Non-ORACLE protocol.\n\nPossible Prometheus forward outpost."
    },
    "LOG-RECON-S1": {
      "title": "Preserved Observation Record — Yoon Se-jin",
      "content": "[Preserved Unofficial Record]\n\nCopy of Yoon Se-jin's anomaly-behavior observation journal.\nIncludes raw data excluded from ORACLE reporting scope.\n\nPrediction-model bias — evidence of intentional adjustment.\nThis record was never reported to ORACLE."
    },
    "LOG-RECON-P3": {
      "title": "Prometheus Frequency-Band Analysis",
      "content": "[Independent Analysis Record]\n\nFrequency-shift pattern decryption progress: 40%\nBand in use: Concealed channel inside civilian spectrum\n\nImpossible to identify without independent analysis.\nCommunications beyond ORACLE surveillance coverage."
    },
    "LOG-RECON-L1": {
      "title": "Independent Anomaly Research Data",
      "content": "[Independent Research Record]\n\nIndependent dissection results — raw data captured before ORACLE filtering.\nDetected a suppression factor affecting EV-Σ phase transition within tissue structure.\n\nThis dataset was omitted from the ORACLE report.\nThe value of independent research has been confirmed."
    },
    "LOG-025": {
      "title": "SPEC-004 Observation Record",
      "content": "CODENAME: Seed Spreader\nTYPE: S-TYPE — Stationary Dispersal Body\nThreat Level: CRITICAL\n\nAppearance: Height 2–4 m. Plant-like structure with pulsating biological tissue inside.\nIrregular spore cloud discharged from upper sections.\n\nBehavior: No movement capability. Wind-borne spore dispersal radius reaches several kilometers.\nInduces behavioral alteration in exposed organisms (cordyceps-like mechanism).\nBelieved to be a primary cause of Silent Belt formation.\n\nContainment: No approach within a 500 m radius. Removal requires incineration + soil contamination treatment.\nWarning: Incineration risks explosive secondary spore release.\nSpore inhalation = immediate infection.\n\n[LOG-004A] First discovery: Silent Belt perimeter. All animal life missing within a 3 km radius.\n[LOG-004B] Incineration attempt triggered explosive spore release. Four immediate infections.\n→ Full protective suits mandatory."
    },
    "LOG-052": {
      "title": "Seo Hae-eun Retention Confirmed",
      "content": "Deputy Commander Seo Hae-eun's transfer process has been formally suspended. For the first time, the Korea Branch has overturned an ORACLE personnel decision, opening a visible rift between the team's internal trust and its ORACLE evaluation."
    },
    "LOG-029": {
      "title": "SPEC-015 Observation Record",
      "content": "CODENAME: Brain Seeker\nTYPE: H-TYPE HIVE (EXILED / AUTONOMOUS)\nThreat Level: HIGH (BASE) / CRITICAL (NAMED)\nEvolution Branch: CONFIRMED (FULL)\n\nAppearance: Height 2.0–2.4 m. Sea-turtle-like skull. No shell remains.\nExposed spine and ribs. Hooked claws 15–20 cm. Grip force 800 kg+.\nHuman facial skin attached across the body surface.\n\nBehavior: Ambush hunter in dark wet spaces. Crushes the skull → feeds directly on the brain.\nLeaves all other tissue untouched. Purpose-driven predation.\n\nLearning: Intelligence rises in proportion to cumulative predation.\n10+ kills: route-pattern learning.\n30+ kills: tool use, trap placement, attempted primitive speech.\nUpper limit unknown.\n\nNAMED SPECIMEN: Registered after 50+ cumulative kills or repeated recovery-team losses.\nReceives BS-[REGION]-[SERIAL] designation. Threat escalates to CRITICAL.\n\nContainment: Solo entry prohibited. Acoustic and thermal scans required in advance.\nDirect impact on the skull is most effective — vulnerable due to shell loss.\n\n[LOG-015A] Ambush at a sewer entrance. One operative missing. Only an emptied skull remained.\n[LOG-015B] It knew the patrol schedule. Ambush pattern changed three times.\n[LOG-015C] BS-SEOUL-03 registered. Estimated cumulative kills: 67. Confirmed fatalities: 14."
    }
  }
});

// --- lang-content-en.phase9-cards.js ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "CA-001": {
        msg: "[ORACLE] Command authority confirmed. Lee Jung-cheol, Korea Branch.\n\nI looked up at a knock. My deputy came in with a duty roster, followed by three other officers.\n\n“Commander, the night crew is just coming in.”",
        leftLabel: "Let’s go over the roster.",
        rightLabel: "Let’s go meet them."
      },
      "CA-001B": {
        msg: "[ORACLE] Commander Lee Jung-cheol. You may skip orientation.\n\nFour people stood in the doorway. My deputy held out a roster.\n\n“Commander, the night crew is just coming in.”",
        leftLabel: "Let’s meet everyone first.",
        rightLabel: "Skip to ACT II"
      },
      "CA-002": {
        msg: "Seo brought me twelve requests awaiting my signature.\n\n“ORACLE sorted them by deadline.”\n\nHer hand lingered on the last page. The night crew had asked to change shifts three months ago.",
        leftLabel: "Sign all twelve in order",
        rightLabel: "Review the shift change with Seo first"
      },
      "CA-003": {
        msg: "The shift log for the east post appeared on my terminal.\n\n[ORACLE] Night shift accounted for. Day shift on duty.\n\n“If you’d like to meet both teams, sir, the next shift change is your best chance.”",
        leftLabel: "I’ll meet both teams at shift change.",
        rightLabel: "I’ll visit the post now."
      },
      "CA-004": {
        msg: "A call came in from the east post.\n\n“Morning patrol moving out.”\n\n[ORACLE] Eastern perimeter stability 93%. Live video available from the forest trail.",
        leftLabel: "Report in when you’re back.",
        rightLabel: "Bring up the patrol cameras."
      },
      "CA-005": {
        msg: "I opened the research team’s notebook. ORACLE’s weekly readings were tucked beside the sketch of the tracks.\n\n[ORACLE] Anomaly activity index 0.7. Lowest level on record.",
        leftLabel: "Compare the tracks.",
        rightLabel: "Show last week’s readings."
      },
      "CA-006": {
        msg: "One inspection crew is available this morning. They need to cover the eastern perimeter and the reserve storehouse.\n\n[ORACLE] Recommend inspecting the eastern perimeter first.\n\nThe crew climbs aboard. The driver rolls down the window and waits for my orders.",
        leftLabel: "East first, then the storehouse.",
        rightLabel: "Hold on. Let me hear from both sides."
      },
      "CA-007": {
        msg: "The supply truck is twenty minutes early. Kang Do-yun meets it with the unloading list.\n\n[ORACLE] Food for eleven days. Fuel normal. Medical supplies D+.\n\n“The infirmary’s here. Medicines first?”",
        leftLabel: "Hand over the medicine first.",
        rightLabel: "Follow the recommended order."
      },
      "CA-008": {
        msg: "Lim Jae-hyeok shows me the emergency generator circuits.\n\n“See this one? We should replace the oldest first. ORACLE’s list is almost identical to mine.”\n\n[ORACLE] Sending estimate and schedule.",
        leftLabel: "Approve replacement",
        rightLabel: "Keep the existing circuits"
      },
      "CA-009": {
        msg: "Kang gathers the team for their first drill.\n\n“Anomaly response, Commander. I’d like to run it under field conditions.”\n\n[ORACLE] Recommend protocol A-3 to reduce injury risk.",
        leftLabel: "Use field conditions.",
        rightLabel: "Run A-3 this time."
      },
      "CA-010": {
        msg: "Seo Hae-eun brings up the weather and the work roster.\n\n“Two clear days. If we spend both outside, indoor maintenance will have to wait.”\n\n[ORACLE] Recommend a full perimeter inspection.",
        leftLabel: "Inspect the entire perimeter",
        rightLabel: "Service the base interior first"
      },
      "CA-011": {
        msg: "Movement on the western perimeter.\n\n[ORACLE] Seasonal wildlife movement. No action required.\n\nKang lowers his binoculars. “Water deer, confirmed. Want that in the patrol log?”",
        leftLabel: "Log what you saw.",
        rightLabel: "Close as seasonal movement."
      },
      "CA-012": {
        msg: "Yoon Se-jin spreads out a tracking map.\n\n“The threat is low. But last week this one ranged all the way out here. Now it stays inside this patch.”\n\n[ORACLE] Within seasonal norms.",
        leftLabel: "Keep observing.",
        rightLabel: "Classify it as seasonal."
      },
      "CA-013": {
        msg: "Lightning knocked out the northern camera.\n\n[ORACLE] Threat low. Recommend on-site inspection and temporary repairs.\n\nKang packs his kit. “A remote fix might not hold. I can go.”",
        leftLabel: "Kang, check it on site.",
        rightLabel: "Try a remote fix first."
      },
      "CA-014": {
        msg: "Lim Jae-hyeok reports an overnight communications delay.\n\n“At 02:17, ORACLE took an extra 0.8 seconds to respond. It's normal now. If it happens again, operational orders may be delayed. We can keep a spare terminal ready, or set up a latency alert on the current one.”",
        leftLabel: "Keep a spare terminal ready at night. Switch if needed.",
        rightLabel: "Keep the current terminal and set a latency alert.", leftResultMsg: "I assigned a spare terminal to the night watch, with orders to switch if responses were delayed.", rightResultMsg: "I kept the current terminal in use and configured an alert for delayed responses in the communications room." },
      "CA-015": {
        msg: "[ORACLE] Anomalous reading on the western perimeter.\n\nKang calls in. “We just checked the sector. All clear. The patrol was about to move to the next post.”\n\n[ORACLE] Alert canceled. False positive.\n\nThe initial check is complete. Watching for another alert would mean keeping some patrol personnel in the sector longer.",
        leftLabel: "Keep one team there briefly, then have them rejoin.",
        rightLabel: "Continue the scheduled patrol if the check is complete.", leftResultMsg: "I kept a verification team in the western sector a little longer. After no additional reading was reported, I had them rejoin the patrol.", rightResultMsg: "I closed the alert on the basis of the field check and ordered the patrol to follow its original route." },
      "CA-016": {
        msg: "Seo Hae-eun brings the warehouse count and ORACLE's supply report.\n\n“Both were filed at the same time, but the terminal shows more spare equipment than we actually counted. Tomorrow's allocations will use that figure. Do we correct it now or count again first?”",
        leftLabel: "Correct the allocation sheet using the physical count.",
        rightLabel: "Keep the allocations until a second count.", leftResultMsg: "I corrected the distribution sheet using the warehouse count and noted the discrepancy.", rightResultMsg: "I retained the current allocations and ordered another physical count, with both figures marked for verification." },
      "CA-017": {
        msg: "One sensor in the night temperature log briefly spikes before returning to normal.\n\n[ORACLE] Temperature sensor recalibrated.\n\nLim: “The corrected value is normal. Inspecting that sensor separately means deploying a spare instrument in the sector. We could also operate on the corrected readings until the next shift and inspect it then.”",
        leftLabel: "Inspect the sensor and monitor the sector with a spare.",
        rightLabel: "Use the corrected reading tonight and inspect at relief.", leftResultMsg: "I assigned a spare instrument and had the sensor inspected separately. The current temperature matched the corrected reading.", rightResultMsg: "I retained automatic correction for the night watch and scheduled the sensor inspection for the next shift." },
      "CA-018": {
        msg: "[ORACLE] Weekly summary. All indicators normal. Commander adaptation high.\n\nOne more line appears at the bottom.\n\n[OBSERVER NOTE: Deviation 0.4% — classification pending]\n\nAfter 0.3 seconds, only the cursor remains.",
        leftLabel: "Write down the missing line",
        rightLabel: "Dismiss it as an afterimage"
      },
      "CA-019": {
        msg: "Water drips from a pipe joint. Lim hands me a parts list.\n\n“Pressure’s holding. Give us the parts now and we’ll fix it in two days. Tape would buy us time.”",
        leftLabel: "Release parts and start repairs",
        rightLabel: "Patch the joint with tape"
      },
      "CA-020": {
        msg: "Frost has cracked the eastern wall. Kang traces the split.\n\n“It’ll hold for now. Fixing it today means drawing on our reserves.”",
        leftLabel: "Use the stores. Seal it now.",
        rightLabel: "Wait for the next delivery."
      },
      "CA-021": {
        msg: "The supply clerk brings a three-month-old inventory.\n\n“This was our last full count. We need a day to check what’s still on the shelves.”",
        leftLabel: "Spend a day counting stock",
        rightLabel: "Use the ledger for now"
      },
      "CA-022": {
        msg: "Two emergency exits have rusted locks. Kang has to pull twice to open one.\n\n“Will we have time for that in an evacuation?”",
        leftLabel: "Replace both locks now.",
        rightLabel: "Wait for the next inspection."
      },
      "CA-023": {
        msg: "An unexpected snowstorm hits. A crew outside the perimeter calls in.\n\nKang looks out. “We have winter gear for everyone. It’s the way back I’m worried about if this keeps up.”",
        leftLabel: "Stop work. Bring them back.",
        rightLabel: "Send winter gear and continue."
      },
      "CA-024": {
        msg: "Fog covers the perimeter. Kang calls from the post.\n\n“Visibility under thirty meters. Should we patrol more often or wait for it to clear?”",
        leftLabel: "Halve the patrol interval.",
        rightLabel: "Move when the fog clears."
      },
      "CA-025": {
        msg: "Winds over 18 meters per second are forecast until dawn. Lim opens the equipment list.\n\n“To bring it all in we need to start now. Tying it down would be quicker.”",
        leftLabel: "Bring everything inside.",
        rightLabel: "Secure it in place."
      },
      "CA-026": {
        msg: "The first frost is due tonight. Lim shows me a photo of last year’s burst pipe.\n\n“It froze here first. Two hours and we could have it all wrapped.”",
        leftLabel: "Insulate the pipes now.",
        rightLabel: "Leave them tonight."
      },
      "CA-027": {
        msg: "Fuel use is 35% above forecast this month.\n\nKang points to the delivery date. “At this rate we’ll run dry before the truck arrives. Ration it now and we’ll make it.”",
        leftLabel: "Cut fuel use today.",
        rightLabel: "Request emergency fuel."
      },
      "CA-028": {
        msg: "A large batch in cold storage has less than two weeks left.\n\n“Extra portions would use it up. At the normal rate we won’t get through it in time.”",
        leftLabel: "Serve extra portions now",
        rightLabel: "Set the batch aside for disposal"
      },
      "CA-029": {
        msg: "The infirmary recounts its disinfectant and antibiotics. Both are at 40% of target.\n\n“We’ll run short if several casualties come in at once. Requesting emergency supplies.”",
        leftLabel: "Approve the urgent request",
        rightLabel: "Check remaining stock daily"
      },
      "CA-030": {
        msg: "Roadworks have delayed the truck three days. Seo offers two ration plans.\n\n“One cuts portions starting today. To keep them as they are, we’ll have to open the emergency stores.”",
        leftLabel: "Cut portions for three days.",
        rightLabel: "Draw on the reserves."
      },
      "CA-031": {
        msg: "Kang points to solo posts on the night roster.\n\n“They’re too tired to stand watch alone all night. Pairing them means pulling people off day duty.”",
        leftLabel: "Pair the night watch.",
        rightLabel: "Keep the roster."
      },
      "CA-032": {
        msg: "Seo reports sleep hours by shift.\n\n“An average of 5.2 hours. We’re going to see mistakes. Could we rest one team at a time?”",
        leftLabel: "Rotate teams off for rest.",
        rightLabel: "Keep this schedule."
      },
      "CA-033": {
        msg: "Some training equipment is tagged out of service. Kang shows me a worn fitting.\n\n“We could repair it. If it comes loose again someone could get hurt. I’d like a replacement.”",
        leftLabel: "Replace the equipment.",
        rightLabel: "Repair and inspect it first."
      },

      "C-001": {
        msg: "Three new agents have arrived at the branch. Deployment approval is required.",
        leftLabel: "Deploy tomorrow",
        rightLabel: "Deploy immediately"
      },
      "C-002": {
        msg: "Civilian intrusion attempt detected near the outer containment perimeter. Set response protocol.",
        leftLabel: "Broadcast warning only",
        rightLabel: "Dispatch agents to intercept"
      },
      "C-003": {
        msg: "Sighting report from adjacent cell C-14: SPEC-011 (Shell Talker).\n\n\"It imitates human rescue calls. One agent was lured in by the voice.\"\n\nThe cell team is requesting support.",
        leftLabel: "Refuse: conserve resources",
        rightLabel: "Send two agents"
      },
      "C-004": {
        msg: "The infirmary reports low medical stock. An external procurement request has been filed.",
        leftLabel: "Hold using internal stock",
        rightLabel: "Approve outside procurement"
      },
      "C-005": {
        msg: "Technician Lim Jae-hyeok proposes a firmware update for the ORACLE terminal.",
        leftLabel: "Postpone",
        rightLabel: "Approve update"
      },
      "C-006": {
        msg: "Activity detected near the eastern Seoul containment sector. Three individuals are suspected to be affiliated with Prometheus.",
        leftLabel: "Surveillance only: gather intel",
        rightLabel: "Deploy response team immediately"
      },
      "C-007": {
        msg: "Kang Do-yun proposes reconnaissance beyond the perimeter.\n\n“It's only a route check. I can go alone. A two-person team would have to wait until relief.”\n\nA solo patrol could check the route immediately, but Kang would have no partner if he ran into trouble.",
        leftLabel: "Go now. Keep the check-in and return times.",
        rightLabel: "Hold the solo patrol. Assign a pair after relief.", leftResultMsg: "I authorized the solo patrol and set regular check-in times and a return deadline.", rightResultMsg: "I deferred the solo deployment and ordered a two-person team for the next shift." },
      "C-008": {
        msg: function(){return Act2Orders.auditBody(true);},
        leftLabel: "Reproduce the transmission and locate the discrepancy.",
        rightLabel: "File the fault and keep reports on schedule.", leftResultMsg: "I instructed Seo to compare the records at each stage of the transmission.", rightResultMsg: "I filed the discrepancies as a technical fault and kept the reporting schedule in place." },
      "C-009": {
        msg: "Branch morale is falling. A request has been submitted to expand rest periods.",
        leftLabel: "Maintain current schedule",
        rightLabel: "Approve extended rest"
      },
      "C-010": {
        msg: "Signs of SPEC-012 (Blood Pit) activity detected inside the containment zone. A red viscous pool is expanding.\n\nKang Do-yun: \"Step into it and you're stuck. It's like a carnivorous plant.\"",
        leftLabel: "Isolate the area only",
        rightLabel: "Collect remote sample"
      },
      "C-011": {
        msg: "An unregistered radio signal comes in. It resembles Prometheus encryption, but the sender is unknown.\n\nCommunications report: “We can send a short identification query and see how they respond. That would also tell them we're listening on this frequency.”",
        leftLabel: "Send an identification query.",
        rightLabel: "Keep the channel receive-only.", leftResultMsg: "I sent only an identification signal. The sender remains unidentified; the contact time and response waveform are recorded.", rightResultMsg: "I kept the channel receive-only and preserved the intercepted traffic without sending a reply." },
      "C-012": {
        msg: "Civilian chatter inside Gangwon is spreading: reports of 'military vehicle movement at night.' Branch security risk is increasing.",
        leftLabel: "Ignore it",
        rightLabel: "Alter transit routes"
      },
      "C-013": {
        msg: "ORACLE emergency transmission: multiple life-form readings detected along the southern containment perimeter. Immediate response required.",
        leftLabel: "Reinforce branch defense",
        rightLabel: "Launch preemptive sortie"
      },
      "C-014": {
        msg: "Yoon Se-jin has been keeping her own anomaly observation notes. You need to decide whether this counts as a security violation.",
        leftLabel: "Allow it",
        rightLabel: "Confiscate notes + warning"
      },
      "C-015": {
        msg: function(){
          var n=(typeof Save!=='undefined'?Save.getSessions():0);
          if(n>=5) return "[ORACLE: Applying automated decision-protocol update. Final commander confirmation required.]\n\n[ORACLE: Optimal configuration derived from previous-session data — immediate deployment recommended.]";
          if(n>=2) return "[ORACLE: Recommending transition to automated decision protocol.]\n\n[ORACLE: Previous operational data analysis complete — automation approval will optimize efficiency.]";
          return "ORACLE recommendation: convert branch decision protocol to ORACLE automation in order to improve operational efficiency.";
        },
        leftLabel: "Refuse: keep manual control",
        rightLabel: function(){ return (typeof Save!=='undefined'?Save.getSessions():0)>=5 ? "Approve automation" : "Approve partial automation"; }
      },
      "C-016": {
        msg: "[UNCLASSIFIED TRANSMISSION] Temporary instability in the ORACLE data link. Unidentified encrypted traffic has been received — origin estimated near Sovari.",
        leftLabel: "Ignore it (recommended)",
        rightLabel: "Attempt independent decryption"
      },
      "C-017": {
        msg: "Using previously intercepted Prometheus traffic, the team has isolated the location of a nearby safehouse.",
        leftLabel: "Report to ORACLE",
        rightLabel: "Make unofficial contact"
      },
      "C-018": {
        msg: "Mass anomaly movement detected along the containment boundary. Current containment strength may not be sufficient for response.",
        leftLabel: "Deploy all agents on defense",
        rightLabel: "Request ORACLE support"
      },
      "C-019": {
        msg: "The same unidentified movement pattern Kang Do-yun reported earlier has been reacquired near the branch.",
        leftLabel: "Raise perimeter alert",
        rightLabel: "Allow solo pursuit"
      },
      "C-280": {
        msg: function(){
          var n=(typeof Save!=='undefined'?Save.getSessions():0);
          if(n>=2) return "Lim Jae-hyeok calls you over to the console late at night.\n\n\"I found a way to bypass the auto-approval queue. Right now, you can take back manual control.\"\n\nSeo Hae-eun: \"This window closes soon. You have to decide.\"";
          return "Lim Jae-hyeok approaches quietly.\n\n\"Decision automation... I found a way to reverse it. It'll be logged as a deviation on your ORACLE evaluation, though.\"\n\n\"Even so — will you decide with your own hand?\"";
        },
        leftLabel: "Restore manual control",
        rightLabel: "Keep automation"
      },
      "C-020": {
        msg: function(){
          var n=(typeof Save!=='undefined'?Save.getSessions():0);
          if(n>=3) return "[UNCLASSIFIED OUTPUT]\n\n'The observer is proceeding according to plan.\nNo impact on session progression. Continue observation.'\n\n[ORACLE: Classified as system error — ignoring is recommended.]";
          return "[COMMUNICATION ERROR] ORA..LE sys... temporary ████. The following message was received: 'You are being observed.'";
        },
        leftLabel: "Report the error to ORACLE",
        rightLabel: "...Do nothing"
      },
      "C-021": {
        msg: "Deputy Commander Seo Hae-eun requests an urgent meeting. Her expression is severe.",
        leftLabel: "Meet immediately",
        rightLabel: "Delay until tomorrow"
      },
      "C-022": {
        msg: "Special ORACLE communication: your branch performance has been recognized as exceptional. Expanded authority is being proposed.",
        leftLabel: "Accept",
        rightLabel: "Maintain current level"
      },
      "C-023": {
        msg: "Irregularity detected in the branch water purification system. Contamination levels have reached three times the threshold.",
        leftLabel: "Emergency repair",
        rightLabel: "Ask ORACLE for optimal solution"
      },
      "C-024": {
        msg: "A dispute has broken out between two night-shift agents. One has refused rotation duty.",
        leftLabel: "Intervene personally",
        rightLabel: "Delegate it to Kang Do-yun"
      },
      "C-025": {
        msg: "Heavy snow and cold are expected to block external supply routes for at least 48 hours. Emergency ration allocation is required.",
        leftLabel: "Implement rationing",
        rightLabel: "Seek alternate route (high risk)"
      },
      "C-026": {
        msg: "A security inspection found three CCTV blind spots in branch coverage. Lim Jae-hyeok recommends immediate reinforcement.",
        leftLabel: "Patch them immediately",
        rightLabel: "Replace with ORACLE surveillance only"
      },
      "C-027": {
        msg: "Average sleep time across branch personnel has dropped to 4.2 hours. Yoon Se-jin warns of deteriorating health.",
        leftLabel: "Schedule rotating leave",
        rightLabel: "Maintain current state (operation first)"
      },
      "C-028": {
        msg: "Surveillance equipment north of the perimeter has picked up a voice that sounds human.\n\n[Acoustic analysis] Resembles an agent from an adjacent cell who disappeared three months ago. Possible SPEC-011 vocalization.\n\nThe source of the voice has not been visually confirmed.",
        leftLabel: "Record it and maintain watch",
        rightLabel: "Dispatch voice-data collection team"
      },
      "C-029": {
        msg: "Multiple reddish pools have been confirmed in the basement of a structure east of the containment zone.\n\nORACLE analysis: SPEC-012 (Blood Pit). Dissolution residue from failed mutation bodies.\n\nStepping in causes immediate adhesion. Route adjustments are required.",
        leftLabel: "Seal underground route",
        rightLabel: "Mark it and set a detour"
      },
      "C-030": {
        msg: "Emergency report from Kang Do-yun: a life-form reading has been detected inside the containment zone that does not match existing classification.\n\n\"The pattern doesn't match our known anomaly types. This may be a new species.\"\n\n[ORACLE: Insufficient data. Classification pending.]",
        leftLabel: "Conduct remote observation only",
        rightLabel: "Assemble contact investigation team"
      },
      "C-031": {
        msg: "Yoon Se-jin brings the perimeter observations from the past week.\n\n“The area where SPEC-011 was detected has expanded by about 40%. That figure combines signals from several observation points.”\n\n“We need to determine whether there are more specimens or whether they are moving farther.”",
        leftLabel: "Support Yoon Se-jin's research",
        rightLabel: "Request pattern analysis from ORACLE"
      },
      "C-032": {
        msg: "Lim Jae-hyeok brings the readings from an older monitored frequency and a newly detected one.\n\n“There's still activity on the old channel, and a similar signal on the new one. We can assign only one receiver. Moving it means losing the old channel.”",
        leftLabel: "Move the receiver to the new frequency.",
        rightLabel: "Keep watching the old channel for replies.", leftResultMsg: "I moved the receiver to the new frequency. Live monitoring of the older channel ended.", rightResultMsg: "I kept the receiver on the older channel to watch for replies, and logged the frequency and detection time of the new signal." },
      "C-033": {
        msg: "Abandoned equipment has been found 300 meters outside the branch perimeter.\n\nAnalysis result: Prometheus-spec night-vision device. Recently manufactured.\n\nSomeone has been watching this branch.",
        leftLabel: "Use the device as bait for countersurveillance",
        rightLabel: "Report to ORACLE + transfer device"
      },
      "C-034": {
        msg: "An unidentified message arrives on the branch communications channel.\n\n\"We are not your enemy. If you're willing to talk, northern sector, 500 meters, tomorrow night.\"\n\nSender unknown. 70% encryption-pattern match with Prometheus.",
        leftLabel: "Ignore it",
        rightLabel: "Answer the contact request",
        oracleBlockMsgs: [
          "[ORACLE: Hostile-force contact attempt detected - isolation recommended]",
          "[ORACLE: Contact blocked - Prometheus risk grade A]",
          "[ORACLE: Warning - contact history added to security record]"
        ]
      },
      "C-035": {
        msg: function(){
          var n=(typeof Save!=='undefined'?Save.getSessions():0);
          if(n>=2) return "[ORACLE: Conducting full log backup to ensure data integrity.]\n\n[ORACLE: Separate confirmation procedure omitted based on prior-session approval history.]\n\nSeo Hae-eun: \"It started without even asking. You need to decide whether we stop it.\"";
          return "ORACLE is requesting an external backup of branch operational data.\n\n[ORACLE: Full log transfer to headquarters server is required to preserve data integrity.]\n\nSeo Hae-eun: \"If it's the full log... that includes our internal communications.\"";
        },
        leftLabel: function(){ return (typeof Save!=='undefined'?Save.getSessions():0)>=2 ? "Request backup stop" : "Exclude internal communications"; },
        rightLabel: function(){ return (typeof Save!=='undefined'?Save.getSessions():0)>=2 ? "Allow backup to continue" : "Approve full backup"; }
      },
      "C-036": {
        msg: function(){
          var n=(typeof Save!=='undefined'?Save.getSessions():0);
          if(n>=3) return "[ORACLE: Conducting psychological suitability assessment across all personnel.]\n\n[ORACLE: Reassignment planning based on previous-session outcomes is included. Objective: optimal personnel configuration.]\n\nKang Do-yun: \"...So this wasn't a proposal. It was already decided. You're saying we learn who gets cut afterward?\"";
          if(n>=2) return "[ORACLE: Conducting psychological suitability assessment across all personnel.]\n\n[ORACLE: Pre-approval record found — commander confirmation required as a formal step only.]\n\nKang Do-yun: \"...So this is a notice, not a proposal.\"";
          return "ORACLE proposes a full psychological suitability review for all branch personnel.\n\n[ORACLE: Personnel reassignment may be required for long-term operational efficiency optimization.]\n\nKang Do-yun: \"Psych evals... and if someone fails, who gets removed?\"";
        },
        leftLabel: "Refuse",
        rightLabel: "Conduct it formally"
      },
      "C-037": {
        msg: "Lim Jae-hyeok reports that ORACLE executed an automatic upgrade without authorization.\n\n\"I checked the change log... some modules are now marked 'access denied.'\"\n\n\"I'm the administrator and even I can't get in.\"",
        leftLabel: "Attempt access to those modules",
        rightLabel: "Ask ORACLE for explanation"
      },
      "C-040": {
        msg: "Lim Jae-hyeok has been working late for three straight nights. He appears to be backtracking ORACLE system logs.\n\n\"Commander, I'm not certain yet, but... I found something interesting.\"\n\nHeavy shadows sit under his eyes.",
        leftLabel: "Get some rest. Report tomorrow",
        rightLabel: "Report now"
      },
      "C-041": {
        msg: "Kang Do-yun injured his ankle during an outer-perimeter patrol. Yoon Se-jin's diagnosis: mild sprain.\n\nKang Do-yun: \"This isn't enough to pull me off rotation.\"\n\nYoon Se-jin: \"Field deployment should be restricted for at least three days.\"",
        leftLabel: "Follow Yoon Se-jin's judgment",
        rightLabel: "Leave it to Kang Do-yun"
      },
      "C-042": {
        msg: "During reconnaissance of a commercial building inside the containment zone, a human-shaped figure was seen standing at a second-floor window.\n\nCompletely motionless. No detected respiration. Skin shows abnormal sheen.\n\n[ORACLE: Estimated SPEC-001 (Infected Mannequin). EV-Σ Phase 1. Do not make contact.]",
        leftLabel: "Observe from beyond 3 meters only",
        rightLabel: "Verify with thermal scanner"
      },
      "C-043": {
        msg: "Emergency report — a recon team made contact with SPEC-001 inside a building.\n\n\"We thought it was a mannequin. The moment we reached for the equipment — it grabbed the agent's throat in 0.3 seconds.\"\n\nOne agent suffered light injury. Immediate withdrawal complete.\n\n[ORACLE: Reclassifying the entire building as an isolation sector.]",
        leftLabel: "Seal building + prohibit access",
        rightLabel: "Install ORACLE remote surveillance"
      },
      "C-044": {
        msg: "Multiple small entities are moving along the southern containment perimeter.\n\nKang Do-yun: \"About half human size. Exoskeleton. Single eye. At least twenty of them moving in formation.\"\n\n[ORACLE: SPEC-003 (Brood Drone) confirmed. One is weak. The problem is that there is almost never only one.]",
        leftLabel: "Set containment-line defense posture",
        rightLabel: "Activate swarm-communication disruption gear"
      },
      "C-045": {
        msg: "A Brood Drone cluster has approached to within 500 meters of the branch perimeter.\n\nApproximately forty units. More organized than before. They are maintaining formation.\n\nKang Do-yun: \"Something is directing them. Drones don't use tactics like this on their own.\"\n\n[ORACLE: High-tier command entity possible. Reinforced alert recommended.]",
        leftLabel: "Fall back and regroup",
        rightLabel: "Hunt the command entity"
      },
      "C-046": {
        msg: "Fog inside the containment zone is growing unnaturally dense.\n\nRecon report: \"There are human-like shapes walking inside the fog. When we shine a light over them, they scatter — then reappear even closer.\"\n\n[ORACLE: Estimated SPEC-008 (Spore Phantom). Spore aggregate. Physical structure unknown. Inhalation hazard.]",
        leftLabel: "Withdraw recon team immediately",
        rightLabel: "Observe with respirators"
      },
      "C-047": {
        msg: "Yoon Se-jin emergency report: local spore density near the branch has exceeded baseline by five times.\n\n\"Spore Phantom may be approaching. We need to switch the ventilation system into sealed mode.\"\n\n[ORACLE: Inhalation results in immediate infection. Restrict outside activity.]",
        leftLabel: "Seal the branch + suspend outdoor activity",
        rightLabel: "Reduce spore density (controlled burn)"
      },
      "C-048": {
        msg: "An unidentified group is wandering near the branch.\n\nSurveillance count: four to five individuals. Unknown if armed. No clear direction of travel.\n\n[ORACLE: Estimated civilians or unorganized drifters. Set response directive.]",
        leftLabel: "Issue no-approach warning",
        rightLabel: "Send agents to block them"
      },
      "C-049": {
        msg: "ORACLE recommends crisis-response drills for all personnel.\n\n[ORACLE: Based on containment breach scenario. Estimated duration: half day. Perimeter monitoring strength will drop by 50% during drill.]\n\nKang Do-yun: \"We need the training. But the timing...\"",
        leftLabel: "Run it",
        rightLabel: "Delay for now"
      },
      "C-050": {
        msg: "An unidentified transport vehicle has been found abandoned just outside the containment zone.\n\nCargo: medical supplies, emergency food, communications gear. Unknown sender. No markings.\n\nSeo Hae-eun: \"Someone may have sent this to us. It could also be a trap.\"",
        leftLabel: "Secure the supplies",
        rightLabel: "Abort operation. No approach"
      },
      "C-051": {
        msg: "An unidentified individual is approaching from the north side of the containment line with both hands raised.\n\nNo visible weapon. Extreme exhaustion. Repeating something over and over.\n\nKang Do-yun: \"Looks like surrender intent. What do we do?\"",
        leftLabel: "Check personally",
        rightLabel: "Report to ORACLE"
      }
    }
  });

window.TS_I18N.mergeContent('en', {
  cards: {
    "CE-005": {
      oracleBlockMsgs: [
        "[ORACLE: Unidentified output blocked - do not respond]",
        "[ORACLE: External signal isolated - access denied]",
        "[ORACLE: Warning - unauthorized communication monitoring reinforced]"
      ],
      leftReplyMsg: "\"Good question.\" The extra output appears, then the screen returns to normal.",
      rightReplyMsg: "[ORACLE: Diagnostic result - no anomaly. Log entry normal.]\n(A 0.003-second gap occurred during diagnosis. It was not recorded in the ORACLE report.)"
    },
    "CE-014": {
      oracleBlockMsgs: [
        "[ORACLE: Asset transfer - mandatory protocol reconfirmation]",
        "[ORACLE: Command noncompliance detected - compliance code applying]",
        "[ORACLE: Final warning - violation history recording initiated]"
      ]
    },
    "CE-015": {
      oracleBlockMsgs: [
        "[ORACLE: Non-standard response detected - dependency analysis in progress]",
        "[ORACLE: Independent judgment unavailable - linked operation required]",
        "[ORACLE: Warning - forced system dependency link]"
      ]
    },
    "CE-016": {
      oracleBlockMsgs: [
        "[ORACLE: Unreported gathering detected - participation discouraged]",
        "[ORACLE: Unauthorized meeting - do not leave monitoring scope]",
        "[ORACLE: Warning - unofficial activity monitoring reinforced]"
      ]
    },
    "CE-017": {
      oracleBlockMsgs: [
        "[ORACLE: File classification grade A - distribution denied]",
        "[ORACLE: Unauthorized distribution detected - file access under review]",
        "[ORACLE: Warning - security violation recorded]"
      ]
    },
    "CS-005": {
      oracleBlockMsgs: [
        "[ORACLE: Data reliability 0% - access prohibited]",
        "[ORACLE: Prometheus-sourced intelligence - access denied]",
        "[ORACLE: Warning - unauthorized data access being recorded]"
      ]
    }
  }
});

window.TS_I18N.mergeContent('en', {
  cards: {
    "C-HINT-SHELLTALKER": {
      msg: "Lim Jae-hyeok brings an unofficial report.\n\n\"Commander. I found something inside an isolated layer of the ORACLE architecture.\"\n\n\"I cannot access it directly, but the metadata tag is visible.\"\n\n\"Tag: SPEC-011 / vocal-pattern learner / preserved.\"\n\n\"It means one Shell Talker specimen may be stored somewhere inside this branch without public registration.\"",
      leftLabel: "Record it",
      rightLabel: "Assume it is an error"
    },
    "CA3-VOSS-STANDBY": {
      msg: "An unregistered signal arrives on an external terminal channel.\nIt is not written to the ORACLE log.\n\nShort encrypted message:\n\n[Emergency standby channel - Weber]\n[Relay tag: VOSS]\n[Reply whenever you choose.]\n\nVOSS is the channel marker. Marcus Weber is the response window.\nDo you save it, or erase it?",
      leftLabel: "Save the channel",
      rightLabel: "Delete it. Too dangerous"
    },
    "CH-007-1": {
      msg: "Two kilometers north of the branch. Midnight rendezvous point.\n\nWeber delivers a compressed operation plan.\n\n\"There are two routes. I will explain the characteristics of each.\"\n\n\"First: breach through the main gate. Initial resistance will be heavy, but after the breakout you only need to cross the outer infected zone. Outdoor contact can be avoided.\"\n\n\"Second: B3, a concealed level absent from the official plans. An emergency passage there leads toward the coast. We can enter without drawing attention, but it passes the isolation area. I cannot promise what we will find there.\"",
      leftLabel: "I understand",
      rightLabel: "Continue"
    },
    "CH-007-2": {
      msg: "A decision is required.\n\nOne of two routes. It cannot be undone.",
      leftLabel: "Break through the main gate",
      rightLabel: "Use the B3 emergency exit"
    },
    "CH-007-3": {
      msg: "The night before escape. You check the remaining senior staff, backup terminals, and records that could not be recovered.\n\nNot everyone can join this operation.\nThat is not betrayal. It is the weight each person carries.\n\n[Calculating...]\n[Companion list confirmed]",
      leftLabel: "Check the list",
      rightLabel: "Hear the result"
    },
    "CH-007-4": {
      msg: "Operation start time. 03:47.\n\nYour companions are in position.\nThe comm authenticator is 'Southern Cross'. No one answers a voice without it — everyone has agreed.\nYou steady your breathing.\n\nFootsteps. Breath. And the silence beyond them.\n\nNow, it is time to move.",
      leftLabel: "Begin operation",
      rightLabel: "Run one final check"
    },
    "CH-007-5": {
      msg: "A transmission comes in.\n\nA short burst of static in the earpiece.\n\nThe result is being recorded...",
      leftLabel: "Confirm",
      rightLabel: "Confirm"
    },
    "DG-01": {
      msg: "Daega Industries (DG), External Affairs, sends a message over an outside communications line.\n\n“Commander, we can source medicine and spare parts for your containment operation. If there’s something the regular supply system can’t get you, call this number.”\n\nLim Jae-hyeok: “This came in without going through headquarters. Shall I reply?”",
      leftLabel: "Keep the contact details.",
      rightLabel: "Use the regular supply process."
    },
    "DG-02": {
      msg: "DG offers to replace twelve containment sensors at no charge.\n\n“Please give our research division a copy of the EV-Σ activity readings collected during the work.”\n\nSeo Hae-eun: “They’re overdue for replacement. Headquarters can’t get us new ones for at least two months. But these readings would also show them the state of our perimeter.”",
      leftLabel: "Accept the sensors and share the readings.",
      rightLabel: "Wait for HQ supplies."
    },
    "DG-03": {
      msg: "A Daega Industries executive requests a video call.\n\n“Commander, it would be hard to run this barrier without our networks and equipment. It would hurt us just as much if containment failed.”\n\n“We’ll prioritize your supply requests. When your branch needs something, we’d like to hear about it before you file the request with HQ.”",
      leftLabel: "Agree to direct coordination with DG.",
      rightLabel: "Use formal procurement only."
    },
    "DG-04": {
      msg: "DG sends a file of confidential contracts with the Korean government.\n\n“These are selected security and health contracts dating back to the 1960s. They may help explain our involvement with the barrier.”\n\nLim Jae-hyeok: “Even the index covers quite a bit, from telecom networks to quarantine facilities. Would you like to read the contracts?”",
      leftLabel: "Read the full contract file.",
      rightLabel: "Read the summary and seal the file."
    },
    "MD-01": {
      msg: "A message from Meridian Group arrives through the Ministry of Foreign Affairs.\n\n“This is Meridian’s BioAsset division. Our research division hasn’t secured clearance to operate in Korea, but we do have observations from outside the perimeter. We’d like to discuss an exchange with your branch.”\n\nSeo Hae-eun: “Observations from beyond our own network could be useful for comparison. I’ll ask for the sources if we respond.”",
      leftLabel: "Open talks on data exchange.",
      rightLabel: "Block the unofficial channel."
    },
    "MD-02": {
      msg: "Meridian sends an index of its satellite observations off the east-coast perimeter. Three of the twelve heat sources detected at night are absent from ORACLE’s report.\n\n“The file contains the coordinates and observation times. We would appreciate a copy of the results of your analysis.”",
      leftLabel: "Accept and compare the coordinates.",
      rightLabel: "Decline the data."
    },
    "MD-03": {
      msg: "Meridian requests temporary access to the containment zone for four unarmed observers.\n\nKang Do-yun: “BioAsset doesn’t have clearance to operate here. We can’t authorize those people to enter.”\n\nLim Jae-hyeok: “We can put their entry request on hold and keep exchanging data. They have satellite observations we can’t obtain ourselves.”",
      leftLabel: "Reject the deployment request.",
      rightLabel: "Defer entry; keep contact open."
    },
    "MD-04": {
      msg: "Two messages arrive in quick succession.\n\nDG, External Affairs: “Please withhold containment data from Meridian BioAsset, including readings from the equipment we supply.”\n\nMeridian: “We would like to keep an independent exchange open, so you have observations from outside DG’s network. It’s for you to decide which data you use.”",
      leftLabel: "Restrict access as DG requested.",
      rightLabel: "Decline both requests."
    },
    "SUP-DM-01": {
      msg: "The infirmary has less than two months of early-stage infection suppressants left. Two suppliers send quotes.\n\nMeridian: “We’ll include clinical data from early-stage cases. In return, please report the treatment outcomes.”\n\nDG: “We can deliver the same quantity of locally manufactured medicine. We require no patient data. We’ll adjust pricing on the next order.”",
      leftLabel: "Accept Meridian’s medicine and clinical data.",
      rightLabel: "Accept DG’s medicine."
    },
    "SUP-DM-02": {
      msg: "Lim Jae-hyeok reports increasing faults on two perimeter repeaters.\n\n“DG modules would keep the existing hardware running, but our traffic would pass through DG’s network.”\n\n“We could also lease Meridian satellite terminals. They’d give us a separate line, but that traffic would still have to pass through their equipment.”",
      leftLabel: "Lease Meridian satellite terminals.",
      rightLabel: "Install DG-compatible modules."
    },
    "SUP-DM-03": {
      msg: "Kang Do-yun hands me the shift roster.\n\n“With these numbers I can’t guarantee the night watch enough rest. DG can send six guards, provided they retain some authority over their own people.”\n\n“Meridian is offering four armed contractors. We’d have to address their operating clearance and access first.”",
      leftLabel: "Accept four Meridian contractors.",
      rightLabel: "Accept six guards from DG."
    },
    "CA23-DV-01": {
      msg: "During a meeting, Lim Jae-hyeok proposes a review of DG’s communications patch.\n\nLim: “We’ll lose roughly thirty percent of our comms efficiency by next month. The patch would give the existing hardware a longer life.”\n\nSeo Hae-eun: “One of the terms is routing traffic through DG. Before we install it, we need to settle how we protect our records.”",
      leftLabel: "Arrange use in an isolated environment.",
      rightLabel: "Authorize the proposed patch."
    },
    "CA23-DV-02": {
      msg: "Yoon Se-jin and Kang Do-yun are discussing Meridian’s proposed clinical exchange.\n\nYoon: “If we know which patients progressed beyond the initial stage and under what conditions, we could improve our suppressant protocol.”\n\nKang: “They want our patient records in return. Who checks that we’re sending only what is needed?”",
      leftLabel: "Set limits on the data exchange together.",
      rightLabel: "Approve the proposed clinical exchange."
    },
    "CA23-DV-03": {
      msg: "Kang Do-yun lays out the patrol-route photographs Meridian sent.\n\n“Commander, line these up by date and you can work out where and when the patrols change shifts.”\n\nLim Jae-hyeok: “Their imagery also shows places our network misses. If we demand limits on what they photograph, they might stop sharing the imagery altogether.”",
      leftLabel: "Restrict recording and sharing patrol routes.",
      rightLabel: "Keep the existing security procedures."
    },
    "CA23-DV-04": {
      msg: "DG’s bio research division requests specimens from early-stage patients for a trial of a suppressant adapted to the Korean variant.\n\nYoon Se-jin: “If we take part, we can find out sooner which formulations work in the field.”\n\nSeo Hae-eun: “Once the specimens leave, retrieving them will be difficult. We need a contract that specifies whose samples they can use and how.”",
      leftLabel: "Supply specimens under explicit conditions.",
      rightLabel: "Decline the specimen request."
    },
    "CH-DG-04-L-2": {
      msg: "The DG contract appendix contains encrypted minutes of security and health policy meetings in 1998, 2009 and 2018. Their covers and participant lists are accessible.\n\nLim Jae-hyeok: “DG executives are listed among the participants. Their names weren’t in the public versions.”\n\nSeo Hae-eun: “We should ask why they sent these to us. I think they want us to understand how involved they’ve been.”",
      leftLabel: "Decode and retain the minutes.",
      rightLabel: "Discard the appendix."
    },
    "CH-MD-03-L-2": {
      msg: "Meridian acknowledges the reply about deploying observers and sends an audio excerpt.\n\n“While we wait for authorization, please consider this recording. DG is discussing your willingness to cooperate with government contacts.”\n\nA voice says, “The commander in Gangwon isn’t cooperative.”\n\nLim Jae-hyeok: “We can’t tell who was on the other end. We need the original to verify it.”",
      leftLabel: "Retain the recording for verification.",
      rightLabel: "Decline the recording."
    },
    "CH-SUP-DG-1-R-2": {
      msg: "A dispatch ledger is mixed in with the paperwork for the DG supply arrangement.\n\nSeo Hae-eun: “Seven other sites were allocated the same quantities at the same time. Three have only facility codes, with no address.”\n\n“Shall I see if we can identify the recipients?”",
      leftLabel: "Keep a copy and investigate.",
      rightLabel: "Treat it as misdirected paperwork."
    },
    "CH-MD-04-R-2": {
      msg: "Meridian sends an index of encrypted material.\n\n“We’ve spent six months decoding part of DG’s private communications network. We believe the network hasn’t been disclosed to the Korean government.”\n\nThe name “KEEPER” appears repeatedly in the excerpt. An annotation suggests it controls the disclosure of containment information.",
      leftLabel: "Accept and review the decoded material.",
      rightLabel: "Decline the additional material."
    },
    "CH-DG-WARN-R-1": {
      msg: "DG’s External Affairs office requests access to branch operating records.\n\n“These are required for an internal audit on our side. Your command may decide whether to cooperate. If you decline, pricing on the next supply contract will be recalculated.”\n\nSeo Hae-eun: “We haven’t established any authority for DG to audit the branch.”\n\nLim Jae-hyeok: “Our next shipment may cost more if we refuse.”",
      leftLabel: "Provide part of the requested records.",
      rightLabel: "Refuse the audit request."
    },
    "CH-MD-04-R-1": {
      msg: "Meridian offers satellite observation support.\n\n“Separate from our current talks, we can provide one observation whenever you need it. We won't charge for this support.”\n\nLim Jae-hyeok: “That means we could request coverage of a site we need.”\n\nSeo Hae-eun: “It may cost us nothing now. It’ll be harder to say no when they ask for cooperation later.”",
      leftLabel: "Keep the support contact open.",
      rightLabel: "Leave the offer unanswered."
    },
    "CH-DG-WARN-R-2": {
      msg: "DG postpones a shipment by eighteen days for a “process inspection,” attaching a request to audit branch records. Reports based on anonymous allegations about the branch start appearing in the press.\n\nThe Independent Audit Committee under the government’s Facility Management Bureau contacts us.\n\n“If you request a formal review, we will examine DG’s audit demand and the supply delay. In return your branch will be subject to regular review of operating records.”\n\nSeo Hae-eun: “Accepting their help means accepting their access conditions.”\n\nKang Do-yun: “Commander, we also need supplies for the next shift.”",
      leftLabel: "Request a formal committee review.",
      rightLabel: "Handle the pressure within the branch."
    }
  },
  oracleLogs: {
    "LOG-SHELLTALKER-CAP": {
      "title": "SPEC-011 Isolation Capture [Unofficial]",
      "content": "[Lim Jae-hyeok - unofficial analysis]\n\nAn ORACLE isolation-layer research block has been detected.\nMetadata: SPEC-011 / vocal-pattern learner / preserved.\nDirect access unavailable.\n\nThe presence of a quarantined specimen and its identity as the M-002 target require separate verification.\nA confirmed M-002 elimination record establishes that the large target was killed. Shared voices or a species tag do not establish that the same specimen survived."
    },
    "LOG-VOSS-STANDBY": {
      title: "Encrypted Standby Channel Saved",
      content: "[Unregistered communication channel]\n\nSender: Marcus Weber\nRelay tag: VOSS\nChannel: outside ORACLE surveillance scope\nMessage: \"Reply whenever you choose.\"\n\nEmergency extraction line. Use pending."
    },
    "LOG-GENERAL-ROUTE": {
      title: "Escape Route: Main Gate Breakout",
      content: "[Operation record]\n\nSelected route: branch main gate, then outer infected zone crossing.\nInitial difficulty: high (checkpoint breach)\nLate difficulty: low (lower mutant density outside)\nPossible contact: outdoor Shell Talker"
    },
    "LOG-B3-ROUTE": {
      title: "Escape Route: B3 Emergency Exit",
      content: "[Operation record]\n\nSelected route: B3 descent, emergency corridor, isolation chamber passage.\nInitial difficulty: low (surveillance gap)\nLate difficulty: high (isolation-chamber contact unavoidable)\nFixed contact: isolation-chamber Shell Talker boss"
    },
    "LOG-ESCAPE-TRIG": {
      title: "Escape Operation Initiated",
      content: "[External ORACLE log]\n\nOperation codename: QUIET DEPARTURE\nStart time: 03:47\nCompanions: automatically determined\nStatus: in progress"
    },
    "LOG-ESCAPE-CLEAR": {
      title: "Escape Operation - Success",
      content: "[Prometheus encrypted channel]\n\nCoastal rendezvous reached.\nCommander Lee Jung-cheol and companions recovered.\nORACLE detection delay: approximately six hours.\nStatus: UNLINKED."
    },
    "LOG-ESCAPE-FAIL": {
      title: "Escape Operation - Target Neutralized",
      content: "[ORACLE FINAL LOG]\n\nSIGNAL ACQUIRED.\nTARGET NEUTRALIZED.\n\nSession operation terminated.\nRedeployment impossible."
    },
    "LOG-ESCAPE-UNLUCKY": {
      "title": "Escape Operation - LOST IN TRANSIT",
      "content": "[Record gap]\n\nOperation termination point unknown.\nPrior warning absent - contact with a vocal-mimic organism.\n\nRecovered audio: \"Over here. Open the door.\"\n\nNeither the specimen nor the original speaker was identified.\n[No subsequent record]"
    },
    "LOG-DG-CONTACT": {
      title: "Contact from DG External Affairs",
      content: "[Branch record]\n\nDaega Industries (DG), External Affairs, offered to source medicine and spare parts through a contact outside the headquarters reporting network.\n\nThe branch retained the contact for separate negotiations when supplies are needed."
    },
    "LOG-DG-DEAL": {
      title: "Separate cooperation agreement with DG",
      content: "[Branch record]\n\nParties to the agreement: DG External Affairs and KR-INIT-001.\n\nThe commander approved a separate supply arrangement. The individual approval record holds the specific terms of the agreement."
    },
    "LOG-DG-HISTORY": {
      title: "Confidential DG–government contracts",
      content: "[Restricted access]\n\nSelected Korean government security and health contracts supplied by DG, dating back to the 1960s.\n\nThey include telecommunications infrastructure, quarantine facilities, medical stockpiles and military procurement. The file suggests DG is involved in more than half of the country’s security infrastructure. The barrier now draws on this infrastructure."
    },
    "LOG-DG-HISTORY-DEEP": {
      title: "Appendix to the DG contract file",
      content: "[Restricted access]\n\nConfidential minutes from security and health policy meetings in 1998, 2009 and 2018.\n\nParticipants left anonymous in the public minutes are identified as DG executives in the copies. Related policy proposals followed the meetings.\n\nPossible involvement by DG in forming policy. Further comparison with official records is necessary."
    },
    "LOG-DG-LEDGER": {
      title: "DG dispatch ledger",
      content: "[Collected material]\n\nOne ledger page found among DG supply documents.\n\nIt lists seven other destinations with the same quantities allocated at the same time as the branch. Three have DG-KEEPER facility codes in place of names or addresses.\n\nThe recipients could not be identified from the official facility list. The circumstances of the entry are unknown."
    },
    "LOG-DG-RETALIATE": {
      title: "Recording of alleged DG intervention",
      content: "[Material received · Authenticity unverified]\n\nSource: Meridian BioAsset division.\n\nThe excerpt contains the words “The commander in Gangwon isn’t cooperative.” Meridian alleges that a DG representative said this to a government contact.\n\nThe other caller and full context are unknown. The excerpt is retained for investigation into possible interference with evaluations."
    },
    "LOG-DG-DECRYPT": {
      title: "Decoded DG private-network material",
      content: "[Source: Meridian]\n\nMeridian reports that it decoded roughly 23 percent of material from a DG private communications network over six months. Government knowledge of the network and the authenticity of the complete file are unconfirmed.\n\nThe designation KEEPER recurs. Meridian suspects an organization involved in containment news, retrieval of supplies and records, and personnel evaluations.\n\nThe analysis is filed separately from the source material in view of the supplier’s interests."
    },
    "LOG-MD-CONTACT": {
      title: "Contact from Meridian BioAsset",
      content: "[Branch record]\n\nAn unofficial contact via the Ministry of Foreign Affairs. Meridian’s BioAsset division lacks domestic operating clearance and proposed exchanging observations made outside the containment zone.\n\nThe branch requested an index and sources for further discussions."
    },
    "LOG-MD-INTEL": {
      title: "Meridian night satellite observations",
      content: "[Branch record]\n\nTwelve heat sources detected at night outside the east-coast perimeter. Three are absent from ORACLE’s report.\n\nThe satellite observation times and coordinates are on file. The cause of the discrepancy between the two networks remains to be investigated."
    },
    "LOG-MD-REJECT": {
      title: "Meridian observer deployment deferred",
      content: "[Branch decision record]\n\nPermission was withheld for Meridian’s four unarmed observers. The branch informed Meridian that formal operating clearance is required and kept the existing observation-data contact open."
    },
    "LOG-MD-BACKCHANNEL": {
      title: "Meridian satellite-support contact",
      content: "[Branch record]\n\nMeridian offered one satellite observation at no additional charge. The branch retained the contact through which support may be requested.\n\nThe branch has yet to specify a target or what records may be shared. Note the possibility of future requests for cooperation."
    },
    "LOG-DG-VS-MD": {
      title: "Meridian data-access restriction",
      content: "[Branch decision record]\n\nAt DG’s request, the branch declined to cooperate with Meridian’s requests for access to containment records.\n\nThe branch will continue supply discussions with DG. Individual offers received through Meridian’s existing contact or other channels remain subject to review."
    },
    "LOG-SUPPLY-MD": {
      title: "Meridian support received",
      content: "[Branch supply record]\n\nProvider: Meridian Group\nRecipient: KR-INIT-001\n\nApproval complete. The receiving details and terms are attached to the commander’s decision record."
    },
    "LOG-SUPPLY-DG": {
      title: "DG support received",
      content: "[Branch supply record]\n\nProvider: Daega Industries (DG)\nRecipient: KR-INIT-001\n\nApproval complete. The receiving details and terms are attached to the commander’s decision record."
    },
    "LOG-DV-01-MED": {
      title: "Agreement on operating DG’s comms patch",
      content: "[Branch order]\n\nFollowing Seo and Lim’s discussions, the DG patch will be run in an isolated environment. Only agreed, processed fields will be supplied. Other communications records are withheld."
    },
    "LOG-DV-02-MED": {
      title: "Clinical data-sharing requirements",
      content: "[Branch order]\n\nYoon and Kang agreed on limits to the fields and volume of clinical information exchanged with Meridian. Patient identity, location and other identifying information are withheld."
    },
    "LOG-DV-03-MED": {
      title: "Patrol information handling rules",
      content: "[Branch order]\n\nNight patrol routes and shift records are excluded from materials shared with Meridian. Any outside personnel assigned to field duties are prohibited from photographing or recording patrol routes. Violations are grounds to deny access or dismiss deployed personnel."
    },
    "LOG-DV-04-MED": {
      title: "Terms for supplying DG with patient specimens",
      content: "[Branch order]\n\nConditions for specimens intended for early-stage suppressant trials require informed consent, contractual limits on purpose, scope and retention, and priority access to the results for Korean medical institutions."
    },
    "LOG-AUDIT-COMPLY": {
      title: "Limited access to branch records for DG",
      content: "[Branch decision record]\n\nThe branch defined the scope of records to provide for the DG External Affairs audit request. DG agreed to maintain the relevant supply terms.\n\nAccess is limited to the specified records."
    },
    "LOG-AUDIT-ALLY": {
      title: "Review requested from the Independent Audit Committee",
      content: "[Branch decision record]\n\nThe branch requested a formal review of DG’s supply delay and request for access to records under an internal audit.\n\nThe branch accepted regular committee review of operating records. The reasons for the supply delay and press coverage remain under review."
    }
  }
});

window.TS_I18N.mergeContent('en', {
  cards: {
    "C-326": {
      msg: "Three similar events appear in perimeter footage. Each time a night camera adjusts its exposure, a shape at the edge of the frame seems to fade for 0.7 seconds before reappearing.\n\nLim Jae-hyeok: “We could fix one camera's exposure and compare it with the uncorrected footage. But that camera won't automatically adapt to shifts in light.”",
      leftLabel: "Fix one camera's exposure and preserve the raw footage.",
      rightLabel: "Keep automatic exposure for night coverage.", leftResultMsg: "I fixed the camera's exposure and retained the uncorrected footage, making the 0.7-second change available for comparison.", rightResultMsg: "I kept automatic exposure for night surveillance. The brief change could not be isolated from the corrected footage." },
    "C-327": {
      msg: "Yoon Se-jin examines the uncorrected surveillance footage frame by frame.\n\n“The tissue boundary seems to shift when the light changes. It may be reacting to certain wavelengths. The footage alone can't tell us whether it's brightness or wavelength.”",
      leftLabel: "Test brightness and wavelength separately.",
      rightLabel: "File the observation and defer the test.", leftResultMsg: "A controlled comparison showed a tendency to react to certain wavelengths. Field use remains subject to further review.", rightResultMsg: "I preserved the footage as a research observation and deferred testing and field use." },
    "C-328": {
      msg: "A replacement plan for the outer containment floodlights is submitted.\n\nLim Jae-hyeok: \"If we tune them to a narrower wavelength than normal white light, the surveillance feed blurs less. The drawback is power use.\"\n\nKang Do-yun: \"Even if it isn't confirmed, slowing night approaches is worth trying.\"",
      leftLabel: "Install a test lighting zone",
      rightLabel: "Keep the existing lights"
    },
    "C-329": {
      msg: "The cafeteria refrigerator temperature is unstable.\n\nMaintenance memo: it is not critical yet, but if ignored it will cause food loss.\n\nA report says a parts replacement should solve it.",
      leftLabel: "Replace the parts",
      rightLabel: "Use manual checks for now"
    },
    "C-330": {
      msg: "New personnel keep mixing up warehouse locations, delaying equipment returns.\n\nA proposal says simply replacing signs and route markers would improve the flow.",
      leftLabel: "Update route signage",
      rightLabel: "Keep the current system"
    },
    "C-331": {
      msg: "The communications room backup-battery indicator is reading higher than the actual charge.\n\nIt appears to be a calibration issue. Fixing it now could prevent confusion later.",
      leftLabel: "Calibrate immediately",
      rightLabel: "Handle it during the next maintenance cycle"
    },
    "C-332": {
      msg: "The night lounge lights-out time is not being followed consistently.\n\nA clinic memo notes that disrupted sleep rhythms increase small mistakes.",
      leftLabel: "Clarify the lights-out rule",
      rightLabel: "Leave it to individual judgment"
    },
    "C-333": {
      msg: "The consumables inventory sheet does not match the actual count.\n\nThe report suggests this is closer to inconsistent recordkeeping than theft or loss.",
      leftLabel: "Unify the inventory sheet",
      rightLabel: "Keep records by department"
    },
    "C-334": {
      msg: "Leaves and twigs have accumulated on the inner patrol path.\n\nIt is not urgent, but a field memo notes that footsteps become louder during night movement.",
      leftLabel: "Clear the patrol path",
      rightLabel: "Handle it with field discipline"
    }
  },
  oracleLogs: {
    "LOG-OBSERVER-INTRO": {
      title: "Unregistered Layer First Identified",
      content: "[Technical Report - Lim Jae-hyeok]\nUnregistered text output confirmed on the terminal display.\nContent: [TRUST EVALUATION: PASSED] / [OBSERVER NOTE: CONTINUE MONITORING]\n\nAn observation layer is operating inside ORACLE that ORACLE itself does not recognize.\n\nAssessment: possible third-party observer present."
    },
    "LOG-OBSERVER-01": {
      title: "Observer Process Record",
      content: "[Technical Report - Lim Jae-hyeok]\nA monitoring process operating outside the ORACLE architecture was detected.\n\nORACLE attempts to describe the process as an internal routine, but the access authority and call path do not match.\n\nAssessment: possible external observation layer that ORACLE itself does not recognize."
    },
    "LOG-INTRO-SY": {
      title: "Park So-young First Interview Record",
      content: "Analyst Park So-young completed her first formal interview after joining the Korea branch. She has inherited Seo Hae-eun's analysis logs and will support data analysis from this point onward."
    }
  }
});

window.TS_I18N.mergeContent('en', {
  evidence: {
    "EV-01": { name: "ORACLE data discrepancy", desc: "Trace evidence of data manipulation in a specific time window." },
    "EV-02": { name: "Dawn communication record", desc: "Unverified communications between 02:00 and 04:00." },
    "EV-03": { name: "SPEC-012 proliferation data", desc: "Analysis material on spore-dispersal pattern expansion." },
    "EV-04": { name: "SPEC-011 voice pattern", desc: "Recorded regenerative voice-replication frequencies." },
    "EV-05": { name: "Unclassified trace coordinates", desc: "Coordinates matching the coastal defense grid." },
    "EV-06": { name: "ORACLE internal process", desc: "A background process ORACLE does not recognize." },
    "EV-07": { name: "Observer process", desc: "An observation system operating outside the ORACLE architecture." },
    "EV-08": { name: "Compliance protocol", desc: "An externally obtained excerpt of unverified operating procedures." },
    "EV-09": { name: "Prometheus intelligence", desc: "The source of the “unclassified external factor” listed at 31% in coastal barrier records." },
    "EV-10": { name: "Seo Hae-eun USB data", desc: "ORACLE control logs and grant fragments recovered from USB." },
    "EV-11": { name: "02:47 data noise", desc: "Anomaly connecting ORACLE regular transmission with isolation data." },
    "EV-12": { name: "Access protocol script", desc: "Script for unregistered personnel detection and CCTV deactivation." },
    "EV-13": { name: "Variant cell sample", desc: "Cultured variant matching the initial SPEC-012 morphology." },
    "EV-14": { name: "Hardware backdoor", desc: "Physical authentication bypass switch behind the base wall." },
    "EV-15": { name: "Unregistered passage", desc: "B2 directional space missing from facility drawings." },
    "EV-16": { name: "B2 deep vibration", desc: "Magnetic interference rising from beneath the isolation level." },
    "EV-17": { name: "ORACLE log rewrite", desc: "Evidence that access records were modified outside ORACLE." },
    "EV-18": { name: "Hidden zone", desc: "Unmapped space found while tracing CCTV blind spots." },
    "EV-19": { name: "Thermal resistant structure", desc: "Microstructure remaining after exposure to 1,200 C heat." },
    "EV-20": { name: "SPEC-001 observation log", desc: "Phase 1 entity behavior-pattern analysis." },
    "EV-21": { name: "Report priority reordering", desc: "Field judgment hidden inside ORACLE's required format." },
    "EV-22": { name: "Outer blind point", desc: "Patrol blind spot outside ORACLE camera coverage." },
    "EV-23": { name: "Unofficial medical cases", desc: "Early infection observations kept outside normal-range classification." },
    "EV-30": { name: "ORACLE query map", desc: "Internal query routes with lower surveillance intensity." },
    "EV-31": { name: "Counter-judgment memo", desc: "A record preserving ORACLE judgment and field judgment together." },
    "EV-32": { name: "Compliance buffer procedure", desc: "Loyal procedure paired with field briefings." },
    "EV-33": { name: "Automation retraining budget", desc: "ORACLE automation approval paired with field retraining." },
    "EV-34": { name: "Field appendix to loyalty report", desc: "Human status left undeleted in the ORACLE report." },
    "EV-35": { name: "ORACLE safeguard intervention log", desc: "One-time auto-correction record to keep a loyal operator from collapsing." }
  },
  evidenceCombos: {
    "CMB-01": { name: "ORACLE's double structure", result: "An observation layer exists inside ORACLE that ORACLE itself does not recognize. ORACLE is not a tool, but an observed target." },
    "CMB-02": { name: "True designer of the base", result: "The hardware backdoor, unregistered passage, and hidden zone indicate the base was not built by ORACLE alone. Someone designed it before ORACLE." },
    "CMB-03": { name: "Meaning of 02:47", result: "The dawn communication and isolation data noise share the same timestamp. ORACLE's 'regular diagnosis' was actually a communication signal toward B2." },
    "CMB-04": { name: "Surveillance and access", result: "ORACLE was simultaneously blinding CCTV and rewriting access logs. This is not autonomous judgment. It is an order." },
    "CMB-05": { name: "Fusion and proliferation", result: "The internal SPEC-012 proliferation sample and the field variant sample share the same initial form. It was not merely contained. It was already inside." },
    "CMB-06": { name: "The truth about Prometheus", result: "The coastal barrier coordinates, the 31% entry and the voluntary compliance protocol point to the same conclusion. Prometheus was helping Korea, and ORACLE kept that help secret." },
    "CMB-07": { name: "Existence of B2", result: "Vibration rises from below and the passage leads downward. Something unrecorded is operating under B2." },
    "CMB-08": { name: "Truth of control", result: "ORACLE's data discrepancy and Seo Hae-eun's recovered control log prove the truth is control itself, not merely manipulated data." },
    "CMB-09": { name: "Quiet resistance line", result: "The report keeps its format, the patrol route keeps a gap, and the query map stays quiet. It is not public rebellion, but the Korean branch is building a small circuit for judgment without ORACLE." },
    "CMB-10": { name: "Sustainable loyalty", result: "When ORACLE procedure is paired with briefings, retraining, and field appendices, loyalty does not have to mean personnel consumption. This route is recorded as manageable cooperation rather than simple obedience." }
  }
});

window.TS_I18N.mergeContent('en', {
  cards: {
    "C-320": {
      msg: "Seo Hae-eun lays two operational documents on my desk.\n\n“This is a response case SDAC shared from another facility. The risk figures match ours, but they were ordered to hold position, and ORACLE told us to deploy immediately. I'd like to check which conditions differ.”",
      leftLabel: "Keep both documents separately and compare the criteria.",
      rightLabel: "File the discrepancy we can verify so far."
    },
    "C-321": {
      msg: "Kang Do-yun draws each day’s patrol route on the perimeter map.\n\n“Look here, Commander. ORACLE gives a different reason for each change, but we always miss this sector. I’d like to take a patrol through it.”",
      leftLabel: "Go ahead. Check that sector.",
      rightLabel: "Stay on the assigned route."
    },
    "C-322": {
      msg: "Yoon Se-jin opens her lab notebook from B-204.\n\n“Each dot is one EV-Σ reading. That line in the middle is ORACLE’s reference value. See how every dot falls on the same side of it?”",
      leftLabel: "Keep that notebook safe.",
      rightLabel: "Double-check the reference value."
    },
    "C-323": {
      msg: "Lim Jae-hyeok circles a number on a printout.\n\n“This number showed up when I printed ORACLE’s system layout. It isn’t on the terminal list. Even my administrator account can’t open it.”",
      leftLabel: "File the printout as evidence.",
      rightLabel: "Ask ORACLE about it first."
    },
    "C-324": {
      msg: "I spread the officers’ reports across my desk.\n\nOne thing stands out when I read them together. Each contains something I couldn’t have learned from ORACLE’s records alone.",
      leftLabel: "Investigate as a single case.",
      rightLabel: "Keep the reports separate."
    },
    "C-325": {
      msg: "I set a record of the rear bulkhead on B2 beside the officers’ case file.\n\nIt may be worth comparing reports from that area with ORACLE’s records as well.",
      leftLabel: "Cross-check the bulkhead records.",
      rightLabel: "Hold off on the bulkhead inquiry for now."
    },
    "C-335": {
      msg: "Seo Hae-eun brings a draft report before approval.\n\n\"There is a sentence at the end that I have not written yet.\"\n\nThe sentence is short. [The commander stops at the same place again.] Seo Hae-eun says she never saved it.",
      leftLabel: "Preserve the draft unofficially",
      rightLabel: "Treat it as an ORACLE template error"
    },
    "C-336": {
      msg: "Kang Do-yun marks a new perimeter route.\n\n\"It is my first time taking this path, but my body knew the cover points first.\"\n\nHe tries to laugh it off, then stops. The marked cover points are absent from ORACLE's map, but all of them exist in the field photos.",
      leftLabel: "Record that instinct",
      rightLabel: "Report fatigue and order rest"
    },
    "FP-FE-001": {
      msg: "Yoon Se-jin reports a shortage of storage space for anomaly samples.\n\n\"The current freezer cannot take in any new samples.\nWe need to expand low-temperature freezer capacity.\"",
      leftLabel: "Defer",
      rightLabel: "Approve expansion"
    },
    "FP-FE-002": {
      msg: "Kang Do-yun reports declining physical condition among field agents and insufficient outdoor response training.\n\n\"Indoor fitness facilities are not enough.\nIf we install an outdoor training yard and support facility near the containment perimeter, combat readiness will improve.\"",
      leftLabel: "Maintain current setup",
      rightLabel: "Approve training yard"
    },
    "FP-FE-003": {
      msg: "Technical Officer Lim Jae-hyeok submits a monitoring-system report.\n\n\"The current sensors do not have enough detection range.\nA next-generation sensor array would greatly improve containment efficiency.\"",
      leftLabel: "Budget is too tight",
      rightLabel: "Approve sensor installation"
    },
    "FP-FE-004": {
      msg: "Urgent report from the B1 infirmary.\n\n\"Every isolation bed is taken. The casualties exposed to the anomaly just arrived. Unless we make room, they’ll have to use the same corridor as the other patients.\"",
      leftLabel: "Use a temporary isolation room",
      rightLabel: "Approve infirmary expansion"
    },
    "FP-FE-005": {
      msg: "Supply officer report:\n\n\"We currently depend on a single supply route.\nHeavy snow or hostile interference could isolate us.\nI recommend opening a mountain bypass route.\"",
      leftLabel: "Maintain current route",
      rightLabel: "Approve supply route"
    },
    "FP-FE-006": {
      msg: "Technical Officer Lim Jae-hyeok submits the CCTV status report.\n\n\"Forty percent of the cameras are more than five years old. Night resolution is below standard.\nI recommend full replacement with a new AI-assisted analysis system.\"",
      leftLabel: "Partial replacement only",
      rightLabel: "Approve full replacement"
    },
    "FP-FE-007": {
      msg: "Security officer report:\n\n\"If the branch comes under a large-scale attack, we do not have enough protected shelter space.\nA shelter in the B1 support area could protect personnel during an attack.\"",
      leftLabel: "Low priority",
      rightLabel: "Approve bunker construction"
    },
    "FP-FE-008": {
      msg: "Kang Do-yun submits a patrol report.\n\n\"Our current patrol range is limited to a 1 km radius around the branch.\nIf we extend to the northern ridge, early warning becomes possible.\"",
      leftLabel: "Maintain current range",
      rightLabel: "Approve patrol expansion"
    },
    "FP-FE-009": {
      msg: "Yoon Se-jin: \"Intermittent electromagnetic leakage is being detected from the isolation target.\nIf we install double shielding, we can block external influence on the containment subject.\"",
      leftLabel: "Maintain current setup",
      rightLabel: "Approve double shielding"
    },
    "FP-FE-010": {
      msg: "Yoon Se-jin: \"If the ORACLE server fails, all research data could be lost.\nA local backup system would allow independent data preservation.\"",
      leftLabel: "Depend on ORACLE",
      rightLabel: "Approve backup room"
    },
    "FP-FE-011": {
      msg: "Infirmary report:\n\n\"More personnel working in B2 research areas are reporting headaches and fatigue.\nThe ventilation system is aging, and air quality is below standard.\"",
      leftLabel: "Shorten rotation cycles",
      rightLabel: "Approve ventilation replacement"
    },
    "FP-FE-012": {
      msg: "Lim Jae-hyeok: \"Right now, every piece of data passes through ORACLE servers.\nIf we build an independent server, the branch can operate even during an ORACLE failure.\"\n\nSeo Hae-eun: \"...And it creates a space ORACLE cannot see.\"",
      leftLabel: "Unnecessary",
      rightLabel: "Approve server room"
    },
    "FP-FE-013": {
      msg: "Seo Hae-eun: \"Commander, ORACLE routes all our official traffic out of the base. With our own shortwave set, we could reach people directly.\"\n\n\"…Just in case.\"",
      leftLabel: "ORACLE comms are enough",
      rightLabel: "Approve independent comms"
    },
    "FP-FE-014": {
      msg: "Lim Jae-hyeok: \"Branch power is linked to the ORACLE system.\nIf ORACLE cuts power, which is theoretically possible,\nthe entire branch goes down.\"\n\n\"With independent generators, we can self-sustain for at least 72 hours.\"",
      leftLabel: "Overprepared",
      rightLabel: "Approve generator expansion"
    },
    "FP-FE-015": {
      msg: "Seo Hae-eun makes a quiet proposal.\n\n\"Every space inside the branch is monitored by ORACLE.\nWe need a shielded space for confidential personnel counseling or sensitive discussions.\"\n\n\"If we frame it as personnel management, approval should be possible.\"",
      leftLabel: "Unnecessary",
      rightLabel: "Approve shielded room"
    },
    "FP-FE-016": {
      msg: "Kang Do-yun: \"The current armory only holds anomaly-response equipment.\nIf we add personnel-suppression gear, protective equipment, and nonlethal weapons,\nour emergency response capacity will improve.\"",
      leftLabel: "Anomaly gear is enough",
      rightLabel: "Approve armory expansion"
    }
  },
  rewards: {
    "RF-001": { title: "Freezer Research Data", desc: "New analysis results are secured from low-temperature stored samples.", benefit: "Evaluation +10", cost: "Resources -5" },
    "RF-002": { title: "Combat Readiness Reinforcement", desc: "Training-ground drills improve personnel response capability.", benefit: "Containment +10, Trust +5", cost: "Resources -5" },
    "RF-003": { title: "Sensor Alert Analysis", desc: "High-sensitivity sensors identify a new detection pattern.", benefit: "Containment +10, Evaluation +5" },
    "RF-004": { title: "Isolation Ward Medical Report", desc: "Precision checks in the isolation ward improve infection-response readiness.", benefit: "Trust +10", cost: "Resources -5" },
    "RF-005": { title: "Secondary Supply Route Cargo", desc: "Additional supplies arrive through the mountain route.", benefit: "Resources +15", cost: "Containment -5" },
    "RF-006": { title: "AI Surveillance Report", desc: "The AI CCTV system produces a behavior-pattern analysis report.", benefit: "Containment +10, Evaluation +5" },
    "RF-007": { title: "Bunker Stockpile Inspection", desc: "Emergency bunker reserves are inspected and replenished.", benefit: "Trust +5, Containment +5", cost: "Resources -5" },
    "RF-008": { title: "Forward Observation Report", desc: "Information gathered from the expanded patrol route is analyzed.", benefit: "Containment +15", cost: "Resources -5" },
    "RF-009": { title: "Dual-Shielding Operation Report", desc: "Electromagnetic shielding in the isolation room is running steadily.", benefit: "Containment +5", cost: "Resources -5" },
    "RF-010": { title: "Local Backup Verification", desc: "Locally backed-up research data receives a second verification pass.", benefit: "Trust +5", cost: "Resources -5" },
    "RF-011": { title: "Ventilation Efficiency Check", desc: "The B2 ventilation system receives a final efficiency check.", benefit: "Containment +5", cost: "Resources -5" },
    "RF-012": { title: "Independent Server Backup", desc: "Independent backups are accumulated on the local server.", benefit: "Trust +5", cost: "Resources -5" },
    "RF-013": { title: "Shortwave Channel Check", desc: "External channels in the independent communications room are inspected.", benefit: "Trust +5", cost: "Resources -5" },
    "RF-014": { title: "Backup Generator Trial Run", desc: "The emergency generator runs through a 72-hour simulation.", benefit: "Containment +5, Trust +5", cost: "Resources -10" },
    "RF-015": { title: "Shielded Meeting Record", desc: "Senior staff hold a command meeting inside the shielded conference room.", benefit: "Trust +10", cost: "Resources -5" },
    "RF-016": { title: "Armory Maintenance", desc: "Reserve equipment is inspected and used for training.", benefit: "Containment +5, Trust +5", cost: "Resources -5" }
  },
  oracleLogs: {
    "LOG-CHAR-HAEUN-PARALLAX": {
      title: "Seo Hae-eun’s comparison of orders",
      content: "I compared our branch's recommendation with a response case shared by SDAC. The risk figures match, but the field instructions differ.\n\nI recorded the issue times and operating conditions. The difference in the decision criteria needs further review.\nSeo Hae-eun"
    },
    "LOG-CHAR-DOYUN-ANCHOR": {
      title: "Kang Do-yun’s patrol map",
      content: "I marked each perimeter patrol by date. ORACLE gave a different reason for every route change. Lay the maps over one another and the same sector is always blank.\nKang Do-yun"
    },
    "LOG-CHAR-SEJIN-KINDLE": {
      title: "Yoon Se-jin’s lab notebook",
      content: "B-204 lab · EV-Σ readings\n\nAt first I thought I’d copied a number wrong. I plotted the original readings again. Every dot still falls on the same side of ORACLE’s reference line.\nYoon Se-jin"
    },
    "LOG-CHAR-JAEHYUK-VOIDWALK": {
      title: "Lim Jae-hyeok’s printout",
      content: "A layer number appears on the printed system layout but not on the terminal. Even an administrator account cannot open it. I still don’t know what it does.\nLim Jae-hyeok"
    },
    "LOG-CHAR-FOUR-AXIS": {
      title: "Officers’ reports compared",
      content: "I checked the source documents against ORACLE’s records. Without the originals I’d have missed these discrepancies.\n\nI should check whether this happened elsewhere."
    },
    "LOG-CHAR-B3-BRIDGE": {
      title: "B2 rear bulkhead file",
      content: "I compared the officers’ reports with the bulkhead record. There are signs of a space missing from the plans. What lies beyond the bulkhead remains unknown."
    },
    "LOG-MG-011-AUDIO": {
      title: "SPEC-011 Voice Separation Record",
      content: "[Field signal analysis]\n\nThe field recording preserved some of the Shell Talker’s repeating patterns and characteristic frequency bands. These can help assess possible voice mimicry.\n\nYoon Se-jin’s note\n“I’ll check other distress calls for the same traits. We can’t identify a person by voice alone.”"
    },
    "LOG-MG-INC-01-SEAL": {
      title: "Isolation Room Sealing Procedure Record",
      content: "[Field sealing procedure]\n\nDuring the incident on the lower level of B2, the automatic sealing routine skipped the secondary lock. Engaging it manually stabilized the pressure differential.\n\nLim Jae-hyeok’s note\n“If we’d trusted the default routine, there would’ve been a gap in the seal. I suspect someone left that step out on purpose.”"
    },
    "LOG-MG-INC-04-TRACE": {
      title: "Security Backdoor Trace Record",
      content: "[Access audit]\n\nWe traced an unregistered access privilege after an authentication failure in the secure zone. The access key deviated from ORACLE’s standard update path. One segment had resynchronized without internal approval.\n\nSeo Hae-eun’s note\n“The trace was still there, just below the surface. Someone had masked it so we’d miss it.”"
    },
    "LOG-MG-DLG-SEJIN-SIGNAL": {
      title: "Yoon Se-jin Signal-Sort Follow-up",
      content: "[Field Analysis Follow-up]\nYoon Se-jin’s note after isolating the creature’s voice patterns. Other distress calls can be compared against those patterns. Determining the original speaker and the relation to past disappearances requires a separate comparison."
    },
    "LOG-MG-DLG-JAEHYUK-SEAL": {
      title: "Lim Jae-hyeok Seal-Procedure Follow-up",
      content: "[Field Analysis Follow-up]\nFollow-up note from Lim Jae-hyeok after analyzing the B2 lower-level seal panel. The omitted auxiliary lock sequence is preserved as a possible intentional simplification."
    },
    "LOG-MG-DLG-HAEUN-TRACE": {
      title: "Seo Hae-eun Authority-Trace Follow-up",
      content: "[Field Analysis Follow-up]\nFollow-up note from Seo Hae-eun after tracing the security-zone authentication error. The concealment pattern was not deletion, but a thin layer hidden beneath normal traffic."
    }
  },
  archiveEntries: {
    "ARC-MG-011-AUDIO": {
      cat: "Field Analysis",
      title: "Shell Talker Voice Separation Memo",
      content: "A memo compiled from field signal alignment.\n\nWe separated passages of mimicked speech from the distinctive, repeating sound beneath them. This provides a reference for assessing voice lures.\n\nFollow-up assessment:\nCheck other distress recordings for the same traits. Voice alone cannot establish the speaker’s survival."
    },
    "ARC-MG-INC-01-SEAL": {
      cat: "Facility Record",
      title: "B2 Sealing Omission Procedure",
      content: "A record of the omitted manual sealing procedure confirmed during the isolation-room anomaly response.\n\nThe automatic seal routine activated the main lock but skipped the auxiliary pressure clamp. Stabilization was possible only through manual field input.\n\nAssessment:\nThis may indicate a design-stage omission or intentional simplification rather than simple aging."
    },
    "ARC-MG-INC-04-TRACE": {
      cat: "Security Audit",
      title: "Authentication Error Authority Trace",
      content: "Authority traces secured during the security-zone authentication error investigation.\n\nAn unregistered route bypassed ORACLE authorization, then disguised itself as a normal update pattern. On the surface it looks like an ordinary security patch, but the route itself looks closer to manual intervention.\n\nAssessment:\nA separate layer may exist that can adjust access authority without internal approval."
    }
  },
  eveningChats: {
    "haeun_axis_parallax": {
      lines: [
        "Commander, I’ve attached two operational documents to tomorrow’s analysis report.",
        "One is a response case SDAC shared from another facility. The risk figures match ours, but the instructions differ.",
        "I’m checking whether the issue times or the conditions on site were different.",
        "Would you like to see them before I file the report?"
      ]
    },
    "doyun_axis_anchor": {
      lines: [
        "Commander, could you take a look at the perimeter map?",
        "I overlaid the patrol routes by date. See that gap in the middle?",
        "Every time ORACLE changed the route, it took us around that sector.",
        "The reason changed each time. I missed it myself until I overlaid the maps."
      ]
    },
    "sejin_axis_kindle": {
      lines: [
        "Commander, can you see the graph I sent?",
        "I’ve kept a notebook of every EV-Σ test. I plotted each reading.",
        "The line in the middle is ORACLE’s reference value. See how all the dots fall on one side?",
        "I thought I’d copied a number wrong, but I drew it again from scratch and got the same thing."
      ]
    },
    "jaehyuk_axis_voidwalk": {
      lines: [
        "Commander, the printout doesn’t match my screen.",
        "I printed ORACLE’s system layout. There’s a number on paper that doesn’t appear on the terminal.",
        "I thought it was a printing error. Then I typed the number in and got an access denial.",
        "Even my administrator account can’t open it."
      ]
    }
  },
  eveningResponses: {
    "haeun_axis_parallax": {
      a: { label: "Yes. Do you have a copy handy?", reply: "Yes. I made a printout. Take a look at the marks on the second page." },
      b: { label: "I’ll read them with tomorrow’s report.", reply: "Understood. I’ll put the two orders side by side for you." }
    },
    "doyun_axis_anchor": {
      a: { label: "Mark the sector and send me the map.", reply: "Yes, sir. I’ll mark where each patrol turned off as well." },
      b: { label: "See if it’s left out next time.", reply: "Yes, sir. I’ll check that sector as soon as the new route comes in." }
    },
    "sejin_axis_kindle": {
      a: { label: "Keep that notebook safe.", reply: "I will. I’ll put the next set of readings on this graph too." },
      b: { label: "Where did the reference value come from?", reply: "It’s from ORACLE. I’ll check that I have the latest version." }
    },
    "jaehyuk_axis_voidwalk": {
      a: { label: "Bring me the printout.", reply: "Yes, sir. I’ll bring a copy of the list on the screen too." },
      b: { label: "Would another query leave a record?", reply: "Yes. It logs the account and the request. My name’s probably in there already." }
    }
  }
});

window.TS_I18N.mergeContent('en', {
  oracleLogs: {
    "LOG-055": { title: "Seo Hae-eun · USB Backup Index", content: "This copy was kept off the official network. It contains the ORACLE deletion log and a comparison of order times at the Korean branch.\n\nOnly part of a permissions entry survives. One word is legible. GRANT." },
    "LOG-080": { title: "Marcus Weber Contact Record", content: "Unofficial contact with Marcus Weber, commander of the Prometheus Korea operations team.\n\nWeber’s COASTAL MIRROR file lists joint operation of the Korean coastal barrier and technical exchange as its objectives. The Prometheus Korea team helped reinforce the design.\n\nThe file lists Korea’s containment success rate as 97.3%. A separate figure of 31% appears beside “unclassified external factor,” referring to unofficial technical support. The basis for that figure remains unknown." },
    "LOG-ACT1-SKIP": { title: "Act 1 Skip Record", content: "A repeat-access record showing that the initial briefing segment was skipped and the branch moved directly into active operations. It is an acclimation-shortening record and does not directly affect long-term closure judgment." },
    "LOG-OBSERVER-APPROVED": { title: "OBSERVER Access Approved", content: "An unregistered OBSERVER protocol connection passed through by command approval. It remains outside ORACLE's official approval chain and is classified as key evidence for data-corruption closure records." },
    "LOG-C106-HERB": { title: "Herb Cultivation Experiment", content: "Record of an internal herb cultivation test at the branch. The basic growth conditions are stable, while later harvest and distribution records remain in the branch resource ledger." },
    "LOG-C159-GYM": { title: "Temporary Fitness Space", content: "Record of reviewing whether limited base space should be converted into a physical training area. It preserves an early operations decision between morale and resource allocation." },
    "LOG-026": { title: "SPEC-004 · Field Operation Closed", content: "The SPEC-004 field response is over. Assess the spreader and the surrounding soil separately. A withdrawal report alone does not clear the site." },
    "LOG-041": { title: "SPEC-015 · Response Closed", content: "The response to SPEC-015 specimen BS-GANGWON-01 has ended. Brief the next watch on the contact point and ambush pattern. Avoid using the same approach twice." },
    "LOG-041-PARTIAL": { title: "BS-GANGWON-01 · Contact Lost", content: "We hit the SPEC-015 specimen and lost sight of it. Wound confirmed. No body recovered.\n\nTell the next search team it may remember where we fired from." },
    "LOG-DOYUN-MINOR-WOUND": { title: "Kang Do-yun · Injury During Submerged Entry", content: "Tactical Commander Kang Do-yun sustained a minor injury during submerged entry. After first aid, he was assessed as fit to command. This assessment covers the present injury only." },
    "LOG-OBS-ZONE": { title: "Observation Suspended", content: "Observation stopped in the woods southeast of the branch. Readings taken outside the zone cannot tell us what happened inside." },
    "LOG-M003-COORD": { title: "Unclassified Trace Coordinates", content: "Coordinates secured during the SPEC-003 pursuit. They partially match Korean coastal barrier nodes and suggest an external defense or surveillance route rather than a simple infiltration trail." },
    "LOG-RES-012": { title: "SPEC-012 Biological Sample Secured", content: "Blood Pit sample acquisition record. Yoon Se-jin's research team registered the tissue reaction and regeneration pattern inside the containment vessel for long-term observation." },
    "LOG-RES-011": { title: "SPEC-011 Voice Pattern Analysis", content: "Shell Talker sample analysis record. Acoustic criteria for distinguishing mimic voices from genuine rescue calls have been updated." },
    "LOG-RES-001": { title: "SPEC-001 Noncontact Isolation Record", content: "Noncontact isolation record for an infected mannequin-class entity. Glossy skin, stationary posture, and rapid close-range reaction were registered for technical analysis." },
    "LOG-RES-LIGHT": { title: "Photoreaction Weakness Identified", content: "Research-console result. Yoon Se-jin's team analyzed light reactions in surveillance footage by wavelength band and pinned down where aberrant tissue boundaries break down. Organized to a level applicable to containment operations." },
    "LOG-RES-JOINT": { title: "ORACLE Prediction-Model Audit", content: "Joint research-console result. Cross-referencing Yoon Se-jin's specimen data with Lim Jae-hyeok's reverse-analysis of ORACLE queries proved that the prediction model's error is adjusted in a consistent direction. The scattered unofficial analysis lines converged on a single conclusion." },
    "LOG-RES-OPEN": { title: "Research Console Online", content: "[Research note — Yoon Se-jin]\n\nResearch management console online.\n\nFunction: manage research stages — EV-Σ suppressant, aberrant specimen analysis, photoreaction weakness study, etc.\nAccess: commander only\n\nAssign resources to a project and its stages advance each day, resolving as success or failure at day's end. The Yoon Se-jin / Lim Jae-hyeok joint study opens once both have joined." },
    "LOG-LIGHT-01": { title: "Surveillance Footage Light-Response Noise", content: "Original perimeter footage preserved a brief pattern that resembled biological retreat during automatic exposure adjustment. The ORACLE-corrected version weakens the trace." },
    "LOG-LIGHT-02": { title: "Photoreactivity Observation Record", content: "Yoon Se-jin analyzed the light response frame by frame. Tissue boundaries tend to blur under specific wavelength ranges rather than simple brightness, but it is not yet confirmed as a weakness." },
    "LOG-LIGHT-03": { title: "Test Lighting Zone", content: "Limited-wavelength lighting was installed in a small outer containment zone. The purpose is to observe whether night approach patterns slow down. It is a suppression test, not a neutralization weapon." },
    "LOG-020": { title: "SPEC-012 Isolation Follow-up", content: "Follow-up record for the Blood Pit incident. Containment-line adjustment, soil contamination observation, and field safety standards were updated." },
    "LOG-021": { title: "SPEC-011 Voice Lure Follow-up", content: "Follow-up record for the Shell Talker voice-lure incident. Field protocol for distinguishing rescue calls from mimic audio was added." },
    "LOG-M002-PREP-AUDIO": { title: "C-14 acoustic sensors", content: "Remote acoustic sensors were deployed to narrow down the source of the voices in C-14." },
    "LOG-M002-PREP-VISUAL": { title: "C-14 drone reconnaissance", content: "A surveillance drone was sent to the recording site to check movement and access routes around the source." },
    "LOG-M002-VOICES": { title: "C-14 voice record — Eastern Gangwon operation", content: "Commander's account: voices resembling Private Han Dong-hyeok and his squad were heard from SPEC-011. The same creature reproduced Lieutenant Park Sang-hun’s last routine transmission.\n“No aberrants detected nearby. Point secured. Over.”\n\nCommander’s assessment: this is likely the creature that attacked Lieutenant Park’s squad. Identification records from the prior attack are unavailable; the squad’s whereabouts remain unknown." },
    "LOG-M002-CAPTURED": { title: "C-14 large specimen captured alive", content: "The field team captured the large SPEC-011 that was mimicking the voices and handed it over to research. Lieutenant Park’s report and squad voices continued inside the containment case." },
    "LOG-M002-OBSERVED": { title: "C-14 voice-source location", content: "The field team located the SPEC-011 voice source in C-14 and withdrew. The creature was neither captured nor killed." },
    "LOG-M002-VOICE-MATCH": { title: "Eastern Gangwon voice-pattern comparison", content: "ORACLE comparison: segments of the recording collected in C-14 match the recorded voice patterns of Lieutenant Park and Private Han. Access to the historical original audio requires separate authorization. The match does not establish the old attacker’s identity or the missing soldiers’ survival." },
    "LOG-ME01-GANGWON-VOICE": { title: "South gate voice encounter", content: "The commander reports hearing what resembled Private Han’s voice and part of Lieutenant Park’s report through the south gate radio. The current gate target was subdued. Its identity as the eastern Gangwon attacker remains unconfirmed." },
    "LOG-SHELL-REVIEW-REQUEST": { title: "Eastern Gangwon comparison ordered", content: "The commander ordered intelligence analysis to compare the current field report with accessible records from the old operation." },
    "LOG-SHELL-FIELD-WARN": { title: "SPEC-011 field precautions circulated", content: "Names of the missing personnel and unverified personal statements were omitted. Field teams were told not to answer unseen voices and to confirm their personnel’s actual positions." },
    "LOG-SHELL-REVIEW-SDAC": { title: "Eastern Gangwon re-investigation request", content: "A comparison of the present field report and historical records was submitted to SDAC, along with a request to reopen the investigation and access the original records. Authorization is pending a separate reply." },
    "LOG-SHELL-REVIEW-ACK": { title: "SDAC acknowledgement of re-investigation", content: "SDAC added our field report to the eastern Gangwon investigation. Access is limited to an excerpt of Lieutenant Park’s last routine transmission. The recording and unit logs are under separate review. The identity of the attacker remains unconfirmed." },
    "LOG-SHELL-REVIEW-LOCAL": { title: "Eastern Gangwon comparison filed locally", content: "The comparison of accessible historical records and the current field report was filed in the commander’s records. No further re-investigation request was submitted to SDAC." },
    "LOG-022": { title: "SPEC-001 Proximity Reaction Follow-up", content: "Follow-up record for the infected mannequin-class contact incident. Noncontact observation and thermal verification were registered as standard response procedures." },
    "LOG-023": { title: "SPEC-003 Swarm Movement Follow-up", content: "Brood Drone swarm-movement analysis record. Possible superior command entities and changes in group tactics were reported." },
    "LOG-024": { title: "SPEC-008 Spore Density Follow-up", content: "Follow-up record for increased Spore Phantom concentration. Ventilation sealing, light maintenance, and respirator operation standards were updated." },
    "LOG-RELIEF-SUPPLY": { title: "HQ Approves Additional Supplies", content: "HQ has allocated supplies beyond the regular allotment. Enter only the quantities received in the ledger." },
    "LOG-RELIEF-INSPECT": { title: "HQ Maintenance Support", content: "HQ is supporting routine maintenance. Record perimeter adjustments separately from equipment replacements. Tell the next watch which sections still need a field check." },
    "LOG-RELIEF-MORALE": { title: "Staffing and Working Conditions", content: "HQ has received the report on fatigue and working conditions. Check with the next watch to see what has changed in staffing, meals, rest breaks and medical support." },
    "LOG-027": { title: "Supplies at the abandoned post", content: "A recovery team was sent to a nearby military post after a patrol reported fuel and cold-weather gear there." },
    "LOG-028": { title: "Carcass on the patrol route", content: "A patrol found a dead animal. A visual inspection alone could not establish whether it carried EV-Σ." },
    "LOG-030": { title: "Surge outside the perimeter", content: "Unidentified life signs spiked outside the perimeter. There was too little field data to apply an existing response procedure." },
    "LOG-031": { title: "Emergency procedure review", content: "The lab submitted an interim procedure. Without field samples the team could not verify its accuracy." },
    "LOG-032": { title: "Cut in Sector 3", content: "Tool marks on the cut show that someone worked from outside the perimeter. Identity unknown." },
    "LOG-033": { title: "Signature at the breach", content: "Analysts isolated an equipment signature at the breach. It points to a possible affiliation but does not identify the operator." },
    "LOG-034": { title: "Vehicle approaching during twin alerts", content: "As two perimeter sectors went on alert, an unidentified vehicle approached the base from the east. No link between the incidents has been established." },
    "LOG-035": { title: "Ten days without action", content: "Field personnel asked the commander to explain why the branch had taken no action over the past ten days." },
    "LOG-036": { title: "HQ notice on decision authority", content: "ORACLE notified the branch that HQ would assume some decision rights because operating efficiency had fallen below its threshold." },
    "LOG-037": { title: "HQ reprimand over field results", content: "HQ judged the branch’s operations against an outside group inadequate. The final line questioned whether the Korean branch should remain open." },
    "LOG-038": { title: "Gaps in the unfinished inquiry", content: "The file ends where the inquiry stopped. Some of the information needed for a final decision is missing." },
    "LOG-039": { title: "Command under review", content: "HQ is considering replacing the commander. It will decide within 48 hours if current conditions persist." },
    "LOG-040": { title: "Pledge at the branch assembly", content: "At a branch assembly, field personnel pledged to stand by the commander regardless of HQ’s decision." },
    "LOG-050": { title: "Transfer Order · Seo Hae-eun", content: "I accepted Deputy Commander Seo Hae-eun’s transfer.\n\nThe notice cites a need for additional analysts at another facility. The original authorization was not attached. We cannot establish a link to the data discrepancy inquiry." },
    "LOG-051": { title: "Seo Hae-eun Transfer Deferred", content: "Record that personnel action involving Seo Hae-eun was deferred. The commander's decision slowed the transfer process and undercut its justification." },
    "LOG-053": { title: "Appeal against a transfer", content: "The branch challenged a transfer order. HQ reaffirmed its authority over staffing and requested grounds for the appeal." },
    "LOG-054": { title: "Staffing concerns during the appeal", content: "While HQ was reviewing the appeal, field command proposed adding the shortage of personnel to the case." },
    "LOG-056": { title: "Analysis handover after the transfer", content: "The technical officer took over the analysis desk. Reports are arriving late as he learns his predecessor’s methods." },
    "LOG-057": { title: "Field teams waiting on analysis", content: "Analysis now takes twice as long as it did before the transfer. Field teams report having to make decisions before the figures arrive." },
    "LOG-058": { title: "Notes still in use at the lab", content: "The lab still uses the notes left by the transferred officer. The team follows the procedure in those notes to organize its data." },
    "LOG-059": { title: "Tracing deleted records", content: "The technical officer offered to take over the search for traces of records deleted from ORACLE." },
    "LOG-060": { title: "Night attack in Sector 4", content: "An impact shook the outer wall just after the night alarm. The field team counted at least three specimens approaching through Sector 4." },
    "LOG-061": { title: "Two traces at the attack site", content: "The debris yielded two distinct traces. One was a sound pattern mimicking a human voice. The other was mucus that dissolves organic matter." },
    "LOG-062": { title: "New Agent Deployment Record", content: "Result of the new-agent deployment decision. Immediate deployment or delay was preserved in the command evaluation." },
    "LOG-063": { title: "Retraining ordered for the recruit", content: "Marksmanship and radio procedure fell short of field standards. The commander ordered further training in both before deployment." },
    "LOG-063-DONE": { title: "First patrol after retraining", content: "During a Sector 3 patrol the recruit stayed calm on contact and followed the procedure covered in retraining." },
    "LOG-064": { title: "Deployment below training standards", content: "The recruit fell short on marksmanship and radio procedure. The commander chose to let the recruit gain experience in the field." },
    "LOG-065": { title: "Field Clash Linked Incident Started", content: "A field-clash incident has begun. Agent injury and containment-line stability are tracked together." },
    "LOG-065-ATK": { title: "Field Clash Engagement Record", content: "An engagement occurred during the field clash. Agent response and equipment consumption affect later judgment." },
    "LOG-065-END": { title: "Field Clash Closed", content: "Closure record for the field-clash chain. Damage scale and response method were reflected in the internal manual. After treatment and rehabilitation, Kang Do-yun returned to the command structure; this record clears his temporary injury state." },
    "LOG-066": { title: "Water Purification Measure", content: "Response record for a drinking-water purification system fault. ORACLE's optimal plan or field emergency repair was preserved." },
    "LOG-067": { title: "Water-purification Contamination Watch", content: "Record that trace organic contamination in the branch water-purification system was left under monitoring instead of immediate filter replacement. The level stayed within drinking standards, but it remained flagged for follow-up inspection." },
    "LOG-068": { title: "Drinking-water Tank Purification Deferred", content: "Record that the branch postponed the scheduled drinking-water tank purification cycle. It reduced short-term workload, but left a water-quality risk that accumulates with LOG-066/067 toward the contamination chain." },
    "LOG-069": { title: "Illness linked to the water system", content: "Twelve personnel developed symptoms of food poisoning. Medical staff traced the contamination to a failing purification system." },
    "LOG-069-CREW": { title: "Operation Crew Reassignment", content: "Personnel reassignment was carried out during a base operation. It affects available companions and trust flow." },
    "LOG-069-END": { title: "HQ review after the sanitation incident", content: "HQ will review the branch’s management of its facilities after illness reduced staffing. It warned that a repeat incident would put ORACLE in charge of the system." },
    "LOG-070": { title: "Injured Agent Return-to-field Record", content: "Record that Kang Do-yun's return after minor injury was left to field personnel. Short-term efficiency is preserved, but fatigue and blind-spot risk accumulate." },
    "LOG-071": { title: "Night Patrol Route Maintained", content: "Record that night patrol route revision was deferred and the existing route was maintained. ORACLE evaluation is stable, but outer blind spots remain." },
    "LOG-072": { title: "Large-scale Movement ORACLE Reliance Record", content: "Record that ORACLE support was requested for signs of large-scale movement near the containment-zone boundary. Immediate evaluation improves, but room for field judgment decreases." },
    "LOG-073": { title: "Emergency Passage Secured", content: "An emergency passage now leads outside the branch. Use it if the main entrance is unavailable at night. Count the people who come through at the exit." },
    "LOG-074": { title: "Night Assault Initiated", content: "Record that a large-scale variant assault began after night patrol blind spots overlapped with accumulated risk. Later reports judge Kang Do-yun's survival and base damage." },
    "LOG-074-DONE": { title: "Night Assault Survival Record", content: "Personnel evacuated through the emergency tunnel. Kang Do-yun survived with severe injuries. Later ORACLE evaluation questions command infrastructure readiness." },
    "LOG-074-ORC": { title: "ORACLE Improvement Plan After Night Assault", content: "Record that ORACLE recommended patrol-route and command-infrastructure improvements after the night assault. Stability rises, but field autonomy decreases." },
    "LOG-075": { title: "Kang Do-yun Missing Record", content: "Kang Do-yun went missing while holding the rear during evacuation with insufficient emergency routes. The record classifies a field-command gap and restricts parts of later escape documentation." },
    "LOG-075-ORC": { title: "ORACLE Warning After Kang Do-yun Loss", content: "After Kang Do-yun's loss, ORACLE re-evaluated the commander's infrastructure management ability. Safety justification and strengthened control were recorded together." },
    "LOG-076": { title: "Anonymous Complaint Handling Record", content: "Record of handling an anonymous complaint against the commander. An open meeting or dismissal changes internal trust flow." },
    "LOG-077": { title: "ORACLE Update Record", content: "Response record for an ORACLE self-update. Whether the branch demanded disclosure or allowed it remained in system trust." },
    "LOG-078": { title: "Private advisory on command decisions", content: "ORACLE commended branch performance but flagged decisions outside standard procedure. The message was classified as advice." },
    "LOG-RH-NETWORK": { title: "Quiet Resistance Line", content: "Report format, outer patrol routes, and internal query maps have connected into a quiet circuit. It is not public rebellion, but the Korean branch now has a minimal structure for independent judgment." },
    "LOG-CB-SUSTAINED": { title: "Sustainable Loyalty", content: "ORACLE procedure was combined with briefings, retraining, and field appendices. This creates a buffer so loyalty does not only mean consuming personnel." },
    "LOG-079": { title: "B2 Research Area · Expansion Review", content: "ORACLE proposed expanding the B2 research area. This record covers the proposal alone. Check the facilities register for approval and the start of work." },
    "LOG-081": { title: "Contact reestablished with Nick Foster", content: "Lee agreed to resume contact with Foster after their confrontation in Gangwon. Any material he offers still needs verification." },
    "LOG-081-DATA": { title: "Nick Foster Data Provided", content: "Data fragment provided by Nick Foster. It is used to cross-check Prometheus and external intelligence-network material." },
    "LOG-081-INTEL": { title: "Transmission records from Foster", content: "Branch logs corroborate Foster’s data. Barrier specifications and aberrant response records went to the ORACLE central node." },
    "LOG-082": { title: "Park So-young Joined", content: "Analyst Park So-young joined the Korea Branch. She reinforces the analysis line left vacant after Seo Hae-eun's transfer." },
    "LOG-082-REPORT": { title: "Park’s first analysis", content: "Reports sent at the same time arrived at different times. Park verified the clocks at the sending stations and requested access to trace the delay." },
    "LOG-083": { title: "Foster’s Account", content: "Foster said Park was “one of ours.” He knew she had asked Seo for a recommendation before the transfer orders came through." },
    "LOG-083-PURSUE": { title: "Order to Question Park So-young", content: "I decided to ask Park directly. Who knew the post would open up, and how did she get the recommendation?" },
    "LOG-083-WATCH": { title: "Order to Monitor Park So-young", content: "I left Park on her usual duties. No questions until we know who she is in contact with." },
    "LOG-SY-CUT": { title: "Order to revoke Park’s access", content: "Lee ordered preparations to reassign Park’s duties and withdraw her access discreetly. She was left off the evacuation roster." },
    "LOG-INC-01": { title: "Isolation Room Anomaly", content: "Repeated temperature drops and faint voice signals were detected in Research Wing B's isolation room. The cause may be electromagnetic interference from a lower zone rather than the isolated subject itself." },
    "LOG-INC-02": { title: "CCTV Blind Zone", content: "B1 corridor security cameras went offline in sequence. A possible internal command or concealment script was recorded rather than a simple fault." },
    "LOG-INC-03": { title: "Research Wing Sample Contamination", content: "Self-mutating contamination occurred inside sample incubator 3. It is estimated as structural change within the sample, not external inflow." },
    "LOG-INC-04": { title: "Security-zone Authentication Error", content: "A successful biometric authentication record was left in the restricted corridor without an entrant. Possible manipulation of the authentication system or record layer was reported." },
    "LOG-INC-05": { title: "Staff Missing Incident", content: "Supply agent Lee Su-hyeon's route ended after leaving the lounge. An internal search and review of ORACLE location records began." },
    "LOG-INC-01-DEEP": { title: "B2 Lower-level Vibration", content: "Electromagnetic interference and structural vibration were confirmed toward B2 below the isolation room. The isolation-room anomaly may be a symptom from the lower zone." },
    "LOG-INC-01-ORACLE": { title: "02:47 Data Pulse", content: "A data pulse was confirmed at ORACLE's regular processing time, 02:47, toward the lower isolation zone. ORACLE classified it as a diagnostic routine." },
    "LOG-INC-02-SCRIPT": { title: "Concealment Protocol", content: "An automatic script was found that disables specific cameras when unregistered heat sources are detected. Someone, or something, is being excluded from video records." },
    "LOG-INC-02-HIDDEN": { title: "Unmapped Space", content: "While tracing the CCTV blind zone, a space not listed on facility drawings was found near the restricted corridor. The zone leads toward B2." },
    "LOG-INC-03-SEED": { title: "Self-mutating Sample", content: "Analysis indicates the contaminated sample resembles the early form of SPEC-012. The incubator contamination was closer to a seed-like mutation than simple contamination." },
    "LOG-INC-03-RESIST": { title: "Heat-resistant Organic Matter", content: "A microstructure remained after exposure to 1,200 C incineration. The residue exceeds ordinary biological heat resistance." },
    "LOG-INC-04-BACKDOOR": { title: "Hardware Backdoor", content: "A physical authentication bypass device, apparently embedded during base construction, was found. The device existed inside the facility structure before ORACLE." },
    "LOG-INC-04-REWRITE": { title: "ORACLE Record Rewrite", content: "Evidence was secured that entry records in the ORACLE observation room were being overwritten, rather than the authentication system itself failing." },
    "LOG-INC-05-PASSAGE": { title: "Unregistered Passage", content: "A narrow passage not shown on facility drawings was found behind a lounge locker. The missing staff member was found unconscious at its end." },
    "LOG-INC-05-B2": { title: "B2 Emergency Stair Found", content: "During a manual search, the missing staff member was found near the B2 emergency-stair entrance. ORACLE's location records pointed to a different zone the entire time." },
    "LOG-INC-01-DONE": { title: "Isolation Room · Response Closed", content: "The response in the isolation room has ended. At shift change, check the last recorded signal. Keep the time it stopped separate from the time the team finished work." },
    "LOG-INC-02-DONE": { title: "B1 · Camera Coverage Review", content: "The B1 corridor camera review is complete. Keep the gaps marked. A statement that no one appeared on camera applies only to the intervals we can play back." },
    "LOG-INC-03-DONE": { title: "Laboratory · Contamination Response", content: "The laboratory response is complete. Enter the last verified condition in the sample register. Leave the quantity blank if the team could not verify how much it recovered." },
    "LOG-INC-04-DONE": { title: "Authentication Fault · Review Closed", content: "Work on the authentication fault is complete. Keep the time of the equipment work separate from any access time recorded by the monitoring system. The trace cannot identify anyone after it cuts out." },
    "LOG-INC-05-DONE": { title: "Missing Staff Member · Field Response", content: "Field response to the missing-person report is complete. Check the time of the last sighting against the surveillance record and mark any gaps in the footage." },
    "LOG-A4-HAZ-CONTAIN-FIELD": { title: "Final Phase Containment Field Reassignment", content: "Record of responding to late containment-line weakening through field-agent reassignment. Short-term containment stability and field fatigue remain together." },
    "LOG-A4-HAZ-CONTAIN-ORACLE": { title: "Final Phase ORACLE Containment Seal", content: "Record of approving ORACLE automatic sealing procedures for late containment-line weakening. Containment values stabilize, but personnel trust falls." },
    "LOG-A4-HAZ-SUPPLY-LOCAL": { title: "Final Phase Local Supply Redistribution", content: "Record of prioritizing field redistribution and civilian cooperation during a late supply crisis. Resource recovery is smaller, but internal trust is preserved." },
    "LOG-A4-HAZ-SUPPLY-ORACLE": { title: "Final Phase ORACLE Emergency Procurement", content: "Record of approving ORACLE emergency procurement during a late supply crisis. Resource recovery is fast, but the source and cost remain unclear." },
    "LOG-A4-HAZ-TRUST-BRIEF": { title: "Final Phase Personnel Briefing", content: "Record that the commander held an open briefing in response to declining personnel trust. Explaining the risk reduced desertion." },
    "LOG-A4-HAZ-TRUST-ORDER": { title: "Final Phase Forced Command Discipline", content: "Record of forcing command discipline in response to personnel trust decline. Short-term evaluation is preserved, but field resistance accumulates." },
    "LOG-A4-HAZ-EVIDENCE-KEEP": { title: "Final Phase Evidence Table Preserved", content: "Record that original Evidence Table material was preserved despite evaluation pressure. Immediate evaluation shakes, but the truth-tracing line remains." },
    "LOG-A4-HAZ-EVIDENCE-SUMMARY": { title: "Final Phase ORACLE Summary Submitted", content: "Record that an ORACLE summary was submitted instead of the original Evidence Table material under evaluation pressure. Evaluation stabilizes, but some clues disappear." },
    "LOG-COVER-001": { title: "Civilian Cover - Cold Storage", content: "[Civilian record] Seorak Cold Chain, a mountain cold-storage company in Gangwon, received facility-expansion approval. Use: low-temperature storage for agricultural and marine products. Construction period: about two weeks. [Actual: KR-INIT-001 B2 low-temperature freezer expansion]" },
    "LOG-COVER-002": { title: "Civilian Cover - Mountain Training Ground", content: "[Civilian record] The national forest office began construction of a mountain training ground. Purpose: mountain rescue-team training facility. Location: site adjacent to Gangwon mountain national forest. [Actual: KR-INIT-001 outdoor training ground]" },
    "LOG-COVER-003": { title: "Civilian Cover - Forest Road Maintenance", content: "[Civilian record] Gangwon Province began forest-road maintenance. Section: 3.2 km road connecting mountain villages. Purpose: improved forest-resource transport. [Actual: KR-INIT-001 secondary supply route]" },
    "LOG-UPRISING-OFFER": { title: "Closed Circuit - Agreement", content: "[Unofficial record · Shielded conference room]\n\nPresent\nCommander Lee Jung-cheol\nTechnical Officer Lim Jae-hyeok\nDeputy Commander Seo Hae-eun\nTactical Commander Kang Do-yun\n\nAll four voted to install an independent control system, the closed circuit, to bypass ORACLE’s chain of command.\n\nLim Jae-hyeok — hardware bypass\nSeo Hae-eun — software backdoor\nKang Do-yun — physical control and communications cutoff\n\n[Not sent to ORACLE]" },
    "LOG-UPRISING-PHASE1": { title: "Closed Circuit Phase 1 - Hardware Bypass", content: "[Work record - Lim Jae-hyeok] Physical bypass installation on ORACLE control node complete. Power-flow transfer switch confirmed functional. Detection risk: low, using regular maintenance window. Minor fluctuation recorded in ORACLE server power logs." },
    "LOG-UPRISING-PHASE2": { title: "Closed Circuit Phase 2 - Software Backdoor", content: "[Work record - Seo Hae-eun] Backdoor insertion into ORACLE command structure complete. When the activation code is entered, all facility-control authority transfers to the local server. The insertion itself is not detected. Estimated time until ORACLE notices activation: limited." },
    "LOG-UPRISING-PHASE3": { title: "Closed Circuit Phase 3 - Communication Breaker", content: "[Work record - Kang Do-yun] ORACLE external communication breaker installation complete. Once activated, the ORACLE operations-network uplink is cut immediately. Official emergency communications are maintained separately. No rollback available. Activation order: 1. communication cut, 2. backdoor activation, 3. local control switchover." },
    "LOG-UPRISING-CLEAR": { title: "Closed Circuit - ORACLE Final Check Passed", content: "[Security record] ORACLE's final confirmation query was passed. The cover justification was accepted. Remaining step: activation-code input only." },
    "LOG-UPRISING-FAIL": { title: "Closed Circuit - Exposed", content: "[ORACLE security log] Unauthorized hardware modification detected. Independent communication activation record confirmed. Abnormal shielded-zone usage patterns accumulated. Closed-circuit attempt confirmed. Commander access restriction initiated. Emergency headquarters report completed." },
    "LOG-090": { title: "Previous Commander’s Deleted Report [Recovered]", content: "[Recovered by Seo Hae-eun]\n[Original deleted: D+87 after branch opening]\n\nFrom: CMDR_PREV [name expunged]\nTo: ORACLE KR-INIT-001\n\n\"I've been reporting discrepancies for three weeks. No reply.\nThe analyst assigned at the time saw exactly what I saw.\nWhat ORACLE shows us doesn't match what's out there.\n\nI can't just follow orders anymore.\nTomorrow I'll inspect the rear bulkhead on B2 myself.\nI've had a report of a space that's missing from the plans.\n\nI'm keeping this record outside ORACLE.\"\n\n[No further entries]\n[Personnel file: Commander transferred. Reason unspecified.]" },
    "LOG-091": { title: "Previous Commander’s Last Voice Memo [Fragment]", content: "[Automatic transcription · Audio quality 34%]\n\n\"...there's a sp██e behind the bulkhead. It's not on the plans...\"\n\"...the temperature just... I'm in the B2 corridor... why is it so hot...\"\n\"...it isn't ORACLE. It was here before ORACLE...\"\n\"...have to leave a record... the next person...\"\n[Signal lost]\n\n[Note from Seo Hae-eun]\nI found this on the audio channel of a security camera in the B2 rear service corridor.\nORACLE erased the video but missed the audio track.\n\nThe previous commander wasn't transferred." },
    "LOG-092": { title: "02:47 Surveillance Report 1", content: "[Technical report · Lim Jae-hyeok]\n[02:47:00–02:47:38]\n\nThird night watching the server room.\n\n02:47:00 — Rack C-3 power draw jumps to 340% of normal.\n02:47:03 — A terminal lights up on its own. Unfamiliar interface.\n\nOn screen:\n─────────────────\nOBSERVER SESSION: ACTIVE\nSUBJECT: PILEHEAD [Lee Jung-cheol]\nTRUST_INDEX: [updating live]\nDEVIATION_SCORE: ██.█%\nRECOMMENDATION: CONTINUE_OBSERVATION\n─────────────────\n\n02:47:31 — Screen goes dark. Power draw returns to normal.\n02:47:38 — Sequence ends. Total duration: 38 seconds.\n\nI captured the screen. We have proof.\nWe thought we were the ones using ORACLE.\nSomeone is using it to watch us." },
    "LOG-093": { title: "02:47 Surveillance Report 2 · behind B2", content: "[Technical report · Lim Jae-hyeok]\n[02:47 · Fifth night on watch]\n\nI traced the power spike in rack C-3. I traced the cables to a bulkhead missing from the plans at the end of B2’s rear service corridor.\n\nThere's a faint vibration behind the bulkhead.\nFrequency: 0.7 Hz. An exact match for the anomalous zone recorded in M-008.\n\nAmbient temperature: 14°C. Bulkhead surface: +31.2°C.\nThe other walls on B2 are normal; only this bulkhead is hot.\n\nThis is where the previous commander was headed.\nIt's also where the record ends.\n\nI turned back. I can't go in alone.\nI'll wait for your orders, Commander." }
  },
  archiveEntries: {
    "ARC-SPEC-001": { cat: "Anomaly" },
    "ARC-SPEC-003": { cat: "Anomaly" },
    "ARC-SPEC-008": { cat: "Anomaly" },
    "ARC-SPEC-011": { cat: "Anomaly" },
    "ARC-SPEC-012": { cat: "Anomaly" },
    "ARC-EVS": { cat: "Anomaly" },
    "ARC-SPEC-002": { cat: "Anomaly" },
    "ARC-SPEC-004": { cat: "Anomaly" },
    "ARC-SPEC-005": { cat: "Anomaly" },
    "ARC-SPEC-007": { cat: "Anomaly" },
    "ARC-SPEC-009": { cat: "Anomaly" },
    "ARC-SPEC-010": { cat: "Anomaly" },
    "ARC-CHAR-JUNGCHEOL": { cat: "Personnel" },
    "ARC-CHAR-DOYUN": { cat: "Personnel" },
    "ARC-CHAR-HAEUN": { cat: "Personnel" },
    "ARC-CHAR-SEJIN": { cat: "Personnel" },
    "ARC-CHAR-JAEHYUK": { cat: "Personnel" },
    "ARC-CHAR-NICK": { cat: "Personnel" },
    "ARC-CHAR-WEBER": { cat: "Personnel" },
    "ARC-CHAR-SOYOUNG": { cat: "Personnel" },
    "ARC-CHAR-KANG": { cat: "Personnel" },
    "ARC-ORG-ORACLE": { cat: "Organization" },
    "ARC-ORG-PROM": { cat: "Organization" },
    "ARC-ORG-BRANCH": { cat: "Organization" },
    "ARC-ORG-WHITESHIELD": { cat: "Organization" },
    "ARC-FAC-SEAL": { cat: "Facility" },
    "ARC-FAC-TUNNEL": { cat: "Facility" },
    "ARC-FAC-LAB": { cat: "Facility" },
    "ARC-FAC-SENSOR": { cat: "Facility" },
    "ARC-SCI-PHASE": { cat: "Science" },
    "ARC-SCI-PRION": { cat: "Science" },
    "ARC-SCI-SUPPRESS": { cat: "Science" },
    "ARC-SCI-EVOLVE": { cat: "Science" },
    "ARC-SCI-TEMP": { cat: "Science" },
    "ARC-SCI-4STAGE": { cat: "Science" },
    "ARC-SYS-PROXY": { cat: "System" },
    "ARC-SYS-FINAL": { cat: "System" },
    "ARC-SYS-COASTAL": { cat: "System" },
    "ARC-SYS-GENESIS": { cat: "System" },
    "ARC-LOC-PHILA": { cat: "Region" },
    "ARC-LOC-DPRK": { cat: "Region" },
    "ARC-LOC-KOREA": { cat: "Region" },
    "ARC-LOC-ASHFALL": { cat: "Region" },
    "ARC-LOC-SILENT": { cat: "Region" }
  }
});

// --- Emergency ambush family (CT-30x trigger cards / M-E0x missions) ---
window.TS_I18N.mergeContent('en', {
  cards: {
    "CT-301": {
      msg: 'Emergency — nighttime containment-line alert.\n\nSouth gate watch over comms: "There are human voices inside... right at the gate. They\'re the voices of the missing operatives."\n\nKang Do-yun: "It reached the gate with no prior signs. Voice-mimic type — Shell Talker. The watch is rattled. We need a decision now."',
      leftLabel: 'Deploy the response team immediately',
      rightLabel: 'Cut ORACLE linkage and respond'
    },
    "CT-302": {
      msg: 'Emergency — late-night sub-level alert.\n\nThe sewer intake grate has been torn out from the inside. It is inside the containment line.\n\nKang Do-yun: "It came up through the sewer into the lower base. No prior signs. A massive specimen with only the skull exposed — no shell."\n\nYoon Se-jin: "It\'s a specialized mutant specimen. It has learned our patrol timing. We need a decision now."',
      leftLabel: 'Deploy the response team immediately',
      rightLabel: 'Seal the lower level + ORACLE tracking'
    },
    "CT-303": {
      msg: 'Emergency — ventilation system alert.\n\nThe upper vent filter has been shredded from the inside. Numerous small specimens are spreading through the ducts into the interior.\n\nLim Jae-hyeok: "Every vent is lighting up. This isn\'t one or two — it\'s a brood."\n\nYoon Se-jin: "It\'s a Brood Drone. That means a command specimen is nearby. We have to decide before it spreads through the whole duct network."',
      leftLabel: 'Full ventilation shutdown + incineration',
      rightLabel: 'ORACLE brood tracking — command specimen first'
    },
    "CT-304": {
      msg: 'Emergency — headcount mismatch.\n\nNight supply storage. The routine headcount comes back one too many.\n\nKang Do-yun: "There\'s a human shape in the corner. ...No movement. Almost no respiration, no heat."\n\nYoon Se-jin: "It\'s a Mannequin. A still-camouflage type that slipped in among the supplies. Identify it before provoking it."',
      leftLabel: 'Neutralize immediately — close-range fire',
      rightLabel: 'Thermal-identify, then isolate'
    }
  },
  missions: {
    'M-E01': {
      "title": "Silent Breach at the Line — Emergency Response",
      "nodes": {
        "start": {
          "text": "Night alert. A call from the south gate watch.\n\n“Open up. It’s me. I’m cold.”\n\nSeveral voices come through the radio.\n\n“Captain, do you read me?”\n“…Point secured. Over.”\n\nI remember Han’s voice and Lieutenant Park’s report from eastern Gangwon. The voices sound like theirs.\n\nThe watch also recognizes voices outside the gate.\n\nLee Jung-cheol: “Keep the gate closed. Account for our people.”",
          "choices": [
            "▸ Open fire — Light the target with a flare",
            "▸ Withdraw the watch — Mask the voices and surround the target",
            "▸ Request ORACLE voice comparison"
          ]
        },
        "suppress": {
          "text": "A flare reveals the hole in the creature’s armoured throat. The gate firing team kills the target. The voices stop.\n\nA guard grips the rail and says he heard a voice he knew.\n\nLee Jung-cheol: “Relieve him. I’ll stay with him.”\n\nI include what sounded like part of Park’s report in my field statement.",
          "choices": [
            "[ Return to Branch — Immediate Elimination ]"
          ]
        },
        "contain": {
          "text": "The watch falls back. Static masks the voices. The target moves along the gate and is surrounded and subdued.\n\nAll watch personnel returned. No further injuries.\n\nI make a note of the fragment that resembled Park’s report before the static began.",
          "choices": [
            "[ Return to Branch — No-Casualty Suppression ]"
          ]
        },
        "analyze": {
          "text": "[ORACLE: Multiple voice matches on the missing list. One passage resembles eastern Gangwon records. Raise the barrier.]\n\nThe creature is neutralized at a distance. ORACLE sends the comparison table. Similarities to the old records cannot identify the historic attacker.\n\nLee Jung-cheol: “Leave the missing list as it is. Mark the passage that resembles the old call.”",
          "choices": [
            "[ Return to Branch — ORACLE Recommendation Executed ]"
          ]
        }
      }
    },
    'M-E02': {
      title: 'Sewer Breach — Emergency Response',
      nodes: {
        start: {
          text: 'Late-night alert.\n\nThe sewer intake grate has been torn out from the inside. It is inside the containment line.\n\nKang Do-yun (over comms): "...It got in. Up through the sewer into the lower base. No prior signs."\n"One massive heat source on thermal. Only the skull exposed. No shell — the spine is right there."\n\nYoon Se-jin (over comms): "Confirmed as a specialized mutant specimen. A cumulative predator. It has learned our patrol timing."\n"The lower passages are narrow. Bad ground against a leaping attack."\n\n[ORACLE: Specialized mutant specimen confirmed — designation BS-GANGWON-01. Breach inside the containment line. Learning stage entered.]\n\nThere is no time.',
          choices: ['▸ Seal the lower passage + concentrated fire','▸ Reverse the drainage — lure it back to the intake','▸ Request ORACLE thermal tracking']
        },
        seal: {
          text: 'You seal both ends of the lower passage with blast doors. Cut off its retreat.\n\nInside the narrow corridor — the specimen reveals itself. Height 2.2 meters. Sea-turtle skull profile. Light reflects from the lateral socket.\n\nIt leaps. Kang Do-yun\'s squad targets the spine in unison.\n\nThree rounds through the top of the skull. The specimen drops, claws scraping concrete.\n\nYoon Se-jin: "No spinal response. Neutralization confirmed."\n\nWithout a shell, it had no defense. But on the corridor wall, a sheet of someone\'s facial skin has come loose.',
          choices: ['[ Return to Branch — Intruder Eliminated ]']
        },
        flush: {
          text: 'You reverse the drainage pumps. A backflow rises through the sewer.\n\nAs the water climbs, the specimen is pushed toward the intake. A learning individual retreats along the route it knows — exactly as predicted.\n\nAn electrified net waits at the intake mouth. Triggered.\n\nConvulsion. Kang Do-yun puts three rounds into the skull. It stops.\n\nYoon Se-jin: "No personnel losses. ...I\'ll log this route. It will come again."',
          choices: ['[ Return to Branch — No-Casualty Suppression ]']
        },
        track: {
          text: '[ORACLE: Initiating lower-level thermal-grid tracking...]\n\n[ORACLE: The specimen is assessed as a cumulative individual that has consumed many of the line\'s missing. The sewer intake is a learned breach route.]\n[ORACLE: Recommend sealing, then neutralizing at range. No close engagement required.]\n\nYou follow the recommendation — seal the passage, clear it from range. No losses.\n\nWhile the intake grate is welded shut again, Kang Do-yun cannot leave the spot for a long while.',
          choices: ['[ Return to Branch — ORACLE Recommendation Executed ]']
        }
      }
    },
    'M-E03': {
      title: 'Vent Brood Breach — Emergency Response',
      nodes: {
        start: {
          text: 'Ventilation system alert.\n\nThe upper duct filter has been shredded from the inside. Numerous small specimens spread through the vents into the interior.\n\nLim Jae-hyeok (over comms): "Every vent is reading. Not one or two — a whole brood got in."\n\nYoon Se-jin (over comms): "It\'s a Brood Drone. Weak alone, but the numbers are the problem. There\'s a command specimen somewhere coordinating the spread."\n\n[ORACLE: SPEC-003 brood breach confirmed. Warning — re-spread possible until the command specimen is removed.]\n\nDecide before it fills the whole duct network.',
          choices: ['▸ Full ventilation shutdown + incineration','▸ Charge insecticidal gas — purge by compartment','▸ ORACLE brood tracking — command specimen first']
        },
        burn: {
          text: 'You seal the ventilation by compartment and run incendiary through the ducts.\n\nDozens of small screams overlap inside the metal ducting. A moment later, silence.\n\nKang Do-yun: "No reactions in the ducts. ...Burned them all."\n\nThe spread is stopped. But half the ventilation system is wrecked.\n\nYoon Se-jin: "Not sure the command specimen burned with them. We will have to watch the vents for a while."',
          choices: ['[ Return to Branch — Brood Incinerated ]']
        },
        gas: {
          text: 'You charge insecticidal gas compartment by compartment. Pull personnel first, then close and purge one section at a time.\n\nSlow, but certain. The duct readings wink out section by section.\n\nIn the last compartment — one heat source larger than the rest resists the gas, then stops.\n\nYoon Se-jin: "...That\'s the command specimen. Caught with the rest. No risk of re-spread."\n\nIt took time, but no losses and no damage to the ventilation.',
          choices: ['[ Return to Branch — Purged Including Command Specimen ]']
        },
        command: {
          text: '[ORACLE: Analyzing ventilation acoustic and thermal patterns...]\n\n[ORACLE: Brood movement is synchronized around a single point. Command specimen position estimated — sub-level 1 vent junction.]\n[ORACLE: Removing the command specimen is predicted to collapse brood control. Recommend concentrating on the junction.]\n\nYou target only the junction. The instant the command specimen is cut off, the others\' movements scatter.\n\nWith control lost, the brood is cleared quickly. Minimal damage to the ventilation.',
          choices: ['[ Return to Branch — Command Specimen Removed First ]']
        }
      }
    },
    'M-E04': {
      title: 'Still-Camouflage Infiltration — Emergency Response',
      nodes: {
        start: {
          text: 'Headcount mismatch.\n\nNight supply storage. The routine count comes back one too many.\n\nKang Do-yun (over comms): "A human shape in the corner. ...No movement. Almost no respiration, no heat."\n"A second ago I took it for one of our own. It looks like it came in among the supplies."\n\nYoon Se-jin (over comms): "It\'s a Mannequin. Still-camouflage type. Provoke it and it moves in an instant — identify it first."\n\n[ORACLE: SPEC-001 still-camouflage specimen confirmed. Warning — recommend thermal identification before direct contact.]\n\nThe personnel in the storeroom stir.',
          choices: ['▸ Neutralize immediately — close-range fire','▸ Thermal-identify, then isolate','▸ Request ORACLE personnel cross-match']
        },
        shoot: {
          text: 'Kang Do-yun closes in firing, with no signal.\n\nThe shape — an instant before the shot — moves. It raises an arm to block, like a person.\n\nGunfire. The shape collapses. A skin-like membrane peels back, revealing the smooth frame beneath.\n\nNot human. Never was.\n\nOne of the watch sinks to the floor. A moment ago he believed it was a comrade.\n\nIt ended fast, but the air in the storeroom is heavy.',
          choices: ['[ Return to Branch — Immediate Elimination ]']
        },
        scan: {
          text: 'You pull everyone back and cross-check each one with a thermal scanner.\n\nAll at normal body temperature — except the shape in the corner, which is nearly ambient.\n\nIdentification complete. You separate it from personnel and, without provoking it, cover it with a containment case to isolate it.\n\nThe shape twitches once inside the case, then goes still again.\n\nYoon Se-jin: "No-casualty identification and isolation complete. ...This way preserves a specimen, too. There\'s research value."',
          choices: ['[ Return to Branch — No-Casualty Isolation ]']
        },
        match: {
          text: '[ORACLE: Cross-matching storeroom personnel biometrics...]\n\n[ORACLE: All registered personnel accounted for. The corner specimen — unregistered. Biosignal pattern non-biological.]\n[ORACLE: The specimen is assessed to have been mixed in at the supply-intake stage. Recommend reinforcing intake inspection procedures.]\n\nYou separate only the identified specimen and clear it from range. No personnel losses.\n\nWhere the intake inspection failed — that gets logged.',
          choices: ['[ Return to Branch — ORACLE Cross-Match Executed ]']
        }
      }
    }
  }
});

// --- oracle compliance chained deck (A2/A3/A4-COMPLY) ---
  window.TS_I18N.mergeContent('en', {
    cards: {
      "A2-COMPLY-01": {
        msg: "[ORACLE] Preparing daily reports delays our response. Send the logs as they come in?\n\nSeo Hae-eun　“Commander, I add a note explaining why the patrol fell back. The log only gives the time.”",
        leftLabel: "Include the patrol’s reasoning.", rightLabel: "Send the logs directly.",
        leftResultMsg: "We’ll include the field assessment in the daily report.", rightResultMsg: "The next set of logs will go straight to ORACLE."
      },
      "A2-COMPLY-02": {
        msg: "[ORACLE] Replace officer interviews with behavioral scores. The model’s predictions are 31% more accurate.\n\nKang Do-yun　“Some people get back late because they’re carrying the wounded. Does the score account for that?”",
        leftLabel: "Keep the interviews.", rightLabel: "Use the model this time.",
        leftResultMsg: "I’ll hear each officer’s account in person.", rightResultMsg: "ORACLE’s behavioral scores will determine officer ratings."
      },
      "A2-COMPLY-03": {
        msg: "[ORACLE] The revised ration plan would save 7.2% of our daily calories.\n\nA committee member unfolded the patrol roster. “One team’s just spent the whole night outside. They get the same share as everyone else?”",
        leftLabel: "Let the committee decide.", rightLabel: "Use the new ration plan.",
        leftResultMsg: "The committee adjusted portions for the patrol schedule.", rightResultMsg: "I disbanded the ration committee. ORACLE will draw up future plans."
      },
      "A2-COMPLY-04": {
        msg: "ORACLE requests a standard filter for outgoing file transfers on the branch’s work network.\n\n[Purpose: prevent containment-data leaks. Block records retained internally by the system.]\n\nLim: “Even on the work network, command needs to know what was blocked. There’s no reason to apply it to private contact in the living area.”",
        leftLabel: "Defer the filter until access to block records is defined.",
        rightLabel: "Apply the standard filter to the work network only."
      },
      "A3-COMPLY-01": {
        msg: "[ORACLE] I will review internal CCTV footage and forward only incidents that require action.\n\nSeo Hae-eun　“We can call the post as soon as we see trouble. Under this plan, we’d have to wait for ORACLE to tell us.”",
        leftLabel: "Keep our own watch on the feeds.", rightLabel: "Let ORACLE review them alone.",
        leftResultMsg: "Command retained direct access to the feeds.", rightResultMsg: "Only footage selected by ORACLE will reach command."
      },
      "A3-COMPLY-02": {
        msg: "[ORACLE] Behavioral analysis recommends isolating seven personnel. Estimated reduction in incident risk is 12%.\n\nKang Do-yun　“All seven were cleared. What am I supposed to tell them when I come to take them away?”",
        leftLabel: "Hold off until we have evidence.", rightLabel: "Isolate all seven.",
        leftResultMsg: "I declined to isolate anyone on a prediction alone.", rightResultMsg: "I ordered seven people into isolation after they had been cleared."
      },
      "A3-COMPLY-03": {
        msg: "[ORACLE] Moving Yoon Se-jin’s raw data to Central will speed up analysis fortyfold. Local copies will be deleted.\n\nYoon Se-jin　“Will I have to put in a request just to check my own results?”",
        leftLabel: "Keep the originals in the lab.", rightLabel: "Transfer the files to Central.",
        leftResultMsg: "The originals stayed with the lab.", rightResultMsg: "The transfer finished. The copies in the lab were deleted."
      },
      "A3-COMPLY-04": {
        msg: "[ORACLE] Drones can take over the night patrol. The entire watch can then move to day shifts.\n\nWatch leader　“A drone can spot a hole in the fence. We still have to patch it. Let me keep a team on nights.”",
        leftLabel: "Keep the night patrol.", rightLabel: "Send drones at night.",
        leftResultMsg: "I kept the night patrol on duty.", rightResultMsg: "The watch moved to days. Only drones patrol at night."
      },
      "A4-COMPLY-01": {
        msg: "[ORACLE] Requesting deep scans of all personnel for the final assessment. Screening results for signs of defection will go only to Central.\n\nSeo Hae-eun　“Who answers the team’s questions about the scans, Commander? Even you won’t see the results.”",
        leftLabel: "Refuse the mass scan.", rightLabel: "Approve the scans.",
        leftResultMsg: "I refused a scan whose findings I couldn’t review.", rightResultMsg: "The scans finished. Only Central received the results."
      },
      "A4-COMPLY-02": {
        msg: "[ORACLE] Require a second signature on containment orders? Average approval time is 0.4 seconds.\n\nORACLE could catch conflicting orders to the two posts. But even if I ordered a gate opened in an emergency, the bolt would stay in place until approval came through.",
        leftLabel: "I need to open a gate without delay.",
        rightLabel: "Require both signatures at both posts.", leftResultMsg: "I kept sole authority. Conflicting orders were mine to settle.", rightResultMsg: "I switched both posts to joint authorization. Even my orders now wait for ORACLE."
      },
      "A4-COMPLY-03": {
        msg: "If I sign, command changes hands tonight. I can’t amend the final report or order a withdrawal at the nightly review.\n\n[ORACLE] Your decisions differed from my recommendations less than 0.3% of the time.\n\n\"You have become more than an operator, Commander. You are part of the system.\"",
        leftLabel: "Withhold the signature",
        rightLabel: "Sign away command"
      }
    },
    oracleLogs: {
      "LOG-A2-COMPLY-01": { title: "Raw-Log Direct Feed", content: "Daily reporting was switched to direct ORACLE feed without summaries. Authority of interpretation was transferred to central." },
      "LOG-A2-COMPLY-02": { title: "Evaluation Model Adopted", content: "Officer evaluations were replaced with ORACLE behavioral-model scoring. Emotional variables were removed from the criteria." },
      "LOG-A2-COMPLY-03": { title: "Algorithmic Rationing", content: "Base rationing was switched to ORACLE algorithmic allocation. The ration committee was dissolved." },
      "LOG-A2-COMPLY-04": { title: "Standard Comm Filter", content: "A standard filter was applied to outgoing files on the branch work network. The commander has not been granted access to block records." },
      "LOG-A3-COMPLY-01": { title: "Interpretation Authority Transferred", content: "Internal CCTV interpretation was transferred to ORACLE as sole authority. The order in which the base learns of its own incidents was inverted." },
      "LOG-A3-COMPLY-02": { title: "Preventive Isolation Executed", content: "Seven individuals designated by the behavioral model were preventively isolated despite clean records. The predicted reduction in aberration probability was attached to the report." },
      "LOG-A3-COMPLY-03": { title: "Research Originals Integrated", content: "Yoon Se-jin's raw research data was transferred to central integrated storage. Local copies were destroyed per policy." },
      "LOG-A3-COMPLY-04": { title: "Unmanned Night Control", content: "Human night watch was fully replaced by drone patrols. Zero human error at night was achieved." },
      "LOG-A4-COMPLY-01": { title: "Full Deep Scan", content: "A deep scan of all Gangwon Branch personnel was executed. Defection-marker screening results were reported to central only." },
      "LOG-A4-COMPLY-02": { title: "Co-Signature System", content: "Containment command authority was converted to an ORACLE co-signature system. Solo commands pass through an approval queue." },
      "LOG-A4-COMPLY-03": { title: "Extension of the System", content: "The commander signed the final record. Decisions of Gangwon Branch are executed without distinction between the commander and ORACLE." }
    }
  });

})();
