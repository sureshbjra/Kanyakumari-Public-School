import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Base path the site is served under (e.g. "/Kanyakumari-Public-School" on GitHub Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Canonical path including the base path; resolved against the site origin. */
export const canon = (path: string) => `${basePath}${path === "/" ? "/" : `${path}/`}`;
