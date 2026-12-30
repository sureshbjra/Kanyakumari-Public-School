"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Crest } from "./ui/icons";

/**
 * Instant feedback route loader for every internal navigation click.
 * Shows a gleaming golden progress beam along the top edge and a brief,
 * refined glass crest pill whenever navigating between pages.
 */
export function RouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  // Stop loader the moment the route updates
  React.useEffect(() => {
    setLoading(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, [pathname]);

  // Listen for clicks on internal links
  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const rawHref = anchor.getAttribute("href") ?? "";
      if (!rawHref || rawHref.startsWith("#") || /^(mailto:|tel:|https?:)/.test(rawHref)) return;

      try {
        const url = new URL(anchor.href, window.location.origin);
        if (url.origin !== window.location.origin) return;
        const normCurrent = window.location.pathname.replace(/\/+$/, "") || "/";
        const normTarget = url.pathname.replace(/\/+$/, "") || "/";
        if (normCurrent === normTarget) return;

        setLoading(true);
        if (timerRef.current) window.clearTimeout(timerRef.current);
        // Safety auto-clear so loader never gets stuck
        timerRef.current = window.setTimeout(() => setLoading(false), 3500);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <>
          {/* Top gleaming gold loading beam */}
          <motion.div
            key="loader-bar"
            aria-hidden
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 0.88, opacity: 1 }}
            exit={{ scaleX: 1, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-gradient-to-r from-sunrise-500 via-sunrise-200 to-sunrise-400 shadow-[0_0_16px_rgba(255,202,58,0.9)]"
          />

          {/* Compact frosted crest spinner pill */}
          <motion.div
            key="loader-pill"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.92 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass-obsidian pointer-events-none fixed top-20 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_16px_38px_-12px_rgba(3,10,30,0.85)] sm:top-24"
          >
            <span className="relative grid size-6 place-items-center">
              <span className="absolute inset-0 animate-spin rounded-full border-2 border-sunrise-300/25 border-t-sunrise-300" />
              <Crest className="size-4" />
            </span>
            <span>Loading…</span>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
