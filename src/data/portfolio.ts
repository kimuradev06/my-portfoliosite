export interface FactItem {
  label: string;
  value: string;
  detail: string;
}

export interface StrengthItem {
  tag: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  subtitle: string;
  summary: string;
}

export interface CertificationItem {
  name: string;
  status: '取得済' | '学習中';
  date?: string;
}

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: string;
  visibility: 'public' | 'private';
  visibilityNote: string;
  summary: string;
  highlightsLabel?: string;
  highlights: ProjectHighlight[];
  stack: string[];
  links: ProjectLink[];
}

export interface SkillCategory {
  category: string;
  summary: string;
  items: string[];
}

export interface ContactLinkItem {
  label: string;
  value: string;
  href: string;
  note: string;
}

export const PORTFOLIO = {
  meta: {
    siteName: 'kimu.dev',
    updatedAt: '2026.12',
    status: 'AI エンジニア（第二新卒）志望',
    location: 'Tokyo, Japan',
  },

  hero: {
    name: 'きむ（KIMU）',
    role: 'Banker → AI / Web Engineer Candidate',
    headline:
      '銀行員として培ったリスク管理・要件整理・安全設計の視点を土台に、RAG や Web アプリを設計から実装・検証まで形にする AI エンジニアを目指しています。',
    primaryCta: {
      label: '制作物を見る',
      href: '#projects',
    },
    secondaryCta: {
      label: 'GitHub',
      href: 'https://github.com/kimuradev06',
    },
    facts: [
      {
        label: 'Background',
        value: '現職・銀行員',
        detail: 'リスク管理・要件整理・改善',
      },
      {
        label: 'Focus',
        value: 'AI / RAG・Web 開発',
        detail: '検索設計・精度検証・実用 UX',
      },
      {
        label: 'Core Stack',
        value: 'Python / TypeScript',
        detail: 'FastAPI・React・AWS・pgvector',
      },
      {
        label: 'Qualification',
        value: 'ITパスポート取得済',
        detail: '2026年3月 / 基本情報・LinuC 学習中',
      },
    ] satisfies FactItem[],
  },

  about: {
    lead: '金融実務の「正確性と安全設計」を、AI・Web プロダクト開発の品質へ。',
    paragraphs: [
      '現在は銀行員として、ミスが許されない金融実務や顧客課題のヒアリング、業務フローの改善に携わっています。日々の業務を通じて仕組みやシステムが安心を支えていることを実感し、自らプロダクトを設計・開発する側へ挑戦するためエンジニア転身を目指しています。',
      '業務と並行して Python・FastAPI・React・TypeScript・AWS・RAG を中心に個人開発と検証を継続しています。「利用者のハードルを下げつつ、データの安全性と回答精度を担保する設計」を意識して開発に取り組んでいます。',
    ],
    strengths: [
      {
        tag: 'Risk Management × AI Safety',
        title: 'リスク管理の視点を、AI の安全設計と精度検証へ',
        description:
          '誤りが許されない銀行実務の習慣を活かし、RAG では構造化データと意味検索の分離、share_id 単位のデータ分離、ハルシネーション抑制、自動テストと定量的な精度検証を重視しています。',
      },
      {
        tag: 'Requirement Analysis × Product UX',
        title: '丁寧な要件整理から、迷わず使える設計へ落とし込む',
        description:
          '顧客や社内関係部門との折衝で培った課題整理力を活かし、「ログイン不要・URL 共有」など使う人の負担を最小化した実用的な Web アプリを設計・実装しています。',
      },
      {
        tag: 'Documentation × Self-Driven',
        title: '規程を読み解く力を活かし、新技術を自走して実装する',
        description:
          '複雑な金融規程やマニュアルを正確に読み込む姿勢をベースに、公式ドキュメントやエラーログを粘り強く追い、バックエンドからクラウドデプロイまで一貫して形にしています。',
      },
    ] satisfies StrengthItem[],
    timeline: [
      {
        period: '並行',
        title: 'AI・Web エンジニア転身に向けた個人開発・学習',
        subtitle: 'Python / FastAPI / React / TypeScript / RAG / AWS / SRE',
        summary:
          'RAG アプリ（travel-shiori-rag）、AWS・SRE 実践プロジェクト（url-shortener-sre）、URL 共有型 Web アプリ（nomikai-share）の設計・実装・検証・公開を一貫して実施。',
      },
      {
        period: '現職',
        title: '金融機関（銀行員）',
        subtitle: '金融実務・顧客折衝・業務改善',
        summary:
          '厳格な正確性とコンプライアンスが求められる業務に従事。確認手順の標準化・チェック体制の整備、顧客課題のヒアリングと提案を担当。',
      },
    ] satisfies TimelineItem[],
    certifications: [
      { name: 'ITパスポート', status: '取得済', date: '2026年3月' },
      { name: '基本情報技術者試験（FE）', status: '学習中' },
      { name: 'LinuC レベル1', status: '学習中' },
    ] satisfies CertificationItem[],
  },

  projects: [
    {
      id: 'travel-shiori-rag',
      number: '01',
      name: 'travel-shiori-rag',
      subtitle: '旅行のしおり ＋ 自由メモ RAG 検索アプリ',
      category: 'RAG / Full-Stack Web App',
      visibility: 'public',
      visibilityNote: 'Public・公開中',
      summary:
        'ログイン不要・URL 共有で使える旅行のしおり管理と、自由記述メモを対象とした RAG（検索拡張生成）検索を組み合わせた Web アプリケーション。旅程の確認から「あのメモどこだっけ？」の自然言語検索までを安全かつ正確に完結できる設計を目指しました。',
      highlights: [
        {
          title: '構造化データと意味検索の分離',
          detail:
            '日時・予定などの厳密な構造化データと、自由メモに対するベクトル検索（pgvector）を役割分離し、正確性と検索柔軟性を両立。',
        },
        {
          title: 'share_id による厳格なデータ分離',
          detail:
            'ログイン不要の URL 共有モデルでも、しおり単位の share_id で参照・検索スコープを完全に分離し、他データ混入を防止。',
        },
        {
          title: 'ハルシネーション抑制',
          detail:
            '検索コンテキストとプロンプト制約を設計し、登録メモに根拠がない情報の推測・捏造を抑える応答制御を実装。',
        },
        {
          title: '自動テスト＆精度検証',
          detail:
            'API の自動テストに加え、RAG の検索ヒット・回答品質を継続的に確認できる精度検証フローを構築。',
        },
      ],
      stack: [
        'React',
        'TypeScript',
        'Vite',
        'FastAPI',
        'PostgreSQL (Neon + pgvector)',
        'Gemini API',
        'Docker',
        'AWS Lambda',
        'GitHub Actions',
      ],
      links: [
        {
          label: 'GitHub',
          href: 'https://github.com/kimuradev06/travel-shiori-rag',
          primary: true,
        },
      ],
    },
    {
      id: 'url-shortener-sre',
      number: '02',
      name: 'url-shortener-sre',
      subtitle: 'URL 短縮サービス × AWS / SRE 実践',
      category: 'AWS Serverless / SRE Practice',
      visibility: 'private',
      visibilityNote: 'Private（面接時共有可）',
      summary:
        'アプリ機能を最小限（URL 短縮・HTTP 302 リダイレクト・クリック計測）に絞ることで、AWS 構築・最小権限 IAM・監視アラーム・模擬障害訓練・IaC・CI・負荷テストといった SRE の実務検証に集中したプロジェクト。',
      highlightsLabel: '設計・SRE 実践ポイント',
      highlights: [
        {
          title: 'AWS サーバーレス ＆ 最小権限 IAM',
          detail:
            'AWS Lambda（arm64 コンテナ＋Function URL）・Amazon DynamoDB（オンデマンド＋TTL）・ECR を構築し、対象テーブル 1 個のみ・削除権限なしの最小権限 IAM ロールで保護。',
        },
        {
          title: 'Observability ＆ 5xx アラート',
          detail:
            '/health（Liveness）と /ready（Readiness）の分離、1 行 JSON 構造化ログ（latency_ms / db_ms）、CloudWatch メトリクスフィルター＆アラームによる異常検知を構築。',
        },
        {
          title: '模擬障害訓練・Runbook・ポストモーテム',
          detail:
            'DB 接続障害を再現し、メトリクスフィルターのキー不一致によるサイレント障害や IAM 実行ロールの権限エラーを切り分け・復旧した実体験を、Google SRE 形式の Runbook・Blameless ポストモーテムに記録。',
        },
        {
          title: 'IaC（Terraform）・CI・SLO 検証',
          detail:
            'AWS 構成を Terraform でコード化し、GitHub Actions CI（Python テスト 20 件・Terraform 検証・Docker ビルド）と負荷テストによる SLO 達成（成功率 100%、P95 18.2ms）を実証。',
        },
      ],
      stack: [
        'Python',
        'FastAPI',
        'AWS Lambda',
        'Amazon DynamoDB',
        'CloudWatch',
        'IAM',
        'Terraform',
        'Docker',
        'GitHub Actions',
      ],
      links: [],
    },
    {
      id: 'nomikai-share',
      number: '03',
      name: 'nomikai-share',
      subtitle: 'URL 共有型 飲み会案内アプリ',
      category: 'Web App / Edge Deploy',
      visibility: 'public',
      visibilityNote: 'Public · 公開中',
      summary:
        'ログイン不要・URL を共有するだけで、飲み会の日程・場所・時間・出欠・精算（割り勘）をまとめて管理できる Web アプリ。幹事の案内作成から参加者の確認・出欠登録まで、アカウント登録の手間をなくしつつ安全性も担保して開発・公開しました。',
      highlights: [
        {
          title: 'ログイン不要・ワン URL 共有 UX',
          detail:
            '128bit ランダムトークンの共有 URL を開くだけで日程・場所・時間・出欠・精算へ即アクセスでき、スマホ閲覧でも迷わない情報設計。',
        },
        {
          title: '安全な認可設計と割り勘ロジック',
          detail:
            '256bit 管理トークンの SHA-256 ハッシュ保持や Web Crypto API の PBKDF2 パスコード認可、端数調整込みの最小送金リスト計算を実装。',
        },
        {
          title: 'Workers＋D1 共通設計と自動テスト',
          detail:
            'Web 標準ハンドラで Cloudflare Workers（D1）とローカル Node.js（SQLite）の両環境で動作し、node:test による一気通貫テストを整備。',
        },
      ],
      stack: [
        'JavaScript (ESM)',
        'HTML / CSS',
        'Cloudflare Workers',
        'Cloudflare D1 (SQLite)',
        'Node.js',
        'Web Crypto API',
      ],
      links: [
        {
          label: '公開アプリを見る',
          href: 'https://nomikai-share.kimura-dev06.workers.dev/',
          primary: true,
        },
        {
          label: 'GitHub',
          href: 'https://github.com/kimuradev06/nomikai-share',
        },
      ],
    },
  ] satisfies ProjectItem[],

  skills: [
    {
      category: 'AI / LLM',
      summary: 'RAG 設計・検索精度向上・安全なプロンプト制御',
      items: ['RAG アーキテクチャ設計', 'Gemini API', 'pgvector', 'ハルシネーション抑制', '精度検証'],
    },
    {
      category: 'Backend',
      summary: '型安全な API 設計・データ分離・自動テスト',
      items: ['Python', 'FastAPI', 'REST API 設計', 'PostgreSQL (Neon)', '自動テスト'],
    },
    {
      category: 'Frontend',
      summary: '直感的な UI 実装・レスポンシブ設計',
      items: ['TypeScript', 'React', 'Vite', 'HTML / CSS', 'レスポンシブ UX'],
    },
    {
      category: 'Infrastructure / Cloud',
      summary: 'AWS サーバーレス・IaC・監視 / SRE 実践・エッジ運用',
      items: [
        'AWS Lambda',
        'Amazon DynamoDB',
        'CloudWatch',
        'IAM',
        'Terraform',
        'Docker',
        'GitHub Actions',
        'Cloudflare Workers / Pages',
        'Git / GitHub',
        'Linux 基礎',
      ],
    },
  ] satisfies SkillCategory[],

  contact: {
    lead: 'AI エンジニア（第二新卒枠）としての選考・カジュアル面談のご相談や、Private リポジトリ（url-shortener-sre）のコード・デモ共有につきましては、応募経由または GitHub プロフィールよりお気軽にご連絡ください。',
    links: [
      {
        label: 'GitHub',
        value: 'github.com/kimuradev06',
        href: 'https://github.com/kimuradev06',
        note: '公開リポジトリ・プロフィール',
      },
      {
        label: 'Live App',
        value: 'nomikai-share.kimura-dev06.workers.dev',
        href: 'https://nomikai-share.kimura-dev06.workers.dev/',
        note: 'URL 共有型 飲み会案内アプリ',
      },
      {
        label: 'Portfolio Source',
        value: 'github.com/kimuradev06/my-portfoliosite',
        href: 'https://github.com/kimuradev06/my-portfoliosite',
        note: '本ポートフォリオサイトのソースコード',
      },
    ] satisfies ContactLinkItem[],
  },
};
