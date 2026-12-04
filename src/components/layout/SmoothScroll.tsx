"use client";

import { useCallback, useEffect, useRef } from "react";
import { ReactLenis, type LenisRef } from "lenis/react";
import { frame, cancelFrame } from "motion/react";

import "lenis/dist/lenis.css";

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

  const update = useCallback(({ timestamp }: { timestamp: number }) => {
    lenisRef.current?.lenis?.raf(timestamp);
  }, []);

  useEffect(() => {
    frame.setup(update, true);

    return () => {
      cancelFrame(update);
    };
  }, [update]);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.08,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
