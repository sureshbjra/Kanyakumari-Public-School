"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Phone, X } from "lucide-react";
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

  // The header always stays in view. It only turns solid once the page scrolls.
  React.useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ease-out",
          scrolled
            ? "nav-solid border-b border-sunrise-400/25 shadow-[0_10px_30px_-12px_rgba(10,24,56,0.6)]"
            : "border-b border-white/0 bg-gradient-to-b from-ocean-950/70 to-transparent",
        )}
      >
        <nav
          aria-label="Main"
          className={cn(
            "container-x flex h-16 items-center justify-between gap-4 sm:h-20",
          )}
        >
          <Link href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label={`${school.name} home`}>
            <Crest className="size-8 shrink-0 sm:size-10" />
            <span className="min-w-0 leading-tight">
              <span className="block whitespace-nowrap font-heading text-[clamp(11.5px,3.6vw,17px)] font-semibold tracking-tight text-white sm:text-[17.5px]">
                Kanyakumari Public School
              </span>
              <span className="mt-0.5 block whitespace-nowrap text-[9.5px] font-medium tracking-[0.18em] text-sunrise-300 uppercase sm:text-[10px] sm:tracking-[0.22em]">
                ICSE · ISC · Est. 1980
              </span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 backdrop-blur-md xl:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "group relative inline-block rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-300",
                    isActive(item.href) ? "text-ocean-950" : "text-white/80 hover:text-white",
                  )}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-sunrise-200 to-sunrise-400 shadow-[0_6px_18px_-6px_rgba(235,184,67,0.75)]"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                  {!isActive(item.href) && (
                    <span className="absolute inset-x-3.5 bottom-0.5 h-px origin-left scale-x-0 bg-sunrise-300 transition-transform duration-400 group-hover:scale-x-100" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ButtonLink href="/admissions#enquiry" size="sm" className="hidden sm:inline-flex">
              Admissions {school.admissionsYear}
            </ButtonLink>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 420, damping: 22 }}
              onClick={() => setOpen((o) => !o)}
              className="group glass-dark relative grid size-10 shrink-0 place-items-center rounded-full border border-white/25 text-white shadow-[0_8px_24px_-8px_rgba(3,10,30,0.75)] transition-[border-color,box-shadow] duration-300 hover:border-sunrise-300 hover:shadow-[0_0_20px_-4px_rgba(255,202,58,0.6)] sm:size-11 xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span className="relative flex h-4 w-5 flex-col items-end justify-between">
                <motion.span
                  animate={open ? { rotate: 45, y: 7, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="block h-[2px] rounded-full bg-white transition-colors group-hover:bg-sunrise-200"
                />
                <motion.span
                  animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                  className="block h-[2px] w-3.5 rounded-full bg-sunrise-300 transition-[width] duration-300 group-hover:w-full"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -7, width: "100%" } : { rotate: 0, y: 0, width: "100%" }}
                  transition={{ type: "spring", stiffness: 360, damping: 24 }}
                  className="block h-[2px] rounded-full bg-white transition-colors group-hover:bg-sunrise-200"
                />
              </span>
            </motion.button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] [perspective:1400px] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22 } }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ opacity: 0, rotateY: -20, scale: 0.95, x: 40 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, rotateY: 16, scale: 0.96, x: 30 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
              className="grain surface-royal absolute inset-0 overflow-y-auto text-white will-change-transform"
            >
              {/* Soft glow behind the links */}
              <div aria-hidden className="pointer-events-none absolute -top-32 -right-24 hidden size-[28rem] rounded-full bg-sunrise-400/20 blur-3xl md:block" />
              <div className="container-x relative flex min-h-full flex-col pb-8">
                <div className="flex h-16 items-center justify-between sm:h-20">
                  <span className="flex min-w-0 items-center gap-2.5 font-heading text-[clamp(13px,3.9vw,18px)] font-semibold">
                    <Crest className="size-8 shrink-0 sm:size-9" /> <span className="whitespace-nowrap">Kanyakumari Public School</span>
                  </span>
                  <motion.button
                    type="button"
                    onClick={() => setOpen(false)}
                    initial={{ rotate: -180, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    whileTap={{ rotate: 90, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 280, damping: 20 }}
                    className="glass-dark grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition hover:border-sunrise-300 hover:text-sunrise-300"
                    aria-label="Close menu"
                  >
                    <X className="size-5" />
                  </motion.button>
                </div>

                <div className="mt-6 grid flex-1 gap-10 md:mt-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
                  <motion.ul
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={{
                      open: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
                      closed: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
                    }}
                    className="[perspective:900px]"
                  >
                    {nav.map((item, i) => (
                      <li key={item.href} className="overflow-hidden">
                        <motion.div
                          variants={{
                            open: { y: 0, opacity: 1, rotateX: 0 },
                            closed: { y: "70%", opacity: 0, rotateX: -38 },
                          }}
                          style={{ transformOrigin: "bottom center" }}
                          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            href={item.href}
                            prefetch
                            onClick={() => setOpen(false)}
                            aria-current={isActive(item.href) ? "page" : undefined}
                            className="group flex items-baseline gap-4 py-2.5 sm:py-3"
                          >
                            <span className="w-7 font-mono text-[11px] tracking-widest text-sunrise-300/80">{String(i + 1).padStart(2, "0")}</span>
                            <span
                              className={cn(
                                "relative font-heading text-[1.95rem] font-semibold leading-tight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:text-5xl",
                                isActive(item.href) ? "kinetic-shimmer italic" : "text-white",
                              )}
                            >
                              {item.label}
                              <span
                                aria-hidden
                                className={cn(
                                  "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-sunrise-400 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                  isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                                )}
                              />
                            </span>
                            <ArrowRight className="ml-auto size-5 -translate-x-2 text-sunrise-300 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        </motion.div>
                      </li>
                    ))}
                  </motion.ul>

                  <motion.div
                    initial={{ opacity: 0, y: 16, rotateX: -12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-5 md:justify-end"
                  >
                    <div className="glass-obsidian rounded-2xl p-6">
                      <p className="eyebrow text-sunrise-300">Admissions {school.admissionsYear}</p>
                      <p className="mt-3 font-heading text-2xl font-semibold leading-snug text-white">Nursery to Grade 12, ICSE and ISC.</p>
                      <ButtonLink href="/admissions#enquiry" size="lg" className="mt-5 w-full" onClick={() => setOpen(false)}>
                        Book a Campus Visit <ArrowRight />
                      </ButtonLink>
                    </div>
                    <a href={telHref(school.mobile)} className="flex min-h-11 items-center justify-center gap-2 text-sm text-white/85 transition hover:text-white md:justify-start">
                      <Phone className="size-4 text-sunrise-300" /> {school.mobile}
                    </a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
