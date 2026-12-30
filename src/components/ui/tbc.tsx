import { showTbc } from "@/data/school";
import { cn } from "@/lib/utils";

/** Small amber dot that marks details still to be confirmed with the school. */
export function Tbc({ show = false, className }: { show?: boolean; className?: string }) {
  if (!show || !showTbc) return null;
  return (
    <span
      title="To confirm with the school"
      role="img"
      aria-label="To confirm with the school"
      className={cn(
        "ml-1 inline-block size-2 shrink-0 translate-y-[-0.35em] rounded-full bg-sunrise-400 ring-2 ring-sunrise-100",
        className,
      )}
    />
  );
}
