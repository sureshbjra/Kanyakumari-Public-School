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

/** School crest: a book, rising sun and three waves for Kanyakumari's three seas. */
export function Crest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="crest-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6c886" />
          <stop offset="1" stopColor="#b98d3e" />
        </linearGradient>
        <linearGradient id="crest-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#26395c" />
          <stop offset="1" stopColor="#0b1528" />
        </linearGradient>
      </defs>
      <path d="M24 3 42 9v14c0 11-8 19-18 22C14 42 6 34 6 23V9l18-6Z" fill="url(#crest-sea)" stroke="#cda55a" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="8" fill="url(#crest-sky)" />
      <path d="M10 27c3-2 5-2 7 0s4 2 7 0 5-2 7 0 4 2 7 0" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M11 32c3-2 5-2 7 0s4 2 6 0 4-2 6 0 4 2 7 0" stroke="#c8d2e3" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M14 37c3-1.6 5-1.6 6.5 0s3.5 1.6 5 0 3.5-1.6 5 0 3 1.6 4 0" stroke="#9daec9" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M17 13.5c2.5-1 5-1 7 .5 2-1.5 4.5-1.5 7-.5v4c-2.5-1-5-1-7 .5-2-1.5-4.5-1.5-7-.5v-4Z" fill="#fff" />
    </svg>
  );
}
