# my-portfoliosite（KIMU | AI Engineer Portfolio）

白基調のシンプルなミニマルデザインで構築したポートフォリオサイト（Vite + React + TypeScript）です。  
銀行員から AI エンジニア（第二新卒枠）を目指す経歴・強み・制作物・技術スタックを採用担当者・技術面接官向けに簡潔にまとめています。

## セクション構成

- **Hero**：氏名・肩書き・キャッチコピー・主要アクション・4つのハイライト
- **About & Strengths**：銀行員としての経験（リスク管理・要件整理・安全設計）× AI/Web 開発の強み、経歴、資格
- **Projects**：制作物（`travel-shiori-rag` / `url-shortener-sre` / `nomikai-share`）の概要・設計の工夫・技術スタック・リンク
- **Skills**：AI/LLM・Backend・Frontend・Infrastructure/Cloud の4カテゴリ整理
- **Contact & Links**：GitHub や公開アプリへの導線

## ローカル開発

```bash
npm install
npm run dev
```

## ビルド・プレビュー

```bash
npm run build
npm run preview
```

## コンテンツの更新

[src/data/portfolio.ts](src/data/portfolio.ts) を編集することで、プロフィール・制作物・スキル・リンクを一元管理できます。
