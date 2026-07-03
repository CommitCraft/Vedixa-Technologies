import Link from "next/link";

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-background/75 backdrop-blur-2xl">
      <div className="section-shell grid gap-10 py-10 md:grid-cols-[1.3fr_0.7fr] md:items-end">
        <div className="space-y-4">
          <p className="font-display text-2xl font-medium tracking-tight text-foreground">
            Vedixa Technologies builds software systems and spatial experiences with one team.
          </p>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            Premium delivery across software development, AI, cloud, web, mobile, architecture,
            interior design, BIM, visualization, and project management.
          </p>
        </div>

        <div className="space-y-4 md:text-right">
          <nav className="flex flex-wrap gap-3 md:justify-end" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-border/60 px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">
            hello@vedixa.com · Global delivery · Remote-first studio
          </p>
        </div>
      </div>

      <div className="section-shell flex flex-col gap-3 border-t border-border/50 py-5 text-xs uppercase tracking-[0.24em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Vedixa Technologies</p>
        <p>Software, AI, cloud, architecture, and BIM under one roof.</p>
      </div>
    </footer>
  );
}