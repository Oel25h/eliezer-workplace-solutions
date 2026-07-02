import { Link } from "@tanstack/react-router";
import {
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Youtube,
  MapPin,
  Phone,
  Mail,
  Clock,
  Download,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { LOGO_URL, COMPANY_PROFILE_URL } from "@/lib/site-assets";

const SECTORS = [
  { label: "Commercial", to: "/" },
  { label: "Healthcare", to: "/" },
  { label: "Education", to: "/" },
  { label: "Government", to: "/" },
  { label: "Industrial", to: "/" },
  { label: "Retail", to: "/" },
];

const GROUP = [
  { label: "About Us", to: "/about" },
  { label: "Leadership", to: "/leadership" },
  { label: "Sustainability & CSR", to: "/csr" },
  { label: "Insights", to: "/insights" },
  { label: "Careers", to: "/careers" },
];

const COMPANY = [
  { label: "Contact Us", to: "/contact" },
  { label: "Get in Touch", to: "/contact" },
  { label: "Sustainability", to: "/csr" },
  { label: "Privacy Policy", to: "/" },
  { label: "Terms of Service", to: "/" },
];

const SOCIALS = [
  { Icon: Linkedin, label: "LinkedIn", href: "#" },
  { Icon: Instagram, label: "Instagram", href: "#" },
  { Icon: Twitter, label: "X / Twitter", href: "#" },
  { Icon: Facebook, label: "Facebook", href: "#" },
  { Icon: Youtube, label: "YouTube", href: "#" },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55 mb-6">
      {children}
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        to={to}
        className="group inline-flex items-center text-sm text-white/70 hover:text-white transition-all duration-300"
      >
        <ChevronRight className="h-3 w-3 -ml-3 mr-0 opacity-0 -translate-x-1 text-brand-red transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:mr-1" />
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {children}
        </span>
      </Link>
    </li>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer id="contact" className="relative bg-navy-deep text-white overflow-hidden">
      {/* Top CTA strip */}
      <div className="relative border-b border-white/10 bg-gradient-to-r from-[#373299] via-[#2E2A86] to-[#26226e]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
              Ready to optimise your workplace?
            </h2>
            <p className="mt-2 text-white/65 text-sm md:text-base max-w-xl">
              Talk to our facility management experts today.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
          >
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-red/20 hover:bg-brand-orange transition-all duration-300 hover:-translate-y-0.5"
            >
              Request a Quote <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-navy-deep transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Faint fanning rays motif */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-32 h-[600px] w-[600px] opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-conic-gradient(from 0deg at 50% 50%, #fff 0deg 2deg, transparent 2deg 18deg)",
          maskImage: "radial-gradient(circle at 50% 50%, #000 0%, transparent 65%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 50%, #000 0%, transparent 65%)",
        }}
      />

      {/* Main mega footer */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10"
        >
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src={LOGO_URL}
                alt="Eliezer Group"
                className="h-12 w-auto mb-6"
              />
            </Link>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              Eliezer Group delivers precision-engineered facility, engineering,
              security and catering services to enterprise, government and
              institutional clients across Africa, the UK and Europe.
            </p>

            <a
              href={COMPANY_PROFILE_URL}
              download="Eliezer-Workplace-Management-Profile.pdf"
              className="mt-7 inline-flex items-center gap-2.5 text-sm font-semibold text-white/85 hover:text-brand-red transition-colors group"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 group-hover:border-brand-red group-hover:bg-brand-red/10 transition-all">
                <Download className="h-3.5 w-3.5" />
              </span>
              Download Company Profile
            </a>

            <div className="mt-8 flex gap-2.5">
              {SOCIALS.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="h-10 w-10 rounded-full border border-white/15 flex items-center justify-center text-white/75 hover:text-white hover:border-brand-red hover:bg-brand-red transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Sectors */}
          <nav aria-label="Sectors" className="lg:col-span-2">
            <ColumnHeading>Sectors</ColumnHeading>
            <ul className="space-y-3.5">
              {SECTORS.map((s) => (
                <FooterLink key={s.label} to={s.to}>
                  {s.label}
                </FooterLink>
              ))}
            </ul>
          </nav>

          {/* Our Group */}
          <nav aria-label="Our Group" className="lg:col-span-2">
            <ColumnHeading>Our Group</ColumnHeading>
            <ul className="space-y-3.5">
              {GROUP.map((s) => (
                <FooterLink key={s.label} to={s.to}>
                  {s.label}
                </FooterLink>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="lg:col-span-2">
            <ColumnHeading>Company</ColumnHeading>
            <ul className="space-y-3.5">
              {COMPANY.map((s) => (
                <FooterLink key={s.label} to={s.to}>
                  {s.label}
                </FooterLink>
              ))}
            </ul>
          </nav>

          {/* Get in Touch */}
          <div className="lg:col-span-2">
            <ColumnHeading>Get in Touch</ColumnHeading>
            <address className="not-italic text-sm text-white/75 leading-relaxed space-y-4">
              <a
                href="tel:+2348053543937"
                className="flex gap-3 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-brand-red" />
                <span>
                  +234 805 354 3937
                  <br />
                  +44 (0) 7415 360 352
                </span>
              </a>
              <a
                href="mailto:info@eliezergroup.com"
                className="flex gap-3 hover:text-white transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-brand-red" />
                <span>info@eliezergroup.com</span>
              </a>
              <div className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-brand-red" />
                <span>
                  36A Toyin St, Opebi,
                  <br />
                  Ikeja 100281, Lagos, Nigeria
                </span>
              </div>
              <div className="flex gap-3">
                <Clock className="h-4 w-4 shrink-0 mt-0.5 text-brand-red" />
                <span>Mon – Fri · 08:00 – 18:00 WAT</span>
              </div>
            </address>
          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-16 pt-10 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5">
            <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
              Stay informed
            </h3>
            <p className="mt-1.5 text-sm text-white/60">
              Insights on workplace, engineering and facility operations — straight to your inbox.
            </p>
          </div>
          <form
            onSubmit={onSubscribe}
            className="lg:col-span-7 flex flex-col sm:flex-row gap-3"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-full bg-white/5 border border-white/15 px-5 py-3.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-brand-red focus:bg-white/10 transition-all"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-red px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-orange transition-all duration-300 hover:-translate-y-0.5"
            >
              {subscribed ? "Subscribed ✓" : "Subscribe"}
              {!subscribed && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </motion.div>

        {/* Trust micro-row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center lg:justify-between gap-x-8 gap-y-3 text-xs uppercase tracking-[0.14em] text-white/45">
          <span>ISO-aligned processes</span>
          <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-white/20" />
          <span>Operating in 5 markets</span>
          <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-white/20" />
          <span>1,240+ active sites</span>
          <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-white/20" />
          <span>Trusted by enterprise & government</span>
        </div>
      </div>

      {/* Legal bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="text-center md:text-left">
            © {new Date().getFullYear()} Eliezer Group. All rights reserved.
            <span className="hidden md:inline"> · Designed and built with precision.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
