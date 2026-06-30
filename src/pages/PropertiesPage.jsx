import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/PropertyCard'

// 表示用ダミー物件データ
const DUMMY_PROPERTIES = [
  { id: 1, name: 'サンシャインマンション 301', rent: 85000, area: '東京都渋谷区', rooms: '1LDK', age: 5 },
  { id: 2, name: 'グリーンヒルズ 202', rent: 72000, area: '東京都世田谷区', rooms: '1K', age: 12 },
  { id: 3, name: 'ブルースカイアパート 105', rent: 98000, area: '東京都新宿区', rooms: '2LDK', age: 3 },
  { id: 4, name: 'パークサイドレジデンス 401', rent: 120000, area: '東京都港区', rooms: '2LDK', age: 8 },
  { id: 5, name: 'リバービュータワー 1502', rent: 150000, area: '東京都江東区', rooms: '3LDK', age: 2 },
  { id: 6, name: 'フローラルコート 103', rent: 65000, area: '東京都杉並区', rooms: '1K', age: 20 },
]

export default function PropertiesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    // Supabase のセッションを終了してログインページへ遷移
    await supabase.auth.signOut()
    navigate('/login')
  }

  return (
    <div className="properties-layout">
      {/* ヘッダー */}
      <header className="header">
        <div className="header-inner">
          <h1 className="header-title">不動産管理アプリ</h1>
          <div className="header-user">
            <span className="user-email">{user?.email}</span>
            <button onClick={handleLogout} className="btn-logout">
              ログアウト
            </button>
          </div>
        </div>
      </header>

      {/* 物件一覧 */}
      <main className="main-content">
        <div className="page-heading">
          <h2>物件一覧</h2>
          <p className="property-count">{DUMMY_PROPERTIES.length}件の物件が見つかりました</p>
        </div>

        <div className="property-grid">
          {DUMMY_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>
    </div>
  )
}
