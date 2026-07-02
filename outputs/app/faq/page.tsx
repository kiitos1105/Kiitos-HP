import { Footer, Header, PageHero } from "../components";
import { faqs } from "../site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Kiitosへのよくある質問。映像制作、SNS運用、企業案件、見積り、Kiitos Work Roomについて。",
};

export default function FaqPage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="FAQ" title="よくある質問" description="制作依頼やKiitos Work Roomについて、よくいただく質問をまとめました。" />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map(([q, a]) => (
            <article key={q} className="rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
              <h2 className="text-lg font-semibold">{q}</h2>
              <p className="mt-3 leading-7 text-neutral-600 dark:text-white/60">{a}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
