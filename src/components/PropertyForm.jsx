import { useState } from 'react'

/**
 * 物件の新規登録・編集に使うモーダルフォーム
 * @param {object|null} property - 編集対象の物件（nullなら新規登録モード）
 * @param {function} onSave     - 保存時コールバック。エラーメッセージ文字列 or null を返す
 * @param {function} onCancel  - キャンセル時コールバック
 */
function PropertyForm({ property, onSave, onCancel }) {
  const isEditing = property !== null

  // フォームの初期値：編集モードなら既存データ、新規なら空文字
  const [formData, setFormData] = useState({
    name:   property?.name   ?? '',
    area:   property?.area   ?? '',
    rent:   property?.rent   ?? '',
    layout: property?.layout ?? '',
  })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // rent は数値型に変換してから渡す
    const submitData = { ...formData, rent: Number(formData.rent) }

    const errorMsg = await onSave(submitData)
    if (errorMsg) {
      setError(errorMsg)
    }
    setLoading(false)
  }

  // オーバーレイ自体をクリックした場合もキャンセル
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onCancel()
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        {/* モーダルヘッダー */}
        <div className="modal-header">
          <h2 className="modal-title">
            {isEditing ? '物件を編集' : '新規物件登録'}
          </h2>
          <button className="modal-close" onClick={onCancel} aria-label="閉じる">
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* エラーメッセージ */}
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {/* 物件名 */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                物件名
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="例：グランドパレス渋谷"
              />
            </div>

            {/* エリア */}
            <div className="form-group">
              <label className="form-label" htmlFor="area">
                エリア
              </label>
              <input
                id="area"
                name="area"
                type="text"
                className="form-input"
                value={formData.area}
                onChange={handleChange}
                required
                placeholder="例：東京都渋谷区"
              />
            </div>

            {/* 家賃・間取りを横並び */}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="rent">
                  家賃（円）
                </label>
                <input
                  id="rent"
                  name="rent"
                  type="number"
                  className="form-input"
                  value={formData.rent}
                  onChange={handleChange}
                  required
                  min="0"
                  step="1000"
                  placeholder="例：150000"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="layout">
                  間取り
                </label>
                <input
                  id="layout"
                  name="layout"
                  type="text"
                  className="form-input"
                  value={formData.layout}
                  onChange={handleChange}
                  required
                  placeholder="例：2LDK"
                />
              </div>
            </div>

            {/* フォームアクション */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn-cancel"
                onClick={onCancel}
                disabled={loading}
              >
                キャンセル
              </button>
              <button type="submit" className="btn-submit" disabled={loading}>
                {loading ? '保存中...' : isEditing ? '更新する' : '登録する'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default PropertyForm
