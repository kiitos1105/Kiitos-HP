import { Footer, Header, PageHero } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "代表メッセージ",
  description: "合同会社Kiitos 代表 武政 匠からのメッセージです。",
};

export default function MessagePage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="Message" title="代表メッセージ" description="「ありがとう（Kiitos）」という言葉を大切に。" />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-neutral-200 bg-white p-8 text-lg leading-10 shadow-soft dark:border-white/10 dark:bg-white/[0.04] sm:p-12">
          <p>「ありがとう（Kiitos）」という言葉を大切に。</p>
          <p className="mt-6">映像制作やSNS運用、そしてKiitos Work Roomを通して、誰かの挑戦を支えられる存在でありたい。</p>
          <p className="mt-6">クリエイティブの力で、人と人、人と企業をつなぎ、「相談してよかった」「頼んでよかった」と思っていただける会社を目指しています。</p>
          <p className="mt-6">これからも挑戦を続け、新しい価値を創造していきます。</p>
          <p className="mt-10 text-base font-semibold">代表<br />武政 匠</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
