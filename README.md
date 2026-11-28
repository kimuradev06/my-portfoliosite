# Portfolio Site（銀行員からバックエンド・インフラエンジニアへ）

シンプル・ドキュメント風のライトモード基調ポートフォリオサイト（Vite + React + TypeScript）です。  
異業種（銀行員）からバックエンド・インフラエンジニアを目指す方向けに、前職での強み・学習状況・個人制作物・学習メモを誠実にわかりやすく伝える構成になっています。Cloudflare Pages / Cloudflare Workers（Static Assets）へそのままデプロイできます。

## 主な構成

- **01 Overview**：転職ステータス・自己紹介の要約・4つのハイライト
- **02 About & Strengths**：エンジニアを目指す理由、銀行員時代の強み×エンジニア業務への活かし方、資格（取得済 / 学習中）
- **03 Learning Stack**：実務年数ではなく「制作で使用 / 学習中 / 次の目標」のステータスで現在地を表示
- **04 Works & Practice**：個人制作物・学習アウトプット（制作の目的・学んだこと・技術タグ）
- **05 Career**：学習期間と銀行員時代の実務経歴
- **06 Study Notes**：Zenn などの学習メモ・アウトプット記事一覧
- **07 Contact**：ワンクリックコピー対応の Email・GitHub・Zenn・X リンク

## ローカル開発

```bash
npm install
npm run dev
```

## 内容のカスタマイズ

[src/data/portfolio.ts](src/data/portfolio.ts) の1ファイルを編集するだけで、すべてのテキスト・リンク・学習項目を自分専用に更新できます。

## Cloudflare へのデプロイ

### 方法 1：Cloudflare Pages（Git 連携・おすすめ）

1. このリポジトリを GitHub へプッシュします。
2. Cloudflare ダッシュボード → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** を選択します。
3. 以下を設定してデプロイします：
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`

### 方法 2：Wrangler CLI で直接デプロイ

```bash
# Cloudflare Workers (Static Assets) へデプロイ（wrangler.jsonc を使用）
npm run deploy:workers

# または Cloudflare Pages へデプロイ
npm run deploy:pages
```
# my-portfoliosite
# my-portfoliosite
