"use client";

import { motion, useScroll, useTransform } from "motion/react";

export default function Background({
  children,
}: {
  children: React.ReactNode;
}) {
  const { scrollY } = useScroll();

  // Move the background at a slower speed than the page.
  const backgroundPositionY = useTransform(
    scrollY,
    (value) => `${-value * 0.3}px`,
  );

  return (
    <div className="relative isolate min-h-screen w-full bg-background">
      {/* Fixed Parallax Background */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage: "url('/images/transparent.png')",
          backgroundSize: "100% auto",
          backgroundPositionX: "center",
          backgroundPositionY,
          backgroundRepeat: "repeat-y",
        }}
      />

      {/* Dark Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-minion-black/60"
      />

      {/* Website Content */}
      <div className="relative z-0 min-h-screen">{children}</div>
    </div>
  );
}
