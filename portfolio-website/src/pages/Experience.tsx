import type { ReactNode } from "react";

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="text-brand font-semibold">{children}</span>
);

type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  bullets: ReactNode[];
  stack: string[];
};

const roles: Role[] = [
  {
    company: "ZEBRA",
    title: "Software Engineer I",
    period: "Dec 2025 – Present",
    location: "Bengaluru, IN",
    bullets: [
      <>
        Building full-stack features for an enterprise <Highlight>AI agent platform</Highlight>, from
        real-time dashboards and chatbots to automated incident summaries.
      </>,
      <>
        Designed an <Highlight>RCA agent</Highlight> that runs Android diagnostic logs through a
        high-throughput pipeline and uses LLMs to surface the failure patterns that matter.
      </>,
      <>
        Shipped internal tools used across teams, including{" "}
        <Highlight>Zresolve</Highlight>, a RAG-powered Q&amp;A assistant, and an Inventory Tracker
        for managing device allotments.
      </>,
    ],
    stack: ["React", "Python", "LLMs", "RAG"],
  },
  {
    company: "INUBE",
    title: "Member Technical Staff Intern",
    period: "Jan 2025 – Sep 2025",
    location: "Bengaluru, IN",
    bullets: [
      <>
        Refactored <Highlight>C# services</Highlight> to speed up API responses by 20% under load.
      </>,
      <>
        Optimized backend <Highlight>SQL queries</Highlight> behind the dashboards, cutting load
        times by 30%.
      </>,
      <>
        Owned the <Highlight>user management module</Highlight>, including role-based access
        control, audit logging, and customizable permission workflows.
      </>,
    ],
    stack: ["C#", ".NET", "SQL", "JavaScript", "React"],
  },
];

export default function Experience() {
  return (
    <div className="flex flex-col md:flex-row justify-start flex-1 px-8 md:px-20 bg-background text-left">
      {/* LEFT SIDE — Heading */}
      <div className="flex-1 flex flex-col justify-center py-16">
        <h1
          className="text-[7rem] md:text-[9rem] font-extrabold leading-none tracking-tight"
          style={{ color: "hsl(var(--foreground))" }}
        >
          WORK
        </h1>
        <h2
          className="text-4xl md:text-5xl italic font-[cursive] font-light"
          style={{ color: "hsl(var(--brand))" }}
        >
          EXPERIENCE
        </h2>

        <p className="text-muted-foreground mt-8 max-w-xl 2xl:max-w-2xl text-lg 2xl:text-lg leading-relaxed">
          I started out building backend services and internal tools, and now
          I work on AI agents that help teams debug and resolve problems
          faster. Along the way I've learned to build things that are fast,
          reliable, and genuinely useful to the people who use them.
        </p>
      </div>

      {/* RIGHT SIDE — Experience Cards */}
      <div className="flex-1 flex flex-col justify-center gap-8 py-16">
        {roles.map((role) => (
          <div key={role.company} className="relative group">
            <div className="relative p-6 rounded-2xl border border-foreground/10 bg-card overflow-hidden shadow-lg transition-all duration-500 group-hover:border-brand/50">
            {/* Accent gradient circle */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-brand/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <h3 className="relative text-2xl 2xl:text-2xl font-bold text-foreground">{role.company}</h3>
            <p className="relative text-sm 2xl:text-sm text-muted-foreground italic mb-3">
              {role.title} &nbsp;|&nbsp; {role.period} &nbsp;|&nbsp; {role.location}
            </p>

            <ul className="list-disc list-inside text-foreground/80 relative space-y-2 text-sm md:text-base 2xl:text-base">
              {role.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>

            <p className="relative mt-4 text-sm 2xl:text-sm text-muted-foreground flex flex-wrap gap-1 items-center">
              <span className="font-semibold text-brand">Tech Stack:</span>
              {role.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 border border-foreground/30 rounded-full transition-colors duration-200 hover:text-foreground hover:border-foreground/60 hover:bg-foreground/10 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </p>

            {/* Bottom gradient line */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Glow background */}
            <div className="absolute inset-0 -z-10 bg-brand/5 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
