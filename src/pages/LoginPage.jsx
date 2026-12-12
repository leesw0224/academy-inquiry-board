import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import { useAuth } from '../hooks/useAuth'

export default function LoginPage() {
  const { isAuthed, signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/inquiries'

  // 이미 로그인한 상태로 /login에 오면 바로 목록으로
  if (isAuthed) return <Navigate to={redirectTo} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !pw) {
      setError('이메일과 비밀번호를 모두 입력해 주세요.')
      return
    }
    setSubmitting(true)
    const message = await signIn(email, pw)
    setSubmitting(false)
    if (message) {
      setError('이메일 또는 비밀번호가 올바르지 않습니다.')
      return
    }
    navigate(redirectTo, { replace: true })
  }

  return (
    <div style={{ maxWidth: '380px', margin: '60px auto', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h1 style={{ marginTop: 0, fontSize: '20px' }}>관리자 로그인</h1>
      <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
        SW전략영수전문학원 상담 내역 관리를 위해 관리자 계정으로 로그인하세요.
      </p>
      <form onSubmit={handleSubmit}>
        <Input
          label="관리자 이메일"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setError('')
          }}
          placeholder="admin@example.com"
          required
        />
        <Input
          label="비밀번호"
          type="password"
          value={pw}
          onChange={(e) => {
            setPw(e.target.value)
            setError('')
          }}
          placeholder="비밀번호 입력"
          error={error}
          required
        />
        <Button type="submit" disabled={submitting} style={{ width: '100%' }}>
          {submitting ? '로그인 중...' : '로그인'}
        </Button>
      </form>
    </div>
  )
}
