import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-padding">
      <div className="container-base text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Page not found</h1>
        <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist. Head back to the homepage to continue.
        </p>
        <Link
          href="/"
          className="focus-ring mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
