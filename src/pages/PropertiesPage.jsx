import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/PropertyCard'
import PropertyForm from '../components/PropertyForm'

export default function PropertiesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [properties, setProperties]         = useState([])   // 物件一覧
  const [fetchLoading, setFetchLoading]     = useState(true) // 一覧取得中フラグ
  const [mutateLoading, setMutateLoading]   = useState(false) // INSERT/UPDATE/DELETE 中フラグ
  const [fetchError, setFetchError]         = useState('')
  const [showForm, setShowForm]             = useState(false) // フォームモーダルの表示状態
  const [editingProperty, setEditingProperty] = useState(null) // 編集対象（null = 新規登録）

  // -----------------------------------------------------------
  // Supabase から自分の物件一覧を取得（SELECT）
  // RLS により自分の user_id のレコードのみ返される
  // -----------------------------------------------------------
  const fetchProperties = useCallback(async () => {
    setFetchLoading(true)
    setFetchError('')

    const { data, error } = await supabase
      .from('properties')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setFetchError('物件の取得に失敗しました。')
    } else {
      setProperties(data)
    }

    setFetchLoading(false)
  }, [])

  useEffect(() => {
    fetchProperties()
  }, [fetchProperties])

  // -----------------------------------------------------------
  // 物件を新規登録または更新（INSERT / UPDATE）
  // -----------------------------------------------------------
  async function handleSubmit(formData) {
    setMutateLoading(true)

    if (editingProperty) {
      // 既存物件を更新（UPDATE）
      const { error } = await supabase
        .from('properties')
        .update(formData)
        .eq('id', editingProperty.id)

      if (error) {
        alert('更新に失敗しました：' + error.message)
      } else {
        await fetchProperties()
        closeForm()
      }
    } else {
      // 新規物件を登録（INSERT）
      // user_id に現在のログインユーザーの ID をセット
      const { error } = await supabase
        .from('properties')
        .insert({ ...formData, user_id: user.id })

      if (error) {
        alert('登録に失敗しました：' + error.message)
      } else {
        await fetchProperties()
        closeForm()
      }
    }

    setMutateLoading(false)
  }

  // -----------------------------------------------------------
  // 物件を削除（DELETE）
  // -----------------------------------------------------------
  async function handleDelete(id) {
    if (!window.confirm('この物件を削除しますか？')) return

    const { error } = await supabase
      .from('properties')
      .delete()
      .eq('id', id)

    if (error) {
      alert('削除に失敗しました：' + error.message)
    } else {
      // ローカル state から即座に削除してリストを更新
      setProperties((prev) => prev.filter((p) => p.id !== id))
    }
  }

  // -----------------------------------------------------------
  // フォームモーダルの開閉制御
  // -----------------------------------------------------------
  function openAddForm() {
    setEditingProperty(null)
    setShowForm(true)
  }

  function openEditForm(property) {
    setEditingProperty(property)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingProperty(null)
  }

  // -----------------------------------------------------------
  // ログアウト
  // -----------------------------------------------------------
  async function handleLogout() {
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

      {/* メインコンテンツ */}
      <main className="main-content">
        <div className="page-heading">
          <div className="page-heading-left">
            <h2>物件一覧</h2>
            {!fetchLoading && (
              <p className="property-count">{properties.length}件の物件が登録されています</p>
            )}
          </div>
          {/* 新規登録ボタン */}
          <button className="btn-add" onClick={openAddForm}>
            ＋ 物件を登録
          </button>
        </div>

        {/* 取得エラー */}
        {fetchError && <p className="error-message">{fetchError}</p>}

        {/* ローディング */}
        {fetchLoading ? (
          <div className="loading-inline">読み込み中...</div>
        ) : properties.length === 0 ? (
          // 物件が0件のとき
          <div className="empty-state">
            <p>物件がまだ登録されていません。</p>
            <button className="btn-primary" onClick={openAddForm}>
              最初の物件を登録する
            </button>
          </div>
        ) : (
          // 物件カード一覧
          <div className="property-grid">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onEdit={() => openEditForm(property)}
                onDelete={() => handleDelete(property.id)}
              />
            ))}
          </div>
        )}
      </main>

      {/* 新規登録・編集モーダル */}
      {showForm && (
        <PropertyForm
          property={editingProperty}
          onSubmit={handleSubmit}
          onClose={closeForm}
          loading={mutateLoading}
        />
      )}
    </div>
  )
}
