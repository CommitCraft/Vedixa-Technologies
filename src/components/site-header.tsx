"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/70 backdrop-blur-2xl">
      <div suppressHydrationWarning className="section-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-foreground text-background shadow-[0_16px_40px_rgba(16,17,20,0.18)] transition-transform duration-300 group-hover:-translate-y-0.5 dark:bg-background dark:text-foreground">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="leading-none">
            <span className="font-display block text-lg font-medium tracking-[0.24em] uppercase text-foreground">
              Vedixa
            </span>
            <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Technologies
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div suppressHydrationWarning className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex" variant="outline">
            <Link href="#contact">Start a project</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-11 w-11 rounded-full border border-border/60 bg-background/70 lg:hidden"
            onClick={() => setOpen((state) => !state)}
            aria-label={open ? "Close navigation" : "Open navigation"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            className="border-t border-border/50 bg-background/95 lg:hidden"
          >
            <div className="section-shell py-5">
              <div className="grid gap-2">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "rounded-2xl border border-border/60 px-4 py-3 text-sm font-medium transition-colors hover:bg-muted/70",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Button asChild className="mt-4 w-full" variant="accent">
                <Link href="#contact" onClick={() => setOpen(false)}>
                  Start a project
                </Link>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}