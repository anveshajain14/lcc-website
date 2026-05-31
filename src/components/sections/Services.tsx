"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DETAILED_SERVICES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Services() {
  return (
    <section id="services" className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Comprehensive Legal Solutions"
          description="A multi-disciplinary portfolio of advisory services designed for modern enterprises and corporate clients."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {DETAILED_SERVICES.slice(0, 3).map((service) => {
            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-card transition-shadow hover:shadow-card-hover flex flex-col justify-between"
                data-cursor-hover
              >
                <Link href={`/services?service=${service.id}`} className="block h-full w-full flex flex-col justify-between">
                  <div>
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent opacity-0 transition group-hover:opacity-100" />
                    <div className="relative">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-primary transition group-hover:bg-primary group-hover:text-white">
                        <CheckCircle2 className="h-6 w-6" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition group-hover:opacity-100">
                    Learn More
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </motion.article>
            );
          })}

          {/* 4th Card — CTA to Services Page */}
          <motion.article
            variants={fadeUp}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#05183b] to-[#0b3d91] p-8 shadow-card hover:shadow-card-hover flex flex-col justify-between"
            data-cursor-hover
          >
            <Link href="/services" className="block h-full w-full flex flex-col justify-between">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/5 opacity-0 transition group-hover:opacity-100" />
              <div className="relative flex flex-col h-full justify-between">
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#d4af37]">
                    <ArrowUpRight className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-xl font-bold text-white">
                    Explore All Services
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Discover our full suite of premium legal and financial advisory services tailored for modern enterprises.
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-sm font-bold text-[#d4af37]">
                  View All Services
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </Link>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
