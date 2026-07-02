import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Eye,
  Target,
  Check,
  Award,
  Globe2,
  Calendar,
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  Download,
  FileText,
} from "lucide-react";
import { type ReactNode } from "react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";
import { COMPANY_PROFILE_URL } from "@/lib/site-assets";

const TITLE = "About Eliezer — 25+ Years of Integrated Facility Management";
const DESC =
  "Eliezer Workplace Management delivers one-stop facility management across Africa, the UK and the United States — built on 25+ years of operational discipline.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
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

const STATS: { label: string; value: string; Icon: typeof Calendar }[] = [
  { label: "Years of Experience", value: "25+", Icon: Calendar },
  { label: "Operating Footprint", value: "Pan-African", Icon: Globe2 },
  { label: "Global Operations", value: "UK · US & more", Icon: Award },
];

const REASONS = [
  "Provision of facility management services with international best practice culture.",
  "Continuous delivery of value to all our stakeholders.",
  "Exceeding our customers' expectations.",
  "Safeguarding customers' assets, integrity and value.",
  "Delivering cutting-edge solutions for cost reductions and sustained quality performance.",
  "Transferring skilled technology to Africans across various facility management professions.",
  "Empowering highly skilled and well-incentivised staff.",
  "Delivering continuous sustainable Health, Safety, Security and Environmental excellence.",
];

const MEMBERSHIPS = [
  "International Facilities Management Association (IFMA), USA",
  "World Corporate Facility Management Alliance",
  "Council of Registered Engineers of Nigeria (COREN)",
  "Nigerian Environmental Society (NES)",
  "Nigerian Institute of Safety Practitioners (NIS)",
  "Nigeria Employers Consultative Association (NECA)",
  "Nigerian Institute of Management (NIMN)",
  "Hospitality and Tourism Management (HATMAN)",
  "Cleaners Practicing Association of Nigeria (CPAN)",
  "British Safety Council",
  "Institute of Workplace and Facilities Management (IWFM)",
];

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <Eyebrow index="01" label="About Eliezer" />
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                About <span className="text-navy-deep">Eliezer</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="text-base lg:text-lg text-ink-muted leading-relaxed max-w-[42ch]">
                25+ years delivering one-stop facility management solutions in Africa and beyond.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompanyOverview() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow index="02" label="Company Overview" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                A one-stop solution for every facility need.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.05}>
              <p className="text-lg text-ink-muted leading-relaxed text-pretty">
                Eliezer performs and manages a wide range of facilities management services. Our comprehensive range of services provides clients with a one-stop solution for all their facilities' needs. Eliezer has been at the forefront of facilities management partnerships in Africa, bringing a best-value, total project ownership approach that has yielded positive results for our clients.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg text-ink-muted leading-relaxed text-pretty">
                With proven success across Africa, we have extended our expertise beyond Africa to serve clients across the United Kingdom, the United States, and other global markets. Our international operations carry forward the same commitment to quality, efficiency, and client-focused solutions that define our brand.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-5">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-hairline bg-white p-7 hover:shadow-[var(--shadow-card)] transition-all duration-300">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-paper">
                    <s.Icon className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-ink-muted">0{i + 1}</span>
                </div>
                <div className="mt-6 font-display text-3xl lg:text-[34px] font-extrabold tracking-[-0.02em] text-ink">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-ink-muted">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-hairline bg-paper p-7 lg:p-9 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex items-start gap-5 flex-1 min-w-0">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white border border-hairline shadow-[var(--shadow-card)]">
                <FileText className="h-6 w-6 text-brand-red" strokeWidth={1.75} />
              </span>
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-red">Resource</div>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.015em] text-ink leading-[1.2]">
                  Download Our Company Profile
                </h3>
                <p className="mt-2 text-[15px] text-ink-muted leading-relaxed text-pretty">
                  Get the full Eliezer Group profile in PDF format.
                </p>
              </div>
            </div>
            <a
              href={COMPANY_PROFILE_URL}
              download="Eliezer-Workplace-Management-Profile.pdf"
              className="group inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-6 py-3.5 rounded-full text-sm font-semibold tracking-tight hover:bg-navy-mid transition-all duration-300 shadow-[0_2px_4px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)] shrink-0"
            >
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              Download PDF
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function VisionMission() {
  const items = [
    {
      Icon: Eye,
      eyebrow: "Our Vision",
      body: "To become the referenced facilities management group globally.",
    },
    {
      Icon: Target,
      eyebrow: "Our Mission",
      body: "To take the practice of facilities management in Africa to international best practice through dedication, education, technology & innovation and a result-oriented team.",
    },
  ];
  return (
    <section className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <Eyebrow index="03" label="Vision & Mission" />
          <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[22ch]">
            The standard we hold ourselves to.
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.eyebrow} delay={i * 0.08}>
              <div className="h-full rounded-2xl bg-white border border-hairline p-9 lg:p-11 hover:shadow-[var(--shadow-lift)] transition-shadow duration-300">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-paper">
                  <it.Icon className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                </span>
                <div className="mt-6 text-[10px] font-mono uppercase tracking-[0.2em] text-brand-red">
                  {it.eyebrow}
                </div>
                <p className="mt-3 font-display text-2xl lg:text-[28px] font-bold tracking-[-0.015em] text-ink leading-[1.25] text-pretty">
                  {it.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="04" label="Why choose us" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[24ch] leading-[1.05]">
                Flawless facility performance — so you can outperform.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.08}>
              <p className="text-base text-ink-muted leading-relaxed">
                We are committed to specializing in flawless facility performance so our clients can focus on outperforming their competitors.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-2 border-t border-hairline">
          {REASONS.map((r, i) => (
            <Reveal key={i} delay={(i % 4) * 0.04}>
              <div className="flex items-start gap-4 py-6 border-b border-hairline">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-paper">
                  <Check className="h-4 w-4 text-brand-red" strokeWidth={2.25} />
                </span>
                <p className="text-[15px] text-ink leading-relaxed text-pretty">{r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Memberships() {
  return (
    <section className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="05" label="Memberships & Partnerships" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance max-w-[22ch] leading-[1.05]">
                In alliance with industry-defining bodies.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.08}>
              <p className="text-base text-ink-muted leading-relaxed">
                We hold active memberships and partnerships across professional bodies that set the operational standard for our work.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MEMBERSHIPS.map((m, i) => (
            <Reveal key={m} delay={(i % 6) * 0.04}>
              <div className="group h-full flex items-start gap-4 rounded-xl bg-white border border-hairline p-5 hover:border-navy-deep/20 hover:shadow-[var(--shadow-card)] transition-all duration-300">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-paper group-hover:bg-navy-deep/5 transition-colors">
                  <BadgeCheck className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                </span>
                <p className="text-[14px] font-semibold text-ink leading-snug">{m}</p>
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
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-white text-balance leading-[1.05] max-w-[22ch]">
                Partner with a facilities management leader.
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

function AboutPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <CompanyOverview />
        <VisionMission />
        <WhyChooseUs />
        <Memberships />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
