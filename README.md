# SW전략영수전문학원 상담·문의 관리 보드 (`academy-inquiry-board`)

학원 홈페이지(`sw-academy-web`)의 Supabase DB(`reservations` 테이블)와 연동하여, 원장이 상담 예약·문의 내역을 조회·등록·수정·삭제(CRUD)할 수 있는 React SPA 관리자 웹 서비스입니다.

- 배포 URL: https://academy-inquiry-board.vercel.app

## 기술 스택
- **Frontend:** React 19, Vite, React Router (`react-router-dom`)
- **Backend / DB:** Supabase (`@supabase/supabase-js`) — Database + Auth
- **Deployment:** Vercel

## 주요 기능 및 라우트 구성
- `/` : 상담 현황 대시보드 (상태별 건수 요약 및 최신 접수 3건)
- `/login` : 관리자 로그인 (Supabase Auth 이메일·비밀번호)
- `/inquiries` : 상담·문의 전체 목록, 상태별 필터링, 학생명/연락처 검색, 상태 즉시 변경
- `/inquiries/new` : 신규 상담·문의 등록 폼 (필수값 유효성 검증 및 제출 중 상태 표시)
- `/inquiries/:id` : 상담 상세 조회, 정보 수정 폼 전환, 삭제
- `*` : 잘못된 경로 접근 시 404 Not Found 페이지

`/login`과 `*`를 제외한 모든 라우트는 보호 라우트(`ProtectedRoute`)로, 로그인하지 않으면 `/login`으로 이동하고 로그인 후 원래 주소로 돌아옵니다.

## 인증과 전역 상태 (보너스 과제 1·3)
- **Supabase Auth:** 비밀번호를 브라우저 코드에 두지 않고 Supabase가 서버에서 확인합니다. 로그인하면 이후 DB 요청에 토큰이 실리고, DB의 RLS 정책이 관리자 계정인지 판단해 데이터 접근을 허용합니다.
- **전역 상태(Context):** `AuthProvider`가 로그인 세션을 앱 전체에 제공하고, `Header`·`ProtectedRoute`·`LoginPage`가 `useAuth()` 훅으로 같은 상태를 읽습니다. 로그인/로그아웃 시 `onAuthStateChange` 이벤트로 상태가 바뀌어 관련 화면이 함께 다시 렌더링됩니다.

## 폴더 구조
- `src/lib/` : Supabase 클라이언트 초기화 (`supabase.js`)
- `src/context/` : 로그인 세션 전역 상태 (`authContext.js`, `AuthProvider.jsx`)
- `src/hooks/` : 커스텀 훅 (`useReservations`, `useReservationDetail`, `useAuth`)
- `src/components/` : 재사용 가능한 UI 컴포넌트 (`Header`, `Button`, `Input`, `StatusBadge`, `Loading`, `EmptyState`, `ErrorState`, `InquiryCard`, `InquiryForm`)
- `src/pages/` : 라우트 단위 페이지 컴포넌트 (`HomePage`, `LoginPage`, `InquiryListPage`, `InquiryDetailPage`, `InquiryCreatePage`, `NotFoundPage`)

## 로컬 설치 및 실행 방법
1. 저장소 클론 및 패키지 설치
   ```bash
   git clone https://github.com/leesw0224/academy-inquiry-board.git
   cd academy-inquiry-board
   npm install
   ```
2. 프로젝트 루트에 `.env` 파일을 만들고 Supabase 프로젝트 값을 입력 (`.env`는 `.gitignore`에 포함되어 GitHub에 올라가지 않음)
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. 개발 서버 실행 후 브라우저에서 `http://localhost:5173` 접속
   ```bash
   npm run dev
   ```
4. 배포용 빌드
   ```bash
   npm run build
   ```

로그인에는 Supabase 프로젝트의 **Authentication → Users**에 등록된 관리자 계정이 필요합니다.
