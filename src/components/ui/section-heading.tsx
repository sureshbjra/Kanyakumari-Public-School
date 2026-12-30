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
      {eyebrow && (
        <p className={cn("eyebrow", center && "justify-center", light ? "text-sunrise-300" : "text-sunrise-600")}>{eyebrow}</p>
      )}
      <h2
        className={cn(
          "mt-4 text-[1.9rem] leading-[1.12] font-normal min-[400px]:text-[2.1rem] sm:mt-5 sm:text-[2.6rem] lg:text-[3.1rem]",
          light ? "text-white" : "text-ocean-950",
        )}
      >
        {title}
      </h2>
      {text && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-[17px]", light ? "text-white/70" : "text-slate-600")}>{text}</p>
      )}
    </Reveal>
  );
}
