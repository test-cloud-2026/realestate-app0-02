-- ==================================================
-- 不動産管理アプリ: テーブル定義 & RLSポリシー
-- Supabase ダッシュボード > SQL Editor で実行してください
-- ==================================================

-- ------------------------------------------------
-- 1. propertiesテーブル作成
-- ------------------------------------------------
create table if not exists public.properties (
  id         uuid        default gen_random_uuid() primary key,
  user_id    uuid        not null references auth.users(id) on delete cascade,
  name       text        not null,
  rent       integer     not null check (rent >= 0),
  area       text        not null,
  layout     text        not null,
  created_at timestamptz default now() not null
);

-- テーブル・カラムのコメント
comment on table  public.properties             is '物件情報テーブル';
comment on column public.properties.user_id    is '登録者のユーザーID（auth.usersを参照）';
comment on column public.properties.name       is '物件名';
comment on column public.properties.rent       is '月額家賃（円）';
comment on column public.properties.area       is 'エリア名';
comment on column public.properties.layout     is '間取り（例：1LDK）';
comment on column public.properties.created_at is 'レコード作成日時';

-- ------------------------------------------------
-- 2. RLS（Row Level Security）を有効化
--    有効化するとデフォルトで全行がブロックされる
-- ------------------------------------------------
alter table public.properties enable row level security;

-- ------------------------------------------------
-- 3. RLSポリシー設定
--    auth.uid() = user_id の場合のみ操作を許可する
-- ------------------------------------------------

-- SELECT：自分が登録した物件のみ参照できる
create policy "自分の物件のみ参照可能"
  on public.properties
  for select
  using (auth.uid() = user_id);

-- INSERT：自分のuser_idを持つ行のみ挿入できる
create policy "自分の物件のみ登録可能"
  on public.properties
  for insert
  with check (auth.uid() = user_id);

-- UPDATE：自分が登録した物件のみ更新できる
create policy "自分の物件のみ更新可能"
  on public.properties
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- DELETE：自分が登録した物件のみ削除できる
create policy "自分の物件のみ削除可能"
  on public.properties
  for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------
-- 4. インデックス
--    ユーザーIDでのフィルタリングを高速化
-- ------------------------------------------------
create index if not exists properties_user_id_idx
  on public.properties(user_id);
