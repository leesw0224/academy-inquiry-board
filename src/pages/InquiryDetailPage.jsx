import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import InquiryForm from '../components/InquiryForm'
import Loading from '../components/Loading'
import StatusBadge from '../components/StatusBadge'
import { useReservationDetail, useReservations } from '../hooks/useReservations'

export default function InquiryDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { reservation, setReservation, loading, error, refetch } = useReservationDetail(id)
  const { updateReservation, deleteReservation } = useReservations()
  const [isEditing, setIsEditing] = useState(false)

  if (loading) return <Loading message="상세 정보를 불러오는 중입니다..." />
  if (error) return <ErrorState message={error} onRetry={refetch} />
  if (!reservation) {
    return (
      <EmptyState
        message="해당 상담 내역을 찾을 수 없습니다."
        action={<Link to="/inquiries"><Button>목록으로 돌아가기</Button></Link>}
      />
    )
  }

  const handleUpdate = async (formData) => {
    const updated = await updateReservation(id, {
      student_name: formData.student_name.trim(),
      grade: formData.grade.trim(),
      date: formData.date,
      time: formData.time,
      phone: formData.phone.trim(),
      status: formData.status,
      note: formData.note.trim(),
    })
    setReservation(updated)
    setIsEditing(false)
  }

  const handleDelete = async () => {
    if (!window.confirm(`${reservation.student_name} 학생의 상담 내역을 정말 삭제할까요?`)) return
    try {
      await deleteReservation(id)
      navigate('/inquiries')
    } catch (err) {
      alert('삭제 실패: ' + err.message)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Link to="/inquiries" style={{ textDecoration: 'none', color: '#475569', fontSize: '14px' }}>
          ← 목록으로 돌아가기
        </Link>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="secondary" onClick={() => setIsEditing((prev) => !prev)}>
            {isEditing ? '수정 취소' : '정보 수정'}
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            삭제
          </Button>
        </div>
      </div>

      {isEditing ? (
        <div>
          <h1 style={{ fontSize: '20px', marginBottom: '16px' }}>상담 내역 수정</h1>
          <InquiryForm initialValues={reservation} onSubmit={handleUpdate} submitLabel="수정 내용 저장" />
        </div>
      ) : (
        <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <h1 style={{ margin: 0, fontSize: '22px' }}>{reservation.student_name}</h1>
            <StatusBadge status={reservation.status || '대기'} />
          </div>

          <dl style={{ display: 'grid', gridTemplateColumns: '120px 1fr', rowGap: '12px', fontSize: '15px', margin: 0 }}>
            <dt style={{ color: '#64748b', fontWeight: '600' }}>학년</dt>
            <dd style={{ margin: 0 }}>{reservation.grade || '-'}</dd>

            <dt style={{ color: '#64748b', fontWeight: '600' }}>연락처</dt>
            <dd style={{ margin: 0 }}>{reservation.phone || '-'}</dd>

            <dt style={{ color: '#64748b', fontWeight: '600' }}>희망 일시</dt>
            <dd style={{ margin: 0 }}>{reservation.date || '-'} {reservation.time || ''}</dd>

            <dt style={{ color: '#64748b', fontWeight: '600' }}>접수 일시</dt>
            <dd style={{ margin: 0 }}>
              {reservation.created_at ? new Date(reservation.created_at).toLocaleString() : '-'}
            </dd>

            <dt style={{ color: '#64748b', fontWeight: '600' }}>개인정보 동의</dt>
            <dd style={{ margin: 0 }}>{reservation.privacy_agreed ? '동의함' : '미확인'}</dd>
          </dl>

          <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

          <div>
            <h3 style={{ margin: '0 0 8px', fontSize: '15px', color: '#334155' }}>문의 내용 및 상담 메모</h3>
            <p style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.6', color: '#1e293b', backgroundColor: '#f8fafc', padding: '14px', borderRadius: '6px' }}>
              {reservation.note || '등록된 메모가 없습니다.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}