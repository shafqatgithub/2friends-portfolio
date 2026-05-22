"use client";

import { useState } from "react";
import { motion, type Transition } from "framer-motion";

// WhatsApp — digits only, no +
const WHATSAPP_URL = "https://wa.me/923055815238";
const CONTACT_EMAIL = "zulqarnainshoukat03@gmail.com"; // apni email

// Scroll fade-in animation (bezier avoids string → Easing type errors on build)
const fadeTransition: Transition = {
  duration: 0.6,
  ease: [0.16, 1, 0.3, 1],
};

const fadeIn = {
  initial: { opacity: 0, y: 28 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: fadeTransition,
  },
  viewport: { once: true, margin: "-60px" },
};

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Website Development",
    description: "Fast, modern websites for businesses",
  },
  {
    title: "App Development",
    description: "Mobile & web apps built with AI",
  },
  {
    title: "Automation & Scraping",
    description: "Save time with smart data tools",
  },
];

const projects = [
  {
    title: "GMB Scraper",
    description: "Extracts business data from Google Maps",
    tag: "Scraper",
  },
  {
    title: "Instagram & Facebook Scraper",
    description: "Fetches user details for lead generation",
    tag: "Scraper",
  },
  {
    title: "Restaurant Website",
    description: "Modern website for a local restaurant",
    tag: "Website",
  },
  {
    title: "Shopify App",
    description: "Custom app built for a Shopify store",
    tag: "Web App",
  },
];

const whyUs = [
  {
    title: "AI Powered",
    description: "Faster delivery with modern AI workflows",
  },
  {
    title: "Affordable",
    description: "Quality without the high agency price tag",
  },
  {
    title: "Results Focused",
    description: "We build to convert, not just to look good",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)
      .value;
    const body = `${message}\n\n— ${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("2Friends — Project Inquiry")}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] font-sans text-gray-100">
      {/* ==================== HEADER ==================== */}
      <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#0F0F0F]/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="text-xl font-bold tracking-tight text-white"
            onClick={() => setMenuOpen(false)}
          >
            2Friends
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-500 sm:inline-block"
            >
              Hire Us
            </a>

            <button
              type="button"
              aria-label="Toggle menu"
              className="rounded-lg border border-white/10 p-2 text-gray-300 md:hidden"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {menuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-white/5 bg-[#0F0F0F] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 transition hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="rounded-lg bg-[#7C3AED] px-4 py-2 text-center text-sm font-semibold text-white"
                onClick={() => setMenuOpen(false)}
              >
                Hire Us
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* ==================== HERO ==================== */}
        <section
          id="home"
          className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24 sm:px-6 lg:px-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#7C3AED]/25 via-[#0F0F0F] to-[#0F0F0F]" />
          <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-[#7C3AED]/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-violet-900/20 blur-3xl" />

          <motion.div
            {...fadeIn}
            className="relative z-10 mx-auto max-w-4xl text-center"
          >
            <p className="mb-4 inline-block rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-4 py-1 text-sm text-violet-300">
              AI-Powered Development Team
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
              We Build Websites & Apps That Actually Work
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
              Powered by AI. Delivered Fast. Built for Results.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#projects"
                className="w-full rounded-lg border border-white/15 px-8 py-3.5 text-center font-semibold text-white transition hover:border-[#7C3AED] hover:text-[#7C3AED] sm:w-auto"
              >
                See Our Work
              </a>
              <a
                href="#contact"
                className="w-full rounded-lg bg-[#7C3AED] px-8 py-3.5 text-center font-semibold text-white shadow-lg shadow-[#7C3AED]/25 transition hover:bg-violet-500 sm:w-auto"
              >
                Get Free Quote
              </a>
            </div>
          </motion.div>
        </section>

        {/* ==================== SERVICES ==================== */}
        <section id="services" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeIn} className="mb-14 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Services
              </h2>
              <p className="mt-3 text-gray-400">What we build for clients</p>
            </motion.div>
            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <motion.article
                  key={service.title}
                  {...fadeIn}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#7C3AED]/50 hover:bg-white/[0.05]"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-[#7C3AED]">
                    <span className="text-xl font-bold">◆</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-gray-400">
                    {service.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== PROJECTS ==================== */}
        <section
          id="projects"
          className="bg-white/[0.02] px-4 py-24 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeIn} className="mb-14 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Projects
              </h2>
              <p className="mt-3 text-gray-400">
                Recent work & tools we&apos;ve built
              </p>
            </motion.div>
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map((project) => (
                <motion.article
                  key={project.title}
                  {...fadeIn}
                  className="rounded-2xl border border-white/10 bg-[#0F0F0F] p-6 transition hover:border-[#7C3AED]/40"
                >
                  <span className="inline-block rounded-full bg-[#7C3AED]/20 px-3 py-1 text-xs font-medium text-[#7C3AED]">
                    {project.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-gray-400">{project.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== WHY US ==================== */}
        <section id="why-us" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <motion.div {...fadeIn} className="mb-14 text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Why Us
              </h2>
              <p className="mt-3 text-gray-400">Why teams choose 2Friends</p>
            </motion.div>
            <div className="grid gap-10 md:grid-cols-3">
              {whyUs.map((item) => (
                <motion.div key={item.title} {...fadeIn} className="text-center">
                  <h3 className="text-xl font-semibold text-[#7C3AED]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-gray-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== CONTACT ==================== */}
        <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl">
            <motion.div {...fadeIn} className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Let&apos;s Build Something Together
              </h2>
              <p className="mt-3 text-gray-400">
                Tell us about your project — we reply fast
              </p>
            </motion.div>

            <motion.div {...fadeIn} className="mt-10 flex justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-3.5 font-semibold text-white transition hover:opacity-90"
              >
                Chat on WhatsApp
              </a>
            </motion.div>

            <motion.form
              {...fadeIn}
              onSubmit={handleContactSubmit}
              className="mt-10 space-y-4"
            >
              <input
                name="email"
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-[#7C3AED]"
              />
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your message"
                className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-gray-500 outline-none transition focus:border-[#7C3AED]"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#7C3AED] py-3.5 font-semibold text-white transition hover:bg-violet-500"
              >
                Send
              </button>
            </motion.form>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t border-white/5 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-sm text-gray-500">2Friends © 2025</p>
          <div className="flex gap-8 text-sm text-gray-500">
            <a
              href="https://www.linkedin.com/in/muhammad-shafqat-ali-54a8083a1"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#7C3AED]"
            >
              LinkedIn
            </a>
            <a href="#" className="transition hover:text-[#7C3AED]">
              Twitter
            </a>
            <a href="#" className="transition hover:text-[#7C3AED]">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}