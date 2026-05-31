"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  Eye, 
  Target, 
  Award, 
  Scale, 
  Users, 
  BookOpen, 
  Building2 
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Button } from "@/components/ui/Button";
import { 
  fadeUp, 
  fadeIn, 
  staggerContainer, 
  scaleIn, 
  slideFromLeft, 
  slideFromRight 
} from "@/lib/animations";

export default function AboutPage() {
  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Page Hero Banner */}
        <section className="relative overflow-hidden bg-[#05183b] py-20 md:py-28 text-white">
          <div className="pattern-dots absolute inset-0 opacity-20" />
          
          {/* Ambient Glows */}
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-primary-light/20 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#3d6ab8]/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-7xl px-6 pt-12 text-center lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-[#CDD8ED]">
                About 
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-white">LEGAL CAMPUS CONSULTANCY</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-white/60"
            >
            </motion.div>
          </div>
        </section>

        {/* Full Content Section */}
        <section className="py-20 md:py-28 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              
              {/* Left Column: Visual Card Grid */}
              <motion.div
                variants={slideFromLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="lg:col-span-5 space-y-6"
              >
                {/* Main Visual Image */}
                <div className="relative w-full overflow-hidden shadow-premium border border-slate-100">
                 <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="font-medium text-foreground italic">
                      Founded on <span className="text-primary font-bold">[Date]</span>, LEGAL CARE CONSULTANTS was established by <span className="text-primary font-bold">[Founder Name]</span>, <span className="text-primary font-bold">[Founder Name]</span>, and <span className="text-primary font-bold">[Founder Name]</span> with the vision of providing trusted legal consultancy and strategic advisory services for businesses and individuals across India.
                    </p>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#05183b]/30 to-transparent" />
                </div>

                {/* Micro highlights grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100/80">
                    <Building2 className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-[family-name:var(--font-manrope)] text-sm font-bold text-foreground">
                      PAN India
                    </h4>
                    {/* <p className="text-xs text-muted mt-1 leading-normal">
                      Serving local, national, and international clients.
                    </p> */}
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100/80">
                    <Users className="h-6 w-6 text-primary mb-3" />
                    <h4 className="font-[family-name:var(--font-manrope)] text-sm font-bold text-foreground">
                      Expert Team
                    </h4>
                    {/* <p className="text-xs text-muted mt-1 leading-normal">
                      Advocates, CAs, CSs, and Corporate Advisors.
                    </p> */}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Detailed Paragraphs */}
              <motion.div
                variants={slideFromRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="lg:col-span-7"
              >
                <div className="space-y-6 text-base md:text-lg leading-relaxed text-muted font-[family-name:var(--font-inter)]">
                  
                  {/* Styled Intro Paragraph */}
                  {/* <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="font-medium text-foreground italic">
                      Founded on <span className="text-primary font-bold">[Date]</span>, LEGAL CARE CONSULTANTS was established by <span className="text-primary font-bold">[Founder Name]</span>, <span className="text-primary font-bold">[Founder Name]</span>, and <span className="text-primary font-bold">[Founder Name]</span> with the vision of providing trusted legal consultancy and strategic advisory services for businesses and individuals across India.
                    </p>
                  </div> */}

                  <p>
                    Our firm specializes in delivering professional legal, taxation, compliance, and corporate advisory solutions designed to support organizations in achieving sustainable growth and operational excellence. By combining industry expertise with practical legal insight, we help clients navigate complex legal and regulatory environments with confidence.
                  </p>

                  <p>
                    With a PAN India presence, we serve local, national, and international clients across a wide range of sectors — from emerging startups to established corporations and public sector organizations. Our services cover various areas including Corporate Laws, Income Tax, Civil & Criminal Laws, Commercial Laws, FEMA, Intellectual Property Rights (IPR), and other regulatory matters.
                  </p>

                  <p>
                    Our strength lies in our multidisciplinary team of experienced professionals, including advocates, chartered accountants, company secretaries, tax consultants, and corporate advisors. Together, we provide integrated legal and financial solutions tailored to the evolving needs of modern businesses.
                  </p>

                  <p>
                    At LEGAL CARE CONSULTANTS, we believe continuous learning and adaptability are essential in today’s legal landscape. Our professionals regularly participate in seminars, workshops, and industry programs to stay updated with changing laws, regulations, and compliance standards.
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Vision & Mission Section */}
        <section className="bg-slate-50 py-20 md:py-28 border-y border-slate-100">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <span className="mb-3 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                Philosophy
              </span>
              <h2 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Vision & Mission
              </h2>
              <p className="mt-4 text-base text-muted">
                The core values and goals driving our daily practice and client relations.
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto"
            >
              {/* Vision Card */}
              <motion.div
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded-3xl bg-white p-8 md:p-10 shadow-premium hover:shadow-card-hover border border-slate-100 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Eye className="h-7 w-7" />
                  </div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-foreground mb-4">
                    Our Vision
                  </h3>
                  <p className="text-muted leading-relaxed font-[family-name:var(--font-inter)]">
                    To become a trusted full-service legal consultancy recognized for professionalism, integrity, and practical legal solutions. We aim to empower businesses, institutions, and individuals by delivering reliable advisory services that support informed decision-making and long-term success.
                  </p>
                </div>
                <div className="mt-8 w-full h-[3px] bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>

              {/* Mission Card */}
              <motion.div
                variants={scaleIn}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative rounded-3xl bg-white p-8 md:p-10 shadow-premium hover:shadow-card-hover border border-slate-100 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Target className="h-7 w-7" />
                  </div>
                  <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold text-foreground mb-4">
                    Our Mission
                  </h3>
                  <p className="text-muted leading-relaxed font-[family-name:var(--font-inter)]">
                    To build lasting client relationships through transparency, responsiveness, and excellence in service delivery while continuously striving to raise professional standards across every area of our practice.
                  </p>
                </div>
                <div className="mt-8 w-full h-[3px] bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-primary transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Call to Action Banner */}
        {/* <section className="bg-[#05183b] py-16 text-white text-center relative overflow-hidden">
          <div className="pattern-dots absolute inset-0 opacity-15" />
          <div className="relative z-10 mx-auto max-w-4xl px-6">
            <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-bold md:text-3xl">
              Partner with Experienced Corporate Advisors
            </h3>
            <p className="mt-3 text-white/70 max-w-xl mx-auto text-sm md:text-base">
              Get customized legal, tax, and compliance consultancy to drive operational success.
            </p>
            <div className="mt-8">
              <Button href="/#contact" variant="primary" size="md">
                Get Consultation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </section> */}
      </main>

      <Footer />
    </>
  );
}
