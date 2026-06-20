import { useState } from "react";
import { motion } from "motion/react";
import {
  Target,
  Eye,
  Compass,
  Heart,
  Sparkles,
  Gauge,
  MessageSquare,
  Check,
  X,
  Camera,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { Reveal, SectionShell, Card } from "./primitives";

export function BrandStory() {
  return (
    <SectionShell
      id="story"
      num="01"
      eyebrow="Brand Story"
      title={
        <>
          Built to <span className="text-lime">connect</span> the last mile.
        </>
      }
      intro="LYNK started with a simple frustration: deliveries felt like black boxes. We rebuilt the experience around a single idea — every package, person and place deserves to be linked in real time."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal delay={0.05}>
          <Card className="h-full">
            <span className="font-mono text-xs text-lime">2019</span>
            <h3 className="mt-3 font-display text-xl font-bold">The spark</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Three couriers and one whiteboard. The mission: make tracking feel alive, not like
              refreshing a page.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.12}>
          <Card className="h-full">
            <span className="font-mono text-xs text-lime">2022</span>
            <h3 className="mt-3 font-display text-xl font-bold">The network</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A live mesh of riders, hubs and partners — one tap links sender, driver and door.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.19}>
          <Card className="h-full">
            <span className="font-mono text-xs text-lime">Today</span>
            <h3 className="mt-3 font-display text-xl font-bold">The standard</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Millions of links made daily. LYNK is the rhythm of the modern city moving its goods.
            </p>
          </Card>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="glow-ring mt-8 rounded-2xl bg-surface p-8 md:p-12">
          <p className="font-display text-2xl font-medium leading-snug md:text-4xl">
            “We don't just move boxes. We close the distance between{" "}
            <span className="text-lime">want</span> and <span className="text-lime">have</span>.”
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            — The LYNK Manifesto
          </p>
        </div>
      </Reveal>
    </SectionShell>
  );
}

const values = [
  { icon: Gauge, title: "Speed", desc: "Every second counts. We design for momentum." },
  { icon: Heart, title: "Trust", desc: "Visible at every step. No black boxes, ever." },
  { icon: Sparkles, title: "Clarity", desc: "Bold, simple, unmistakable. Like our color." },
  { icon: Compass, title: "Reach", desc: "From dense cities to quiet streets." },
];

export function Mission() {
  return (
    <SectionShell
      id="mission"
      num="02"
      eyebrow="Mission & Vision"
      title={
        <>
          Where we're <span className="text-lime">going</span>.
        </>
      }
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glow-ring flex h-full flex-col rounded-2xl bg-lime p-8 text-primary-foreground md:p-10">
            <Target className="h-9 w-9" />
            <h3 className="mt-6 font-display text-2xl font-bold">Mission</h3>
            <p className="mt-3 text-lg font-medium leading-relaxed">
              To make delivery instant, transparent and effortless for everyone — linking every
              sender to every recipient with zero friction.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col rounded-2xl border border-lime/30 bg-surface p-8 md:p-10">
            <Eye className="h-9 w-9 text-lime" />
            <h3 className="mt-6 font-display text-2xl font-bold">Vision</h3>
            <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
              A world where anything you need is one tap and a short wait away — powered by the most
              trusted logistics network on the planet.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.06}>
            <Card className="group h-full hover:border-lime/40">
              <v.icon className="h-7 w-7 text-lime transition-transform group-hover:scale-110" />
              <h4 className="mt-4 font-display text-lg font-bold">{v.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}

export function BrandVoice() {
  const [activeTab, setActiveTab] = useState<"notifications" | "delays" | "errors">(
    "notifications",
  );

  const voiceExamples = {
    notifications: {
      category: "Push Notifications",
      doText: "Your courier, Sara, is 2 minutes away with your lunch! 🚴‍♂️",
      dontText:
        "Delivery partner ID #4821 is approaching coordinates within the specified threshold.",
      rationale:
        "Keep it human, personal, and excite the customer. Skip robotic operational codes.",
    },
    delays: {
      category: "System Delays",
      doText:
        "Traffic is heavy today. We're running 5 mins late, but we're moving as fast as safely possible!",
      dontText:
        "Alert: An unexpected logistics transport delay has occurred at route segment B-12.",
      rationale:
        "Be transparent and honest. Address delays with empathy and human phrasing rather than system error codes.",
    },
    errors: {
      category: "Error States",
      doText: "Looks like this link is broken. Let's get you back on track.",
      dontText: "Error 404: The requested resource directory was not found on this server.",
      rationale: "Avoid dry technical jargon. Pivot the user immediately back to their journey.",
    },
  };

  const traits = [
    {
      title: "Energetic",
      desc: "We drive progress. Our language is active, moving, and positive.",
    },
    {
      title: "Clear",
      desc: "No complex logistics jargon. Simple, brief, and straight to the point.",
    },
    { title: "Reliable", desc: "Honest, real-time communication. Transparent and reassuring." },
    { title: "Empathetic", desc: "We understand the city's pulse and value people's time." },
  ];

  return (
    <SectionShell
      id="voice"
      num="03"
      eyebrow="Brand Voice & Tone"
      title={
        <>
          Talk like a <span className="text-lime">human</span>, move like a bolt.
        </>
      }
      intro="Our voice is swift, clear, and reassuring. We write to keep the customer connected, never confused. No complex jargon, no robotic alerts."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold">Voice Traits</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {traits.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.05}>
                <Card className="hover:border-lime/30">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-lime" />
                    <h4 className="font-display font-bold text-base">{t.title}</h4>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className="font-display text-xl font-bold">Interactive Copywriting Guide</h3>
          <Card className="flex-1 flex flex-col justify-between">
            <div>
              {/* Tab Selector */}
              <div className="flex gap-2 rounded-full bg-background p-1">
                {(Object.keys(voiceExamples) as Array<keyof typeof voiceExamples>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveTab(key)}
                    className={`relative flex-1 rounded-full py-2 text-xs font-bold transition-colors cursor-pointer ${
                      activeTab === key ? "text-primary-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {activeTab === key && (
                      <motion.span
                        layoutId="voice-tab"
                        className="absolute inset-0 rounded-full bg-lime"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{voiceExamples[key].category}</span>
                  </button>
                ))}
              </div>

              {/* Do vs Don't Display */}
              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-lime/20 bg-lime/5 p-4">
                  <div className="flex items-center gap-2 text-lime mb-2">
                    <Check className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                      What to say (Do)
                    </span>
                  </div>
                  <p className="font-display text-sm font-medium leading-relaxed">
                    "{voiceExamples[activeTab].doText}"
                  </p>
                </div>

                <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4">
                  <div className="flex items-center gap-2 text-destructive mb-2">
                    <X className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-widest font-bold">
                      What to avoid (Don't)
                    </span>
                  </div>
                  <p className="font-display text-sm text-muted-foreground leading-relaxed">
                    "{voiceExamples[activeTab].dontText}"
                  </p>
                </div>
              </div>
            </div>

            {/* Rationale */}
            <div className="mt-6 border-t border-border pt-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground block">
                Rationale
              </span>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                {voiceExamples[activeTab].rationale}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </SectionShell>
  );
}

export function PhotographyGuidelines() {
  return (
    <SectionShell
      id="photography"
      num="04"
      eyebrow="Photography Guidelines"
      title={
        <>
          Capture the <span className="text-lime">real</span> city.
        </>
      }
      intro="Our imagery is authentic, active, and filled with environmental texture. We show real riders, real streets, and real natural lighting."
    >
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal>
          <Card className="h-full">
            <Camera className="h-8 w-8 text-lime" />
            <h3 className="mt-4 font-display text-xl font-bold">Dynamic Motion</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Images should feel active, not static. Capture couriers weaving through traffic with
              natural motion blur. Avoid clean studio staging.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.08}>
          <Card className="h-full">
            <Zap className="h-8 w-8 text-lime" />
            <h3 className="mt-4 font-display text-xl font-bold">Authentic Light</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Prioritize natural sunlight or moody neon cityscapes at night. Never use sterile,
              high-key studio flashes or heavy color filtering.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.16}>
          <Card className="h-full">
            <Heart className="h-8 w-8 text-lime" />
            <h3 className="mt-4 font-display text-xl font-bold">Human Truth</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Show actual couriers checking maps or the genuine expression of a customer receiving
              their package. Never use obviously posed stock actors.
            </p>
          </Card>
        </Reveal>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="rounded-2xl border border-lime/30 bg-surface overflow-hidden">
            {/* Visual Example representing DO */}
            <div className="relative aspect-[16/9] grid-bg flex items-center justify-center p-6 border-b border-border">
              {/* Custom SVG Illustration of a Courier in Motion */}
              <svg
                className="h-32 w-auto text-lime"
                viewBox="0 0 200 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Speed lines */}
                <path
                  d="M10 25 H50 M15 50 H35 M5 75 H45"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.3"
                />
                {/* E-Bike simplified sketch */}
                <circle cx="90" cy="70" r="18" stroke="currentColor" strokeWidth="3" />
                <circle cx="150" cy="70" r="18" stroke="currentColor" strokeWidth="3" />
                <path
                  d="M90 70 L115 45 L150 70 M115 45 L110 25 H125"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Rider silhouette in active forward tilt */}
                <circle cx="112" cy="18" r="7" fill="currentColor" />
                <path
                  d="M112 25 L108 45 L98 62"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d="M112 27 L125 40 L138 43"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute top-4 left-4 rounded-full bg-lime/10 px-3 py-1 border border-lime/20 flex items-center gap-1.5">
                <Check className="h-3 w-3 text-lime" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-lime font-bold">
                  USE THIS (Candid / Motion)
                </span>
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-display font-bold text-base text-lime">Environmental & Real</h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Focus on the courier in their natural habitat: bustling streets, rainy evenings, and
                gritty asphalt. Visual stories that feel captured in the moment.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-destructive/25 bg-surface overflow-hidden">
            {/* Visual Example representing AVOID */}
            <div className="relative aspect-[16/9] bg-background flex items-center justify-center p-6 border-b border-border">
              {/* Crossed out artificial posed stock illustration */}
              <svg
                className="h-32 w-auto text-muted-foreground/30"
                viewBox="0 0 200 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Staged model standing straight */}
                <circle cx="100" cy="25" r="12" stroke="currentColor" strokeWidth="3" />
                <path
                  d="M100 37 L100 80 M100 48 L80 60 M100 48 L120 60"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Fake delivery box */}
                <rect
                  x="90"
                  y="52"
                  width="20"
                  height="15"
                  rx="2"
                  fill="currentColor"
                  opacity="0.3"
                />
                {/* Big warning slash */}
                <path
                  d="M40 85 L160 15"
                  stroke="#ef4444"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
              <div className="absolute top-4 left-4 rounded-full bg-destructive/10 px-3 py-1 border border-destructive/20 flex items-center gap-1.5">
                <AlertTriangle className="h-3 w-3 text-destructive" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-destructive font-bold">
                  AVOID (Staged / Posed)
                </span>
              </div>
            </div>
            <div className="p-5">
              <h4 className="font-display font-bold text-base text-destructive">
                Staged Studio Stock
              </h4>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
                Avoid clean studio backgrounds, models with fake smiles, pristine t-shirts, and
                artificial studio lightning. It destroys the trust of our telemetry.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
