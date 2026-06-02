# realestate-app

不動産情報管理・検索アプリケーション。

## プロジェクト概要

物件の登録・検索・詳細表示を行う不動産向け Web アプリケーション。

## 技術スタック

- フレームワーク: （セットアップ時に確定）
- 言語: TypeScript / JavaScript
- スタイリング: （セットアップ時に確定）

## 開発コマンド

```bash
# 依存関係インストール
npm install

# 開発サーバー起動
npm run dev

# ビルド
npm run build

# テスト
npm test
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

## ファイル構成（予定）

```
realestate-app/
├── CLAUDE.md
├── README.md
├── package.json
├── src/
│   ├── components/   # UI コンポーネント
│   ├── pages/        # ページコンポーネント
│   ├── hooks/        # カスタムフック
│   ├── lib/          # ユーティリティ
│   └── types/        # TypeScript 型定義
└── public/           # 静的ファイル
```
