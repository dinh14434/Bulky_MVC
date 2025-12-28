"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import projects from "@/content/projects.json";
import { Badge, Card } from "@/components/ui";
import { MotionReveal } from "@/components/motion-reveal";

export function ProjectsClient() {
  const tags = useMemo(() => {
    const tagSet = new Set<string>();
    projects.forEach((project) => project.tags.forEach((tag) => tagSet.add(tag)));
    return ["All", ...Array.from(tagSet)];
  }, []);
  const [activeTag, setActiveTag] = useState("All");

  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter((project) => project.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            className={`focus-ring rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              activeTag === tag
                ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                : "border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700"
            }`}
            onClick={() => setActiveTag(tag)}
            type="button"
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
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
              {project.roadmap ? (
                <div className="mt-5 rounded-xl border border-dashed border-slate-200 p-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
                  <p className="font-semibold text-slate-900 dark:text-white">Roadmap</p>
                  <ul className="mt-2 list-disc space-y-1 pl-4">
                    {project.roadmap.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
                <Link className="focus-ring" href={`/projects/${project.slug}`}>
                  View details →
                </Link>
                {project.links.live ? (
                  <a className="focus-ring" href={project.links.live} target="_blank" rel="noreferrer">
                    Live
                  </a>
                ) : null}
                {project.links.github ? (
                  <a className="focus-ring" href={project.links.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : null}
              </div>
            </Card>
          </MotionReveal>
        ))}
      </div>
    </div>
  );
}
