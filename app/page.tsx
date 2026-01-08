"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Product", href: "#product" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const productHighlights = [
  {
    title: "Thermal Power Stations",
    description:
      "Consistent calorific value and low moisture content for cleaner combustion and reliable heat output.",
    points: ["Bulk delivery for co-firing", "Reduced slagging and fouling", "Lower SOx/NOx emissions"],
    image:
      "https://images.unsplash.com/photo-1530563885674-66db50a1af19?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Steel & Process Industries",
    description:
      "Biomass pellets tailored for pre-heating and process steam with predictable performance.",
    points: ["Uniform sizing for stable feed", "Ash content managed for equipment safety", "Cost-effective alternative"],
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
  },
];

const pelletBenefits = [
  { title: "Renewable Fuel", text: "Derived from sustainable agri-residues, lowering reliance on fossil fuels." },
  { title: "Cost Efficient", text: "Optimized supply chain to keep energy costs predictable for industrial partners." },
  { title: "Low Emissions", text: "Engineered for reduced SOx/NOx and particulate output versus coal." },
  { title: "High Density", text: "Uniform pellets ensure stable feed rates and consistent burn across applications." },
];

const whyBiomass = [
  {
    title: "Decarbonization",
    text: "Supports net-zero goals with a fuel that recycles carbon already in the biosphere.",
  },
  {
    title: "Energy Security",
    text: "Local biomass sourcing reduces import dependence and price shocks.",
  },
  {
    title: "Circular Economy",
    text: "Utilizes agricultural by-products, creating value for farming communities.",
  },
  {
    title: "Operational Safety",
    text: "Pelletized format minimizes dust and handling risk compared to raw biomass.",
  },
];

const visionTimeline = [
  {
    year: "2024",
    title: "Founded in Maharashtra",
    text: "Established Shriram Agro Industries to serve regional power and industrial clients.",
  },
  {
    year: "2025",
    title: "Industrial-grade Pellets",
    text: "Pilot batches tuned for thermal power stations and steel plants with consistent specs.",
  },
  {
    year: "2026+",
    title: "Scaling Green Supply",
    text: "Expanding capacity, storage, and logistics to support multi-state industrial demand.",
  },
];

const galleryImages = [
  "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582719478248-54e9f2b2fd3f?auto=format&fit=crop&w=900&q=80",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};

const SectionTitle = ({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) => (
  <div className="max-w-3xl space-y-3">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
      {eyebrow}
    </p>
    <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">{title}</h2>
    {subtitle ? <p className="text-lg text-slate-600">{subtitle}</p> : null}
  </div>
);

export default function Home() {
  const [formState, setFormState] = useState<{
    status: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: "loading" });

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const company = formData.get("company") as string;
    const message = formData.get("message") as string;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });

      const data = await response.json();

      if (response.ok) {
        setFormState({
          status: "success",
          message: data.message || "Thank you! We'll be in touch soon.",
        });
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setFormState({ status: "idle" }), 5000);
      } else {
        setFormState({
          status: "error",
          message: data.error || "Failed to send. Please try again.",
        });
      }
    } catch (error) {
      setFormState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-transparent">
      <header className="sticky top-0 z-40 border-b border-white/30 bg-white/80 backdrop-blur-sm">
        <div className="section-shell flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-800 to-teal-500 text-white shadow-lg">
              <span className="text-lg font-semibold">SA</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Shriram Agro Industries
              </p>
              <p className="text-xs text-slate-500">Biomass Pellet Manufacturing</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 transition-colors hover:bg-emerald-50 hover:text-emerald-900"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="mailto:agroramshri@gmail.com"
              className="hidden rounded-full border border-emerald-700 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-700 hover:text-white sm:inline-flex"
            >
              Email Us
            </a>
            <Link
              href="#contact"
              className="rounded-full bg-gradient-to-r from-emerald-700 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
            >
              Contact
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden pb-12 pt-14 sm:pt-20">
          <div className="grid-accent" />
          <div className="section-shell relative">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="grid items-center gap-12 lg:grid-cols-2"
            >
              <motion.div variants={fadeUp} className="space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800 shadow-sm">
                  Renewable Biomass Fuel
                </span>
                <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                  Powering Industries with Renewable Biomass Energy
                </h1>
                <p className="text-lg leading-8 text-slate-600">
                  High-performance biomass pellets engineered for thermal power stations and industrial processes.
                  Founded in 2024, we deliver reliable, low-emission fuel backed by rigorous quality control.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="#product"
                    className="rounded-full bg-gradient-to-r from-emerald-700 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg"
                  >
                    View Product
                  </Link>
                  <Link
                    href="#contact"
                    className="rounded-full border border-emerald-800/40 px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
                  >
                    Contact Us
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {["2024 Established", "Industrial Grade", "Low Emissions"].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-emerald-100 bg-white/80 px-4 py-3 text-sm font-semibold text-emerald-900 shadow-sm"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="relative">
                <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-emerald-200/60 blur-3xl" />
                <div className="absolute -right-10 -bottom-8 h-32 w-32 rounded-full bg-teal-200/60 blur-3xl" />
                <div className="glass-panel relative overflow-hidden rounded-3xl p-4 shadow-xl">
                  <Image
                    src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=80"
                    alt="Biomass pellets"
                    width={900}
                    height={640}
                    className="h-72 w-full rounded-2xl object-cover sm:h-96"
                    priority
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/85 px-4 py-3 text-sm font-semibold text-emerald-900 shadow-lg">
                    Consistent calorific value | Low moisture | Industrial-ready batches
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="about" className="py-16 sm:py-20">
          <div className="section-shell">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
            >
              <motion.div variants={fadeUp} className="space-y-4">
                <SectionTitle
                  eyebrow="About"
                  title="Shriram Agro Industries"
                  subtitle="A renewable energy startup focused on manufacturing biomass pellets for heavy industry. Established in 2024 and based in Maharashtra, India."
                />
                <p className="text-slate-600">
                  We partner with power plants and process industries to replace coal with biomass pellets that burn cleaner, deliver predictable performance, and strengthen energy security. Our sourcing emphasizes sustainable agri-residue utilization and fair value for local farmers.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-100 bg-white/80 px-4 py-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Vision</p>
                    <p className="mt-2 text-sm text-slate-700">
                      To produce renewable energy solutions by manufacturing biomass pellets used in thermal power stations and steel industries.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-emerald-100 bg-white/80 px-4 py-4 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">Commitment</p>
                    <p className="mt-2 text-sm text-slate-700">
                      Reliable supply, consistent specs, and measurable emission reductions for industrial partners.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="relative rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-lg"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-50 via-transparent to-transparent" />
                <div className="relative space-y-4">
                  <p className="text-sm font-semibold text-emerald-800">Operational Ready</p>
                  <div className="grid gap-3 text-sm text-slate-700">
                    <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white/70 px-4 py-3">
                      <span>Calorific value (typical)</span>
                      <span className="font-semibold text-emerald-900">3800 – 4200 kcal/kg</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white/70 px-4 py-3">
                      <span>Moisture</span>
                      <span className="font-semibold text-emerald-900">≤ 10%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white/70 px-4 py-3">
                      <span>Ash content</span>
                      <span className="font-semibold text-emerald-900">&lt; 2.5%</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl border border-emerald-100 bg-white/70 px-4 py-3">
                      <span>Bulk density</span>
                      <span className="font-semibold text-emerald-900">650 – 700 kg/m³</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="product" className="bg-white/70 py-16 sm:py-20">
          <div className="section-shell space-y-10">
            <SectionTitle
              eyebrow="Biomass Pellets"
              title="Industrial-grade fuel for power and process heat"
              subtitle="Built for thermal power stations and the steel industry with predictable burn, lower emissions, and logistics support."
            />

            <div className="grid gap-8 lg:grid-cols-2">
              {productHighlights.map((item) => (
                <motion.article
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  className="glass-panel overflow-hidden rounded-3xl shadow-xl"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={900}
                    height={540}
                    className="h-64 w-full object-cover sm:h-72"
                  />
                  <div className="space-y-3 px-6 pb-6 pt-5">
                    <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-slate-600">{item.description}</p>
                    <div className="flex flex-wrap gap-2 text-sm font-semibold text-emerald-900">
                      {item.points.map((point) => (
                        <span
                          key={point}
                          className="rounded-full bg-emerald-50 px-3 py-1 text-emerald-800"
                        >
                          {point}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="grid gap-6 rounded-3xl border border-emerald-100 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 p-[1px] shadow-lg">
              <div className="rounded-3xl bg-white/95 p-6 sm:p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-800">
                      Benefits
                    </p>
                    <h3 className="text-2xl font-semibold text-slate-900">
                      Why choose our biomass pellets
                    </h3>
                    <p className="text-slate-600">
                      Designed for combustion efficiency and consistent supply, with attention to feedstock quality, drying, and densification.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {pelletBenefits.map((benefit) => (
                      <div
                        key={benefit.title}
                        className="rounded-2xl border border-emerald-100 bg-emerald-50/60 px-4 py-4 text-sm text-emerald-950"
                      >
                        <p className="font-semibold">{benefit.title}</p>
                        <p className="mt-1 text-emerald-900/80">{benefit.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="section-shell space-y-10">
            <SectionTitle
              eyebrow="Why Biomass"
              title="Energy that advances sustainability and reliability"
              subtitle="Industrial partners need fuel security, emission reductions, and predictable heat. Biomass pellets deliver on all three."
            />
            <div className="grid gap-4 rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-lg sm:grid-cols-2 lg:grid-cols-4">
              {whyBiomass.map((item) => (
                <motion.div
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  className="space-y-2 rounded-2xl bg-emerald-50/70 p-4 text-emerald-950"
                >
                  <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
                    {item.title}
                  </p>
                  <p className="text-sm text-emerald-900/80">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="sustainability" className="bg-white/80 py-16 sm:py-20">
          <div className="section-shell space-y-10">
            <SectionTitle
              eyebrow="Sustainability & Vision"
              title="Built for long-term green contribution"
              subtitle="From raw material stewardship to emission-aware production, sustainability is built into every batch."
            />
            <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
              <div className="space-y-4 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 p-[1px] shadow-lg">
                <div className="rounded-3xl bg-white/95 p-6 sm:p-8">
                  <h3 className="text-xl font-semibold text-slate-900">Sustainability pillars</h3>
                  <ul className="mt-4 space-y-3 text-slate-700">
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                      Responsible sourcing of agri-residue, minimizing field burning and waste.
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                      Energy-efficient drying and densification to reduce production footprint.
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                      Quality control that keeps emission factors low for partner facilities.
                    </li>
                    <li className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                      Traceability on batches and moisture control to ensure predictable performance.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-4 rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-slate-900">Roadmap</h3>
                <div className="space-y-4">
                  {visionTimeline.map((step) => (
                    <div key={step.year} className="flex gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-700 text-sm font-semibold text-white">
                        {step.year}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-900">{step.title}</p>
                        <p className="text-sm text-emerald-900/80">{step.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-16 sm:py-20">
          <div className="section-shell space-y-8">
            <SectionTitle
              eyebrow="Gallery"
              title="Startup-stage visuals"
              subtitle="Placeholder imagery representing biomass pellets, industrial settings, and renewable energy." 
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((src) => (
                <motion.div
                  key={src}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 shadow-lg"
                >
                  <Image
                    src={src}
                    alt="Biomass and industrial placeholder"
                    width={600}
                    height={480}
                    className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white/90 py-16 sm:py-20">
          <div className="section-shell grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-4">
              <SectionTitle
                eyebrow="Contact"
                title="Get in touch for industrial supply"
                subtitle="We respond to industrial inquiries within one business day."
              />
              <div className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-6 shadow-lg">
                <p className="text-sm font-semibold text-emerald-900">Email</p>
                <p className="text-sm text-emerald-900/80">agroramshri@gmail.com</p>
                <p className="mt-4 text-sm font-semibold text-emerald-900">Address</p>
                <p className="text-sm text-emerald-900/80">
                  Gut No. 154, Ambetakali, On State Highway No. 199, Ambetakali, Tq. Khamgaon, Dist. Buldana – 444303, India
                </p>
              </div>
            </div>

            <div className="glass-panel rounded-3xl p-6 shadow-xl">
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-800">Name</label>
                    <input
                      required
                      type="text"
                      name="name"
                      disabled={formState.status === "loading"}
                      className="w-full rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-800">Email</label>
                    <input
                      required
                      type="email"
                      name="email"
                      disabled={formState.status === "loading"}
                      className="w-full rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-800">Company</label>
                  <input
                    type="text"
                    name="company"
                    disabled={formState.status === "loading"}
                    className="w-full rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
                    placeholder="Organization name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-800">Message</label>
                  <textarea
                    required
                    rows={4}
                    name="message"
                    disabled={formState.status === "loading"}
                    className="w-full rounded-2xl border border-emerald-100 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 disabled:opacity-50"
                    placeholder="Tell us about your fuel needs"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formState.status === "loading"}
                  className="w-full rounded-full bg-gradient-to-r from-emerald-700 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg disabled:opacity-60"
                >
                  {formState.status === "loading" ? "Sending..." : "Send Inquiry"}
                </button>

                {formState.status === "success" && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
                    ✓ {formState.message}
                  </div>
                )}
                {formState.status === "error" && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
                    ✕ {formState.message}
                  </div>
                )}
                <p className="text-xs text-slate-500">
                  We respond to inquiries within one business day.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-emerald-100 bg-white/90 py-6">
        <div className="section-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-900">Shriram Agro Industries</p>
            <p className="text-xs text-slate-500">Renewable Energy for a Sustainable Future</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <span>agroramshri@gmail.com</span>
            <span>© 2024 All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
