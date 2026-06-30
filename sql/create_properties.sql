-- ============================================================
-- 不動産管理アプリ：物件テーブルの作成と RLS ポリシー設定
-- Supabase の SQL Editor でこのファイルをそのまま実行してください
-- ============================================================

-- ① properties テーブルを作成
CREATE TABLE IF NOT EXISTS properties (
  id         UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name       TEXT        NOT NULL,            -- 物件名
  rent       INTEGER     NOT NULL CHECK (rent >= 0), -- 家賃（円）
  area       TEXT        NOT NULL,            -- エリア名
  rooms      TEXT        NOT NULL,            -- 間取り（例：1LDK）
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ② Row Level Security（RLS）を有効化
--    有効化後は明示的なポリシーがない限りすべての操作が拒否される
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- ③ SELECT ポリシー：自分が登録した物件のみ参照できる
CREATE POLICY "自分の物件のみ参照可能"
  ON properties
  FOR SELECT
  USING (auth.uid() = user_id);

-- ④ INSERT ポリシー：認証済みユーザーが自分の user_id で登録できる
CREATE POLICY "認証済みユーザーが物件を登録可能"
  ON properties
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ⑤ UPDATE ポリシー：自分が登録した物件のみ更新できる
CREATE POLICY "自分の物件のみ更新可能"
  ON properties
  FOR UPDATE
  USING (auth.uid() = user_id);

-- ⑥ DELETE ポリシー：自分が登録した物件のみ削除できる
CREATE POLICY "自分の物件のみ削除可能"
  ON properties
  FOR DELETE
  USING (auth.uid() = user_id);
