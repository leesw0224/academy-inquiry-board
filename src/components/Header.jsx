import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'

export default function Header() {
  // props로 받지 않고 전역 Context에서 로그인 상태를 바로 읽는다
  const { isAuthed, user, signOut } = useAuth()
  const location = useLocation()

  const navLinkStyle = (path) => ({
    textDecoration: 'none',
    fontWeight: location.pathname === path ? '700' : '500',
    color: location.pathname === path ? '#0f172a' : '#64748b',
    padding: '6px 10px',
    borderRadius: '6px',
    backgroundColor: location.pathname === path ? '#f1f5f9' : 'transparent',
  })

  return (
    <header style={{ borderBottom: '1px solid #e2e8f0', backgroundColor: '#ffffff', marginBottom: '28px' }}>
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          padding: '14px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <Link to="/" style={{ textDecoration: 'none', fontWeight: '800', fontSize: '18px', color: '#0f172a' }}>
          SW전략영수전문학원 관리보드
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
          <Link to="/" style={navLinkStyle('/')}>대시보드</Link>
          <Link to="/inquiries" style={navLinkStyle('/inquiries')}>상담 목록</Link>
          <Link to="/inquiries/new" style={navLinkStyle('/inquiries/new')}>+ 신규 등록</Link>
          {isAuthed ? (
            <>
              <span style={{ color: '#64748b', fontSize: '12px' }}>{user?.email}</span>
              <Button variant="secondary" onClick={signOut} style={{ padding: '6px 12px', fontSize: '13px' }}>
                로그아웃
              </Button>
            </>
          ) : (
            <Link to="/login" style={navLinkStyle('/login')}>로그인</Link>
          )}
        </nav>
      </div>
    </header>
  )
}