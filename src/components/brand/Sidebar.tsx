import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { LynkLogo } from "./LynkLogo";
import { SECTIONS } from "./primitives";

function useScrollSpy() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] },
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function NavList({ active, onNavigate }: { active: string; onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5">
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={onNavigate}
            className={cn(
              "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-0 -z-10 rounded-lg bg-surface"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span
              className={cn(
                "font-mono text-[10px] tabular-nums transition-colors",
                isActive ? "text-lime" : "text-muted-foreground/60",
              )}
            >
              {s.num}
            </span>
            <span className="font-medium">{s.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const active = useScrollSpy();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-border bg-background/80 px-5 py-7 backdrop-blur lg:flex">
        <a href="#cover" className="mb-8 px-1">
          <LynkLogo />
        </a>
        <div className="flex-1 overflow-y-auto pr-1">
          <NavList active={active} />
        </div>
        <div className="mt-6 border-t border-border px-3 pt-5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Brand Book · v1.0
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background/90 px-5 py-4 backdrop-blur lg:hidden">
        <a href="#cover">
          <LynkLogo />
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open navigation"
          className="rounded-lg border border-border p-2 text-foreground"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <LynkLogo />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="rounded-lg border border-border p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[calc(100vh-64px)] overflow-y-auto p-5">
              <NavList active={active} onNavigate={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
