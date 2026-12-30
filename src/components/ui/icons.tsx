export function FacebookIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1 0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}

/**
 * Heritage heraldic school crest for Kanyakumari Public School (Est. 1980).
 * Precision vector gold-and-navy medallion featuring symmetrical laurel branches,
 * a classic shield, golden sunburst over Kanyakumari's three seas, and an open
 * book of knowledge crowned by the lamp of learning.
 */
export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Kanyakumari Public School crest">
      <defs>
        <linearGradient id="kps-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2bd" />
          <stop offset="36%" stopColor="#f2c44e" />
          <stop offset="72%" stopColor="#cf9723" />
          <stop offset="100%" stopColor="#8f620c" />
        </linearGradient>
        <linearGradient id="kps-gold-soft" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe799" />
          <stop offset="100%" stopColor="#d9a12b" />
        </linearGradient>
        <radialGradient id="kps-navy" cx="50%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#1b3e8a" />
          <stop offset="55%" stopColor="#0d2152" />
          <stop offset="100%" stopColor="#061029" />
        </radialGradient>
        <linearGradient id="kps-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#143273" />
          <stop offset="60%" stopColor="#0b1d47" />
          <stop offset="100%" stopColor="#07122e" />
        </linearGradient>
        <linearGradient id="kps-sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff6d0" />
          <stop offset="65%" stopColor="#ffca3a" />
          <stop offset="100%" stopColor="#e59a18" />
        </linearGradient>
        <clipPath id="kps-shield-clip">
          <path d="M32 14 L46.5 18.6 V31.8 C46.5 41.2 40.2 48.2 32 51.2 C23.8 48.2 17.5 41.2 17.5 31.8 V18.6 Z" />
        </clipPath>
      </defs>

      {/* Outer medallion ring */}
      <circle cx="32" cy="32" r="30.5" fill="url(#kps-navy)" stroke="url(#kps-gold)" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="27" fill="none" stroke="url(#kps-gold)" strokeWidth="0.7" strokeOpacity="0.6" />

      {/* Symmetrical golden laurel leaves framing the shield */}
      <g fill="url(#kps-gold-soft)" opacity="0.92">
        {/* Left branch */}
        <ellipse cx="11.5" cy="31" rx="3.4" ry="1.45" transform="rotate(-62 11.5 31)" />
        <ellipse cx="12.2" cy="36.8" rx="3.4" ry="1.45" transform="rotate(-48 12.2 36.8)" />
        <ellipse cx="14.5" cy="42.2" rx="3.3" ry="1.4" transform="rotate(-34 14.5 42.2)" />
        <ellipse cx="18.2" cy="46.8" rx="3.2" ry="1.35" transform="rotate(-20 18.2 46.8)" />
        <ellipse cx="22.8" cy="50.4" rx="3" ry="1.3" transform="rotate(-8 22.8 50.4)" />
        <ellipse cx="12.5" cy="25.2" rx="3.2" ry="1.35" transform="rotate(-74 12.5 25.2)" />
        {/* Right branch */}
        <ellipse cx="52.5" cy="31" rx="3.4" ry="1.45" transform="rotate(62 52.5 31)" />
        <ellipse cx="51.8" cy="36.8" rx="3.4" ry="1.45" transform="rotate(48 51.8 36.8)" />
        <ellipse cx="49.5" cy="42.2" rx="3.3" ry="1.4" transform="rotate(34 49.5 42.2)" />
        <ellipse cx="45.8" cy="46.8" rx="3.2" ry="1.35" transform="rotate(20 45.8 46.8)" />
        <ellipse cx="41.2" cy="50.4" rx="3" ry="1.3" transform="rotate(8 41.2 50.4)" />
        <ellipse cx="51.5" cy="25.2" rx="3.2" ry="1.35" transform="rotate(74 51.5 25.2)" />
      </g>

      {/* Top center heritage star */}
      <path
        d="M32 7.2 L33.15 9.8 L36 10.05 L33.85 11.9 L34.5 14.65 L32 13.15 L29.5 14.65 L30.15 11.9 L28 10.05 L30.85 9.8 Z"
        fill="url(#kps-gold)"
      />

      {/* Central heraldic shield */}
      <path
        d="M32 14 L46.5 18.6 V31.8 C46.5 41.2 40.2 48.2 32 51.2 C23.8 48.2 17.5 41.2 17.5 31.8 V18.6 Z"
        fill="url(#kps-shield)"
        stroke="url(#kps-gold)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      {/* Interior clipped artwork */}
      <g clipPath="url(#kps-shield-clip)">
        {/* Subtle sunburst rays */}
        <g stroke="url(#kps-gold-soft)" strokeWidth="1" strokeLinecap="round" opacity="0.72">
          <line x1="32" y1="30" x2="32" y2="17" />
          <line x1="32" y1="30" x2="24" y2="19.5" />
          <line x1="32" y1="30" x2="40" y2="19.5" />
          <line x1="32" y1="30" x2="19.5" y2="25" />
          <line x1="32" y1="30" x2="44.5" y2="25" />
        </g>

        {/* Golden rising sun */}
        <circle cx="32" cy="30.5" r="7.2" fill="url(#kps-sun)" />

        {/* Horizontal gold band separating sky and three seas */}
        <rect x="16" y="33.5" width="32" height="19" fill="#091a42" />

        {/* Three seas waves */}
        <path
          d="M16 35.5 Q20 32.5 24 35.5 T32 35.5 T40 35.5 T48 35.5"
          fill="none"
          stroke="#f8d87b"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M16 39.2 Q20 36.4 24 39.2 T32 39.2 T40 39.2 T48 39.2"
          fill="none"
          stroke="#8fb2f2"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.9"
        />
        <path
          d="M16 42.8 Q20 40.2 24 42.8 T32 42.8 T40 42.8 T48 42.8"
          fill="none"
          stroke="#4f7ee0"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.8"
        />

        {/* Classic open book of knowledge */}
        <path
          d="M22.5 20.6 C25.8 19.6 29.2 19.7 32 21.4 C34.8 19.7 38.2 19.6 41.5 20.6 V26.8 C38.2 25.8 34.8 25.9 32 27.6 C29.2 25.9 25.8 25.8 22.5 26.8 Z"
          fill="#fffdf5"
          stroke="url(#kps-gold)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <line x1="32" y1="21.4" x2="32" y2="27.6" stroke="#c89524" strokeWidth="0.85" />
        {/* Delicate book page lines */}
        <g stroke="#9db2d8" strokeWidth="0.55" strokeLinecap="round" opacity="0.85">
          <line x1="24.4" y1="22.3" x2="29.8" y2="22.6" />
          <line x1="24.4" y1="24.1" x2="29.8" y2="24.4" />
          <line x1="39.6" y1="22.3" x2="34.2" y2="22.6" />
          <line x1="39.6" y1="24.1" x2="34.2" y2="24.4" />
        </g>

        {/* Bottom gold chevron accent */}
        <path d="M25.5 46.2 L32 49 L38.5 46.2" fill="none" stroke="url(#kps-gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* Crisp inner shield highlight */}
      <path
        d="M32 15.6 L45 19.8 V31.6 C45 40 39.2 46.4 32 49.3 C24.8 46.4 19 40 19 31.6 V19.8 Z"
        fill="none"
        stroke="#fff3c4"
        strokeWidth="0.45"
        strokeOpacity="0.4"
      />
    </svg>
  );
}
