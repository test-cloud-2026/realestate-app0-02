import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

// 認証状態をアプリ全体で共有するプロバイダー
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // セッション確認が完了するまでローディング状態にする
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // アプリ起動時に既存セッションを確認
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // ログイン・ログアウトなど認証状態の変化を監視
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  // メールアドレスとパスワードで会員登録
  const signUp = (email, password) =>
    supabase.auth.signUp({ email, password })

  // メールアドレスとパスワードでログイン
  const signIn = (email, password) =>
    supabase.auth.signInWithPassword({ email, password })

  // ログアウト
  const signOut = () => supabase.auth.signOut()

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {/* セッション確認が終わるまで子要素を描画しない（チラつき防止） */}
      {!loading && children}
    </AuthContext.Provider>
  )
}

// 認証情報を取得するカスタムフック
export const useAuth = () => useContext(AuthContext)
