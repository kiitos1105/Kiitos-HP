import { Footer, Header, PageHero } from "../components";
import { history } from "../site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "History",
  description: "合同会社Kiitosの沿革。設立、映像制作事業、SNS運用、Kiitos Work Room β版、Discord Bot開発の歩み。",
};

export default function HistoryPage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="History" title="沿革" description="Kiitosの歩み。制作事業とKiitos Work Roomを並行して育てています。" />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-kiitos-blue">2026</p>
            <div className="mt-8 space-y-5">
              {history.map((item) => <div key={item} className="border-l border-kiitos-blue pl-5 font-semibold">{item}</div>)}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
