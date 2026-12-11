export default function StatusBadge({ status = '대기' }) {
  const styles = {
    대기: { bg: '#fef3c7', color: '#92400e' },
    확정: { bg: '#dbeafe', color: '#1e40af' },
    상담완료: { bg: '#dcfce7', color: '#166534' },
    취소: { bg: '#f1f5f9', color: '#475569' },
  }
  const current = styles[status] || styles['대기']

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 10px',
        borderRadius: '999px',
        fontSize: '12px',
        fontWeight: '700',
        backgroundColor: current.bg,
        color: current.color,
      }}
    >
      {status}
    </span>
  )
}