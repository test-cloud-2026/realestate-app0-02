import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// ダミーの物件データ（実際はSupabaseのDBから取得する想定）
const DUMMY_PROPERTIES = [
  {
    id: 1,
    name: 'グランドパレス渋谷',
    area: '東京都渋谷区',
    rent: 150000,
    layout: '2LDK',
    size: 55.2,
    icon: '🏢',
  },
  {
    id: 2,
    name: 'サンシャインマンション新宿',
    area: '東京都新宿区',
    rent: 120000,
    layout: '1LDK',
    size: 42.5,
    icon: '🏙️',
  },
  {
    id: 3,
    name: 'リバーサイド品川',
    area: '東京都品川区',
    rent: 200000,
    layout: '3LDK',
    size: 78.0,
    icon: '🌊',
  },
  {
    id: 4,
    name: '池袋レジデンス',
    area: '東京都豊島区',
    rent: 95000,
    layout: '1K',
    size: 28.5,
    icon: '🏬',
  },
  {
    id: 5,
    name: 'コスモタワー目黒',
    area: '東京都目黒区',
    rent: 180000,
    layout: '2LDK',
    size: 62.8,
    icon: '🗼',
  },
  {
    id: 6,
    name: 'ブルースカイ横浜',
    area: '神奈川県横浜市',
    rent: 130000,
    layout: '2DK',
    size: 48.0,
    icon: '⛵',
  },
]

// 家賃を「XX万円」形式にフォーマット
function formatRent(amount) {
  const man = amount / 10000
  // 万円単位で割り切れる場合は小数点なし、そうでない場合は1桁
  return `${Number.isInteger(man) ? man : man.toFixed(1)}万円`
}

function PropertiesPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    // ログアウト後はログインページへリダイレクト
    navigate('/login')
  }

  return (
    <div className="app-layout">
      {/* ヘッダー */}
      <header className="header">
        <span className="header-brand">🏠 不動産管理システム</span>
        <div className="header-right">
          {/* ログイン中のメールアドレスを表示 */}
          <span className="header-email">{user?.email}</span>
          <button className="btn-logout" onClick={handleSignOut}>
            ログアウト
          </button>
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="main-content">
        <div className="page-header">
          <h1 className="page-title">物件一覧</h1>
          <p className="page-subtitle">
            {DUMMY_PROPERTIES.length}件の物件が登録されています
          </p>
        </div>

        {/* 物件カードグリッド */}
        <div className="property-grid">
          {DUMMY_PROPERTIES.map((property) => (
            <div key={property.id} className="property-card">
              {/* 物件画像エリア（プレースホルダー） */}
              <div className="property-card-image">{property.icon}</div>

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

                {/* タグ（間取り・専有面積） */}
                <div className="property-tags">
                  <span className="tag">{property.layout}</span>
                  <span className="tag">{property.size}㎡</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default PropertiesPage
