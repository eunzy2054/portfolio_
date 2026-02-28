# 📋 개발기획서 — UI/UX 디자이너 포트폴리오 웹사이트

> **작성일**: 2026-02-28 | **버전**: 1.0

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| **프로젝트명** | UI/UX 디자이너 포트폴리오 |
| **유형** | 원페이지(Single Page) 포트폴리오 웹사이트 |
| **타겟 사용자** | 채용 담당자, 협업 파트너 |
| **언어** | 한국어 (ko) |
| **배포 환경** | Vercel (Analytics 연동 포함) |

---

## 2. 기술 스택

| 카테고리 | 기술 | 버전 |
|----------|------|------|
| Framework | Next.js (App Router, RSC) | 16.1.6 |
| Language | TypeScript | 5.7.3 |
| Runtime | React | 19.2.4 |
| Styling | Tailwind CSS + CSS Variables (oklch) | 4.2.0 |
| Animation | tw-animate-css | 1.3.3 |
| UI Library | shadcn/ui (new-york style) | — |
| Icons | Lucide React | 0.564.0 |
| Font | Inter (Google Fonts) | — |
| Analytics | @vercel/analytics | 1.6.1 |
| Package Manager | pnpm | — |

---

## 3. 사이트 구조 & 섹션 명세

```
┌─────────────────────────┐
│       Navbar            │  ← 고정 헤더, 스크롤 반응
├─────────────────────────┤
│     Hero Section        │  ← 전체 화면, 메인 카피
├─────────────────────────┤
│     About Section       │  ← 자기소개 + 4 원칙 카드
├─────────────────────────┤
│    Projects Section     │  ← 3개 프로젝트 카드
├─────────────────────────┤
│    Thinking Section     │  ← 디자인 철학 에세이
├─────────────────────────┤
│    Contact Section      │  ← CTA + 소셜 링크
├─────────────────────────┤
│       Footer            │  ← 저작권 + 링크
└─────────────────────────┘
```

---

### 3.1 Navbar — `components/navbar.tsx`

| 항목 | 상세 |
|------|------|
| **기능** | 고정(fixed) 내비게이션 바 |
| **내비 링크** | 소개 / 프로젝트 / 생각 / 연락처 |
| **스크롤 반응** | `scrollY > 20`시 배경 블러 + 하단 보더 활성화 |
| **모바일 메뉴** | 햄버거(Menu) / 닫기(X) 토글, 슬라이드 메뉴 |
| **스크롤 이동** | `scrollIntoView({ behavior: "smooth" })` |
| **접근성** | `aria-label` 적용 (주요 내비게이션 / 모바일 내비게이션) |

---

### 3.2 Hero Section — `components/hero-section.tsx`

| 항목 | 상세 |
|------|------|
| **레이아웃** | `min-h-screen`, 수직 가운데 정렬 |
| **콘텐츠** | 직무 라벨 ("UI/UX 디자이너") → 헤드라인 ("구조를 디자인합니다.") → 부제 |
| **CTA 버튼** | "프로젝트 보기" (Primary) / "소개" (Secondary) |
| **애니메이션** | 마운트 시 fade-in + slide-up (opacity + translateY) |
| **스크롤 인디케이터** | ArrowDown 아이콘 bounce 애니메이션 |

---

### 3.3 About Section — `components/about-section.tsx`

| 항목 | 상세 |
|------|------|
| **레이아웃** | 2 column grid (lg 기준) |
| **왼쪽** | 경력 소개 텍스트 (3년 UI/UX 경력, AI 기반 프로세스) |
| **오른쪽** | 4개 원칙 카드 (2×2 그리드) |
| **원칙 카드** | ① 비주얼보다 구조 우선 ② 일회성 솔루션보다 시스템 ③ 협업을 위한 디자인 ④ 데이터 기반 의사결정 |
| **애니메이션** | IntersectionObserver 기반 scroll-reveal (threshold: 0.15) |

---

### 3.4 Projects Section — `components/projects-section.tsx`

| 항목 | 상세 |
|------|------|
| **레이아웃** | 3 column 카드 그리드 (lg 기준) |
| **카드 구성** | 이미지 (4:3) → 제목 → 문제 설명 → 역할 → 성과 → CTA |
| **프로젝트 1** | "디자인 시스템 전면 개편" — 핸드오프 시간 40% 단축 |
| **프로젝트 2** | "모바일 UX 구조 개선" — 이탈률 62% → 28% |
| **프로젝트 3** | "SaaS 대시보드 리디자인" — 작업 완료 시간 35% 단축 |
| **이미지** | `/images/project-1~3.jpg` (Next.js Image, lazy loading) |
| **인터랙션** | 카드 hover 시 그림자 + 이미지 scale(1.05) |
| **CTA** | "케이스 스터디 보기" + ArrowUpRight 아이콘 |
| **애니메이션** | IntersectionObserver 기반 scroll-reveal (threshold: 0.1) |

---

### 3.5 Thinking Section — `components/thinking-section.tsx`

| 항목 | 상세 |
|------|------|
| **레이아웃** | 중앙 정렬 (max-w-2xl), 상단 border-t 구분선 |
| **콘텐츠** | "접근 방식" 라벨 → "어떻게 생각하는가" 제목 → 3단 에세이 |
| **핵심 메시지** | 확장 구조 / 협업 비용 절감 / 모호함 해결 |
| **애니메이션** | IntersectionObserver 기반 scroll-reveal (threshold: 0.2) |

---

### 3.6 Contact Section — `components/contact-section.tsx`

| 항목 | 상세 |
|------|------|
| **레이아웃** | 중앙 정렬 (max-w-lg), 상단 border-t 구분선 |
| **콘텐츠** | "함께 일해요" 제목 + 협업 안내 |
| **CTA 버튼** | "이메일 보내기" (`mailto:hello@example.com`) / "링크드인" (외부 링크) |
| **아이콘** | Mail / Linkedin (Lucide) |
| **애니메이션** | IntersectionObserver 기반 scroll-reveal (threshold: 0.2) |

---

### 3.7 Footer — `components/footer.tsx`

| 항목 | 상세 |
|------|------|
| **콘텐츠** | ©{연도} 포트폴리오 + 이메일/링크드인 링크 |
| **레이아웃** | 모바일: 세로 정렬, SM+: 가로 양끝 정렬 |

---

## 4. 디자인 시스템

### 4.1 색상 체계 (oklch 기반)

| 변수 | Light 모드 | Dark 모드 |
|------|-----------:|----------:|
| `--background` | oklch(0.99 0 0) ≈ `#FDFDFD` | oklch(0.13 0 0) ≈ `#1A1A1A` |
| `--foreground` | oklch(0.13 0 0) ≈ `#1A1A1A` | oklch(0.96 0 0) ≈ `#F5F5F5` |
| `--muted-foreground` | oklch(0.45 0 0) ≈ `#6B6B6B` | oklch(0.65 0 0) ≈ `#999999` |
| `--accent` | oklch(0.55 0.05 250) 블루 | oklch(0.65 0.06 250) 블루 |
| `--border` | oklch(0.91 0 0) | oklch(0.25 0 0) |
| `--card` | oklch(1 0 0) `#FFFFFF` | oklch(0.17 0 0) |

### 4.2 타이포그래피

| 요소 | 스타일 |
|------|--------|
| **폰트** | Inter (variable font, `--font-inter`) |
| **H1** | `text-4xl` → `md:text-5xl` → `lg:text-6xl`, `font-semibold`, `tracking-tight` |
| **H2** | `text-3xl` → `md:text-4xl`, `font-semibold`, `tracking-tight` |
| **H3** | `text-sm` ~ `text-base`, `font-semibold` |
| **Body** | `text-lg`, `leading-relaxed` |
| **Label** | `text-sm`, `uppercase`, `tracking-widest`, `font-medium` |

### 4.3 레이아웃 토큰

| 토큰 | 값 |
|------|-----|
| **컨텐츠 최대 너비** | `max-w-[1200px]` |
| **좌우 패딩** | `px-6` / `lg:px-8` |
| **섹션 수직 패딩** | `py-24` / `lg:py-32` |
| **Border Radius** | `0.75rem` (기본) |

---

## 5. 인터랙션 & 애니메이션

| 유형 | 설명 | 적용 위치 |
|------|------|-----------|
| **Scroll Reveal** | IntersectionObserver → opacity 0→1, translateY 8→0 | About, Projects, Thinking, Contact |
| **Mount Animation** | 초기 렌더링 시 opacity + translateY 애니메이션 | Hero Section |
| **Scroll Indicator** | `animate-bounce` | Hero 하단 화살표 |
| **Navbar Transition** | 스크롤 시 배경 블러/보더 전환 (300ms) | Navbar |
| **Hover Effects** | 카드 그림자, 이미지 확대, 텍스트 색상 변환 | 프로젝트 카드, 네비 링크 |
| **Smooth Scroll** | `scrollIntoView({ behavior: "smooth" })` | 모든 네비게이션 링크 |

---

## 6. 반응형 디자인

| 브레이크포인트 | 적용 |
|:-------------:|------|
| **모바일** (default) | 1 column, 햄버거 메뉴, `text-4xl` 제목 |
| **sm** (640px) | 원칙 카드 2 column, Footer 가로 정렬 |
| **md** (768px) | 데스크탑 내비, 프로젝트 2 column, H1 `text-5xl` |
| **lg** (1024px) | About 2 column, 프로젝트 3 column, H1 `text-6xl`, 섹션 `py-32` |

---

## 7. SEO & 메타데이터

| 항목 | 설정 |
|------|------|
| **title** | `포트폴리오 — UI/UX 디자이너` |
| **description** | 빠른 프로덕션 환경에서 브랜드 일관성을 유지하는 확장 가능한 UI 시스템과 운영 구조를 디자인합니다. |
| **html lang** | `ko` |
| **viewport** | `width=device-width, initialScale=1` |
| **themeColor** | `#f9f9f9` |
| **Favicons** | 라이트/다크 모드별 PNG + SVG + Apple Touch Icon |

---

## 8. 파일 구조

```
📁 프로젝트 루트
├── 📁 app/
│   ├── globals.css            ← 디자인 토큰 (Light/Dark 테마 변수)
│   ├── layout.tsx             ← RootLayout (Inter 폰트, 메타데이터, Analytics)
│   └── page.tsx               ← 메인 페이지 (컴포넌트 조립)
├── 📁 components/
│   ├── navbar.tsx             ← 고정 네비게이션 바
│   ├── hero-section.tsx       ← 히어로 섹션
│   ├── about-section.tsx      ← 소개 섹션
│   ├── projects-section.tsx   ← 프로젝트 섹션
│   ├── thinking-section.tsx   ← 접근 방식 섹션
│   ├── contact-section.tsx    ← 연락처 섹션
│   ├── footer.tsx             ← 푸터
│   ├── theme-provider.tsx     ← 다크 모드 Provider (미사용)
│   └── 📁 ui/                ← shadcn/ui 컴포넌트 57개
├── 📁 hooks/
│   ├── use-mobile.ts          ← 모바일 감지 훅
│   └── use-toast.ts           ← 토스트 알림 훅
├── 📁 lib/
│   └── utils.ts               ← 유틸리티 (cn 함수 등)
├── 📁 public/
│   ├── 📁 images/             ← 프로젝트 이미지 3장
│   ├── icon.svg / *.png       ← Favicons
│   └── placeholder-*.{jpg,svg,png}
└── 📁 styles/
    └── globals.css             ← ⚠️ 중복 CSS 파일
```

---

## 9. ⚠️ 놓친 부분 & 개선 필요 사항

### 🔴 필수 수정 (Critical)

| # | 항목 | 현재 상태 | 필요 작업 |
|:-:|------|-----------|-----------|
| 1 | **다크 모드 미작동** | `theme-provider.tsx` 존재하지만 `layout.tsx`에서 미사용 | `<ThemeProvider>` 래핑 + 다크 모드 토글 버튼 추가 |
| 2 | **플레이스홀더 이메일** | `hello@example.com` 하드코딩 | 실제 이메일 주소로 변경 |
| 3 | **플레이스홀더 링크드인** | `https://linkedin.com` 하드코딩 | 실제 프로필 URL로 변경 |
| 4 | **케이스 스터디 링크 미연결** | `<button>`으로만 존재, 어디로도 연결 안 됨 | 상세 페이지 또는 외부 링크 연결 |
| 5 | **프로젝트 이미지 확인** | 제공된 이미지가 실제 프로젝트 이미지인지 미확인 | 실제 프로젝트 스크린샷/목업으로 교체 |

---

### 🟡 권장 개선 (Recommended)

| # | 항목 | 설명 |
|:-:|------|------|
| 6 | **OG 메타 태그 부재** | 소셜 미디어 공유 시 미리보기 미표시 → `og:image`, `og:title`, `og:description` 추가 |
| 7 | **구조화 데이터 (JSON-LD)** | 검색 엔진 최적화 → Person / Portfolio 스키마 추가 권장 |
| 8 | **CSS 중복 파일** | `app/globals.css` + `styles/globals.css` 두 개 존재 → 정리 필요 |
| 9 | **이미지 alt 텍스트** | 프로젝트 이미지 alt가 제목만 사용 → 더 설명적인 대체 텍스트 |
| 10 | **로딩 상태 (Skeleton)** | 이미지/콘텐츠 로딩 시 스켈레톤 UI 미적용 |
| 11 | **에러 페이지** | `error.tsx`, `not-found.tsx` 등 에러 바운더리 부재 |
| 12 | **robots.txt / sitemap.xml** | SEO 크롤링 가이드 파일 부재 |
| 13 | **접근성 (a11y)** | 키보드 탐색, focus 스타일, skip navigation 미구현 |
| 14 | **성능 최적화** | 컴포넌트 lazy loading, Hero 이미지 `priority` 속성 미지정 |

---

### 🟢 선택 추가 기능 (Nice-to-have)

| # | 항목 | 설명 |
|:-:|------|------|
| 15 | **스크롤 프로그레스 바** | 페이지 상단 스크롤 위치 프로그레스 바 |
| 16 | **네비 활성 상태** | 현재 보고 있는 섹션의 네비 링크 하이라이트 |
| 17 | **다국어 지원 (i18n)** | 한국어/영어 전환 기능 |
| 18 | **이력서 다운로드** | PDF 이력서 다운로드 버튼 |
| 19 | **프로젝트 필터링** | 카테고리별 프로젝트 필터 |
| 20 | **블로그 / 아티클** | Thinking 섹션 확장 블로그 |
| 21 | **연락 폼 (Contact Form)** | 인라인 폼 + 서버 액션 |
| 22 | **커서 애니메이션** | 인터랙티브 커서 효과 |
| 23 | **패럴렉스 효과** | Hero 배경 스크롤 패럴렉스 |

---

## 10. 미사용 리소스 정리

> `components/ui/` 디렉토리에 shadcn/ui 컴포넌트 **57개**가 설치되어 있지만,
> 메인 컴포넌트에서 직접 사용하는 것은 일부입니다.
> Tree-shaking이 적용되므로 번들 크기에는 영향이 없지만, 코드 관리 측면에서 미사용 컴포넌트 정리를 권장합니다.

---

## 11. ✅ 배포 전 체크리스트

- [ ] 실제 이메일 / 링크드인 URL 교체
- [ ] 프로젝트 이미지 교체 (실제 포트폴리오)
- [ ] 케이스 스터디 상세 페이지 또는 외부 링크 연결
- [ ] 다크 모드 ThemeProvider 활성화 여부 결정
- [ ] OG 이미지 생성 및 메타 태그 추가
- [ ] `robots.txt` / `sitemap.xml` 추가
- [ ] `error.tsx` / `not-found.tsx` 에러 페이지 추가
- [ ] Lighthouse 성능·접근성 검사 통과
- [ ] 모바일 / 태블릿 / 데스크탑 크로스 브라우저 테스트
- [ ] Vercel 프로덕션 배포 설정 확인
