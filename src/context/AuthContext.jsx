import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

// 認証状態を共有するコンテキスト
const AuthContext = createContext(null)

// アプリ全体に認証状態を提供するプロバイダー
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // 初回セッション確認が完了するまでローディング状態にする
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 現在のセッションを取得して初期状態をセット
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // 認証状態の変化（ログイン・ログアウト）を監視
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

// 認証コンテキストを取得するカスタムフック
export function useAuth() {
  return useContext(AuthContext)
}
