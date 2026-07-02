import { Footer, Header, PageHero } from "../components";
import { news } from "../site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News",
  description: "Kiitosのお知らせ。会社情報、アップデート、イベント、Kiitos情報、採用情報を掲載します。",
};

export default function NewsPage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="News" title="お知らせ" description="会社情報、アップデート、イベント、Kiitos情報、採用情報を掲載します。" />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
          {news.map((item) => (
            <article key={`${item.date}-${item.title}`} className="grid gap-3 py-7 md:grid-cols-[150px_150px_1fr]">
              <time className="text-sm font-semibold text-neutral-500">{item.date}</time>
              <span className="text-sm font-semibold text-kiitos-blue">{item.category}</span>
              <h2 className="font-medium">{item.title}</h2>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
