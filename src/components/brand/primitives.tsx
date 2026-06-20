import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const SECTIONS = [
  { id: "cover", label: "Cover", num: "00" },
  { id: "story", label: "Brand Story", num: "01" },
  { id: "mission", label: "Mission & Vision", num: "02" },
  { id: "voice", label: "Brand Voice", num: "03" },
  { id: "photography", label: "Photography Guidelines", num: "04" },
  { id: "logo", label: "Logo System", num: "05" },
  { id: "color", label: "Color System", num: "06" },
  { id: "typography", label: "Typography", num: "07" },
  { id: "iconography", label: "Iconography", num: "08" },
  { id: "ui", label: "UI Design System", num: "09" },
  { id: "motion", label: "Brand Motion", num: "10" },
  { id: "vehicle", label: "Vehicle Branding", num: "11" },
  { id: "uniforms", label: "Uniforms", num: "12" },
  { id: "merchandise", label: "Merchandise Configurator", num: "13" },
  { id: "stationery", label: "Stationery", num: "14" },
  { id: "social", label: "Social Templates", num: "15" },
  { id: "mockups", label: "Mockups", num: "16" },
  { id: "download", label: "Download Assets", num: "17" },
] as const;

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionShell({
  id,
  num,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  num: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-4 border-t border-border px-6 py-20 md:px-16 md:py-28", className)}
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-lime">
            <span>{num}</span>
            <span className="h-px w-8 bg-lime/40" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {title}
          </h2>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
          )}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}

export function Card({
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-border bg-surface p-6 transition-colors",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
