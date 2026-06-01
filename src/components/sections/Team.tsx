"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TEAM } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Team() {
  return (
    <section id="team" className="bg-section-alt py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Experts"
          title="Meet the Advisory Team"
          description="Meet our highly qualified legal advisors and consultancy experts."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {TEAM.map((member) => (
            <motion.article
              key={member.name}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-card transition hover:shadow-card-hover"
              data-cursor-hover
            >
              <Link href="/teams" className="block h-full w-full">
                <div className="relative aspect-[4/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={`Profile — ${member.name}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100 flex items-end justify-center pb-6">
                    <span className="text-white text-xs font-semibold uppercase tracking-wider bg-[#0b3d91]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 shadow-lg">
                      View Profile
                    </span>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {member.name}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
