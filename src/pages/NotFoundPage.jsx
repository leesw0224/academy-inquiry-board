import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <h1 style={{ fontSize: '42px', margin: '0 0 8px', color: '#1e293b' }}>404</h1>
      <p style={{ fontSize: '16px', color: '#64748b', marginBottom: '20px' }}>
        요청하신 페이지를 찾을 수 없습니다.
      </p>
      <Link to="/">
        <Button>대시보드로 이동</Button>
      </Link>
    </div>
  )
}