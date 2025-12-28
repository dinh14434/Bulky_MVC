import { notFound } from "next/navigation";
import Link from "next/link";
import projects from "@/content/projects.json";
import { Badge, Card } from "@/components/ui";
import { MotionReveal } from "@/components/motion-reveal";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetailPage({ params }: PageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="section-padding">
      <div className="container-base space-y-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Project</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">{project.name}</h1>
          <p className="max-w-2xl text-base text-slate-600 dark:text-slate-300">{project.summary}</p>
          <div className="flex flex-wrap gap-2">
            <Badge>{project.status}</Badge>
            {project.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link className="focus-ring" href="/projects">
              ← Back to projects
            </Link>
            {project.links.live ? (
              <a className="focus-ring" href={project.links.live} target="_blank" rel="noreferrer">
                Live demo
              </a>
            ) : null}
            {project.links.github ? (
              <a className="focus-ring" href={project.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            ) : null}
          </div>
        </div>

        <MotionReveal>
          <Card>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Focus Areas</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
              <li>Architecture decisions and technology selection aligned to backend scale.</li>
              <li>Security and identity considerations for production readiness.</li>
              <li>Performance and monitoring strategy for stable delivery.</li>
            </ul>
            {project.roadmap ? (
              <div className="mt-6 rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-white">Current Roadmap</p>
                <ul className="mt-2 list-disc space-y-1 pl-4">
                  {project.roadmap.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </Card>
        </MotionReveal>
      </div>
    </div>
  );
}
