import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import {
  Check,
  Copy,
  X,
  Package,
  Truck,
  MapPin,
  Clock,
  Box,
  Navigation,
  Bell,
  CreditCard,
  QrCode,
  Bike,
  Route,
  ShieldCheck,
  Info,
  Sliders,
  Grid3X3,
  Maximize2,
} from "lucide-react";
import { Reveal, SectionShell, Card } from "./primitives";
import { LynkMark, LynkLogo, LynkLoader, LynkSpinner } from "./LynkLogo";
import { cn, copyToClipboard } from "@/lib/utils";

const LOGOMARK_SVG = `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#C6F542" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M15 15 L32 34" /><path d="M32 34 L51 13" /><path d="M51 13 L41 13 M51 13 L51 23" /><path d="M32 34 L32 51" /></g><circle cx="32" cy="34" r="5.5" fill="#C6F542" /></svg>`;

const PRIMARY_LOCKUP_SVG = `<svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#C6F542" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M15 15 L32 34" /><path d="M32 34 L51 13" /><path d="M51 13 L41 13 M51 13 L51 23" /><path d="M32 34 L32 51" /></g><circle cx="32" cy="34" r="5.5" fill="#C6F542" /><text x="74" y="42" font-family="'Space Grotesk', 'Arial', sans-serif" font-size="26" font-weight="900" letter-spacing="-1" fill="#F7F7F7">LYNK<tspan fill="#C6F542" font-size="16" dy="-10">®</tspan></text></svg>`;

const INVERTED_LOCKUP_SVG = `<svg viewBox="0 0 180 64" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#0A0A0A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M15 15 L32 34" /><path d="M32 34 L51 13" /><path d="M51 13 L41 13 M51 13 L51 23" /><path d="M32 34 L32 51" /></g><circle cx="32" cy="34" r="5.5" fill="#0A0A0A" /><text x="74" y="42" font-family="'Space Grotesk', 'Arial', sans-serif" font-size="26" font-weight="900" letter-spacing="-1" fill="#0A0A0A">LYNK<tspan fill="#0A0A0A" font-size="16" dy="-10">®</tspan></text></svg>`;

/* ---------------- Logo System ---------------- */

export function LogoSystem() {
  const copySvg = (svgText: string, name: string) => {
    copyToClipboard(svgText);
    toast.success(`${name} SVG vector markup copied!`);
  };

  const [sandboxBg, setSandboxBg] = useState<"black" | "white" | "lime">("black");
  const [sandboxVariant, setSandboxVariant] = useState<"horizontal" | "vertical" | "mark">(
    "horizontal",
  );
  const [showGrid, setShowGrid] = useState(false);
  const [logoSize, setLogoSize] = useState(180);

  return (
    <SectionShell
      id="logo"
      num="05"
      eyebrow="Logo System"
      title={
        <>
          One mark. <span className="text-lime">Endless</span> motion.
        </>
      }
      intro="The LYNK mark is two interlocking links — connection and forward motion in a single glyph. Use it with confidence and never redraw it."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal>
          <Card className="flex aspect-[4/3] items-center justify-center bg-background group">
            <button
              onClick={() => copySvg(LOGOMARK_SVG, "Logomark")}
              className="absolute right-3 top-3 p-1.5 rounded-lg border border-border bg-surface text-muted-foreground hover:text-lime hover:border-lime/40 opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Copy SVG code"
            >
              <Copy className="h-4 w-4" />
            </button>
            <LynkMark className="h-24 w-24 text-lime" glow />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Logomark
            </span>
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="relative flex aspect-[4/3] items-center justify-center bg-background group">
            <button
              onClick={() => copySvg(PRIMARY_LOCKUP_SVG, "Primary Lockup")}
              className="absolute right-3 top-3 p-1.5 rounded-lg border border-border bg-surface text-muted-foreground hover:text-lime hover:border-lime/40 opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Copy SVG code"
            >
              <Copy className="h-4 w-4" />
            </button>
            <LynkLogo markClassName="h-10 w-10" />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Primary lockup
            </span>
          </Card>
        </Reveal>
        <Reveal delay={0.16}>
          <Card className="relative flex aspect-[4/3] items-center justify-center bg-lime group">
            <button
              onClick={() => copySvg(INVERTED_LOCKUP_SVG, "Inverted Lockup")}
              className="absolute right-3 top-3 p-1.5 rounded-lg border border-border bg-surface text-muted-foreground hover:text-background hover:border-background/40 opacity-0 group-hover:opacity-100 transition-opacity z-10"
              title="Copy SVG code"
            >
              <Copy className="h-4 w-4" />
            </button>
            <LynkLogo markClassName="h-10 w-10 text-background" className="text-background" />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-background/70">
              Inverted / on lime
            </span>
          </Card>
        </Reveal>
      </div>

      {/* Clear space + do / don't */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full">
            <h4 className="font-display text-lg font-bold">Clear space & sizing</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              Keep clear space equal to the height of the link on all sides. Minimum digital size is
              24px for the mark, 96px for the full lockup.
            </p>
            <div className="mt-6 flex items-center justify-center rounded-xl border border-dashed border-lime/40 bg-background p-10">
              <LynkMark className="h-16 w-16 text-lime" />
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="grid h-full gap-4 sm:grid-cols-2">
            <div className="flex flex-col rounded-2xl border border-lime/30 bg-surface p-5">
              <div className="flex items-center gap-2 text-lime">
                <Check className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Do</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Use lime on black</li>
                <li>Keep proportions locked</li>
                <li>Give it room to breathe</li>
              </ul>
            </div>
            <div className="flex flex-col rounded-2xl border border-destructive/30 bg-surface p-5">
              <div className="flex items-center gap-2 text-destructive">
                <X className="h-4 w-4" />
                <span className="font-mono text-xs uppercase tracking-widest">Don't</span>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Stretch or rotate it</li>
                <li>Add shadows or gradients</li>
                <li>Recolor outside the palette</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Logo Sandbox */}
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h4 className="font-display text-lg font-bold">Interactive Logo Sandbox</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Test the LYNK logo in real-time under different background contrasts, scales, and
            layouts.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            {/* Logo Viewer Canvas */}
            <div
              className={cn(
                "relative flex aspect-[16/10] items-center justify-center rounded-xl border border-border p-8 transition-colors duration-300 overflow-hidden",
                sandboxBg === "black"
                  ? "bg-[#0A0A0A] grid-bg"
                  : sandboxBg === "white"
                    ? "bg-[#F7F7F7]"
                    : "bg-lime",
              )}
            >
              {/* Guidelines Grid */}
              {showGrid && (
                <div className="absolute inset-0 pointer-events-none">
                  {/* Safe zone boundary */}
                  <div className="absolute inset-10 border border-dashed border-lime/30" />
                  {/* Cross-hairs */}
                  <div className="absolute top-1/2 left-0 right-0 border-t border-dotted border-lime/40" />
                  {/* Vertical center */}
                  <div className="absolute left-1/2 top-0 bottom-0 border-l border-dotted border-lime/40" />
                  <span className="absolute top-6 left-12 font-mono text-[8px] uppercase tracking-widest text-lime/80 font-bold bg-background/80 px-1 rounded">
                    Safe zone: 1X Link Height
                  </span>
                </div>
              )}

              {/* Logo display container */}
              <div
                style={{ width: `${logoSize}px` }}
                className="flex items-center justify-center transition-all duration-200"
              >
                {sandboxVariant === "horizontal" && (
                  <LynkLogo
                    markClassName={cn(
                      sandboxBg === "white" || sandboxBg === "lime"
                        ? "text-[#0A0A0A]"
                        : "text-lime",
                    )}
                    className={cn(
                      sandboxBg === "white" || sandboxBg === "lime"
                        ? "text-[#0A0A0A]"
                        : "text-foreground",
                    )}
                    showR={true}
                  />
                )}
                {sandboxVariant === "vertical" && (
                  <div className="flex flex-col items-center gap-3">
                    <LynkMark
                      className={cn(
                        "h-16 w-16",
                        sandboxBg === "white" || sandboxBg === "lime"
                          ? "text-[#0A0A0A]"
                          : "text-lime",
                      )}
                    />
                    <span
                      className={cn(
                        "font-display text-2xl font-bold tracking-tight",
                        sandboxBg === "white" || sandboxBg === "lime"
                          ? "text-[#0A0A0A]"
                          : "text-foreground",
                      )}
                    >
                      LYNK
                      <span
                        className={cn(
                          "align-super text-[0.55em] ml-0.5",
                          sandboxBg === "white" || sandboxBg === "lime"
                            ? "text-[#0A0A0A]"
                            : "text-lime",
                        )}
                      >
                        ®
                      </span>
                    </span>
                  </div>
                )}
                {sandboxVariant === "mark" && (
                  <LynkMark
                    className={cn(
                      "h-20 w-20",
                      sandboxBg === "white" || sandboxBg === "lime"
                        ? "text-[#0A0A0A]"
                        : "text-lime",
                    )}
                  />
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col gap-4 justify-center">
              {/* Background Control */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Background Color
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "black", label: "Void Black" },
                      { id: "white", label: "Paper White" },
                      { id: "lime", label: "Lynk Lime" },
                    ] as const
                  ).map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setSandboxBg(b.id)}
                      className={cn(
                        "flex-1 border px-3 py-2 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        sandboxBg === b.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Variant Selector */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Logo Layout
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "horizontal", label: "Horizontal" },
                      { id: "vertical", label: "Stacked" },
                      { id: "mark", label: "Mark Only" },
                    ] as const
                  ).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSandboxVariant(v.id)}
                      className={cn(
                        "flex-1 border px-3 py-2 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        sandboxVariant === v.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid Toggle */}
              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="flex flex-col">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Safe Zone guidelines
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    Display 1X link spacing grid
                  </span>
                </div>
                <button
                  onClick={() => setShowGrid(!showGrid)}
                  className={cn(
                    "border px-4 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                    showGrid
                      ? "bg-lime text-background border-lime"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {showGrid ? "Hide Grid" : "Show Grid"}
                </button>
              </div>

              {/* Sizing Slider */}
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex justify-between font-mono text-xs text-muted-foreground">
                  <span className="uppercase tracking-widest">Sizing Scale</span>
                  <span>{logoSize}px</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="280"
                  value={logoSize}
                  onChange={(e) => setLogoSize(Number(e.target.value))}
                  className="w-full h-1 bg-surface-2 rounded-lg appearance-none cursor-pointer accent-lime"
                />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ---------------- Color System ---------------- */

type Swatch = {
  name: string;
  hex: string;
  oklch: string;
  text?: string;
  ring?: boolean;
};

const palette: Swatch[] = [
  {
    name: "Lynk Lime",
    hex: "#C6F542",
    oklch: "oklch(0.91 0.23 125)",
    text: "text-background",
    ring: true,
  },
  { name: "Void Black", hex: "#0A0A0A", oklch: "oklch(0.145 0 0)", text: "text-foreground" },
  { name: "Carbon", hex: "#1C1C1C", oklch: "oklch(0.185 0 0)", text: "text-foreground" },
  { name: "Graphite", hex: "#2B2B2B", oklch: "oklch(0.225 0 0)", text: "text-foreground" },
  { name: "Ash", hex: "#A1A1A1", oklch: "oklch(0.65 0 0)", text: "text-background" },
  { name: "Paper White", hex: "#F7F7F7", oklch: "oklch(0.97 0 0)", text: "text-background" },
];

function SwatchCard({ s, delay }: { s: Swatch; delay: number }) {
  const [copied, setCopied] = useState(false);

  const copyHex = (e: React.MouseEvent) => {
    e.stopPropagation();
    copyToClipboard(s.hex);
    setCopied(true);
    toast.success(`${s.name} HEX code copied: ${s.hex}`);
    setTimeout(() => setCopied(false), 1200);
  };

  const copyOklch = (e: React.MouseEvent) => {
    e.stopPropagation();
    copyToClipboard(s.oklch);
    toast.success(`${s.name} OKLCH code copied: ${s.oklch}`);
  };

  const copyTailwind = (e: React.MouseEvent) => {
    e.stopPropagation();
    const twVar =
      s.name === "Lynk Lime"
        ? "var(--lime)"
        : s.name === "Void Black"
          ? "var(--background)"
          : s.name === "Carbon"
            ? "var(--surface)"
            : s.name === "Graphite"
              ? "var(--surface-2)"
              : s.name === "Ash"
                ? "var(--muted-foreground)"
                : "var(--foreground)";
    copyToClipboard(twVar);
    toast.success(`${s.name} CSS variable copied: ${twVar}`);
  };

  return (
    <Reveal delay={delay}>
      <div
        onClick={copyHex}
        className={`group relative flex aspect-square w-full flex-col justify-end overflow-hidden rounded-2xl border border-border p-4 text-left cursor-pointer ${s.ring ? "glow-ring" : ""}`}
        style={{ backgroundColor: s.hex }}
      >
        <span className={`absolute right-3 top-3 ${s.text}`}>
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-70" />
          )}
        </span>
        <button
          onClick={copyTailwind}
          className={`font-display text-base font-bold ${s.text} hover:underline decoration-1 cursor-copy text-left w-fit relative z-10`}
          title="Click to copy CSS Variable"
        >
          {s.name}
        </button>
        <span className={`font-mono text-xs ${s.text} opacity-70`}>{s.hex}</span>
        <button
          onClick={copyOklch}
          className={`font-mono text-[10px] ${s.text} opacity-50 hover:opacity-100 hover:underline cursor-copy text-left w-fit mt-1 relative z-10`}
          title="Click to copy OKLCH"
        >
          {s.oklch}
        </button>
      </div>
    </Reveal>
  );
}

function getLuminance(hex: string) {
  const cleanHex = hex.replace("#", "");
  const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
  const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
  const b = parseInt(cleanHex.substring(4, 6), 16) / 255;

  const a = [r, g, b].map((v) => {
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });

  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function getContrastRatio(color1: string, color2: string) {
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const brightest = Math.max(l1, l2);
  const darkest = Math.min(l1, l2);
  return (brightest + 0.05) / (darkest + 0.05);
}

export function ColorSystem() {
  const [fgColor, setFgColor] = useState("#C6F542"); // Default: Lynk Lime
  const [bgColor, setBgColor] = useState("#0A0A0A"); // Default: Void Black

  const ratio = getContrastRatio(fgColor, bgColor);
  const aaNormal = ratio >= 4.5;
  const aaaNormal = ratio >= 7;
  const aaLarge = ratio >= 3;
  const aaaLarge = ratio >= 4.5;

  return (
    <SectionShell
      id="color"
      num="06"
      eyebrow="Color System"
      title={
        <>
          Black silence. <span className="text-lime">Lime signal.</span>
        </>
      }
      intro="Black holds the space. Lime is the signal — used sparingly for energy, action and emphasis. Tap any swatch to copy its hex."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {palette.map((s, i) => (
          <SwatchCard key={s.name} s={s} delay={i * 0.05} />
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
          <Card>
            <h4 className="font-display text-lg font-bold">Ratio rule — 70 / 25 / 5</h4>
            <p className="mt-2 text-sm text-muted-foreground">
              70% black surfaces, 25% neutral greys, 5% lime accent. Lime should feel like a spark,
              never a flood.
            </p>
            <div className="mt-5 flex h-10 overflow-hidden rounded-full">
              <div className="w-[70%] bg-background" />
              <div className="w-[25%] bg-graphite" style={{ backgroundColor: "#2B2B2B" }} />
              <div className="w-[5%] bg-lime" />
            </div>
          </Card>
          <Card className="flex flex-col justify-center">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Accessibility
            </span>
            <p className="mt-2 text-sm text-muted-foreground">
              Lime on black passes <span className="text-lime">AAA</span> for large text. Never set
              lime text on white.
            </p>
          </Card>
        </div>
      </Reveal>

      {/* Contrast Checker Sandbox */}
      <Reveal delay={0.15}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h4 className="font-display text-lg font-bold">Contrast & Accessibility Checker</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Pair different brand colors to calculate the WCAG contrast ratio and verify readability.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
            {/* Color Swatch Selectors */}
            <div className="space-y-5">
              {/* Foreground Selection */}
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">
                  Foreground Text
                </span>
                <div className="flex flex-wrap gap-2">
                  {palette.map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setFgColor(swatch.hex)}
                      className={cn(
                        "h-8 w-8 rounded-full border-2 cursor-pointer transition-transform hover:scale-110",
                        fgColor === swatch.hex ? "border-lime scale-110" : "border-transparent",
                      )}
                      style={{ backgroundColor: swatch.hex }}
                      title={swatch.name}
                    />
                  ))}
                </div>
              </div>

              {/* Background Selection */}
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">
                  Background Canvas
                </span>
                <div className="flex flex-wrap gap-2">
                  {palette.map((swatch) => (
                    <button
                      key={swatch.name}
                      onClick={() => setBgColor(swatch.hex)}
                      className={cn(
                        "h-8 w-8 rounded-full border-2 cursor-pointer transition-transform hover:scale-110",
                        bgColor === swatch.hex ? "border-lime scale-110" : "border-transparent",
                      )}
                      style={{ backgroundColor: swatch.hex }}
                      title={swatch.name}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Results Display and Preview */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Live Preview Box */}
              <div
                className="rounded-xl p-5 flex flex-col justify-between border border-border/40 transition-colors duration-300"
                style={{ backgroundColor: bgColor, color: fgColor }}
              >
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest opacity-60">
                    Visual Preview
                  </span>
                  <p className="font-display text-xl font-bold mt-2">LYNK Telemetry</p>
                  <p className="text-xs mt-1 opacity-80 leading-relaxed">
                    The quick brown package travels across the mesh network.
                  </p>
                </div>
                <div className="mt-4 font-mono text-[10px] opacity-50">
                  FG: {fgColor} · BG: {bgColor}
                </div>
              </div>

              {/* Math Ratios and WCAG check */}
              <div className="rounded-xl border border-border bg-background p-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Contrast Ratio
                  </span>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="font-display text-3xl font-bold">{ratio.toFixed(2)}:1</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  {/* Normal Text compliance */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Normal Text (Body)</span>
                    {aaaNormal ? (
                      <span className="rounded bg-lime/15 px-2 py-0.5 font-bold text-lime">
                        AAA PASS
                      </span>
                    ) : aaNormal ? (
                      <span className="rounded bg-lime/10 px-2 py-0.5 font-bold text-lime/80">
                        AA PASS
                      </span>
                    ) : (
                      <span className="rounded bg-destructive/10 px-2 py-0.5 font-bold text-destructive">
                        FAIL
                      </span>
                    )}
                  </div>
                  {/* Large Text compliance */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Large Text (Headers)</span>
                    {aaaLarge ? (
                      <span className="rounded bg-lime/15 px-2 py-0.5 font-bold text-lime">
                        AAA PASS
                      </span>
                    ) : aaLarge ? (
                      <span className="rounded bg-lime/10 px-2 py-0.5 font-bold text-lime/80">
                        AA PASS
                      </span>
                    ) : (
                      <span className="rounded bg-destructive/10 px-2 py-0.5 font-bold text-destructive">
                        FAIL
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

/* ---------------- Typography ---------------- */

export function Typography() {
  const [sandboxText, setSandboxText] = useState("LYNK: We link the last mile.");
  const [sandboxFont, setSandboxFont] = useState<"Space Grotesk" | "DM Sans" | "JetBrains Mono">(
    "Space Grotesk",
  );
  const [sandboxSize, setSandboxSize] = useState(48);
  const [sandboxSpacing, setSandboxSpacing] = useState(0);
  const [sandboxWeight, setSandboxWeight] = useState<"normal" | "medium" | "bold">("bold");

  const fontStyleMap = {
    "Space Grotesk": "Space Grotesk, sans-serif",
    "DM Sans": "DM Sans, sans-serif",
    "JetBrains Mono": "JetBrains Mono, monospace",
  };

  const weightStyleMap = {
    normal: "font-normal",
    medium: "font-medium",
    bold: "font-bold",
  };

  return (
    <SectionShell
      id="typography"
      num="07"
      eyebrow="Typography"
      title={
        <>
          Loud display. <span className="text-lime">Calm</span> body.
        </>
      }
      intro="Space Grotesk carries the headlines with geometric confidence. DM Sans keeps reading effortless. JetBrains Mono handles data and labels."
    >
      <div className="space-y-4">
        <Reveal>
          <Card>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                Display — Space Grotesk
              </span>
              <span className="font-mono text-xs text-muted-foreground">Headlines · 700</span>
            </div>
            <p className="font-display text-6xl font-bold leading-none tracking-tight md:text-8xl">
              Move faster
            </p>
            <p className="mt-4 font-display text-2xl text-muted-foreground">
              AaBbCc 0123456789 — link the last mile
            </p>
          </Card>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <Card className="h-full">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                Body — DM Sans
              </span>
              <p className="mt-3 text-lg leading-relaxed">
                The quick brown package travels across the city in record time. Readable at any
                size, our body face keeps every order detail crisp and human.
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                Mono — JetBrains Mono
              </span>
              <div className="mt-3 space-y-1 font-mono text-sm">
                <p>ORDER #LYNK-48213</p>
                <p className="text-lime">STATUS: IN TRANSIT</p>
                <p className="text-muted-foreground">ETA 00:12:48</p>
              </div>
            </Card>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Card>
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Type scale
            </span>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Display", "64 / 96px", "text-3xl"],
                ["H2", "40 / 60px", "text-2xl"],
                ["Body", "16 / 18px", "text-lg"],
                ["Caption", "12px", "text-sm"],
              ].map(([n, s, c]) => (
                <div key={n} className="rounded-xl border border-border bg-background p-4">
                  <p className={`font-display font-bold ${c}`}>{n}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{s}</p>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Interactive Typography Sandbox */}
        <Reveal delay={0.15}>
          <Card className="p-6">
            <h4 className="font-display text-lg font-bold">Typography Sandbox</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Type custom branding text and adjust properties to preview typography configurations.
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
              {/* Text Input & Live Preview Area */}
              <div className="space-y-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground block mb-2">
                    Input Copy
                  </span>
                  <input
                    value={sandboxText}
                    onChange={(e) => setSandboxText(e.target.value)}
                    placeholder="Enter copy here..."
                    className="w-full bg-background rounded-xl border border-border px-4 py-3 text-sm focus:outline-none focus:border-lime transition-colors animate-fade-in"
                  />
                </div>

                <div className="rounded-xl border border-border/40 bg-background/50 p-6 aspect-[16/8] flex items-center justify-center overflow-auto min-h-[140px]">
                  <p
                    className={cn(
                      "transition-all leading-tight text-center break-words max-w-full",
                      weightStyleMap[sandboxWeight],
                    )}
                    style={{
                      fontFamily: fontStyleMap[sandboxFont],
                      fontSize: `${sandboxSize}px`,
                      letterSpacing: `${sandboxSpacing}px`,
                    }}
                  >
                    {sandboxText || "Please type some copy..."}
                  </p>
                </div>
              </div>

              {/* Controls Area */}
              <div className="flex flex-col gap-4 justify-between">
                {/* Font Family Selector */}
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Font Family
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(fontStyleMap) as Array<keyof typeof fontStyleMap>).map((font) => (
                      <button
                        key={font}
                        onClick={() => setSandboxFont(font)}
                        className={cn(
                          "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer text-nowrap",
                          sandboxFont === font
                            ? "bg-foreground text-background border-foreground"
                            : "border-border text-muted-foreground hover:text-foreground",
                        )}
                        style={{ fontFamily: fontStyleMap[font] }}
                      >
                        {font}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Weight Selector */}
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Weight
                  </span>
                  <div className="flex gap-2">
                    {(Object.keys(weightStyleMap) as Array<keyof typeof weightStyleMap>).map(
                      (w) => (
                        <button
                          key={w}
                          onClick={() => setSandboxWeight(w)}
                          className={cn(
                            "flex-1 border px-3 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                            sandboxWeight === w
                              ? "bg-foreground text-background border-foreground"
                              : "border-border text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {w.charAt(0).toUpperCase() + w.slice(1)}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                {/* Font Size Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-xs text-muted-foreground">
                    <span className="uppercase tracking-widest">Font Size</span>
                    <span>{sandboxSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="14"
                    max="96"
                    value={sandboxSize}
                    onChange={(e) => setSandboxSize(Number(e.target.value))}
                    className="w-full h-1 bg-surface-2 rounded-lg appearance-none cursor-pointer accent-lime"
                  />
                </div>

                {/* Letter Spacing Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-xs text-muted-foreground">
                    <span className="uppercase tracking-widest">Letter Spacing</span>
                    <span>{sandboxSpacing}px</span>
                  </div>
                  <input
                    type="range"
                    min="-4"
                    max="16"
                    value={sandboxSpacing}
                    onChange={(e) => setSandboxSpacing(Number(e.target.value))}
                    className="w-full h-1 bg-surface-2 rounded-lg appearance-none cursor-pointer accent-lime"
                  />
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}

/* ---------------- Iconography ---------------- */

const icons = [
  Package,
  Truck,
  MapPin,
  Clock,
  Box,
  Navigation,
  Bell,
  CreditCard,
  QrCode,
  Bike,
  Route,
  ShieldCheck,
];

export function Iconography() {
  return (
    <SectionShell
      id="iconography"
      num="08"
      eyebrow="Iconography"
      title={
        <>
          Sharp, rounded, <span className="text-lime">consistent</span>.
        </>
      }
      intro="A single line-icon family with 2px strokes and rounded joints. Lime reserved for active states; neutral for the rest."
    >
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {icons.map((Icon, i) => (
          <Reveal key={i} delay={i * 0.03}>
            <motion.div
              whileHover={{ y: -4 }}
              className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface transition-colors hover:border-lime/40"
            >
              <Icon className="h-7 w-7 text-foreground transition-colors group-hover:text-lime" />
            </motion.div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-6 flex flex-wrap gap-6 rounded-2xl border border-border bg-surface p-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>Grid 24px</span>
          <span>Stroke 2px</span>
          <span>Corner radius 2px</span>
          <span className="text-lime">Active = Lime</span>
        </div>
      </Reveal>

      {/* Loading & Telemetry Indicators */}
      <Reveal delay={0.15}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h4 className="font-display text-lg font-bold">Brand Loading Indicators</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Standardized loading and telemetry waiting states built for LYNK digital products. Click
            any indicator to copy its Tailwind/HTML markup.
          </p>

          {/* Logo-Branded Indicators */}
          <div className="mt-6">
            <h5 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              Logo-Branded Loaders
            </h5>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
              {/* Loader 1: Logo Path Tracer */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<div style="display:flex;align-items:center;justify-content:center;width:48px;height:48px;">\n  <style>\n    @keyframes trace-path { 0% { stroke-dashoffset: 120; } 100% { stroke-dashoffset: 0; } }\n    .animate-trace-path { stroke-dasharray: 40 80; animation: trace-path 2s linear infinite; }\n  </style>\n  <svg style="color:#C6F542;width:100%;height:100%;" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">\n    <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">\n      <path class="animate-trace-path" d="M15 15 L32 34 L51 13 M32 34 L32 51"></path>\n      <path d="M51 13 L41 13 M51 13 L51 23" opacity="0.4"></path>\n    </g>\n    <circle cx="32" cy="34" r="5.5" fill="currentColor"></circle>\n  </svg>\n</div>`,
                  );
                  toast.success("Logo Path Tracer HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <style>{`
                    @keyframes trace-path-preview {
                      0% { stroke-dashoffset: 120; }
                      100% { stroke-dashoffset: 0; }
                    }
                    .animate-trace-path-preview {
                      stroke-dasharray: 40 80;
                      animation: trace-path-preview 2s linear infinite;
                    }
                  `}</style>
                  <svg
                    className="h-10 w-10 text-lime"
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    >
                      <path
                        className="animate-trace-path-preview"
                        d="M15 15 L32 34 L51 13 M32 34 L32 51"
                      />
                      <path d="M51 13 L41 13 M51 13 L51 23" className="opacity-40" />
                    </g>
                    <circle cx="32" cy="34" r="5.5" fill="currentColor" className="animate-pulse" />
                  </svg>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Logo Path Tracer</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Flowing path animation along the LYNK mark
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>

              {/* Loader 2: Chained Logo Orbit */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:48px;height:48px;">\n  <svg style="position:absolute;color:#C6F542;width:100%;height:100%;animation:spin 1.5s linear infinite;" viewBox="0 0 48 48">\n    <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="2.5" stroke-dasharray="30 150" fill="none" stroke-linecap="round"></circle>\n  </svg>\n  <svg style="color:#C6F542;width:24px;height:24px;" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">\n    <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">\n      <path d="M15 15 L32 34 L51 13 M51 13 L41 13 M51 13 L51 23 M32 34 L32 51"></path>\n    </g>\n    <circle cx="32" cy="34" r="5.5" fill="currentColor"></circle>\n  </svg>\n</div>`,
                  );
                  toast.success("Chained Logo Orbit HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <div className="relative h-12 w-12 flex items-center justify-center">
                    <svg className="absolute animate-spin h-12 w-12 text-lime" viewBox="0 0 48 48">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeDasharray="30 150"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                    <LynkMark className="h-6 w-6 text-lime" />
                  </div>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Chained Logo Orbit</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Orbiting telemetry ring around the LYNK mark
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>

              {/* Loader 3: Arrowhead Leap */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<div style="position:relative;display:flex;align-items:center;justify-content:center;width:48px;height:48px;">\n  <style>\n    @keyframes arrow-flow { 0% { opacity: 0; transform: translate(-4px, 4px) scale(0.8); } 50% { opacity: 1; transform: translate(0, 0) scale(1); } 100% { opacity: 0; transform: translate(4px, -4px) scale(1.1); } }\n    .arrow-1 { animation: arrow-flow 1.5s infinite; }\n    .arrow-2 { animation: arrow-flow 1.5s infinite 0.5s; }\n    .arrow-3 { animation: arrow-flow 1.5s infinite 1s; }\n  </style>\n  <div style="position:relative;width:40px;height:40px;">\n    <svg class="arrow-1" style="position:absolute;color:rgba(198,245,66,0.3);width:100%;height:100%;" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">\n      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23"></path>\n    </svg>\n    <svg class="arrow-2" style="position:absolute;color:rgba(198,245,66,0.6);width:100%;height:100%;" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">\n      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23"></path>\n    </svg>\n    <svg class="arrow-3" style="position:absolute;color:#C6F542;width:100%;height:100%;" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">\n      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23"></path>\n    </svg>\n  </div>\n</div>`,
                  );
                  toast.success("Arrowhead Leap HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <style>{`
                    @keyframes arrow-flow-preview {
                      0% { opacity: 0; transform: translate(-4px, 4px) scale(0.8); }
                      50% { opacity: 1; transform: translate(0, 0) scale(1); }
                      100% { opacity: 0; transform: translate(4px, -4px) scale(1.1); }
                    }
                    .arrow-1-preview { animation: arrow-flow-preview 1.5s infinite; }
                    .arrow-2-preview { animation: arrow-flow-preview 1.5s infinite 0.5s; }
                    .arrow-3-preview { animation: arrow-flow-preview 1.5s infinite 1s; }
                  `}</style>
                  <div className="relative h-10 w-10">
                    <svg
                      className="absolute arrow-1-preview h-10 w-10 text-lime/30"
                      viewBox="0 0 64 64"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23" />
                    </svg>
                    <svg
                      className="absolute arrow-2-preview h-10 w-10 text-lime/60"
                      viewBox="0 0 64 64"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23" />
                    </svg>
                    <svg
                      className="absolute arrow-3-preview h-10 w-10 text-lime"
                      viewBox="0 0 64 64"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23" />
                    </svg>
                  </div>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Arrowhead Leap</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Consecutive chevron ripples representing rapid transit
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>

              {/* Loader 4: React LynkLoader */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `import { motion } from "motion/react";\nimport { cn } from "@/lib/utils";\n\nexport function LynkLoader({ className, glow = true }: { className?: string; glow?: boolean }) {\n  const draw = {\n    hidden: { pathLength: 0, opacity: 0 },\n    show: (i: number) => ({\n      pathLength: 1,\n      opacity: 1,\n      transition: {\n        pathLength: {\n          duration: 0.9,\n          ease: [0.16, 1, 0.3, 1] as const,\n          delay: i * 0.18,\n          repeat: Infinity,\n          repeatDelay: 1.1,\n          repeatType: "reverse" as const,\n        },\n        opacity: { duration: 0.2, delay: i * 0.18 },\n      },\n    }),\n  };\n  return (\n    <svg viewBox="0 0 64 64" fill="none" className={cn("text-lime", className)} role="img" aria-label="Loading">\n      {glow && (\n        <defs>\n          <filter id="lynk-loader-glow" x="-50%" y="-50%" width="200%" height="200%">\n            <feGaussianBlur stdDeviation="1.6" result="b" />\n            <feMerge>\n              <feMergeNode in="b" />\n              <feMergeNode in="SourceGraphic" />\n            </feMerge>\n          </filter>\n        </defs>\n      )}\n      <g filter={glow ? "url(#lynk-loader-glow)" : undefined} stroke="currentColor" strokeWidth="7" strokeLinecap="round" stroke-linejoin="round" fill="none">\n        <motion.path d="M15 15 L32 34" variants={draw} initial="hidden" animate="show" custom={0} />\n        <motion.path d="M32 34 L32 51" variants={draw} initial="hidden" animate="show" custom={1} />\n        <motion.path d="M32 34 L51 13" variants={draw} initial="hidden" animate="show" custom={2} />\n        <motion.path d="M51 13 L41 13 M51 13 L51 23" variants={draw} initial="hidden" animate="show" custom={3} />\n      </g>\n      <motion.circle cx="32" cy="34" r="5.5" fill="currentColor" filter={glow ? "url(#lynk-loader-glow)" : undefined} animate={{ scale: [1, 1.35, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "32px 34px" }} />\n    </svg>\n  );\n}`
                  );
                  toast.success("LynkLoader React component code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <LynkLoader className="h-10 w-10" />
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">React LynkLoader</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Framer Motion loader built from logo geometries
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY REACT CODE
                  </span>
                </div>
              </Card>

              {/* Loader 5: React LynkSpinner */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `import { motion } from "motion/react";\nimport { cn } from "@/lib/utils";\n\nexport function LynkSpinner({ className }: { className?: string }) {\n  return (\n    <div className={cn("relative inline-flex", className)}>\n      <svg viewBox="0 0 64 64" className="h-full w-full text-foreground/30" fill="none">\n        <g stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">\n          <path d="M15 15 L32 34" />\n          <path d="M32 34 L32 51" />\n          <path d="M32 34 L51 13 M51 13 L41 13 M51 13 L51 23" />\n        </g>\n        <circle cx="32" cy="34" r="5" fill="currentColor" />\n      </svg>\n      <motion.svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full text-lime" animate={{ rotate: 360 }} transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}>\n        <circle cx="32" cy="8" r="4.5" fill="currentColor" />\n      </motion.svg>\n    </div>\n  );\n}`
                  );
                  toast.success("LynkSpinner React component code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <LynkSpinner className="h-10 w-10" />
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">React LynkSpinner</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Orbiting telemetry spinner component
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY REACT CODE
                  </span>
                </div>
              </Card>
            </div>
          </div>

          {/* System Indicators */}
          <div className="mt-8 pt-8 border-t border-border">
            <h5 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-4">
              System Loaders
            </h5>
            <div className="grid gap-6 md:grid-cols-3">
              {/* Loader 1: Telemetry Spinner */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<svg class="animate-spin h-8 w-8 text-lime" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>`,
                  );
                  toast.success("Telemetry Spinner HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <svg
                    className="animate-spin h-8 w-8 text-lime"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Telemetry Spinner</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Circular loop for background queries
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>

              {/* Loader 2: Radar Pulse */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<div class="relative h-10 w-10 flex items-center justify-center"><span class="absolute inline-flex h-8 w-8 rounded-full bg-lime/30 animate-ping"></span><svg class="relative h-5 w-5 text-lime" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg></div>`,
                  );
                  toast.success("Radar Pulse HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <div className="relative h-10 w-10 flex items-center justify-center">
                    <span className="absolute inline-flex h-8 w-8 rounded-full bg-lime/30 animate-ping" />
                    <Truck className="relative h-5 w-5 text-lime" />
                  </div>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Radar Pulse</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ping radar for live delivery dispatching
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>

              {/* Loader 3: Transit Dots */}
              <Card
                className="flex flex-col items-center justify-between p-6 bg-background group cursor-pointer hover:border-lime/40"
                onClick={() => {
                  copyToClipboard(
                    `<div class="flex gap-1.5 items-center justify-center"><span class="h-2.5 w-2.5 rounded-full bg-lime animate-bounce" style="animation-delay: 0ms"></span><span class="h-2.5 w-2.5 rounded-full bg-lime animate-bounce" style="animation-delay: 150ms"></span><span class="h-2.5 w-2.5 rounded-full bg-lime animate-bounce" style="animation-delay: 300ms"></span></div>`,
                  );
                  toast.success("Transit Dots HTML code copied!");
                }}
              >
                <div className="flex h-16 items-center justify-center">
                  <div className="flex gap-1.5 items-center justify-center">
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-lime animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-lime animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="h-2.5 w-2.5 rounded-full bg-lime animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
                <div className="text-center mt-4 w-full">
                  <p className="font-bold text-sm">Transit Dots</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Offset bouncing sequence for progress updates
                  </p>
                  <span className="mt-3 block font-mono text-[9px] text-lime opacity-0 group-hover:opacity-100 transition-opacity">
                    CLICK TO COPY CODE
                  </span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
