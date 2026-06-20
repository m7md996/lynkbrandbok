import { motion } from "motion/react";
import { ArrowDown, Package, Zap, MapPin } from "lucide-react";
import { LynkMark } from "./LynkLogo";

export function Hero() {
  return (
    <section
      id="cover"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 md:px-16"
    >
      {/* backdrop */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-lime/20 blur-[140px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-lime/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.4em] text-lime"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
          Brand Guidelines Portal
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <LynkMark className="h-20 w-20 text-lime" glow />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[22vw] font-bold leading-[0.82] tracking-tighter md:text-[15rem]"
        >
          LYNK<span className="text-glow text-lime">.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-6 max-w-xl text-xl leading-relaxed text-muted-foreground md:text-2xl"
        >
          The delivery platform that links it all. This is the complete brand system — every pixel,
          every color, every move.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-widest text-muted-foreground"
        >
          {[
            { icon: Zap, label: "Fast by design" },
            { icon: MapPin, label: "Everywhere" },
            { icon: Package, label: "Every package" },
          ].map((f) => (
            <div key={f.label} className="flex items-center gap-2">
              <f.icon className="h-4 w-4 text-lime" />
              {f.label}
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-lime"
      >
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}
