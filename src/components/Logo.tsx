"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

const still = "/images/hoeger-sechseck.png";
const animation = "/images/hoeger-sechseck.gif";

export default function Logo({ home = "/", en = false }: { home?: string; en?: boolean }) {
  const [paused, setPaused] = useState(false);
  const control = paused
    ? (en ? "Play logo animation" : "Logoanimation starten")
    : (en ? "Stop logo animation" : "Logoanimation anhalten");
  const Icon = paused ? Play : Pause;

  return (
    <div className="brand identity group relative flex items-center">
      <Link href={home} className="flex items-center gap-3">
        <picture className="block h-10 w-10 shrink-0">
          <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
          <Image src={paused ? still : animation} width={40} height={40}
            unoptimized loading="eager" className="rounded-full" alt="" />
        </picture>
        <div lang="de" className="flex flex-col">
          <div className="flex items-baseline gap-1 text-xl leading-tight tracking-tight">
            <span className="font-light text-neutral-700 dark:font-normal dark:text-white">Michael</span>
            <span className="font-extrabold text-gradient-brand">Höger</span>
          </div>
          <div className="text-[9px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
            IT-Beratung &amp; Webdesign
          </div>
        </div>
        <span className="sr-only">{en ? "Home" : "Startseite"}</span>
      </Link>
      <button
        type="button" title={control} aria-label={control}
        onClick={() => setPaused(!paused)}
        className="absolute left-6 -bottom-2 grid size-8 cursor-pointer place-items-center rounded-full motion-reduce:hidden [@media(hover:hover)]:opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
      >
        <span className="grid size-4 place-items-center rounded-full bg-slate-950 text-white ring-1 ring-white">
          <Icon aria-hidden="true" size={10} fill="currentColor" />
        </span>
      </button>
    </div>
  );
}
