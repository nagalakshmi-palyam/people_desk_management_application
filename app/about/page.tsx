import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          About PeopleDesk
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          FSD + FDE Holiday Build Challenge — Employee Management Dashboard
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Overview</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          PeopleDesk is a browser-local employee directory and dashboard
          prototype built for a fictional HR manager. It demonstrates Next.js
          App Router navigation, Server/Client Component boundaries, TypeScript
          modeling, controlled forms with validation, search and filtering, and
          Local Storage persistence.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-slate-900">Tech Stack</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li>Next.js App Router &amp; React</li>
          <li>TypeScript</li>
          <li>Tailwind CSS</li>
          <li>JSONPlaceholder Users API (initial seed data)</li>
          <li>Browser Local Storage (client-side persistence)</li>
        </ul>

        <h2 className="mt-6 text-lg font-semibold text-slate-900">Limitations</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          All employee records are fictional and stored locally in your browser.
          No backend database or authentication is used, so changes are not
          shared across devices or browsers.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </div>
    </section>
  );
}

