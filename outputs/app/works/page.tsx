import { Footer, Header, PageHero, SectionTitle, WorksGrid } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Works",
  description: "Kiitosの制作実績。映像制作、SNS、デザイン、テレビ、イベントの実績をカード形式で紹介します。",
};

export default function WorksPage() {
  const categories = ["映像制作", "SNS", "デザイン", "テレビ", "イベント"];

  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="Works" title="制作実績" description="カテゴリごとに制作実績を蓄積できるカード型の構成です。今後CMSで追加できる情報設計を想定しています。" dark />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category) => <span key={category} className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold dark:border-white/10">{category}</span>)}
          </div>
          <WorksGrid />
        </div>
      </section>
      <Footer />
    </main>
  );
}
