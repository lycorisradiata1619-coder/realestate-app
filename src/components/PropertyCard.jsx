// 物件情報を表示するカードコンポーネント
export default function PropertyCard({ property }) {
  const { name, rent, area, rooms, age } = property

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
            <span className="info-label">築年数</span>
            <span className="info-value">{age}年</span>
          </div>
        </div>

        <div className="property-rent">
          <span className="rent-amount">¥{rent.toLocaleString()}</span>
          <span className="rent-unit">/月</span>
        </div>
      </div>
    </div>
  )
}
