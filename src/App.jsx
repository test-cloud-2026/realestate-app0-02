import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PropertiesPage from './pages/PropertiesPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ログインページ */}
          <Route path="/login" element={<LoginPage />} />

          {/* 会員登録ページ */}
          <Route path="/register" element={<RegisterPage />} />

          {/* 物件一覧（認証必須） */}
          <Route
            path="/properties"
            element={
              <ProtectedRoute>
                <PropertiesPage />
              </ProtectedRoute>
            }
          />

          {/* ルートアクセスは物件一覧へリダイレクト（未ログインの場合はProtectedRouteがログインへ転送） */}
          <Route path="/" element={<Navigate to="/properties" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
