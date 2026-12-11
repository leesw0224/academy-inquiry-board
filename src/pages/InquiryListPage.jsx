import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import InquiryCard from '../components/InquiryCard'
import Loading from '../components/Loading'
import { useReservations } from '../hooks/useReservations'

export default function InquiryListPage() {
  const { reservations, loading, error, refetch, updateReservation } = useReservations()
  const [statusFilter, setStatusFilter] = useState('전체')
  const [keyword, setKeyword] = useState('')

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateReservation(id, { status: newStatus })
    } catch (err) {
      alert('상태 변경 실패: ' + err.message)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorState message={error} onRetry={refetch} />

  const filtered = reservations.filter((item) => {
    const matchStatus = statusFilter === '전체' || (item.status || '대기') === statusFilter
    const matchKeyword =
      !keyword.trim() ||
      item.student_name?.includes(keyword.trim()) ||
      item.phone?.includes(keyword.trim())
    return matchStatus && matchKeyword
  })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h1 style={{ margin: 0, fontSize: '22px' }}>상담·문의 전체 목록 ({filtered.length}건)</h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="secondary" onClick={refetch}>새로고침</Button>
          <Link to="/inquiries/new"><Button>+ 신규 등록</Button></Link>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          {['전체', '대기', '확정', '상담완료', '취소'].map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                backgroundColor: statusFilter === tab ? '#1e293b' : '#ffffff',
                color: statusFilter === tab ? '#ffffff' : '#334155',
                cursor: 'pointer',
                fontSize: '13px',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="학생명 또는 연락처 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ padding: '7px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px', width: '210px' }}
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          message="조건에 해당하는 상담 내역이 없습니다."
          action={<Link to="/inquiries/new"><Button>새 상담 등록하기</Button></Link>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map((item) => (
            <InquiryCard key={item.id} item={item} onStatusChange={handleStatusChange} />
          ))}
        </div>
      )}
    </div>
  )
}