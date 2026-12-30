"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { school, telHref, whatsappHref } from "@/data/school";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

type Values = { parent: string; phone: string; child: string; grade: string; message: string };
const empty: Values = { parent: "", phone: "", child: "", grade: "", message: "" };

const grades = ["Nursery", "LKG", "UKG", ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)];

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (v.parent.trim().length < 2) e.parent = "Please enter your name";
  if (!/^[6-9]\d{9}$/.test(v.phone.replace(/\D/g, "").slice(-10))) e.phone = "Enter a valid 10-digit mobile number";
  if (v.child.trim().length < 2) e.child = "Please enter the child's name";
  if (!v.grade) e.grade = "Choose a class";
  return e;
}

/**
 * Enquiry form with instant validation. There is no server yet: on submit it
 * prepares the enquiry and lets the parent send it by WhatsApp (when a number
 * is set in src/data/school.ts) or email. Hook up an API route or form service later.
 */
export function EnquiryForm({ className }: { className?: string }) {
  const [v, setV] = React.useState<Values>(empty);
  const [touched, setTouched] = React.useState<Partial<Record<keyof Values, boolean>>>({});
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");
  const errors = validate(v);
  const ok = Object.keys(errors).length === 0;

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }));
  const blur = (k: keyof Values) => () => setTouched((t) => ({ ...t, [k]: true }));

  const summary = `Admission enquiry ${school.admissionsYear}\nParent: ${v.parent}\nMobile: ${v.phone}\nChild: ${v.child}\nClass: ${v.grade}\n${v.message}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ parent: true, phone: true, child: true, grade: true });
    if (!ok) return;
    setState("sending");
    window.setTimeout(() => setState("done"), 900);
  };

  const field = (k: keyof Values) =>
    cn(
      "peer w-full rounded-lg border bg-white px-4 pt-5 pb-2 text-ocean-950 outline-none transition-all duration-200 placeholder-transparent focus:ring-4",
      touched[k] && errors[k]
        ? "border-rose-300 focus:border-rose-400 focus:ring-rose-100"
        : touched[k] && !errors[k]
          ? "border-emerald-300 focus:border-emerald-400 focus:ring-emerald-100"
          : "border-ocean-200/80 focus:border-ocean-900 focus:ring-ocean-100",
    );
  const label =
    "pointer-events-none absolute top-1.5 left-4 text-[11px] font-semibold text-slate-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:text-sunrise-600";

  const Err = ({ k }: { k: keyof Values }) => (
    <AnimatePresence>
      {touched[k] && errors[k] && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1 pl-1 text-xs text-rose-600"
        >
          {errors[k]}
        </motion.p>
      )}
    </AnimatePresence>
  );

  return (
    <div id="enquiry" className={cn("relative scroll-mt-28 overflow-hidden rounded-2xl border border-ocean-100 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(16,38,94,0.35)] sm:p-10", className)}>
      <AnimatePresence mode="wait">
        {state !== "done" ? (
          <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -10 }} className="space-y-4">
            <div>
              <p className="eyebrow">Admissions {school.admissionsYear}</p>
              <h3 className="mt-4 text-3xl font-normal">Book a campus visit</h3>
              <p className="mt-1 text-sm text-slate-600">Leave a few details and the school office will call you to arrange a visit or answer your questions.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="relative">
                  <input id="parent" placeholder="Parent's name" autoComplete="name" value={v.parent} onChange={set("parent")} onBlur={blur("parent")} className={field("parent")} aria-invalid={!!(touched.parent && errors.parent)} />
                  <label htmlFor="parent" className={label}>Parent&apos;s name</label>
                </div>
                <Err k="parent" />
              </div>
              <div>
                <div className="relative">
                  <input id="phone" placeholder="Mobile number" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} className={field("phone")} aria-invalid={!!(touched.phone && errors.phone)} />
                  <label htmlFor="phone" className={label}>Mobile number</label>
                </div>
                <Err k="phone" />
              </div>
              <div>
                <div className="relative">
                  <input id="child" placeholder="Child's name" value={v.child} onChange={set("child")} onBlur={blur("child")} className={field("child")} aria-invalid={!!(touched.child && errors.child)} />
                  <label htmlFor="child" className={label}>Child&apos;s name</label>
                </div>
                <Err k="child" />
              </div>
              <div>
                <div className="relative">
                  <select id="grade" value={v.grade} onChange={set("grade")} onBlur={blur("grade")} className={cn(field("grade"), "appearance-none")} aria-invalid={!!(touched.grade && errors.grade)}>
                    <option value="" disabled>Choose…</option>
                    {grades.map((g) => (
                      <option key={g}>{g}</option>
                    ))}
                  </select>
                  <label htmlFor="grade" className="pointer-events-none absolute top-1.5 left-4 text-[11px] font-semibold text-slate-500">Class seeking admission</label>
                  <span aria-hidden className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ocean-500">▾</span>
                </div>
                <Err k="grade" />
              </div>
            </div>
            <div className="relative">
              <textarea id="message" rows={3} placeholder="Message (optional)" value={v.message} onChange={set("message")} className={cn(field("message"), "resize-none")} />
              <label htmlFor="message" className={label}>Message (optional)</label>
            </div>
            <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={state === "sending"}>
              {state === "sending" ? <Loader2 className="animate-spin" /> : <Send />}
              {state === "sending" ? "Preparing…" : "Send request"}
            </Button>
          </motion.form>
        ) : (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
            <svg viewBox="0 0 52 52" className="mx-auto size-20" aria-hidden>
              <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#b98d3e" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
              <motion.path d="M15 27l7 7 15-15" fill="none" stroke="#b98d3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.4 }} />
            </svg>
            <h3 className="mt-4 text-3xl font-normal">Thank you, {v.parent.split(" ")[0]}!</h3>
            <p className="mx-auto mt-2 max-w-sm text-slate-600">Your enquiry for {v.child} ({v.grade}) is ready. Send it to the school office with one tap:</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {school.whatsapp && (
                <a href={whatsappHref(summary)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white">Send on WhatsApp</a>
              )}
              <a href={`mailto:${school.email.value}?subject=${encodeURIComponent(`Admission enquiry ${school.admissionsYear}`)}&body=${encodeURIComponent(summary)}`} className="rounded-full bg-ocean-950 px-5 py-2.5 text-sm font-semibold text-white">Send by email</a>
              <a href={telHref(school.phones[0])} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ocean-800 ring-1 ring-ocean-200">Call {school.phones[0]}</a>
            </div>
            <button onClick={() => { setV(empty); setTouched({}); setState("idle"); }} className="mt-5 text-sm text-ocean-600 underline-offset-4 hover:underline">
              Send another enquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
