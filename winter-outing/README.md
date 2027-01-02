# 2027 유초등부 겨울 나들이 — 웹 신청 페이지 · 임원 대시보드

금천중앙교회 유초등부 겨울 나들이(2027-01-16 / 2027-01-23) 참가 신청을 받는 **독립 정적 페이지**입니다.
`church-manager` 본체(`index.html`, `sw.js`, `/dashboard/`)와 데이터(`/churchApp/...`)는 건드리지 않습니다.

## 주소

| 용도 | URL |
| --- | --- |
| 16일안 신청 | https://dlglehdwn-a11y.github.io/church-manager/winter-outing/?plan=16 |
| 23일안 신청 | https://dlglehdwn-a11y.github.io/church-manager/winter-outing/?plan=23 |
| 임원 대시보드 | https://dlglehdwn-a11y.github.io/church-manager/winter-outing/admin.html |
| 플랜 선택(쿼리 없음) | https://dlglehdwn-a11y.github.io/church-manager/winter-outing/ |

## 파일

- `index.html` — 학부모 신청 페이지 (`?plan=16` / `?plan=23` 자동 전환, 계좌 원터치 복사, 접수 완료 화면)
- `admin.html` — 임원 대시보드 (church-manager와 같은 Firebase Auth 로그인, 실시간 동기화, 상태 토글, CSV 내보내기, 전체 삭제)
- `assets/style.css` — 공용 스타일 (크림·네이비·오렌지·골드, 모바일 우선)
- `assets/config.js` — Firebase 설정·행사 정보·플랜 데이터
- `assets/hero.webp`, `kids.webp`, `gear.webp`, `favicon.svg` — `work/winter-outing-2027/images/` 원본을 WebP로 최적화

## Firebase 데이터 구조

```
/winterOuting/2027/{16|23}/submissions/{pushId}
  name, grade, birth(YYYY-MM-DD), gender(남|여), guardian, phone, allergy,
  payer, agreePrivacy, agreeSafety, paid, insured, boarded, createdAt
```

- 주민등록번호는 받지 않습니다.
- 신청은 **비로그인 생성 1회만** 허용(같은 키 덮어쓰기·수정·삭제 불가), 읽기는 임원만 가능합니다.

## 보안 규칙 (`database.rules.json`의 `winterOuting`)

- **읽기**: `금천중앙교회` 워크스페이스(`-P9OF-6QnlOAiFn5wj1t`)의 **관리자·최고관리자** 또는 **유초등부(`-P9OF-6QnlOAiFn5wj1u`) 소속 교사(`isTeacher=true`)** 만.
- **쓰기**
  - 임원: 상태 업데이트(`paid`·`insured`·`boarded`)·개별 삭제·명단 전체 삭제 가능.
  - 비로그인: `!data.exists()` 인 새 항목 생성만, `paid/insured/boarded=false`·동의 `true`·필수 항목·형식 검증을 통과해야 함.
- 규칙은 **실제 Firebase에 배포된 규칙을 기준으로** `winterOuting`만 추가해 동기화했습니다(이전 저장소 파일은 `database.rules.backup-20270102.json`에 백업).

## 검증 요약 (2027-01-02)

- 비로그인 REST: 유효 신청 생성 200 / 목록·상세 읽기 401 / 덮어쓰기·수정·삭제 401 / `paid:true` 생성·잘못된 형식·허용 외 플랜 401.
- 임원(관리자 계정): 라이브 대시보드에서 실시간 목록·상태 토글·CSV·전체 삭제 실동작 확인.
- 로컬 Playwright: 학부모 390×844·1280×800, 임원 390×844·1280×800 스크린샷과 기능 검수.
- 테스트로 만든 신청은 검증 후 모두 삭제합니다.
