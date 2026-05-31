"use client";

import { motion } from "framer-motion";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { slideFromLeft, slideFromRight } from "@/lib/animations";

const contactCards = [
  { icon: Phone, label: "Phone", value: SITE.phone },
  { icon: Mail, label: "Email", value: SITE.email },
  { icon: MapPin, label: "Address", value: SITE.address },
  { icon: Clock, label: "Hours", value: "Mon – Fri, 9:00 – 18:00" },
];

export function Contact() {
  return (
    <section id="contact" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Start Your Consultation"
          description="Placeholder contact section with form UI and location details."
        />

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5 rounded-3xl border border-slate-100 bg-section-alt p-8 shadow-card md:p-10"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Consultation topic"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Placeholder message content..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <Button type="submit" variant="secondary" size="lg" className="w-full sm:w-auto">
                Send Message
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>

          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map((card) => (
                <div
                  key={card.label}
                  className="flex gap-4 rounded-2xl border border-slate-100 p-5 transition hover:border-primary/20 hover:shadow-card"
                  data-cursor-hover
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {card.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-100 bg-accent shadow-card">
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary/60">
                <MapPin className="h-10 w-10" />
                <p className="text-sm font-medium">Map Placeholder</p>
                <p className="text-xs text-muted">Embed your map integration here</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
