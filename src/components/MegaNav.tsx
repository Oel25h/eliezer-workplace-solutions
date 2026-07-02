import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Users,
  Award,
  HeartHandshake,
  Building2,
  Utensils,
  Sparkles,
  Wrench,
  Cog,
  Zap,
  GraduationCap,
  Monitor,
  ShieldCheck,
  MapPin,
  Truck,
  Briefcase,
  Factory,
  HeartPulse,
  School,
  RadioTower,
  Plane,
  Sprout,
  Home as HomeIcon,
  Banknote,
  Landmark,
  Music,
  Newspaper,
  UserPlus,
  Menu,
  X,
} from "lucide-react";
import { LOGO_URL } from "@/lib/site-assets";

type Icon = typeof Users;
type MenuLink = { label: string; href: string; desc?: string; Icon?: Icon };
type Feature = { eyebrow: string; title: string; desc: string; cta: string; href: string; tone?: "navy" | "paper" };
type MenuPanel = {
  key: string;
  label: string;
  columns: { title?: string; links: MenuLink[] }[];
  feature: Feature;
  cols?: 2 | 3 | 4;
};

const PANELS: MenuPanel[] = [
  {
    key: "about",
    label: "About",
    cols: 2,
    columns: [
      {
        title: "Company",
        links: [
          { label: "About Us", href: "/about", desc: "Our story, mission and operating standard", Icon: Users },
          { label: "Leadership Team", href: "/leadership", desc: "Executives behind Eliezer Group", Icon: Award },
          { label: "Corporate Social Responsibility", href: "/csr", desc: "Community, sustainability & impact", Icon: HeartHandshake },
          { label: "Our Group Companies", href: "#group", desc: "Seven specialised operating companies", Icon: Building2 },
        ],
      },
    ],
    feature: {
      eyebrow: "Who we are",
      title: "Built for institutions that cannot afford to fail.",
      desc: "Three decades of operational discipline across Africa, the UK and Europe.",
      cta: "Learn more about Eliezer Group",
      href: "/about",
      tone: "navy",
    },
  },
  {
    key: "services",
    label: "Services",
    cols: 3,
    columns: [
      {
        title: "Soft Services",
        links: [
          { label: "Catering & Housekeeping", href: "#services", Icon: Utensils },
          { label: "Janitorial Services", href: "#services", Icon: Sparkles },
          { label: "Cleaning Service", href: "#services", Icon: Sparkles },
          { label: "Security Service", href: "#services", Icon: ShieldCheck },
        ],
      },
      {
        title: "Hard & Technical",
        links: [
          { label: "Integrated Engineering", href: "#services", Icon: Wrench },
          { label: "Energy Management", href: "#services", Icon: Zap },
          { label: "Computer-aided FM", href: "#services", Icon: Monitor },
          { label: "Remote Site Management", href: "#services", Icon: MapPin },
        ],
      },
      {
        title: "Advisory & Supply",
        links: [
          { label: "Facility Management Training", href: "#services", Icon: GraduationCap },
          { label: "Procurement & Logistics", href: "#services", Icon: Truck },
          { label: "Computer-aided Facility Management", href: "#services", Icon: Cog },
        ],
      },
    ],
    feature: {
      eyebrow: "Tailored engagements",
      title: "Need a bespoke service package?",
      desc: "We design integrated solutions around your operational requirements and SLAs.",
      cta: "Get in Touch",
      href: "/contact",
      tone: "navy",
    },
  },
  {
    key: "sectors",
    label: "Sectors",
    cols: 3,
    columns: [
      {
        title: "Enterprise",
        links: [
          { label: "Corporate & Industry", href: "#sectors", Icon: Briefcase },
          { label: "Manufacturing", href: "#sectors", Icon: Factory },
          { label: "Financial Institutions", href: "#sectors", Icon: Banknote },
          { label: "Real Estate", href: "#sectors", Icon: HomeIcon },
        ],
      },
      {
        title: "Public & Institutional",
        links: [
          { label: "Healthcare", href: "#sectors", Icon: HeartPulse },
          { label: "Education", href: "#sectors", Icon: School },
          { label: "Government", href: "#sectors", Icon: Landmark },
          { label: "Aviation", href: "#sectors", Icon: Plane },
        ],
      },
      {
        title: "Industry & Lifestyle",
        links: [
          { label: "Telecommunication", href: "#sectors", Icon: RadioTower },
          { label: "Agriculture", href: "#sectors", Icon: Sprout },
          { label: "Entertainment", href: "#sectors", Icon: Music },
        ],
      },
    ],
    feature: {
      eyebrow: "Operational footprint",
      title: "Trusted across industries, internationally.",
      desc: "1,240+ active sites under management across five operating markets.",
      cta: "Explore our sectors",
      href: "#sectors",
      tone: "paper",
    },
  },
  {
    key: "insights",
    label: "Insights",
    cols: 2,
    columns: [
      {
        title: "Resources",
        links: [
          { label: "Blog / Insights", href: "/insights", desc: "Field notes from the operations floor", Icon: Newspaper },
          { label: "Careers", href: "/careers", desc: "Join a disciplined, global FM team", Icon: UserPlus },
        ],
      },
    ],
    feature: {
      eyebrow: "Careers",
      title: "Join our team.",
      desc: "We hire engineers, supervisors and managers who measure their work in uptime.",
      cta: "View open roles",
      href: "/careers",
      tone: "navy",
    },
  },
];

// Pathnames (and any nested children) that should mark a top-level panel as active.
const PANEL_ROUTES: Record<string, string[]> = {
  about: ["/about", "/leadership", "/csr"],
  insights: ["/insights", "/careers"],
};

const TOP_LINKS = [
  { key: "home", label: "Home", href: "#top" },
  { key: "contact", label: "Contact", href: "/contact" },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const navy = feature.tone !== "paper";
  return (
    <a
      href={feature.href}
      className={`group relative flex flex-col justify-between h-full rounded-2xl p-7 overflow-hidden transition-all duration-300 ${
        navy
          ? "bg-navy-deep text-white hover:bg-navy-mid"
          : "bg-paper text-ink hover:bg-[#EFEEE7] border border-hairline"
      }`}
    >
      <div>
        <div className={`text-[10px] font-mono uppercase tracking-[0.18em] ${navy ? "text-brand-red" : "text-brand-red"}`}>
          {feature.eyebrow}
        </div>
        <div className={`mt-3 font-display text-xl font-bold tracking-[-0.01em] leading-snug ${navy ? "text-white" : "text-ink"}`}>
          {feature.title}
        </div>
        <p className={`mt-3 text-sm leading-relaxed ${navy ? "text-white/70" : "text-ink-muted"}`}>{feature.desc}</p>
      </div>
      <div className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${navy ? "text-white" : "text-navy-deep"}`}>
        {feature.cta}
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </a>
  );
}

function MenuPanelBody({ panel, onSelect }: { panel: MenuPanel; onSelect: () => void }) {
  const cols = panel.cols ?? 3;
  const gridCls =
    cols === 2 ? "lg:grid-cols-[1.2fr_1fr]" : cols === 3 ? "lg:grid-cols-[1fr_1fr_1fr_1.1fr]" : "lg:grid-cols-4";
  return (
    <div className={`grid gap-10 ${gridCls}`}>
      {panel.columns.map((col, i) => (
        <div key={i}>
          {col.title && (
            <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted mb-5">
              {col.title}
            </div>
          )}
          <ul className="space-y-1">
            {col.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={onSelect}
                  className="group flex items-start gap-3 rounded-lg px-3 py-2.5 -mx-3 hover:bg-[#F7F8FA] transition-colors duration-200"
                >
                  {link.Icon && (
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-paper group-hover:bg-white transition-colors">
                      <link.Icon className="h-4 w-4 text-brand-red" strokeWidth={1.75} />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink group-hover:text-navy-deep transition-colors">
                      {link.label}
                    </span>
                    {link.desc && (
                      <span className="block text-xs text-ink-muted mt-0.5 leading-relaxed">{link.desc}</span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="hidden lg:block">
        <FeatureCard feature={panel.feature} />
      </div>
    </div>
  );
}

function MobileAccordion({ panel, onSelect, isActive }: { panel: MenuPanel; onSelect: () => void; isActive?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-hairline">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-current={isActive ? "page" : undefined}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className={`text-base font-semibold transition-colors ${isActive ? "text-navy-deep" : "text-ink"}`}>
          {panel.label}
          {isActive && <span className="ml-2 inline-block h-1 w-1 rounded-full bg-brand-red align-middle" />}
        </span>
        <ChevronDown className={`h-4 w-4 text-ink-muted transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-1 space-y-5">
              {panel.columns.map((col, i) => (
                <div key={i}>
                  {col.title && (
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-ink-muted mb-2">
                      {col.title}
                    </div>
                  )}
                  <ul className="space-y-1">
                    {col.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          onClick={onSelect}
                          className="flex items-center gap-3 py-2 text-[15px] text-ink"
                        >
                          {l.Icon && <l.Icon className="h-4 w-4 text-brand-red" strokeWidth={1.75} />}
                          <span>{l.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MegaNav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const isContact = pathname === "/contact" || pathname.startsWith("/contact/");
  const isPanelActive = (key: string) => {
    const routes = PANEL_ROUTES[key];
    if (!routes) return false;
    return routes.some((r) => pathname === r || pathname.startsWith(r + "/"));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveKey(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openPanel = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveKey(key);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveKey(null), 120);
  };

  const activePanel = PANELS.find((p) => p.key === activeKey) ?? null;

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled || activeKey ? "shadow-[var(--shadow-nav)] border-b border-hairline" : "border-b border-transparent"
      }`}
      onMouseLeave={scheduleClose}
    >
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between"
      >
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Eliezer — Home">
          <img src={LOGO_URL} alt="Eliezer Integrated Facility Managers" className="h-10 w-auto" />
        </Link>

        <ul className="hidden lg:flex items-center gap-1" role="menubar">
          <li role="none">
            <Link
              to="/"
              role="menuitem"
              aria-current={isHome ? "page" : undefined}
              className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-md after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-brand-red after:transition-transform after:duration-300 after:origin-left ${
                isHome ? "text-navy-deep after:scale-x-100" : "text-ink hover:text-navy-deep after:scale-x-0"
              }`}
              onMouseEnter={scheduleClose}
            >
              Home
            </Link>
          </li>
          {PANELS.map((p) => {
            const isOpen = activeKey === p.key;
            const isActive = isPanelActive(p.key);
            return (
              <li key={p.key} role="none" onMouseEnter={() => openPanel(p.key)}>
                <button
                  role="menuitem"
                  aria-haspopup="true"
                  aria-expanded={isOpen}
                  aria-current={isActive ? "page" : undefined}
                  onFocus={() => openPanel(p.key)}
                  onClick={() => setActiveKey(isOpen ? null : p.key)}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors after:absolute after:left-3 after:right-6 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-brand-red after:transition-transform after:duration-300 after:origin-left ${
                    isOpen || isActive ? "text-navy-deep" : "text-ink hover:text-navy-deep"
                  } ${isActive ? "after:scale-x-100" : "after:scale-x-0"}`}
                >
                  {p.label}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={2.25}
                  />
                </button>
              </li>
            );
          })}
          <li role="none">
            <Link
              to="/contact"
              role="menuitem"
              aria-current={isContact ? "page" : undefined}
              onMouseEnter={scheduleClose}
              className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-md after:absolute after:left-3 after:right-3 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-brand-red after:transition-transform after:duration-300 after:origin-left ${
                isContact ? "text-navy-deep after:scale-x-100" : "text-ink hover:text-navy-deep after:scale-x-0"
              }`}
            >
              Contact
            </Link>
          </li>
        </ul>


        <div className="hidden lg:flex items-center gap-2">
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 bg-navy-deep text-white px-5 py-2.5 rounded-full text-sm font-semibold tracking-tight hover:bg-navy-mid transition-all duration-300 shadow-[0_1px_2px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)]"
            onMouseEnter={scheduleClose}
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          className="lg:hidden -mr-2 p-2 text-ink"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {/* Desktop mega-menu panel */}
      <AnimatePresence>
        {activePanel && (
          <motion.div
            key={activePanel.key}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-hairline shadow-[0_24px_48px_-24px_rgba(15,18,38,0.18)]"
            onMouseEnter={() => openPanel(activePanel.key)}
            onMouseLeave={scheduleClose}
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
              <MenuPanelBody panel={activePanel} onSelect={() => setActiveKey(null)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 z-50 bg-ink/40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden fixed right-0 top-0 z-50 h-full w-[86%] max-w-[420px] bg-white shadow-2xl flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between px-6 h-[72px] border-b border-hairline shrink-0">
                <img src={LOGO_URL} alt="Eliezer" className="h-9 w-auto" />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="px-6 pt-4 pb-2 shrink-0">
                <a
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 bg-navy-deep text-white px-5 py-3.5 rounded-full text-sm font-semibold w-full"
                >
                  Get in Touch
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex-1 overflow-y-auto px-6 pb-10 pt-2">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  aria-current={isHome ? "page" : undefined}
                  className={`block py-4 text-base font-semibold border-b border-hairline transition-colors ${
                    isHome ? "text-navy-deep" : "text-ink"
                  }`}
                >
                  Home
                  {isHome && <span className="ml-2 inline-block h-1 w-1 rounded-full bg-brand-red align-middle" />}
                </Link>
                {PANELS.map((p) => (
                  <MobileAccordion
                    key={p.key}
                    panel={p}
                    onSelect={() => setMobileOpen(false)}
                    isActive={isPanelActive(p.key)}
                  />
                ))}
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  aria-current={isContact ? "page" : undefined}
                  className={`block py-4 text-base font-semibold border-b border-hairline transition-colors ${
                    isContact ? "text-navy-deep" : "text-ink"
                  }`}
                >
                  Contact
                  {isContact && <span className="ml-2 inline-block h-1 w-1 rounded-full bg-brand-red align-middle" />}
                </Link>

                <div className="mt-8">
                  <FeatureCard feature={PANELS[0].feature} />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
