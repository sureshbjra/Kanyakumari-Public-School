"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { nav, school, telHref } from "@/data/school";
import { ButtonLink } from "./ui/button";
import { Crest } from "./ui/icons";
import { cn } from "@/lib/utils";

/**
 * Every page opens on a dark navy banner, so the header is always light-on-dark:
 * transparent over the banner at the top, solid navy glass once the page scrolls.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 500 && y > prev + 4 && !open);
    if (y < prev - 4) setHidden(false);
  });

  React.useEffect(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  React.useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          scrolled
            ? "nav-solid border-b border-sunrise-400/25 shadow-[0_10px_30px_-12px_rgba(10,24,56,0.6)] backdrop-blur-xl"
            : "border-b border-white/0 bg-gradient-to-b from-ocean-950/70 to-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex items-center justify-between gap-6 transition-[height] duration-500",
            scrolled ? "h-16" : "h-20 sm:h-24",
          )}
        >
          <Link href="/" className="flex items-center gap-3" aria-label={`${school.name} home`}>
            <Crest className="size-10 shrink-0" />
            <span className="leading-tight">
              <span className="block font-heading text-[16px] font-medium tracking-tight text-white sm:text-[18px]">
                Kanyakumari Public School
              </span>
              <span className="mt-0.5 block text-[10px] font-medium tracking-[0.22em] text-sunrise-300 uppercase">
                ICSE · ISC · Est. 1980
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[13.5px] font-medium transition-colors duration-300",
                    isActive(item.href) ? "text-white" : "text-white/70 hover:text-white",
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-sunrise-400 transition-transform duration-500",
                      isActive(item.href) ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ButtonLink href="/admissions#enquiry" size="sm" className="hidden sm:inline-flex">
              Admissions {school.admissionsYear}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition hover:border-white xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div role="dialog" aria-modal="true" aria-label="Menu" className="grain surface-royal absolute inset-0 flex flex-col overflow-y-auto px-6 pb-8 text-white">
              <div className="flex h-20 items-center justify-between">
                <span className="flex items-center gap-3 font-heading text-lg">
                  <Crest className="size-9" /> Kanyakumari Public School
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:border-white"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
              <motion.ul
                className="mt-6 border-t border-white/10"
                initial="closed"
                animate="open"
                variants={{ open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } }, closed: {} }}
              >
                {nav.map((item) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-white/10"
                    variants={{ open: { opacity: 1, y: 0 }, closed: { opacity: 0, y: 12 } }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-heading text-2xl transition-colors",
                        isActive(item.href) ? "text-sunrise-300" : "text-white/90 hover:text-white",
                      )}
                    >
                      {item.label}
                      <ArrowRight className="size-4 opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-auto space-y-4 pt-10">
                <ButtonLink href="/admissions#enquiry" size="lg" className="w-full">
                  Book a Campus Visit
                </ButtonLink>
                <a href={telHref(school.mobile)} className="flex items-center justify-center gap-2 text-sm text-white/70">
                  <Phone className="size-4" /> {school.mobile}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
