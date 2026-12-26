import { TapeStrip, ScribbleUnderline, SparkleBurst, HalftoneDots, DoodleStar } from "../components/Doodles";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";

const PROJECTS = [
  {
    title: "API Security Assessment Framework",
    tag: "API Security",
    accent: "--color-violet",
    summary:
      "A security assessment workflow for REST APIs, focused on IDOR, authentication bypass and CORS misconfigurations.",
    points: [
      "Designed the assessment workflow for REST APIs covering IDOR, authentication bypass and CORS misconfigurations.",
      "Integrated OpenAPI/Swagger specifications to auto-generate test cases for IDOR and authentication bypass.",
    ],
    stack: ["OpenAPI / Swagger", "IDOR", "Authentication bypass", "CORS"],
  },
  {
    title: "ReconX: Reconnaissance Automation Framework",
    tag: "Python · Automation",
    accent: "--color-cyan",
    summary:
      "A scope-enforced Python CLI that automates authorised web and API reconnaissance.",
    points: [
      "Covers ports, TLS, cookies/CORS, content discovery and OpenAPI inventory.",
      "Produces OWASP-mapped, severity-rated reports; includes unit tests and CI.",
      "Validated on intentionally vulnerable lab applications.",
    ],
    stack: ["Python", "CLI", "Unit tests", "CI"],
  },
  {
    title: "AI-Based Threat Detection System",
    tag: "AI · Machine Learning",
    accent: "--color-coral",
    summary:
      "An ML-based system that identifies suspicious network activity by analysing traffic data.",
    points: [
      "Classifies traffic patterns as malicious versus benign.",
    ],
    stack: ["Machine learning", "Network traffic analysis"],
  },
  {
    title: "AuthGuard: Secure Authentication & CRM Integration",
    tag: "MERN Stack",
    accent: "--color-gold",
    summary:
      "A secure authentication system with a CRM module for customer management, subscriptions, support tickets and activity tracking.",
    points: [
      "Password hashing and account lockout after 5 failed login attempts.",
      "CRM functionality for customer management, subscriptions, support tickets and activity tracking.",
    ],
    stack: ["MERN stack", "Password hashing", "Account lockout"],
  },
];

type Project = (typeof PROJECTS)[number];

function ProjectCard({ p, i }: { p: Project; i: number }) {
  return (
    <Reveal delay={(i % 2) * 0.08} className="h-full">
      <TiltCard className="relative h-full">
        <div className="relative h-full rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-7 shadow-[6px_8px_0_0_oklch(0.10_0.03_290)]">
          <TapeStrip
            color={`var(${p.accent})`}
            className={`absolute -top-3 z-10 ${i % 2 === 0 ? "left-6 -rotate-[8deg]" : "right-6 rotate-[6deg]"}`}
          />
          <span
            className="inline-block rounded-full px-3 py-1 text-xs font-bold text-(--color-canvas)"
            style={{ backgroundColor: `var(${p.accent})` }}
          >
            {p.tag}
          </span>
          <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight">{p.title}</h3>
          <p className="mt-3 text-(--color-ink)/80">{p.summary}</p>
          <ul className="mt-5 space-y-2 text-sm text-(--color-ink)/75">
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-2">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-accent)" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="rounded-full border border-(--color-ink)/20 px-3 py-1 text-xs font-medium text-(--color-ink)/80">
                {s}
              </span>
            ))}
          </div>
        </div>
      </TiltCard>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-4 top-2 h-24 w-40 text-(--color-coral) opacity-25 md:right-14" />
      <SparkleBurst className="pointer-events-none absolute left-[3%] top-24 h-7 w-7 text-(--color-cyan) opacity-70" />
      <DoodleStar className="pointer-events-none absolute right-[4%] bottom-10 h-5 w-5 text-(--color-gold) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
            &#9673; Projects &amp; Labs
          </p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Security tools and experiments I&rsquo;ve built
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-coral)" />
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
