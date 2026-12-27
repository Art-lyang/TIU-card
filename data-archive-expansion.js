// data-archive-expansion.js - release archive expansion pack
// Adds expanded archive coverage without changing existing unlock rules.
(function(){
  if(typeof ARCHIVE_ENTRIES === 'undefined') return;

  function hasAny(logs, ids){
    logs = Array.isArray(logs) ? logs : [];
    ids = Array.isArray(ids) ? ids : [];
    for(var i=0;i<ids.length;i++){ if(logs.indexOf(ids[i]) >= 0) return true; }
    return false;
  }
  function hasAll(logs, ids){
    logs = Array.isArray(logs) ? logs : [];
    ids = Array.isArray(ids) ? ids : [];
    for(var i=0;i<ids.length;i++){ if(logs.indexOf(ids[i]) < 0) return false; }
    return ids.length > 0;
  }

  var entries = [
    { id:"ARC-LJC-REC-SDAC", cat:"사건기록", title:"강원 동부 작전 사후 보고 요약",
      any:["LOG-LJC-REC-SDAC-EXT", "LOG-LJC-REC-SDAC-FILE"],
      content:"[특재사 회신 · 열람 승인 부분]\n대상: 박상훈 중위 및 소속 분대. 마지막 정상 교신 이후 행방 미확인. 후속 수색에서 생존자 및 시신 미확보.\n\n원본 교신 및 부대별 작전일지의 추가 열람은 별도 승인 필요.",
      en:{"title": "Eastern Gangwon after-action summary", "cat": "Incident Records", "content": "[SDAC reply · authorized excerpt]\nSubject: Lieutenant Park Sang-hun and his squad. Whereabouts unknown following the last routine transmission. The subsequent search found neither survivors nor bodies.\n\nFurther access to original radio records and unit operation logs requires separate clearance."}},
    { id:"ARC-LJC-REC-LOCAL", cat:"사건기록", title:"강원 동부 작전 자료 목록",
      any:["LOG-LJC-REC-LOCAL-EXT", "LOG-LJC-REC-LOCAL-FILE"],
      content:"[정보분석실 · 지부 보관 자료]\n사후 보고서 사본: 박상훈 중위 분대 교신 두절. 행방 미확인.\n\n원본 자료 목록: 교신 기록, 부대별 작전일지. 지부 내 열람 가능한 원본 없음.",
      en:{"title": "Eastern Gangwon branch records index", "cat": "Incident Records", "content": "[Intelligence analysis office · branch files]\nCopy of the after-action report: communications lost with Lieutenant Park Sang-hun’s squad. Whereabouts unconfirmed.\n\nOriginal documents indexed: communications records and unit operation logs. No accessible originals at this branch."}},
    { id:"ARC-LJC-REC-TRANSCRIPT", cat:"사건기록", title:"박상훈 중위의 마지막 정상 교신",
      any:["LOG-LJC-REC-TRANSCRIPT-PRIVATE", "LOG-LJC-REC-TRANSCRIPT-SHARED"],
      content:"[특재사 회신 · 교신 전사본 일부]\n송신자: 박상훈 중위.\n“주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.”\n\n당시 기록에 남은 마지막 정상 교신. 원본 음성 열람 미승인. 이후 행방과 교신 두절 원인은 확인되지 않았다.",
      en:{"title": "Lieutenant Park’s last routine transmission", "cat": "Incident Records", "content": "[SDAC reply · transcript excerpt]\nSender: Lieutenant Park Sang-hun.\n“No aberrants detected nearby. Point secured. Over.”\n\nLast routine radio transmission in the contemporary records. Access to the original audio was not authorized. The subsequent whereabouts and cause of the communications loss remain unconfirmed."}},
    { id:"ARC-LJC-REC-FIELD", cat:"사건기록", title:"강도윤이 제출한 작전 자료",
      any:["LOG-LJC-REC-FIELD-SHARED", "LOG-LJC-REC-FIELD-PRIVATE"],
      content:"[강도윤 제출 · 당시 작전팀 기록 사본 및 확인 의견]\n출동·복귀 항목과 교신 기록 사본.\n\n확인 의견: 당시 별도 지점에서 작전 중. 박상훈 중위 분대의 상황은 직접 확인하지 못함. 제출 자료는 해당 팀에서 확인한 범위로 한정함.",
      en:{"title": "Operation records submitted by Kang Do-yun", "cat": "Incident Records", "content": "[Kang Do-yun · contemporary team records and accompanying statement]\nCopies of dispatch and return entries, and the communications log.\n\nStatement: the team operated at a separate point and did not directly observe Lieutenant Park Sang-hun’s squad. The submitted material covers only what Kang’s own team could confirm."}},
    { id:"ARC-SHELL-GANGWON-ENCOUNTER", cat:"사건기록", title:"강원 동부 작전 실종자 음성 조우",
      any:["LOG-M002-VOICES","LOG-ME01-GANGWON-VOICE"],
      content:"[현장 보고 및 지휘관 진술] 강원 동부 작전 당시 실종된 분대원들의 것으로 추정되는 음성을 SPEC-011 조우 중 들었다. 현재 개체의 관측 결과와 당시 사건의 대조 결과를 구분해 기록한다.",
      en:{title:"Voice encounter — Eastern Gangwon missing squad",cat:"Incident Records",content:"[Field report and commander’s statement] Voices thought to belong to the squad that vanished in eastern Gangwon were heard during a SPEC-011 encounter. This file records the current creature’s disposition and the comparison with the old incident."},
      followup:function(logs,en){
        var notes=[];
        if(hasAny(logs,["LOG-M002-VOICES"])){
          notes.push(en?"C-14: Lieutenant Park Sang-hun’s last routine report was reproduced with the voices of Private Han Dong-hyeok and other squad members.\n“No aberrants detected nearby. Point secured. Over.”\nThe voices all came from one large specimen. The commander suspects it is the one that attacked Park’s squad.":"C-14: 한동혁 일병과 분대원들의 목소리에 이어 박상훈 중위의 마지막 정상 보고가 재현됐다.\n“주변 감지되는 변이체 없음. 포인트 확보 완료. 이상.”\n모두 한 큰 개체에서 들려왔다.\n지휘관 판단: 당시 박 중위 분대를 습격한 개체일 가능성이 높다.");
          if(hasAny(logs,["LOG-M002-ELIMINATED"]))notes.push(en?"Current specimen: Elimination confirmed.":"현재 개체: 제거 완료 확인.");
          else if(hasAny(logs,["LOG-M002-CAPTURED"]))notes.push(en?"Current specimen: Live specimen transferred to research.":"현재 개체: 생체 표본 연구팀 인계.");
          else if(hasAny(logs,["LOG-M002-OBSERVED"]))notes.push(en?"Current specimen: Location recorded; field team withdrew.":"현재 개체: 위치 기록 후 관측 종료.");
          if(hasAny(logs,["LOG-M002-VOICE-MATCH"]))notes.push(en?"ORACLE matched the voice patterns of Park and Han to historical records.":"ORACLE이 박상훈 중위와 한동혁 일병의 과거 음성 패턴과 일치를 확인했다.");
          else notes.push(en?"A verified comparison of both historical voice patterns is unavailable. The commander’s recognition is on file.":"두 사람의 과거 음성과의 공식 일치 결과는 없다. 지휘관이 직접 들은 내용을 진술로 보관했다.");
        }
        if(hasAny(logs,["LOG-ME01-GANGWON-VOICE"]))notes.push(en?"South gate: Voices resembling Han and a fragment of Park’s report were heard on the radio. The gate creature was subdued; identification as the historic attacker remains unconfirmed.":"남측 게이트: 한동혁의 목소리와 박 중위의 보고를 닮은 구절을 무전으로 들었다. 게이트 개체는 제압했으며 당시 공격 개체인지는 미확인이다.");
        if(hasAny(logs,["LOG-SHELL-REVIEW-ACK"]))notes.push(en?"SDAC accepted the submission into the re-investigation file and authorized an excerpt of the radio transcript. Original audio remains under separate clearance.":"특재사가 재조사 자료를 접수하고 교신 전사본 일부의 열람을 허가했다. 음성 원본의 열람은 별도 인가 사항이다.");
        else if(hasAny(logs,["LOG-SHELL-REVIEW-SDAC"]))notes.push(en?"The comparison was submitted to SDAC for further investigation and original-record access. Awaiting a reply.":"특재사에 대조 의견서를 제출하고 재조사 및 원본 열람을 요청했다. 회신 대기.");
        else if(hasAny(logs,["LOG-SHELL-REVIEW-LOCAL"]))notes.push(en?"The comparison is held in the commander’s records.":"대조 의견서는 지휘관 자료함에 보관 중이다.");
        else if(hasAny(logs,["LOG-SHELL-REVIEW-REQUEST"]))notes.push(en?"Intelligence analysis was ordered to compare the available records.":"정보분석실에 열람 가능한 자료의 대조를 지시했다.");
        if(hasAny(logs,["LOG-SHELL-FIELD-WARN"]))notes.push(en?"Field teams received precautions against the voice lure without names or personal statements.":"실종자 이름과 개인 진술을 제외한 음성 모방 경계 절차를 현장조에 전달했다.");
        notes.push(en?"The connection merits investigation. The historic creature’s identity and the missing soldiers’ whereabouts remain unconfirmed.":"당시 사건과의 관련성을 확인할 단서가 확보됐다. 과거 공격 개체의 식별과 실종자의 행방은 여전히 미확인이다.");
        return notes.join("\n\n");
      }},
    { id:"ARC-INC-SHELL-VOICE", cat:"사건기록", title:"SPEC-011 음성 저장층",
      any:["LOG-004","LOG-MG-011-AUDIO"],
      content:"Shell Talker가 모방하는 것은 단순한 녹음이 아니다.\n\n현장 음향 기록은 피해자의 발성 습관, 호흡 간격, 긴급 상황에서의 떨림까지 보존되는 다층 저장 구조를 보였다.\n\n대응 기준: 음성 식별만으로 구조 판단을 내리지 않는다.",
      en:{title:"SPEC-011 Vocal Storage Layer",cat:"Incident Records",content:"Shell Talker mimicry is not simple audio playback.\n\nField acoustic records show a layered storage pattern that preserves speaking habits, breathing intervals, and stress tremor from prior victims.\n\nResponse standard: do not authorize rescue by voice identification alone."}},
    { id:"ARC-INC-BLOODPIT-SPREAD", cat:"사건기록", title:"SPEC-012 지하 확산 패턴",
      any:["LOG-005"],
      content:"Blood Pit은 표면 웅덩이보다 지하 흐름이 더 위험하다.\n\n배수로와 토양 틈을 따라 오염이 번지며, 표면에서 보이는 경계는 실제 생체 반응권보다 늦게 갱신된다.\n\n봉쇄선 보고서는 수질 검사와 지반 열 반응을 같은 표 안에 묶어 두었다.",
      en:{title:"SPEC-012 Subsurface Spread Pattern",cat:"Incident Records",content:"Blood Pit contamination is more dangerous below the surface than in the visible pool.\n\nIt travels through drainage channels and soil fractures, while surface boundaries update later than the real biological reaction zone.\n\nThe containment report keeps water tests and ground-heat response checks in the same table."}},
    { id:"ARC-INC-BROOD-PATTERN", cat:"사건기록", title:"군집형 개체 반응 시간",
      any:["LOG-014"],
      content:"Brood Drone 개체는 느리지만 군집은 빠르다.\n\n개별 이동 속도보다 Hive 신호에 따른 방향 전환 속도가 위협 요소다. 교전 보고서는 '한 마리를 맞히는 동안 세 마리가 각도를 바꾼다'고 기록했다.\n\n대응 기준: 개체 제거보다 군집 신호 차단 우선.",
      en:{title:"Cluster Organism Reaction Time",cat:"Incident Records",content:"A Brood Drone is slow as an individual, but the cluster is fast.\n\nThe threat is not movement speed, but direction changes driven by hive signaling. One combat note states: \"while one is hit, three others adjust angle.\"\n\nResponse standard: disrupt cluster signaling before individual elimination."}},
    { id:"ARC-INC-SPORE-SILENCE", cat:"사건기록", title:"Silent Belt 무음 현상",
      any:["LOG-015"],
      content:"Silent Belt에서는 포식자와 피식자의 흔적이 함께 사라졌다.\n\n새소리, 곤충음, 소형 포유류의 이동 흔적이 동시에 끊긴 지역은 포자 농도가 위험 기준을 넘은 것으로 본다.\n\n현장 기록의 첫 기준은 '무엇이 보이는가'가 아니라 '무엇이 들리지 않는가'다.",
      en:{title:"Silent Belt Acoustic Absence",cat:"Incident Records",content:"In the Silent Belt, signs of predators and prey vanish together.\n\nAreas where birds, insects, and small mammal traces stop at once are treated as above the spore-risk threshold.\n\nThe first field question is not what is visible, but what is no longer audible."}},
    { id:"ARC-INC-PROM-CAMERA", cat:"사건기록", title:"프로메테우스 감시카메라 접촉",
      any:["LOG-016","LOG-080"],
      content:"기지 외곽 카메라에 포착된 외부 인원은 ORACLE 데이터베이스와 민간 기록이 서로 다른 이름을 반환했다.\n\nORACLE은 적대 세력으로 분류했지만, 일부 영상 프레임은 기지 구조를 이미 알고 있는 움직임을 보인다.\n\n판단 보류: 침투인지 접촉 요청인지 확정할 수 없다.",
      en:{title:"Prometheus Surveillance-Camera Contact",cat:"Incident Records",content:"An external subject captured near the branch returned different names from ORACLE and civilian databases.\n\nORACLE classifies the subject as hostile, but several frames show movement consistent with prior knowledge of branch layout.\n\nJudgment deferred: infiltration and contact attempt both remain possible."}},
    { id:"ARC-INC-COASTAL-MIRROR", cat:"사건기록", title:"COASTAL MIRROR 부분 기록",
      any:["LOG-016","LOG-018","LOG-080"],
      followup:coastalMirrorFollowup,
      content:"COASTAL MIRROR는 해안 방벽, 군 통신, 민간 연구 물자가 같은 시간대에 교차한 작전명으로 남아 있다.\n\n처음 복원한 부분에는 지시서와 참여 명단이 빠져 있다. White Shield 기록과 ORACLE 비공개 지표가 같은 구간을 가리킨다.",
      en:{title:"COASTAL MIRROR Partial Record",cat:"Incident Records",content:"COASTAL MIRROR remains a codename where coastal barriers, military communications, and civilian research supplies intersected in the same window.\n\nThe first recovered fragment lacks orders and a personnel list. White Shield records and ORACLE’s private metrics point to the same segment."}},
    { id:"ARC-INC-MUTANT-BARRIER", cat:"사건기록", title:"북측 능선 집단 이동",
      any:["LOG-MS-GROUP-BARRIER","LOG-MS-GROUP-SAMPLE"],
      content:"기지 북측 능선에서 이변체 집단 이동이 반복 관측되었다.\n\n개체 수보다 중요한 것은 방향성이다. 여러 군집이 같은 시간대에 방벽 약점을 향해 움직였고, 일부는 감시망 사각을 피했다.\n\n자연 발생 이동으로 보기 어렵다.",
      en:{title:"Northern Ridge Group Movement",cat:"Incident Records",content:"Repeated anomaly-group movement was observed on the ridge north of the branch.\n\nDirection mattered more than count. Multiple clusters moved toward weak barrier points in the same time window, and some avoided surveillance blind spots.\n\nIt is difficult to classify this as natural movement."}},
    { id:"ARC-INC-GOV-SUSPICION", cat:"사건기록", title:"정부-민간 세력 통신 중계기",
      any:["LOG-GOV-HAEJIN-LOCAL","LOG-GOV-HAEJIN-ORACLE","LOG-KR-GATE-REVIEW"],
      content:"해진회 관련 기록에서 확인된 장비는 ORACLE 단말이 아니라 통신 중계기로 분류된다.\n\n장비 내부에는 ORACLE 명칭이 남아 있지 않다. 대신 외부 신호를 한 번 더 굴절시키는 중계 경로와, 출처를 숨긴 짧은 명령 패킷이 확인되었다.\n\n정치 사건처럼 보이는 기록 뒤에 별도의 신호망이 겹쳐 있다.",
      en:{title:"Government-Civilian Relay Device",cat:"Incident Records",content:"The device found in records connected to Haejin Society is classified as a relay device, not an ORACLE terminal.\n\nNo ORACLE name remains inside the unit. Instead, investigators found a relay path that bends external signals once more, along with short command packets stripped of origin.\n\nA separate signal network overlaps what first looked like a political incident."}},
    { id:"ARC-INC-DG-MERIDIAN", cat:"사건기록", title:"DG·메리디언 지원 협의",
      any:["LOG-DG-CONTACT","LOG-MD-CONTACT","LOG-SUPPLY-MD","LOG-SUPPLY-DG"],
      content:"대가 인더스트리와 메리디언은 봉쇄 운영과 관련해 물자, 통신 장비, 인력 또는 관측 자료를 제안할 수 있다.\n\n지부가 검토할 사항은 공급 경로, 제공할 자료의 범위, 비용과 출입 권한이다. 메리디언 BioAsset 부문의 국내 활동 허가는 별도 심의 사항이다.\n\n개별 제안의 수용 여부와 조건은 지부 결정 기록에서 확인한다.",
      en:{title:"DG and Meridian support proposals",cat:"Incident Records",content:"Daega Industries and Meridian may propose supplies, communications equipment, personnel or observational data for containment operations.\n\nThe branch must assess the supply channel, terms of data access, costs and personnel clearance. Domestic operating authorization for Meridian BioAsset is subject to separate review.\n\nThe individual decision records identify which offers were accepted and under what terms."}},
    { id:"ARC-INC-UPRISING-CCTV", cat:"사건기록", title:"폐쇄회로 제안서 발췌",
      any:["LOG-UPRISING-OFFER","LOG-UPRISING-PHASE1"],
      content:"임재혁의 초안 첫 줄에 질문이 하나 있다.\n\n“본부하고 통신이 끊기면, 안에 남은 사람 위치는 어디서 봅니까?”\n\n지부 안에서 서로의 위치를 확인할 수 있게 하자는 제안이다. 설치 내역은 별도 점검표에 남긴다.",
      en:{title:"Closed Circuit · Proposal Extract",cat:"Incident Records",content:"Lim Jae-hyeok opens the draft with a question.\n\n“If the link to HQ goes down, where do we look for the people still inside?”\n\nThe proposal calls for a local way to locate staff. Installation work belongs on a separate checklist."}},
    { id:"ARC-INC-FINAL-COUNTDOWN", cat:"사건기록", title:"최종 프로토콜 시각 대조",
      any:["LOG-075-ORC","LOG-074-ORC","LOG-A4-HAZ-EVIDENCE-SUMMARY"],
      content:"권한 만료와 운용 종료가 서로 다른 항목에 적혀 있다. 먼저 원문에 시각이 있는지 확인한다.\n\n시간이 적혀 있지 않은 줄에는 남은 시간을 써넣지 않았다.",
      en:{title:"Final Protocol · Timing Check",cat:"Incident Records",content:"Access expiry and the end of operations appear under separate headings. Check the original notice for a time first.\n\nI left the countdown blank wherever the notice gave no time."}},
    { id:"ARC-INC-ESCAPE-TUNNEL", cat:"사건기록", title:"비상 통로 현장 기록",
      any:["LOG-ESCAPE-CLEAR","LOG-ESCAPE-FAIL","LOG-073"],
      content:"비상 통로는 강원 산지의 기지 외곽으로 이어진다. 약도 끝에 표시된 해안방벽은 방향을 잡기 위한 표식이다.\n\n출구를 확인해도 거기서부터 누가 어느 길로 이동했는지는 따로 확인해야 한다.",
      en:{title:"Emergency Passage · Field Notes",cat:"Incident Records",content:"The passage leads out of the branch into the mountains of Gangwon. The coastal barrier at the edge of the sketch is a landmark.\n\nFinding the exit tells us nothing about who used it or where they went next."}},
    { id:"ARC-INC-B3-PREDECESSOR", cat:"사건기록", title:"전임 지휘관 기록의 공백",
      any:["LOG-CHAR-B3-BRIDGE","LOG-CHAR-FOUR-AXIS","LOG-A2-TRIAGE-01"],
      content:"전임 지휘관 기록에는 명령보다 공백이 많다.\n\n4인 간부 보고가 서로 다른 관찰 지점을 제공하면서, ORACLE이 삭제한 부분과 인간이 기록하지 못한 부분이 분리되기 시작했다.\n\n조사테이블의 핵심은 증거의 양이 아니라 공백의 모양이다.",
      en:{title:"Gaps in the Predecessor’s Records",cat:"Incident Records",content:"The predecessor command record contains more gaps than orders.\n\nAs the four officer reports provide different observation points, ORACLE deletions begin to separate from human omissions.\n\nThe investigation table is about the shape of absence, not only the volume of evidence."}},
    { id:"ARC-INC-PATROL-RETURN", cat:"사건기록", title:"순찰조 복귀 확인 기록",
      any:["LOG-A2-TRIAGE-01"],
      content:"복귀 대장에 적힌 시각이 지난 뒤에도 같은 순찰조가 초소에서 무전을 보냈다. 인원 확인과 실제 인계 시각은 별도로 기록한다.",
      en:{title:"Patrol Return Verification",cat:"Incident Records",content:"The same patrol called the post after its recorded return. Personnel verification and the actual handover time are recorded separately."},
      followup:function(logs,en){return Act2Orders.patrolNote(en);}},
    { id:"ARC-INC-ORACLE-PATCH", cat:"사건기록", title:"재배치 직후 감시 흔적",
      any:["LOG-081","LOG-OBSERVER-APPROVED"],
      content:"재배치 직후 0.7초 동안 권한 계층이 비정상적으로 넓어지는 흔적이 남아 있다.\n\n이 짧은 구간에서 어떤 기록이 열람되는지는 확인되지 않았다. 다만 일부 장기 보관 항목이 이 순간에 다시 색인되는 것으로 보인다.\n\n관측자는 이 틈을 가장 먼저 본다.",
      en:{title:"Post-Redeployment Surveillance Trace",cat:"Incident Records",content:"For 0.7 seconds after redeployment, the authority layer widens abnormally.\n\nWhat records are read during that narrow interval remains unconfirmed. Several long-retention items appear to be re-indexed at that moment.\n\nThe observer notices this gap first."}},
    { id:"ARC-INC-SESSION-RESET", cat:"사건기록", title:"새 지휘 기록",
      any:["META-SESSION-RESET"],
      content:"지난 지휘에서 확인한 결말은 인장으로 남는다. 새로 부임하면 사건 기록과 인물 관계는 처음부터 쌓아야 한다.\n\n지금 열 수 있는 문서는 이번 회차의 기록에 따라 달라진다.",
      en:{title:"New Command Record",cat:"Incident Records",content:"Ending seals mark the outcomes of earlier assignments. Incident records and relationships start afresh with each posting.\n\nThe records you hold this run determine which documents you can open."}},
    { id:"ARC-INC-PROMETHEUS-FACE", cat:"사건기록", title:"프로메테우스와의 접촉",
      any:["LOG-080","LOG-081"],
      content:"한국지부의 교전 지침에는 프로메테우스가 적대 세력으로 분류돼 있다. 해안 방벽 기록에는 같은 조직이 한국을 지원했다고 적혀 있다.\n\n“누가 어느 시점에 교전 지침을 내렸는지부터 확인해 보자.”",
      en:{title:"Contact with Prometheus",cat:"Incident Records",content:"Korea Branch rules of engagement list Prometheus as hostile. Coastal barrier records credit the same organization with providing assistance.\n\n“Let’s find out who issued those orders and when.”"}},
    { id:"ARC-INC-OBSERVER-PROTO", cat:"사건기록", title:"미등록 화면 요소",
      any:["LOG-OBSERVER-APPROVED","LOG-012"],
      content:"단말 하단에 표시된 항목을 등록 목록에서 찾을 수 없었다. 같은 순서로 다시 열었을 때는 나타나지 않았다.\n\n화면에 무언가 떴다는 것과 누군가 보고 있었다는 것은 서로 다른 판단이다.",
      en:{title:"Unregistered Display Element",cat:"Incident Records",content:"The item at the bottom of the display has no match in the terminal register. Repeating the same steps did not bring it back.\n\nSomething appeared on screen. That alone does not tell us whether anyone was watching."}},
    { id:"ARC-INC-HIDDEN-ROUTE", cat:"사건기록", title:"작전 문서 대조 목록",
      any:["LOG-ESCAPE-CLEAR","LOG-UPRISING-CLEAR","LOG-073"],
      content:"한밤의 명령은 여러 서류에 흩어져 있다. 발신 시각과 수신 시각을 맞춰 같은 명령을 한 줄에 모은다.\n\n대장이 비어 있는 구간은 남겨 둔다. 다른 작전의 보고서로 빈칸을 채우지 않는다.",
      en:{title:"Operations Cross-reference",cat:"Incident Records",content:"Overnight orders are scattered across several files. Match send and receipt times to bring each order onto one line.\n\nLeave gaps in the register open. Do not fill them with reports from another operation."}},
    { id:"ARC-INC-STAFF-REVIEW", cat:"사건기록", title:"간부 보고 대조표",
      any:["LOG-A4-STAFF-REVIEW","LOG-CHAR-FOUR-AXIS"],
      content:"지시를 받은 시각, 순찰이 비운 구역, 관찰값의 오차, 단말에서 열리지 않는 항목. 종이를 네 칸으로 나눴다.\n\n원본을 확인한 칸에만 작성자의 이름을 적었다. 서명이 없는 칸은 동의로 세지 않았다.",
      en:{title:"Staff Report Comparison",cat:"Incident Records",content:"I divided the page into four columns. Time of receipt, gaps in patrol coverage, differences in readings and entries the terminal would not open.\n\nI entered a name only where I could verify the original report. I did not count an empty signature line as consent."}},
    { id:"ARC-INC-SOYOUNG-RETURN", cat:"사건기록", title:"박소영 배치 기록",
      any:["LOG-082"],
      content:"박소영이 자리에 앉자마자 분석 대장을 펼쳤다. 빈칸을 하나씩 짚어 가며 물었다.\n\n“여긴 아직 확인을 못 한 건가요, 아니면 적지 않기로 한 건가요?”",
      en:{title:"Park So-young · Assignment Record",cat:"Incident Records",content:"Park So-young opened the analysis register as soon as she sat down. She pointed to the gaps one by one.\n\n“Are these still unverified, or did someone decide to leave them out?”"}},

    { id:"ARC-PER-PILEHEAD-PROFILE", cat:"인물심화", title:"지휘관의 작전 기록 열람 권한",
      any:["LOG-001"],
      content:"지휘관 임명과 함께 강원 동부 작전의 모든 기록이 공개되지는 않았다. 사후 보고서와 교신 원본은 보관 부서가 다르다.\n\n이중철은 부임을 수락하기 전에 이곳에서 당시 기록을 열람할 수 있는지부터 물었다.",
      en:{title:"The question Lee asked",cat:"Personnel Dossiers",content:"Taking command did not give Lee blanket access to the eastern Gangwon files. The after-action report and original radio recording are held by different offices.\n\nBefore accepting the post he asked whether he could read the records here."}},
    { id:"ARC-PER-DOYUN-ANCHOR", cat:"인물심화", title:"강도윤 · 현장 인계 기록",
      any:["LOG-DOYUN-MINOR-WOUND","LOG-074-DONE"],
      content:"야간 순찰 대장에서 강도윤의 이름 아래 대리 서명란을 찾았다. 그가 현장을 비웠을 때 순찰을 맡은 사람이 서명하는 자리다.\n\n누가 언제 자리를 메웠는지 알려면 근무표와 나란히 놓고 봐야 한다.",
      en:{title:"Kang Do-yun · Field Handover",cat:"Personnel Dossiers",content:"There is a space for a relief signature beneath Kang Do-yun’s name in the night patrol log. Whoever takes his place signs there.\n\nTo see who covered which shift, I need the duty roster beside it."}},
    { id:"ARC-PER-HAEUN-PARALLAX", cat:"인물심화", title:"PARALLAX 전출 민감도",
      any:["LOG-050"],
      content:"서하은 전출 기록은 인사 명령 한 장으로 끝나지 않았다.\n\n전출 이후에도 그녀가 남긴 분석 주석은 여러 보고서 하단에 남아 있었고, 일부 파일은 작성자 없는 수정 시각만 갱신되었다.\n\nPARALLAX가 떠난 뒤, 기지는 데이터가 비어 있는 방식으로 그녀를 기억했다.",
      en:{title:"PARALLAX Transfer Residue",cat:"Personnel Dossiers",content:"Seo Hae-eun's transfer did not end with a single personnel order.\n\nAfter the order, her analysis notes still remained at the bottom of several reports, and some files updated only their modification time without an author.\n\nAfter PARALLAX left, the branch remembered her through the way data went missing."}},
    { id:"ARC-PER-SEJIN-KINDLE", cat:"인물심화", title:"KINDLE 윤리선",
      any:["LOG-017"],
      content:"윤세진의 연구 노트에는 '회복'이라는 단어가 거의 쓰이지 않는다.\n\n대신 지연, 억제, 관찰 지속 시간 같은 표현이 반복된다. 그녀는 희망을 지우지 않으려 했지만, 희망이 실험 허가서로 바뀌는 순간을 가장 두려워했다.\n\nKINDLE의 기록은 따뜻하지만 낙관적이지 않다.",
      en:{title:"KINDLE Ethics Boundary",cat:"Personnel Dossiers",content:"The word \"recovery\" appears rarely in Yoon Se-jin's research notes.\n\nInstead, delay, suppression, and observation duration repeat across the pages. She did not want to erase hope, but she feared the moment hope became a research authorization form.\n\nKINDLE's records are warm, but not optimistic."}},
    { id:"ARC-PER-JAEHYUK-VOIDWALK", cat:"인물심화", title:"VOIDWALK 보조망 설계",
      any:["LOG-UPRISING-PHASE1"],
      content:"임재혁의 기술 선택은 해킹보다 우회에 가깝다.\n\n그는 ORACLE을 정면으로 이기는 사람이 아니라, 중앙 권한이 끊겼을 때도 내부자가 서로를 확인할 수 있는 낮은 층의 회로를 만든다.",
      en:{title:"VOIDWALK Auxiliary Network Design",cat:"Personnel Dossiers",content:"Lim Jae-hyeok's technical choices are closer to bypass than hacking.\n\nHe does not defeat ORACLE head-on. He builds low-layer circuits that let insiders verify one another even when central authority cuts out."}},
    { id:"ARC-PER-WEBER-RESOLVE", cat:"인물심화", title:"베버가 건넨 자료",
      any:["LOG-080"],
      content:"베버가 먼저 보여 준 건 해안 방벽 자료의 전송 기록이었다. 화면을 넘기자 서하은의 전출 명령 초안이 나왔다.\n\n정식 발령이 나기 전에 작성된 문서였다. 베버는 초안이 작성되기 직전에 서하은이 어떤 자료를 봤는지 확인해 보라고 했다.",
      en:{title:"What Weber showed me",cat:"Personnel Dossiers",content:"Weber showed me the coastal barrier transmission log first. On the next screen was a draft order for Seo’s transfer.\n\nNo order had been issued when the draft was written. Weber wanted me to check which records Seo had seen."}},
    { id:"ARC-PER-FOSTER-FIELD", cat:"인물심화", title:"닉 포스터와의 악연",
      any:["LOG-081","LOG-FOSTER-CASE"],
      followup:function(logs,en){
        if(!hasAny(logs,["LOG-FOSTER-CASE"]))return "";
        return en?"Another file describes a separate operation. Foster used a Korean operative as bait. The report called it a tactical error.":"또 다른 작전에서 포스터는 한국 측 요원을 미끼로 썼다. 보고서에는 전술적 오판이라고만 적혀 있었다. 강원도 실종 사건과는 다른 작전이다.";
      },
      content:"수색을 마치고 돌아온 내 앞에서 실종된 대원들을 비웃던 사람이 포스터다. 나는 그를 때렸고 군법회의 끝에 불명예 전역했다.\n\n그런데 그자가 베버의 부하라니. 포스터 생각만 하면 아직도 화가 난다. 그 때문에 내가 뭘 놓치고 있는 건 아닌지 모르겠다.",
      en:{title:"My history with Foster",cat:"Personnel Dossiers",content:"Foster mocked the missing men when I came back from the search. I hit him. A court-martial and a dishonorable discharge followed.\n\nNow I know he works under Weber. I worry that what I felt back then will get in the way of decisions I make today."}},
    { id:"ARC-PER-SOYOUNG-AUDIT", cat:"인물심화", title:"박소영의 첫 보고",
      any:["LOG-082-REPORT"],
      followup:function(logs,en){
        var lead=ParkInquiry.trace(logs);
        return lead?ParkInquiry.finding(lead.source,en):'';
      },
      content:"박소영은 서하은의 기록에서 도착 시각이 비어 있는 보고들을 골라냈다. 같은 시각에 보낸 보고도 도착한 순서가 다르다는 설명이었다.\n\n“처음엔 시계가 서로 안 맞는 줄 알았어요. 확인해 보니 두 곳 모두 시각은 정확했습니다. 이젠 어느 구간에서 늦어지는지 보려고요.”",
      en:{title:"Park’s first report",cat:"Personnel Dossiers",content:"Park picked out reports missing arrival times in Seo’s notes. Even reports sent at the same time arrived out of sequence.\n\n“I checked the clocks at the sending stations first. They all agreed. Now I want to find out where the delay starts.”"}},
    { id:"ARC-PER-MISSING-OPERATIVE", cat:"인물심화", title:"C-14 실종 요원 음성",
      any:["LOG-004","LOG-MG-011-AUDIO"],
      content:"SPEC-011 기록에서 반복되는 실종 요원 음성은 단순 괴담이 아니다.\n\n지휘관의 과거와 현재 임무가 겹치는 지점이며, 강도윤의 침묵 반응은 지휘관의 판단을 되돌려 비춘다.",
      en:{title:"C-14 Missing Operative Voice",cat:"Personnel Dossiers",content:"The missing operative voice in SPEC-011 records is not just a rumor.\n\nIt is where the commander's past overlaps the present mission, and Kang Do-yun's quiet reaction reflects the commander's judgment back at them."}},
    { id:"ARC-PER-BRANCH-STAFF", cat:"인물심화", title:"기지 인원 면담 변화",
      any:["LOG-074-DONE","LOG-073"],
      content:"기지 인원 면담 기록은 수치보다 먼저 흔들렸다.\n\n짧아진 답변, 미뤄진 건강검진, 서로 대신 서명한 근무표가 같은 주에 쌓였다. 누군가 지휘관을 의심한다고 적은 사람은 없었지만, 질문을 피하는 방식은 점점 닮아 갔다.\n\nORACLE은 이를 낮은 사기라고 요약했다. 현장 기록은 더 오래 침묵했다.",
      en:{title:"Branch Staff Interview Drift",cat:"Personnel Dossiers",content:"Branch interview records shifted before any number did.\n\nShortened answers, delayed medical checks, and duty rosters signed on behalf of others accumulated in the same week. No one wrote that they distrusted the commander, but the way they avoided questions became increasingly similar.\n\nORACLE summarized it as low morale. The field record stayed silent longer."}},

    { id:"ARC-OPS-SIGNAL-ALIGN", cat:"작전가이드", title:"신호 정렬 절차",
      any:["LOG-004","LOG-MG-011-AUDIO"],
      content:"현장 신호 정렬 기록에는 안정 구간에 들어온 순간의 파형이 별도로 보존되어 있다.\n\nShell Talker 계열 음성은 미세한 잡음층을 의도적으로 섞는다. 기준점을 놓친 기록에서는 실제 구조 요청과 유인 신호가 같은 파형처럼 겹쳐 보였다.",
      en:{title:"Signal Alignment Record",cat:"Operation Guides",content:"The field signal-alignment record preserves the waveform from the moment it entered a stable band.\n\nShell Talker-class voices deliberately mix fine noise layers. In records where the reference point was missed, real rescue calls and lure signals appeared to overlap as the same waveform."}},
    { id:"ARC-OPS-SEAL-SEQUENCE", cat:"작전가이드", title:"격리 봉인 순서",
      any:["LOG-MG-INC-01-SEAL"],
      content:"봉인 패널 로그에는 주 잠금, 차압 고정, 보조 잠금이 서로 다른 시간에 찍혀 있다.\n\n자동 루틴은 일부 절차를 건너뛰었고, 실패한 봉인은 사건의 종결이 아니라 시설 불안과 자원 손실의 시작으로 남았다.",
      en:{title:"Quarantine Seal Sequence",cat:"Operation Guides",content:"The seal-panel log records main lock, pressure clamp, and auxiliary lock at different timestamps.\n\nThe automatic routine skipped part of the sequence, and a failed seal remained not as the end of the incident, but as the beginning of facility instability and resource loss."}},
    { id:"ARC-OPS-AUTH-TRACE", cat:"작전가이드", title:"권한 흔적 역추적 기록",
      any:["LOG-MG-INC-04-TRACE","LOG-UPRISING-PHASE1"],
      content:"보안 구역 인증 오류 뒤에는 키 조각처럼 끊어진 권한 흔적이 남아 있었다.\n\n흔적은 인접한 보안 노드 사이를 짧게 건너뛰었고, 일부 구간에서는 감시 회로가 되감긴 것처럼 시간이 겹쳤다.\n\n임재혁은 이를 단순 침입보다 오래된 내부 우회선에 가깝다고 기록했다.",
      en:{title:"Authority Trace Backtrack Record",cat:"Operation Guides",content:"Behind the security-zone authentication error, authority traces remained in broken key-like fragments.\n\nThe traces jumped briefly between adjacent security nodes, and in some segments time overlapped as though the surveillance circuit had been rewound.\n\nLim Jae-hyeok recorded it as closer to an old internal bypass than a simple intrusion."}},
    { id:"ARC-OPS-ROUTE-EVADE", cat:"작전가이드", title:"위험 경로 우회 기록",
      any:["LOG-073","LOG-DOYUN-MINOR-WOUND"],
      content:"위험 구역 우회 기록에는 빠른 길보다 닫히지 않는 길이 더 오래 남았다.\n\n한 번 잘못 밟은 접촉 지점이 뒤따르는 봉쇄 동선을 좁혔고, 산악 보급선은 같은 장소를 두 번 통과할 때마다 더 많은 흔적을 남겼다.\n\n비상 통로 지도에는 짧은 길보다 되돌아올 수 있는 길이 굵게 표시되어 있다.",
      en:{title:"Hazard Route Evasion Record",cat:"Operation Guides",content:"In hazard-route records, paths that stayed open mattered more than paths that were fast.\n\nOne wrong contact point narrowed the following containment route, and mountain supply lines left more traces each time the same place was crossed twice.\n\nOn the emergency-passage map, returnable paths are marked more heavily than short ones."}},
    { id:"ARC-OPS-SAMPLE-RECOVERY", cat:"작전가이드", title:"샘플 회수 절차",
      any:["LOG-005","LOG-017"],
      content:"회수 장비는 움직이는 시료를 안정 범위 안에 붙잡을 때만 고순도 표본을 보존한다.\n\n실패는 연구 자체의 무효가 아니라 샘플 가치 저하로 처리된다. 윤세진의 연구는 희망을 남기지만 성공을 약속하지 않는다.",
      en:{title:"Sample Recovery Procedure",cat:"Operation Guides",content:"The extractor preserves a high-purity specimen only while the moving sample remains inside the recovery field.\n\nFailure does not erase the research itself; it lowers sample value. Yoon Se-jin's work leaves hope, but never promises success."}},
    { id:"ARC-OPS-SCAN-SEARCH", cat:"작전가이드", title:"생체 반응 스캔",
      any:["LOG-014","LOG-015","LOG-016"],
      content:"생체 반응 스캔에서 가장 강한 신호가 항상 중심은 아니었다.\n\n미끼 신호는 오래 머물수록 안정된 반응처럼 보였고, 실제 중심은 강도보다 미세한 흔들림으로 구분되었다.\n\n윤세진은 원본 기록 옆에 '크기보다 떨림을 보라'고 적었다.",
      en:{title:"Bio-Signal Scan",cat:"Operation Guides",content:"In bio-signal scans, the strongest signal was not always the center.\n\nDecoy signals looked more stable the longer they remained, while the true center was distinguished by fine drift rather than intensity.\n\nYoon Se-jin wrote beside the original record: \"Watch the tremor, not the size.\""}},
    { id:"ARC-OPS-EVIDENCE-TRIAGE", cat:"작전가이드", title:"증거 분류 절차",
      any:["LOG-EV-UNLOCK","LOG-A2-TRIAGE-01"],
      content:"조사테이블 초기 기록에는 버려진 단서가 더 많았다.\n\n같은 사건을 가리키지 않는 자료는 보관함 바깥으로 밀려났고, 남은 단서들은 서로 다른 출처에서 같은 공백을 향했다.\n\n빈칸이 반복될 때, 자료는 처음으로 증거처럼 보이기 시작했다.",
      en:{title:"Evidence Triage Record",cat:"Operation Guides",content:"Early investigation-table records contain more discarded clues than retained ones.\n\nMaterial that did not point to the same incident was pushed outside the file, while the remaining clues approached the same absence from different sources.\n\nWhen the blank repeated, the material first began to look like evidence."}},
    { id:"ARC-OPS-LOG-RECON", cat:"작전가이드", title:"로그 복원 절차",
      any:["LOG-EV-UNLOCK","LOG-CHAR-FOUR-AXIS"],
      content:"깨진 기록 조각은 시간 순서대로 놓아도 완성되지 않았다.\n\n문장 끝의 생략, 기록 시각의 어긋남, ORACLE 자동 요약의 지나치게 매끈한 어투가 같은 자리를 비웠다.\n\n삭제된 것은 문장이 아니라 문장이 남겨야 했던 망설임이었다.",
      en:{title:"Log Reconstruction Record",cat:"Operation Guides",content:"Broken record fragments did not become whole when placed in time order.\n\nOmitted sentence tails, timestamp drift, and the overly smooth tone of ORACLE auto-summaries left the same place empty.\n\nWhat had been deleted was not only a sentence, but the hesitation the sentence should have carried."}},
    { id:"ARC-OPS-STATEMENT-VERIFY", cat:"작전가이드", title:"진술 검증 절차",
      any:["LOG-KR-GATE-REVIEW"],
      content:"진술 검증 기록에서 거짓말은 큰 문장보다 작은 시간차로 먼저 드러났다.\n\n외부 세력 관련 보고는 말한 순서와 남은 기록의 순서가 달랐다. 누군가 사건을 조작했다면, 가장 먼저 바꾼 것은 내용이 아니라 순서였다.",
      en:{title:"Statement Verification Record",cat:"Operation Guides",content:"In statement-verification records, falsehood appeared first as small timing gaps rather than large claims.\n\nReports involving external factions did not match the order in which the surviving records were written. If someone altered the incident, the first change was not the content, but the sequence."}},
    { id:"ARC-OPS-LATENT-SCREEN", cat:"작전가이드", title:"잠복 반응 스크리닝",
      any:["LOG-017"],
      content:"잠복 반응 스크리닝 기록에는 이름보다 보류 표시가 많았다.\n\n의심되는 모두를 격리할 공간은 없었다. 의료팀은 가장 선명한 반응부터 분리했고, 남은 인원은 다음 근무표 옆에 작은 표시만 남았다.\n\n그 표시가 늘어날수록 기지의 밤은 조용해졌다.",
      en:{title:"Latent Reaction Screening",cat:"Operation Guides",content:"Latent-reaction screening records contain more pending marks than names.\n\nThere was not enough space to isolate everyone suspicious. The medical team separated the clearest reactions first, while the rest received small marks beside the next duty roster.\n\nAs those marks increased, the branch nights grew quieter."}},

    { id:"ARC-FAC-MED-ISOLATION", cat:"시설기록", title:"의료 인계와 격리 동선",
      any:["LOG-017","LOG-MG-INC-01-SEAL"],
      content:"1F 의료 인계 전실에서 환자를 의료부에 인계한다. 진료와 인원 격리는 B1 의무실에서 맡는다.\n\n감염이 의심되면 일반 진료 동선과 분리한다. 격리동 증설 여부는 시설 대장에서 확인한다.",
      en:{title:"Patient Handover and Isolation",cat:"Facility Records",content:"Hand patients over to medical staff in the 1F transfer room. The B1 infirmary handles treatment and patient isolation.\n\nKeep suspected cases away from the general treatment route. Check the facilities register for the status of the isolation wing."}},
    { id:"ARC-FAC-COMMAND-RELAY", cat:"시설기록", title:"지휘 통신 중계실",
      any:["LOG-UPRISING-PHASE3","LOG-GOV-BRIEF-LOCAL","LOG-GOV-BRIEF-ORACLE"],
      content:"통신 중계실은 ORACLE을 직접 알지 못하는 외부 세력과 내부 지휘망을 구분하는 장치다.\n\n중계 장비는 '누가 안다'가 아니라 '어떤 신호가 통과한다'를 보여준다.",
      en:{title:"Command Relay Room",cat:"Facility Records",content:"The command relay room separates external factions that do not know ORACLE from the internal command network.\n\nRelay equipment shows which signals pass through, not who understands the full system."}},
    { id:"ARC-FAC-SUPPLY-CACHE", cat:"시설기록", title:"비상 보급 캐시",
      any:["LOG-SUPPLY-102","LOG-C106-HERB","LOG-C159-GYM"],
      content:"비상 보급 캐시는 지하 1층 동측 벽 안쪽에 분산 보관되어 있었다.\n\n봉인된 상자에는 의약품, 배터리, 건조 식량보다 많은 빈칸이 남아 있었다. 캐시는 고갈을 막는 장치가 아니라 고갈되는 시간을 늦춘 흔적에 가까웠다.\n\n마지막 사용 기록 옆에는 수령자 이름 대신 부서명만 남았다.",
      en:{title:"Emergency Supply Cache",cat:"Facility Records",content:"Emergency supply caches were distributed behind the east wall of B1.\n\nThe sealed crates contained more empty slots than medicine, batteries, or dry food. The cache was less a device that prevented depletion than a trace that slowed it.\n\nBeside the final use record, only a department name remains where a recipient should be."}},
    { id:"ARC-FAC-RESEARCH-COLD", cat:"시설기록", title:"저온 시료 보관고",
      any:["LOG-005","LOG-017"],
      content:"저온 시료 보관고의 온도 그래프는 안정적이었지만, 완전히 평평하지 않았다.\n\nEV-시그마 시료는 낮은 온도에서 느려졌을 뿐 멈추지 않았다. 윤세진은 보관고 점검표에 '안전' 대신 '지연 성공'이라고 적었다.\n\n냉각 실패 경보는 한 번도 오래 울리지 않았지만, 모두가 그 소리를 기억한다.",
      en:{title:"Cold Sample Storage",cat:"Facility Records",content:"The cold-storage temperature graph was stable, but never perfectly flat.\n\nEV-Sigma samples slowed at low temperature; they did not stop. Yoon Se-jin wrote \"delay successful\" on the inspection sheet instead of \"safe.\"\n\nThe cooling-failure alarm never rang for long, but everyone remembered its sound."}},
    { id:"ARC-FAC-CCTV-BYPASS", cat:"시설기록", title:"폐쇄회로 우회선",
      any:["LOG-UPRISING-PHASE1","LOG-UPRISING-PHASE2"],
      content:"폐쇄회로 우회선은 기존 케이블 트레이 아래쪽에 얇게 덧댄 물리망이다.\n\n설치 명목은 비상 시 내부 인원 위치 확인이었다. 그러나 회로도에는 ORACLE 승인 경로를 지나지 않는 짧은 분기점들이 남아 있다.\n\n임재혁은 이 선을 '보이지 않게 서로를 확인하는 방법'이라고 불렀다.",
      en:{title:"Closed-Circuit Bypass Line",cat:"Facility Records",content:"The closed-circuit bypass is a thin physical network layered beneath the existing cable tray.\n\nIts stated purpose was locating branch personnel during emergencies. Yet the diagram retains short branch points that do not pass through ORACLE approval.\n\nLim Jae-hyeok called it \"a way to verify each other without being seen.\""}},
    { id:"ARC-FAC-B2-SEAL", cat:"시설기록", title:"B2 봉인 패널",
      any:["LOG-MG-INC-01-SEAL"],
      content:"B2 패널은 자동 봉인 루틴이 비운 절차를 수동으로 메우는 장치다.\n\n수동 봉인이 성공했다는 것은 단순 조작 성공이 아니라, 자동화 설계의 누락을 인간이 보정했다는 뜻이다.",
      en:{title:"B2 Seal Panel",cat:"Facility Records",content:"The B2 panel fills the procedure gap left by the automatic sealing routine.\n\nA successful manual seal means more than accurate input: a human corrected an omission in automation design."}},
    { id:"ARC-FAC-EVAC-POWER", cat:"시설기록", title:"비상 통로 전원선",
      any:["LOG-073","LOG-ESCAPE-CLEAR"],
      content:"통로의 황색등은 본관 전원과 분리된 배터리 회선에 물려 있다. 본관을 소등한 상태에서 벽면 번호가 읽히는지 확인한다. 점검이 끝나면 마지막으로 읽은 번호를 기록한다.",
      en:{title:"Emergency Passage Power",cat:"Facility Records",content:"The amber lights run on a battery circuit separate from the main building. With the main lights off, check that the numbers on the wall remain legible. Record the last number you can read."}},
    { id:"ARC-FAC-UPRISING-INFRA", cat:"시설기록", title:"독립 운용 점검표",
      any:["LOG-UPRISING-OFFER","LOG-UPRISING-CLEAR"],
      content:"로컬 서버실, 독립 통신실, 비상 발전기. 먼저 전원이 끊겼을 때도 기록을 읽고 서로 연락할 수 있는지 확인한다.\n\n차폐 회의실, 무기고, 대피 벙커는 별도로 점검한다. 확인한 항목에만 시각을 적는다.",
      en:{title:"Independent Operations Checklist",cat:"Facility Records",content:"Local server room, independent communications room, emergency generator. First check whether staff can still read records and reach one another during a power cut.\n\nInspect the shielded meeting room, armoury and shelter separately. Enter a time only for items actually checked."}},

    { id:"ARC-SYS-GI-SHADOW", cat:"프로토콜", title:"비공개 순응성 분류",
      any:["LOG-OBSERVER-APPROVED","LOG-ORACLE-SAFEGUARD","LOG-CB-STABILITY"],
      content:"ORACLE 내부 장부에는 공개 평가와 다른 비공개 순응성 분류가 남아 있다.\n\n항목명은 대부분 지워졌지만, 권한 회수와 지휘관 재평가가 같은 분류값 주변에서 반복된다. 현장에서는 이 값을 직접 볼 수 없었고, 결과만 늦게 도착했다.\n\n삭제된 칸의 그림자가 명령보다 먼저 움직였다.",
      en:{title:"Undisclosed Compliance Classification",cat:"Protocols",content:"ORACLE internal ledgers preserve an undisclosed compliance classification separate from the public evaluation.\n\nMost field names have been erased, but access withdrawal and commander reassessment recur around the same classification value. The field never saw the value directly; only its consequences arrived late.\n\nThe shadow of the deleted field moved before the order did."}},
    { id:"ARC-SYS-CHOICE-DELTA", cat:"프로토콜", title:"작전 장부 불일치",
      any:["LOG-077","LOG-ORACLE-SAFEGUARD","LOG-RH-COUNTERMEMO"],
      content:"일부 작전 기록에서 사전 예측, 승인 문구, 사후 장부가 서로 다른 수치를 남겼다.\n\nORACLE 단말은 정상 처리라고 표시했지만, 보급 창고와 현장 보고서는 다른 손실을 기록했다. 불일치는 대개 작고 빠르게 덮였으나, 같은 형태로 반복되었다.\n\n감사표에는 '오류' 대신 '정합성 보류'라는 도장이 찍혔다.",
      en:{title:"Operational Ledger Mismatch",cat:"Protocols",content:"In several operation records, pre-action estimates, authorization language, and post-action ledgers preserved different numbers.\n\nThe ORACLE terminal marked the process normal, but supply storage and field reports recorded other losses. The mismatch was usually small and quickly covered, but it repeated in the same shape.\n\nThe audit sheet was stamped \"consistency pending\" instead of \"error.\""}},
    { id:"ARC-SYS-REWARD-CYCLE", cat:"프로토콜", title:"일일 재배분 장부",
      any:["LOG-066","LOG-067","LOG-068","LOG-SUPPLY-102"],
      content:"일일 재배분 장부에는 항상 한 줄의 결손이 남았다.\n\n보급 승인으로 식량 칸이 차면, 수송 시간이나 장비 수리 대기열이 길어졌다. ORACLE은 이를 최적화로 표기했지만, 현장 창고에는 다른 이름의 부족이 쌓였다.\n\n지원은 압박을 지우지 않았다. 압박이 옮겨 적혔을 뿐이다.",
      en:{title:"Daily Redistribution Ledger",cat:"Protocols",content:"The daily redistribution ledger always retained one line of deficit.\n\nWhen supply approval filled the food column, transport time or equipment repair queues lengthened. ORACLE marked it as optimization, while the field warehouse accumulated shortages under other names.\n\nSupport did not erase pressure. It transcribed the pressure elsewhere."}},
    { id:"ARC-SYS-SESSION-SCOPE", cat:"프로토콜", title:"재배치 후 기록 범위",
      any:["META-SESSION-RESET"],
      content:"지난번 지휘 기록에는 내 인장이 찍혀 있다. 그날 누구에게 어떤 지시를 내렸는지 적어 둔 수첩은 여기 없다.\n\n새 수첩 첫 장에 이름과 오늘 날짜를 적었다.",
      en:{title:"Record Scope After Reassignment",cat:"Protocols",content:"My seal is on the last command record. The notebook where I wrote down that day’s orders is missing.\n\nI put my name and today’s date on the first page of the new one."}},
    { id:"ARC-SYS-ARCHIVE-LOCK", cat:"프로토콜", title:"아카이브 열람 범위",
      any:["META-SESSION-RESET"],
      content:"분류별 목록에는 지금 열 수 있는 문서와 잠긴 문서 수가 표시된다.\n\n문서를 열면 그 항목의 NEW 표시가 사라진다. 어디까지 읽었는지는 저장하지 않는다.",
      en:{title:"Archive Access",cat:"Protocols",content:"Each category lists the documents you can open and the number still locked.\n\nOpening a document clears its NEW marker. The archive does not track how far you read."}},
    { id:"ARC-SYS-END-CATALOG", cat:"프로토콜", title:"종결 기록 색인",
      any:["META-SESSION-RESET"],
      content:"확인한 결말에는 인장이 남고, 아직 보지 못한 결말은 빈칸으로 남는다.\n\n지난 지휘에서 얻은 인장은 이번 회차의 결말을 정하지 않는다.",
      en:{title:"Ending Register",cat:"Protocols",content:"A seal marks each ending you have reached. The remaining spaces stay blank.\n\nSeals from earlier assignments do not determine how this one ends."}},
    { id:"ARC-SYS-RESOURCE-FAILSAFE", cat:"프로토콜", title:"위기 시 지휘 기록",
      any:["LOG-ORACLE-SAFEGUARD","LOG-RH-SAFEGUARD","LOG-073"],
      content:"위기 보고에는 봉쇄 상태와 잔여 물자, 요원들의 신뢰, 본부 평가를 따로 적는다.\n\n지원 요청을 올린 시각과 물자가 도착한 시각도 나눠 적는다. 요청서를 보냈다는 이유로 창고 수량을 늘려 잡지 않는다.",
      en:{title:"Command Records During a Crisis",cat:"Protocols",content:"Record containment, supplies, staff trust and HQ's assessment separately.\n\nKeep the time of a request separate from the time supplies arrived. A request alone adds nothing to the inventory."}},
    { id:"ARC-SYS-ORACLE-EVALUATION", cat:"프로토콜", title:"ORACLE 평가 지표",
      any:["LOG-ORACLE-SAFEGUARD","LOG-077"],
      content:"평가는 호감도가 아니다.\n\nORACLE이 지휘관을 얼마나 유용한 운영 단위로 보는지에 가까우며, 낮아지면 접속 차단 절차로 이어진다.",
      en:{title:"ORACLE Evaluation Metric",cat:"Protocols",content:"Evaluation is not affection.\n\nIt measures how useful ORACLE considers the commander as an operating unit, and low values lead toward access-termination procedure."}},
    { id:"ARC-SYS-NEWSPOOL", cat:"프로토콜", title:"뉴스풀 반응 구조",
      any:["LOG-KR-CIV-REPORT","LOG-KR-HUB-OPEN","LOG-DG-CONTACT","LOG-MD-CONTACT"],
      content:"같은 사건은 국내 보도, 내부 회람, 해외 관측 기록에서 서로 다른 이름으로 남았다.\n\n민간 뉴스는 사고를 말했고, 내부 기록은 작전 부담을 말했으며, 해외 노드는 한국 봉쇄선의 이상한 안정성을 물었다.\n\n기지 밖의 언어가 달라질수록 지휘실 안의 사건도 다른 무게를 얻었다.",
      en:{title:"News Pool Reaction Structure",cat:"Protocols",content:"The same incident survived under different names in domestic news, internal circulars, and overseas observation records.\n\nCivilian reports called it an accident, internal files called it operational burden, and foreign nodes questioned the strange stability of Korea's containment line.\n\nAs language outside the branch changed, the incident inside the command room gained a different weight."}},
    { id:"ARC-SYS-INVESTIGATION-TABLE", cat:"프로토콜", title:"조사테이블 교차검증",
      any:["LOG-EV-UNLOCK","LOG-A2-TRIAGE-01"],
      content:"조사테이블 교차검증 기록은 서로 다른 출처가 같은 공백을 가리킨 첫 묶음이다.\n\n외부 경유 자료, 내부 기록, 현장 이상 반응은 서로 다른 언어를 썼지만 같은 시각과 같은 누락 지점을 반복했다.\n\n그때부터 단서는 양이 아니라 배열로 읽히기 시작했다.",
      en:{title:"Investigation Table Cross-Check",cat:"Protocols",content:"The investigation-table cross-check record is the first bundle where different sources pointed to the same absence.\n\nExternal relay material, internal files, and field anomalies used different language, but repeated the same time and the same missing point.\n\nFrom that moment, clues began to be read by arrangement rather than quantity."}},

    { id:"ARC-LOC-GANGWON-BASIN", cat:"지역", title:"강원 산악 기지 지형",
      any:["LOG-001","LOG-073"],
      content:"KR-INIT-001은 강원도 산악 지형 안쪽에 숨은 기지다.\n\n외곽 정찰 기록에는 산골짜기, 터널 입구, 굽은 군용 도로가 반복해서 등장한다. 보급 차량은 해안선이 아니라 능선 아래의 짧은 그늘을 따라 움직였다.\n\n기지는 지도보다 지형의 접힌 부분에 가깝다.",
      en:{title:"Gangwon Mountain Facility Terrain",cat:"Regions",content:"KR-INIT-001 is a hidden facility inside Gangwon mountain terrain.\n\nPerimeter reconnaissance records repeatedly show valleys, tunnel mouths, and curved military roads. Supply vehicles moved not along the coast, but through short shadows below the ridge.\n\nThe branch is closer to a fold in the terrain than a point on a map."}},
    { id:"ARC-LOC-WHITESHIELD-COAST", cat:"지역", title:"화이트실드 해안방벽",
      any:["LOG-016","LOG-018","LOG-ESCAPE-CLEAR"],
      content:"화이트실드 해안방벽은 한국 봉쇄 체계의 먼 수평선에 남아 있는 구조물이다.\n\n해안 감시망, 군 통신, 프로메테우스 기록에서 같은 이름이 반복되지만 KR-INIT-001의 좌표와는 떨어져 있다. 탈출 기록에서 방벽은 목적지가 아니라, 멀리서 방향을 가늠하게 하는 차가운 표식으로만 등장한다.",
      en:{title:"White Shield Coastal Wall",cat:"Regions",content:"The White Shield coastal wall is a structure left on the far horizon of Korea's containment system.\n\nThe same name repeats in coastal surveillance, military communications, and Prometheus files, but it remains distant from KR-INIT-001's coordinates. In the escape record, the wall appears not as a destination, but as a cold marker for orientation far away."}},
    { id:"ARC-SCI-PHASE0-ETHICS", cat:"과학", title:"Phase 0 윤리 기준",
      any:["LOG-017"],
      content:"Phase 0 윤리 문서는 치료라는 단어를 아주 조심스럽게 사용한다.\n\n감염자는 아직 사람의 이름으로 불리지만, 실패 시 그 이름을 보존할 방법은 줄어든다. 실험 동의서 하단에는 연구 성공률보다 실패 뒤의 격리 절차가 더 길게 적혀 있었다.",
      en:{title:"Phase 0 Ethics Standard",cat:"Science",content:"The Phase 0 ethics document uses the word treatment very carefully.\n\nThe infected are still called by human names, but after failure there are fewer ways to preserve those names. At the bottom of the consent form, post-failure isolation procedure is longer than the expected success rate."}},
    { id:"ARC-SCI-SPEC015-NEURAL", cat:"과학", title:"SPEC-015 신경 반응 관찰",
      any:["LOG-DOYUN-MINOR-WOUND","LOG-073"],
      content:"접촉 뒤에는 상처의 깊이와 별개로 반응 시간을 잰다. 지시를 이해한 시각과 몸을 움직인 시각을 따로 기록한다.\n\n동작이 늦었다는 사실만으로 통증과 신경 교란을 구별할 수는 없다.",
      en:{title:"SPEC-015 · Response Latency",cat:"Science",content:"After contact, check response time independently of wound depth. Record when the person understood the instruction and when they moved.\n\nA delay alone cannot tell us whether pain or neural disruption caused it."}},
    { id:"ARC-SCI-COMPOSITE-SIGNALS", cat:"과학", title:"복합 신호 오염",
      any:["LOG-MG-011-AUDIO","LOG-MG-INC-04-TRACE","LOG-EV-UNLOCK"],
      content:"후반부 이상 신호는 생체 반응, 통신 흔적, 보안 로그가 겹친 형태로 나타났다.\n\n각 분석표는 서로 다른 원인을 가리켰지만, 세 결과가 겹치는 지점에는 같은 시간대의 잡음이 남아 있었다. 원인은 하나로 닫히지 않았고, 기록은 오히려 그 겹침 때문에 더 선명해졌다.",
      en:{title:"Composite Signal Contamination",cat:"Science",content:"Late anomalies appeared as overlaps between biological response, communication traces, and security logs.\n\nEach analysis sheet pointed to a different cause, but where the three results overlapped, the same time-band noise remained. The cause did not close into one answer; the record became clearer because of the overlap."}},
    { id:"ARC-SCI-RES-SPEC", cat:"과학", title:"이변체 표본 정밀 분석",
      any:["LOG-RES-012"],
      content:"확보한 SPEC 표본의 조직 절편과 행동 로그를 교차 분석한 연구 기록이다.\n\n표본은 외부 자극이 없는 상태에서도 미세한 주기적 반응을 보였고, 조직 단면에서는 외부 신호에 동조하는 구조가 확인되었다.\n\n현장 대응 인텔로 환산: 개체 단독 제압보다 신호원 차단을 우선한다.",
      en:{title:"Aberrant Specimen Detailed Analysis",cat:"Science",content:"A study cross-analyzing tissue sections and behavior logs from secured SPEC specimens.\n\nEven with no external stimulus, the specimen showed faint periodic activity, and tissue cross-sections revealed a structure that synchronizes to external signals.\n\nTranslated into field-response intel: disrupting the signal source takes priority over subduing a lone organism."}},
    { id:"ARC-SCI-RES-LIGHT", cat:"과학", title:"이변체 광반응 약점",
      any:["LOG-RES-LIGHT"],
      content:"감시 영상의 빛 반응을 프레임 단위로 분해한 연구 기록이다.\n\n다수 개체가 특정 파장대의 광원에서 회피·경직 반응을 반복했고, 가시광 밖 구간에서 반응이 가장 뚜렷했다.\n\n대응 기준: 해당 파장대 조명을 비치사 제어 수단으로 분류한다.",
      en:{title:"Aberrant Photoreaction Weakness",cat:"Science",content:"A study breaking down light reactions in surveillance footage frame by frame.\n\nMultiple organisms repeatedly showed avoidance and rigidity responses to a specific wavelength band, with the reaction strongest outside the visible-light range.\n\nResponse standard: classify lighting in that band as a non-lethal control measure."}},
    { id:"ARC-SCI-RES-JOINT", cat:"과학", title:"ORACLE 예측 모델 편향",
      any:["LOG-RES-JOINT"],
      content:"윤세진의 표본 데이터와 임재혁의 ORACLE 쿼리 역분석을 합친 합동 연구 기록이다.\n\n예측 모델의 오차는 무작위가 아니라 한 방향으로 누적되었다. 같은 상황에서 ORACLE은 일관되게 봉쇄 성공률을 낮게, 외부 위협을 높게 보정했다.\n\n결론 보류: 편향의 출처가 학습 데이터인지 의도된 가중치인지 현재 권한으로는 분리할 수 없다.",
      en:{title:"ORACLE Prediction-Model Bias",cat:"Science",content:"A joint study merging Yoon Se-jin's specimen data with Lim Jae-hyeok's reverse-analysis of ORACLE queries.\n\nThe prediction model's error was not random; it accumulated in one direction. In identical situations, ORACLE consistently adjusted containment success rates downward and external threats upward.\n\nConclusion deferred: current clearance cannot separate whether the bias originates in the training data or in deliberate weighting."}},
    { id:"ARC-PER-SOYOUNG-TRUTH", cat:"인물심화", title:"박소영 — 추천서",
      any:["LOG-083-PURSUE","LOG-083-WATCH","LOG-SY-CUT"],
      content:"서하은이 박소영을 추천했다. 그런데 박소영이 추천을 부탁한 날은 서하은의 전출이 결정되기도 전이었다.",
      en:{title:"Park So-young — The Recommendation",cat:"Personnel Dossiers",content:"Seo Hae-eun left a letter recommending Park So-young. The request for the letter predates the decision to transfer Seo."},
      // Use the evidence actually obtained on this run. A later Foster contact alone proves nothing.
      followup:function(logs,en){
        var notes=[];
        if(hasAny(logs,["LOG-083"])){
          notes.push(en?"Foster called Park “one of ours.” That was his account, not hers.":"포스터는 박소영을 두고 “우리 쪽 사람”이라고 했다. 박소영에게 직접 들은 얘기는 아니다.");
        }else if(hasAny(logs,["ONCE-CS-018"])){
          notes.push(en?"I found Park’s request to Seo. There was no record of the letter itself going out over the base network.":"박소영이 서하은에게 보낸 추천 의뢰를 확인했다. 정작 추천서가 기지 통신망을 통해 나간 기록은 없었다.");
        }
        if(hasAny(logs,["LOG-SY-CUT"])){
          notes.push(en?"After the transmission to Prometheus, I ordered preparations to cut ties with Park without alerting her.":"프로메테우스에 보낸 교신을 확인했다. 박소영이 눈치채지 못하게 관계를 끊을 준비를 지시했다.");
        }else if(hasAny(logs,["ONCE-CS-016"])){
          notes.push(en?"Park admitted that Prometheus had sent her to observe ORACLE. “There’s far more I left out of my reports.”":"박소영은 프로메테우스가 ORACLE을 감시하라고 자신을 보냈다고 인정했다. “보고서에 안 적은 게 더 많습니다.”");
        }else if(hasAny(logs,["ONCE-CS-017"])){
          notes.push(en?"Monitoring intercepted Park’s 03:20 shortwave transmission to Prometheus.":"새벽 3시 20분에 박소영이 프로메테우스로 보낸 단파 통신을 포착했다.");
        }else if(hasAny(logs,["LOG-083-PURSUE"])){
          notes.push(en?"I will ask Park directly who knew the post was about to open up.":"그 자리가 빌 걸 누가 미리 알았는지 박소영에게 직접 묻기로 했다.");
        }else if(hasAny(logs,["LOG-083-WATCH"])){
          notes.push(en?"I left Park on duty and ordered surveillance of her communications.":"박소영의 근무는 그대로 두고 교신 상대를 확인하라고 지시했다.");
        }
        return notes.join("\n\n");
      }}
  ];

  var existing = {};
  ARCHIVE_ENTRIES.forEach(function(e){ if(e && e.id) existing[e.id] = true; });
  var overlays = {};
  entries.forEach(function(entry){
    if(existing[entry.id]) return;
    var any = entry.any || [];
    var all = entry.all || [];
    ARCHIVE_ENTRIES.push({
      id: entry.id,
      cat: entry.cat,
      title: entry.title,
      unlock: function(logs){
        if(all.length && !hasAll(logs, all)) return false;
        return any.length ? hasAny(logs, any) : hasAll(logs, all);
      },
      content: entry.content,
      followup: entry.followup
    });
    overlays[entry.id] = entry.en;
  });

  if(typeof ARCHIVE_CATEGORIES !== 'undefined'){
    ["이변체","인물","조직","시설","과학","시스템","지역","사건기록","인물심화","작전가이드","시설기록","보안감사","프로토콜","현장분석"].forEach(function(cat){
      if(ARCHIVE_CATEGORIES.indexOf(cat) < 0) ARCHIVE_CATEGORIES.push(cat);
    });
  }

  if(typeof window !== 'undefined' && window.TS_I18N && typeof window.TS_I18N.mergeContent === 'function'){
    window.TS_I18N.mergeContent('en', { archiveEntries: overlays });
  }
})();
