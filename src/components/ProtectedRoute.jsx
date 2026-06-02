import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// 認証が必要なページを保護するコンポーネント
// 未ログインの場合はログインページへリダイレクトする
function ProtectedRoute({ children }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
