import site from "@/content/site.json";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-slate-800">
      <div className="container-base flex flex-col gap-6 text-sm text-slate-600 dark:text-slate-300 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">{site.name}</p>
          <p className="mt-2">{site.headline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a className="focus-ring" href={`mailto:${site.social.email}`}>
            {site.social.email}
          </a>
          <div className="flex gap-4">
            <a className="focus-ring" href={site.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="focus-ring" href={site.social.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
