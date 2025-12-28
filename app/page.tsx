import Link from "next/link";
import site from "@/content/site.json";
import projects from "@/content/projects.json";
import { Badge, Button, Card, SectionHeading } from "@/components/ui";
import { MotionReveal } from "@/components/motion-reveal";

export const metadata = {
  title: "Home"
};

export default function HomePage() {
  return (
    <div>
      <section className="section-padding">
        <div className="container-base grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <MotionReveal>
            <div className="space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                {site.location}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                {site.name}
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-300">{site.headline}</p>
              <p className="max-w-xl text-base text-slate-600 dark:text-slate-300">{site.summary}</p>
              <div className="flex flex-wrap gap-3">
                <Button href="/case-studies/h2all-fastlink">View Case Study</Button>
                <Button href="/cv.pdf" variant="secondary">
                  Download CV
                </Button>
                <Button href="/contact" variant="ghost">
                  Contact
                </Button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Updated: Dec 2025</p>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Card className="space-y-4">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Impact Highlights</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {site.impact.map((item) => (
                  <div key={item.label} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{item.value}</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Card>
          </MotionReveal>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-900/40">
        <div className="container-base space-y-10">
          <SectionHeading
            eyebrow="Case study"
            title="H2ALL/FastLink"
            subtitle="Deep dive into a logistics and warehouse platform connecting Warehouse V3, Checkpoint, Finance, HR, GPS, and reporting."
          />
          <MotionReveal>
            <Card className="grid gap-6 md:grid-cols-[2fr_1fr]">
              <div>
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  Standardized core logistics workflows with measurable performance gains.
                </h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                  Multi-tier WinForms + services architecture with shared libraries, robust DTO contracts, and SQL Server tuning
                  that reduced heavy report runtimes by ~40%.
                </p>
                <Link
                  href="/case-studies/h2all-fastlink"
                  className="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white"
                >
                  Read the full case study →
                </Link>
              </div>
              <div className="rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                <p className="font-semibold text-slate-900 dark:text-white">Key Metrics</p>
                <ul className="mt-3 space-y-2">
                  <li>~40% faster reporting with indexing + batching.</li>
                  <li>~30% lower DB query cost.</li>
                  <li>Unified inbound/outbound/inventory workflows.</li>
                </ul>
              </div>
            </Card>
          </MotionReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-base space-y-10">
          <SectionHeading eyebrow="Skills" title="Engineering Focus" subtitle="Grouped capabilities aligned to enterprise logistics systems." />
          <div className="grid gap-6 md:grid-cols-2">
            {Object.entries(site.skills).map(([group, items]) => (
              <MotionReveal key={group}>
                <Card>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{group}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Badge key={item}>{item}</Badge>
                    ))}
                  </div>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-50 dark:bg-slate-900/40">
        <div className="container-base space-y-10">
          <SectionHeading eyebrow="Projects" title="Featured Builds" subtitle="Recent projects showcasing backend expertise and product thinking." />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 3).map((project, index) => (
              <MotionReveal key={project.slug} delay={index * 0.05}>
                <Card className="card-hover">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{project.name}</h3>
                    <Badge>{project.status}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center gap-4 text-sm font-semibold">
                    <Link className="focus-ring" href={`/projects/${project.slug}`}>
                      View details →
                    </Link>
                  </div>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
