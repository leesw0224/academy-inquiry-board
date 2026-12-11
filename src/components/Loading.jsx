export default function Loading({ message = '데이터를 불러오는 중입니다...' }) {
  return (
    <div style={{ padding: '48px 20px', textAlign: 'center', color: '#475569' }}>
      <div style={{ fontSize: '24px', marginBottom: '8px' }}>⏳</div>
      <p style={{ margin: 0, fontSize: '15px' }}>{message}</p>
    </div>
  )
}