// 物件情報を表示するカードコンポーネント
// onEdit・onDelete を props で受け取り、ボタンから呼び出す
export default function PropertyCard({ property, onEdit, onDelete }) {
  const { name, rent, area, rooms, created_at } = property

  // 登録日を「YYYY/MM/DD」形式に変換
  const registeredDate = new Date(created_at).toLocaleDateString('ja-JP')

  return (
    <div className="property-card">
      {/* 物件画像プレースホルダー */}
      <div className="property-image">
        <span className="property-icon">🏢</span>
      </div>

      <div className="property-body">
        <h3 className="property-name">{name}</h3>

        <div className="property-info">
          <div className="info-row">
            <span className="info-label">エリア</span>
            <span className="info-value">{area}</span>
          </div>
          <div className="info-row">
            <span className="info-label">間取り</span>
            <span className="info-value">{rooms}</span>
          </div>
          <div className="info-row">
            <span className="info-label">登録日</span>
            <span className="info-value">{registeredDate}</span>
          </div>
        </div>

        <div className="property-rent">
          <span className="rent-amount">¥{rent.toLocaleString()}</span>
          <span className="rent-unit">/月</span>
        </div>

        {/* 編集・削除ボタン */}
        <div className="card-actions">
          <button className="btn-edit" onClick={onEdit}>
            編集
          </button>
          <button className="btn-delete" onClick={onDelete}>
            削除
          </button>
        </div>
      </div>
    </div>
  )
}
