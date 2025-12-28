import { SectionHeading, Card } from "@/components/ui";
import { MotionReveal } from "@/components/motion-reveal";

export const metadata = {
  title: "Experience"
};

const experiences = [
  {
    company: "HNC International",
    role: "ERP/.NET Developer",
    period: "02/2023–Present",
    highlights: [
      "Situation: Legacy Warehouse V3 workflows varied by branch, causing inconsistent inbound/outbound execution.",
      "Task: Standardize operational flows and improve reporting performance across modules.",
      "Action: Rebuilt inbound/outbound/inventory pipelines with DTO contracts, added logging/audit, and optimized SQL Server execution plans.",
      "Result: Unified warehouse workflows and cut heavy report runtimes by ~40% with ~30% lower query cost.",
      "Action: Integrated Checkpoint/Handover, Finance/AR, E-commerce, and GPS services using multi-tier BL/DL and shared libraries.",
      "Result: Faster cross-module handoffs and improved visibility for Ops and reporting.",
      "Action: Delivered reporting templates with DevExpress and automated deployments via GitHub Actions to Azure App Service."
    ]
  },
  {
    company: "FPT Software",
    role: ".NET Core Backend Developer",
    period: "06/2022–01/2023",
    highlights: [
      "Situation: REST APIs required improved throughput for high-volume queries.",
      "Task: Reduce latency and ensure consistent response times.",
      "Action: Added caching, tuned SQL queries, and contributed to code reviews for backend services.",
      "Result: Delivered more stable API performance and improved maintainability.",
      "Action: Partnered with team leads on requirements and translated them into API contracts."
    ]
  }
];

export default function ExperiencePage() {
  return (
    <div className="section-padding">
      <div className="container-base space-y-10">
        <SectionHeading
          eyebrow="Experience"
          title="Timeline"
          subtitle="Backend roles focused on logistics, ERP workflows, and production performance tuning."
        />
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <MotionReveal key={exp.company} delay={index * 0.1}>
              <Card>
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{exp.company}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{exp.role}</p>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                    {exp.period}
                  </p>
                </div>
                <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
