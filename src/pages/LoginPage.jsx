import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'

export default function LoginPage({ onLogin }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!pw.trim()) {
      setError('비밀번호를 입력해 주세요.')
      return
    }
    const ok = onLogin(pw)
    if (ok) {
      navigate('/inquiries')
    } else {
      setError('관리자 비밀번호가 일치하지 않습니다.')
    }
  }

  return (
    <div style={{ maxWidth: '380px', margin: '60px auto', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '8px', backgroundColor: '#fff' }}>
      <h1 style={{ marginTop: 0, fontSize: '20px' }}>관리자 로그인</h1>
      <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
        SW전략영수전문학원 상담 내역 관리를 위해 비밀번호를 입력하세요.
      </p>
      <form onSubmit={handleSubmit}>
        <Input
          label="관리자 비밀번호"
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
        <Button type="submit" style={{ width: '100%' }}>
          로그인
        </Button>
      </form>
    </div>
  )
}