# AGENTS.md — church-manager AI 코딩 에이전트 규칙

이 파일은 Antigravity와 이 저장소에서 작업하는 모든 AI 코딩 도구가 자동으로 읽는 규칙 파일입니다.
`main`에 올라간 내용이 항상 기준입니다. 작업 전에 이 파일을 끝까지 읽고, 최신 `main`을 먼저 확인하세요.

## 1. 프로젝트 개요와 배포

- **무엇인가**: 금천중앙교회 공동 관리 PWA. 빌드 도구 없는 정적 사이트 단일 페이지 앱입니다.
  - `index.html` — 앱 본체 (UI·로직·스타일 인라인, 바닐라 JS)
  - `sw.js` — 서비스 워커 (캐시 버전 관리, HTML은 `no-store`)
  - `database.rules.json` — Firebase Realtime Database 보안 규칙
  - `firebase-messaging-sw.js` — 푸시 알림용 서비스 워커
  - `dashboard/`, `adult-dashboard/` — 별도 정적 대시보드 페이지
- **라이브 주소**: `https://dlglehdwn-a11y.github.io/church-manager/` (대시보드 `/dashboard/`)
- **배포**: `main` 브랜치에 push하면 GitHub Pages로 자동 배포됩니다. 별도 빌드·배포 명령은 없습니다.
- **현재 기준 버전**: `v150` (커밋 `7bfd1b5`)
  - `sw.js` → `const CACHE='church-manager-v150';`
  - `index.html` → `sw.js?v=150`

## 2. 백엔드와 외부 연동

- **Firebase Spark(무료) Realtime Database**: 프로젝트 `church-manager-56f17`, Auth는 이메일·비밀번호 로그인과 Google 로그인.
- **영수증 AI 비전 OCR 프록시**: Cloudflare Worker `church-manager-receipt-ocr.dlglehdwn.workers.dev`
  - 프론트(`OCR_WORKER`)에는 Worker 주소만 둡니다. Gemini API 키는 Worker의 비밀 환경변수에만 있습니다.
  - Worker 호출이 실패하거나 시간 초과하면 오프라인 Tesseract.js 파서로 자동 fallback 합니다.
  - Worker 코드·시크릿은 이 저장소 범위가 아닙니다. 이 저장소에서 키를 넣거나 Worker 설정을 바꾸지 마세요.
- **운영 DB는 하나뿐입니다.** 개발·검증은 반드시 **체험 모드(`체험 모드로 시작 (이 기기만)`)** 로만 진행하세요.
  - 체험 모드는 localStorage(`cm-demo`)에만 저장하고 Firebase에는 쓰지 않습니다.
  - 실제 교인·헌금·출석 데이터를 만들거나 고치거나 지우지 마세요.

## 3. 절대 깨지면 안 되는 규칙

1. **`database.rules.json` 보안 규칙 수정 금지** — 별도 요청 전까지 손대지 않습니다.
   - 과거 `data.parent()` 참조를 쓴 규칙 때문에 `/departments`·`/userWs` 전체 권한 오류(`permission_denied`)가 났던 전례가 있습니다. 규칙은 `root.child('churchApp/workspaces/'+...)` 경로만 사용합니다.
   - 규칙 변경이 꼭 필요하다고 판단되면, 임의로 고치지 말고 먼저 제안하세요. 변경이 승인된 경우에도 `userWs`·`inviteCodes`를 포함한 **전체 백업 선행**이 필수입니다. (과거 백업에 이 둘이 빠져 복구가 어려웠던 적이 있습니다.)
   - 저장소의 `database.rules.backup-20261224.json`은 과거 백업이므로 지우거나 덮어쓰지 마세요.
2. **`authMembers` 쓰기는 반드시 `.update()`** — `.set()`으로 노드를 통째로 덮어쓰면 다른 회원의 권한·필드가 사라집니다.
3. **기존 초대 링크 호환 유지** — `#join=...` 해시 링크의 자동 입력과 가입 흐름을 깨뜨리지 마세요.
4. **앱 코드를 고치면 캐시 버전을 반드시 함께 올리기** — `index.html`, `sw.js`, JS/CSS를 수정하면 아래 둘을 같은 값으로 올립니다.
   - `sw.js`의 `CACHE` → `church-manager-v{숫자}`
   - `index.html`의 `sw.js?v={숫자}`
   - HTML `no-store` 동작(서비스 워커가 HTML 요청을 `cache: 'no-store'`로 가져옴)을 유지하세요.
   - 예외: 앱 코드가 아닌 문서만 수정할 때(예: 이 `AGENTS.md`)는 캐시 버전을 올리지 않습니다.
5. **이전 버전으로 절대 되돌리지 말 것** — 되돌리기·리셋·강제 푸시 금지. 작업 전에 `git pull --ff-only`로 최신 `main`을 확인하고 `git log -1`이 기준 버전 이상인지 확인하세요.

## 4. 핵심 회귀 금지 버전

아래 동작은 한 번 고쳤던 것이고 다시 깨지면 안 됩니다.

| 버전 | 반드시 유지할 동작 |
| --- | --- |
| `v86` | 담당 교역자 지정, 빈 `deptId` 안전화 |
| `v109` | 영수증 오프라인 파서 — 최종 합계 1건만 사용(공급가액·부가세·단가·시각·누적 제외, 품목 이중 등록 금지), 교인 검색 UI(검색 결과 맨 위 표시, 검색 중 `교인등록` 숨김) |
| `v110` | 영수증 AI 비전 OCR 연동 및 Tesseract 자동 fallback |
| `v145` | 홈 빠른 메뉴 `아이들`·`이달 생일`·`새신자` 필터 — `go('members', {memberFilter})` 유지 (`go()`가 `opts.memberFilter`를 덮어쓰지 않음) |
| `v150` | 로그인/가입 카드 중앙 정렬(`max-width: 440px`), 상단 3탭(`로그인 / 초대 코드로 가입 / 새 교회 만들기`), `<form id="authForm">` 엔터 제출, `#authMsg:empty { display: none }`, 헤더 검색창 너비(`min-width: 140px; max-width: 220px`), 출석 빈 화면 문구 그리드 밖 분리, 설정 여백·하단 탭바 겹침 해소, 중복 로그아웃 제거 |

## 5. 작업 · PR · 검증 규칙

- **단일 커밋 원칙**: 자잘한 커밋으로 쪼개지 말고, 수정과 검증을 끝낸 뒤 1커밋으로 묶습니다.
- **제안 방식**: 별도 브랜치에 커밋하고 PR로 제안합니다. push 토큰이 읽기 전용이면 PR 대신 `git diff` 전문을 제출하세요. 검토 후 `main`에 반영합니다.
- **검증 필수**: 반영 전에 아래를 확인합니다.
  - JS 문법 검사 (인라인 스크립트 포함)
  - 로컬에서 데스크톱과 모바일(390px)을 **체험 모드**로 확인
  - 콘솔 오류 0건, 실데이터 미접근
- **커밋 메시지**: 변경 요약을 한 줄로 명확히 씁니다. (예: `docs: add AGENTS.md handoff rules for AI coding agents`, `v150: ...`)
- **검증 후 보고**: 커밋 SHA, 바뀐 파일과 줄 수, `sw.js`/`index.html`/`database.rules.json` 변경 여부를 함께 남깁니다.

## 6. 이 파일에 적지 않는 것 (보안)

- 비밀번호, API 키, 서비스 계정 JSON, 초대 코드 실값
- 실제 교인 명단·금액·연락처·생년월일 등 개인정보
- 개인 이메일 주소 (저장소 소유자 계정 외 사모님·담임목사님·교인 주소 포함 금지)

문서에는 기술 구조, 배포 규칙, 회귀 방지 기준, 작업·PR 절차만 적습니다.
