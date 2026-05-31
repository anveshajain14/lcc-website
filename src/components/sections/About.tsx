"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { fadeUp, slideFromLeft, slideFromRight } from "@/lib/animations";

const highlights = [
  "Placeholder highlight about corporate legal strategy",
  "Placeholder highlight about client-first advisory approach",
  "Placeholder highlight about international standards",
  "Placeholder highlight about transparent engagement",
];

export function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="Building Trust Through Excellence"
        />

        <div className="grid items-center gap-16 lg:grid-cols-1">
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative"
          >
          </motion.div>

          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-foreground md:text-3xl">
              Your Partner in Strategic Legal Advisory
            </h3>
            
            <p className="mt-4 leading-relaxed text-muted border-l-4 border-primary pl-5 py-1">
              Founded on [Date], LEGAL CARE CONSULTANTS was established by [Founder Name], [Founder Name], and [Founder Name] with the vision of delivering trusted legal consultancy and strategic advisory services for businesses and individuals across India.
            </p>
            <p className="mt-4 leading-relaxed text-muted border-l-4 border-primary pl-5 py-1">
              With a PAN India presence, our firm provides professional support in areas including corporate laws, taxation, compliance, commercial matters, FEMA, Intellectual Property Rights (IPR), and other legal services. Backed by a multidisciplinary team of advocates, chartered accountants, company secretaries, and advisors, we are committed to offering practical solutions with professionalism, transparency, and integrity.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="secondary" size="md">
                Read More
                <ArrowRight className="h-4.5 w-4.5" />
              </Button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
