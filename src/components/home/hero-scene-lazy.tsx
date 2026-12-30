"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

/** Loads the 3D scene only on large screens, so phones never download it. */
export function HeroSceneLazy() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setShow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return <div className="aspect-[4/5] w-full">{show && <HeroScene />}</div>;
}
