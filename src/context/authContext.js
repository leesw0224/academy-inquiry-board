import { createContext } from 'react'

// 로그인 사용자(세션)를 앱 전체에서 공유하기 위한 전역 Context
export const AuthContext = createContext(null)
