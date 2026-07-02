import Link from "next/link";
import { ArrowIcon, ContactForm, Footer, Header, PageHero } from "../components";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Kiitosへのお問い合わせ。制作依頼、採用、業務提携、Kiitos Work Roomへの参加はこちらから。",
};

export default function ContactPage() {
  return (
    <main className="bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />
      <PageHero label="Contact" title="お問い合わせ" description="制作依頼、採用、業務提携、Kiitos Work Roomへの参加など、お気軽にご相談ください。" dark />
      <section className="bg-neutral-950 px-6 py-24 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-kiitos-blue">Discord</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Discordからの相談も可能です。</h2>
            <p className="mt-6 leading-8 text-white/62">Kiitos Work Roomへの参加、作業会、制作相談などはDiscord導線からも受け付けています。</p>
            <Link href="/work-room" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-black">Discordへ参加 <ArrowIcon /></Link>
          </div>
          <ContactForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
