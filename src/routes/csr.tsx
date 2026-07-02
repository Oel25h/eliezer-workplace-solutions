import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { ArrowRight, ShieldCheck, HeartHandshake, GraduationCap, Sparkles, Image } from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";

const TITLE = "Corporate Social Responsibility — Eliezer Workplace Management";
const DESC =
  "Eliezer is committed to giving back to society through youth education, community engagement and monthly sustainability clean-ups across the communities where we operate.";

export const Route = createFileRoute("/csr")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
  }),
  component: CSRPage,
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

const PILLARS = [
  {
    title: "Community Engagement",
    body: "Giving back to the communities where we operate.",
    Icon: HeartHandshake,
  },
  {
    title: "Youth Education",
    body: "Inspiring young people to value a clean and healthy environment.",
    Icon: GraduationCap,
  },
  {
    title: "Monthly Clean-Ups",
    body: "Regular community cleaning exercises that promote sustainability.",
    Icon: Sparkles,
  },
];

const GALLERY = [
  "Community clean-up day",
  "Youth environmental workshop",
  "Team volunteer initiative",
  "Sustainability outreach",
];

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand-red bg-brand-red/5 px-3.5 py-1.5 rounded-full border border-brand-red/10">
            #ActForChange
          </div>
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                Corporate Social{" "}
                <span className="text-navy-deep">Responsibility</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-lg lg:text-xl text-ink-muted leading-relaxed max-w-[48ch] text-pretty font-display font-medium tracking-[-0.01em]">
                We give back to communities in every way possible.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function MainStatement() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow index="02" label="Our Commitment" />
              <h2 className="mt-5 font-display text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] text-ink leading-[1.08] text-balance">
                Responsibility is part of how we operate.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <p className="text-xl lg:text-2xl text-ink leading-relaxed text-pretty font-display font-medium tracking-[-0.01em]">
                At Eliezer, we are dedicated to giving back to society and the communities where we operate. We inspire young people by educating them on the importance of maintaining a clean and healthy environment. In addition, we carry out monthly community cleaning exercises, reinforcing our commitment to sustainability and collective well-being.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow index="03" label="Focus Areas" />
            <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
              Three pillars that guide our impact.
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group h-full rounded-2xl bg-white border border-hairline p-8 lg:p-10 hover:shadow-[var(--shadow-lift)] transition-shadow duration-300"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-paper">
                  <p.Icon className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                </span>
                <div className="mt-6 text-[10px] font-mono uppercase tracking-[0.2em] text-brand-red">0{i + 1}</div>
                <h3 className="mt-3 font-display text-2xl lg:text-[28px] font-bold tracking-[-0.015em] text-ink leading-[1.2]">
                  {p.title}
                </h3>
                <p className="mt-3 text-[15px] text-ink-muted leading-relaxed text-pretty">{p.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPlaceholder() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="04" label="In the Field" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                Moments from our community work.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.08}>
              <p className="text-base text-ink-muted leading-relaxed">
                Real photographs from our outreach programmes will be added here as our CSR archive grows.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY.map((caption, i) => (
            <Reveal key={caption} delay={(i % 4) * 0.05}>
              <div className="group relative aspect-[4/3] rounded-2xl bg-paper border border-hairline overflow-hidden hover:border-navy-deep/20 transition-colors duration-300">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,42,134,0.06),transparent_60%)]" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white border border-hairline shadow-[var(--shadow-card)]">
                    <Image className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-muted">Photo {i + 1}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 bg-white/90 backdrop-blur border-t border-hairline">
                  <p className="text-sm font-semibold text-ink">{caption}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section className="bg-navy-deep text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
                Partnership
              </div>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-white text-balance leading-[1.05] max-w-[24ch]">
                Join us in making a difference.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[var(--shadow-lift)]"
              >
                Get Involved
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CSRPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <MainStatement />
        <Pillars />
        <GalleryPlaceholder />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
