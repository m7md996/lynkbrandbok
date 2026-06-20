import { useState } from "react";
import {
  Download,
  FileText,
  CreditCard,
  Mail,
  Instagram,
  Send,
  FileArchive,
  Palette,
  Type,
  ImageIcon,
} from "lucide-react";
import { Reveal, SectionShell, Card } from "./primitives";
import { LynkLogo, LynkMark } from "./LynkLogo";
import { CourierTee, DeliveryVan, AppPhone } from "./BrandMockups";
import { cn, copyToClipboard } from "@/lib/utils";

import { toast } from "sonner";

export function VehicleBranding() {
  return (
    <SectionShell
      id="vehicle"
      num="11"
      eyebrow="Vehicle Branding"
      title={
        <>
          A fleet that <span className="text-lime">glows</span>.
        </>
      }
      intro="Matte black bodies carry the oversized lime mark as a single hero graphic. Restraint everywhere else — the link does the talking."
    >
      <Reveal>
        <div className="grid-bg flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <DeliveryVan />
        </div>
      </Reveal>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ["Body", "Matte black wrap, edge to edge"],
          ["Graphic", "Single lime mark, 60% of door height"],
          ["Reflective", "Lime safety striping on rear"],
        ].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.07}>
            <Card>
              <span className="font-mono text-xs uppercase tracking-widest text-lime">{t}</span>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

export function Uniforms() {
  return (
    <SectionShell
      id="uniforms"
      num="12"
      eyebrow="Uniforms · Delivery T-Shirt"
      title={
        <>
          The delivery <span className="text-lime">jersey</span>.
        </>
      }
      intro="A matte-black courier t-shirt built for the road: lightweight, breathable, with a chest mark, a bold back wordmark, and reflective lime trim so riders stay seen day and night."
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="grid-bg relative flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface p-8">
            <div className="w-[78%]">
              <CourierTee variant="front" showLabel={false} />
            </div>
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-lime">
              Primary tee
            </span>
          </div>
        </Reveal>
        <div className="flex flex-col gap-6">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="grid grid-cols-2 gap-2 p-6">
                <CourierTee variant="front" />
                <CourierTee variant="back" />
              </div>
              <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <span>Front · chest mark</span>
                <span>Back · wordmark</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Card>
              <h4 className="font-display text-lg font-bold">Spec sheet</h4>
              <ul className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                <li className="flex gap-3">
                  <span className="text-lime">—</span> 100% breathable performance cotton blend
                </li>
                <li className="flex gap-3">
                  <span className="text-lime">—</span> Embroidered lime mark on left chest
                </li>
                <li className="flex gap-3">
                  <span className="text-lime">—</span> Oversized "DELIVERY" wordmark on the back
                </li>
                <li className="flex gap-3">
                  <span className="text-lime">—</span> Reflective lime sleeve bands for night rides
                </li>
                <li className="flex gap-3">
                  <span className="text-lime">—</span> Tagless neck for all-day comfort
                </li>
                <li className="flex gap-3">
                  <span className="text-lime">—</span> Matte black, fade-resistant wash
                </li>
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="glow-ring flex items-center gap-4 rounded-2xl bg-lime p-6 text-primary-foreground">
              <LynkMark className="h-10 w-10 text-background" />
              <p className="font-display text-lg font-bold">
                Couriers are the brand in motion — keep them sharp, safe and seen.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}

function TShirtSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <path
        d="M 20,20 Q 30,15 40,20 Q 50,23 60,20 Q 70,15 80,20 L 90,40 L 78,45 L 75,32 L 75,85 L 25,85 L 25,32 L 22,45 L 10,40 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function HoodieSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <path
        d="M 20,25 Q 30,22 40,26 Q 50,29 60,26 Q 70,22 80,25 L 90,45 L 80,48 L 76,38 L 76,85 Q 76,88 72,88 L 28,88 Q 24,88 24,85 L 24,38 L 20,48 L 10,45 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M 32,25 Q 32,5 50,5 Q 68,5 68,25 Z"
        fill="currentColor"
        opacity="0.85"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M 35,65 L 65,65 L 60,82 L 40,82 Z"
        fill="currentColor"
        opacity="0.75"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

function CapSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <path
        d="M 15,60 Q 15,25 50,25 Q 80,25 80,60 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M 80,55 Q 95,55 98,62 Q 88,68 78,60 Z"
        fill="currentColor"
        opacity="0.9"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M 15,60 Q 22,65 30,60" stroke="rgba(0,0,0,0.5)" strokeWidth="3" fill="none" />
    </svg>
  );
}

function BagSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("w-full h-full", className)}>
      <rect
        x="25"
        y="20"
        width="50"
        height="60"
        rx="6"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="30"
        y="30"
        width="40"
        height="42"
        rx="4"
        fill="currentColor"
        opacity="0.8"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <line x1="25" y1="40" x2="75" y2="40" stroke="#C6F542" strokeWidth="3" />
      <line x1="25" y1="65" x2="75" y2="65" stroke="#C6F542" strokeWidth="3" />
      <path d="M 40,20 Q 50,12 60,20" stroke="currentColor" strokeWidth="4" fill="none" />
    </svg>
  );
}

export function MerchandiseConfigurator() {
  const [product, setProduct] = useState<"tshirt" | "hoodie" | "cap" | "bag">("tshirt");
  const [productColor, setProductColor] = useState<"black" | "lime" | "carbon" | "white">("black");
  const [logoStyle, setLogoStyle] = useState<"horizontal" | "vertical" | "mark">("horizontal");
  const [logoPosition, setLogoPosition] = useState<"center" | "left">("center");

  const productColors = {
    black: "#0A0A0A",
    lime: "#C6F542",
    carbon: "#1C1C1C",
    white: "#F7F7F7",
  };

  const getLogoPositionStyle = () => {
    if (product === "tshirt") {
      if (logoPosition === "left") return { top: "33%", left: "34%", width: "12%" };
      return { top: "37%", left: "37%", width: "26%" };
    }
    if (product === "hoodie") {
      if (logoPosition === "left") return { top: "34%", left: "34%", width: "12%" };
      return { top: "39%", left: "37%", width: "26%" };
    }
    if (product === "cap") {
      return { top: "37%", left: "36%", width: "22%" };
    }
    if (product === "bag") {
      return { top: "45%", left: "35%", width: "30%" };
    }
    return { top: "50%", left: "50%" };
  };

  let logoColorClass = "text-lime";
  if (productColor === "lime") {
    logoColorClass = "text-[#0A0A0A]";
  } else if (productColor === "white") {
    logoColorClass = "text-[#0A0A0A]";
  }

  return (
    <SectionShell
      id="merchandise"
      num="13"
      eyebrow="Merchandise Configurator"
      title={
        <>
          Wear the <span className="text-lime">signal</span>.
        </>
      }
      intro="Design and preview custom LYNK uniforms and courier gear. Select a product, color, and logo style to see it rendered instantly."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Card className="space-y-5 flex flex-col justify-center">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Select Product
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "tshirt", label: "Delivery Tee" },
                  { id: "hoodie", label: "Rider Hoodie" },
                  { id: "cap", label: "Baseball Cap" },
                  { id: "bag", label: "Thermal Bag" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setProduct(p.id);
                    if (p.id === "cap" || p.id === "bag") {
                      setLogoPosition("center");
                    }
                  }}
                  className={cn(
                    "border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer text-left",
                    product === p.id
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Product Color
            </span>
            <div className="flex gap-2">
              {(
                [
                  { id: "black", label: "Void Black" },
                  { id: "lime", label: "Lynk Lime" },
                  { id: "carbon", label: "Carbon" },
                  { id: "white", label: "White" },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setProductColor(c.id)}
                  className={cn(
                    "flex-1 border px-2 py-1.5 text-[10px] font-bold uppercase rounded-lg transition-colors cursor-pointer text-center",
                    productColor === c.id
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {c.label.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Logo Variant
            </span>
            <div className="flex gap-2">
              {(
                [
                  { id: "horizontal", label: "Wordmark" },
                  { id: "vertical", label: "Stacked" },
                  { id: "mark", label: "Mark Only" },
                ] as const
              ).map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLogoStyle(l.id)}
                  className={cn(
                    "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                    logoStyle === l.id
                      ? "bg-foreground text-background border-foreground"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {(product === "tshirt" || product === "hoodie") && (
            <div className="space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Logo Position
              </span>
              <div className="flex gap-2">
                {(
                  [
                    { id: "center", label: "Chest Center" },
                    { id: "left", label: "Left Chest" },
                  ] as const
                ).map((pos) => (
                  <button
                    key={pos.id}
                    onClick={() => setLogoPosition(pos.id)}
                    className={cn(
                      "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                      logoPosition === pos.id
                        ? "bg-foreground text-background border-foreground"
                        : "border-border text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {pos.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        <Card className="flex items-center justify-center p-8 bg-[#0D0D0D] min-h-[350px] relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

          <div
            className="relative w-72 h-72 flex items-center justify-center transition-colors duration-300"
            style={{ color: productColors[productColor] }}
          >
            {product === "tshirt" && <TShirtSVG />}
            {product === "hoodie" && <HoodieSVG />}
            {product === "cap" && <CapSVG />}
            {product === "bag" && <BagSVG />}

            <div
              className="absolute pointer-events-none flex items-center justify-center transition-all duration-300"
              style={getLogoPositionStyle()}
            >
              {logoStyle === "horizontal" && (
                <LynkLogo
                  showR={false}
                  markClassName={cn("h-4 w-4", logoColorClass)}
                  className={cn(
                    "text-[8px] font-bold tracking-tight text-nowrap gap-1 scale-[0.9]",
                    logoColorClass,
                  )}
                />
              )}
              {logoStyle === "vertical" && (
                <div className="flex flex-col items-center scale-[0.6] gap-0.5">
                  <LynkMark className={cn("h-7 w-7", logoColorClass)} />
                  <span
                    className={cn(
                      "font-display text-[10px] font-bold tracking-tight",
                      logoColorClass,
                    )}
                  >
                    LYNK
                  </span>
                </div>
              )}
              {logoStyle === "mark" && <LynkMark className={cn("h-7 w-7", logoColorClass)} />}
            </div>
          </div>
        </Card>
      </div>
    </SectionShell>
  );
}

export function Stationery() {
  const [refNumber, setRefNumber] = useState("LYNK-HQ-2026-004");
  const [department, setDepartment] = useState("Operations");
  const [recipientName, setRecipientName] = useState("Recipient Name / Company Ltd.");
  const [recipientAddr1, setRecipientAddr1] = useState("100 Logistics Plaza, Suite 400");
  const [recipientAddr2, setRecipientAddr2] = useState("New York, NY 10001");
  const [letterDate, setLetterDate] = useState("June 18, 2026");
  const [subject, setSubject] = useState("LYNK Network Infrastructure Expansion & Tokenization");
  const [bodyText, setBodyText] = useState(
    "Dear Partner,\n\nWe are pleased to communicate the next phase of LYNK's fleet expansion. Starting this quarter, we are upgrading our last-mile transit routing telemetry. Through interlocked scheduling and physical hub integration, we are shrinking transit delay margins by 12% across our urban hubs.\n\nOur updated branding guidelines reflect this shift towards rapid, synchronized connectivity. The arrowhead structure in our primary logomark symbolises this momentum. We request all routing materials, vehicle graphics, and digital interfaces to be migrated to the new assets package enclosed with this guidelines portal.\n\nThank you for your ongoing partnership as we continue to link the last mile."
  );
  const [signoff, setSignoff] = useState("Sincerely,");
  const [senderName, setSenderName] = useState("Sara Idris");
  const [senderRole, setSenderRole] = useState("Network Operations Lead");
  const [senderEmail, setSenderEmail] = useState("contact@lynk.delivery");
  const [showWatermark, setShowWatermark] = useState(true);
  const [layoutStyle, setLayoutStyle] = useState<"executive" | "classic" | "centered" | "left-border">("executive");

  const handleDownloadHTML = () => {
    const paragraphsHtml = bodyText
      .split("\n\n")
      .filter(p => p.trim() !== "")
      .map(p => `      <p contenteditable="true">${p.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`)
      .join("\n");

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LYNK — Corporate Letterhead</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet">
  <style>
    :root {
      --lime: #C6F542;
      --void-black: #0A0A0A;
      --carbon: #1C1C1C;
      --graphite: #2B2B2B;
      --ash: #A1A1A1;
      --paper-white: #F7F7F7;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'DM Sans', sans-serif;
      background-color: var(--paper-white);
      color: var(--void-black);
      line-height: 1.6;
      padding: 40px 0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }
    .letterhead {
      width: 210mm;
      height: 297mm;
      background-color: #FFFFFF;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
      border: 1px solid rgba(0, 0, 0, 0.08);
      padding: ${layoutStyle === "left-border" ? "24mm 20mm 20mm 20mm" : layoutStyle === "executive" ? "24mm 20mm 35mm 20mm" : "24mm 20mm 20mm 20mm"};
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .watermark-container {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      justify-content: ${layoutStyle === "executive" ? "flex-end" : "center"};
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }
    .watermark-svg {
      width: ${layoutStyle === "executive" ? "70%" : "45%"};
      height: ${layoutStyle === "executive" ? "70%" : "45%"};
      color: #A1A1A1;
      opacity: ${layoutStyle === "executive" ? "0.15" : "0.2"};
      transform: ${layoutStyle === "executive" ? "translate(25%, 0) rotate(-15deg)" : "none"};
    }
    .logo-container { display: flex; align-items: center; gap: 10px; }
    .logo-mark { width: 32px; height: 32px; color: var(--void-black); }
    .logo-text { font-family: 'Space Grotesk', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: -1px; color: var(--void-black); }
    .logo-registered { color: var(--void-black); font-size: 14px; vertical-align: super; }
    .header-metadata { text-align: right; font-family: 'JetBrains Mono', monospace; font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--ash); }
    .header-metadata strong { color: var(--void-black); }
    .recipient-info { margin-bottom: 10mm; font-size: 13px; }
    .recipient-info p { margin-bottom: 2px; }
    .recipient-title { font-weight: bold; color: var(--void-black); }
    .letter-date { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--ash); margin-bottom: 8mm; }
    .letter-subject { font-family: 'Space Grotesk', sans-serif; font-size: 18px; font-weight: 700; color: var(--void-black); margin-bottom: 6mm; text-transform: uppercase; letter-spacing: -0.5px; }
    .letter-body { font-size: 14px; color: #333333; text-align: justify; }
    .letter-body p { margin-bottom: 4mm; }
    .letter-signoff { margin-top: 10mm; font-size: 14px; }
    .signature-space { height: 15mm; }
    .sender-name { font-weight: bold; color: var(--void-black); }
    .sender-role { font-family: 'JetBrains Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--ash); }
    .footer { border-top: 1px solid var(--graphite); padding-top: 6mm; margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; font-family: 'JetBrains Mono', monospace; font-size: 9px; color: var(--ash); text-transform: uppercase; letter-spacing: 1px; }
    .footer-left { display: flex; flex-direction: column; gap: 2px; }
    .footer-right { text-align: right; }
    .footer-manifesto { color: var(--void-black); font-weight: bold; margin-bottom: 2px; }
    .footer-website { color: var(--lime); font-weight: bold; text-decoration: none; }
    .controls { position: fixed; top: 20px; left: 20px; background-color: var(--void-black); border: 1px solid var(--graphite); padding: 15px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); z-index: 100; width: 220px; color: #FFFFFF; }
    .controls h3 { font-family: 'Space Grotesk', sans-serif; font-size: 14px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--lime); }
    .controls p { font-size: 11px; color: var(--ash); margin-bottom: 15px; }
    .btn-print { display: block; width: 100%; background-color: var(--lime); color: var(--void-black); border: none; padding: 10px; border-radius: 8px; font-weight: bold; font-size: 12px; cursor: pointer; text-align: center; transition: background-color 0.2s; }
    .btn-print:hover { background-color: #b3df36; }
    @media print {
      body { background-color: #FFFFFF !important; padding: 0 !important; margin: 0 !important; display: block !important; }
      .letterhead { box-shadow: none !important; border: ${layoutStyle === "left-border" ? "none !important; border-left: 6px solid var(--lime) !important;" : "none !important"}; padding: ${layoutStyle === "left-border" ? "24mm 20mm 20mm 20mm !important" : layoutStyle === "executive" ? "24mm 20mm 35mm 20mm !important" : "24mm 20mm 20mm 20mm !important"}; width: 210mm !important; height: 297mm !important; position: relative !important; print-color-adjust: exact !important; -webkit-print-color-adjust: exact !important; }
      .controls { display: none !important; }
    }
  </style>
</head>
<body>
  <div class="controls">
    <h3>LYNK Template</h3>
    <p>Corporate A4 Letterhead template. Customize content below and print directly.</p>
    <button class="btn-print" onclick="window.print()">Print Letterhead</button>
  </div>
  <div class="letterhead" style="${layoutStyle === "left-border" ? "border-left: 6px solid var(--lime);" : ""}">
    ${showWatermark ? `
    <div class="watermark-container">
      <svg class="watermark-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#A1A1A1" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M15 15 L32 34" />
          <path d="M32 34 L51 13" />
          <path d="M51 13 L41 13 M51 13 L51 23" />
          <path d="M32 34 L32 51" />
        </g>
        <circle cx="32" cy="34" r="5.5" fill="#A1A1A1" />
      </svg>
    </div>
    ` : ""}
    <div style="position: relative; z-index: 10;">
      ${layoutStyle === "executive" ? `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid var(--void-black); padding-bottom: 20px; margin-bottom: 30px;">
        <div>
          <div class="logo-container">
            <svg class="logo-mark" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                <path d="M15 15 L32 34" />
                <path d="M32 34 L51 13" />
                <path d="M51 13 L41 13 M51 13 L51 23" />
                <path d="M32 34 L32 51" />
              </g>
              <circle cx="32" cy="34" r="5.5" fill="currentColor" />
            </svg>
            <span class="logo-text">LYNK<span class="logo-registered">®</span></span>
          </div>
          <div style="font-family: 'Space Grotesk', sans-serif; font-size: 8px; font-weight: 700; color: var(--lime); letter-spacing: 1.5px; margin-top: 5px; text-transform: uppercase;">
            Connecting Every Delivery
          </div>
        </div>
        <div style="font-family: 'DM Sans', sans-serif; font-size: 10px; color: #444444; display: flex; flex-direction: column; gap: 4px; text-align: right; align-items: flex-end;">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span>Kuwait City, Kuwait</span>
            <svg style="width: 12px; height: 12px; color: var(--lime);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span>+965 1234 5678</span>
            <svg style="width: 12px; height: 12px; color: var(--lime);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span>${senderEmail.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span>
            <svg style="width: 12px; height: 12px; color: var(--lime);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <span>lynk.delivery</span>
            <svg style="width: 12px; height: 12px; color: var(--lime);" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
          </div>
        </div>
      </div>
      ` : layoutStyle === "centered" ? `
      <div style="text-align: center; border-bottom: 2px solid var(--void-black); padding-bottom: 20px; margin-bottom: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div class="logo-container" style="justify-content: center; margin-bottom: 8px;">
          <svg class="logo-mark" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <path d="M15 15 L32 34" />
              <path d="M32 34 L51 13" />
              <path d="M51 13 L41 13 M51 13 L51 23" />
              <path d="M32 34 L32 51" />
            </g>
            <circle cx="32" cy="34" r="5.5" fill="currentColor" />
          </svg>
          <span class="logo-text">LYNK<span class="logo-registered">®</span></span>
        </div>
        <div class="header-metadata" style="text-align: center; font-size: 8px;">
          Ref: <strong>${refNumber.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</strong> &bull; Dept: <strong>${department.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</strong>
        </div>
      </div>
      ` : `
      <table style="width: 100%; border-bottom: 2px solid var(--void-black); padding-bottom: 15px; margin-bottom: 30px;">
        <tr>
          <td>
            <div class="logo-container">
              <svg class="logo-mark" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                  <path d="M15 15 L32 34" />
                  <path d="M32 34 L51 13" />
                  <path d="M51 13 L41 13 M51 13 L51 23" />
                  <path d="M32 34 L32 51" />
                </g>
                <circle cx="32" cy="34" r="5.5" fill="currentColor" />
              </svg>
              <span class="logo-text">LYNK<span class="logo-registered">®</span></span>
            </div>
          </td>
          <td style="text-align: right; vertical-align: top;">
            <div class="header-metadata">
              Ref: <strong>${refNumber.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</strong><br>
              Dept: <strong>${department.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</strong>
            </div>
          </td>
        </tr>
      </table>
      `}
      
      ${layoutStyle === "executive" ? `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 25px;">
        <div>
          <div style="width: 35px; height: 3px; background-color: var(--lime); margin-bottom: 12px;"></div>
          <div class="recipient-info" style="margin-bottom: 0;">
            <p class="recipient-title" contenteditable="true">${recipientName.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
            <p contenteditable="true">${recipientAddr1.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
            <p contenteditable="true">${recipientAddr2.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
          </div>
        </div>
        <div class="letter-date" style="margin-bottom: 0; color: var(--void-black); font-weight: 500;" contenteditable="true">
          ${letterDate.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
        </div>
      </div>
      ` : `
      <div class="recipient-info">
        <p class="recipient-title" contenteditable="true">${recipientName.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <p contenteditable="true">${recipientAddr1.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <p contenteditable="true">${recipientAddr2.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
      </div>
      <div class="letter-date" contenteditable="true">
        Date: ${letterDate.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
      </div>
      `}

      <div class="letter-subject" contenteditable="true" style="${layoutStyle === "centered" ? "text-align: center;" : ""}">
        Subject: ${subject.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
      </div>
      <div class="letter-body">
${paragraphsHtml}
      </div>
      <div class="letter-signoff">
        <p contenteditable="true">${signoff.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <div class="signature-space" style="height: 15mm; display: flex; align-items: center;">
          ${layoutStyle === "executive" ? `
          <svg style="width: 120px; height: 45px; color: #1C1C1C;" viewBox="0 0 120 45" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 25C15 20 30 10 35 15C40 20 20 35 25 38C30 40 45 22 55 18C65 14 80 18 85 22C90 26 75 35 80 32C85 29 95 18 105 15C110 13 115 15 118 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          ` : ""}
        </div>
        <p class="sender-name" contenteditable="true">${senderName.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
        <p class="sender-role" contenteditable="true">${senderRole.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>
      </div>
    </div>
    
    ${layoutStyle === "executive" ? `
    <div class="executive-footer" style="position: absolute; bottom: 0; left: 0; right: 0; background-color: #0A0A0A; color: #FFFFFF; padding: 18px 25px; display: flex; justify-content: space-between; align-items: center; z-index: 10; font-family: 'DM Sans', sans-serif;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <svg style="width: 28px; height: 28px; color: var(--lime);" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 4L16 12L8 20" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div style="text-align: left;">
          <div style="font-weight: 800; font-size: 11px; color: var(--lime); letter-spacing: 0.5px;">LYNK Logistics Co. W.L.L</div>
          <div style="font-size: 8px; color: #A1A1A1; margin-top: 1px;">Connecting every delivery. Every mile. Every time.</div>
        </div>
      </div>
      <div style="display: flex; gap: 20px; align-items: center;">
        <div style="display: flex; align-items: flex-start; gap: 8px; max-width: 140px; border-left: 1px solid #2B2B2B; padding-left: 10px;">
          <svg style="width: 16px; height: 16px; color: var(--lime); flex-shrink: 0; margin-top: 2px;" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <div style="text-align: left;">
            <div style="font-weight: bold; font-size: 8px; color: #FFFFFF; text-transform: uppercase;">Smart Tech</div>
            <div style="font-size: 7px; color: #A1A1A1; line-height: 1.2; margin-top: 1px;">Real-time tracking and intelligent dispatch.</div>
          </div>
        </div>
        <div style="display: flex; align-items: flex-start; gap: 8px; max-width: 140px; border-left: 1px solid #2B2B2B; padding-left: 10px;">
          <svg style="width: 16px; height: 16px; color: var(--lime); flex-shrink: 0; margin-top: 2px;" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <div style="text-align: left;">
            <div style="font-weight: bold; font-size: 8px; color: #FFFFFF; text-transform: uppercase;">Reliable Service</div>
            <div style="font-size: 7px; color: #A1A1A1; line-height: 1.2; margin-top: 1px;">On-time delivery with care you can trust.</div>
          </div>
        </div>
        <div style="display: flex; align-items: flex-start; gap: 8px; max-width: 140px; border-left: 1px solid #2B2B2B; padding-left: 10px;">
          <svg style="width: 16px; height: 16px; color: var(--lime); flex-shrink: 0; margin-top: 2px;" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <div style="text-align: left;">
            <div style="font-weight: bold; font-size: 8px; color: #FFFFFF; text-transform: uppercase;">Connected People</div>
            <div style="font-size: 7px; color: #A1A1A1; line-height: 1.2; margin-top: 1px;">Bringing businesses, drivers, and customers closer.</div>
          </div>
        </div>
      </div>
    </div>
    ` : layoutStyle === "centered" ? `
    <div class="footer" style="position: relative; z-index: 10; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; border-top: 1px solid var(--graphite); padding-top: 6mm;">
      <div class="footer-manifesto" style="margin-bottom: 2px;">LYNK • Link The Last Mile</div>
      <div>12 Tech District, Transit Building Floor 4, NY &bull; Email: <span contenteditable="true">${senderEmail.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span> &bull; Web: <a class="footer-website" href="https://lynk.delivery" target="_blank">lynk.delivery</a></div>
    </div>
    ` : `
    <div class="footer" style="position: relative; z-index: 10;">
      <div class="footer-left">
        <div class="footer-manifesto">LYNK • Link The Last Mile</div>
        <div>12 Tech District, Transit Building Floor 4, NY</div>
      </div>
      <div class="footer-right">
        <div>Email: <span contenteditable="true">${senderEmail.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</span></div>
        <div>Web: <a class="footer-website" href="https://lynk.delivery" target="_blank">lynk.delivery</a></div>
      </div>
    </div>
    `}
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `lynk-letterhead-${layoutStyle}-${refNumber.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "custom"}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Customized HTML letterhead downloaded!");
  };

  const paragraphs = bodyText.split("\n\n").filter(p => p.trim() !== "");

  return (
    <SectionShell
      id="stationery"
      num="13"
      eyebrow="Stationery"
      title={
        <>
          Off-screen, <span className="text-lime">on-brand</span>.
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal>
          {/* Business card */}
          <Card className="flex aspect-[1.6/1] flex-col justify-between bg-background">
            <LynkMark className="h-8 w-8 text-lime" />
            <div>
              <p className="font-display font-bold">Sara Idris</p>
              <p className="text-xs text-muted-foreground">Network Operations</p>
            </div>
            <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Card
            </span>
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          {/* Letterhead */}
          <Card className="flex aspect-[1.6/1] flex-col bg-background">
            <LynkLogo markClassName="h-6 w-6" showR={false} className="text-sm" />
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded bg-surface-2" />
              <div className="h-1.5 w-full rounded bg-surface-2" />
              <div className="h-1.5 w-2/3 rounded bg-surface-2" />
            </div>
            <div className="mt-auto h-1 w-12 rounded bg-lime" />
            <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Letterhead
            </span>
          </Card>
        </Reveal>
        <Reveal delay={0.16}>
          {/* Packaging label */}
          <Card className="flex aspect-[1.6/1] flex-col justify-between bg-lime text-primary-foreground">
            <div className="flex items-center justify-between">
              <LynkMark className="h-7 w-7 text-background" />
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-xs">#LYNK-48213</p>
              <p className="font-display text-lg font-bold">EXPRESS · FRAGILE</p>
            </div>
            <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-background/70">
              Label
            </span>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <div className="mt-12 rounded-3xl border border-border bg-surface p-6 sm:p-8">
          <h3 className="font-display text-2xl font-bold">Interactive Corporate Letterhead</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Customize sender and recipient details in the form, preview the scaled A4 letterhead in real-time, and print to PDF or download the customized HTML file.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8 mt-8">
            {/* Left Column: Form Controls */}
            <div id="letterhead-configurator-controls" className="space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-lime">Letterhead Design Layout</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-2">
                  {[
                    { id: "executive", label: "Executive Pro" },
                    { id: "classic", label: "Classic" },
                    { id: "centered", label: "Centered" },
                    { id: "left-border", label: "Left Border" }
                  ].map((l) => (
                    <button
                      key={l.id}
                      onClick={() => setLayoutStyle(l.id as any)}
                      className={`px-2 py-2 text-[10px] sm:text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                        layoutStyle === l.id
                          ? "bg-lime text-background border-lime"
                          : "border-border text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>

                <div className="border-b border-border pb-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-lime">Document Metadata</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Ref Number</label>
                    <input
                      type="text"
                      value={refNumber}
                      onChange={e => setRefNumber(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Department</label>
                    <input
                      type="text"
                      value={department}
                      onChange={e => setDepartment(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                </div>

                <div className="border-b border-border pb-2 pt-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-lime">Recipient Info</span>
                </div>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Recipient Name / Company</label>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={e => setRecipientName(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-muted-foreground">Address Line 1</label>
                      <input
                        type="text"
                        value={recipientAddr1}
                        onChange={e => setRecipientAddr1(e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono uppercase text-muted-foreground">Address Line 2</label>
                      <input
                        type="text"
                        value={recipientAddr2}
                        onChange={e => setRecipientAddr2(e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-b border-border pb-2 pt-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-lime">Sender & Content</span>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Date</label>
                    <input
                      type="text"
                      value={letterDate}
                      onChange={e => setLetterDate(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Sender Name</label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={e => setSenderName(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Sender Role</label>
                    <input
                      type="text"
                      value={senderRole}
                      onChange={e => setSenderRole(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-2 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Sender Email</label>
                    <input
                      type="text"
                      value={senderEmail}
                      onChange={e => setSenderEmail(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-muted-foreground">Signoff</label>
                    <input
                      type="text"
                      value={signoff}
                      onChange={e => setSignoff(e.target.value)}
                      className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-muted-foreground">Subject Line</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={e => setSubject(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-muted-foreground">Letter Body (Use double enter for paragraphs)</label>
                  <textarea
                    value={bodyText}
                    onChange={e => setBodyText(e.target.value)}
                    rows={6}
                    className="w-full bg-background border border-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors resize-none font-sans text-foreground"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="show-watermark-toggle"
                    checked={showWatermark}
                    onChange={e => setShowWatermark(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-border bg-background text-lime focus:ring-lime accent-lime cursor-pointer"
                  />
                  <label htmlFor="show-watermark-toggle" className="text-[10px] font-mono uppercase text-muted-foreground cursor-pointer select-none">
                    Include Background Watermark
                  </label>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => window.print()}
                  className="flex-1 rounded-xl bg-lime px-4 py-3 text-xs font-bold text-primary-foreground hover:bg-lime-dim transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <FileText className="h-4 w-4" /> Print Letterhead
                </button>
                <button
                  onClick={handleDownloadHTML}
                  className="flex-1 rounded-xl border border-lime/40 px-4 py-3 text-xs font-bold text-lime hover:bg-lime/10 transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="h-4 w-4" /> Download HTML
                </button>
              </div>
            </div>

            {/* Right Column: Live A4 scaled preview */}
            <div className="flex items-center justify-center bg-[#0D0D0D] rounded-2xl p-4 sm:p-6 border border-border/40 overflow-hidden max-w-full">
              <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                  html, body {
                    background: white !important;
                    color: black !important;
                    margin: 0 !important;
                    padding: 0 !important;
                  }
                  body * {
                    visibility: hidden !important;
                  }
                  #letterhead-print-wrapper, #letterhead-print-wrapper * {
                    visibility: visible !important;
                    print-color-adjust: exact !important;
                    -webkit-print-color-adjust: exact !important;
                  }
                  #letterhead-print-wrapper {
                    position: absolute !important;
                    left: 0 !important;
                    top: 0 !important;
                    width: 210mm !important;
                    height: 297mm !important;
                    margin: 0 !important;
                    padding: ${layoutStyle === "left-border" ? "24mm 20mm 20mm 20mm !important" : layoutStyle === "executive" ? "24mm 20mm 35mm 20mm !important" : "24mm 20mm 20mm 20mm !important"};
                    background: white !important;
                    color: black !important;
                    box-shadow: none !important;
                    border: ${layoutStyle === "left-border" ? "none !important; border-left: 6px solid #C6F542 !important" : "none !important"};
                    display: flex !important;
                    flex-direction: column !important;
                    justify-content: space-between !important;
                  }
                }
              `}} />
              
              <div 
                id="letterhead-print-wrapper" 
                className={`relative w-full aspect-[1/1.414] bg-white text-black flex flex-col justify-between shadow-2xl border border-black/10 text-[10px] leading-relaxed select-text ${
                  layoutStyle === "left-border" ? "border-l-[6px] border-l-[#C6F542]" : ""
                }`}
                style={{
                  padding: layoutStyle === "executive" ? "8% 7% 16% 7%" : "8% 7% 8% 7%"
                }}
              >
                {showWatermark && (
                  <div 
                    className="absolute inset-0 flex items-center pointer-events-none z-0" 
                    style={{ 
                      pointerEvents: 'none',
                      justifyContent: layoutStyle === "executive" ? "flex-end" : "center",
                      overflow: 'hidden'
                    }}
                  >
                    <svg 
                      style={{ 
                        opacity: layoutStyle === "executive" ? 0.15 : 0.2,
                        width: layoutStyle === "executive" ? "70%" : "45%",
                        height: layoutStyle === "executive" ? "70%" : "45%",
                        transform: layoutStyle === "executive" ? "translate(25%, 0) rotate(-15deg)" : "none"
                      }} 
                      viewBox="0 0 64 64" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g stroke="#A1A1A1" strokeWidth="7" strokeLinecap="round" stroke-linejoin="round" fill="none">
                        <path d="M15 15 L32 34" />
                        <path d="M32 34 L51 13" />
                        <path d="M51 13 L41 13 M51 13 L51 23" />
                        <path d="M32 34 L32 51" />
                      </g>
                      <circle cx="32" cy="34" r="5.5" fill="#A1A1A1" />
                    </svg>
                  </div>
                )}

                <div className="relative z-10">
                  {/* Header Row */}
                  {layoutStyle === "executive" ? (
                    <div className="flex justify-between items-start border-b-2 border-black pb-3 mb-5">
                      <div>
                        <div className="flex items-center gap-2 text-black">
                          <svg className="h-8 w-8 text-black" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g stroke="currentColor" strokeWidth="7" strokeLinecap="round" stroke-linejoin="round" fill="none">
                              <path d="M15 15 L32 34" />
                              <path d="M32 34 L51 13" />
                              <path d="M51 13 L41 13 M51 13 L51 23" />
                              <path d="M32 34 L32 51" />
                            </g>
                            <circle cx="32" cy="34" r="5.5" fill="currentColor" />
                          </svg>
                          <span className="font-display text-xl font-bold tracking-tight">LYNK<span className="text-black align-super text-[0.6em]">®</span></span>
                        </div>
                        <div className="font-display text-[7px] font-bold text-lime uppercase tracking-wider mt-1">
                          Connecting Every Delivery
                        </div>
                      </div>
                      <div className="text-right font-mono text-[6px] text-muted-foreground/80 flex flex-col gap-0.5 items-end">
                        <div className="flex items-center gap-1">
                          <span>Kuwait City, Kuwait</span>
                          <svg style={{ width: '8px', height: '8px' }} className="text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>+965 1234 5678</span>
                          <svg style={{ width: '8px', height: '8px' }} className="text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>{senderEmail}</span>
                          <svg style={{ width: '8px', height: '8px' }} className="text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div className="flex items-center gap-1">
                          <span>lynk.delivery</span>
                          <svg style={{ width: '8px', height: '8px' }} className="text-lime" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ) : layoutStyle === "centered" ? (
                    <div className="flex flex-col items-center justify-center border-b-2 border-black pb-4 mb-6 text-center">
                      <div className="flex items-center justify-center gap-2 text-black mb-2">
                        <svg className="h-7 w-7 text-black" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g stroke="currentColor" strokeWidth="7" strokeLinecap="round" stroke-linejoin="round" fill="none">
                            <path d="M15 15 L32 34" />
                            <path d="M32 34 L51 13" />
                            <path d="M51 13 L41 13 M51 13 L51 23" />
                            <path d="M32 34 L32 51" />
                          </g>
                          <circle cx="32" cy="34" r="5.5" fill="currentColor" />
                        </svg>
                        <span className="font-display text-lg font-bold tracking-tight">LYNK<span className="text-black align-super text-[0.6em]">®</span></span>
                      </div>
                      <div className="font-mono text-[7px] uppercase tracking-wider text-muted-foreground/80">
                        Ref: <strong className="text-black">{refNumber}</strong> &bull; Dept: <strong className="text-black">{department}</strong>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start border-b-2 border-black pb-4 mb-6">
                      <div className="flex items-center gap-2 text-black">
                        <svg className="h-7 w-7 text-black" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <g stroke="currentColor" strokeWidth="7" strokeLinecap="round" stroke-linejoin="round" fill="none">
                            <path d="M15 15 L32 34" />
                            <path d="M32 34 L51 13" />
                            <path d="M51 13 L41 13 M51 13 L51 23" />
                            <path d="M32 34 L32 51" />
                          </g>
                          <circle cx="32" cy="34" r="5.5" fill="currentColor" />
                        </svg>
                        <span className="font-display text-lg font-bold tracking-tight">LYNK<span className="text-black align-super text-[0.6em]">®</span></span>
                      </div>
                      <div className="text-right font-mono text-[7px] uppercase tracking-wider text-muted-foreground/80">
                        Ref: <strong className="text-black">{refNumber}</strong><br />
                        Dept: <strong className="text-black">{department}</strong>
                      </div>
                    </div>
                  )}

                  {/* Recipient & Date Row */}
                  {layoutStyle === "executive" ? (
                    <div className="flex justify-between items-start mb-4 text-black">
                      <div>
                        <div className="w-8 h-0.5 bg-lime mb-2"></div>
                        <div className="text-[9px]">
                          <p className="font-bold">{recipientName}</p>
                          <p>{recipientAddr1}</p>
                          <p>{recipientAddr2}</p>
                        </div>
                      </div>
                      <div className="font-mono text-[8px] text-black font-semibold">
                        {letterDate}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Recipient */}
                      <div className="text-[9px] mb-4 text-black">
                        <p className="font-bold">{recipientName}</p>
                        <p>{recipientAddr1}</p>
                        <p>{recipientAddr2}</p>
                      </div>

                      {/* Date */}
                      <div className="font-mono text-[8px] text-muted-foreground/80 mb-4">
                        Date: {letterDate}
                      </div>
                    </>
                  )}

                  {/* Subject */}
                  <div className={`font-display text-xs font-bold text-black uppercase tracking-tight mb-4 border-b border-black/10 pb-2 ${
                    layoutStyle === "centered" ? "text-center" : ""
                  }`}>
                    Subject: {subject}
                  </div>

                  {/* Letter Body */}
                  <div className="text-[9px] text-[#333333] space-y-3 text-justify">
                    {paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {/* Signoff */}
                  <div className="text-[9px] mt-6">
                    <p>{signoff}</p>
                    <div className="h-8 flex items-center">
                      {layoutStyle === "executive" ? (
                        <svg className="h-8 text-[#1C1C1C]" viewBox="0 0 120 45" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 25C15 20 30 10 35 15C40 20 20 35 25 38C30 40 45 22 55 18C65 14 80 18 85 22C90 26 75 35 80 32C85 29 95 18 105 15C110 13 115 15 118 18" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                      ) : null}
                    </div>
                    <p className="font-bold text-black">{senderName}</p>
                    <p className="font-mono text-[7px] text-muted-foreground/80 uppercase">{senderRole}</p>
                  </div>
                </div>

                {/* Footer */}
                {layoutStyle === "executive" ? (
                  <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0A] text-white p-2.5 flex justify-between items-center z-10 font-sans border-t border-black/20" style={{ fontSize: '5px' }}>
                    <div className="flex items-center gap-1.5">
                      <svg className="h-4 w-4 text-lime" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 4L16 12L8 20" stroke="currentColor" strokeWidth="4" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      <div className="text-left">
                        <div className="font-bold text-lime uppercase tracking-wider">LYNK Logistics Co. W.L.L</div>
                        <div className="text-[4px] text-zinc-400">Connecting every delivery. Every mile. Every time.</div>
                      </div>
                    </div>
                    <div className="flex gap-2 items-center">
                      <div className="flex items-start gap-1 border-l border-zinc-800 pl-1.5 max-w-[70px]">
                        <svg className="h-2.5 w-2.5 text-lime shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        <div className="text-left leading-tight">
                          <div className="font-bold text-white uppercase" style={{ fontSize: '4px' }}>Smart Tech</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-1 border-l border-zinc-800 pl-1.5 max-w-[70px]">
                        <svg className="h-2.5 w-2.5 text-lime shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div className="text-left leading-tight">
                          <div className="font-bold text-white uppercase" style={{ fontSize: '4px' }}>Reliable</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-1 border-l border-zinc-800 pl-1.5 max-w-[70px]">
                        <svg className="h-2.5 w-2.5 text-lime shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <div className="text-left leading-tight">
                          <div className="font-bold text-white uppercase" style={{ fontSize: '4px' }}>Connected</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : layoutStyle === "centered" ? (
                  <div className="relative z-10 border-t border-black/20 pt-4 mt-auto flex flex-col items-center text-center font-mono text-[6px] text-muted-foreground/80 uppercase tracking-widest gap-1">
                    <div className="font-bold text-black">LYNK • Link The Last Mile</div>
                    <div>12 Tech District, Transit Building Floor 4, NY &bull; Email: <span className="text-black lowercase">{senderEmail}</span> &bull; Web: <span className="text-lime font-bold lowercase">lynk.delivery</span></div>
                  </div>
                ) : (
                  <div className="relative z-10 border-t border-black/20 pt-4 mt-auto flex justify-between items-end font-mono text-[6px] text-muted-foreground/80 uppercase tracking-widest">
                    <div>
                      <div className="font-bold text-black mb-0.5">LYNK • Link The Last Mile</div>
                      <div>12 Tech District, Transit Building Floor 4, NY</div>
                    </div>
                    <div className="text-right">
                      <div>Email: <span className="text-black lowercase">{senderEmail}</span></div>
                      <div>Web: <span className="text-lime font-bold lowercase">lynk.delivery</span></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

export function SocialTemplates() {
  const [templateType, setTemplateType] = useState<"story" | "promo" | "post" | "hiring">("story");
  const [customText, setCustomText] = useState("Your order is 12 min away.");
  const [customBg, setCustomBg] = useState<"black" | "lime" | "carbon">("black");

  const handleCopyCode = () => {
    const htmlCode = `<div style="background: ${customBg === "lime" ? "#C6F542" : customBg === "carbon" ? "#1C1C1C" : "#0A0A0A"}; color: ${customBg === "lime" ? "#0A0A0A" : "#F7F7F7"}; font-family: 'Space Grotesk', sans-serif; padding: 40px; display: flex; flex-direction: column; justify-content: space-between; border-radius: 16px; width: 100%; aspect-ratio: ${templateType === "story" || templateType === "promo" ? "9/16" : "1/1"};">
  <div>LYNK</div>
  <div style="font-size: 24px; font-weight: bold;">${customText}</div>
  <div>®</div>
</div>`;
    copyToClipboard(htmlCode);
    toast.success("Social graphic template HTML/CSS code copied to clipboard!");
  };

  return (
    <SectionShell
      id="social"
      num="14"
      eyebrow="Social Media Templates"
      title={
        <>
          Scroll-stopping <span className="text-lime">by default</span>.
        </>
      }
      intro="Bold black canvases, one lime headline, lots of air. Templates ship for stories, posts and ads."
    >
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Reveal>
          <div className="grid-bg relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background p-4">
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-lime">
              <Instagram className="h-3 w-3" /> Story
            </span>
            <p className="font-display text-2xl font-bold leading-tight">
              Your order is <span className="text-lime">12 min</span> away.
            </p>
            <LynkMark className="h-6 w-6 text-lime" />
          </div>
        </Reveal>
        <Reveal delay={0.07}>
          <div className="flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-2xl bg-lime p-4 text-primary-foreground">
            <span className="font-mono text-[10px] uppercase tracking-widest">Promo</span>
            <p className="font-display text-3xl font-bold leading-none">
              FREE
              <br />
              DELIVERY
              <br />
              WEEK
            </p>
            <LynkMark className="h-6 w-6 text-background" />
          </div>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Post
            </span>
            <p className="font-display text-xl font-bold">
              We link the <span className="text-lime">last mile</span>.
            </p>
            <LynkLogo markClassName="h-5 w-5" showR={false} className="text-xs" />
          </div>
        </Reveal>
        <Reveal delay={0.21}>
          <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background p-4">
            <Send className="h-5 w-5 text-lime" />
            <p className="font-display text-xl font-bold leading-tight">
              Now hiring <span className="text-lime">riders</span>
            </p>
            <LynkMark className="h-5 w-5 text-lime" />
          </div>
        </Reveal>
      </div>

      {/* Social Graphics Generator Sandbox */}
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h4 className="font-display text-lg font-bold">Social Graphics Generator</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Create custom social media content in real-time. Type a custom headline and export the
            layout code.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            {/* Editor Controls */}
            <div className="flex flex-col gap-4 justify-center">
              {/* Format Selector */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Graphic Format
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "story", label: "Story (9:16)" },
                      { id: "promo", label: "Promo (9:16)" },
                      { id: "post", label: "Square Post (1:1)" },
                      { id: "hiring", label: "Hiring (1:1)" },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setTemplateType(t.id);
                        if (t.id === "story") setCustomText("Your order is 12 min away.");
                        else if (t.id === "promo") setCustomText("FREE DELIVERY WEEK");
                        else if (t.id === "post") setCustomText("We link the last mile.");
                        else if (t.id === "hiring") setCustomText("Now hiring riders");

                        if (t.id === "promo") setCustomBg("lime");
                        else if (t.id === "post") setCustomBg("carbon");
                        else setCustomBg("black");
                      }}
                      className={cn(
                        "border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer text-left",
                        templateType === t.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Headline Text
                </span>
                <textarea
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter social headline..."
                  rows={2}
                  maxLength={100}
                  className="w-full bg-background rounded-xl border border-border px-3 py-2 text-xs focus:outline-none focus:border-lime transition-colors resize-none"
                />
              </div>

              {/* Background selector */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Background Color
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "black", label: "Void Black" },
                      { id: "lime", label: "Lynk Lime" },
                      { id: "carbon", label: "Carbon" },
                    ] as const
                  ).map((bgOption) => (
                    <button
                      key={bgOption.id}
                      onClick={() => setCustomBg(bgOption.id)}
                      className={cn(
                        "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        customBg === bgOption.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {bgOption.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Export Button */}
              <button
                onClick={handleCopyCode}
                className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-lime px-4 py-2.5 text-xs font-bold text-primary-foreground transition-all hover:bg-lime-dim active:scale-95 cursor-pointer"
              >
                Copy Layout HTML/CSS
              </button>
            </div>

            {/* Live Preview Canvas */}
            <div className="flex items-center justify-center bg-background rounded-xl p-4 border border-border/40 aspect-[4/3] overflow-auto min-h-[300px]">
              <div
                className={cn(
                  "relative flex flex-col justify-between p-5 border border-border/30 rounded-xl transition-all duration-300 shadow-xl",
                  customBg === "black"
                    ? "bg-[#0A0A0A] grid-bg text-foreground"
                    : customBg === "lime"
                      ? "bg-lime text-background"
                      : "bg-surface text-foreground",
                  templateType === "story" || templateType === "promo"
                    ? "aspect-[9/16] h-[260px]"
                    : "aspect-square h-[220px]",
                )}
              >
                <div className="flex justify-between items-center">
                  <span
                    className={cn(
                      "font-mono text-[8px] uppercase tracking-widest",
                      customBg === "lime" ? "text-background/80" : "text-lime",
                    )}
                  >
                    {templateType === "story"
                      ? "Story"
                      : templateType === "promo"
                        ? "Promo"
                        : templateType === "post"
                          ? "Post"
                          : "Recruit"}
                  </span>
                  {templateType === "hiring" && (
                    <Send
                      className={cn(
                        "h-3 w-3",
                        customBg === "lime" ? "text-background" : "text-lime",
                      )}
                    />
                  )}
                </div>

                <p
                  className={cn(
                    "font-display font-bold leading-tight break-words pr-2",
                    templateType === "story" || templateType === "promo" ? "text-base" : "text-sm",
                  )}
                >
                  {customText.split(" ").map((word, idx) => {
                    const isLimeAccent =
                      idx === customText.split(" ").length - 2 ||
                      idx === customText.split(" ").length - 1;
                    if (isLimeAccent && customBg !== "lime") {
                      return (
                        <span key={idx} className="text-lime">
                          {word}{" "}
                        </span>
                      );
                    }
                    return word + " ";
                  })}
                </p>

                <div className="flex items-center justify-between">
                  <LynkMark
                    className={cn("h-4 w-4", customBg === "lime" ? "text-background" : "text-lime")}
                  />
                  <span
                    className={cn(
                      "font-mono text-[7px] tracking-wider",
                      customBg === "lime" ? "text-background/60" : "text-muted-foreground/60",
                    )}
                  >
                    LYNK BRAND
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

export function Mockups() {
  return (
    <SectionShell
      id="mockups"
      num="15"
      eyebrow="Mockups"
      title={
        <>
          The brand, <span className="text-lime">in the wild</span>.
        </>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="grid-bg relative flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface py-10">
            <AppPhone />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              App · Live tracking
            </span>
          </div>
        </Reveal>
        <div className="grid gap-6">
          <Reveal>
            <div className="grid-bg flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface p-8">
              <DeliveryVan />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="glow-ring flex items-center justify-center rounded-2xl bg-background py-10">
              <LynkLogo markClassName="h-12 w-12" className="text-3xl" glow />
            </div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}

const assets = [
  {
    icon: FileArchive,
    name: "Full Brand Kit",
    meta: "ZIP · 48 MB",
    href: "/downloads/lynk-brand-kit.zip",
    filename: "lynk-brand-kit.zip",
  },
  {
    icon: ImageIcon,
    name: "Logo Pack (SVG/PNG)",
    meta: "ZIP · 6 MB",
    href: "/downloads/lynk-logo-pack.zip",
    filename: "lynk-logo-pack.zip",
  },
  {
    icon: Palette,
    name: "Color Tokens",
    meta: "JSON · 12 KB",
    href: "/downloads/lynk-color-tokens.json",
    filename: "lynk-color-tokens.json",
  },
  {
    icon: Type,
    name: "Font Files",
    meta: "ZIP · 3 MB",
    href: "/downloads/lynk-font-files.zip",
    filename: "lynk-font-files.zip",
  },
  {
    icon: CreditCard,
    name: "Stationery Templates",
    meta: "PDF · 9 MB",
    href: "/downloads/lynk-stationery-templates.pdf",
    filename: "lynk-stationery-templates.pdf",
  },
  {
    icon: FileText,
    name: "Corporate Letterhead",
    meta: "HTML · 8 KB",
    href: "/downloads/lynk-letterhead.html",
    filename: "lynk-letterhead.html",
  },
  {
    icon: Mail,
    name: "Email Signatures",
    meta: "HTML · 4 KB",
    href: "/downloads/lynk-email-signatures.html",
    filename: "lynk-email-signatures.html",
  },
];

export function DownloadAssets() {
  const [exporterLogo, setExporterLogo] = useState<"primary" | "inverted" | "mark">("primary");
  const [exporterWidth, setExporterWidth] = useState(600);
  const [exporterBg, setExporterBg] = useState<"transparent" | "black" | "lime">("transparent");
  const [exporterFormat, setExporterFormat] = useState<"svg" | "png">("png");

  const exporterHeight =
    exporterLogo === "mark" ? exporterWidth : Math.round((exporterWidth * 64) / 180);

  const handleExport = () => {
    let svgContent = "";
    const isLimeBg = exporterBg === "lime";
    const isBlackBg = exporterBg === "black";

    let strokeColor = "#C6F542"; // Default lime
    let textColor = "#F7F7F7"; // Default white text

    if (exporterLogo === "inverted" || isLimeBg) {
      strokeColor = "#0A0A0A";
      textColor = "#0A0A0A";
    }

    const widthAttr = exporterWidth;
    const heightAttr = exporterHeight;
    const viewBox = exporterLogo === "mark" ? "0 0 64 64" : "0 0 180 64";

    let innerContent = "";

    if (isBlackBg) {
      innerContent += `<rect width="100%" height="100%" fill="#0A0A0A" />`;
    } else if (isLimeBg) {
      innerContent += `<rect width="100%" height="100%" fill="#C6F542" />`;
    }

    if (exporterLogo === "mark") {
      innerContent += `
        <g stroke="${strokeColor}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M15 15 L32 34" />
          <path d="M32 34 L51 13" />
          <path d="M51 13 L41 13 M51 13 L51 23" />
          <path d="M32 34 L32 51" />
        </g>
        <circle cx="32" cy="34" r="5.5" fill="${strokeColor}" />
      `;
    } else {
      innerContent += `
        <g stroke="${strokeColor}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <path d="M15 15 L32 34" />
          <path d="M32 34 L51 13" />
          <path d="M51 13 L41 13 M51 13 L51 23" />
          <path d="M32 34 L32 51" />
        </g>
        <circle cx="32" cy="34" r="5.5" fill="${strokeColor}" />
        <text x="74" y="42" font-family="'Space Grotesk', sans-serif" font-size="26" font-weight="900" letter-spacing="-1" fill="${textColor}">
          LYNK<tspan fill="${strokeColor}" font-size="16" dy="-10">®</tspan>
        </text>
      `;
    }

    svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${widthAttr}" height="${heightAttr}">${innerContent}</svg>`;

    if (exporterFormat === "svg") {
      const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `lynk-logo-${widthAttr}x${heightAttr}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast.success("Vector SVG exported successfully!");
    } else {
      const canvas = document.createElement("canvas");
      canvas.width = widthAttr;
      canvas.height = heightAttr;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = new Image();
      const svgBlob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      img.onload = () => {
        ctx.drawImage(img, 0, 0, widthAttr, heightAttr);
        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = `lynk-logo-${widthAttr}x${heightAttr}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        toast.success("High-resolution PNG exported successfully!");
      };

      img.src = url;
    }
  };

  return (
    <SectionShell
      id="download"
      num="17"
      eyebrow="Download Assets"
      title={
        <>
          Grab it. <span className="text-lime">Go build.</span>
        </>
      }
      intro="Everything you need to represent LYNK correctly — production-ready and version-locked."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((a, i) => (
          <Reveal key={a.name} delay={i * 0.05}>
            <a
              href={a.href}
              download={a.filename}
              className="group flex w-full items-center gap-4 rounded-2xl border border-border bg-surface p-5 text-left transition-colors hover:border-lime/50 text-foreground no-underline"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/15 text-lime">
                <a.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-foreground">{a.name}</p>
                <p className="font-mono text-xs text-muted-foreground">{a.meta}</p>
              </div>
              <Download className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-lime" />
            </a>
          </Reveal>
        ))}
      </div>

      {/* Asset Exporter Sandbox */}
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6">
          <h4 className="font-display text-lg font-bold">Custom Asset Exporter</h4>
          <p className="text-sm text-muted-foreground mt-1">
            Generate and export the LYNK logo in custom width and heights, transparent or filled
            backgrounds. Proportions are automatically locked.
          </p>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
            {/* Exporter Controls */}
            <div className="space-y-4 flex flex-col justify-center">
              {/* Logo Style */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Logo Style
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "primary", label: "Primary" },
                      { id: "inverted", label: "Inverted (Black)" },
                      { id: "mark", label: "Mark Only" },
                    ] as const
                  ).map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setExporterLogo(style.id)}
                      className={cn(
                        "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        exporterLogo === style.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {style.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Background Style */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Background Fill
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "transparent", label: "Transparent" },
                      { id: "black", label: "Solid Black" },
                      { id: "lime", label: "Solid Lime" },
                    ] as const
                  ).map((bg) => (
                    <button
                      key={bg.id}
                      onClick={() => setExporterBg(bg.id)}
                      className={cn(
                        "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        exporterBg === bg.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {bg.label.split(" ")[1] || bg.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format Selector */}
              <div className="space-y-2">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Format
                </span>
                <div className="flex gap-2">
                  {(
                    [
                      { id: "png", label: "Raster PNG" },
                      { id: "svg", label: "Vector SVG" },
                    ] as const
                  ).map((fmt) => (
                    <button
                      key={fmt.id}
                      onClick={() => setExporterFormat(fmt.id)}
                      className={cn(
                        "flex-1 border px-2.5 py-1.5 text-xs rounded-lg font-medium transition-colors cursor-pointer",
                        exporterFormat === fmt.id
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Width Slider */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-xs text-muted-foreground">
                  <span className="uppercase tracking-widest">Custom Width</span>
                  <span>{exporterWidth}px</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="1600"
                  step="50"
                  value={exporterWidth}
                  onChange={(e) => setExporterWidth(Number(e.target.value))}
                  className="w-full h-1 bg-surface-2 rounded-lg appearance-none cursor-pointer accent-lime"
                />
                <span className="text-[10px] text-muted-foreground block text-right mt-1">
                  Locked Resolution: {exporterWidth} x {exporterHeight}px
                </span>
              </div>

              {/* Export Trigger */}
              <button
                onClick={handleExport}
                className="w-full rounded-xl bg-lime px-4 py-3 text-xs font-bold text-primary-foreground transition-all hover:bg-lime-dim active:scale-95 cursor-pointer"
              >
                Export Custom Asset
              </button>
            </div>

            {/* Preview Area */}
            <div className="flex flex-col items-center justify-center p-8 bg-[#0D0D0D] border border-border/40 rounded-xl min-h-[300px] relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

              {/* Simulated Canvas Box */}
              <div
                className={cn(
                  "relative flex items-center justify-center p-8 border border-border/30 rounded-lg transition-colors duration-300 max-w-[90%] shadow-lg",
                  exporterBg === "black"
                    ? "bg-[#0A0A0A]"
                    : exporterBg === "lime"
                      ? "bg-lime"
                      : "bg-transparent border-dashed",
                )}
                style={{
                  width: exporterLogo === "mark" ? "140px" : "280px",
                  aspectRatio: exporterLogo === "mark" ? "1/1" : "180/64",
                }}
              >
                {exporterLogo === "primary" && (
                  <LynkLogo
                    markClassName={cn(exporterBg === "lime" ? "text-[#0A0A0A]" : "text-lime")}
                    className={cn(exporterBg === "lime" ? "text-[#0A0A0A]" : "text-foreground")}
                    showR={true}
                  />
                )}
                {exporterLogo === "inverted" && (
                  <LynkLogo
                    markClassName="text-[#0A0A0A]"
                    className="text-[#0A0A0A]"
                    showR={true}
                  />
                )}
                {exporterLogo === "mark" && (
                  <LynkMark
                    className={cn(
                      "h-16 w-16",
                      exporterBg === "lime" || exporterLogo === "inverted"
                        ? "text-[#0A0A0A]"
                        : "text-lime",
                    )}
                  />
                )}
              </div>
              <span className="font-mono text-[9px] text-muted-foreground/60 uppercase tracking-widest mt-4">
                Aspect Locked Preview
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="glow-ring mt-8 flex flex-col items-center gap-5 rounded-3xl bg-lime px-6 py-12 text-center text-primary-foreground">
          <LynkMark className="h-12 w-12 text-background" />
          <h3 className="font-display text-3xl font-bold md:text-4xl">
            Download the complete LYNK kit
          </h3>
          <p className="max-w-md text-sm font-medium opacity-80">
            One archive, every asset. Keep the brand consistent everywhere it shows up.
          </p>
          <a
            href="/downloads/lynk-brand-kit.zip"
            download="lynk-brand-kit.zip"
            className="flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-bold text-foreground transition-all hover:bg-background/90 active:scale-95 no-underline"
          >
            <Download className="h-4 w-4" /> Download all assets
          </a>
        </div>
      </Reveal>

      <footer className="mt-16 flex flex-col items-center gap-2 border-t border-border pt-8 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        <LynkLogo markClassName="h-5 w-5" className="text-base" />
        <span>© {new Date().getFullYear()} LYNK · Brand Guidelines v1.0</span>
      </footer>
    </SectionShell>
  );
}
