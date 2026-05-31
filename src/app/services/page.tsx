  "use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  ArrowLeft,
  CheckCircle2,
  Award,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { DETAILED_SERVICES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function ServicesPage() {
  const [expandedServices, setExpandedServices] = useState<Record<string, boolean>>({});

  // Sync with homepage card selection (e.g. ?service=service2)
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const serviceParam = params.get("service");
      if (serviceParam) {
        setExpandedServices({ [serviceParam]: true });
        
        // Wait slightly for the layout to mount, then scroll to it
        setTimeout(() => {
          const element = document.getElementById(serviceParam);
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 300);
      }
    }
  }, []);

  const toggleService = (id: string) => {
    setExpandedServices((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-slate-50">
        {/* Hero Banner Section */}
        <section className="relative overflow-hidden bg-[#05183b] py-24 md:py-32 text-white">
          <div className="pattern-dots absolute inset-0 opacity-20" />
          
          {/* Ambient Glow Effects */}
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
                LCC Practice Areas
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-200 to-white">
                Our Legal & Financial Services
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 mx-auto max-w-2xl text-base md:text-lg text-slate-300 font-[family-name:var(--font-inter)]"
            >
              Explore our full suite of professional services designed to deliver compliance, structure, and strategic growth.
            </motion.p>
          </div>
        </section>

        {/* Services Accordion List */}
        <section className="py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">

            {/* Accordion Component Wrapper */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="space-y-4"
            >
              {DETAILED_SERVICES.map((service, index) => {
                const isOpen = !!expandedServices[service.id];

                return (
                  <motion.div
                    key={service.id}
                    id={service.id}
                    variants={fadeUp}
                    className={`rounded-2xl bg-white border border-slate-100/80 shadow-sm transition-all duration-300 overflow-hidden ${
                      isOpen ? "shadow-md ring-1 ring-[#0b3d91]/10" : "hover:shadow-card"
                    }`}
                  >
                    {/* Accordion Header Row */}
                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors duration-300"
                      data-cursor-hover
                    >
                      <div className="flex items-center gap-4 md:gap-6">
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isOpen ? "bg-[#0b3d91] text-white" : "bg-slate-100 text-[#0b3d91]"
                        }`}>
                          <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-slate-900 md:text-xl">
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-400 font-semibold mt-1">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* Dropdown Chevron Trigger */}
                      <div className={`h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 transition-transform duration-300 ${
                        isOpen ? "rotate-180 bg-[#0b3d91]/5 text-[#0b3d91]" : ""
                      }`}>
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </button>

                    {/* Accordion Dropdown content block */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-8 pt-2 md:px-8 md:pb-10 border-t border-slate-100">
                            {/* Expertise overview header */}
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#d4af37] mb-6">
                              <Award className="h-4 w-4" />
                              Key Deliverables & Practice Points
                            </div>

                            {/* Pointers Grid */}
                            <div className="grid gap-4 sm:grid-cols-2">
                              {service.pointers.map((pointer, pointerIdx) => (
                                <motion.div
                                  key={pointer}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: pointerIdx * 0.05 }}
                                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 border border-slate-200/40 hover:bg-slate-100/50 transition-colors"
                                >
                                  <CheckCircle2 className="h-5 w-5 text-[#d4af37] shrink-0 mt-0.5" strokeWidth={2} />
                                  <span className="text-sm font-semibold text-slate-700 font-[family-name:var(--font-inter)]">
                                    {pointer}
                                  </span>
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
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
