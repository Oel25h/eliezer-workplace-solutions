import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Download,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";
import { COMPANY_PROFILE_URL } from "@/lib/site-assets";

const TITLE = "Contact — Eliezer Workplace Management";
const DESC =
  "Tell us about your facility, your standards, and your timelines. Eliezer's team responds within one business day across Africa, the UK and Europe.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Eliezer Workplace Management",
          email: "info@eliezergroup.com",
          telephone: ["+234 805 354 3937", "+44 (0) 7415 360 352"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "36A Toyin St, Opebi",
            addressLocality: "Ikeja",
            postalCode: "100281",
            addressRegion: "Lagos",
            addressCountry: "NG",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "info@eliezergroup.com",
              telephone: "+234 805 354 3937",
              areaServed: ["NG", "GB", "GH", "CM", "KE"],
              availableLanguage: ["English"],
            },
          ],
        }),
      },
    ],
  }),
  component: ContactPage,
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

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-brand-red bg-brand-red/5 px-3.5 py-1.5 rounded-full border border-brand-red/10">
            Contact
          </div>
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                Let&apos;s <span className="text-navy-deep">talk</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-lg lg:text-xl text-ink-muted leading-relaxed max-w-[48ch] text-pretty font-display font-medium tracking-[-0.01em]">
                Tell us about your facility, your standards, and your timelines — we&apos;ll respond within one business day.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const METHODS = [
  {
    Icon: Phone,
    label: "Call",
    lines: [
      { value: "+234 805 354 3937", href: "tel:+2348053543937" },
      { value: "+44 (0) 7415 360 352", href: "tel:+447415360352" },
    ],
  },
  {
    Icon: Mail,
    label: "Email",
    lines: [{ value: "info@eliezergroup.com", href: "mailto:info@eliezergroup.com" }],
  },
  {
    Icon: MapPin,
    label: "Visit",
    lines: [
      {
        value: "36A Toyin St, Opebi, Ikeja 100281, Lagos State, Nigeria",
        href: "https://www.google.com/maps/search/?api=1&query=36A+Toyin+Street+Opebi+Ikeja+Lagos",
      },
    ],
  },
];

function MethodStrip() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid md:grid-cols-3 gap-5">
          {METHODS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className="group h-full rounded-2xl border border-hairline bg-white p-7 lg:p-8 hover:shadow-[var(--shadow-lift)] hover:border-navy-deep/15 transition-all duration-300">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-paper">
                  <m.Icon className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                </span>
                <div className="mt-6 text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">{m.label}</div>
                <ul className="mt-3 space-y-2">
                  {m.lines.map((l) => (
                    <li key={l.value}>
                      <a
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="inline-flex items-start gap-1.5 text-[15.5px] font-display font-semibold tracking-[-0.01em] text-navy-deep hover:text-brand-red transition-colors leading-snug text-pretty"
                      >
                        {l.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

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
  "Other",
];

function ContactFormSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [consent, setConsent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    // Presentation-only: simulate a short async then show success
    setTimeout(() => setStatus("success"), 700);
  };

  const inputCls =
    "w-full rounded-xl border border-hairline bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink-muted/60 outline-none transition-all duration-200 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/15";

  return (
    <section id="form" className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow index="01" label="Send a message" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                Brief us on your facility.
              </h2>
              <p className="mt-5 text-base text-ink-muted leading-relaxed max-w-[52ch]">
                Share a few details and we&apos;ll route your enquiry to the right operations lead.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              {status === "success" ? (
                <div className="mt-10 rounded-2xl border border-hairline bg-white p-10 text-center shadow-[var(--shadow-card)]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-brand-red/10">
                    <CheckCircle2 className="h-6 w-6 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.015em] text-navy-deep">
                    Thanks — message received.
                  </h3>
                  <p className="mt-3 text-[15px] text-ink-muted leading-relaxed max-w-[40ch] mx-auto">
                    A member of our team will reach out within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep hover:text-brand-red transition-colors"
                  >
                    Send another message
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="mt-10 rounded-2xl border border-hairline bg-white p-6 sm:p-8 shadow-[var(--shadow-card)]"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Full name <span className="text-brand-red">*</span>
                      </label>
                      <input id="name" name="name" type="text" required className={inputCls} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Work email <span className="text-brand-red">*</span>
                      </label>
                      <input id="email" name="email" type="email" required className={inputCls} placeholder="you@company.com" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Company <span className="text-brand-red">*</span>
                      </label>
                      <input id="company" name="company" type="text" required className={inputCls} placeholder="Company name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Phone <span className="text-ink-muted/60 font-normal normal-case tracking-normal">(optional)</span>
                      </label>
                      <input id="phone" name="phone" type="tel" className={inputCls} placeholder="+234 ..." />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Service of interest
                      </label>
                      <select id="service" name="service" className={inputCls} defaultValue="">
                        <option value="" disabled>Select a service</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                        Country / Location
                      </label>
                      <input id="country" name="country" type="text" className={inputCls} placeholder="e.g. Lagos, Nigeria" />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted mb-2">
                      Message <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className={`${inputCls} resize-y min-h-[140px]`}
                      placeholder="Tell us about your sites, scope and timelines."
                    />
                  </div>

                  <label className="mt-6 flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      required
                      className="mt-1 h-4 w-4 rounded border-hairline accent-[#2E2A86]"
                    />
                    <span className="text-[13.5px] text-ink-muted leading-relaxed">
                      I agree that Eliezer may contact me about my enquiry. We handle your details with care and never share them with third parties.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-7 group inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-7 py-3.5 rounded-full text-sm font-semibold tracking-tight hover:bg-brand-red transition-all duration-300 shadow-[0_2px_4px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)] disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto"
                  >
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    {status === "submitting" ? "Sending…" : "Send message"}
                  </button>
                </form>
              )}
            </Reveal>
          </div>

          {/* Side panel */}
          <div className="lg:col-span-5 space-y-5">
            <Reveal delay={0.05}>
              <div className="rounded-2xl border border-hairline bg-white p-7">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper">
                    <Clock className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">Office Hours</div>
                    <p className="mt-2 text-[15.5px] text-ink font-display font-semibold tracking-[-0.01em]">
                      Monday – Friday<br />08:00 – 18:00 WAT
                    </p>
                    <p className="mt-2 text-sm text-ink-muted">Closed on Nigerian public holidays.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-hairline bg-white p-7">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper">
                    <MessageCircle className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted">Response Time</div>
                    <p className="mt-2 text-[15.5px] text-ink font-display font-semibold tracking-[-0.01em]">
                      Within one business day
                    </p>
                    <p className="mt-2 text-sm text-ink-muted">
                      Urgent operational matters are escalated immediately to the duty operations manager.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="rounded-2xl bg-navy-deep text-white p-7 overflow-hidden relative">
                <div className="absolute inset-0 opacity-30 pointer-events-none">
                  <HeroRays />
                </div>
                <div className="relative">
                  <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-brand-red">Resource</div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.012em] text-white leading-snug">
                    Prefer to download our profile?
                  </h3>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    Get the full Eliezer Group company profile as a PDF.
                  </p>
                  <a
                    href={COMPANY_PROFILE_URL}
                    download="Eliezer-Workplace-Management-Profile.pdf"
                    className="group mt-5 inline-flex items-center gap-2 bg-white text-navy-deep px-5 py-2.5 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300"
                  >
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    Download PDF
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const OFFICES = [
  { country: "Nigeria", role: "Head Office", detail: "36A Toyin St, Opebi, Ikeja, Lagos", contact: "info@eliezergroup.com", href: "mailto:info@eliezergroup.com" },
  { country: "United Kingdom", role: "Regional Operations", detail: "London, England", contact: "+44 (0) 7415 360 352", href: "tel:+447415360352" },
  { country: "Ghana", role: "Regional Operations", detail: "Accra", contact: "info@eliezergroup.com", href: "mailto:info@eliezergroup.com" },
  { country: "Cameroon", role: "Regional Operations", detail: "Douala", contact: "info@eliezergroup.com", href: "mailto:info@eliezergroup.com" },
  { country: "Kenya", role: "Regional Operations", detail: "Nairobi", contact: "info@eliezergroup.com", href: "mailto:info@eliezergroup.com" },
];

function Offices() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow index="02" label="Global Offices" />
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
                Five operating markets. One operational standard.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.05}>
              <p className="text-base text-ink-muted leading-relaxed">
                Engaging us from a different region? Reach the nearest regional team directly.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OFFICES.map((o, i) => (
            <Reveal key={o.country} delay={(i % 3) * 0.06}>
              <a
                href={o.href}
                className="group h-full block rounded-2xl border border-hairline bg-white p-7 hover:shadow-[var(--shadow-lift)] hover:border-navy-deep/15 transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper">
                    <Globe2 className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-ink-muted">{o.role}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.015em] text-navy-deep leading-snug">
                  {o.country}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">{o.detail}</p>
                <div className="mt-6 pt-5 border-t border-hairline flex items-center justify-between">
                  <span className="text-[13.5px] font-semibold text-ink truncate">{o.contact}</span>
                  <ArrowUpRight className="h-4 w-4 text-navy-deep transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 ml-2" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapBand() {
  return (
    <section className="bg-paper py-20 lg:py-24 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow index="03" label="Head Office" />
              <h2 className="mt-5 font-display text-3xl lg:text-4xl font-extrabold tracking-[-0.022em] text-ink leading-[1.08] text-balance">
                Find us in Opebi, Ikeja.
              </h2>
              <p className="mt-5 text-base text-ink-muted leading-relaxed">
                36A Toyin Street, Opebi, Ikeja 100281, Lagos State, Nigeria.
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=36A+Toyin+Street+Opebi+Ikeja+Lagos"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-deep hover:text-brand-red transition-colors"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <div className="relative aspect-[16/9] rounded-2xl bg-white border border-hairline overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(46,42,134,0.08),transparent_65%)]" />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(46,42,134,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(46,42,134,0.07) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white border border-hairline shadow-[var(--shadow-card)]">
                    <MapPin className="h-6 w-6 text-brand-red" strokeWidth={1.75} />
                  </span>
                  <p className="font-display text-base font-semibold text-navy-deep">Eliezer Workplace Management — Lagos HQ</p>
                  <p className="text-xs font-mono uppercase tracking-[0.16em] text-ink-muted">Interactive map coming soon</p>
                </div>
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
    <section className="bg-navy-deep text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-brand-red" />
                Partnership
              </div>
              <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-white text-balance leading-[1.05] max-w-[22ch]">
                Looking for a tailored facilities partner?
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Reveal delay={0.08}>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 lg:justify-end">
                <Link
                  to="/contact"
                  hash="form"
                  className="group inline-flex items-center justify-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[var(--shadow-lift)]"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href={COMPANY_PROFILE_URL}
                  download="Eliezer-Workplace-Management-Profile.pdf"
                  className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-semibold tracking-tight border border-white/30 text-white hover:border-brand-red hover:text-brand-red transition-all duration-300"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  Download Company Profile
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <MethodStrip />
        <ContactFormSection />
        <Offices />
        <MapBand />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
