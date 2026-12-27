// data-archive.js — ORACLE ARCHIVE 용어 백과사전 데이터
// 해금 조건: LOG 플래그, 카드 등장, 일수 기반

function coastalMirrorFollowup(logs,en){
  if(logs.indexOf('LOG-080')<0)return '';
  return en?'[LOG-080 · Cross-check] Weber’s file confirms that the Prometheus Korea team helped reinforce the coastal barrier design. The basis of the 31% figure is unknown.':'[LOG-080 대조] 베버가 제시한 문서에서 프로메테우스 한국 작전팀이 해안 방벽 설계를 보강한 사실을 확인했다. 31%의 산정 기준은 밝혀지지 않았다.';
}

var ARCHIVE_ENTRIES = [

  // ═══ 카테고리: 이변체 (SPEC) ═══
  { id: "ARC-SPEC-001", cat: "이변체", title: "SPEC-001 — 감염체 마네킹",
    unlock: function(logs){ return logs.indexOf("LOG-013")>=0 },
    content: "M-TYPE / EV-Σ Phase 1 이변체.\n\n인간형 감염체. 자극이 없으면 완전히 정지 상태를 유지하나, 반경 3m 이내 생체 반응 감지 시 0.3초 이내에 공격 상태로 전환.\n\n피부 표면이 플라스틱과 유사한 광택. 동공 완전 확장 고정. 호흡은 감지 불가 수준.\n\n열감지 스캐너로 생체 반응 확인 필수. 시각적 구분이 어려움 — 정지 상태에서는 일반 인체와 구분 불가." },

  { id: "ARC-SPEC-003", cat: "이변체", title: "SPEC-003 — Brood Drone",
    unlock: function(logs){ return logs.indexOf("LOG-014")>=0 },
    content: "H-TYPE / 군집 하위 개체.\n\n인간 체구의 약 60%. 외골격 구조. 단안(單眼). 앞다리가 날카로운 갈고리 형태로 변형.\n\n독립적 의지 없음. 군집체(Hive)로부터 분리 시 12시간 이내 비활성화.\n\n집단 반응 속도가 인간을 초과함. 개별 대응보다 군집 단위 무력화가 효과적." },

  { id: "ARC-SPEC-008", cat: "이변체", title: "SPEC-008 — Spore Phantom",
    unlock: function(logs){ return logs.indexOf("LOG-015")>=0 },
    content: "S-TYPE / 포자 집합체.\n\n인간형 실루엣. 광원 노출 시 분산, 암소에서 재결합.\n\n에어로졸 위험: 흡입 시 감염 위험. 환기 시스템 유지 필수.\n\n물리적 제거 불가능. 밀도 감소만 가능. 밀폐 공간에서의 조우는 극도로 위험." },

  { id: "ARC-SPEC-011", cat: "이변체", title: "SPEC-011 — Shell Talker",
    unlock: function(logs){ return logs.indexOf("LOG-004")>=0 },
    content: "음성 모방형 이변체.\n\n피해자의 음성 패턴을 저장 및 복제. 저장 기간 불명 (추정 수년).\n\n육안 식별 어려움. 음성으로 접근 유도 후 공격.\n\n대응: 음성 확인 시 반드시 시각적 확인 병행. 단독 대응 금지." },

  { id: "ARC-SPEC-012", cat: "이변체", title: "SPEC-012 — Blood Pit",
    unlock: function(logs){ return logs.indexOf("LOG-005")>=0 },
    content: "환경 오염형 이변체.\n\n붉은 점액질 웅덩이. 소화 효소를 포함하여 유기물을 용해 흡수.\n\n지하 수로 등 낮은 곳에 변이 개체의 조직이 흘러들어 고인다. 물 자체는 EV-Σ에 오염되지 않으며 전파 매개도 아니다.\n\n접촉 시 방호복 외층 부식. 소각으로 제거 가능하나, 생체 표본은 연구 가치가 높음." },

  { id: "ARC-EVS", cat: "이변체", title: "EV-Σ (진화 가속 매개체)",
    unlock: function(logs){ return logs.indexOf("LOG-013")>=0 },
    content: "생물학적 진화 가속 매개체. 단순 바이러스가 아님.\n\n현재 열람 가능한 정보는 감염 단계와 현장 대응 기준으로 제한됩니다.\n\n단계별 진행:\n· Phase 0: 초기 감염. 치료 가능성이 남아 있는 유일한 단계.\n· Phase 1: 인간형 변이. 진행 억제·지연 연구는 가능하나 회복 단계로 보기는 어려움.\n· Phase 2+: 완전 변이. 인간 신체의 연속성이 크게 손상되며 통제 불가.\n\n추가 생물학 기록은 분석실 승인 이후 순차 열람됩니다." },

  { id: "ARC-SPEC-002", cat: "이변체", title: "SPEC-002 — 경질화 개체",
    unlock: function(logs){ return logs.indexOf("LOG-013")>=0 && logs.indexOf("LOG-017")>=0 },
    content: "M-TYPE / EV-Σ Phase 2 이변체.\n\n전신이 회색~갈색 각질층으로 경질화. 체중이 원래의 3~4배로 증가.\n\n통상 화기 무효. 벽과 차량을 관통하는 사례 보고.\n\n이동 속도 저하. 단, 정지 기록 없음 — 느리지만 절대 멈추지 않는다.\n\n대응: 물리 공격 무효. 도주 우선. 고온 소각 또는 산성 용제로만 제거 가능.\n\n참고: Phase 0의 일반적인 잠복기는 24~72시간이다. 경과 시간만으로 개체 유형을 판정할 수 없다." },

  { id: "ARC-SPEC-004", cat: "이변체", title: "SPEC-004 — Seed Spreader",
    unlock: function(logs){ return logs.indexOf("LOG-015")>=0 },
    content: "S-TYPE / 고정형 확산 개체.\n\n높이 2~4m. 식물 유사 외형. 내부에 맥동하는 생체 조직.\n\n토양 고착 후 반경 수km에 포자를 광역 방출.\n\n숙주 행동 변형 메커니즘: 동충하초(Cordyceps)와 동일 원리.\n\n제거 시 폭발적 포자 방출(2차 확산) 위험.\n\n반경 500m 내 접근 금지. 소각 시 반드시 토양 오염 처리 병행.\n\n참고: Silent Belt 형성의 주요 원인으로 확인." },

  { id: "ARC-SPEC-005", cat: "이변체", title: "SPEC-005 — Shell Walker",
    unlock: function(logs){ return logs.indexOf("LOG-004")>=0 },
    content: "H-TYPE / TS-Ω 군체 이동형 하위 개체.\n\n거북이를 인간 크기로 확대한 형태. 등껍질에 발광 문양 — 군체 통신 수신부.\n\n단독 행동 불가. 항상 2~5개체가 편대로 이동.\n\n군체 통신 범위 외로 유인하면 기능 저하. 분리 후 24시간 내 기능 정지.\n\nPhiladelphia Zone 해안 외곽에서 주로 관측.\n\n한국지부 직접 조우 기록: 없음. ORACLE 데이터베이스를 통한 열람." },

  { id: "ARC-SPEC-007", cat: "이변체", title: "SPEC-007 — Phase 3 터미널",
    unlock: function(logs){ return logs.indexOf("LOG-017")>=0 && (logs.indexOf("LOG-015")>=0 || logs.indexOf("LOG-014")>=0) },
    content: "M-TYPE / EV-Σ Phase 3 최종 이변체.\n\n원래 종(인간/동물)의 흔적 완전 소실.\n\n세포 특성: HeLa 세포주형 무한 증식. 비가역.\n\n환경에 따라 신체 구조를 실시간 변형. 사격으로 관통된 몸통이 3초 내 재생.\n\n300m 이내 접근 금지. 생포 시도 절대 금지.\n\n한국 봉쇄선 내 출현 기록: 0건. ORACLE 경고 등급: CRITICAL." },

  { id: "ARC-SPEC-009", cat: "이변체", title: "TS-Ω Core",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "X-TYPE / Sovereign Shell 본체. [접근 제한]\n\n해양 군체 중심 기록으로 분류됩니다.\n\n물리적 규모, 음원 관계, Philadelphia Zone과의 연관성, 한국 인지 여부는 현재 접근 권한에서 열람할 수 없습니다.\n\n추가 데이터: OMEGA CLEARANCE REQUIRED.\n[이 기록은 일부만 공개됩니다]" },

  { id: "ARC-SPEC-010", cat: "이변체", title: "SPEC-010 — Infiltrator Scale",
    unlock: function(logs){ return logs.indexOf("LOG-016")>=0 },
    content: "M-TYPE / 침투형 이변체.\n\n인간 외형 완벽 위장. 사회에 동화된 상태로 활동.\n\n식별: 체온이 일반인보다 2~3℃ 낮다. 정밀 체온 측정 외에 확인된 식별법은 없다.\n\n서울 외곽에서 White Shield가 식별. 6개월간 민간인으로 생활하며 군사 시설 정보를 수집.\n\n체포 시도 시 전투 형태로 전환 — 비늘 돌출, 근력 3배 상승." },

  { id: "ARC-BIO-CLASSIFY", cat: "과학", title: "이변체 분류 체계 — EV-Σ / SPEC / 아베란트",
    unlock: function(logs){ return (logs.indexOf("LOG-INTRO-SH")>=0||logs.indexOf("LOG-050")>=0)&&logs.indexOf("LOG-INTRO-KD")>=0&&logs.indexOf("LOG-INTRO-YS")>=0&&logs.indexOf("LOG-INTRO-IJ")>=0 },
    content: "미지의 바이러스 EV-Σ에 감염된 개체는 이변체로 변이한다.\n\nORACLE은 확인된 이변체를 SPEC-### 코드로 분류·관리한다. 형태·행동·위협도에 따라 개별 코드와 코드네임이 부여된다 (예: SPEC-011 / Shell Talker).\n\n대외 기관 및 공문서에서는 통칭 '아베란트'로 표기한다. SPEC 명칭과 분류 데이터는 인가 등급 내에서만 열람 가능하며, 민간에는 체계 자체가 공개되지 않는다.\n\n감염 단계별 상세 생물학 기록은 분석실 승인 이후 순차 열람됩니다." },

  { id: "ARC-SYS-METRICS", cat: "시스템", title: "지부 운영 지표 — KR-INIT-001",
    unlock: function(logs){ return (logs.indexOf("LOG-INTRO-SH")>=0||logs.indexOf("LOG-050")>=0)&&logs.indexOf("LOG-INTRO-KD")>=0&&logs.indexOf("LOG-INTRO-YS")>=0&&logs.indexOf("LOG-INTRO-IJ")>=0 },
    content: "KR-INIT-001(강원) 지부는 네 개의 핵심 지표로 상태를 관리한다.\n\n· 봉쇄 — 봉쇄선 유지도. 0이면 방어선이 붕괴하고, 100에 도달해도 임무가 종료된다.\n· 자원 — 식량·의약품·장비 재고.\n· 신뢰 — 기지 인원의 지휘관 신뢰도.\n· 평가 — ORACLE의 지휘관 운영 평가.\n\n어느 지표든 0에 도달하면 임무는 실패로 기록된다. 지표는 매 판단의 결과로 변동한다." },

  // ═══ 카테고리: 인물 ═══
  { id: "ARC-CHAR-JUNGCHEOL", cat: "인물", title: "이중철 — PILEHEAD / 지휘관",
    unlock: function(logs){ return logs.indexOf("LOG-001")>=0 },
    content: "KR-INIT-001 지휘관  /  PILEHEAD\n\n육군 특수전사령부 대위로 복무했다. 전역 후 정부의 제안을 받아 한국지부에 부임했다.\n\n지휘관은 소관 작전 기록의 열람을 신청할 수 있다. 군이 보관 중인 원본은 별도 승인이 필요하다." },

  { id: "ARC-CHAR-DOYUN", cat: "인물", title: "강도윤 — ANCHOR / 전술지휘관",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "직책: KR-INIT-001 전술지휘관 / 현장작전 담당\n코드명: ANCHOR\n\n현장 임무와 봉쇄선 순찰 판단을 담당합니다.\n\n보고는 짧고 명령 체계를 중시하는 편입니다.\n\n추가 이력과 비공개 작전 기록은 현재 접근 권한에서 열람할 수 없습니다." },

  { id: "ARC-CHAR-HAEUN", cat: "인물", title: "서하은 — PARALLAX / 부지휘관",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-SH")>=0 },
    content: "직책: KR-INIT-001 부지휘관 / 데이터분석관\n코드명: PARALLAX\n\n지부 운영 보조와 데이터 보고 검토를 담당합니다.\n\n보고 방식은 수치와 사실 확인 중심입니다.\n\n개인 경력 세부 항목과 비공식 분석 기록은 현재 접근 권한에서 열람할 수 없습니다." },

  { id: "ARC-CHAR-SEJIN", cat: "인물", title: "윤세진 — KINDLE / 연구원·의료관",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-YS")>=0 },
    content: "직책: KR-INIT-001 연구원 / 의료관\n코드명: KINDLE\n\n검체 분석과 기지 의료 대응을 담당합니다.\n\nEV-Σ 관련 생물학적 분석 권한을 보유하고 있습니다.\n\n진행 중인 연구 세부 내용은 현재 지휘 단말 권한에서 제한됩니다." },

  { id: "ARC-CHAR-JAEHYUK", cat: "인물", title: "임재혁 — VOIDWALK / 정보분석관·기술관",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-IJ")>=0 },
    content: "직책: KR-INIT-001 정보분석관 / 기술관\n코드명: VOIDWALK\n\nORACLE 연동, 보안 시스템, 통신 장비, 정보 수집·분석을 담당합니다.\n\n분석 모듈과 단말기 유지보수 권한을 보유하고 있습니다.\n\n비공개 분석 내용은 현재 지휘 단말 권한에서 제한됩니다." },

  { id: "ARC-CHAR-NICK", cat: "인물", title: "닉 포스터 — 프로메테우스 요원",
    unlock: function(logs){ return logs.indexOf("LOG-FOSTER-CASE")>=0 || logs.indexOf("LOG-081")>=0 },
    content: "프로메테우스 한국 작전팀 소속 현장 요원. 마르쿠스 베버의 지휘를 받는다.\n\n이중철이 강원도 수색 작전에 투입됐을 때 다국적 작전팀에 있었다. 당시 두 사람이 충돌한 경위는 이중철의 개인 기록에 남아 있다." },

  { id: "ARC-CHAR-WEBER", cat: "인물", title: "마르쿠스 베버 — 한국 작전팀 지휘관",
    unlock: function(logs){ return logs.indexOf("LOG-080")>=0 },
    content: "프로메테우스 한국 작전팀 지휘관. 한국 측과의 접선 및 현장 작전을 책임진다.\n\n기지 외곽에서 이중철을 만나 해안 방벽에 관한 자료를 제시했다. 어떤 기록을 언제 공개할지 결정한 사람도 베버다." },

  { id: "ARC-CHAR-SOYOUNG", cat: "인물", title: "박소영 — 분석관",
    unlock: function(logs){ return logs.indexOf("LOG-082")>=0 },
    content: "민간에서 일하던 데이터 분석관. 대학원에서 함께 연구했던 서하은이 추천했다.\n\n서하은의 전출로 자리가 비자 이중철이 후임으로 선발했다. 지부의 관측 자료와 ORACLE에 올라간 보고를 대조한다." },

  { id: "ARC-CHAR-KANG", cat: "인물", title: "미확인 관찰자", hidden: true,
    unlock: function(logs){ return logs.indexOf("LOG-OBSERVER-APPROVED")>=0 },
    content: "정체: 불명\n\n기지 주변 기록에서 간헐적으로 확인되는 미확인 관찰 흔적.\n\n발자국, 단파성 스캔 흔적, 출처 불명의 접속 기록 일부가 서로 같은 항목으로 묶였습니다.\n\n소속과 목적은 확인되지 않았습니다.\n\n경고: [ORACLE은 이 항목을 정식 인물 기록으로 분류하지 않습니다]" },

  // ═══ 카테고리: 조직 ═══
  { id: "ARC-ORG-ORACLE", cat: "조직", title: "ORACLE",
    unlock: function(logs){ return logs.indexOf("LOG-006")>=0 || logs.indexOf("LOG-INTRO-SH")>=0 },
    content: "특재사 예하 KR-INIT-001의 기지 운영관리 AI.\n\n시설 상태와 근무 현황을 취합하고 보급 관리, 위험도 분석, 대응 권고 및 운영 평가를 지원한다.\n\n현장 지휘와 작전 승인에 대한 책임은 지휘부와 공식 지휘계통에 있다." },

  { id: "ARC-ORG-PROM", cat: "조직", title: "프로메테우스",
    followup:coastalMirrorFollowup,
    unlock: function(logs){ return logs.indexOf("LOG-080")>=0 || logs.indexOf("LOG-016")>=0 || logs.indexOf("LOG-018")>=0 },
    content: "[한국지부 최초 분류] 국내에서 활동 흔적이 확인된 외부 조직. ORACLE은 적대 세력으로 분류했다.\n\n처음 확보한 자료에는 장비의 출처와 국내 활동 목적이 적혀 있지 않다." },

  { id: "ARC-ORG-BRANCH", cat: "조직", title: "한국지부 KR-INIT-001",
    unlock: function(logs){ return logs.indexOf("LOG-001")>=0 && logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "특재사 예하 강원도 소재 특수 연구·격리·현장대응 시설이다. 상세 위치는 비공개다. 대한민국 EV-Σ 봉쇄 체계를 관측하고 지원한다.\n\n이중철 지휘관이 부임하기 전 석 달 동안 지휘관 자리는 비어 있었다. 그 기간의 운영 기록은 ORACLE 명의로 남아 있다." },

  { id: "ARC-ORG-WHITESHIELD", cat: "조직", title: "White Shield (한국 군사대응)",
    unlock: function(logs){ return logs.indexOf("LOG-016")>=0 },
    content: "백색방패(White Shield)는 대한민국 군의 EV-Σ 대응을 맡는 국가특수재난변이사령부(특재사, SDAC)의 대외 명칭입니다.\n\n현재 공개 기록상 한국 봉쇄선의 주요 현장 대응 주체입니다.\n\n봉쇄 효율이 매우 높은 것으로 보고되지만, 비교 수치와 세부 성공 요인은 현재 접근 권한에서 열람할 수 없습니다.\n\n추가 평가는 상위 작전 기록 승인 이후 갱신됩니다." },

  // ═══ 카테고리: 시설/장비 ═══
  { id: "ARC-FAC-SEAL", cat: "시설", title: "봉쇄선",
    unlock: function(logs){ return logs.indexOf("LOG-070")>=0 || logs.indexOf("LOG-073")>=0 },
    content: "오염 구역을 둘러싼 다층 방어 경계선.\n\n4개 이상의 구역으로 분할 운영. 각 구역 독립 격리 가능.\n\n전기 울타리 시스템, 열감지 센서, 야간 순찰 루트로 구성.\n\n취약점: 동쪽 방어벽 구조적 한계, 센서 사각지대, 대규모 습격 시 30분 방어 한계." },

  { id: "ARC-FAC-TUNNEL", cat: "시설", title: "비상 대피 터널",
    unlock: function(logs){ return logs.indexOf("LOG-073")>=0 },
    content: "기지 북측 지하 비상 통로.\n\n지휘관의 사전 결정에 따라 구축된 대피 경로. 기존에는 기지에서 외부로 나가는 경로가 1개뿐이었으나, 봉쇄선 붕괴 시 30초 내 판단이 필요하다는 강도윤의 건의를 반영하여 추가 경로를 확보.\n\n구조: 기지 북측 → 봉쇄선 외곽 약 200m 지점까지 연결. 단방향 대피 전용.\n\n수용 인원: 최대 8명 동시 이동 가능.\n조명: 비상 배터리 구동 (48시간).\n\n참고: 이 터널의 존재가 야간 대규모 습격 시 요원 생존의 결정적 요소가 될 수 있음." },

  { id: "ARC-FAC-LAB", cat: "시설", title: "B2 연구실",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-YS")>=0 },
    content: "B2 연구실에서 시료를 인수하고 연구 대상을 격리해 관찰한다. 윤세진이 억제제 연구와 이변체 행동 분석을 맡는다.\n\n시료 보관 장치의 온도 편차는 ±2도다. 환자 진료는 B1 의무실에서 담당한다." },

  { id: "ARC-FAC-SENSOR", cat: "시설", title: "봉쇄선 센서 체계",
    unlock: function(logs){ return logs.indexOf("LOG-070")>=0 },
    content: "봉쇄선 감시 시스템 구성.\n\n전기 울타리: 구역별 독립 전원 운용.\n열감지 센서: 이변체 탐지 1차 수단. 사각지대 존재 확인.\n야간 순찰 루트: 2인 1조, 4시간 교대.\n\n센서 오작동 시 수동 확인 필요 — 소요시간 약 30분.\n\n취약점: 동쪽 방어벽 구조적 한계, 대규모 습격 시 30분 방어 한계.\n\n임재혁이 센서 네트워크 유지보수 담당." },

  // ═══ 카테고리: 과학/의학 ═══
  { id: "ARC-SCI-PHASE", cat: "과학", title: "Phase 단계 체계",
    unlock: function(logs){ return logs.indexOf("LOG-013")>=0 || logs.indexOf("LOG-017")>=0 },
    content: "EV-Σ 감염 진행 분류 체계.\n\nPhase 0: 초기 감염. 외형 변화 미미. 억제제 투여로 전환 40% 지연 가능.\nPhase 1: 인간형 변이 (SPEC-001 등). 부분적 행동 예측 가능. 회복 단계는 아님.\nPhase 2+: 완전 변이. 독자적 진화. 통제 불가.\n\n프로메테우스는 Phase 1→2 진행 억제 성공률 73%를 주장하나, 회복 가능성은 입증되지 않음." },

  { id: "ARC-SCI-PRION", cat: "과학", title: "프리온 단백질 / 자기 변형",
    unlock: function(logs){ return logs.indexOf("LOG-017")>=0 },
    content: "EV-Σ의 핵심 메커니즘.\n\n자기 변형(self-deformation) 프리온 단백질이 숙주 세포를 변이시킴.\n\n윤세진이 대학원에서 연구하던 분야. EV-Σ에서 유사 구조를 발견.\n\n변형 속도를 40% 감소시키는 화합물이 억제제의 기초." },

  { id: "ARC-SCI-SUPPRESS", cat: "과학", title: "EV-Σ 억제제",
    unlock: function(logs){ return logs.indexOf("LOG-017")>=0 },
    content: "윤세진이 개발 중인 대항 화합물.\n\nPhase 0 단계 감염자의 전환을 40% 지연시킨 동물 실험 기록이 있습니다.\n\n인체 적용은 지휘관 결재와 의료 윤리 심의를 모두 요구합니다.\n\n연구실 문서에는 구호 가능성과 실패 시 격리 부담이 같은 장에 함께 적혀 있습니다." },

  { id: "ARC-SCI-EVOLVE", cat: "과학", title: "진화 분류 체계 (ORACLE 기준)",
    unlock: function(logs){ return logs.indexOf("LOG-017")>=0 },
    content: "ORACLE이 사용하는 EV-Σ 진화 상태 분류.\n\n현재 단말기에는 분류명 일부와 지역 매핑 일부만 표시됩니다.\n\nOVERDRIVE / CONTROLLED / DELAYED / STAGNANT / COMPLETE\n\n각 단계의 정확한 지역 배정과 한국지부가 예외값으로 분류되는 이유는 현재 접근 권한에서 열람할 수 없습니다.\n\n추가 분류 정보는 상위 분석 기록 승인 이후 갱신됩니다." },

  { id: "ARC-SCI-TEMP", cat: "과학", title: "EV-Σ 환경 반응 조건",
    unlock: function(logs){ return logs.indexOf("LOG-015")>=0 || logs.indexOf("LOG-017")>=0 },
    content: "EV-Σ는 단순 바이러스가 아닌 생물학적 진화 가속 매개체.\n\n환경 온도에 따른 반응:\n· 중간 온도: 활성 진화 (가장 위험)\n· 저온: Dormant 상태 (억제 ≠ 제거)\n· 고온: 구조 붕괴\n· 극한 환경: 비활성\n\n경고: 저온 포자는 환경 변화 시 재활성화.\n'억제는 제거가 아니다.' — ORACLE 경고문\n\n한국의 사계절 기후는 EV-Σ 관리에 복합적 변수." },

  { id: "ARC-SCI-4STAGE", cat: "과학", title: "EV-Σ 변이 4단계",
    unlock: function(logs){ return logs.indexOf("LOG-013")>=0 && logs.indexOf("LOG-017")>=0 },
    content: "EV-Σ 감염체의 물리적 변이 단계.\n\n1단계: 잠복 (프리온형) — 외형 변화 미미. 억제제 투여 가능.\n2단계: 표면 변이 (마네킹) — Phase 1. 인간형 유지.\n3단계: 구조 변형 (경질화) — Phase 2. 통상 화기 무효.\n4단계: 터미널 (HeLa형) — Phase 3. 종 흔적 소실. 무한 증식.\n\n각 단계 전환은 비가역적.\n현재 억제제는 1→2단계 전환만 지연 가능 (40%).\n\n윤세진 연구 목표: 2→3단계 터미널화 지연 단서 확보. 회복 연구가 아님." },

  // ═══ 카테고리: 프로토콜/시스템 ═══
  { id: "ARC-SYS-PROXY", cat: "시스템", title: "출처 미확인 운용 문건",
    unlock: function(logs){ return logs.indexOf("LOG-CE-017")>=0 },
    content: "외부 접선자가 전달한 운용 절차의 발췌본. 작성·승인 기관은 확인되지 않았다.\n\n'자발적 복종' 항목에는 지휘관에게 제공하는 선택지와 정보의 범위를 조정하는 절차가 기재돼 있다.\n\n지부 기록과 대조한 결과 및 문건의 진위는 추가 확인이 필요하다." },

  { id: "ARC-SYS-FINAL", cat: "시스템", title: "최종 프로토콜",
    unlock: function(logs){ return logs.indexOf("LOG-075-ORC")>=0 || logs.indexOf("LOG-074-ORC")>=0 },
    content: "ORACLE이 발동하는 미분류 프로토콜.\n\n72시간 카운트다운 후 실행. 내용 비공개.\n\n임재혁: 관련 문서 없음. ORACLE도 설명 거부.\n\n경고: 실행 시 기지에 미칠 영향 불명." },

  { id: "ARC-SYS-COASTAL", cat: "시스템", title: "COASTAL MIRROR 작전",
    followup:coastalMirrorFollowup,
    unlock: function(logs){ return logs.indexOf("LOG-080")>=0 || logs.indexOf("LOG-016")>=0 },
    content: "프로메테우스 관련 작전 코드명.\n\n처음 확보한 통신에는 한국 해안 방벽에 관한 언급이 있다. 통신만으로는 협력 여부나 참여 범위를 알 수 없다." },

  { id: "ARC-SYS-GENESIS", cat: "시스템", title: "GENESIS BREAK (최초 발생)",
    unlock: function(logs){ return logs.indexOf("LOG-004")>=0 || logs.indexOf("LOG-005")>=0 },
    content: "EV-Σ 최초 대규모 발현 사건.\n\n일시: 기밀.\n장소: 기밀.\n\n결과: 전 세계적 감염 확산의 시작.\n\nPhiladelphia Zone이 최초의 완전 붕괴 사례.\n\n핵심 교훈:\n· 감염은 생물이 아니라 시스템이다\n· 사살 = 확산 (분해 시 포자 방출)\n· 공기 감염이 존재한다\n\n이 사건의 교훈이 이후 모든 봉쇄 프로토콜의 기준이 됨." },

  // ═══ 카테고리: 지역/사건 ═══
  { id: "ARC-LOC-PHILA", cat: "지역", title: "필라델피아 Z-Ω 구역",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "구역 분류: Z-Ω COLLAPSE.\n\n글로벌 감염 사태의 대표적 봉쇄 실패 사례.\n\n강도윤이 영상 자료로 확인한 지역이며, 직접 방문 기록은 없습니다.\n\n상세 붕괴 원인과 외부 영향권 정보는 현재 접근 권한에서 열람할 수 없습니다." },

  { id: "ARC-LOC-DPRK", cat: "지역", title: "DPRK 블랙존",
    unlock: function(logs){ return logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "북한 접경 지역의 미확인 구역. [접근 제한]\n\n진화 분류: ██████.\n\n현상: ██████. 상세 불명.\n\nORACLE 분류: ██████.\n관측 상태: ██████.\n\n— 강도윤 구두 보고 중 일부 발췌 —\n'북쪽에 대해서는 아는 게 거의 없습니다. 다만... ORACLE이 그쪽 데이터를 일부러 안 보여주는 느낌입니다.'\n\n추가 데이터: LEVEL 5 CLEARANCE REQUIRED.\n[이 기록은 일부만 공개됩니다]" },

  { id: "ARC-LOC-KOREA", cat: "지역", title: "Z-0 한국 구역",
    unlock: function(logs){ return logs.indexOf("LOG-001")>=0 && logs.indexOf("LOG-INTRO-KD")>=0 },
    content: "ORACLE 구역 분류: Z-0.\n\n한국지부가 관찰·지원 중인 핵심 봉쇄 구역입니다.\n\n봉쇄 효율이 높다는 기본 평가는 공개되어 있으나, 내부 예외지수, 차기 파동 시뮬레이션, 외부 필드 반응 정보는 현재 접근 권한에서 열람할 수 없습니다.\n\n세부 수치는 추가 분석 기록 승인 이후 갱신됩니다." },

  { id: "ARC-LOC-ASHFALL", cat: "지역", title: "Ashfall City (Z-3)",
    unlock: function(logs){ return logs.indexOf("LOG-014")>=0 },
    content: "위치: Camden, NJ (미국).\n구역 분류: Z-3 COLLAPSE.\n진화 상태: OVERDRIVE (과속진화).\n\n도시 인프라가 생체 조직으로 전환됨.\nORACLE 기록: 'Structures are no longer buildings. They are organs.'\n\nBrood Drone 200+ 집단 관측.\n\nPhiladelphia와 함께 봉쇄 실패의 대표적 사례.\n한국지부 교육 자료로 활용 — '봉쇄가 실패하면 이것이 된다.'" },

  { id: "ARC-LOC-SILENT", cat: "지역", title: "Silent Belt",
    unlock: function(logs){ return logs.indexOf("LOG-015")>=0 },
    content: "광역 포자 오염 지대.\n진화 분류: DELAYED (지연진화).\n\nSeed Spreader(SPEC-004)가 주요 형성 원인.\n\n40km 반경 내 12개 이상의 Spreader 구조체 확인.\n\n소리가 없다 — 동물, 새, 곤충 모두 부재.\n\n확장 속도: 월 1.2km.\n\nPermafrost Unit(러시아)가 경계 관리.\n\n현지 비정규 세력 기록: Silent Wolves. 볼코프와 수로프는 2024년 후반 처음 합류했다. 2025년 4단계 유도 체계를 완성했으며, 2032년 기준 협력 기간은 약 8년이다.\n\n한국지부 직접 관여: 없음. ORACLE 데이터베이스를 통한 열람." }
];

// 카테고리 목록 (표시 순서)
var ARCHIVE_CATEGORIES = ["이변체", "인물", "조직", "시설", "과학", "시스템", "지역"];
