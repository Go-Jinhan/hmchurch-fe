# 분당한마음개혁교회 홈페이지

![Next.js](https://img.shields.io/badge/Next.js-16.2-000000?logo=nextdotjs&logoColor=white&labelColor=000000)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&labelColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white&labelColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white&labelColor=06B6D4)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?logo=threedotjs&logoColor=white&labelColor=000000)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-0055FF?logo=framer&logoColor=white&labelColor=0055FF)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?logo=eslint&logoColor=white&labelColor=4B32C3)

분당한마음개혁교회(Hanmaum Reformed Church)의 공식 온라인 성도 안내 및 웰컴 플랫폼입니다. 본 웹사이트는 교회의 신앙 고백과 정체성을 알리고, 바른 교리와 성경적 예배를 찾는 예배자들을 올바르게 안내하기 위해 구축되었습니다.

## 📸 스크린샷

> 아래 이미지는 자리표시자입니다. 실제 캡처를 `docs/images/` 폴더에 같은 이름으로 추가하면 표시됩니다.

| 홈 | 교회 소개 | 목사님 소개 |
|---|---|---|
| ![홈](docs/images/home.png) | ![교회 소개](docs/images/about.png) | ![목사님 소개](docs/images/pastor.png) |

| 예배 안내 | 찾아오시는 길 | 오직 AI (OZic) |
|---|---|---|
| ![예배 안내](docs/images/services.png) | ![찾아오시는 길](docs/images/contact.png) | ![오직 AI](docs/images/ozic.png) |

## 🛠 기술 스택

| 구분 | 기술 | 설명 |
|---|---|---|
| 프레임워크 | Next.js 16.2 (App Router) | 라우팅, 서버/클라이언트 컴포넌트, API Route |
| UI 라이브러리 | React 19 | 컴포넌트 기반 UI |
| 언어 | TypeScript 5 | 정적 타입 |
| 스타일 | Tailwind CSS 4 | 유틸리티 기반 스타일링 (`@tailwindcss/postcss`) |
| 애니메이션 | Framer Motion 12 | 인트로 슬라이딩 도어, 전환 모션 |
| 3D | Three.js 0.187 | 3D 모델·그래픽 표현 (`public/models`) |
| 아이콘 | lucide-react | 아이콘 세트 |
| 이미지 캡처 | html-to-image | DOM을 이미지로 변환 |
| 브라우저 자동화 | Playwright | 화면 검증·스크립트 |
| 품질 관리 | ESLint 9 + eslint-config-next | 정적 분석 |

> 이 프로젝트의 Next.js는 기존 버전과 변경점이 있습니다. 코드를 작성하기 전 `node_modules/next/dist/docs/`의 가이드를 확인하세요.

## 📁 프로젝트 구조

```text
hmchurch-fe/
├── public/                  # 정적 자원 (images, videos, models, 아이콘)
├── scripts/                 # 보조 스크립트
├── AI_GUIDE/                # 기획 문서
├── src/
│   ├── app/                 # App Router 페이지 및 API Route
│   │   ├── about/           # 교회 소개
│   │   ├── pastor/          # 목사님 소개
│   │   ├── services/        # 예배 및 훈련 안내
│   │   ├── contact/         # 찾아오시는 길
│   │   ├── doctrines/       # 교리 안내
│   │   ├── ozic/            # 오직 AI
│   │   ├── login/ signup/ mypage/ admin/   # 계정·관리
│   │   ├── privacy/         # 개인정보 처리방침
│   │   └── api/             # bible, bug-report, error-report
│   ├── components/          # 화면별 UI 컴포넌트 (hero, home, about, ozic, ...)
│   ├── data/                # 정적 데이터 (성경, 교리, 링크, 저서 등)
│   ├── hooks/               # 커스텀 훅 (useTheme, useIsMobile, ...)
│   └── lib/                 # API 클라이언트, 유틸리티, 모니터링
├── next.config.ts
├── tsconfig.json
└── package.json
```

## 🚀 로컬 설치 및 실행

### 사전 요구사항

- Node.js 20 이상
- npm

### 설치 및 실행

```bash
# 1. 저장소 복제
git clone https://github.com/Go-Jinhan/hmchurch-fe.git
cd hmchurch-fe

# 2. 의존성 설치
npm install

# 3. 환경 변수 파일 생성 (아래 표 참고)
touch .env.local

# 4. 개발 서버 실행 (http://localhost:3000)
npm run dev
```

### 환경 변수

`.env.local`에 필요에 따라 설정합니다. 값은 저장소에 커밋하지 않습니다.

| 변수 | 용도 |
|---|---|
| `NEXT_PUBLIC_API_URL` | 백엔드 API 주소 (로그인, 오직 AI 등) |
| `DISCORD_BUG_REPORT_WEBHOOK_URL` | 버그 제보 알림 웹훅 |
| `DISCORD_ERROR_WEBHOOK_URL` | 에러 리포트 알림 웹훅 |

### 주요 스크립트

| 명령 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |

## 🎯 왜 만들었나요? (구축 목적)

1. **역사적 개혁주의 정체성 선포**
   현대 교회의 세속화와 인위적인 유행 속에서, '오직 성경(Sola Scriptura)'의 원리와 역사적 장로교 표준 신앙고백(웨스트민스터)에 기초한 전통 신앙의 가치를 명확히 공표하기 위함입니다.
2. **방황하는 예배자들을 위한 신뢰성 있는 이정표**
   바른 교리와 성경적인 예배 질서를 찾기 위해 신중하게 고민하며 교회를 찾고 있는 그리스도인들에게, 교회의 신학 계보와 예배 시간 및 교육과정을 가식 없이 투명하게 제공하여 바른 선택을 돕습니다.
3. **온라인 성도와의 유기적인 소통 채널 일원화**
   원거리 및 해외 거주 성도들을 위해 실시간 유튜브 공예배 및 교인 커뮤니티(네이버 카페) 등 흩어져 있는 교회의 소통 창구를 깔끔하게 정돈하여 제공합니다.

## 📖 어떤 내용들이 포함되어 있나요?

웹사이트는 분당한마음개혁교회를 깊이 이해할 수 있도록 유기적으로 연결된 5개의 핵심 안내 영역으로 구성되어 있습니다.

### 1. 홈 (메인 화면)
* **예배 비전 선포**: 슬라이딩 도어가 열리며 나타나는 웅장한 인트로 모션과 함께 "성경을 배우고 성경대로 예배하는" 교회의 핵심 비전을 선포합니다.
* **3대 비전 카드**: 개혁 교회의 3대 핵심 강령(오직 성경, 웨스트민스터 신앙고백, 강해설교와 공예배)을 상징적인 색상 포인트(버건디, 골드, 그린)와 함께 시각화했습니다.
* **소통 채널 퀵 링크**: 유튜브 예배 채널 및 공식 네이버 카페로 즉시 연결되는 창구를 제공합니다.

### 2. 교회 소개 (About)
* **신앙고백 문서 안내**: 교회가 신앙의 표준으로 믿고 따르는 역사적 고백서들(사도신경, 니케아 신조, 하이델베르크 요리문답, 웨스트민스터 신앙고백서 등)을 체계적으로 안내합니다.
* **믿음의 계보 (Theological Lineage)**: 어거스틴, 칼빈, 카이퍼, 바빙크로 이어지는 정통 역사적 개혁주의 신학 선조들의 계보를 일목요연하게 시각화하여 신학적 신뢰성을 증명합니다.

### 3. 목사님 소개 (Pastor Greeting)
* **목회 서신**: 교인들과 방문자들을 맞이하는 담임 신원균 목사(조직신학 Ph.D.)의 따뜻하고 견고한 목회 철학이 담긴 인사를 읽을 수 있습니다.
* **주요 저서 목록**: 목사님이 저술한 주요 저서(웨스트민스터 소요리문답 해설, 장로교 정치제도 등)의 해설과 책 표지 그래픽을 제공하여 교리를 배우고자 하는 성도들의 학구열을 돕습니다.

### 4. 예배 및 훈련 안내 (Services & Education)
* **예배 시간표**: 주일 오전/오후 예배, 교리문답, 수요예배 등의 상세 일정과 대상을 직관적인 테이블 형식으로 제공합니다.
* **예배적 차별점**: 찬송가 편곡이나 인간의 연출을 배제한 성경봉독, 강해설교, 시편찬송 등 공예배의 정돈된 질서와 차별점을 설명합니다.
* **교리 교육 커리큘럼**: 신앙의 뼈대를 세우기 위해 매주 진행되는 6가지 핵심 교리 교과 과정(소요리문답, 조직신학, 교회사 등)을 체계적으로 보여줍니다.

### 5. 찾아오시는 길 (Location)
* **교통수단 및 위치 정보**: 성도가 안전하게 교회를 방문할 수 있도록 대중교통 노선 및 첫 방문자를 위한 상세 안내를 수록했습니다.
* **실시간 스마트 지도 연동**: 방문자가 모바일에서 즉시 내비게이션을 켤 수 있도록 국내외 대표 지도 API(네이버 지도, 카카오맵, 구글 지도)의 길찾기 링크를 다이렉트로 연동했습니다.
