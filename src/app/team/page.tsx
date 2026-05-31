"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Mail, ArrowLeft, Briefcase, Award } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { TEAM } from "@/lib/constants";
import { 
  fadeUp, 
  staggerContainer 
} from "@/lib/animations";

export default function TeamPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Page Hero Banner */}
        <section className="relative overflow-hidden bg-[#05183b] py-24 md:py-32 text-white">
          <div className="pattern-dots absolute inset-0 opacity-20" />
          
          {/* Ambient Glows */}
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#3d6ab8]/15 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 text-center lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-[#CDD8ED]">
                Partners & Advisors
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-white">Meet Our Advisory Team</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-slate-300 font-[family-name:var(--font-inter)]"
            >
              Our multidisciplinary team of experienced advocates, CAs, and corporate advisors working in synergy to provide top-tier consultancy.
            </motion.p>
          </div>
        </section>

        {/* Back Link and Main Grid */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">

            {/* Team Profiles List */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="space-y-16 md:space-y-24"
            >
              {TEAM.map((member, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={member.name}
                    variants={fadeUp}
                    className="group rounded-3xl bg-white p-8 md:p-12 shadow-premium border border-slate-100/80 transition-all duration-500 hover:shadow-card-hover"
                  >
                    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                      {/* Image Card Column */}
                      <div className={`lg:col-span-4 ${isEven ? 'lg:order-first' : 'lg:order-last'}`}>
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-md border border-slate-100 bg-slate-50">
                          <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            className="object-cover transition duration-500 group-hover:scale-[1.02]"
                            sizes="(max-width: 1024px) 100vw, 30vw"
                            priority={index === 0}
                          />
                        </div>
                      </div>

                      {/* Content Column */}
                      <div className="lg:col-span-8 flex flex-col justify-center space-y-6">
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#d4af37]">
                            <Award className="h-3.5 w-3.5" />
                            {member.role}
                          </span>
                          <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight text-slate-900 mt-2 sm:text-4xl">
                            {member.name}
                          </h2>
                        </div>

                        <div className="w-16 h-1 bg-[#0b3d91]/30 rounded-full" />

                        <p className="text-base leading-relaxed text-slate-700 font-[family-name:var(--font-inter)]">
                          {member.bio}
                        </p>

                        {/* Expertise Tags */}
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5" />
                            Areas of Expertise
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {member.expertise.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center rounded-lg bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-800 border border-slate-200/50"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Quick Contact Options */}
                        <div className="pt-4 flex items-center gap-2 text-sm text-slate-600 font-[family-name:var(--font-inter)]">
                          <Mail className="h-4 w-4 text-[#05183b]" />
                          <a
                            href={`mailto:${member.email}`}
                            className="font-semibold text-[#05183b] hover:text-[#0b3d91] hover:underline transition-colors"
                            data-cursor-hover
                          >
                            {member.email}
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
