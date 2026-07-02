import { Footer, Header, PageHero, ServiceCards } from "../components";
import Link from "next/link";
import { ArrowIcon } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service",
  description: "Kiitosの事業内容。映像制作、動画編集、SNS運用、デザイン制作、Kiitos Work Room運営をご紹介します。",
};

export default function ServicePage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="Service" title="事業内容" description="映像制作、動画編集、SNS運用、デザイン制作、Kiitos Work Room運営を通して、企業と個人の挑戦を支えます。" dark />
      <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-7xl"><ServiceCards /></div>
        <div className="mx-auto mt-12 max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-kiitos-blue">Kiitos Work Room</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">集中を、ゲーム感覚で続ける。</h2>
              <p className="mt-3 max-w-2xl leading-7 text-white/58">Discord連携、ランキング、レベル、Focus Tree、Coin、バッジで作業体験をアップデートします。</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/work-room" className="inline-flex items-center justify-center gap-2 rounded-full bg-kiitos-blue px-5 py-3 text-sm font-semibold text-white">Kiitos Work Roomを見る <ArrowIcon /></Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white">β版に参加する <ArrowIcon /></Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
