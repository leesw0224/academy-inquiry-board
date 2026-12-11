import { Link } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'
import { useReservations } from '../hooks/useReservations'

export default function HomePage() {
  const { reservations, loading, error, refetch } = useReservations()

  if (loading) return <Loading message="상담 현황을 집계하는 중입니다..." />
  if (error) return <ErrorState message={error} onRetry={refetch} />

  const counts = {
    전체: reservations.length,
    대기: reservations.filter((r) => (r.status || '대기') === '대기').length,
    확정: reservations.filter((r) => r.status === '확정').length,
    상담완료: reservations.filter((r) => r.status === '상담완료').length,
  }

  const recent = reservations.slice(0, 3)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '22px' }}>상담 현황 대시보드</h1>
        <Link to="/inquiries/new">
          <Button>+ 신규 상담 등록</Button>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '28px' }}>
        {Object.entries(counts).map(([label, count]) => (
          <div key={label} style={{ padding: '16px', border: '1px solid #e2e8f0', borderRadius: '8px', backgroundColor: '#fff' }}>
            <div style={{ fontSize: '13px', color: '#64748b', marginBottom: '4px' }}>{label}</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a' }}>{count}건</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '17px' }}>최근 접수된 상담 (최신 3건)</h2>
        <Link to="/inquiries" style={{ fontSize: '14px', color: '#2563eb' }}>전체 목록 보기 →</Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState message="아직 등록된 상담 내역이 없습니다." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {recent.map((item) => (
            <Link
              key={item.id}
              to={`/inquiries/${item.id}`}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 16px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                textDecoration: 'none',
                color: '#0f172a',
                backgroundColor: '#fff',
              }}
            >
              <span>
                <strong>{item.student_name}</strong> ({item.grade}) · {item.date} {item.time}
              </span>
              <StatusBadge status={item.status || '대기'} />
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}