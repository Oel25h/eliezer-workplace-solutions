import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Check, Image as ImageIcon } from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type Related = { title: string; href: string; category: string; date: string };

export function ArticleHero({
  category,
  title,
  date,
}: {
  category: string;
  title: string;
  date: string;
}) {
  return (
    <section className="relative bg-white border-b border-hairline">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 pt-16 lg:pt-24 pb-12 lg:pb-16">
        <Reveal>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-ink-muted hover:text-navy-deep transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Insights
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-8 flex items-center gap-3">
            <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-[0.18em] text-white bg-brand-red px-2.5 py-1 rounded-full">
              {category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">
              <Calendar className="h-3.5 w-3.5" />
              {date}
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-[-0.025em] leading-[1.05] text-navy-deep text-balance">
            {title}
          </h1>
        </Reveal>
      </div>
      <div className="max-w-5xl mx-auto px-6 lg:px-8 pb-12">
        <Reveal delay={0.15}>
          <div className="relative aspect-[16/8] rounded-2xl bg-paper border border-hairline overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(46,42,134,0.12),transparent_60%),radial-gradient(ellipse_at_bottom_right,rgba(225,27,34,0.06),transparent_60%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white border border-hairline shadow-[var(--shadow-card)]">
                <ImageIcon className="h-6 w-6 text-brand-red" strokeWidth={1.5} />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ArticleBody({ children }: { children: ReactNode }) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <Reveal>
          <article className="prose-article">{children}</article>
        </Reveal>
      </div>
    </section>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-14 first:mt-0 font-display text-3xl lg:text-[36px] font-extrabold tracking-[-0.02em] text-navy-deep leading-[1.1] text-balance">
      {children}
    </h2>
  );
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-5 text-[17px] lg:text-[18px] text-ink leading-[1.75] text-pretty">{children}</p>;
}

export function BulletList({ items }: { items: { term: string; desc?: string }[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li
          key={item.term}
          className="flex gap-4 rounded-xl border border-hairline bg-paper/60 p-5"
        >
          <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-brand-red" />
          <div>
            <div className="font-display text-[17px] font-bold tracking-[-0.01em] text-navy-deep">
              {item.term}
            </div>
            {item.desc && (
              <p className="mt-1 text-[15.5px] text-ink-muted leading-relaxed">{item.desc}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 grid sm:grid-cols-2 gap-3">
      {items.map((i) => (
        <li
          key={i}
          className="flex items-start gap-3 rounded-xl border border-hairline bg-white p-4"
        >
          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red/10">
            <Check className="h-3.5 w-3.5 text-brand-red" strokeWidth={2.5} />
          </span>
          <span className="text-[15px] text-ink font-medium leading-snug">{i}</span>
        </li>
      ))}
    </ul>
  );
}

export function SimpleGrid({ items }: { items: string[] }) {
  return (
    <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {items.map((i) => (
        <div
          key={i}
          className="rounded-xl border border-hairline bg-paper px-4 py-3 text-[14.5px] font-semibold text-navy-deep"
        >
          {i}
        </div>
      ))}
    </div>
  );
}

export function RelatedSection({ items }: { items: Related[] }) {
  return (
    <section className="bg-paper border-y border-hairline py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
          <span className="font-mono text-brand-red">→</span>
          <span className="h-px w-8 bg-hairline" />
          <span>Related Insights</span>
        </div>
        <h2 className="mt-5 font-display text-3xl lg:text-4xl font-extrabold tracking-[-0.022em] text-ink leading-[1.08]">
          Keep reading.
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {items.map((r) => (
            <Link
              key={r.title}
              to={r.href}
              className="group block h-full rounded-2xl bg-white p-6 border border-hairline hover:border-navy-deep/20 hover:shadow-[var(--shadow-lift)] transition-all duration-300"
            >
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-brand-red">
                {r.category}
              </div>
              <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.012em] text-navy-deep leading-[1.25] text-balance group-hover:text-brand-red transition-colors duration-300">
                {r.title}
              </h3>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">{r.date}</span>
                <ArrowUpRight className="h-4 w-4 text-navy-deep transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ArticleCTA() {
  return (
    <section className="bg-navy-deep text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-white text-balance leading-[1.05] max-w-[24ch]">
                Want expert facility management?
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[var(--shadow-lift)]"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArticleShell({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
