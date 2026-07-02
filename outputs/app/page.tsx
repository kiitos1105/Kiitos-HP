import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, ContactForm, CtaButtons, Header, Footer, SectionTitle, ServiceCards, WorksGrid } from "./components";
import { faqs, news } from "./site-data";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-black dark:bg-neutral-950 dark:text-white">
      <Header />

      <section className="relative flex min-h-screen items-center bg-black text-white">
        <div className="video-fallback absolute inset-0" />
        <video className="absolute inset-0 h-full w-full object-cover opacity-45" autoPlay muted loop playsInline poster="/images/hero-studio.png">
          <source src="/videos/kiitos-background.mp4" type="video/mp4" />
        </video>
        <div className="ambient-shift absolute left-1/2 top-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.34),transparent_64%)] blur-3xl" />
        <div className="ambient-shift absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(214,177,106,0.18),transparent_66%)] blur-3xl" />
        <div className="grid-fade absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.1),transparent_18%),linear-gradient(to_bottom,rgba(0,0,0,0.24),rgba(0,0,0,0.92))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 text-center lg:px-8">
          <div className="reveal mx-auto max-w-6xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white/78 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-kiitos-blue shadow-blue" />
              Video / SNS / Creative / Future
            </div>
            <h1 className="mx-auto text-6xl font-semibold tracking-[-0.075em] sm:text-8xl lg:text-[9.5rem] lg:leading-[0.9]">
              つくるを、
              <span className="block bg-gradient-to-b from-white via-white to-white/42 bg-clip-text text-transparent">もっと楽しく。</span>
            </h1>
            <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-white/68 sm:text-xl">
              映像制作・SNS運用・Kiitos Work Roomを通して、人と人をつなぐクリエイティブを届ける。
            </p>
            <div className="mt-10 flex justify-center"><CtaButtons dark /></div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/work-room" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-kiitos-blue hover:text-white">
                Kiitos Work Roomを見る <ArrowIcon />
              </Link>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-black">
                β版に参加する <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-white/42">
          Scroll
          <div className="mx-auto mt-3 h-12 w-px overflow-hidden bg-white/12">
            <div className="h-5 w-px animate-pulse bg-white/70" />
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionTitle label="About" title="ありがとうが自然と生まれる、クリエイティブを。" description="Kiitosはフィンランド語で「ありがとう」。映像制作だけではなく、人と人をつなぐコミュニティやサービスを作り続けます。" />
          <div className="grid gap-4 sm:grid-cols-3">
            {["企業としての信用向上", "制作依頼獲得", "Work Room導線"].map((item) => (
              <div key={item} className="reveal rounded-[1.5rem] border border-neutral-200 bg-neutral-50 p-5 dark:border-white/10 dark:bg-white/[0.04]">
                <p className="text-sm font-semibold text-neutral-900 dark:text-white">{item}</p>
                <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-white/58">見た目と導線の両方から、次のアクションにつながる体験を設計します。</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-neutral-950 px-6 py-24 text-white sm:py-32 lg:px-8">
        <div className="ambient-shift absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.18),transparent_64%)] blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="Service" title="事業内容" description="映像、編集、SNS、デザイン、Kiitos Work Room。挑戦を支えるための制作と運営を行います。" dark />
          <div className="mt-14"><ServiceCards /></div>
        </div>
      </section>

      <section className="bg-black px-6 py-24 text-white sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionTitle label="Works" title="制作実績" description="現在はダミー画像を含むカード表示です。今後CMSからカテゴリ別に追加できる構成を想定しています。" dark />
            <Link href="/works" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black">
              すべて見る <ArrowIcon />
            </Link>
          </div>
          <div className="mt-14"><WorksGrid /></div>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <SectionTitle label="Kiitos Work Room" title="集中を、ゲーム感覚で。" description="Discord連携、ランキング、レベル、Focus Tree、Coin、バッジ。作業時間をただの記録ではなく、続けたくなる体験に変えます。" />
            <Link href="/work-room" className="mt-8 inline-flex items-center gap-2 rounded-full bg-kiitos-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">
              Kiitos Work Roomを見る <ArrowIcon />
            </Link>
          </div>
          <div className="reveal rounded-[2rem] border border-neutral-200 bg-neutral-950 p-4 shadow-blue dark:border-white/10">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-5 text-white">
              <div className="grid gap-4 sm:grid-cols-3">
                {["Level 12", "3,420 Coin", "Focus Tree"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/10 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-kiitos-blue">Status</p>
                    <p className="mt-2 text-xl font-semibold">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-64 rounded-2xl bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.38),transparent_34%),linear-gradient(135deg,#111,#030303)]" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 px-6 py-24 sm:py-32 lg:px-8 dark:bg-black">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="News" title="お知らせ" />
          <div className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
            {news.slice(0, 4).map((item) => (
              <Link key={`${item.date}-${item.title}`} href="/news" className="grid gap-3 py-7 transition hover:text-kiitos-blue md:grid-cols-[150px_150px_1fr]">
                <time className="text-sm font-semibold text-neutral-500">{item.date}</time>
                <span className="text-sm font-semibold text-kiitos-blue">{item.category}</span>
                <span className="font-medium">{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionTitle label="FAQ" title="よくある質問" />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {faqs.slice(0, 4).map(([q, a]) => (
              <div key={q} className="reveal rounded-[1.5rem] border border-neutral-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/[0.04]">
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-white/58">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 px-6 py-24 text-white sm:py-32 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionTitle label="Contact" title="この会社に、相談してみたいと思ったら。" description="制作依頼、採用、業務提携、Kiitos Work Roomへの参加まで。まずはお気軽にご相談ください。" dark />
            <Link href="/work-room" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-black">
              Discordへ参加 <ArrowIcon />
            </Link>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
