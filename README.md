# SW전략영수전문학원 상담·문의 관리 보드 (`academy-inquiry-board`)

학원 홈페이지(`sw-academy-web`)의 Supabase DB(`reservations` 테이블)와 연동하여, 원장님 및 강사진이 상담 예약·문의 내역을 조회·등록·수정·삭제(CRUD)할 수 있는 React SPA 관리자 웹 서비스입니다.

## 기술 스택
- **Frontend:** React 19, Vite, React Router (`react-router-dom`)
- **Backend / DB:** Supabase (`@supabase/supabase-js`)
- **Deployment:** Vercel

## 주요 기능 및 라우트 구성
- `/` : 상담 현황 대시보드 (상태별 건수 요약 및 최신 접수 3건)
- `/login` : 관리자 비밀번호 인증 화면
- `/inquiries` : 상담·문의 전체 목록, 상태별 필터링, 학생명/연락처 검색, 상태 즉시 변경
- `/inquiries/new` : 신규 상담·문의 등록 폼 (필수값 유효성 검증 및 제출 중 상태 표시)
- `/inquiries/:id` : 상담 상세 조회, 정보 수정 폼 전환, 삭제
- `*` : 잘못된 경로 접근 시 404 Not Found 페이지

## 폴더 구조
- `src/lib/` : Supabase 클라이언트 초기화 (`supabase.js`)
- `src/hooks/` : 데이터 조회 및 CRUD 상태 관리 커스텀 훅 (`useReservations`, `useReservationDetail`)
- `src/components/` : 재사용 가능한 UI 컴포넌트 (`Header`, `Button`, `Input`, `StatusBadge`, `Loading`, `EmptyState`, `ErrorState`, `InquiryCard`, `InquiryForm`)
- `src/pages/` : 라우트 단위 페이지 컴포넌트 (`HomePage`, `LoginPage`, `InquiryListPage`, `InquiryDetailPage`, `InquiryCreatePage`, `NotFoundPage`)

## 로컬 설치 및 실행 방법
1. 저장소 클론 및 패키지 설치
   ```bash
   git clone [https://github.com/leesw0224/academy-inquiry-board.git](https://github.com/leesw0224/academy-inquiry-board.git)
   cd academy-inquiry-board
   npm install