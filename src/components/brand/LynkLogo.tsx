import { cn } from "@/lib/utils";
import { motion } from "motion/react";


/**
 * LYNK logomark — alternating chain links (vertical + horizontal capsule)
 * interlocked and thrust forward into a delivery arrowhead.
 * Unmistakably a chain ("link") + forward motion ("delivery").
 * Pure SVG: scales crisply, recolors via currentColor, optional neon glow.
 */
export function LynkMark({ className, glow = false }: { className?: string; glow?: boolean }) {
  const gid = glow ? "lynk-glow-filter" : undefined;
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true" role="img">
      {glow && (
        <defs>
          <filter id={gid} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feColorMatrix
              type="matrix"
              values="
                1 0 0 0 0
                0 1 0 0 0
                0 0 1 0 0
                0 0 0 0.45 0
              "
            />
          </filter>
        </defs>
      )}

      {/* Blurred background glow layer */}
      {glow && (
        <g
          filter={`url(#${gid})`}
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.45"
        >
          <path d="M15 15 L32 34" />
          <path d="M32 34 L51 13" />
          <path d="M51 13 L41 13 M51 13 L51 23" />
          <path d="M32 34 L32 51" />
        </g>
      )}

      {/* Sharp foreground vector layer */}
      <g
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M15 15 L32 34" />
        <path d="M32 34 L51 13" />
        <path d="M51 13 L41 13 M51 13 L51 23" />
        <path d="M32 34 L32 51" />
      </g>
      <circle cx="32" cy="34" r="5.5" fill="currentColor" />
    </svg>
  );
}

/**
 * App-icon style badge — the mark knocked out of a rounded lime tile.
 * Use for app icons, favicons, and hero/mockup moments.
 */
export function LynkBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-[28%] bg-lime text-background",
        className,
      )}
    >
      <LynkMark className="h-[62%] w-[62%]" />
    </div>
  );
}

export function LynkLogo({
  className,
  markClassName,
  showR = true,
  glow = false,
}: {
  className?: string;
  markClassName?: string;
  showR?: boolean;
  glow?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LynkMark className={cn("h-7 w-7 text-lime", markClassName)} glow={glow} />
      <span className="font-display text-2xl font-bold tracking-tight">
        LYNK
        {showR && <span className="text-lime align-super text-[0.55em]">®</span>}
      </span>
    </div>
  );
}

/**
 * LYNK loading icon — the routing-node mark drawn live: the two routes
 * trace in from the corners, the delivery arrow snaps forward, and the
 * hub pulses as a neon beacon. Built entirely from the logo geometry.
 */
export function LynkLoader({
  className,
  glow = true,
}: {
  className?: string;
  glow?: boolean;
}) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    show: (i: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: {
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1] as const,
          delay: i * 0.18,
          repeat: Infinity,
          repeatDelay: 1.1,
          repeatType: "reverse" as const,
        },
        opacity: { duration: 0.2, delay: i * 0.18 },
      },
    }),
  };
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn("text-lime", className)}
      role="img"
      aria-label="Loading"
    >
      {glow && (
        <defs>
          <filter id="lynk-loader-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g
        filter={glow ? "url(#lynk-loader-glow)" : undefined}
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <motion.path d="M15 15 L32 34" variants={draw} initial="hidden" animate="show" custom={0} />
        <motion.path d="M32 34 L32 51" variants={draw} initial="hidden" animate="show" custom={1} />
        <motion.path d="M32 34 L51 13" variants={draw} initial="hidden" animate="show" custom={2} />
        <motion.path d="M51 13 L41 13 M51 13 L51 23" variants={draw} initial="hidden" animate="show" custom={3} />
      </g>
      <motion.circle
        cx="32"
        cy="34"
        r="5.5"
        fill="currentColor"
        filter={glow ? "url(#lynk-loader-glow)" : undefined}
        animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 34px" }}
      />
    </svg>
  );
}

/** Compact inline spinner: an orbiting lime node circling the static mark. */
export function LynkSpinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative inline-flex", className)}>
      <svg viewBox="0 0 64 64" className="h-full w-full text-foreground/30" fill="none">
        <g stroke="currentColor" strokeWidth="6" strokeLinecap="round" stroke-linejoin="round">
          <path d="M15 15 L32 34" />
          <path d="M32 34 L32 51" />
          <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23" />
        </g>
        <circle cx="32" cy="34" r="5" fill="currentColor" />
      </svg>
      <motion.svg
        viewBox="0 0 64 64"
        className="absolute inset-0 h-full w-full text-lime"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
      >
        <circle cx="32" cy="8" r="4.5" fill="currentColor" />
      </motion.svg>
    </div>
  );
}
