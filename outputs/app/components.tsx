import Image from "next/image";
import Link from "next/link";
import { navItems, services, works } from "./site-data";

export function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/15 bg-black/60 px-4 py-3 text-white shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-6">
        <Link href="/" className="text-xl font-semibold tracking-tight">Kiitos</Link>
        <nav className="hidden items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/64 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-white">{item.label}</Link>
          ))}
        </nav>
        <Link href="/contact" className="rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition hover:bg-kiitos-blue hover:text-white">
          Contact
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  const links = [
    ["会社概要", "/company"],
    ["代表メッセージ", "/message"],
    ["事業内容", "/service"],
    ["制作実績", "/works"],
    ["Kiitos Work Room", "/work-room"],
    ["沿革", "/history"],
    ["FAQ", "/faq"],
    ["News", "/news"],
    ["お問い合わせ", "/contact"],
    ["利用規約", "#"],
    ["プライバシーポリシー", "#"],
  ];

  return (
    <footer className="border-t border-neutral-200 bg-white px-6 py-12 text-neutral-600 dark:border-white/10 dark:bg-neutral-950 dark:text-white/60 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <Link href="/" className="text-2xl font-semibold tracking-tight text-black dark:text-white">Kiitos</Link>
          <p className="mt-4 max-w-sm text-sm leading-6">映像制作・動画編集・SNS運用・クリエイティブ制作を通して、挑戦する人の背中を押します。</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {links.map(([label, href]) => (
            <Link key={label} href={href} className="text-sm transition hover:text-kiitos-blue">{label}</Link>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-neutral-200 pt-6 text-xs dark:border-white/10">Copyright © Kiitos</div>
    </footer>
  );
}

export function CtaButtons({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link href="/service" className="inline-flex items-center justify-center gap-2 rounded-full bg-kiitos-blue px-5 py-3 text-sm font-semibold text-white shadow-blue transition hover:bg-blue-500">
        事業内容を見る <ArrowIcon />
      </Link>
      <Link href="/works" className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${dark ? "border-white/15 bg-white/10 text-white hover:bg-white hover:text-black" : "border-neutral-200 bg-white text-black hover:border-kiitos-blue hover:text-kiitos-blue"}`}>
        制作実績を見る <ArrowIcon />
      </Link>
      <Link href="/contact" className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${dark ? "border-white/15 bg-white/10 text-white hover:bg-white hover:text-black" : "border-neutral-200 bg-white text-black hover:border-kiitos-blue hover:text-kiitos-blue"}`}>
        お問い合わせ <ArrowIcon />
      </Link>
      <Link href="/work-room" className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition ${dark ? "border-white/15 bg-white/10 text-white hover:bg-white hover:text-black" : "border-neutral-200 bg-white text-black hover:border-kiitos-blue hover:text-kiitos-blue"}`}>
        Kiitos Work Roomを見る <ArrowIcon />
      </Link>
    </div>
  );
}

export function PageHero({ label, title, description, dark = false }: { label: string; title: string; description: string; dark?: boolean }) {
  return (
    <section className={`relative overflow-hidden px-6 pb-20 pt-36 lg:px-8 ${dark ? "bg-black text-white" : "bg-neutral-50 text-black dark:bg-neutral-950 dark:text-white"}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_12%,rgba(59,130,246,0.18),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-kiitos-blue">{label}</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">{title}</h1>
        <p className={`mt-6 max-w-2xl text-base leading-8 sm:text-lg ${dark ? "text-white/62" : "text-neutral-600 dark:text-white/62"}`}>{description}</p>
        <div className="mt-8"><CtaButtons dark={dark} /></div>
      </div>
    </section>
  );
}

export function SectionTitle({ label, title, description, dark = false }: { label: string; title: string; description?: string; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-kiitos-blue">{label}</p>
      <h2 className={`mt-5 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl ${dark ? "text-white" : "text-black dark:text-white"}`}>{title}</h2>
      {description ? <p className={`mt-6 text-base leading-8 ${dark ? "text-white/60" : "text-neutral-600 dark:text-white/60"}`}>{description}</p> : null}
    </div>
  );
}

export function ServiceCards() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <article key={service.title} className="luxury-card reveal group overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-blue dark:bg-white/[0.045]">
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image src={service.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/74 via-black/12 to-transparent" />
            <div className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/78 backdrop-blur">Kiitos</div>
          </div>
          <div className="p-7">
            <h3 className="text-2xl font-semibold tracking-[-0.02em] text-black dark:text-white">{service.title}</h3>
            <p className="mt-4 leading-7 text-neutral-600 dark:text-white/60">{service.description}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {service.items.map((item) => <li key={item} className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700 dark:bg-white/10 dark:text-white/70">{item}</li>)}
            </ul>
            {service.href ? (
              <div className="mt-6 flex flex-wrap gap-2">
                <Link href={service.href} className="inline-flex items-center gap-2 rounded-full bg-kiitos-blue px-4 py-2 text-sm font-semibold text-white">Kiitos Work Roomを見る <ArrowIcon /></Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-800 dark:border-white/10 dark:text-white">β版に参加する <ArrowIcon /></Link>
              </div>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}

export function WorksGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {works.map((work) => (
        <article key={work.title} className="luxury-card reveal group overflow-hidden rounded-[1.75rem] border border-neutral-200 bg-white shadow-soft transition duration-300 hover:-translate-y-2 hover:shadow-blue dark:border-white/10 dark:bg-white/[0.04]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={work.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, 100vw" />
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-kiitos-blue">{work.category}</p>
            <h3 className="mt-3 text-xl font-semibold text-black dark:text-white">{work.title}</h3>
            <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-white/58">{work.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ContactForm() {
  return (
    <form className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-white/72">会社名<input className="rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none focus:border-kiitos-blue" /></label>
        <label className="grid gap-2 text-sm font-medium text-white/72">お名前<input className="rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none focus:border-kiitos-blue" /></label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-medium text-white/72">メールアドレス<input type="email" className="rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none focus:border-kiitos-blue" /></label>
      <label className="mt-5 grid gap-2 text-sm font-medium text-white/72">お問い合わせ内容<textarea className="min-h-40 rounded-2xl border border-white/10 bg-white px-4 py-3 text-black outline-none focus:border-kiitos-blue" /></label>
      <button type="button" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-kiitos-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500">送信 <ArrowIcon /></button>
    </form>
  );
}
