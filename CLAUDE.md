# realestate-app

不動産情報管理・検索アプリケーション。

## プロジェクト概要

物件の登録・検索・詳細表示を行う不動産向け Web アプリケーション。

## 技術スタック

- フレームワーク: React 18 + Vite 5
- 言語: JavaScript (JSX)
- 認証: Supabase Auth（メール＋パスワード）
- ルーティング: React Router v6
- スタイリング: 素の CSS（`src/index.css`）

## 開発コマンド

```bash
# 依存関係インストール
npm install

# 開発サーバー起動（http://localhost:5173）
npm run dev

# 本番ビルド
npm run build

# ビルド結果をプレビュー
npm run preview
```

## Git 運用ルール

### コード変更後は必ず GitHub にプッシュする

コードを変更・追加・削除するたびに、以下の手順で GitHub にコミット＆プッシュすること。

```bash
# 変更をステージング（機密ファイルは除く）
git add <変更したファイル>

# コミット（変更内容を簡潔に記述）
git commit -m "変更内容の説明"

# GitHub にプッシュ
git push origin main
```

**リモートリポジトリ:** `https://github.com/test-cloud-2026/realestate-app0-02.git`

### コミットメッセージ規則

| プレフィックス | 用途 |
|---|---|
| `feat:` | 新機能追加 |
| `fix:` | バグ修正 |
| `refactor:` | リファクタリング |
| `style:` | スタイル変更（機能変更なし） |
| `docs:` | ドキュメント変更 |
| `test:` | テスト追加・修正 |
| `chore:` | ビルド・ツール設定変更 |

例: `feat: 物件一覧ページを追加`

### ブランチ戦略

- `main`: 本番相当のブランチ。直接コミット可（小規模開発時）
- 機能追加が大きい場合は `feature/<機能名>` ブランチを切って PR を作成する

### 注意事項

- `.env` ファイルなど機密情報を含むファイルは絶対にコミットしない
- `node_modules/` はコミットしない（`.gitignore` で除外済み）

## ファイル構成

```
realestate-app/
├── CLAUDE.md
├── index.html
├── vite.config.js
├── package.json
├── .env                        ← Supabase接続情報（Gitに含めない）
├── .gitignore
└── src/
    ├── main.jsx                ← エントリポイント
    ├── App.jsx                 ← ルーティング定義
    ├── index.css               ← グローバルスタイル
    ├── lib/
    │   └── supabase.js         ← Supabaseクライアント初期化
    ├── contexts/
    │   └── AuthContext.jsx     ← 認証状態のグローバル管理
    ├── components/
    │   └── ProtectedRoute.jsx  ← 認証ガード
    └── pages/
        ├── LoginPage.jsx       ← ログインフォーム
        ├── RegisterPage.jsx    ← 会員登録フォーム
        └── PropertiesPage.jsx  ← 物件一覧（要認証）
```

## 画面遷移

```
/            → /properties にリダイレクト
/properties  → ログイン済み: 物件一覧表示
             → 未ログイン: /login にリダイレクト
/login       → ログインフォーム
/register    → 会員登録フォーム
```

## デプロイ情報

- 本番URL: `https://realestate-app0-02.vercel.app`
- ホスティング: Vercel（GitHub連携による自動デプロイ）
- Supabaseプロジェクト名: `realestate-app`
