import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type ReactNode, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  UploadCloud,
  FileText,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";
import MegaNav from "@/components/MegaNav";
import Footer from "@/components/Footer";
import HeroRays from "@/components/HeroRays";
import { supabase } from "@/integrations/supabase/client";
import {
  submitApplication,
  applicationSchema,
  FIELD_OPTIONS,
  type ApplicationInput,
} from "@/lib/careers.functions";

const TITLE = "Careers at Eliezer — Join Our Team";
const DESC =
  "Explore career opportunities at Eliezer Group. Submit your application and join a disciplined, global facility management team.";

export const Route = createFileRoute("/careers")({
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
  component: CareersPage,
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

const GENDER_OPTIONS = ["Male", "Female"] as const;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

function PageHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-hairline">
      <HeroRays />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-20 lg:pt-28 lg:pb-24">
        <Reveal>
          <Eyebrow index="01" label="Careers" />
        </Reveal>
        <div className="mt-6 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <h1 className="font-display text-[44px] sm:text-6xl lg:text-[68px] font-extrabold tracking-[-0.025em] leading-[1.04] text-ink text-balance">
                Careers at{" "}
                <span className="text-navy-deep">Eliezer</span>.
              </h1>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <p className="text-base lg:text-lg text-ink-muted leading-relaxed max-w-[52ch] text-pretty">
                Thank you for your interest in working with Eliezer Group.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutWorkingHere() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <Reveal>
            <Eyebrow index="02" label="Why join us" />
            <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
              A place to grow, contribute and lead.
            </h2>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Reveal delay={0.05}>
            <div className="rounded-2xl border border-hairline bg-paper p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-ink">A bit about us</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted text-pretty">
                ELIEZER is built on the dream of establishing an organization where individuals are given the opportunity to tap into their creative abilities and, in joining these abilities with those of colleagues and teammates, to provide world-class services.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-hairline bg-paper p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-ink">We need talent like you</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-muted text-pretty">
                We have created many great career opportunities and offer a challenging working environment. To continue this trend, we are looking for enthusiastic and motivated individuals to be part of our team.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Label({ children, htmlFor, required }: { children: ReactNode; htmlFor: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink mb-2">
      {children}
      {required && <span className="text-brand-red ml-0.5">*</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-brand-red">
      <AlertCircle className="h-3.5 w-3.5" />
      <span>{message}</span>
    </div>
  );
}

function ApplicationForm() {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationInput>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      name: "",
      email: "",
      age: undefined,
      gender: undefined,
      address: "",
      fieldOfInterest: undefined,
      message: "",
      cvPath: undefined,
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    setFileError(null);
    if (!selected) {
      setFile(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(selected.type)) {
      setFileError("Please upload a PDF or Word document (.pdf, .doc, .docx).");
      setFile(null);
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setFileError("File size must be less than 5MB.");
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const clearFile = () => {
    setFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onSubmit = async (values: ApplicationInput) => {
    setSubmitting(true);
    setSubmitError(null);

    try {
      let cvPath: string | undefined;

      if (file) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const path = `applications/${Date.now()}-${safeName}`;
        const { error: uploadError } = await supabase.storage.from("cv-uploads").upload(path, file, {
          cacheControl: "3600",
          upsert: false,
        });
        if (uploadError) {
          console.error("CV upload error:", uploadError);
          throw new Error("Failed to upload CV. Please try again or submit without a file.");
        }
        cvPath = path;
      }

      await submitApplication({ data: { ...values, cvPath } });

      setSuccess(true);
      reset();
      clearFile();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-paper py-24 lg:py-32 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mb-14">
          <Reveal>
            <Eyebrow index="03" label="Apply now" />
            <h2 className="mt-5 font-display text-4xl lg:text-5xl font-extrabold tracking-[-0.022em] text-ink text-balance leading-[1.05]">
              Submit your application.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="rounded-2xl bg-white border border-hairline shadow-[var(--shadow-card)] p-6 sm:p-8 lg:p-12">
            {success ? (
              <div className="text-center py-12 lg:py-16">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-paper mb-6">
                  <CheckCircle2 className="h-7 w-7 text-brand-red" strokeWidth={1.75} />
                </span>
                <h3 className="font-display text-2xl lg:text-3xl font-bold tracking-[-0.015em] text-ink">
                  Application received
                </h3>
                <p className="mt-3 text-ink-muted max-w-[50ch] mx-auto leading-relaxed">
                  Thank you for your interest. We review every application and will reach out to suitable candidates.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-8 inline-flex items-center gap-2 bg-navy-deep text-white px-6 py-3 rounded-full text-sm font-semibold tracking-tight hover:bg-brand-orange transition-colors duration-300"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" required>
                      Your Name
                    </Label>
                    <input
                      id="name"
                      type="text"
                      {...register("name")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all"
                      placeholder="Full name"
                    />
                    <FieldError message={errors.name?.message} />
                  </div>

                  <div>
                    <Label htmlFor="email" required>
                      Your Email
                    </Label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all"
                      placeholder="email@example.com"
                    />
                    <FieldError message={errors.email?.message} />
                  </div>

                  <div>
                    <Label htmlFor="age">Age</Label>
                    <input
                      id="age"
                      type="number"
                      {...register("age")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all"
                      placeholder="e.g. 28"
                    />
                    <FieldError message={errors.age?.message} />
                  </div>

                  <div>
                    <Label htmlFor="gender">Gender</Label>
                    <select
                      id="gender"
                      {...register("gender")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all appearance-none"
                    >
                      <option value="">Select gender</option>
                      {GENDER_OPTIONS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <FieldError message={errors.gender?.message} />
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <input
                      id="address"
                      type="text"
                      {...register("address")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all"
                      placeholder="Current address"
                    />
                    <FieldError message={errors.address?.message} />
                  </div>

                  <div>
                    <Label htmlFor="fieldOfInterest" required>
                      Field of Interest
                    </Label>
                    <select
                      id="fieldOfInterest"
                      {...register("fieldOfInterest")}
                      className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all appearance-none"
                    >
                      <option value="">Select a role</option>
                      {FIELD_OPTIONS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                    <FieldError message={errors.fieldOfInterest?.message} />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Your Message</Label>
                  <textarea
                    id="message"
                    rows={5}
                    {...register("message")}
                    className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-navy-deep focus:ring-2 focus:ring-navy-deep/20 focus:outline-none transition-all resize-y"
                    placeholder="Tell us why you want to join Eliezer and what you bring to the team..."
                  />
                  <FieldError message={errors.message?.message} />
                </div>

                <div>
                  <Label htmlFor="cv">Upload CV / Resume</Label>
                  <div className="rounded-xl border border-hairline bg-paper p-4">
                    <input
                      id="cv"
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    {!file ? (
                      <label
                        htmlFor="cv"
                        className="flex flex-col sm:flex-row items-center gap-4 cursor-pointer"
                      >
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white border border-hairline">
                          <UploadCloud className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                        </span>
                        <div className="text-center sm:text-left">
                          <span className="text-sm font-semibold text-navy-deep hover:text-brand-red transition-colors">
                            Click to upload a file
                          </span>
                          <p className="text-xs text-ink-muted mt-1">
                            PDF, DOC or DOCX up to 5MB (optional)
                          </p>
                        </div>
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-hairline">
                            <FileText className="h-5 w-5 text-brand-red" strokeWidth={1.75} />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-ink truncate">{file.name}</p>
                            <p className="text-xs text-ink-muted">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={clearFile}
                          className="p-2 text-ink-muted hover:text-brand-red transition-colors"
                          aria-label="Remove file"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  {fileError && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-brand-red">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{fileError}</span>
                    </div>
                  )}
                </div>

                {submitError && (
                  <div className="rounded-xl bg-red-50 border border-red-100 p-4 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-brand-red shrink-0 mt-0.5" />
                    <p className="text-sm text-ink">{submitError}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-2 bg-navy-deep text-white px-8 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-brand-orange transition-colors duration-300 shadow-[0_2px_4px_rgba(46,42,134,0.2)] hover:shadow-[var(--shadow-lift)] disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-ink-muted">All fields marked with * are required.</p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Reassurance() {
  return (
    <section className="bg-white py-16 lg:py-20 border-b border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-base lg:text-lg text-ink-muted max-w-[60ch] mx-auto leading-relaxed">
            We review every application carefully and will reach out to candidates whose skills and experience align with our open roles. Thank you for considering Eliezer Group.
          </p>
        </Reveal>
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
                Build your career with a global FM leader.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Reveal delay={0.08}>
              <a
                href="#top"
                className="group inline-flex items-center gap-2 bg-white text-navy-deep px-7 py-4 rounded-full text-sm font-semibold tracking-tight hover:bg-paper transition-all duration-300 shadow-[var(--shadow-lift)]"
              >
                View Open Roles
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CareersPage() {
  return (
    <div id="top" className="bg-white text-ink font-body antialiased selection:bg-navy-deep selection:text-white min-h-screen">
      <MegaNav />
      <main>
        <PageHero />
        <AboutWorkingHere />
        <ApplicationForm />
        <Reassurance />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
}
