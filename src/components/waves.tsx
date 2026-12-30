export function Waves({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M0 40c120 26 240 26 360 0s240-26 360 0 240 26 360 0 240-26 360 0v40H0z"
        opacity=".5"
      />
      <path fill="currentColor" d="M0 52c160 20 320 20 480 0s320-20 480 0 320 20 480 0v28H0z" />
    </svg>
  );
}
