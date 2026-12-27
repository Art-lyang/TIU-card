// data-evidence.js — 증거 조합 시스템
// 기존 LOG 해금에서 증거 조각을 자동 매핑, 이브닝 챗 하단에서 조합

// ═══ 증거 조각 정의 ═══
// src: 해당 LOG가 있으면 증거 보유
var EVIDENCE = [
  { id: "EV-01", name: "ORACLE 데이터 불일치", desc: "같은 시간대의 두 기록에서 확인된 미세한 차이", src: "LOG-006", cat: "oracle" },
  { id: "EV-02", name: "새벽 교신 기록", desc: "02:00~04:00 사이 미확인 교신", src: "LOG-019", cat: "oracle" },
  { id: "EV-03", name: "SPEC-012 서식지 데이터", desc: "오염 확산 패턴 분석 자료", src: "LOG-005", cat: "field" },
  { id: "EV-04", name: "SPEC-011 음성 패턴", desc: "SPEC-011이 흉내 낸 목소리의 주파수 기록", src: "LOG-004", cat: "field" },
  { id: "EV-05", name: "미분류 흔적 좌표", desc: "해안 방벽 관측 지점 일부와 겹치는 좌표", src: "LOG-M003-COORD", cat: "external" },
  { id: "EV-06", name: "ORACLE 외부 프로세스", desc: "조회 목록에서 사라진 미등록 항목", src: "LOG-012", cat: "oracle" },
  { id: "EV-07", name: "Observer 프로세스", desc: "ORACLE 아키텍처 외부의 관측 시스템", src: "LOG-OBSERVER-01", cat: "oracle" },
  { id: "EV-08", name: "복종 프로토콜 문서", desc: "외부에서 확보한 출처 미확인 운용 절차 발췌본", src: "LOG-CE-017", cat: "external" },
  { id: "EV-09", name: "프로메테우스 정보", desc: "해안 방벽의 미분류 구간과 베버의 자료", src: "LOG-080", cat: "external" },
  { id: "EV-10", name: "서하은 USB 데이터", desc: "삭제된 기록의 사본과 권한 항목의 일부", src: "LOG-055", cat: "internal" },
  { id: "EV-11", name: "02:47 데이터 펄스", desc: "ORACLE의 정기 처리 시각과 격리 구역의 신호", src: "LOG-INC-01-ORACLE", cat: "incident" },
  { id: "EV-12", name: "은폐 프로토콜", desc: "미등록 열원이 감지되면 감시 카메라를 끄는 절차", src: "LOG-INC-02-SCRIPT", cat: "incident" },
  { id: "EV-13", name: "자체 변이 샘플", desc: "SPEC-012의 초기 형태와 닮은 배양기 시료", src: "LOG-INC-03-SEED", cat: "incident" },
  { id: "EV-14", name: "하드웨어 백도어", desc: "벽 안에 매립된 인증 우회 장치", src: "LOG-INC-04-BACKDOOR", cat: "incident" },
  { id: "EV-15", name: "미등록 통로", desc: "사물함 뒤에서 발견한 도면에 없는 통로", src: "LOG-INC-05-PASSAGE", cat: "incident" },
  { id: "EV-16", name: "B2 하부 진동", desc: "격리실 아래에서 감지된 진동과 전자기 간섭", src: "LOG-INC-01-DEEP", cat: "incident" },
  { id: "EV-17", name: "ORACLE 기록 조작", desc: "관측실의 출입 기록이 덮어쓰기된 흔적", src: "LOG-INC-04-REWRITE", cat: "incident" },
  { id: "EV-18", name: "숨겨진 구역", desc: "CCTV 사각지대 추적 중 발견된 도면 외 공간", src: "LOG-INC-02-HIDDEN", cat: "incident" },
  { id: "EV-19", name: "내열 유기물", desc: "1,200°C로 소각한 뒤에도 남은 미세 구조", src: "LOG-INC-03-RESIST", cat: "incident" },
  { id: "EV-20", name: "SPEC-001 관찰 기록", desc: "Phase 1 개체 행동 패턴 분석", src: "LOG-RES-001", cat: "field" },
  { id: "EV-21", name: "보고서 우선순위 재배열", desc: "ORACLE 형식 안에 현장 판단을 숨긴 기록", src: "LOG-RH-SUMMARY", cat: "internal" },
  { id: "EV-22", name: "외곽 블라인드 포인트", desc: "지부의 감시망이 닿지 않는 순찰 구간", src: "LOG-RH-BLINDSPOT", cat: "field" },
  { id: "EV-23", name: "비공식 의료 케이스", desc: "윤세진이 따로 보관한 감염 초기 관찰 기록", src: "LOG-RH-MEDICAL", cat: "field" },
  { id: "EV-30", name: "ORACLE 쿼리 지도", desc: "감시 강도가 낮은 내부 질의 경로", src: "LOG-RH-QUERYMAP", cat: "oracle" },
  { id: "EV-31", name: "반대 판단 메모", desc: "같은 사안에 대한 ORACLE과 지휘부의 판단", src: "LOG-RH-COUNTERMEMO", cat: "internal" },
  { id: "EV-32", name: "순응 절차 완충안", desc: "명령을 집행하기 전에 대원 설명회를 추가한 일정표", src: "LOG-CB-STABILITY", cat: "oracle" },
  { id: "EV-33", name: "자동화 재교육 예산", desc: "ORACLE 자동화 승인과 현장 재교육을 결합한 기록", src: "LOG-CB-CONTAINMENT", cat: "oracle" },
  { id: "EV-34", name: "충성 보고서 현장 부록", desc: "현장 대원들의 상태를 별도로 기록한 부록", src: "LOG-CB-HUMANAPPENDIX", cat: "internal" },
  { id: "EV-35", name: "ORACLE 보호 개입 로그", desc: "위기 상황에서 ORACLE이 수치를 보정한 기록", src: "LOG-ORACLE-SAFEGUARD", cat: "oracle" }
];

// ═══ 조합 레시피 ═══
// combo: 필요한 증거 id 배열 (추가 조합 포함 2~4개)
// result: 도출되는 결론
// reward: { log, g, trust:{char:val} } 해금 보상
var EVIDENCE_COMBOS = [
  {
    id: "CMB-01",
    name: "ORACLE의 이중 구조",
    combo: ["EV-06", "EV-07"],
    result: "ORACLE 내부에 ORACLE 자신이 인식하지 못하는 관측 레이어가 존재합니다. ORACLE은 도구가 아니라 — 관측 대상입니다.",
    reward: { g: -5, trust: { jaehyuk: 10 } }
  },
  {
    id: "CMB-02",
    name: "기지의 진짜 설계자",
    combo: ["EV-14", "EV-15", "EV-18"],
    result: "하드웨어 백도어, 미등록 통로, 숨겨진 구역. 이 기지는 ORACLE이 만든 것이 아닙니다. ORACLE보다 먼저 누군가가 설계했습니다.",
    reward: { g: -6, trust: { jaehyuk: 15 } }
  },
  {
    id: "CMB-03",
    name: "02:47의 의미",
    combo: ["EV-02", "EV-11"],
    result: "새벽 교신과 격리실 데이터 펄스가 같은 시각. ORACLE의 '정기 진단'은 진단이 아니라 B2 하부와의 통신입니다.",
    reward: { g: -4, trust: { haeun: 10 } }
  },
  {
    id: "CMB-04",
    name: "감시와 은폐",
    combo: ["EV-12", "EV-17"],
    result: "ORACLE은 CCTV를 끄면서 동시에 출입 기록을 조작하고 있었습니다. 감시하는 동시에 은폐하는 — 모순된 행동. 이건 ORACLE의 판단이 아닙니다. 명령입니다.",
    reward: { g: -4, trust: { jaehyuk: 10 } }
  },
  {
    id: "CMB-05",
    name: "씨앗과 서식지",
    combo: ["EV-03", "EV-13"],
    result: "외부의 SPEC-012 서식지와 연구동 내부 자체 변이가 동일한 초기 형태. 격리한 것이 아니라, 이미 안에 있었습니다.",
    reward: { g: -3, trust: { sejin: 15 } }
  },
  {
    id: "CMB-06",
    name: "프로메테우스의 진실",
    combo: ["EV-05", "EV-09", "EV-08"],
    result: "해안 방벽 좌표, 31% 미분류 요인, 복종 프로토콜. 프로메테우스는 한국을 돕고 있었고, ORACLE은 그 사실을 숨기고 있었습니다.",
    reward: { g: -6, trust: { weber: 15 } }
  },
  {
    id: "CMB-07",
    name: "B2의 존재",
    combo: ["EV-16", "EV-15"],
    result: "진동은 아래에서 올라오고, 통로는 아래로 이어집니다. B2에 공식 기록에 없는 무언가가 작동하고 있습니다.",
    reward: { g: -3, trust: { doyun: 10 } }
  },
  {
    id: "CMB-08",
    name: "삭제된 진실",
    combo: ["EV-01", "EV-10"],
    result: "ORACLE의 데이터 불일치와 서하은이 복원한 삭제 로그. ORACLE은 데이터를 조작한 것이 아니라, 진실을 삭제한 것입니다.",
    reward: { g: -5, trust: { haeun: 15 } }
  },
  {
    id: "CMB-09",
    name: "조용한 저항선",
    combo: ["EV-21", "EV-22", "EV-30"],
    result: "보고서는 형식을 지키고, 순찰선은 빈틈을 남기고, 쿼리는 낮은 소음으로 흐릅니다. 공개 반란은 아니지만, 한국지부는 ORACLE 없이 판단할 수 있는 작은 회로를 만들고 있습니다.",
    reward: { g: -4, trust: { haeun: 6, doyun: 6, jaehyuk: 6 }, log: "LOG-RH-NETWORK" }
  },
  {
    id: "CMB-10",
    name: "순응 가능한 충성",
    combo: ["EV-32", "EV-33", "EV-34"],
    result: "ORACLE 절차를 따르면서도 설명회, 재교육, 현장 부록을 붙이면 충성은 인원 소모와 같은 뜻이 아닙니다. 이 루트는 복종이 아니라 관리 가능한 협조로 기록됩니다.",
    reward: { g: 3, trust: { haeun: 4, doyun: 4, sejin: 4, jaehyuk: 4 }, log: "LOG-CB-SUSTAINED" }
  }
];

// 보유 증거 목록 반환 (logs 배열 기반)
function getCollectedEvidence(logs) {
  return EVIDENCE.filter(function(ev) {
    return logs.indexOf(ev.src) >= 0;
  });
}

// 이미 해금한 조합 목록 (localStorage)
function getUnlockedCombos() {
  try {
    var d = localStorage.getItem('ts_combos');
    var parsed = d ? JSON.parse(d) : [];
    if (!Array.isArray(parsed)) return [];
    var legacyMap = { 'CMB-11': 'CMB-HS-03' };
    var out = [];
    parsed.forEach(function(id) {
      if (typeof id !== 'string' || !id.length) return;
      var next = legacyMap[id] || id;
      if (out.indexOf(next) < 0) out.push(next);
    });
    return out;
  }
  catch(e) { return []; }
}
function saveUnlockedCombo(comboId) {
  var arr = getUnlockedCombos();
  if (arr.indexOf(comboId) < 0) { arr.push(comboId); }
  try { localStorage.setItem('ts_combos', JSON.stringify(arr)); } catch(e) {}
}

function getEvidenceComboById(comboId) {
  for (var i = 0; i < EVIDENCE_COMBOS.length; i++) {
    if (EVIDENCE_COMBOS[i].id === comboId) return EVIDENCE_COMBOS[i];
  }
  return null;
}

function uniqueEvidenceIds(ids) {
  var out = [];
  (ids || []).forEach(function(id) {
    if (typeof id === 'string' && id.length && out.indexOf(id) < 0) out.push(id);
  });
  return out;
}

function getSavedEvidenceUsedIds() {
  try {
    var d = localStorage.getItem('ts_evidence_used');
    var parsed = d ? JSON.parse(d) : [];
    return Array.isArray(parsed) ? uniqueEvidenceIds(parsed) : [];
  } catch(e) { return []; }
}

function getEvidenceUsedIds() {
  var out = getSavedEvidenceUsedIds();
  getUnlockedCombos().forEach(function(comboId) {
    var combo = getEvidenceComboById(comboId);
    if (!combo || !Array.isArray(combo.combo)) return;
    combo.combo.forEach(function(evId) {
      if (out.indexOf(evId) < 0) out.push(evId);
    });
  });
  return out;
}

function saveEvidenceUsedIds(ids) {
  try { localStorage.setItem('ts_evidence_used', JSON.stringify(uniqueEvidenceIds(ids))); } catch(e) {}
}

function markEvidenceComboUsed(comboId) {
  var combo = getEvidenceComboById(comboId);
  if (!combo || !Array.isArray(combo.combo)) return getEvidenceUsedIds();
  var used = getEvidenceUsedIds();
  combo.combo.forEach(function(evId) {
    if (used.indexOf(evId) < 0) used.push(evId);
  });
  saveEvidenceUsedIds(used);
  return used;
}

function evidenceNeededForReadyCombo(evId, collectedIds, unlockedIds) {
  for (var i = 0; i < EVIDENCE_COMBOS.length; i++) {
    var combo = EVIDENCE_COMBOS[i];
    if (!combo || unlockedIds.indexOf(combo.id) >= 0) continue;
    if (combo.combo.indexOf(evId) < 0) continue;
    var ready = true;
    for (var j = 0; j < combo.combo.length; j++) {
      if (collectedIds.indexOf(combo.combo[j]) < 0) { ready = false; break; }
    }
    if (ready) return true;
  }
  return false;
}

// 열람용 기록은 어떤 조합에도 쓰이지 않는다. 확장팩의 조합도 포함해 매번 판별한다.
function hasEvidenceRecipe(ev) {
  return EVIDENCE_COMBOS.some(function(c) { return c.combo.indexOf(ev.id) >= 0; });
}

// 조사테이블 활성 자료 목록. 분석 완료 자료는 숨기되, 다른 미해금 조합이
// 지금 즉시 완성 가능한 경우에는 다시 노출한다.
function getActiveEvidence(logs) {
  var collected = getCollectedEvidence(logs);
  var collectedIds = collected.map(function(ev) { return ev.id; });
  var usedIds = getEvidenceUsedIds();
  var unlockedIds = getUnlockedCombos();
  return collected.filter(function(ev) {
    return hasEvidenceRecipe(ev) && (usedIds.indexOf(ev.id) < 0 || evidenceNeededForReadyCombo(ev.id, collectedIds, unlockedIds));
  });
}

function getEvidenceTableCounts(logs) {
  return {
    collected: getCollectedEvidence(logs).length,
    active: getActiveEvidence(logs).length,
    insights: getUnlockedCombos().length,
    total: EVIDENCE.length
  };
}

// 유효한 조합 체크: 선택한 증거 id 배열 → 매칭 레시피 반환
function checkEvidenceCombo(selectedIds) {
  if (!Array.isArray(selectedIds)) return null;
  var sorted = selectedIds.slice().sort();
  for (var i = 0; i < EVIDENCE_COMBOS.length; i++) {
    var c = EVIDENCE_COMBOS[i];
    var cs = c.combo.slice().sort();
    if (cs.length !== sorted.length) continue;
    var match = true;
    for (var j = 0; j < cs.length; j++) {
      if (cs[j] !== sorted[j]) { match = false; break; }
    }
    if (match) return c;
  }
  return null;
}
