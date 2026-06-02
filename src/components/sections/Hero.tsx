"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award, ChevronDown, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

const floatingCards = [
  { label: "Trusted Advisory", value: "500+", delay: 0 },
  { label: "Global Reach", value: "40+", delay: 0.2 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden gradient-hero gradient-mesh"
    >
      <div className="pattern-dots absolute inset-0 opacity-40" />

      {/* Quick Contact Info Bar - Just below navbar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="absolute top-24 lg:top-28 left-0 right-0 z-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6 text-xs md:text-sm font-semibold text-primary/80 font-[family-name:var(--font-inter)]">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-2 hover:text-[#0b3d91] transition-colors"
              data-cursor-hover
            >
              <Mail className="h-4 w-4 text-primary" />
              <span>{SITE.email}</span>
            </a>
            <a
              href={`tel:${SITE.phone}`}
              className="inline-flex items-center gap-2 hover:text-[#0b3d91] transition-colors"
              data-cursor-hover
            >
              <Phone className="h-4 w-4 text-primary" />
              <span>{SITE.phone}</span>
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-white/10 blur-3xl"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-sky-300/20 blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 pb-24 pt-32 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:pb-32 lg:pt-40">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2"
          >
            <Award className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Premium Legal Consultancy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="font-[family-name:var(--font-manrope)] text-4xl font-bold leading-[1.1] tracking-tight text-primary sm:text-5xl lg:text-6xl xl:text-[3.5rem]"
          >
            <span className="text-gradient">Legal Advocacy with Authority </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-primary/80 md:text-lg"
          >
            Providing trusted legal consultancy and advocacy services with professionalism, integrity, and expertise.
Helping businesses and individuals navigate legal matters with confidence and clarity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="#contact" variant="secondary" size="lg">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Our Services
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="relative hidden lg:block"
        >
          {/* Main Visual Photo */}
          <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-3xl shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=1000&fit=crop"
              alt="Placeholder legal consultancy visual"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 50vw, 560px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
          </div>

          {/* Floating Logo & Tagline - Overlapping Left Border of the Photo */}
          <div className="absolute top-1/4 left-0 -translate-x-1/2 z-20 flex flex-col items-center gap-5 animate-float">
            {/* Circular Logo */}
            <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-white bg-white shadow-premium flex items-center justify-center">
              <div className="relative h-[85%] w-[85%]">
                <Image
                  src="/lcclogo_cropped.png"
                  alt="LCC Logo"
                  fill
                  className="object-contain"
                  sizes="144px"
                />
              </div>
            </div>

            {/* Tagline Badge */}
            <div 
              className="glass rounded-2xl px-6 py-2.5 border border-white/20 shadow-md flex flex-col items-center justify-center whitespace-nowrap min-w-[330px] select-none"
              style={{
                background: "linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(205, 216, 237, 0.5) 100%)"
              }}
            >
              {/* Top gold accent line */}
              <div className="w-full h-[2.25px] bg-[#d4af37]/60 mb-1.5" />
              
              <div className="flex items-center gap-2 px-1">
                <span className="text-[#d4af37] font-extrabold text-[15px] leading-none">—</span>
                <span className="font-[family-name:var(--font-poppins)] text-[12px] font-black tracking-wider text-[#05183b] uppercase leading-none">
                  Your Rights, Our Commitment
                </span>
                <span className="text-[#d4af37] font-extrabold text-[15px] leading-none">—</span>
              </div>
              
              {/* Bottom gold accent line */}
              <div className="w-full h-[2.25px] bg-[#d4af37]/60 mt-1.5" />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3.5 rounded-3xl p-5 shadow-premium border border-white/40 backdrop-blur-lg w-[92%] max-w-[380px]"
            style={{
              background: "linear-gradient(353deg, rgba(255, 255, 255, 0.85) 0%, rgba(61, 106, 184, 0.25) 100%)"
            }}
          >
            {/* Brand */}
            <h3 className="font-[family-name:var(--font-manrope)] text-[14px] font-black tracking-wider text-slate-950 uppercase leading-none text-center">
              Legal Campus Consultancy
            </h3>
            
            {/* Symbols */}
            <div className="flex items-center justify-center gap-5 w-full">
              {/* CA Symbol */}
              <div className="flex items-center gap-2">
                <img
                  src="/ca_logo.png"
                  alt="Chartered Accountant Logo"
                  className="h-10 w-auto shrink-0 rounded-sm object-contain"
                />
                <span className="text-[10px] font-extrabold text-slate-950 uppercase tracking-tight leading-tight">
                  Chartered<br />Accountant
                </span>
              </div>

              {/* Advocate Symbol */}
              <div className="flex items-center gap-2">
                <Image
                  src="/advocate_logo.svg"
                  alt="Advocate Logo"
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0"
                />
                <span className="text-[10px] font-extrabold text-slate-950 uppercase tracking-tight leading-none">
                  Advocate
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 transition hover:text-white"
        aria-label="Scroll to about"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </motion.a>
    </section>
  );
}
