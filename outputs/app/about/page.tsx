import { Footer, Header, PageHero, SectionTitle } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Kiitosについて。フィンランド語でありがとうを意味するKiitosの想い、Mission、Vision、Valueをご紹介します。",
};

export default function AboutPage() {
  const values = ["挑戦を楽しむ", "感謝を忘れない", "スピードを大切にする", "品質に妥協しない", "ユーザーファースト"];

  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="About" title="Kiitosについて" description="「Kiitos」はフィンランド語で「ありがとう」。ありがとうが自然と生まれるサービスやクリエイティブを届けます。" />
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle label="Story" title="人と人をつなぐ、クリエイティブを作り続ける。" />
          <div className="space-y-6 text-lg leading-9 text-neutral-600 dark:text-white/62">
            <p>私たちは「ありがとう」が自然と生まれるサービスやクリエイティブを届けたいという想いから、この名前を付けました。</p>
            <p>映像制作だけではなく、人と人をつなぐコミュニティやサービスを作り続けます。</p>
          </div>
        </div>
      </section>
      <section className="bg-neutral-50 px-6 py-24 lg:px-8 dark:bg-black">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {[
            ["Mission", "挑戦する人の背中を押す。"],
            ["Vision", "クリエイティブの力で、人と人をつなぐ。"],
            ["Value", "ユーザーにとって本当に価値ある体験を作る。"],
          ].map(([label, text]) => (
            <article key={label} className="reveal rounded-[2rem] border border-neutral-200 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-kiitos-blue">{label}</p>
              <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em]">{text}</h2>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-5 grid max-w-7xl gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value) => (
            <div key={value} className="rounded-full border border-neutral-200 bg-white px-5 py-3 text-center text-sm font-semibold dark:border-white/10 dark:bg-white/[0.04]">{value}</div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
