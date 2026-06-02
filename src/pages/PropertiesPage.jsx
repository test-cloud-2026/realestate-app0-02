import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import PropertyForm from '../components/PropertyForm'

// 家賃を「XX万円」形式にフォーマット
function formatRent(amount) {
  const man = amount / 10000
  return `${Number.isInteger(man) ? man : man.toFixed(1)}万円`
}

function PropertiesPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const [properties, setProperties] = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState('')
  /**
   * formTarget の値によってモーダルの表示・モードを制御する
   *   null      → モーダル非表示
   *   'create'  → 新規登録モーダル
   *   {物件obj} → 編集モーダル（対象物件データを渡す）
   */
  const [formTarget, setFormTarget] = useState(null)

  // ------------------------------------------------
  // SELECT：自分が登録した物件一覧を取得
  // ------------------------------------------------
  const fetchProperties = useCallback(async () => {
    setLoading(true)
    setError('')

    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setError('物件の取得に失敗しました: ' + error.message)
    } else {
      setProperties(data)
    }
    setLoading(false)
  }, [])

  // マウント時に物件一覧を取得
  useEffect(() => {
    fetchProperties()
  }, [fetchProperties])

  // ------------------------------------------------
  // INSERT：新規物件を登録する
  // ------------------------------------------------
  const handleCreate = async (formData) => {
    const { error } = await supabase
      .from('properties')
      .insert([{ ...formData, user_id: user.id }])

    if (error) return error.message

    setFormTarget(null)
    await fetchProperties()
    return null
  }

  // ------------------------------------------------
  // UPDATE：既存物件の情報を更新する
  // ------------------------------------------------
  const handleUpdate = async (id, formData) => {
    const { error } = await supabase
      .from('properties')
      .update(formData)
      .eq('id', id)

    if (error) return error.message

    setFormTarget(null)
    await fetchProperties()
    return null
  }

  // ------------------------------------------------
  // DELETE：物件を削除する
  // ------------------------------------------------
  const handleDelete = async (id) => {
    if (!window.confirm('この物件を削除しますか？')) return

    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (error) {
      setError('削除に失敗しました: ' + error.message)
      return
    }
    await fetchProperties()
  }

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="app-layout">
      {/* ヘッダー */}
      <header className="header">
        <span className="header-brand">🏠 不動産管理システム</span>
        <div className="header-right">
          <span className="header-email">{user?.email}</span>
          <button className="btn-logout" onClick={handleSignOut}>
            ログアウト
          </button>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="main-content">
        {/* ページヘッダー：タイトル左・新規登録ボタン右 */}
        <div className="page-header">
          <div className="page-header-top">
            <div>
              <h1 className="page-title">物件一覧</h1>
              <p className="page-subtitle">
                {loading ? '読み込み中...' : `${properties.length}件の物件が登録されています`}
              </p>
            </div>
            <button
              className="btn-add"
              onClick={() => setFormTarget('create')}
            >
              ＋ 新規登録
            </button>
          </div>
        </div>

        {/* エラーメッセージ */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* ローディング中 */}
        {loading && <div className="loading">読み込み中...</div>}

        {/* 物件ゼロ件 */}
        {!loading && properties.length === 0 && (
          <div className="empty-state">
            <p className="empty-state-icon">🏠</p>
            <p>登録されている物件はありません</p>
            <button
              className="btn-add"
              onClick={() => setFormTarget('create')}
            >
              最初の物件を登録する
            </button>
          </div>
        )}

        {/* 物件カードグリッド */}
        {!loading && properties.length > 0 && (
          <div className="property-grid">
            {properties.map((property) => (
              <div key={property.id} className="property-card">
                <div className="property-card-body">
                  {/* 物件名 */}
                  <h2 className="property-name">{property.name}</h2>

                  {/* エリア */}
                  <p className="property-area">📍 {property.area}</p>

                  <div className="property-divider" />

                  {/* 家賃 */}
                  <p className="property-rent-label">月額家賃</p>
                  <p className="property-rent">
                    {formatRent(property.rent)}
                    <span className="property-rent-unit">/月</span>
                  </p>

                  {/* 間取りタグ */}
                  <div className="property-tags">
                    <span className="tag">{property.layout}</span>
                  </div>

                  {/* 編集・削除ボタン */}
                  <div className="property-actions">
                    <button
                      className="btn-edit"
                      onClick={() => setFormTarget(property)}
                    >
                      編集
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(property.id)}
                    >
                      削除
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* 新規登録 / 編集モーダル */}
      {formTarget !== null && (
        <PropertyForm
          property={formTarget === 'create' ? null : formTarget}
          onSave={
            formTarget === 'create'
              ? handleCreate
              : (data) => handleUpdate(formTarget.id, data)
          }
          onCancel={() => setFormTarget(null)}
        />
      )}
    </div>
  )
}

export default PropertiesPage
