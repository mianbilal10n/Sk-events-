import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function JaliPattern({
  className = "",
  opacity = 0.045,
}: {
  className?: string;
  opacity?: number;
}) {
  const patternId = React.useId();
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="72"
          height="72"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M36 4 L68 36 L36 68 L4 36 Z M36 16 L56 36 L36 56 L16 36 Z"
            fill="none"
            stroke="#E3C98F"
            strokeWidth="0.9"
          />
          <circle
            cx="36"
            cy="36"
            r="6"
            fill="none"
            stroke="#E3C98F"
            strokeWidth="0.8"
          />
          <path
            d="M0 36 H16 M56 36 H72 M36 0 V16 M36 56 V72"
            stroke="#E3C98F"
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function MughalDivider({
  tone = "dark",
}: {
  tone?: "dark" | "light";
}) {
  const stroke = tone === "dark" ? "rgba(227,201,143,0.42)" : "rgba(90,20,40,0.28)";
  const line = tone === "dark" ? "bg-[#E3C98F]/25" : "bg-[#5A1428]/20";

  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[1360px] items-center justify-center gap-4 px-6"
    >
      <div className={`h-px flex-1 ${line}`} />
      <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
        <path
          d="M2 19 C9 19 14 13 23 3 C32 13 37 19 44 19"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M17 19 L23 11 L29 19 L23 21 Z"
          stroke={stroke}
          strokeWidth="0.9"
        />
      </svg>
      <div className={`h-px flex-1 ${line}`} />
    </div>
  );
}

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = "",
  lazy = true,
  fallbackTitle = "SK Events",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#231017] via-[#0E0B0D] to-[#3B0C1A] p-6 text-center ${className}`}
      >
        <span className="font-display text-lg tracking-wider text-[#E3C98F]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={lazy ? "lazy" : "eager"}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface MagneticAnchorProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
  strength?: number;
}

export function MagneticAnchor({
  children,
  className = "",
  strength = 0.18,
  ...rest
}: MagneticAnchorProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 20, mass: 0.4 }}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.a>
  );
}
