"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin } from "lucide-react";
import { NAV_LINKS, SITE, DETAILED_SERVICES } from "@/lib/constants";

const LinkedinIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const socials = [
  { icon: LinkedinIcon, label: "LinkedIn", href: "#" },
  { icon: FacebookIcon, label: "Facebook", href: "#" },
  { icon: InstagramIcon, label: "Instagram", href: "#" },
  { icon: Mail, label: "Email", href: `mailto:${SITE.email}` },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const getLinkHref = (linkHref: string, label: string) => {
    if (label === "About Us" || label === "About") {
      return "/about";
    }
    if (label === "Our Team" || label === "Team") {
      return "/teams";
    }
    if (label === "Services") {
      return "/services";
    }
    if (!isHome && linkHref.startsWith("#")) {
      return `/${linkHref}`;
    }
    return linkHref;
  };

  return (
    <footer className="bg-primary-dark text-white border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        {/* 4-Column Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          
          {/* Column 1: Logo & Contact Info */}
          <div className="space-y-6 lg:col-span-5">
            <Link href={isHome ? "#home" : "/#home"} className="inline-flex items-center gap-3">
              <div className="relative flex h-14 w-14 overflow-hidden items-center justify-center rounded-xl bg-white shrink-0">
                <Image
                  src="/lcclogo_cropped.png"
                  alt="LCC Logo"
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-lg leading-tight text-white">
                  {SITE.name}
                </h3>
                <p className="text-xs text-[#d4af37] font-semibold tracking-wider uppercase mt-0.5">
                  {SITE.tagline}
                </p>
              </div>
            </Link>

            {/* Contacts */}
            <div className="space-y-3 pt-2 text-sm text-white/70 font-[family-name:var(--font-inter)]">
              <a 
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 hover:text-[#d4af37] transition-colors"
                data-cursor-hover
              >
                <Mail className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span className="truncate">{SITE.email}</span>
              </a>
              <a 
                href={`tel:${SITE.phone}`}
                className="flex items-center gap-2 hover:text-[#d4af37] transition-colors"
                data-cursor-hover
              >
                <Phone className="h-4 w-4 text-[#d4af37] shrink-0" />
                <span>{SITE.phone}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 lg:col-span-2 lg:pl-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/40">
              Quick Links
            </h4>
            <ul className="space-y-2.5 font-[family-name:var(--font-inter)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getLinkHref(link.href, link.label)}
                    className="text-sm text-white/70 transition hover:text-[#d4af37]"
                    data-cursor-hover
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/40">
              Services
            </h4>
            <ul className="space-y-2.5 font-[family-name:var(--font-inter)]">
              {DETAILED_SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services?service=${service.id}`}
                    className="text-sm text-white/70 transition hover:text-[#d4af37] capitalize"
                    data-cursor-hover
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1.5">
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1 text-sm font-bold text-[#d4af37] hover:underline"
                  data-cursor-hover
                >
                  More Services <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white/40">
              Follow Us
            </h4>
            <ul className="space-y-2.5 font-[family-name:var(--font-inter)]">
              {socials.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#d4af37] transition-colors"
                    data-cursor-hover
                  >
                    <Icon className="h-4 w-4 text-[#d4af37] shrink-0" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40 font-[family-name:var(--font-inter)]" suppressHydrationWarning>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
