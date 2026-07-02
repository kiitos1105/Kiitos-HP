export const baseUrl = "https://kiitos-official.vercel.app";

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/service" },
  { label: "Works", href: "/works" },
  { label: "News", href: "/news" },
  { label: "Work Room", href: "/work-room" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    title: "映像制作",
    description: "企画から撮影、編集、納品まで。企業やクリエイターの想いが伝わる映像を制作します。",
    image: "/images/work-pr.png",
    items: ["テレビ", "YouTube", "企業PR", "イベント映像", "MV", "SNS動画"],
  },
  {
    title: "動画編集",
    description: "視聴維持率、テンポ、ブランドの見え方まで意識した動画編集を行います。",
    image: "/images/work-youtube.png",
    items: ["YouTube編集", "ショート動画", "TikTok", "Instagram Reels", "企業動画"],
  },
  {
    title: "SNS運用",
    description: "企画、投稿制作、分析改善を通して、継続的に届く発信を支援します。",
    image: "/images/work-sns.png",
    items: ["TikTok運用", "Instagram運用", "YouTube運営", "ショート動画企画", "分析改善"],
  },
  {
    title: "デザイン制作",
    description: "告知、集客、ブランド表現に必要な各種クリエイティブを制作します。",
    image: "/images/work-web.png",
    items: ["サムネイル", "ポスター", "イベント画像", "広告クリエイティブ", "SNS画像"],
  },
  {
    title: "Kiitos Work Room",
    description: "Discordと連携した、ゲーム感覚で集中できるオンライン作業空間サービスです。",
    image: "/images/work-product.png",
    items: ["Discord連携", "ランキング", "レベル", "Focus Tree", "バッジ", "ゲーム感覚で集中"],
    href: "/work-room",
  },
];

export const works = [
  { title: "企業PR映像", category: "映像制作", image: "/images/work-pr.png", description: "企業の魅力や思想を伝えるブランドムービー。" },
  { title: "SNSショート企画", category: "SNS", image: "/images/work-sns.png", description: "TikTok、Reels、Shortsに最適化した企画制作。" },
  { title: "サムネイル制作", category: "デザイン", image: "/images/work-web.png", description: "クリック率と世界観を両立するビジュアル制作。" },
  { title: "テレビ番組編集", category: "テレビ", image: "/images/work-youtube.png", description: "構成意図を読み取り、伝わる編集へ整える制作。" },
  { title: "イベント映像", category: "イベント", image: "/images/work-product.png", description: "当日の熱量を記録し、次の集客にも活きる映像へ。" },
];

export const news = [
  { date: "2026.06.23", category: "会社情報", title: "Kiitos公式ホームページを全面リニューアルしました。" },
  { date: "2026.06.20", category: "Kiitos情報", title: "Kiitos Work Room β版の参加導線を公開しました。" },
  { date: "2026.06.10", category: "アップデート", title: "Discord Bot開発を開始しました。" },
  { date: "2026.06.01", category: "イベント", title: "オンライン作業会の試験運用を開始しました。" },
  { date: "2026.05.25", category: "採用情報", title: "制作パートナー募集の受付を開始しました。" },
];

export const faqs = [
  ["どんな映像が作れますか？", "企業PR、YouTube、SNS動画、イベント映像、MV、テレビ関連映像など、目的に合わせて制作できます。"],
  ["SNS運用はお願いできますか？", "可能です。企画、投稿制作、分析改善まで、アカウントの目的に合わせて支援します。"],
  ["企業案件は可能ですか？", "可能です。法人向けの映像制作、動画編集、SNS運用、デザイン制作に対応しています。"],
  ["見積りは無料ですか？", "無料です。内容が固まっていない段階でも、お気軽にご相談ください。"],
  ["Kiitos Work Roomとは？", "Discordと連携し、ランキング、レベル、Focus Treeなどで集中を楽しくするオンライン作業空間サービスです。"],
];

export const companyRows = [
  ["会社名", "合同会社 Kiitos"],
  ["代表者", "武政 匠"],
  ["所在地", "〒104-0061\n東京都中央区銀座1丁目12番4号\nN&E BLD.6F"],
  ["事業内容", "映像制作 / 動画編集 / SNS運用 / デザイン制作 / Kiitos Work Room運営"],
  ["営業時間", "平日\n10:00〜19:00"],
  ["お問い合わせ", "お問い合わせフォーム / Discord"],
];

export const history = [
  "合同会社Kiitos 設立",
  "映像制作事業開始",
  "SNS運用開始",
  "Kiitos Work Room β版公開",
  "Discord Bot開発開始",
];
