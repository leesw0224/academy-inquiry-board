import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

const ADMIN_PW = import.meta.env.VITE_ADMIN_PASSWORD || '1234'

export default function App() {
  const [isAuthed, setIsAuthed] = useState(false)
  const [pwInput, setPwInput] = useState('')
  const [reservations, setReservations] = useState([])
  const [filter, setFilter] = useState('전체')
  const [loading, setLoading] = useState(false)

  // 관리자 로그인 확인
  const handleLogin = (e) => {
    e.preventDefault()
    if (pwInput === ADMIN_PW) {
      setIsAuthed(true)
    } else {
      alert('비밀번호가 일치하지 않습니다.')
    }
  }

  // Supabase에서 상담 예약 목록 불러오기
  const fetchReservations = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      alert('조회 오류 (RLS 정책 확인 필요): ' + error.message)
    } else {
      setReservations(data || [])
    }
    setLoading(false)
  }

  useEffect(() => {
    if (isAuthed) fetchReservations()
  }, [isAuthed])

  // 상담 상태 변경
  const handleStatusChange = async (id, newStatus) => {
    const { error } = await supabase
      .from('reservations')
      .update({ status: newStatus })
      .eq('id', id)

    if (error) {
      alert('상태 변경 실패 (RLS 정책 확인 필요): ' + error.message)
    } else {
      setReservations((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
      )
    }
  }

  // 상담 내역 삭제
  const handleDelete = async (id, name) => {
    if (!window.confirm(`${name} 학생의 상담 내역을 삭제할까요?`)) return
    const { error } = await supabase.from('reservations').delete().eq('id', id)

    if (error) {
      alert('삭제 실패: ' + error.message)
    } else {
      setReservations((prev) => prev.filter((item) => item.id !== id))
    }
  }

  // 잠금 화면
  if (!isAuthed) {
    return (
      <div style={{ maxWidth: '360px', margin: '120px auto', padding: '24px', border: '1px solid #ddd', borderRadius: '8px', fontFamily: 'sans-serif' }}>
        <h2 style={{ marginTop: 0 }}>SW전략영수전문학원</h2>
        <p style={{ color: '#555', fontSize: '14px' }}>상담·문의 관리 보드 (관리자 전용)</p>
        <form onSubmit={handleLogin}>
          <input
            type="password"
            placeholder="관리자 비밀번호 입력"
            value={pwInput}
            onChange={(e) => setPwInput(e.target.value)}
            style={{ width: '100%', padding: '10px', marginBottom: '12px', boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#1e293b', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            입장하기
          </button>
        </form>
      </div>
    )
  }

  const filteredList =
    filter === '전체'
      ? reservations
      : reservations.filter((item) => (item.status || '대기') === filter)

  return (
    <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0, fontSize: '22px' }}>SW전략영수전문학원 상담·문의 관리 보드</h1>
        <button onClick={fetchReservations} style={{ padding: '8px 14px', cursor: 'pointer' }}>
          새로고침
        </button>
      </div>

      {/* 상태 필터 버튼 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['전체', '대기', '확정', '상담완료', '취소'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid #cbd5e1',
              backgroundColor: filter === tab ? '#1e293b' : '#fff',
              color: filter === tab ? '#fff' : '#334155',
              cursor: 'pointer',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <p>데이터를 불러오는 중입니다...</p>
      ) : filteredList.length === 0 ? (
        <p style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          해당하는 상담 내역이 없습니다.
        </p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9', borderBottom: '2px solid #cbd5e1', textAlign: 'left' }}>
              <th style={{ padding: '10px' }}>신청일</th>
              <th style={{ padding: '10px' }}>학생명</th>
              <th style={{ padding: '10px' }}>학년</th>
              <th style={{ padding: '10px' }}>희망일시</th>
              <th style={{ padding: '10px' }}>연락처</th>
              <th style={{ padding: '10px' }}>문의내용</th>
              <th style={{ padding: '10px' }}>상태</th>
              <th style={{ padding: '10px' }}>관리</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td style={{ padding: '10px', color: '#64748b' }}>
                  {item.created_at ? new Date(item.created_at).toLocaleDateString() : '-'}
                </td>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{item.student_name}</td>
                <td style={{ padding: '10px' }}>{item.grade}</td>
                <td style={{ padding: '10px' }}>{item.date} {item.time}</td>
                <td style={{ padding: '10px' }}>{item.phone}</td>
                <td style={{ padding: '10px', maxWidth: '240px' }}>{item.note}</td>
                <td style={{ padding: '10px' }}>
                  <select
                    value={item.status || '대기'}
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                    style={{ padding: '4px 8px' }}
                  >
                    <option value="대기">대기</option>
                    <option value="확정">확정</option>
                    <option value="상담완료">상담완료</option>
                    <option value="취소">취소</option>
                  </select>
                </td>
                <td style={{ padding: '10px' }}>
                  <button
                    onClick={() => handleDelete(item.id, item.student_name)}
                    style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    삭제
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}