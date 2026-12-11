import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'

export default function InquiryCard({ item, onStatusChange }) {
  return (
    <div
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '16px',
        backgroundColor: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <Link
            to={`/inquiries/${item.id}`}
            style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', textDecoration: 'none' }}
          >
            {item.student_name} ({item.grade})
          </Link>
          <StatusBadge status={item.status || '대기'} />
        </div>
        <p style={{ margin: '0 0 4px', fontSize: '13px', color: '#475569' }}>
          희망일시: {item.date || '-'} {item.time || ''} · 연락처: {item.phone || '-'}
        </p>
        <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>
          {item.note ? (item.note.length > 50 ? `${item.note.slice(0, 50)}...` : item.note) : '메모 없음'}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <select
          value={item.status || '대기'}
          onChange={(e) => onStatusChange(item.id, e.target.value)}
          style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '13px' }}
        >
          <option value="대기">대기</option>
          <option value="확정">확정</option>
          <option value="상담완료">상담완료</option>
          <option value="취소">취소</option>
        </select>
        <Link
          to={`/inquiries/${item.id}`}
          style={{
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            textDecoration: 'none',
            color: '#334155',
            fontSize: '13px',
          }}
        >
          상세보기
        </Link>
      </div>
    </div>
  )
}