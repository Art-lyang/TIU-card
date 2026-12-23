// TERMINAL SESSION — demo-flag.js
// 데모 빌드 플래그. 기본 OFF — itch 론칭 시점에 아래 TS_DEMO 한 줄을 true 기본으로 뒤집는다.
// 테스트: URL ?demo=1 로 데모 게이트 활성화. (론칭 후에는 ?full=1 해제 오버라이드 예정)
// itch 익스포트(tools/export-itch.mjs)와 앱 빌드(app-android/sync-www.mjs)는 이 파일을 고정값으로 스텁한다.
window.TS_DEMO=/[?&]demo=1/.test(location.search);

// 배포본 플래그. 기본적으로 DEV 런처를 차단한다. 무료 웹 본편에 한해 아래의 명시적 플래그로 ?dev=1을 허용할 수 있다.
// DEV 런처는 Act 직행·엔딩 직접 실행을 제공하므로, 유료 본편은 물론 무료 데모에서도 노출되면
// 게이트가 통째로 무력화된다(데모 + ?dev=1 = 본편 전체 해금). 익스포트/앱 빌드는 이 값을 true로 스텁.
// 로컬 개발본은 false 유지 → ?dev=1 로 계속 테스트 가능.
// ⚠ GitHub Pages를 데모로 전환할 때는 TS_DEMO와 함께 이 값도 true로 바꿔야 한다(공개 웹은 스텁을 안 거침).
window.TS_RELEASE=true;
window.TS_PUBLIC_WEB_DEBUG=true; // GitHub Pages full game only; demo and standalone remain guarded.
