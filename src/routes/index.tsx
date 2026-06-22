import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Phone, Star, ShieldCheck, Clock, Sparkles, TreePine, Building2, Leaf, FileText,
  Wrench, MessageCircle, Award, Zap, ThumbsUp, DollarSign, ChevronDown, Menu, X, ArrowRight, CheckCircle2, MapPin, Mail,
  ChevronLeft, ChevronRight,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import { Logo } from "@/components/site/Logo";
import { FloatingLeaves } from "@/components/site/FloatingLeaves";
import { Counter } from "@/components/site/Counter";
import heroImg from "@/assets/hero-grinding.jpg";
import b1 from "@/assets/before-1.jpg";
import a1 from "@/assets/after-1.jpg";
import b2 from "@/assets/before-2.jpg";
import a2 from "@/assets/after-2.jpg";
import b3 from "@/assets/before-3.jpg";
import a3 from "@/assets/after-3.jpg";

const PHONE = "(919) 770-5057";
const PHONE_HREF = "tel:+19197705057";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "reviews", label: "Reviews" },
  { id: "process", label: "Process" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stump Removal North Carolina | Carolina Stump Solutions" },
      {
        name: "description",
        content:
          "Professional stump grinding and stump removal services in North Carolina. Free estimates, fair pricing, fast same-day service. Residential & commercial. Call (919) 770-5057.",
      },
      { name: "keywords", content: "stump removal North Carolina, stump grinding, tree stump removal, commercial stump removal, residential stump grinding, free stump removal estimates" },
      { property: "og:title", content: "Carolina Stump Solutions — We Make Stumps Disappear" },
      { property: "og:description", content: "Professional stump grinding & removal across North Carolina. Free estimates, same-day service." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "twitter:title", content: "Carolina Stump Solutions" },
      { property: "twitter:description", content: "We Make Stumps Disappear — professional stump grinding across North Carolina." },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Carolina Stump Solutions",
          image: "/og.jpg",
          telephone: "+1-919-770-5057",
          priceRange: "$$",
          areaServed: { "@type": "State", name: "North Carolina" },
          address: { "@type": "PostalAddress", addressRegion: "NC", addressCountry: "US" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "47" },
          description: "Professional stump grinding and stump removal services across North Carolina.",
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Loader />
      <Toaster position="top-center" richColors />
      <MouseGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Reviews />
        <Gallery />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ---------- Loader ---------- */
function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] grid place-items-center bg-pine"
        >
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Logo light className="h-12" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Mouse glow ---------- */
function MouseGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.transform = `translate3d(${e.clientX - 200}px, ${e.clientY - 200}px, 0)`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[400px] w-[400px] rounded-full opacity-30 blur-3xl md:block"
      style={{ background: "radial-gradient(circle, var(--leaf) 0%, transparent 70%)" }}
    />
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "bg-white/85 backdrop-blur-lg shadow-[0_4px_20px_-12px_rgba(0,0,0,0.15)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 md:px-8">
        <a href="#home" className="min-w-0">
          <Logo />
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === s.id ? "text-forest" : "text-foreground/70 hover:text-forest"
              }`}
            >
              {active === s.id && (
                <motion.span
                  layoutId="navpill"
                  className="absolute inset-0 -z-0 rounded-full bg-leaf/15"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{s.label}</span>
            </a>
          ))}
          <a
            href={PHONE_HREF}
            className="ml-3 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white shadow-[var(--shadow-card)] transition hover:bg-pine hover:shadow-[var(--shadow-glow)]"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-full bg-forest p-2.5 text-white lg:hidden"
          aria-label="Open menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border bg-white/95 backdrop-blur lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {SECTIONS.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-semibold ${
                    active === s.id ? "bg-leaf/15 text-forest" : "text-foreground/80"
                  }`}
                >
                  {s.label}
                </a>
              ))}
              <a
                href={PHONE_HREF}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4" /> {PHONE}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section id="home" ref={ref} className="relative isolate min-h-[100svh] overflow-hidden pt-20">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <img src={heroImg} alt="Professional stump grinder removing a large tree stump" className="h-full w-full object-cover" width={1920} height={1280} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.18 0.06 145 / 0.55) 0%, oklch(0.18 0.06 145 / 0.85) 100%)" }} />
      </motion.div>
      <FloatingLeaves count={14} />
      <motion.div style={{ opacity }} className="relative mx-auto grid max-w-6xl place-items-center px-6 py-24 text-center text-white md:py-32">
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur"
        >
          <Leaf className="h-3.5 w-3.5 text-leaf" /> North Carolina · Licensed & Insured
        </motion.span>
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.7 }}
          className="mt-6 text-balance text-5xl font-black leading-[0.95] sm:text-7xl md:text-8xl"
        >
          We Make Stumps
          <span className="block bg-gradient-to-r from-leaf via-gold to-leaf bg-clip-text text-transparent">
            Disappear.
          </span>
        </motion.h1>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.7 }}
          className="mt-6 max-w-2xl text-balance text-lg text-white/85 sm:text-xl"
        >
          Professional stump grinding and stump removal with reliable communication, affordable pricing, and quality workmanship — across North Carolina.
        </motion.p>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-leaf px-7 py-4 text-base font-bold text-pine shadow-[var(--shadow-glow)] transition hover:scale-[1.03]"
          >
            Get Free Estimate
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-base font-bold text-white backdrop-blur transition hover:bg-white/20"
          >
            <Phone className="h-5 w-5" /> Call {PHONE}
          </a>
        </motion.div>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.7 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            { icon: Star, label: "5.0 Rating" },
            { icon: FileText, label: "Free Estimates" },
            { icon: Zap, label: "Fast Service" },
            { icon: ShieldCheck, label: "Fully Insured" },
          ].map((t) => (
            <div
              key={t.label}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur"
            >
              <t.icon className="h-4 w-4 text-gold" />
              {t.label}
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- helpers ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }),
};

function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.span
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="inline-flex items-center gap-2 rounded-full bg-leaf/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-forest"
      >
        <Leaf className="h-3.5 w-3.5" />
        {eyebrow}
      </motion.span>
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={1}
        className="mt-4 text-balance text-4xl font-black text-pine sm:text-5xl"
      >
        {title}
      </motion.h2>
      {sub && (
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={2}
          className="mt-4 text-balance text-base text-muted-foreground sm:text-lg"
        >
          {sub}
        </motion.p>
      )}
    </div>
  );
}

/* ---------- About ---------- */
function About() {
  const values = [
    { icon: ShieldCheck, title: "Reliability", body: "On time, every time. We do what we say." },
    { icon: Award, title: "Integrity", body: "Honest pricing and straight talk — no surprises." },
    { icon: MessageCircle, title: "Communication", body: "You stay informed from quote to cleanup." },
    { icon: Wrench, title: "Quality Work", body: "Professional equipment. Craftsman results." },
  ];
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <TreeSilhouettes />
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          eyebrow="About Us"
          title="About Carolina Stump Solutions"
          sub="We pride our company on reliability, great communication, integrity, and quality work. We are experts in our trade and strive to keep every customer informed throughout the process. No job is too big or too small."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -8 }}
              className="group rounded-2xl border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br from-leaf to-forest text-white shadow-[var(--shadow-glow)]">
                <v.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-black text-pine">{v.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl bg-gradient-to-br from-pine to-forest p-8 text-white shadow-[var(--shadow-elevated)] sm:grid-cols-4 sm:p-12">
          {[
            { n: 100, s: "%", l: "Customer Satisfaction" },
            { n: 5, s: ".0★", l: "Average Rating" },
            { n: 500, s: "+", l: "Stumps Removed" },
            { n: 24, s: "h", l: "Response Time" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-4xl font-black text-gold sm:text-5xl">
                <Counter to={s.n} suffix={s.s} />
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70 sm:text-sm">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TreeSilhouettes() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-[0.04]">
      <svg className="absolute -left-10 bottom-0 h-80 w-auto text-pine" viewBox="0 0 64 96" fill="currentColor">
        <path d="M32 4l18 30h-10l16 28H40v30H24V62H8l16-28H14z" />
      </svg>
      <svg className="absolute right-0 top-10 h-96 w-auto text-pine" viewBox="0 0 64 96" fill="currentColor">
        <path d="M32 4l18 30h-10l16 28H40v30H24V62H8l16-28H14z" />
      </svg>
    </div>
  );
}

/* ---------- Services ---------- */
function Services() {
  const items = [
    { icon: TreePine, title: "Tree Stump Removal", body: "Complete stump grinding and removal for residential properties." },
    { icon: Building2, title: "Commercial Stump Removal", body: "Large-scale stump removal for businesses and commercial sites." },
    { icon: Leaf, title: "Yard Restoration", body: "Cleanup and leveling after stump removal — left neat and ready." },
    { icon: FileText, title: "Free Estimates", body: "Fast quotes and consultations. No obligation, no pressure." },
  ];
  return (
    <section id="services" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Services" title="What We Do" sub="Professional stump removal across North Carolina — residential, commercial, and everything in between." />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s, i) => (
            <motion.article
              key={s.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-leaf/10 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-forest to-pine text-white">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl font-black text-pine">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                <div className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-forest opacity-0 transition-opacity group-hover:opacity-100">
                  Learn more <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why ---------- */
function WhyUs() {
  const features = [
    { icon: DollarSign, title: "Affordable Pricing" },
    { icon: Clock, title: "Same-Day Availability" },
    { icon: Wrench, title: "Professional Equipment" },
    { icon: MessageCircle, title: "Reliable Communication" },
    { icon: Zap, title: "Fast Turnaround" },
    { icon: ThumbsUp, title: "Customer Satisfaction" },
  ];
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Why Choose Us" title="Built on Trust, Backed by Results" />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={i}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:border-leaf/50"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-leaf/15 text-forest">
                <f.icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-lg font-black text-pine">{f.title}</div>
                <div className="text-xs text-muted-foreground">Done right, the first time.</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Reviews ---------- */
const REVIEWS = [
  { quote: "Dalton was great, quick and did a fantastic job removing the stumps requested.", name: "Verified Customer" },
  { quote: "Excellent communication, punctual and performed outstanding service.", name: "Verified Customer" },
  { quote: "Very professional, fair pricing, and completed work the same day.", name: "Verified Customer" },
  { quote: "Removed two stumps in 45 minutes and left the yard looking better than before.", name: "Verified Customer" },
  { quote: "Responsive, professional, and easy to communicate with.", name: "Verified Customer" },
];

function Reviews() {
  const [idx, setIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const dragStartX = useRef(0);

  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, [isPaused]);

  const goNext = () => {
    setIdx((i) => (i + 1) % REVIEWS.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  const goPrev = () => {
    setIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    dragStartX.current = e.screenX;
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    const diff = dragStartX.current - e.screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section id="reviews" className="relative overflow-hidden bg-gradient-to-br from-pine to-forest py-24 text-white sm:py-32">
      <FloatingLeaves count={8} />
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-gold backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-gold" /> 5.0 Customer Rating
          </span>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-5xl">What Customers Are Saying</h2>
        </div>
        <div
          className="relative mt-14 min-h-[260px] select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
        >
          {/* Prev arrow */}
          <button
            onClick={goPrev}
            aria-label="Previous review"
            className="absolute left-0 top-1/2 z-10 -translate-x-2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white backdrop-blur transition hover:bg-white/20 sm:-translate-x-5 sm:p-3"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          {/* Next arrow */}
          <button
            onClick={goNext}
            aria-label="Next review"
            className="absolute right-0 top-1/2 z-10 translate-x-2 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white backdrop-blur transition hover:bg-white/20 sm:translate-x-5 sm:p-3"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="mx-10 rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-xl sm:mx-14 sm:p-12"
            >
              <div className="mb-4 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-display text-2xl leading-snug sm:text-3xl">"{REVIEWS[idx].quote}"</p>
              <div className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/70">— {REVIEWS[idx].name}</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setIdx(i);
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 8000);
              }}
              aria-label={`Review ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === idx ? "w-8 bg-gold" : "w-2 bg-white/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Gallery ---------- */
const GALLERY = [
  { src: b1, label: "Before — Residential", cat: "Residential" },
  { src: a1, label: "After — Residential", cat: "Residential" },
  { src: b2, label: "Before — Commercial Lot", cat: "Commercial" },
  { src: a2, label: "After — Commercial Lot", cat: "Commercial" },
  { src: b3, label: "Grinding in Action", cat: "Before & After" },
  { src: a3, label: "Restored Landscape", cat: "Before & After" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Gallery" title="Before & After" sub="A few recent projects across North Carolina." />
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-3">
          {GALLERY.map((g, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              onClick={() => setOpen(i)}
              className={`group relative overflow-hidden rounded-2xl shadow-[var(--shadow-card)] ${
                i % 5 === 0 ? "row-span-2 aspect-square md:aspect-[3/4]" : "aspect-square"
              }`}
            >
              <img
                src={g.src}
                alt={g.label}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine/90 via-pine/0 to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <div className="text-[10px] font-bold uppercase tracking-wider text-gold">{g.cat}</div>
                <div className="text-sm font-bold text-white sm:text-base">{g.label}</div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] grid place-items-center bg-pine/95 p-4 backdrop-blur"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={GALLERY[open].src}
              alt={GALLERY[open].label}
              className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain shadow-2xl"
            />
            <button
              onClick={() => setOpen(null)}
              className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white backdrop-blur hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Process ---------- */
function Process() {
  const steps = [
    { n: "01", title: "Free Estimate", body: "Tell us about the job — we'll give a fair quote, fast." },
    { n: "02", title: "Schedule Service", body: "Pick a time that works. Same-day often available." },
    { n: "03", title: "Professional Removal", body: "We grind it down with commercial-grade equipment." },
    { n: "04", title: "Clean Property", body: "We leave the yard neat, level, and looking great." },
  ];
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle eyebrow="Our Process" title="From Quote to Cleanup" sub="Four simple steps. Zero hassle." />
        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-leaf to-transparent md:block" />
          <div className="grid gap-10 md:grid-cols-2 md:gap-y-16">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`relative rounded-3xl border border-border bg-card p-8 shadow-[var(--shadow-card)] ${
                  i % 2 === 1 ? "md:translate-y-16" : ""
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <div className="font-display text-5xl font-black text-leaf/40">{s.n}</div>
                  <h3 className="font-display text-2xl font-black text-pine">{s.title}</h3>
                </div>
                <p className="mt-3 text-muted-foreground">{s.body}</p>
                <CheckCircle2 className="absolute right-6 top-6 h-6 w-6 text-leaf" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
const FAQS = [
  { q: "How much does stump removal cost?", a: "Pricing depends on stump size, quantity, and accessibility. We provide free estimates so you know exactly what to expect — no surprises." },
  { q: "Do you provide free estimates?", a: "Yes — every estimate is free, and there's never any obligation. Call us or fill out the form and we'll get back to you fast." },
  { q: "Can you remove multiple stumps?", a: "Absolutely. We handle everything from a single backyard stump to large commercial lots with dozens of stumps." },
  { q: "Do you clean up afterward?", a: "Yes. We grind below grade and leave the area neat and professional, so your yard is ready for whatever's next." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <SectionTitle eyebrow="FAQ" title="Common Questions" />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-lg font-bold text-pine">{f.q}</span>
                <ChevronDown className={`h-5 w-5 text-forest transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */
const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(80),
  phone: z.string().trim().min(7, "Valid phone required").max(30),
  email: z.string().trim().email("Invalid email").max(150),
  address: z.string().trim().min(3, "Address is required").max(200),
  service: z.string().trim().min(1, "Please select a service").max(80),
  message: z.string().trim().max(800).optional(),
});
type ContactValues = z.infer<typeof contactSchema>;

function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { service: "" },
  });
  const onSubmit = async (data: ContactValues) => {
    await new Promise((r) => setTimeout(r, 600));
    console.log("Estimate request:", data);
    toast.success("Request sent! We'll call you back within 24 hours.");
    reset();
  };
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pine via-forest to-pine" />
      <FloatingLeaves count={6} />
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-gold backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Free Estimates
          </span>
          <h2 className="mt-4 text-balance text-4xl font-black sm:text-5xl">Get Your Free Estimate Today</h2>
          <p className="mt-4 max-w-md text-white/80">
            Tell us about your stump — size, location, how many. We'll get back to you fast with honest pricing.
          </p>
          <div className="mt-8 space-y-3">
            <a
              href={PHONE_HREF}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:bg-white/15"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold text-pine">
                <Phone className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-white/60">Call us</div>
                <div className="text-xl font-black">{PHONE}</div>
              </div>
            </a>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-leaf text-pine">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold uppercase tracking-wider text-white/60">Serving</div>
                <div className="text-lg font-bold">North Carolina</div>
              </div>
            </div>
          </div>
        </div>
        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white p-7 shadow-[var(--shadow-elevated)] sm:p-9"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" error={errors.name?.message}>
              <input {...register("name")} className="input" placeholder="Your name" />
            </Field>
            <Field label="Phone" error={errors.phone?.message}>
              <input {...register("phone")} className="input" placeholder="(919) 000-0000" />
            </Field>
            <Field label="Email" error={errors.email?.message}>
              <input {...register("email")} type="email" className="input" placeholder="you@example.com" />
            </Field>
            <Field label="Address" error={errors.address?.message}>
              <input {...register("address")} className="input" placeholder="Street, City" />
            </Field>
            <Field label="Service Needed" error={errors.service?.message} className="sm:col-span-2">
              <select {...register("service")} className="input">
                <option value="">Select a service…</option>
                <option>Residential Stump Removal</option>
                <option>Commercial Stump Removal</option>
                <option>Yard Restoration</option>
                <option>Multiple Stumps</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Message" error={errors.message?.message} className="sm:col-span-2">
              <textarea {...register("message")} rows={4} className="input resize-none" placeholder="Tell us about the stump(s) — size, how many, access…" />
            </Field>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 grid w-full place-items-center rounded-full bg-gradient-to-r from-gold to-leaf px-7 py-4 text-base font-black text-pine shadow-[var(--shadow-glow)] transition hover:scale-[1.01] disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Get My Free Estimate"}
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">We respond within 24 hours · No spam, ever.</p>
        </motion.form>
      </div>
      <style>{`
        .input {
          width: 100%;
          border: 1px solid var(--border);
          background: var(--background);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.95rem;
          color: var(--foreground);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .input:focus {
          outline: none;
          border-color: var(--leaf);
          box-shadow: 0 0 0 3px oklch(0.68 0.18 142 / 0.2);
        }
      `}</style>
    </section>
  );
}

function Field({
  label, error, children, className = "",
}: {
  label: string; error?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-pine">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-semibold text-destructive">{error}</span>}
    </label>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border bg-pine py-14 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm text-white/60">
            We Make Stumps Disappear. Professional stump grinding & removal across North Carolina.
          </p>
        </div>
        <div>
          <h4 className="font-display text-base font-black text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-gold">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base font-black text-white">Get In Touch</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-leaf" /> <a href={PHONE_HREF}>{PHONE}</a></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-leaf" /> Free estimates 24/7</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-leaf" /> North Carolina</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base font-black text-white">Service Area</h4>
          <p className="mt-4 text-sm text-white/60">
            Serving residential and commercial properties throughout North Carolina with stump grinding, removal, and yard restoration.
          </p>
        </div>
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-white/10 px-6 pt-6 text-xs text-white/50">
        <div>© {new Date().getFullYear()} Carolina Stump Solutions. All rights reserved.</div>
        <div className="font-display italic text-gold">We Make Stumps Disappear.</div>
      </div>
    </footer>
  );
}
