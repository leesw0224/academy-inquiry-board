import { Link, useNavigate } from 'react-router-dom'
import InquiryForm from '../components/InquiryForm'
import { useReservations } from '../hooks/useReservations'

export default function InquiryCreatePage() {
  const { createReservation } = useReservations()
  const navigate = useNavigate()

  const handleCreate = async (formData) => {
    const created = await createReservation(formData)
    navigate(`/inquiries/${created.id}`)
  }

  return (
    <div>
      <div style={{ marginBottom: '16px' }}>
        <Link to="/inquiries" style={{ textDecoration: 'none', color: '#475569', fontSize: '14px' }}>
          ← 목록으로 돌아가기
        </Link>
      </div>
      <h1 style={{ fontSize: '22px', marginBottom: '16px' }}>신규 상담·문의 직접 등록</h1>
      <InquiryForm onSubmit={handleCreate} submitLabel="상담 등록 완료" />
    </div>
  )
}