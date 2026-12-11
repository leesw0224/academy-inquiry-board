export default function EmptyState({ message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div
      style={{
        padding: '48px 20px',
        textAlign: 'center',
        backgroundColor: '#f8fafc',
        border: '1px dashed #cbd5e1',
        borderRadius: '8px',
        color: '#64748b',
      }}
    >
      <p style={{ margin: '0 0 12px', fontSize: '15px' }}>{message}</p>
      {action}
    </div>
  )
}