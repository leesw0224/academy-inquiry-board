import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './authContext'

/**
 * Supabase Auth 세션을 전역 상태로 제공한다.
 * - 비밀번호는 브라우저 코드에 없고 Supabase 서버가 확인한다.
 * - 로그인하면 이후 DB 요청에 토큰이 실리고, DB의 RLS 정책이 관리자 여부를 판단한다.
 */
export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // 1) 새로고침해도 로그인 유지: 저장된 세션 복원
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setChecking(false)
    })

    // 2) 로그인/로그아웃이 일어나면 전역 상태 갱신 → 헤더·보호 라우트가 다시 렌더링됨
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const signIn = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    return error ? error.message : null
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const value = {
    user: session?.user ?? null,
    isAuthed: !!session,
    checking,
    signIn,
    signOut,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
