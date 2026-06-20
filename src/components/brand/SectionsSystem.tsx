import { useState } from "react";
import { motion } from "motion/react";
import { Package, MapPin, ArrowRight, Search, Star, RefreshCw } from "lucide-react";
import { Reveal, SectionShell, Card } from "./primitives";
import { toast } from "sonner";

export function UISystem() {
  const [toggle, setToggle] = useState(true);
  const [tab, setTab] = useState("track");
  const [rating, setRating] = useState(4);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMatch, setSearchMatch] = useState(true);

  const handleToggle = () => {
    const nextVal = !toggle;
    setToggle(nextVal);
    toast.info(
      `Demonstration state: ${nextVal ? "ENABLED (Neon Lime Glow)" : "DISABLED (Muted Carbon)"}`,
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const query = searchQuery.toLowerCase().trim();
    if (
      query.includes("48213") ||
      query.includes("lynk") ||
      query === "express" ||
      query === "order"
    ) {
      setSearchMatch(true);
      toast.success("Order #LYNK-48213 located. Live tracking telemetry active.");
    } else {
      setSearchMatch(false);
      toast.error(
        `Telemetry search error: "${searchQuery}" is not registered. Try searching "48213".`,
      );
    }
  };

  const handleRate = (n: number) => {
    setRating(n);
    toast.success(`Rating recorded: ${n} star${n > 1 ? "s" : ""} for courier Sara Idris.`);
  };

  const resetTracker = () => {
    setSearchQuery("");
    setSearchMatch(true);
    toast.info("Tracker reset to standard active order.");
  };

  return (
    <SectionShell
      id="ui"
      num="09"
      eyebrow="UI Design System"
      title={
        <>
          A kit that <span className="text-lime">ships</span>.
        </>
      }
      intro="Components are dark-first with lime as the single action color. Generous radii, clear focus, and motion that confirms every tap."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Buttons & controls */}
        <Reveal>
          <Card className="space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Buttons
              </span>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  onClick={() => toast.success("Primary action triggered")}
                  className="rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:bg-lime-dim active:scale-95 cursor-pointer"
                >
                  Primary
                </button>
                <button
                  onClick={() => toast.info("Secondary action triggered")}
                  className="rounded-full border border-lime/50 px-5 py-2.5 text-sm font-bold text-lime transition-all hover:bg-lime/10 active:scale-95 cursor-pointer"
                >
                  Secondary
                </button>
                <button
                  onClick={() => toast("Ghost action triggered")}
                  className="rounded-full bg-surface-2 px-5 py-2.5 text-sm font-bold transition-all hover:bg-graphite active:scale-95 cursor-pointer"
                >
                  Ghost
                </button>
                <button
                  onClick={() => toast.success("Courier route tracking initiated")}
                  className="flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:bg-lime-dim active:scale-95 cursor-pointer"
                >
                  Track <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Input
              </span>
              <form
                onSubmit={handleSearch}
                className="mt-3 flex items-center gap-2 rounded-xl border border-input bg-background px-4 py-3 focus-within:border-lime transition-colors"
              >
                <Search className="h-4 w-4 text-muted-foreground" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Track order # (e.g. 48213)…"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground text-foreground"
                />
                {searchQuery && (
                  <button
                    type="submit"
                    className="text-xs font-mono text-lime hover:underline cursor-pointer"
                  >
                    SEARCH
                  </button>
                )}
              </form>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Toggle Switch
              </span>
              <button
                onClick={handleToggle}
                className={`relative h-7 w-12 rounded-full transition-colors cursor-pointer ${toggle ? "bg-lime" : "bg-surface-2"}`}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`absolute top-1 h-5 w-5 rounded-full ${toggle ? "right-1 bg-background" : "left-1 bg-muted-foreground"}`}
                />
              </button>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Badges
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-bold text-lime">
                  In transit
                </span>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-bold text-muted-foreground">
                  Pending
                </span>
                <span className="rounded-full bg-foreground px-3 py-1 text-xs font-bold text-background">
                  Delivered
                </span>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Live order card preview */}
        <Reveal delay={0.1}>
          <Card className="bg-background">
            <div className="flex gap-2 rounded-full bg-surface p-1">
              {[
                ["track", "Track"],
                ["details", "Details"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`relative flex-1 rounded-full px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${tab === id ? "text-primary-foreground" : "text-muted-foreground"}`}
                >
                  {tab === id && (
                    <motion.span
                      layoutId="ui-tab"
                      className="absolute inset-0 -z-0 rounded-full bg-lime"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              ))}
            </div>

            {searchMatch ? (
              <>
                <div className="mt-5 flex items-center gap-3 rounded-xl bg-surface p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/15">
                    <Package className="h-5 w-5 text-lime" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold">Order #LYNK-48213</p>
                    <p className="text-xs text-muted-foreground">2 items · Express</p>
                  </div>
                  <span className="rounded-full bg-lime/15 px-3 py-1 text-xs font-bold text-lime">
                    12 min
                  </span>
                </div>

                {tab === "track" ? (
                  <div className="mt-4 space-y-4 rounded-xl bg-surface p-4">
                    {["Picked up", "On the way", "Arriving"].map((step, i) => (
                      <div key={step} className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${i <= 1 ? "bg-lime text-background" : "border border-border text-muted-foreground"}`}
                        >
                          {i + 1}
                        </span>
                        <span
                          className={`text-sm ${i <= 1 ? "font-medium" : "text-muted-foreground"}`}
                        >
                          {step}
                        </span>
                        {i === 1 && <MapPin className="ml-auto h-4 w-4 animate-pulse text-lime" />}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3.5 rounded-xl bg-surface p-4">
                    <div>
                      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                        Courier Partner
                      </p>
                      <p className="font-bold text-sm mt-0.5">Sara Idris (ID #4821)</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                        Delivery Mode
                      </p>
                      <p className="font-bold text-sm mt-0.5 text-lime">
                        Express Last-Mile (E-Bike)
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                        Route details
                      </p>
                      <p className="font-bold text-sm mt-0.5">Silicon Hub-B &rarr; Downtown Core</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
                        Weight & Specs
                      </p>
                      <p className="font-bold text-sm mt-0.5">1.2 kg · Waterproof Shield wrap</p>
                    </div>
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between rounded-xl bg-surface p-4">
                  <span className="text-sm text-muted-foreground">Rate your courier</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => handleRate(n)}
                        className="p-0.5 hover:scale-125 transition-transform cursor-pointer focus:outline-none"
                      >
                        <Star
                          className={`h-4 w-4 ${n <= rating ? "fill-lime text-lime" : "text-muted-foreground"}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-5 flex flex-col items-center justify-center py-10 text-center rounded-xl bg-surface p-4">
                <Package className="h-12 w-12 text-muted-foreground/45 animate-bounce mb-3" />
                <p className="font-bold text-foreground">Order Not Found</p>
                <p className="text-xs text-muted-foreground mt-1 max-w-[220px]">
                  No active route matches this order ID. Try searching "48213" or "lynk".
                </p>
                <button
                  onClick={resetTracker}
                  className="mt-5 flex items-center gap-1.5 text-xs font-mono text-lime border border-lime/30 rounded-full px-3.5 py-1.5 hover:bg-lime/10 transition-colors active:scale-95 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" /> Reset Tracker
                </button>
              </div>
            )}
          </Card>
        </Reveal>
      </div>
    </SectionShell>
  );
}

export function BrandMotion() {
  const [playCount, setPlayCount] = useState(0);

  const triggerAnimation = () => {
    setPlayCount((prev) => prev + 1);
  };

  return (
    <SectionShell
      id="motion"
      num="10"
      eyebrow="Brand Motion"
      title={
        <>
          Momentum in <span className="text-lime">every</span> pixel.
        </>
      }
      intro="LYNK motion is purposeful, energetic, and clean. We use motion to confirm actions instantly, transition views seamlessly, and represent delivery telemetry accurately."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Card className="space-y-4">
          <h4 className="font-display text-lg font-bold">Motion Principles</h4>
          <div className="space-y-3.5">
            <div>
              <h5 className="font-display font-bold text-sm text-lime">01. Swift Over Subtle</h5>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                Animations should confirm interactions instantly. Transition times hover between
                150ms and 300ms.
              </p>
            </div>
            <div>
              <h5 className="font-display font-bold text-sm text-lime">02. Springs for UI</h5>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                Use spring physics for user-triggered cards, toggles, and buttons. It feels organic
                and responsive.
              </p>
            </div>
            <div>
              <h5 className="font-display font-bold text-sm text-lime">03. Linear for Telemetry</h5>
              <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                Use smooth, linear transitions for progress bars and delivery map markers to show
                real-time telemetry.
              </p>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-display text-lg font-bold">Easing Simulator</h4>
              <button
                onClick={triggerAnimation}
                className="rounded-full bg-lime px-4 py-1.5 text-xs font-bold text-primary-foreground transition-all hover:bg-lime-dim active:scale-95 cursor-pointer"
              >
                Run Telemetry Demo
              </button>
            </div>

            {/* Animation tracks */}
            <div className="space-y-6">
              {/* Spring Track */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  <span>Spring (UI & Taps)</span>
                  <span className="text-lime">Stiff: 180 · Damp: 12</span>
                </div>
                <div className="relative h-10 w-full rounded-lg bg-background border border-border/40 p-1 flex items-center overflow-hidden">
                  <motion.div
                    key={`spring-${playCount}`}
                    initial={{ x: 0 }}
                    animate={{ x: playCount > 0 ? "calc(100% - 32px)" : 0 }}
                    transition={{ type: "spring", stiffness: 180, damping: 12 }}
                    className="absolute h-8 w-8 rounded-md bg-lime flex items-center justify-center text-primary-foreground font-bold text-xs"
                  >
                    SPR
                  </motion.div>
                </div>
              </div>

              {/* Swift Ease Track */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  <span>Swift Ease (Views)</span>
                  <span className="text-lime">cubic-bezier(.16, 1, .3, 1)</span>
                </div>
                <div className="relative h-10 w-full rounded-lg bg-background border border-border/40 p-1 flex items-center overflow-hidden">
                  <motion.div
                    key={`ease-${playCount}`}
                    initial={{ x: 0 }}
                    animate={{ x: playCount > 0 ? "calc(100% - 32px)" : 0 }}
                    transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.8 }}
                    className="absolute h-8 w-8 rounded-md bg-surface-2 border border-lime/30 text-lime flex items-center justify-center font-bold text-xs"
                  >
                    SWF
                  </motion.div>
                </div>
              </div>

              {/* Telemetry Linear Track */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  <span>Linear (Tracking Progress)</span>
                  <span className="text-lime">Duration: 1.8s · Constant</span>
                </div>
                <div className="relative h-10 w-full rounded-lg bg-background border border-border/40 p-1 flex items-center overflow-hidden">
                  <motion.div
                    key={`linear-${playCount}`}
                    initial={{ x: 0 }}
                    animate={{ x: playCount > 0 ? "calc(100% - 32px)" : 0 }}
                    transition={{ ease: "linear", duration: 1.8 }}
                    className="absolute h-8 w-8 rounded-md bg-foreground text-background flex items-center justify-center font-bold text-xs"
                  >
                    LIN
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-border pt-4 font-mono text-[10px] text-muted-foreground">
            👉 Tap "Run Telemetry Demo" to see how each easing curve accelerates and stops.
          </div>
        </Card>
      </div>
    </SectionShell>
  );
}
