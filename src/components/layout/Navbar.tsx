"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  const getLinkHref = (linkHref: string, label: string) => {
    if (label === "About") {
      return "/about";
    }
    if (label === "Team") {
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-slate-300/40 bg-[#CDD8ED]/85 backdrop-blur-md py-3 shadow-lg"
            : "border-b border-transparent bg-[#CDD8ED] py-4 shadow-sm"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href={isHome ? "#home" : "/#home"}
            className="group flex items-center gap-3"
            data-cursor-hover
          >
            <div className="relative flex h-14 w-14 overflow-hidden items-center justify-center rounded-xl bg-[#0b3d91]/5 transition group-hover:bg-[#0b3d91]/10">
              <Image
                src="/lcclogo_bgremoved.png"
                alt="LCC Logo"
                fill
                className="object-contain"
                sizes="56px"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p className="font-[family-name:var(--font-poppins)] text-sm font-extrabold leading-tight text-[#05183b]">
                {SITE.shortName}
              </p>
              <p className="text-[10px] font-semibold tracking-wider text-[#05183b]/70">
                Legal Campus Consultancy
              </p>
            </div>
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={getLinkHref(link.href, link.label)}
                  className="relative py-1.5 text-sm font-bold text-[#05183b] group"
                  data-cursor-hover
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#0b3d91] scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href={isHome ? "#contact" : "/#contact"} variant="primary" size="sm">
              Contact Us
            </Button>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0b3d91]/10 text-[#05183b] lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-cursor-hover
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="flex h-full flex-col justify-center px-8 pt-20"
            >
              <ul className="space-y-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={getLinkHref(link.href, link.label)}
                      onClick={() => setMobileOpen(false)}
                      className="font-[family-name:var(--font-manrope)] text-3xl font-semibold text-primary hover:text-primary-dark"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12"
              >
                <Button
                  href={isHome ? "#contact" : "/#contact"}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  Get Consultation
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
