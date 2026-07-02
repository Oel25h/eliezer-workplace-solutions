import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  HeartPulse,
  Plane,
  Landmark,
  Factory,
  RadioTower,
  Banknote,
  GraduationCap,
  Home as HomeIcon,
  Sprout,
  Music,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  MapPin,
  ShieldCheck,
  Sparkles,
  Download,
} from "lucide-react";
import { LOGO_URL, COMPANY_PROFILE_URL } from "@/lib/site-assets";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";

const SITE_TITLE = "Eliezer Workplace Management — Integrated Facility Management";
const SITE_DESC =
  "Eliezer Workplace Management delivers precision-engineered facility, engineering, security and catering services to enterprise, government and institutional clients across Africa, the UK and Europe.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESC },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESC },
    ],
  }),
  component: Home,
});

type SectorIcon = typeof Building2;

const SECTORS: { name: string; desc: string; Icon: SectorIcon }[] = [
  {
    name: "Corporate & Industry",
    desc: "Turnkey single-source solutions for large corporates, banks and industries — improving efficiency and reducing non-core costs across local, regional and pan-African operations.",
    Icon: Building2,
  },
  { name: "Healthcare", desc: "Clinical-grade hygiene, technical engineering and 24/7 site operations for hospitals.", Icon: HeartPulse },
  { name: "Aviation", desc: "Airport-side facility, security and ground-support service delivery.", Icon: Plane },
  { name: "Government", desc: "Institutional-grade FM for ministries, agencies and diplomatic estates.", Icon: Landmark },
  { name: "Manufacturing", desc: "Plant uptime, hard-services and on-site engineering crews.", Icon: Factory },
  { name: "Telecommunications", desc: "Tower and data-centre site management with strict SLA discipline.", Icon: RadioTower },
  { name: "Financial Institutions", desc: "Discreet, secure, compliance-led facility management for banks.", Icon: Banknote },
  { name: "Education", desc: "Campus services across cleaning, catering, security and maintenance.", Icon: GraduationCap },
  { name: "Real Estate", desc: "Property and estate management for landlords and asset owners.", Icon: HomeIcon },
  { name: "Agriculture", desc: "Remote-site services, camp management and logistics support.", Icon: Sprout },
  { name: "Entertainment", desc: "Event, venue and hospitality operations at scale.", Icon: Music },
];

const GROUP_COMPANIES = [
  ["Eliezer Workplace Management Limited", "Integrated Facilities Management", "Group Holding"],
  ["Eliezer Integrated Engineering Limited", "MEP & Technical Engineering", "Pan-African"],
  ["Eliezer Janitorial Services & Stationery Stores Limited", "Janitorial & Supplies", "Nigeria"],
  ["Periwinkle Eliezer Catering Services Limited", "Industrial & Institutional Catering", "Nigeria"],
  ["Eliezer Global Logistics Ltd", "Procurement & Logistics", "Global"],
  ["E-superior Securities & Safety Limited", "Security & Safety Services", "Pan-African"],
  ["Eliezer Academy", "Facility Management Training", "Africa / UK"],
];

const FAQS = [
  {
    q: "What do facilities management companies do?",
    a: "Facility management companies provide services encompassing property management for offices, real estate, and personal buildings to ensure longevity. Eliezer Group provides a range of facility management services that cover maintenance, cleaning, planning, and catering to buildings, staff, and even events.",
  },
  {
    q: "What is the price of facilities management services?",
    a: "The price of facilities management services is always in line with what each client needs. To request a personalized quote, call our team at +234 805 354 3937 or email info@eliezergroup.com. We will assess your needs and propose a structure that suits your system and required services.",
  },
  {
    q: "What are the types of facility management?",
    a: "Facility management usually covers the management of commercial buildings — cleaning, security, landscaping, energy management, janitorial services, procurement & logistics, and catering. We offer these services to businesses only, including hard and soft service portfolios.",
  },
  {
    q: "Is maintenance a part of FM?",
    a: "Maintenance is a core aspect of property and facility management. When outsourcing facility management to Eliezer, you should expect a structured preventative and reactive maintenance regime unless your engagement is limited to a discrete service such as procurement or logistics.",
  },
  {
    q: "What makes Eliezer one of the best facility management companies?",
    a: "Our commitment to institutional reliability, vetted technical staff, and disciplined operational reporting positions us at the top tier of facility management. We deploy modern tooling — including computer-aided facility management — to help our clients reduce cost and improve productivity.",
  },
];

const SERVICES = [
  "Catering & Housekeeping",
  "Janitorial Services",
  "Cleaning Service",
  "Integrated Engineering",
  "Energy Management",
  "Facility Management Training",
  "Computer-aided Facility Management",
  "Security Service",
  "Remote Site Management",
  "Procurement & Logistics",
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

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#sectors", label: "Sectors" },
    { href: "#group", label: "Our Group" },
    { href: "#faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "shadow-[var(--shadow-nav)] border-b border-hairline" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <img src={LOGO_URL} alt="Eliezer Integrated Facility Managers" className="h-10 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-sm font-medium text-ink hover:text-navy-deep transition-colors group"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-brand-red transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 bg-navy-deep text-white px-5 py-2.5 rounded-full text-sm font-semibold tracking-tight hover:bg-navy-mid transition-all duration-300 shadow-[0_1px_2px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)]"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-px w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-px w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-hairline bg-white"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-ink"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-5 py-3 rounded-full text-sm font-semibold"
              >
                Get in Touch <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroRays() {
  // Subtle fan motif inspired by the logo
  return (
    <svg
      aria-hidden
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="rayGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E2A86" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#F0531C" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id="orb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2E2A86" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#2E2A86" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="950" cy="200" r="380" fill="url(#orb)" />
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = -50 + i * 7;
        const rad = (angle * Math.PI) / 180;
        const x2 = 950 + Math.cos(rad) * 1400;
        const y2 = 200 + Math.sin(rad) * 1400;
        return (
          <line
            key={i}
            x1={950}
            y1={200}
            x2={x2}
            y2={y2}
            stroke="url(#rayGrad)"
            strokeWidth="1"
          />
        );
      })}
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-24 lg:pt-32 lg:pb-36">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-hairline bg-paper text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted mb-8">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
                Integrated Facility Management · Est. Group
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.025em] leading-[1.02] text-ink text-balance">
                Operational discipline for the world&apos;s most demanding{" "}
                <span className="text-navy-deep">workplaces</span>.
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 text-lg lg:text-xl text-ink-muted leading-relaxed max-w-[58ch] text-pretty">
                Eliezer Workplace Management delivers precision-engineered facility, engineering, security and catering services to enterprise, government and institutional clients across Africa, the UK and Europe.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
                <a
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-navy-mid transition-all duration-300 shadow-[0_2px_4px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)] w-full sm:w-auto"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href={COMPANY_PROFILE_URL}
                  download="Eliezer-Workplace-Management-Profile.pdf"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold tracking-tight border border-navy-deep text-navy-deep bg-transparent hover:bg-navy-deep/[0.04] hover:text-brand-red hover:border-brand-red transition-all duration-300 w-full sm:w-auto"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  Download Company Profile
                </a>
                <a
                  href="#sectors"
                  className="group hidden sm:inline-flex items-center gap-2 text-ink px-2 py-4 rounded-full text-sm font-semibold tracking-tight"
                >
                  <span className="relative">
                    Explore our sectors
                    <span className="absolute -bottom-1 left-0 h-px w-full bg-brand-red scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-brand-red transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.18}>
              <div className="rounded-2xl border border-hairline bg-white shadow-[var(--shadow-card)] overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-y divide-hairline">
                  {[
                    ["Managed Area", "4.2M m²"],
                    ["SLA Compliance", "99.8%"],
                    ["Active Sites", "1,240+"],
                    ["Operating Markets", "5"],
                  ].map(([label, value], i) => (
                    <div key={label} className={`p-7 ${i < 2 ? "border-t-0" : ""} ${i % 2 === 0 ? "border-l-0" : ""}`}>
                      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">{label}</div>
                      <div className="mt-3 font-display text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] text-ink">{value}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-navy-deep p-7 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">
                      <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
                      Asset Protection Rating
                    </div>
                    <span className="text-sm font-semibold">92%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "92%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                      className="h-full bg-brand-red rounded-full"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
      <span className="font-mono text-brand-red">{index}</span>
      <span className="h-px w-8 bg-hairline" />
      <span>{label}</span>
    </div>
  );
}

function Sectors() {
  return (
    <section id="sectors" className="bg-paper py-24 lg:py-36 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-16">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionEyebrow index="02" label="Sectors we serve" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[20ch]">
                Integrated facilities management for a plethora of sectors internationally.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.1}>
              <p className="text-base text-ink-muted leading-relaxed">
                11 specialised capabilities, one operational standard — from clinical environments to industrial plants.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.04}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group h-full rounded-2xl border border-hairline bg-white p-7 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lift)] hover:border-navy-deep/15 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="h-11 w-11 rounded-xl bg-paper border border-hairline flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all duration-300">
                    <s.Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-[-0.01em] text-ink">{s.name}</h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{s.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupCompanies() {
  return (
    <section id="group" className="bg-white py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionEyebrow index="03" label="Our Group" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[22ch]">
                A unified ecosystem of specialist entities.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 flex lg:items-end">
            <Reveal delay={0.1}>
              <p className="text-base text-ink-muted leading-relaxed">
                Integrated facilities management, engineering, security and catering — delivered across multiple markets under one operational standard.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="rounded-2xl border border-hairline bg-white shadow-[var(--shadow-card)] overflow-hidden">
            <div className="hidden md:grid grid-cols-12 px-8 py-5 bg-paper border-b border-hairline text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
              <div className="col-span-6">Entity</div>
              <div className="col-span-4">Primary Focus</div>
              <div className="col-span-2 text-right">Territory</div>
            </div>
            <ul>
              {GROUP_COMPANIES.map(([name, focus, territory], i) => (
                <li
                  key={name}
                  className={`group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-0 px-8 py-7 transition-colors hover:bg-paper ${
                    i !== GROUP_COMPANIES.length - 1 ? "border-b border-hairline" : ""
                  }`}
                >
                  <div className="md:col-span-6 flex items-center gap-4">
                    <span className="font-mono text-[11px] text-ink-muted w-6">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-base lg:text-lg font-semibold text-ink tracking-[-0.01em]">
                      {name}
                    </span>
                  </div>
                  <div className="md:col-span-4 text-sm text-ink-muted self-center md:pl-0 pl-10">{focus}</div>
                  <div className="md:col-span-2 self-center md:text-right pl-10 md:pl-0">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                      <MapPin className="h-3 w-3 text-brand-red" />
                      {territory}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FaqItem({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-hairline">
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between gap-6 py-7 text-left group"
      >
        <h4 className="font-display text-lg lg:text-xl font-semibold tracking-[-0.01em] text-ink group-hover:text-navy-deep transition-colors">
          {q}
        </h4>
        <span className="shrink-0 mt-1 h-8 w-8 rounded-full border border-hairline flex items-center justify-center text-ink-muted group-hover:border-brand-red group-hover:text-brand-red transition-colors">
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-8 pr-14 text-base text-ink-muted leading-relaxed max-w-[72ch]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-24 lg:py-36 border-t border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow index="04" label="Frequently asked" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance">
                Procedural clarity for decision-makers.
              </h2>
              <p className="mt-6 text-base text-ink-muted leading-relaxed max-w-[40ch]">
                For procurement officers, facility directors and institutional stakeholders evaluating Eliezer.
              </p>
              <a
                href="/contact"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep group"
              >
                <span className="relative">
                  Talk to our team
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-brand-red scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-brand-red" />
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="border-t border-hairline">
                {FAQS.map((f, i) => (
                  <FaqItem
                    key={f.q}
                    q={f.q}
                    a={f.a}
                    isOpen={openIdx === i}
                    onToggle={() => setOpenIdx(openIdx === i ? null : i)}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CTABand() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep px-8 py-16 lg:px-16 lg:py-20 text-white">
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <HeroRays />
            </div>
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 mb-6">
                  <Sparkles className="h-3 w-3 text-brand-red" />
                  Ready when you are
                </div>
                <h3 className="font-display text-3xl lg:text-5xl font-extrabold tracking-[-0.022em] leading-[1.05] text-balance">
                  Let&apos;s scope the operational standard your facilities deserve.
                </h3>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  href="/contact"
                  className="group inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function Home() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <Hero />
        <Sectors />
        <GroupCompanies />
        <FAQ />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
