import { motion } from "motion/react";
import { ScribbleUnderline, DoodleStar, HalftoneDots, SparkleBurst } from "../components/Doodles";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";

const GROUPS = [
  {
    title: "Security Testing & Analysis",
    accent: "--color-violet",
    items: ["Burp Suite", "Postman", "OWASP ZAP (DAST)", "Basic SAST & SCA scanning", "Manual secure code review"],
  },
  {
    title: "Application & API Security",
    accent: "--color-coral",
    items: [
      "Web penetration testing concepts",
      "OWASP Top 10",
      "IDOR / BOLA",
      "BFLA",
      "Authentication & session management",
      "Input validation",
      "Secure coding",
    ],
  },
  {
    title: "Web, API & Architecture",
    accent: "--color-cyan",
    items: ["HTTP/HTTPS", "REST APIs", "GraphQL", "JSON", "SQL & NoSQL databases", "Linux", "Git"],
  },
  {
    title: "DevSecOps & Cloud Basics",
    accent: "--color-gold",
    items: ["CI/CD security checks (GitHub Actions)", "Secrets hygiene", "Container & cloud-native security fundamentals"],
  },
  {
    title: "Programming",
    accent: "--color-accent",
    items: ["Python", "JavaScript", "Node.js", "HTML/CSS"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute right-2 bottom-4 h-24 w-40 text-(--color-accent) opacity-25 md:right-12" />
      <DoodleStar className="pointer-events-none absolute left-[5%] top-4 h-5 w-5 text-(--color-cyan) opacity-70" />
      <SparkleBurst className="pointer-events-none absolute right-[6%] top-10 h-6 w-6 text-(--color-coral) opacity-70" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
            &#9673; Technical Skills
          </p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Tools and concepts I work with
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-accent)" />
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.08} className="h-full">
              <TiltCard strength={4} className="h-full">
                <div className="h-full rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-6 shadow-[4px_5px_0_0_oklch(0.10_0.03_290)]">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: `var(${g.accent})` }} />
                    <h3 className="font-display text-base font-extrabold">{g.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <motion.span
                        key={it}
                        whileHover={{ y: -2 }}
                        className="rounded-full bg-(--color-canvas)/60 px-3 py-1.5 text-xs font-medium text-(--color-ink)/85"
                      >
                        {it}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
