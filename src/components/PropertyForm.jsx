import { useState, useEffect } from 'react'

// 物件の新規登録・編集を行うモーダルフォームコンポーネント
// property が null のとき新規登録、オブジェクトのとき編集モード
export default function PropertyForm({ property, onSubmit, onClose, loading }) {
  const [name, setName]   = useState('')
  const [rent, setRent]   = useState('')
  const [area, setArea]   = useState('')
  const [rooms, setRooms] = useState('')

  // 編集モードのとき既存データを初期値としてセット
  useEffect(() => {
    if (property) {
      setName(property.name)
      setRent(String(property.rent))
      setArea(property.area)
      setRooms(property.rooms)
    }
  }, [property])

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit({ name, rent: parseInt(rent, 10), area, rooms })
  }

  // モーダル背景クリックで閉じる
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  const isEdit = Boolean(property)

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-card">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? '物件を編集' : '物件を新規登録'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="閉じる">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="prop-name">物件名</label>
            <input
              id="prop-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例：サンシャインマンション 301"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prop-rent">家賃（円）</label>
            <input
              id="prop-rent"
              type="number"
              value={rent}
              onChange={(e) => setRent(e.target.value)}
              placeholder="例：80000"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prop-area">エリア名</label>
            <input
              id="prop-area"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="例：東京都渋谷区"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="prop-rooms">間取り</label>
            <input
              id="prop-rooms"
              type="text"
              value={rooms}
              onChange={(e) => setRooms(e.target.value)}
              placeholder="例：1LDK"
              required
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
              キャンセル
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? '保存中...' : isEdit ? '更新する' : '登録する'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
