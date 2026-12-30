"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { nav, school, telHref } from "@/data/school";
import { ButtonLink } from "./ui/button";
import { Crest } from "./ui/icons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 400 && y > prev && !open);
  });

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
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <nav
          aria-label="Main"
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-3 py-2 transition-all duration-500 sm:px-5",
            scrolled ? "glass" : "border border-transparent bg-white/30 backdrop-blur-md",
          )}
        >
          <Link href="/" className="group flex items-center gap-2.5" aria-label={`${school.name} home`}>
            <motion.span whileHover={{ rotate: -8, scale: 1.06 }} className="block">
              <Crest className="size-10" />
            </motion.span>
            <span className="leading-tight">
              <span className="block font-heading text-[15px] font-bold text-ocean-950 sm:text-base">
                Kanyakumari Public School
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-sunrise-600">
                ICSE · ISC · Since 1980
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 xl:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item.href) ? "text-ocean-950" : "text-slate-600 hover:text-ocean-900",
                  )}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-ocean-100"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ButtonLink href="/admissions#enquiry" size="sm" glow className="hidden sm:inline-flex">
              Admission Enquiry
            </ButtonLink>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid size-11 place-items-center rounded-xl bg-ocean-900 text-white transition active:scale-95 xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] xl:hidden" initial="closed" animate="open" exit="closed">
            <motion.button
              aria-label="Close menu"
              className="absolute inset-0 bg-ocean-950/50 backdrop-blur-sm"
              variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              variants={{ open: { x: 0 }, closed: { x: "100%" } }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-gradient-to-b from-ocean-950 to-ocean-900 p-6 text-white"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-heading font-bold">
                  <Crest className="size-9" /> KPS
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-11 place-items-center rounded-xl bg-white/10 transition active:scale-95"
                  aria-label="Close menu"
                >
                  <X className="size-5" />
                </button>
              </div>
              <motion.ul
                className="mt-8 space-y-1"
                variants={{ open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } }, closed: {} }}
              >
                {nav.map((item) => (
                  <motion.li
                    key={item.href}
                    variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: 24 } }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition",
                        isActive(item.href) ? "bg-white/15 text-sunrise-300" : "text-white/85 hover:bg-white/10",
                      )}
                    >
                      {item.label}
                      {isActive(item.href) && <span className="size-2 rounded-full bg-sunrise-400" />}
                    </Link>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="mt-auto space-y-3 pt-8">
                <ButtonLink href="/admissions#enquiry" glow className="w-full">
                  Admission Enquiry {school.admissionsYear}
                </ButtonLink>
                <a href={telHref(school.phones[0])} className="flex items-center justify-center gap-2 text-sm text-ocean-100">
                  <Phone className="size-4" /> {school.phones[0]}
                </a>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
