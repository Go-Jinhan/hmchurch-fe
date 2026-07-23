# 프로젝트 전역 규칙 (GEMINI.md)

## Git 및 브랜치 배포 규칙

- **원격 Push 시 main 동기화**: `origin`에 푸시할 때(`dev` 브랜치 작업 시)는 항상 로컬 `main` 브랜치를 `dev`에 맞춰 업데이트하고, `origin/dev`와 `origin/main` 두 원격 브랜치 모두에 푸시하여 함께 동기화한다.
- **커밋 메시지 규칙**:
  - `Co-Authored-By` 라인 절대 금지
  - 커밋 메시지(제목, 본문)에 이모지 사용 금지
  - Conventional Commits 형식 준수 (타입: 영어, 제목: 한국어)
