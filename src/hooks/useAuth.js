import { useContext } from 'react'
import { AuthContext } from '../context/authContext'

// 어느 컴포넌트에서든 로그인 상태를 꺼내 쓰는 커스텀 훅
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth는 AuthProvider 안에서만 사용할 수 있습니다.')
  return ctx
}
