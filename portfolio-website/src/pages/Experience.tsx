import type { ReactNode } from "react";

const Highlight = ({ children }: { children: ReactNode }) => (
  <span className="text-[#ff4d6d] font-semibold">{children}</span>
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
          style={{ color: "#FFFFFF" }}
        >
          WORK
        </h1>
        <h2
          className="text-4xl md:text-5xl italic font-[cursive] font-light"
          style={{ color: "#ff4d6d" }}
        >
          EXPERIENCE
        </h2>

        <p className="text-gray-400 mt-8 max-w-xl text-lg leading-relaxed">
          I started out building backend services and internal tools, and now
          I work on AI agents that help teams debug and resolve problems
          faster. Along the way I've learned to build things that are fast,
          reliable, and genuinely useful to the people who use them.
        </p>
      </div>

      {/* RIGHT SIDE — Experience Cards */}
      <div className="flex-1 flex flex-col justify-center gap-8 py-16">
        {roles.map((role) => (
          <div
            key={role.company}
            className="p-6 rounded-2xl border border-gray-700 bg-[#111111] hover:scale-[1.02] transition-transform duration-300 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-white">{role.company}</h3>
            <p className="text-sm text-gray-400 italic mb-3">
              {role.title} &nbsp;|&nbsp; {role.period} &nbsp;|&nbsp; {role.location}
            </p>

            <ul className="list-disc list-inside text-gray-300 space-y-2 text-sm md:text-base">
              {role.bullets.map((bullet, i) => (
                <li key={i}>{bullet}</li>
              ))}
            </ul>

            <p className="mt-4 text-sm text-gray-500 flex flex-wrap gap-1 items-center">
              <span className="font-semibold text-[#ff4d6d]">Tech Stack:</span>
              {role.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 border border-gray-600 rounded-full transition-colors duration-200 hover:text-gray-100 hover:border-gray-300 hover:bg-white/10 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
