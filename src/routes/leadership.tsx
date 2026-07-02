import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, type ReactNode } from "react";
import { ArrowRight, ShieldCheck, ChevronDown, User } from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";

const TITLE = "Leadership Team — Eliezer Workplace Management";
const DESC =
  "Meet the executives setting the operational standard at Eliezer — a leadership team with decades of institutional experience across finance, engineering, HSE and facilities management.";

export const Route = createFileRoute("/leadership")({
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
  component: LeadershipPage,
});

type Leader = { name: string; role: string; initials: string; bio: string };

const LEADERS: Leader[] = [
  {
    name: "Benedict Alabi",
    role: "President / Chairman",
    initials: "BA",
    bio: "Benedict Alabi (MSc, FICA, FCIB) is the first African awarded Sustainability Facility Professional (SFP) certification by the International Facility Management Association (IFMA) Houston, USA. He is a Fellow of the Chartered Institute of Bankers of Nigeria and an Associate of the Nigerian Institute of Safety Professionals. He left the banking industry as an Executive Manager to join the promoters of Eliezer Group as Pioneer Group Chief Executive because of his passion for the built environment and environmental issues.",
  },
  {
    name: "Olukayode Adedayo",
    role: "Managing Director / Chief Executive Officer",
    initials: "OA",
    bio: "Olukayode (BSc, MBA, MNIM) is a multifaceted professional with a strong background in business development, project management, and finance. As leader of our business development group, he leverages his extensive experience in leadership roles to drive market penetration. He holds an MBA in International Business from Lagos State University. He spent 23 years in the banking sector before resigning in 2018 to be in private business.",
  },
  {
    name: "Justus Ade Aseniserare",
    role: "Executive Director",
    initials: "JA",
    bio: "Ade (BSc, MBA, FCIB) is a results-driven management consultant and banker with over 30 years of experience driving growth and excellence in Nigeria's banking and consulting sectors. He has held various management positions in top banks, including Heritage Bank, Sterling Bank, and Unity Bank Plc. He is a fellow of the Chartered Institute of Bankers.",
  },
  {
    name: "Ugwuibe Uzoma Uchenna",
    role: "Deputy General Manager",
    initials: "UU",
    bio: "Uchenna Uzoma Ugwuibe (B.Engr, FMP, CBPP) is a distinguished executive professional with over 25 years of progressive leadership experience, consistently bridging the gap between strategic vision and operational execution. His career spans multiple industries, including Banking, Construction, FMCG, Oil & Gas, and Workplace/Facilities Management.",
  },
  {
    name: "Samuel U. Akpan",
    role: "Head of Corporate Service",
    initials: "SA",
    bio: "Samuel U. Akpan (HND, MNIM) is a dedicated and results-oriented finance professional with a robust background in financial management, accounting, and strategic planning. As the Group Chief Financial Officer, he brings over ten years of extensive experience in the financial sector, including a notable tenure at First City Monument Bank Limited.",
  },
  {
    name: "Adedolapo Olowokandi",
    role: "Chief Audit Executive",
    initials: "AO",
    bio: "Adedolapo Olowokandi (B.Th, HND, ACA) is a highly skilled and experienced accountant with over 20 years of significant expertise in Financial Management, Auditing, Taxation, and Accounting. She is an esteemed Associate Member of the Institute of Chartered Accountants of Nigeria (ICAN).",
  },
  {
    name: "Sotikare Felicia Olufunke",
    role: "HSE / QA Manager",
    initials: "SO",
    bio: "Sotikare Felicia Olufunke is a highly skilled and results-driven professional with 12 years of extensive experience in Health, Safety, Environment (HSE) and Quality Assurance (QA) Management. She has consistently demonstrated excellence in developing, implementing, and monitoring safety and quality systems that align with international standards.",
  },
];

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

const BIO_LIMIT = 220;

function LeaderCard({ leader, idx }: { leader: Leader; idx: number }) {
  const [open, setOpen] = useState(false);
  const long = leader.bio.length > BIO_LIMIT;
  const preview = long ? leader.bio.slice(0, BIO_LIMIT).trimEnd() + "…" : leader.bio;

  return (
    <Reveal delay={(idx % 3) * 0.06}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="group h-full rounded-2xl bg-white border border-hairline overflow-hidden hover:shadow-[var(--shadow-lift)] transition-shadow duration-300 flex flex-col"
      >
        <div className="relative aspect-[4/3] bg-paper overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,42,134,0.08),transparent_60%)]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white border border-hairline shadow-[var(--shadow-card)]">
              <span className="font-display text-2xl font-extrabold tracking-[-0.02em] text-navy-deep">
                {leader.initials}
              </span>
            </div>
          </div>
          <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-ink-muted bg-white/85 backdrop-blur px-2.5 py-1 rounded-full border border-hairline">
            <User className="h-3 w-3 text-brand-red" strokeWidth={2} />
            0{idx + 1}
          </div>
        </div>

        <div className="p-7 flex-1 flex flex-col">
          <h3 className="font-display text-xl font-extrabold tracking-[-0.015em] text-navy-deep">
            {leader.name}
          </h3>
          <div className="mt-1.5 text-[13px] font-semibold text-brand-red">{leader.role}</div>

          <div className="mt-5 text-[14px] leading-relaxed text-ink-muted text-pretty">
            <AnimatePresence initial={false} mode="wait">
              <motion.p
                key={open ? "full" : "preview"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {open ? leader.bio : preview}
              </motion.p>
            </AnimatePresence>
          </div>

          {long && (
            <button
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className="mt-5 inline-flex items-center gap-1.5 self-start text-[12px] font-semibold uppercase tracking-[0.12em] text-navy-deep hover:text-brand-red transition-colors"
            >
              {open ? "Read less" : "Read more"}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                strokeWidth={2.25}
              />
            </button>
          )}
        </div>
      </motion.article>
    </Reveal>
  );
}

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <Eyebrow index="01" label="Leadership" />
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                Leadership <span className="text-navy-deep">Team</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-base lg:text-lg text-ink-muted leading-relaxed max-w-[52ch] text-pretty">
                The leadership team at Eliezer has consistently set the pace in integrated facility management, introducing best-in-class practices that have transformed how organizations manage their workplaces and infrastructure.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadershipGrid() {
  return (
    <section className="bg-paper py-24 lg:py-32 border-b border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <Eyebrow index="02" label="The Team" />
          <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[24ch] leading-[1.05]">
            Operators, engineers and financiers — accountable for every site.
          </h2>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEADERS.map((l, i) => (
            <LeaderCard key={l.name} leader={l} idx={i} />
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
                Work with a team that sets the standard.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[var(--shadow-lift)]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function LeadershipPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <LeadershipGrid />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
