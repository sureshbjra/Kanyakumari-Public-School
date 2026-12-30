"use client";

import * as React from "react";
import { Photo } from "../ui/photo";
import HeroScene from "./hero-scene";

/**
 * Keeps the server-rendered photo visible immediately on mobile and slow
 * networks, while hydrating the unified interactive 3D stage seamlessly on
 * tablet and desktop screens.
 */
export function HeroSceneLazy() {
  const [interactive, setInteractive] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setInteractive(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (interactive) {
    return <HeroScene />;
  }

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-[#f6dfa9]">
      <div className="parallax-hero absolute inset-x-0 -top-[10%] bottom-0">
        <Photo
          name="kanyakumari-sunrise"
          priority
          sizes="100vw"
          className="hero-zoom size-full object-[54%_42%]"
        />
      </div>
    </div>
  );
}
