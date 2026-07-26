import { ScrollProgress } from "./_components/scroll-progress";
import { CursorGlow } from "./_components/cursor-glow";
import { Marquee } from "./_components/marquee";

const SKILLS = {
  Languages: ["JavaScript", "TypeScript"],
  Frontend: ["React", "Next.js", "Redux", "Tailwind CSS", "Sass", "React Native"],
  Architecture: [
    "Monorepo",
    "Modular Architecture",
    "Backend-for-Frontend",
    "State Management",
    "Micro-frontends",
  ],
  Performance: [
    "Code Splitting",
    "Lazy Loading",
    "Bundle Optimization",
    "SSR / SSG",
  ],
  "Auth & Realtime": ["Microsoft Entra ID", "OAuth 2.0 + PKCE", "Ably"],
  "Backend / Data": ["Node.js", "Prisma", "Firebase", "NoSQL", "REST APIs"],
  Tools: ["Git", "CI/CD"],
};

const PROFESSIONAL_PROJECTS = [
  {
    name: "Cyvia / HybridCore",
    period: "2025 — Present",
    role: "Senior Frontend Developer",
    points: [
      "Drive frontend architecture across the platform, owning structure, standards and code quality for the web product",
      "Architected the codebase as a monorepo, maximizing code sharing across web and mobile and reducing duplicated logic",
      "Implemented enterprise SSO with Microsoft Entra ID (OAuth 2.0 + PKCE), enabling single-tenant access control",
      "Built a platform-wide localization (multi-language) system, expanding the product's addressable user base",
      "Integrated real-time communication with Ably and optimized UI responsiveness for a smoother experience",
      "Mentored developers on architecture decisions, performance and review standards",
    ],
  },
  {
    name: "letgo.com",
    period: "2024 — 2025",
    role: "Mid Frontend Developer",
    points: [
      "Led frontend integration of the Pay & Ship system on a high-traffic marketplace, improving transaction reliability",
      "Developed the installment payment flow UI, giving buyers more flexible checkout options",
      "Architected and maintained internal back-office tools used daily by operations teams",
      "Operated within production-scale, high-traffic e-commerce systems with strict reliability requirements",
    ],
  },
  {
    name: "app.letsdefend.io",
    period: "2021 — 2024",
    role: "Frontend Developer",
    points: [
      "Played a key role in migrating the platform to Next.js, improving maintainability and runtime performance",
      "Contributed to a full platform redesign, enhancing usability and UI consistency across the product",
      "Optimized frontend performance, leading to measurably faster page load times",
      "Helped resolve security vulnerabilities surfaced during penetration tests",
      "Implemented multi-language support via Google Translate integration",
    ],
  },
];

const PERSONAL_PROJECTS = [
  {
    name: "Takpark",
    stack: "React Native · Published",
    points: [
      "Published cross-platform app on the App Store & Google Play",
      "Real-time matching system using Firebase",
      "WebRTC-based voice communication",
      "Google Maps API location matching (5 km radius)",
    ],
  },
  {
    name: "Bultemizlet",
    stack: "React Native · Node.js",
    points: [
      "Real-time notification system",
      "Node.js + Prisma backend integration",
      "Dynamic UI flows and scalable state / API interaction structure",
    ],
  },
];

const EXPERIENCE_POINTS = [
  "Developed and maintained production-grade frontend applications using the React ecosystem",
  "Designed scalable, modular and monorepo architectures to improve maintainability and code sharing across web and mobile",
  "Implemented enterprise SSO and authentication flows with Microsoft Entra ID (OAuth 2.0 + PKCE)",
  "Integrated frontend with backend services using REST APIs and BFF architecture",
  "Applied CI/CD pipelines and SDLC best practices to ensure reliable deployments",
  "Mentored developers and drove code reviews, sprint planning and technical decision-making",
  "Identified performance bottlenecks and improved application responsiveness",
  "Worked independently while collaborating with cross-functional teams",
];

const ALL_SKILLS = Object.values(SKILLS).flat();

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />

      {/* Top nav */}
      <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-[color:var(--color-bg)]/70 border-b border-[var(--color-line)]">
        <nav className="mx-auto max-w-7xl px-6 sm:px-10 h-14 flex items-center justify-between">
          <a
            href="#top"
            className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] transition-colors"
          >
            YB <span className="text-[var(--color-accent)]">/</span> Portfolio
          </a>
          <div className="flex items-center gap-6">
            <span className="hidden sm:flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-muted)]">
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75"
                  style={{ animation: "var(--animate-pulse-dot)" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
              </span>
              Available
            </span>
            <a
              href="/Yasin_Bas_CV_Frontend.pdf"
              download="Yasin-Bas-CV.pdf"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-4 py-1.5 text-xs font-medium hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] hover:border-[var(--color-accent)] transition-colors"
            >
              <span>Download CV</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-y-0.5"
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative z-10">
        {/* Hero */}
        <section className="relative mx-auto max-w-7xl px-6 sm:px-10 pt-32 pb-20 md:pt-40 md:pb-32">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-fg-muted)] mb-10">
            <span className="h-px w-8 bg-[var(--color-accent)]" />
            Senior Frontend Developer · Istanbul, TR
          </div>

          <h1 className="font-semibold tracking-[-0.04em] leading-[0.85] text-[clamp(3.5rem,13vw,12rem)]">
            Yasin
            <br />
            <span className="inline-flex items-baseline gap-4">
              Baş
              <span
                className="inline-block h-3 w-3 md:h-5 md:w-5 rounded-full bg-[var(--color-accent)] translate-y-[-0.5em]"
                aria-hidden="true"
              />
            </span>
          </h1>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <p className="md:col-span-7 text-pretty text-lg md:text-xl leading-relaxed text-[var(--color-fg)]/90">
              Senior Frontend Developer with{" "}
              <span className="text-[var(--color-accent)] font-medium">
                4+ years
              </span>{" "}
              of experience building scalable, high-performance web
              applications using React and Next.js. Currently driving frontend
              architecture, monorepo structure and enterprise authentication —
              focused on maintainable systems and the boundary between humans
              and well-crafted interfaces.
            </p>
            <dl className="md:col-span-5 md:col-start-9 grid grid-cols-2 gap-y-8 self-end font-mono text-xs uppercase tracking-[0.18em]">
              <div>
                <dt className="text-[var(--color-fg-subtle)]">Based in</dt>
                <dd className="mt-2 text-[var(--color-fg)] normal-case tracking-normal text-sm">
                  Istanbul, Turkey
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-fg-subtle)]">Experience</dt>
                <dd className="mt-2 text-[var(--color-fg)] normal-case tracking-normal text-sm">
                  2021 — Present
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-fg-subtle)]">Stack</dt>
                <dd className="mt-2 text-[var(--color-fg)] normal-case tracking-normal text-sm">
                  React · Next.js · RN
                </dd>
              </div>
              <div>
                <dt className="text-[var(--color-fg-subtle)]">Languages</dt>
                <dd className="mt-2 text-[var(--color-fg)] normal-case tracking-normal text-sm">
                  TR (Native) · EN (B2)
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <Marquee items={ALL_SKILLS} />

        {/* Summary */}
        <section className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
          <SectionHeader number="01" label="About" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
            <h2 className="md:col-span-5 text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-balance leading-tight">
              I build interfaces that scale &mdash; and stay readable a year
              later.
            </h2>
            <div className="md:col-span-7 space-y-6 text-[var(--color-fg)]/80 text-lg leading-relaxed text-pretty">
              <p>
                Experienced in designing maintainable frontend architectures,
                monorepos and micro-frontends, optimizing performance and
                integrating complex backend systems through REST APIs and BFF
                patterns.
              </p>
              <p>
                Strong focus on clean code, user experience and system
                scalability, with hands-on work on enterprise SSO and real-time
                systems. Actively mentor developers and leverage AI tools to
                accelerate development, improve code quality and raise
                team-wide engineering standards.
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
            <SectionHeader number="02" label="Stack" />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              {Object.entries(SKILLS).map(([category, items]) => (
                <div
                  key={category}
                  className="group border-t border-[var(--color-line)] pt-6"
                >
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-muted)] mb-5">
                    {category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-[var(--color-line)] bg-[var(--color-bg-elevated)] px-3.5 py-1.5 text-sm transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
            <SectionHeader number="03" label="Experience" />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
              <div className="md:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
                  2021 — 2026
                </p>
                <h3 className="mt-3 text-2xl md:text-3xl font-semibold tracking-[-0.02em]">
                  Senior Frontend Developer
                </h3>
                <p className="mt-3 text-[var(--color-fg-muted)] text-sm">
                  Multiple production teams across SaaS, security and
                  e-commerce.
                </p>
              </div>
              <ul className="md:col-span-8 space-y-4">
                {EXPERIENCE_POINTS.map((point, i) => (
                  <li
                    key={point}
                    className="group flex gap-5 border-t border-[var(--color-line)] pt-4 text-pretty text-[var(--color-fg)]/85 leading-relaxed"
                  >
                    <span className="font-mono text-xs text-[var(--color-fg-subtle)] pt-1 shrink-0 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Selected work */}
        <section className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
            <SectionHeader number="04" label="Selected work" />
            <div className="mt-12 space-y-2">
              {PROFESSIONAL_PROJECTS.map((project, idx) => (
                <ProjectRow
                  key={project.name}
                  index={idx + 1}
                  {...project}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Personal */}
        <section className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
            <SectionHeader number="05" label="Personal projects" />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--color-line)] border border-[var(--color-line)]">
              {PERSONAL_PROJECTS.map((project) => (
                <article
                  key={project.name}
                  className="group flex flex-col gap-6 bg-[var(--color-bg)] p-8 hover:bg-[var(--color-bg-elevated)] transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-2xl font-semibold tracking-[-0.02em]">
                      {project.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-accent)] mt-2">
                      ✦
                    </span>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
                    {project.stack}
                  </span>
                  <ul className="space-y-2 text-sm text-[var(--color-fg)]/80 leading-relaxed mt-auto">
                    {project.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="text-[var(--color-accent)] mt-1 shrink-0">
                          ›
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-24 md:py-32 reveal">
            <SectionHeader number="06" label="Education" />
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border-t border-[var(--color-line)] pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
                  2021 — 2024
                </p>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-[-0.02em]">
                  Information Systems Engineering
                </h3>
                <p className="mt-2 text-[var(--color-fg-muted)]">
                  Sakarya University
                </p>
              </div>
              <div className="border-t border-[var(--color-line)] pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
                  2018 — 2020
                </p>
                <h3 className="mt-3 text-xl md:text-2xl font-semibold tracking-[-0.02em]">
                  Computer Programming
                </h3>
                <p className="mt-2 text-[var(--color-fg-muted)]">
                  Medipol University
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="border-t border-[var(--color-line)] reveal"
        >
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-32 md:py-48">
            <SectionHeader number="07" label="Contact" />
            <h2 className="mt-10 font-semibold tracking-[-0.04em] leading-[0.9] text-[clamp(2.5rem,9vw,8rem)] text-balance">
              Let&rsquo;s build
              <br />
              <a
                href="mailto:yasin.bas2000@gmail.com"
                className="inline-flex items-center gap-4 text-[var(--color-accent)] hover:underline underline-offset-[0.12em] decoration-2"
              >
                something good.
                <svg
                  className="inline-block h-[0.7em] w-[0.7em] -mt-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </h2>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
              <ContactItem label="Email" value="yasin.bas2000@gmail.com" href="mailto:yasin.bas2000@gmail.com" />
              <ContactItem label="GitHub" value="ysnbas" href="https://github.com/ysnbas" />
              <ContactItem label="LinkedIn" value="Yasin Baş" href="https://www.linkedin.com/in/yasin-bas" />
              <ContactItem label="Phone" value="+90 542 483 0926" href="tel:+905424830926" />
            </div>
          </div>
        </section>

        <footer className="border-t border-[var(--color-line)]">
          <div className="mx-auto max-w-7xl px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
            <span>© {new Date().getFullYear()} Yasin Baş</span>
            <span>
              Crafted with Next.js{" "}
              <span className="text-[var(--color-accent)]">/</span> Designed in
              the dark
            </span>
          </div>
        </footer>
      </main>
    </>
  );
}

function SectionHeader({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-fg-muted)]">
      <span className="text-[var(--color-accent)]">{number}</span>
      <span className="h-px w-12 bg-[var(--color-line)]" />
      <span>{label}</span>
    </div>
  );
}

function ProjectRow({
  index,
  name,
  period,
  role,
  points,
}: {
  index: number;
  name: string;
  period: string;
  role: string;
  points: string[];
}) {
  return (
    <article className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 border-t border-[var(--color-line)] py-8 md:py-10 transition-colors">
      <div className="md:col-span-1 font-mono text-xs text-[var(--color-fg-subtle)] tabular-nums">
        {String(index).padStart(2, "0")}
      </div>
      <div className="md:col-span-4">
        <h3 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] group-hover:text-[var(--color-accent)] transition-colors">
          {name}
        </h3>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-muted)]">
          {period}
        </p>
        <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{role}</p>
      </div>
      <ul className="md:col-span-7 space-y-3 text-[var(--color-fg)]/85 leading-relaxed text-pretty">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="text-[var(--color-accent)] mt-1.5 h-1 w-1 rounded-full bg-[var(--color-accent)] shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function ContactItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="group flex flex-col gap-2 border-t border-[var(--color-line)] pt-5 hover:border-[var(--color-accent)] transition-colors"
    >
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-subtle)]">
        {label}
      </span>
      <span className="text-base text-[var(--color-fg)] group-hover:text-[var(--color-accent)] transition-colors break-all">
        {value}
      </span>
    </a>
  );
}
