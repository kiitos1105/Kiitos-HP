import { Footer, Header, PageHero } from "../components";
import { companyRows } from "../site-data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Company",
  description: "合同会社 Kiitosの会社概要。代表者、所在地、事業内容、営業時間、お問い合わせ情報を掲載しています。",
};

export default function CompanyPage() {
  return (
    <main className="bg-black text-white">
      <Header />
      <section className="relative overflow-hidden px-6 pb-20 pt-36 lg:px-8">
        <div className="ambient-shift absolute right-0 top-10 h-[520px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.22),transparent_66%)] blur-3xl" />
        <div className="absolute left-0 top-1/3 h-[380px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,177,106,0.14),transparent_66%)] blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-kiitos-blue">Company</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.055em] sm:text-7xl">信頼できる制作パートナーとして。</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">合同会社 Kiitosの基本情報です。制作依頼、採用、業務提携のご相談もお問い合わせフォームより承ります。</p>
        </div>
      </section>
      <section className="px-6 pb-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="luxury-card h-fit rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d6b16a]">Kiitos LLC</p>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em]">Creative Company</h2>
            <p className="mt-4 leading-7 text-white/58">映像、SNS、デザイン、コミュニティを横断し、挑戦を届ける会社です。</p>
          </aside>
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur">
            {companyRows.map(([label, value]) => (
              <div key={label} className="grid gap-3 border-b border-white/10 px-6 py-6 last:border-b-0 md:grid-cols-[220px_1fr] md:px-8">
                <dt className="text-sm font-semibold text-[#d6b16a]">{label}</dt>
                <dd className="whitespace-pre-line font-medium leading-8 text-white/88">{value}</dd>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
