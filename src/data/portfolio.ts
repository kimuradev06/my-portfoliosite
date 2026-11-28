export interface HighlightItem {
  label: string;
  value: string;
  note: string;
}

export interface StrengthItem {
  title: string;
  fromBank: string;
  toInfra: string;
}

export interface CertificationItem {
  name: string;
  status: '取得済' | '学習中';
  year?: string;
}

export type LearningStatus = '制作で使用' | '学習中' | '次の目標';

export interface LearningTechItem {
  name: string;
  status: LearningStatus;
  note: string;
}

export interface LearningGroup {
  category: string;
  items: LearningTechItem[];
}

export interface WorkItem {
  id: string;
  code: string;
  title: string;
  period: string;
  type: string;
  summary: string;
  motivation: string;
  learnings: string[];
  stack: string[];
  links?: { label: string; href: string }[];
}

export interface CareerEntry {
  period: string;
  organization: string;
  role: string;
  summary: string;
  highlights: string[];
}

export interface OutputEntry {
  date: string;
  title: string;
  platform: string;
  href: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
}

/**
 * ============================================================
 * ポートフォリオ設定ファイル（初学者・異業種転職向け）
 * 銀行員からのキャリアチェンジを強みとして伝えつつ、
 * 学習状況・個人開発・アウトプットを誠実にまとめられます。
 * ============================================================
 */
export const PORTFOLIO = {
  meta: {
    docTitle: 'kimu.dev',
    version: 'Updated 2026.11',
    status: 'エンジニア転職活動中 / カジュアル面談歓迎',
    location: 'Tokyo, Japan',
  },

  profile: {
    name: 'きむ（KIMU）',
    role: 'Aspiring Backend / Infrastructure Engineer',
    headline:
      '銀行員として培った「正確性・リスク意識・課題解決力」を土台に、バックエンド・インフラエンジニアを目指して日々学習と開発に取り組んでいます。',
    story: [
      '前職では銀行員として、ミスが許されない金融実務や顧客課題のヒアリング・業務改善に携わってきました。日々の業務の中で、システムやインフラが社会の安心を支えていることを実感し、「自分も裏側の仕組みをつくる側になりたい」とエンジニアへの転身を決意しました。',
      '現在はまだ学習を始めた段階ですが、公式ドキュメントを丁寧に読み解く姿勢と、手を動かして検証・記録する習慣を大切にしながら、Webの基礎・Linux・クラウド（AWS / Cloudflare）・バックエンド開発を継続的に学んでいます。',
    ],
    highlights: [
      { label: 'Background', value: '銀行員', note: '正確性・リスク管理・折衝力' },
      { label: 'Target Role', value: 'Backend / Infra', note: 'サーバー・クラウド基盤志望' },
      { label: 'Current Focus', value: 'Linux / Cloud', note: 'Web基礎・Docker・AWS学習中' },
      { label: 'Style', value: '手を動かして学ぶ', note: 'アウトプット・継続検証' },
    ] satisfies HighlightItem[],
    strengths: [
      {
        title: '正確性・リスク管理意識',
        fromBank: '金額や手続きに一切のミスが許されない銀行実務で、確認手順の徹底とリスクの事前洗い出しを習慣化。',
        toInfra: 'インフラ運用やバックエンド設計において、障害を未然に防ぐチェック体制・安全な変更手順の意識へ活かします。',
      },
      {
        title: '業務理解と丁寧なコミュニケーション',
        fromBank: '個人のお客様や社内関係部門と連携し、背景や課題を整理して最適な提案を行ってきました。',
        toInfra: 'ビジネス要件を正しく汲み取り、開発チーム・運用メンバーと認識を揃えて進める力として活かします。',
      },
      {
        title: '規程・ドキュメントを正確に読み解く力',
        fromBank: '複雑な金融規程や法令・マニュアルを読み込み、実務へ正しく落とし込む業務を継続。',
        toInfra: '技術の公式ドキュメント・エラーログ・セキュリティ要件を粘り強く読み解く学習姿勢につながっています。',
      },
      {
        title: '地道な継続力と改善志向',
        fromBank: '日々の業務における非効率な手順を見直し、チーム全体で再現できる形に整えてきました。',
        toInfra: '毎日の学習記録や自動化（IaC・CI/CD）への関心につながっており、着実にスキルを積み上げています。',
      },
    ] satisfies StrengthItem[],
    certifications: [
      { name: '基本情報技術者試験（FE）', status: '学習中' },
      { name: 'ITパスポート', status: '取得済み',year: '2026年3月' },
      { name: 'LinuC レベル1 / Linux基礎', status: '学習中' },
      { name: 'FP3級 / 銀行業務検定（法務・財務）※仮', status: '取得済', year: '前職取得' },
    ] satisfies CertificationItem[],
  },

  learning: [
    {
      category: 'インフラ・ネットワーク基礎',
      items: [
        {
          name: 'Linux / CLI',
          status: '学習中',
          note: 'ファイル操作・権限・プロセス・ネットワーク確認コマンドを仮想環境で実践中',
        },
        {
          name: 'Cloudflare Pages / DNS',
          status: '制作で使用',
          note: '本ポートフォリオサイトのビルド設定・ホスティング・独自ドメイン/HTTPSの基本を実践',
        },
        {
          name: 'Docker',
          status: '学習中',
          note: 'Dockerfile・docker compose を使ったローカル開発環境の構築を学習中',
        },
        {
          name: 'AWS（VPC / EC2 / RDS / IAM）',
          status: '学習中',
          note: 'ネットワーク構成や最小権限の考え方をハンズオンで検証中',
        },
      ],
    },
    {
      category: 'バックエンド・開発基礎',
      items: [
        {
          name: 'Git / GitHub',
          status: '制作で使用',
          note: 'ブランチ運用・コミット履歴管理・Pull Request の基本フローを実践',
        },
        {
          name: 'TypeScript / HTML / CSS',
          status: '制作で使用',
          note: '本ポートフォリオサイトの構築を通じてコンポーネント設計と型チェックを経験',
        },
        {
          name: 'Go または Python（バックエンド）',
          status: '学習中',
          note: 'HTTPサーバー・REST APIの基礎とエラーハンドリングを学習中',
        },
        {
          name: 'SQL / PostgreSQL',
          status: '次の目標',
          note: 'テーブル設計・正規化・基本的なCRUDとトランザクションの理解を予定',
        },
      ],
    },
  ] satisfies LearningGroup[],

  works: [
    {
      id: 'portfolio-site',
      code: 'WORK-01',
      title: 'ドキュメント風ポートフォリオサイト（本サイト）',
      period: '2026.11',
      type: '個人制作・Cloudflare デプロイ',
      summary:
        '自身の経歴や学習状況をわかりやすく伝えるために作成した静的ポートフォリオサイト。読みやすさと表示速度を重視し、Cloudflare での公開までを一貫して行いました。',
      motivation:
        '初めて自分のWebサイトを設計・ビルド・デプロイする一連の流れを経験し、フロントエンドからホスティングまでの仕組みを体感するために制作しました。',
      learnings: [
        'Vite + TypeScript による静的ビルドの仕組みと、データ定義と表示ロジックの分離',
        'Cloudflare Pages / Workers Static Assets の設定（wrangler.jsonc・セキュリティヘッダー）',
        'レスポンシブ設計や見出し構造など、読み手にとって分かりやすい情報整理の考え方',
      ],
      stack: ['TypeScript', 'React', 'Vite', 'Cloudflare', 'Git / GitHub'],
      links: [{ label: 'GitHub Repository', href: 'https://github.com/' }],
    },
    {
      id: 'learning-api-app',
      code: 'WORK-02',
      title: '学習記録用 REST API ＆ Docker 検証環境（制作予定 / 学習中）',
      period: '2026.11 — 進行中',
      type: '学習アウトプット',
      summary:
        '日々の勉強時間やメモを登録・取得できるシンプルなバックエンドAPIと、Docker Compose によるDB連携環境を構築しながら、Webリクエストの裏側を学んでいます。',
      motivation:
        '「APIとは何か」「DBとどう通信しているか」を本を読むだけでなく、実際にコンテナを動かしてログやSQLを確認しながら理解するため。',
      learnings: [
        'HTTPメソッド・ステータスコード・JSONレスポンスの基本設計',
        'Docker Compose を使ったアプリコンテナとDBコンテナのネットワーク連携',
        '環境変数による設定分離と、エラー時にログから原因を追うデバッグ手順',
      ],
      stack: ['Docker', 'Linux', 'REST API', 'SQL（学習中）'],
    },
  ] satisfies WorkItem[],

  career: [
    {
      period: '2026.XX — Present',
      organization: 'エンジニア転職に向けた学習期間',
      role: 'バックエンド・インフラ領域の独学・実践',
      summary:
        '未経験からバックエンド・インフラエンジニアとして活躍するため、基礎理論とハンズオン検証を両立して学習を継続しています。',
      highlights: [
        'Linux・ネットワーク・HTTPの基礎を整理し、学習内容を技術メモとして記録',
        'Git / GitHub と Cloudflare を用いたポートフォリオ構築・デプロイを実践',
        '基本情報技術者・AWS CLF などの資格取得に向けた体系的な学習を進行中',
      ],
    },
    {
      period: '20XX.04 — 20XX.XX',
      organization: '〇〇銀行（仮）',
      role: '銀行員（営業 / 融資・事務 ※ご自身の担当に書き換え）',
      summary:
        '金融機関にて、厳格なコンプライアンスと正確性が求められる実務を担当。お客様や関係部署との丁寧な折衝と業務効率化に取り組みました。',
      highlights: [
        'ミスが許されない事務・確認業務において、チェックリスト整備と二重確認を徹底',
        '顧客の課題をヒアリングし、状況に応じた金融商品・業務手続きの提案を実施',
        '日々の定型業務を見直し、手順書を整理することでチーム全体の作業品質を向上',
      ],
    },
  ] satisfies CareerEntry[],

  outputs: [
    {
      date: '2026.11',
      title: '【初学者メモ】銀行員からエンジニアを目指してポートフォリオをCloudflareに公開した記録',
      platform: 'Zenn（仮）',
      href: 'https://zenn.dev/',
    },
    {
      date: '2026.11',
      title: 'Linuxコマンドと権限管理の基礎をハンズオンで整理してみた',
      platform: 'Zenn（仮）',
      href: 'https://zenn.dev/',
    },
  ] satisfies OutputEntry[],

  contacts: [
    {
      label: 'Email',
      value: 'hello@example.dev',
      href: 'mailto:hello@example.dev',
      copyable: true,
    },
    {
      label: 'GitHub',
      value: 'github.com/your-handle',
      href: 'https://github.com/',
    },
    {
      label: 'Zenn',
      value: 'zenn.dev/your-handle',
      href: 'https://zenn.dev/',
    },
    {
      label: 'X (Twitter)',
      value: '@your_handle',
      href: 'https://x.com/',
    },
  ] satisfies ContactItem[],
};
