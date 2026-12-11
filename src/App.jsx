import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import InquiryCreatePage from './pages/InquiryCreatePage'
import InquiryDetailPage from './pages/InquiryDetailPage'
import InquiryListPage from './pages/InquiryListPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

const ADMIN_PW = import.meta.env.VITE_ADMIN_PASSWORD

function ProtectedRoute({ isAuthed, children }) {
  if (!isAuthed) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const [isAuthed, setIsAuthed] = useState(() => sessionStorage.getItem('academy_admin') === 'true')

  const handleLogin = (password) => {
    if (password === ADMIN_PW) {
      sessionStorage.setItem('academy_admin', 'true')
      setIsAuthed(true)
      return true
    }
    return false
  }

  const handleLogout = () => {
    sessionStorage.removeItem('academy_admin')
    setIsAuthed(false)
  }

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif', color: '#0f172a' }}>
        <Header isAuthed={isAuthed} onLogout={handleLogout} />
        <main style={{ maxWidth: '960px', margin: '0 auto', padding: '0 20px 60px' }}>
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute isAuthed={isAuthed}>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route
              path="/inquiries"
              element={
                <ProtectedRoute isAuthed={isAuthed}>
                  <InquiryListPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/inquiries/new"
              element={
                <ProtectedRoute isAuthed={isAuthed}>
                  <InquiryCreatePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/inquiries/:id"
              element={
                <ProtectedRoute isAuthed={isAuthed}>
                  <InquiryDetailPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}