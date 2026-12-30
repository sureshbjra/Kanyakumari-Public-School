import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden surface-royal pt-28 text-white">
      <div className="container-x relative">
        <p className="eyebrow text-sunrise-300">Page not found</p>
        <h1 className="mt-6 max-w-2xl text-[2.6rem] leading-[1.08] font-normal text-white sm:text-[3.6rem]">
          This page has <span className="text-sunrise-300 italic">moved on.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg text-white/70">The link may be old or mistyped. The home page has everything you need.</p>
        <Link href="/" className="mt-10 inline-flex h-12 items-center rounded-full bg-sunrise-400 px-7 text-[15px] font-medium text-ocean-950 transition-colors hover:bg-sunrise-300">
          Back to home
        </Link>
      </div>
    </section>
  );
}
