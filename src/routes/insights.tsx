import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Calendar, Image as ImageIcon, Mail } from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";

const TITLE = "Insights — Eliezer Workplace Management";
const DESC =
  "Expert perspectives, industry trends, and the latest from Eliezer Group on facility management, sustainability, technology and operations.";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/insights" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/insights" }],
  }),
  component: InsightsPage,
});

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
      <span className="font-mono text-brand-red">{index}</span>
      <span className="h-px w-8 bg-hairline" />
      <span>{label}</span>
    </div>
  );
}

type Featured = {
  category: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
};

const FEATURED: Featured[] = [
  {
    category: "Technology",
    title: "What is Computer-aided Facility Management (CAFM)?",
    excerpt:
      "CAFM blends business administration, behavioural science, architecture, and engineering to improve organisational performance. Here's what it does and how to implement it.",
    date: "March 18, 2026",
    href: "/insights/what-is-cafm",
  },
  {
    category: "Technology",
    title: "Top Facility Management Software",
    excerpt:
      "Facility management software connects the physical workplace with the people who do the work. We break down the four main types and the top solutions available.",
    date: "March 2, 2026",
    href: "/insights/top-facility-management-software",
  },
];

type Article = {
  category: string;
  title: string;
  excerpt?: string;
  date: string;
  href?: string;
};

const ARTICLES: Article[] = [
  {
    category: "Company News",
    title: "Partnership with Greenpeg",
    excerpt: "Eliezer Workplace Management partners with Greenpeg Engineering, Ikeja.",
    date: "April 10, 2026",
  },
  {
    category: "Company News",
    title: "We Don't Just Fix Issues, We Prevent Them",
    excerpt:
      "In facility management, many companies pride themselves on responding quickly when problems arise. At Eliezer, we believe in prevention.",
    date: "January 12, 2026",
  },
  {
    category: "Company News",
    title: "Eliezer Workgroup: Nigeria's #1 Professional Facility Management Company",
    excerpt: "Creating efficient, safe, and sustainable workplaces.",
    date: "December 22, 2025",
  },
  {
    category: "Sustainability",
    title: "Navigating the Harmattan",
    excerpt: "A comprehensive guide from a facility management perspective.",
    date: "December 21, 2023",
  },
  {
    category: "Safety",
    title: "How to Use and Display Workplace Safety Signs Properly",
    date: "November 25, 2023",
  },
  {
    category: "Catering",
    title: "Best Catering Services in Nigeria",
    date: "November 21, 2023",
  },
  {
    category: "Company News",
    title: "Benefits of Facility Management in the Real Estate Industry",
    date: "November 17, 2023",
  },
  {
    category: "Sustainability",
    title: "Sustainable Facilities Management: A Guide to Green Practices",
    date: "November 16, 2023",
  },
  {
    category: "Sustainability",
    title:
      "The Role of Facility Management in Achieving Building Performance Standards and Sustainability Goals",
    date: "November 5, 2023",
  },
  {
    category: "Company News",
    title: "Facility Management Consultancy – What It Is and Why You Need Consultants",
    date: "September 14, 2023",
  },
];

const CATEGORIES = ["All", "Technology", "Sustainability", "Company News", "Catering", "Safety"];

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand-red bg-brand-red/5 px-3.5 py-1.5 rounded-full border border-brand-red/10">
            The Eliezer Journal
          </div>
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                <span className="text-navy-deep">Insights</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-lg lg:text-xl text-ink-muted leading-relaxed max-w-[48ch] text-pretty font-display font-medium tracking-[-0.01em]">
                Expert perspectives, industry trends, and the latest from Eliezer Group.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ a }: { a: Featured }) {
  return (
    <Link
      to={a.href}
      className="group block rounded-2xl overflow-hidden bg-white border border-hairline hover:shadow-[var(--shadow-lift)] hover:border-navy-deep/20 transition-all duration-300"
    >
      <div className="relative aspect-[16/10] bg-paper overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(46,42,134,0.10),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(225,27,34,0.06),transparent_60%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white border border-hairline shadow-[var(--shadow-card)]">
            <ImageIcon className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
          </span>
        </div>
        <div className="absolute top-5 left-5">
          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-white bg-brand-red px-2.5 py-1 rounded-full">
            {a.category}
          </span>
        </div>
      </div>
      <div className="p-8 lg:p-10">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">
          <Calendar className="h-3.5 w-3.5" />
          {a.date}
        </div>
        <h3 className="mt-4 font-display text-2xl lg:text-[28px] font-bold tracking-[-0.015em] text-navy-deep leading-[1.15] text-balance">
          {a.title}
        </h3>
        <p className="mt-4 text-[15px] text-ink-muted leading-relaxed text-pretty">{a.excerpt}</p>
        <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep">
          Read Article
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}

function FeaturedSection() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="01" label="Featured Articles" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                Reading worth your time.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {FEATURED.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <FeaturedCard a={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ a }: { a: Article }) {
  const Inner = (
    <>
      <div className="relative aspect-[16/10] bg-paper overflow-hidden rounded-xl border border-hairline">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,42,134,0.08),transparent_65%)]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <ImageIcon className="h-6 w-6 text-brand-red/70" strokeWidth={1.5} />
        </div>
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-[0.16em] text-navy-deep bg-white/90 backdrop-blur px-2 py-1 rounded-full border border-hairline">
            {a.category}
          </span>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">
        <Calendar className="h-3.5 w-3.5" />
        {a.date}
      </div>
      <h3 className="mt-3 font-display text-lg lg:text-xl font-bold tracking-[-0.012em] text-navy-deep leading-[1.25] text-balance group-hover:text-brand-red transition-colors duration-300">
        {a.title}
      </h3>
      {a.excerpt && (
        <p className="mt-2 text-[14px] text-ink-muted leading-relaxed text-pretty line-clamp-3">{a.excerpt}</p>
      )}
      <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep">
        Read more
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </div>
    </>
  );
  const className =
    "group block h-full rounded-2xl bg-white p-5 lg:p-6 border border-hairline hover:border-navy-deep/20 hover:shadow-[var(--shadow-lift)] transition-all duration-300";
  return a.href ? (
    <Link to={a.href} className={className}>{Inner}</Link>
  ) : (
    <div className={className}>{Inner}</div>
  );
}

function NewsSection() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(6);
  const filtered = useMemo(
    () => (active === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === active)),
    [active],
  );
  const shown = filtered.slice(0, visible);

  return (
    <section className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-10">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="02" label="Recent News & Updates" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                From the operations floor.
              </h2>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((c) => {
              const isActive = c === active;
              return (
                <button
                  key={c}
                  onClick={() => {
                    setActive(c);
                    setVisible(6);
                  }}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-tight border transition-all duration-200 ${
                    isActive
                      ? "bg-navy-deep text-white border-navy-deep shadow-[0_1px_2px_rgba(46,42,134,0.2)]"
                      : "bg-white text-ink border-hairline hover:border-navy-deep/30 hover:text-navy-deep"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 0.06}>
              <ArticleCard a={a} />
            </Reveal>
          ))}
        </div>

        {visible < filtered.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisible((v) => v + 6)}
              className="group inline-flex items-center gap-2 bg-navy-deep text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-tight hover:bg-navy-mid transition-all duration-300 shadow-[var(--shadow-lift)]"
            >
              Load more
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function NewsletterCTA() {
  return (
    <section className="bg-navy-deep text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
                <Mail className="h-3.5 w-3.5 text-brand-red" />
                Newsletter
              </div>
              <h2 className="mt-5 font-display text-3xl lg:text-[42px] font-extrabold tracking-[-0.022em] text-white text-balance leading-[1.06]">
                Stay informed. Get the latest facility management insights.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex flex-col sm:flex-row gap-3 bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-3"
              >
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="flex-1 bg-transparent px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#F0531C] to-brand-red text-white px-6 py-3 rounded-xl text-sm font-semibold tracking-tight hover:brightness-110 transition-all duration-300 shadow-[var(--shadow-lift)]"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </form>
              <p className="mt-3 text-xs text-white/50 leading-relaxed">
                One thoughtful email a month. Unsubscribe anytime.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function InsightsPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <FeaturedSection />
        <NewsSection />
        <NewsletterCTA />
      </main>
      <Footer />
    </div>
  );
}
