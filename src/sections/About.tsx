import { Github, Linkedin, Mail, Phone, ExternalLink } from "lucide-react";
import { ScribbleUnderline, TapeStrip, DoodleStar, SparkleBurst, HalftoneDots, Squiggle } from "../components/Doodles";
import { Reveal } from "../components/Reveal";
import { TiltCard } from "../components/TiltCard";

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA) — Pursuing",
    school: "Dayananda Sagar University, Bengaluru",
    period: "Oct 2025 – Jun 2027",
    note: "CGPA: 7.07 (till 2nd Sem)",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Vidyavardhaka College Of Engineering, Mysuru",
    period: "Nov 2022 – Apr 2025",
  },
];

const CERTS = [
  "CSCU (Certified Secure Computer User) — EC-Council",
  "Cybersecurity Professional Training — TheCyberHost",
];

const ACHIEVEMENTS = [
  "TCS HackQuest Season 11 — Round 2 qualified (Dec 2026). Solved around 11 of 14 challenges, scoring 2700 points.",
  "TryHackMe: Top 10% ranking, 50+ rooms completed, focused on web and API security.",
  "Practice on Hack The Site, Root-Me, Hack The Box and PortSwigger Web Security Academy.",
  "Documenting hands-on labs and vulnerability walkthroughs in GitHub security writeups.",
];

const INTERESTS = [
  "Application Security",
  "Web Application & API Security",
  "VAPT",
  "Bug Bounty",
];

export function About() {
  return (
    <section id="about" className="relative overflow-x-hidden px-6 py-20 md:px-12">
      <HalftoneDots className="pointer-events-none absolute left-2 top-6 h-24 w-40 text-(--color-violet) opacity-25 md:left-10" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-display text-sm font-extrabold uppercase tracking-widest text-(--color-accent)">
            &#9673; About Me
          </p>
          <h2 className="relative mt-2 inline-block font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Hi, I&rsquo;m Manoj.
            <ScribbleUnderline className="absolute -bottom-2 left-0 h-3 w-full text-(--color-violet)" />
          </h2>
          <p className="mt-5 max-w-lg text-(--color-ink)/80">
            MCA student and aspiring cybersecurity professional focused on application security across web
            applications, APIs and backend services. I combine web development fundamentals with manual security
            testing, OWASP Top 10 and API authorization analysis, secure code review, and foundational
            SAST/DAST/SCA checks to find flaws early and write practical fixes.
          </p>

          <p className="mt-8 font-display text-sm font-extrabold uppercase tracking-widest text-(--color-ink)/60">
            Areas of interest
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {INTERESTS.map((i) => (
              <span key={i} className="rounded-full bg-(--color-accent) px-3 py-1 text-xs font-bold text-(--color-canvas)">
                {i}
              </span>
            ))}
          </div>

          <div className="mt-9 space-y-3">
            <a href="mailto:manoj2k04s@gmail.com" className="flex items-center gap-3 text-(--color-ink)/85 hover:text-(--color-accent)">
              <Mail size={16} /> manoj2k04s@gmail.com
            </a>
            <a href="tel:+919480939226" className="flex items-center gap-3 text-(--color-ink)/85 hover:text-(--color-accent)">
              <Phone size={16} /> +91 9480939226
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <TiltCard strength={4}>
            <div className="relative rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-7 shadow-[8px_10px_0_0_oklch(0.10_0.03_290)]">
              <TapeStrip color="var(--color-coral)" className="absolute -top-3 left-10 z-10" />
              <SparkleBurst className="pointer-events-none absolute -right-4 -top-4 h-9 w-9 text-(--color-accent)" />
              <DoodleStar className="pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 text-(--color-gold)" />

              <h3 className="font-display text-lg font-extrabold">Education</h3>
              <ul className="mt-4 space-y-4">
                {EDUCATION.map((e) => (
                  <li key={e.degree}>
                    <p className="font-bold">{e.degree}</p>
                    <p className="text-sm text-(--color-ink)/75">{e.school}</p>
                    <p className="text-xs text-(--color-ink)/60">
                      {e.period}
                      {e.note ? ` · ${e.note}` : ""}
                    </p>
                  </li>
                ))}
              </ul>

            </div>
          </TiltCard>

          <TiltCard strength={4} className="mt-8">
            <div className="relative rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-7 shadow-[8px_10px_0_0_oklch(0.10_0.03_290)]">
              <h3 className="font-display text-lg font-extrabold">Certifications &amp; Training</h3>
              <ul className="mt-4 space-y-2 text-sm text-(--color-ink)/80">
                {CERTS.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-coral)" />
                    {c}
                  </li>
                ))}
              </ul>

            </div>
          </TiltCard>

          <TiltCard strength={4} className="mt-8">
            <div className="relative rounded-3xl border-2 border-dashed border-(--color-ink)/15 bg-(--color-canvas-raised) p-7 shadow-[8px_10px_0_0_oklch(0.10_0.03_290)]">
              <h3 className="font-display text-lg font-extrabold">Achievements &amp; Profiles</h3>
              <ul className="mt-4 space-y-2 text-sm text-(--color-ink)/80">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-gold)" />
                    {a}
                  </li>
                ))}
              </ul>

              <Squiggle className="pointer-events-none absolute left-1/2 -bottom-8 h-4 w-24 -translate-x-1/2 text-(--color-ink)/20" />
            </div>
          </TiltCard>

          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a
              href="https://www.linkedin.com/in/manoj-2k4"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="grow"
              className="flex items-center gap-2 rounded-full border-2 border-(--color-ink)/15 px-5 py-3 text-sm font-bold transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <Linkedin size={16} /> LinkedIn <ExternalLink size={12} />
            </a>
            <a
              href="https://github.com/Mxnojx4"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="grow"
              className="flex items-center gap-2 rounded-full border-2 border-(--color-ink)/15 px-5 py-3 text-sm font-bold transition-colors hover:border-(--color-accent) hover:text-(--color-accent)"
            >
              <Github size={16} /> GitHub <ExternalLink size={12} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
