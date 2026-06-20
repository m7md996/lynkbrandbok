import { Bell, MapPin, Navigation } from "lucide-react";
import { LynkMark, LynkLogo } from "./LynkLogo";

/* ------------------------------------------------------------------ */
/* Courier delivery T-shirt — front & back, real logo, isolated       */
/* ------------------------------------------------------------------ */

function TeeShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path
        d="M44 16 C50 25 70 25 76 16 L94 23 L112 47 L95 62 L86 51 L86 108 L34 108 L34 51 L25 62 L8 47 L26 23 Z"
        fill="#161616"
        stroke="#2B2B2B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* collar */}
      <path d="M44 16 C50 25 70 25 76 16" fill="none" stroke="#2B2B2B" strokeWidth="2.5" />
      {/* reflective lime sleeve bands */}
      <path d="M19 41 L33 31" stroke="#C6F542" strokeWidth="3" strokeLinecap="round" />
      <path d="M101 41 L87 31" stroke="#C6F542" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function CourierTee({
  variant,
  showLabel = true,
}: {
  variant: "front" | "back";
  showLabel?: boolean;
}) {
  return (
    <div className="relative aspect-square w-full">
      <TeeShape className="absolute inset-0 h-full w-full" />
      {variant === "front" ? (
        <div className="absolute left-1/2 top-[40%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5">
          <LynkMark className="h-9 w-9 text-lime" />
          <span className="font-display text-[11px] font-bold tracking-tight">LYNK</span>
        </div>
      ) : (
        <div className="absolute left-1/2 top-[46%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <span className="font-display text-3xl font-bold leading-none text-lime">LYNK</span>
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.4em] text-muted-foreground">
            Delivery
          </span>
        </div>
      )}
      {showLabel && (
        <span className="absolute bottom-2 left-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {variant === "front" ? "Front" : "Back"}
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Delivery van — side view, real logo, isolated                      */
/* ------------------------------------------------------------------ */

export function DeliveryVan() {
  return (
    <div className="relative aspect-[2/1] w-full">
      <svg viewBox="0 0 240 130" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* body */}
        <rect
          x="14"
          y="28"
          width="212"
          height="64"
          rx="12"
          fill="#161616"
          stroke="#2B2B2B"
          strokeWidth="1.5"
        />
        {/* cab nose */}
        <path d="M226 40 L226 92 L196 92 L196 38 Z" fill="#1C1C1C" />
        {/* windshield */}
        <path d="M198 40 L222 44 L222 60 L198 60 Z" fill="#2B2B2B" />
        {/* headlight */}
        <rect x="223" y="74" width="4" height="8" rx="2" fill="#C6F542" />
        {/* reflective rear stripe */}
        <rect x="18" y="78" width="150" height="6" rx="3" fill="#C6F542" opacity="0.85" />
        {/* wheels */}
        <circle cx="66" cy="92" r="16" fill="#0A0A0A" stroke="#2B2B2B" strokeWidth="2" />
        <circle cx="66" cy="92" r="6" fill="#C6F542" />
        <circle cx="178" cy="92" r="16" fill="#0A0A0A" stroke="#2B2B2B" strokeWidth="2" />
        <circle cx="178" cy="92" r="6" fill="#C6F542" />
      </svg>
      {/* real logo on the side panel */}
      <div className="absolute left-[14%] top-[44%] flex -translate-y-1/2 items-center gap-2">
        <LynkMark className="h-10 w-10 text-lime" />
        <span className="font-display text-2xl font-bold tracking-tight">LYNK</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* App phone mockup — real logo + live tracking UI, isolated          */
/* ------------------------------------------------------------------ */

export function AppPhone() {
  return (
    <div className="mx-auto w-full max-w-[260px]">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[2.4rem] border-[6px] border-graphite bg-background shadow-2xl">
        {/* notch */}
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-graphite" />

        {/* top bar */}
        <div className="flex items-center justify-between px-4 pb-3 pt-8">
          <LynkLogo markClassName="h-5 w-5" showR={false} className="text-sm" />
          <Bell className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* map */}
        <div className="grid-bg relative mx-3 h-[44%] overflow-hidden rounded-2xl border border-border bg-surface">
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
            <path
              d="M30 160 C70 120 90 150 120 90 S170 60 175 40"
              fill="none"
              stroke="#C6F542"
              strokeWidth="3"
              strokeDasharray="2 6"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute left-[12%] top-[78%] flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-background">
            <Navigation className="h-3 w-3" />
          </div>
          <div className="absolute left-[86%] top-[18%] flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime bg-background text-lime">
            <MapPin className="h-3 w-3" />
          </div>
        </div>

        {/* tracking card */}
        <div className="mx-3 mt-3 rounded-2xl border border-border bg-surface p-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime/15">
              <LynkMark className="h-4 w-4 text-lime" />
            </div>
            <div className="flex-1">
              <p className="font-mono text-[9px] text-muted-foreground">#LYNK-48213</p>
              <p className="text-xs font-bold">On the way</p>
            </div>
            <span className="font-mono text-[10px] text-lime">12 min</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-graphite">
            <div className="h-full w-2/3 rounded-full bg-lime" />
          </div>
          <p className="mt-2 font-mono text-[9px] uppercase tracking-widest text-lime">
            In transit
          </p>
        </div>
      </div>
    </div>
  );
}
