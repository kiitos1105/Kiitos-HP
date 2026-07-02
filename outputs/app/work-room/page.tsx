import Link from "next/link";
import { ArrowIcon, Footer, Header, PageHero, SectionTitle } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiitos Work Room",
  description: "Kiitos Work RoomはDiscord連携、ランキング、Focus Tree、レベル、Coin、バッジで集中を楽しくするオンライン作業空間です。",
};

export default function WorkRoomPage() {
  const features = ["Discord Bot", "ランキング", "Focus Tree", "レベル", "Coin", "バッジ"];

  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="Kiitos Work Room" title="ゲーム感覚で集中できる、オンライン作業空間。" description="Discord連携、ランキング、レベル、Focus Tree、Coin、バッジで、ひとりの作業も、誰かと一緒の作業も楽しく続けられるβ版サービスです。" dark />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionTitle label="Overview" title="作業時間を、続けたくなる体験に。" description="Kiitos Work Roomは、作業ログを可視化し、ランキングやレベル、Focus Treeで集中を楽しくするオンライン作業空間です。" />
          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-950 p-5 shadow-blue dark:border-white/10">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 text-white">
              <div className="grid gap-3 sm:grid-cols-3">{["Rank #12", "Level 8", "1,240 Coin"].map((item) => <div key={item} className="rounded-2xl bg-white/10 p-4 font-semibold">{item}</div>)}</div>
              <div className="mt-4 h-72 rounded-2xl bg-[radial-gradient(circle_at_45%_12%,rgba(59,130,246,0.46),transparent_35%),linear-gradient(135deg,#151515,#030303)]" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-neutral-50 px-6 py-24 lg:px-8 dark:bg-black">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Feature" title="特徴" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => <div key={feature} className="reveal rounded-[1.5rem] border border-neutral-200 bg-white p-6 font-semibold shadow-soft dark:border-white/10 dark:bg-white/[0.04]">{feature}</div>)}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-kiitos-blue px-5 py-3 text-sm font-semibold text-white">β版参加ボタン <ArrowIcon /></Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-200 px-5 py-3 text-sm font-semibold dark:border-white/10">Discord参加ボタン <ArrowIcon /></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
