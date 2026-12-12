import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Loading from './components/Loading'
import AuthProvider from './context/AuthProvider'
import { useAuth } from './hooks/useAuth'
import HomePage from './pages/HomePage'
import InquiryCreatePage from './pages/InquiryCreatePage'
import InquiryDetailPage from './pages/InquiryDetailPage'
import InquiryListPage from './pages/InquiryListPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

// 보호 라우트: 로그인하지 않았으면 /login으로 보내고, 로그인 후 원래 가려던 주소로 돌아오게 한다.
function ProtectedRoute({ children }) {
  const { isAuthed, checking } = useAuth()
  const location = useLocation()

  if (checking) return <Loading message="로그인 상태를 확인하는 중입니다..." />
  if (!isAuthed) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif', color: '#0f172a' }}>
          <Header />
          <main style={{ maxWidth: '960px', margin: '0 auto', padding: '0 20px 60px' }}>
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <HomePage />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<LoginPage />} />
              <Route
                path="/inquiries"
                element={
                  <ProtectedRoute>
                    <InquiryListPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inquiries/new"
                element={
                  <ProtectedRoute>
                    <InquiryCreatePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/inquiries/:id"
                element={
                  <ProtectedRoute>
                    <InquiryDetailPage />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </AuthProvider>
  )
}
