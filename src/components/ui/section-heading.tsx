import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = true,
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  center?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", center && "mx-auto text-center", className)}>
      {eyebrow && <span className={cn("eyebrow", light && "bg-white/15 text-sunrise-200")}>{eyebrow}</span>}
      <h2 className={cn("mt-4 text-3xl font-bold sm:text-4xl lg:text-[2.75rem] lg:leading-tight", light && "text-white")}>
        {title}
      </h2>
      {text && <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", light ? "text-ocean-100" : "text-slate-600")}>{text}</p>}
    </Reveal>
  );
}
