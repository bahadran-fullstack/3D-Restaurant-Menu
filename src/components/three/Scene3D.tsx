"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Image from "next/image";
import type { BurgerCanvasProps } from "./BurgerCanvas";

/**
 * Lazy, device-aware wrapper around the 3D canvas:
 * - mounts only when scrolled into view (lazy 3D)
 * - pauses the render loop when out of view
 * - on weak devices / reduced-motion shows a poster + manual activation
 */
const BurgerCanvas = dynamic(() => import("./BurgerCanvas"), { ssr: false });

export interface Scene3DProps extends Omit<BurgerCanvasProps, "inView" | "className"> {
  poster?: string;
  posterAlt?: string;
  className?: string;
  canvasClassName?: string;
}

function detectWeakDevice(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = window.navigator.hardwareConcurrency ?? 8;
    const small = window.matchMedia("(max-width: 640px)").matches;
    return reduced || (cores <= 4 && small);
  } catch {
    return false;
  }
}

export default function Scene3D({
  poster,
  posterAlt = "پیش‌نمایش برگر",
  className,
  canvasClassName = "h-full w-full",
  ...canvasProps
}: Scene3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "320px 0px 320px 0px" });
  const [mounted, setMounted] = useState(false);
  const [forced, setForced] = useState(false);
  const [weak, setWeak] = useState(false);

  useEffect(() => {
    setWeak(detectWeakDevice());
  }, []);

  useEffect(() => {
    if (inView) setMounted(true);
  }, [inView]);

  const gated = weak && !forced;

  return (
    <div ref={ref} className={className}>
      {mounted && !gated ? (
        <BurgerCanvas inView={inView} className={canvasClassName} {...canvasProps} />
      ) : (
        <div className="relative h-full w-full">
          {poster && (
            <Image
              src={poster}
              alt={posterAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority={false}
            />
          )}
          {gated && (
            <div className="absolute inset-0 grid place-items-center bg-paper/75 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setForced(true)}
                className="btn-primary"
              >
                فعال‌سازی تجربهٔ سه‌بعدی
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
