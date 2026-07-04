import {
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Cloud,
  Code2,
  Compass,
  Cuboid,
  Globe,
  Layers3,
  Move3D,
  Palette,
  PenTool,
  ServerCog,
  Smartphone,
  Sparkles,
  Workflow,
} from "lucide-react";

import { BrandMarquee } from "@/components/brand-marquee";
import { ContactForm } from "@/components/contact-form";
import { HeroCanvas } from "@/components/hero-canvas";
import { MotionSection } from "@/components/motion-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Custom platforms, portals, and internal tools built for reliability, speed, and scale.",
  },
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    description:
      "Practical AI systems for automation, knowledge access, and decision support.",
  },
  {
    icon: Globe,
    title: "Website Development",
    description:
      "High-conversion marketing sites and content systems designed around performance.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Responsive mobile experiences with polished UX and maintainable architectures.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Infrastructure, deployment, and observability patterns that keep products resilient.",
  },
  {
    icon: ServerCog,
    title: "IT Consulting",
    description:
      "Architecture reviews, product planning, delivery guidance, and transformation support.",
  },
  {
    icon: Building2,
    title: "Architecture",
    description:
      "Spatial concepts that balance form, function, light, and technical feasibility.",
  },
  {
    icon: Palette,
    title: "Interior Design",
    description:
      "Material, atmosphere, and flow decisions crafted for elegant lived and work spaces.",
  },
  {
    icon: Compass,
    title: "Planning & BIM",
    description:
      "Structured planning, coordination, and BIM workflows for confident execution.",
  },
  {
    icon: Move3D,
    title: "2D/3D Visualization",
    description:
      "Immersive visuals, technical illustrations, and presentation-ready render narratives.",
  },
  {
    icon: Workflow,
    title: "Project Management",
    description:
      "Clear delivery cadence, stakeholder alignment, and disciplined execution across teams.",
  },
];

const principles = [
  {
    title: "One accountable team",
    description:
      "A single partner for software, systems, and space instead of fragmented delivery.",
  },
  {
    title: "Luxury by restraint",
    description:
      "Clean interfaces, precise motion, and high-trust interactions without visual noise.",
  },
  {
    title: "Built for speed",
    description:
      "Fast-loading, accessible, and modular experiences that feel expensive in the browser.",
  },
];

const projects = [
  {
    tag: "Digital Platform",
    title: "Executive operations portal",
    summary:
      "A unified dashboard experience for planning, approvals, reporting, and team visibility.",
  },
  {
    tag: "Spatial Studio",
    title: "Luxury interior concept suite",
    summary:
      "Mood-led interiors, technical drawings, and premium visuals for stakeholder alignment.",
  },
  {
    tag: "BIM Delivery",
    title: "Coordination-first BIM workflow",
    summary:
      "Structured coordination to reduce friction between concept, compliance, and build stages.",
  },
  {
    tag: "AI Enablement",
    title: "Knowledge assistant for delivery teams",
    summary:
      "Search, summarization, and automation layers that reduce time spent on repeat work.",
  },
];

const process = [
  {
    step: "01",
    title: "Discover",
    description:
      "We define the business objective, design constraints, audience, and success criteria.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We shape the experience, architecture, and delivery plan with rapid iterative reviews.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "We engineer the product, visuals, and systems with production-grade rigor.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "We validate, optimize, and support the handoff so the result is ready for real use.",
  },
];

function HomePage() {
  return (
    <main id="content" className="relative isolate flex-1">
      <section id="top" className="relative overflow-hidden">
        <div
          suppressHydrationWarning
          className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:py-24"
        >
          <HeroCanvas />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(212,175,127,0.18),transparent_34%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(154,216,255,0.12),transparent_34%)]" />

          <div suppressHydrationWarning className="relative z-10 max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Digital + spatial studio
            </div>
            <div className="space-y-6">
              <h1 className="font-display max-w-4xl text-5xl font-medium tracking-tight text-balance sm:text-6xl lg:text-7xl">
                Software, AI, and built environments crafted with the same precision.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                Vedixa Technologies designs premium digital products and spatial experiences for
                teams that want one accountable partner across strategy, engineering, and delivery.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="accent">
                <a href="#contact">
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#services">Explore capabilities</a>
              </Button>
            </div>
            <div suppressHydrationWarning className="grid gap-3 sm:grid-cols-3">
              {principles.map((item) => (
                <div key={item.title} className="glass-panel rounded-3xl p-4">
                  <p className="font-display text-lg font-medium text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div suppressHydrationWarning className="relative z-10 mt-10 lg:mt-0">
            <div suppressHydrationWarning className="glass-panel relative overflow-hidden rounded-4xl p-6 shadow-[0_24px_90px_rgba(15,23,42,0.16)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_35%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%)]" />
              <div className="relative grid gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                      Active disciplines
                    </p>
                    <p className="mt-2 font-display text-3xl font-medium">Premium delivery, end to end.</p>
                  </div>
                  <div className="rounded-full border border-border/60 bg-background/70 p-3">
                    <Move3D className="h-5 w-5 text-accent" />
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Architecture",
                    "Interior design",
                    "AI + software",
                    "BIM + visualization",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-border/60 bg-white/60 p-4 dark:bg-white/5">
                      <p className="text-sm font-medium text-foreground">{item}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Coordinated with digital systems for a smoother handoff.
                      </p>
                    </div>
                  ))}
                </div>
                <div className="rounded-3xl border border-border/60 bg-foreground/95 p-5 text-background dark:border-border/50 dark:bg-white/5 dark:text-foreground">
                  <p className="text-xs uppercase tracking-[0.3em] text-background/70 dark:text-muted-foreground">
                    Delivery mindset
                  </p>
                  <p className="mt-3 text-2xl font-medium leading-tight">
                    Minimal surface. Rich motion. Serious performance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div suppressHydrationWarning className="section-shell relative z-10 pb-8">
          <BrandMarquee />
        </div>
      </section>

      <MotionSection className="section-shell py-20 lg:py-28" delay={0.05}>
        <div id="services" className="space-y-10">
          <SectionHeading
            eyebrow="Services"
            title="Every capability is built to feel coherent, premium, and ready to ship."
            description="From code to concrete, Vedixa Technologies supports a wide spectrum of delivery with a unified design and execution language."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Card key={service.title} className="group border-border/60 transition-transform duration-300 hover:-translate-y-1">
                  <CardHeader className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border/60 bg-background/70 text-accent shadow-sm transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <CardTitle>{service.title}</CardTitle>
                      <CardDescription className="mt-2 text-base leading-7">
                        {service.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell py-8 lg:py-16" delay={0.08}>
        <div id="approach" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Approach"
              title="A disciplined process that keeps the work sharp from concept to launch."
              description="We align business goals, creative direction, and technical execution early so the outcome feels intentional at every layer."
            />
            <div className="rounded-[28px] border border-border/60 bg-background/70 p-5 text-sm leading-7 text-muted-foreground backdrop-blur-xl">
              <p className="text-foreground">
                Vedixa is optimized for clients who need both strategic thinking and polished
                execution without managing multiple vendors.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {process.map((item) => (
              <Card key={item.step} className="border-border/60">
                <CardHeader>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                    {item.step}
                  </p>
                  <CardTitle className="text-2xl">{item.title}</CardTitle>
                  <CardDescription className="text-base leading-7">{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell py-20 lg:py-28" delay={0.1}>
        <div id="projects" className="space-y-10">
          <SectionHeading
            eyebrow="Selected outcomes"
            title="A portfolio lens that spans digital products, interiors, and coordination-heavy delivery."
            description="The work is structured to demonstrate clarity, restraint, and practical value regardless of whether the brief is on screen or on site."
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {projects.map((project) => (
              <Card key={project.title} className="group border-border/60">
                <CardHeader className="gap-4">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      {project.tag}
                    </p>
                    <Layers3 className="h-5 w-5 text-accent transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <CardTitle className="text-3xl">{project.title}</CardTitle>
                  <CardDescription className="text-base leading-7">{project.summary}</CardDescription>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    View details <ArrowUpRight className="h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section-shell py-20 lg:py-28" delay={0.12}>
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="border-border/60">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Why Vedixa
              </p>
              <CardTitle className="text-3xl">One studio, multiple disciplines, a single quality bar.</CardTitle>
              <CardDescription className="text-base leading-7">
                We care about what ships, how it feels, and how confidently it can be handed over.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {[
                  "Luxury-grade visual direction",
                  "Accessible and responsive by default",
                  "Engineering and design decisions aligned early",
                  "Motion and interaction used with intent",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/70 p-4">
                    <Cuboid className="mt-0.5 h-4.5 w-4.5 text-accent" />
                    <p className="text-sm leading-6 text-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/60">
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Delivery notes
              </p>
              <CardTitle className="text-3xl">Production-ready patterns for modern teams.</CardTitle>
              <CardDescription className="text-base leading-7">
                The stack is intentionally narrow: React, TypeScript, Tailwind, motion systems,
                and structured forms that can be extended into a real pipeline.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Core web vitals", "Optimized for fast initial paint and lean client bundles."],
                  ["SEO", "Metadata, sitemap, robots, and share previews are in place."],
                  ["Theming", "Light and dark modes use the same design tokens."],
                  ["Forms", "React Hook Form with a frontend mailto handoff."],
                ].map(([title, copy]) => (
                  <div key={title} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                    <p className="font-medium text-foreground">{title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{copy}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </MotionSection>

      <MotionSection className="section-shell py-20 lg:py-28" delay={0.14}>
        <div id="contact" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Contact"
              title="Start with the outcome you want. We will map the path to get there."
              description="Share the brief, the discipline, or the business problem. We will respond with a clear next step and an honest recommendation."
            />
            <div suppressHydrationWarning className="glass-panel rounded-[28px] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Good fit for
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  "Founders",
                  "Developers",
                  "Architects",
                  "Interior studios",
                  "Enterprise teams",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border/60 bg-background/70 px-4 py-2 text-sm font-medium text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <PenTool className="h-4 w-4 text-accent" />
                Tailored proposals, clear scope, and premium delivery.
              </div>
            </div>
          </div>

          <Card className="border-border/60">
            <CardHeader>
              <CardTitle className="text-3xl">Tell us about the project.</CardTitle>
              <CardDescription className="text-base leading-7">
                A concise brief is enough. We will help refine it.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </MotionSection>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div suppressHydrationWarning className="relative flex min-h-screen flex-col overflow-hidden">
        <ScrollProgress />
        <SiteHeader />
        <HomePage />
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}