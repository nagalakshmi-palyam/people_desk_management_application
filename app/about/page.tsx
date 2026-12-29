import Link from "next/link";

const technologies = [
  "Next.js App Router & React",
  "TypeScript",
  "Tailwind CSS",
  "JSONPlaceholder Users API (initial seed data)",
  "Browser Local Storage (client-side persistence)",
];


export default function AboutPage() {
  return (
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          About <span className="text-teal-600">PeopleDesk</span>
        </h1>
        <p className="mt-2 text-slate-600">
          FSD + FDE Holiday Build Challenge — Employee Management Dashboard
        </p>
      </div>

      {/* Main content */}
      <div className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">

        {/* Overview */}
        <div>
          <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              ℹ
            </span>
            Overview
          </h2>

          <p className="leading-7 text-slate-600">
            PeopleDesk is a browser-local employee directory and dashboard
            prototype built for a fictional HR manager. It demonstrates
            Next.js App Router navigation, Server/Client Component boundaries,
            TypeScript modeling, controlled forms with validation, search and
            filtering, and Local Storage persistence.
          </p>
        </div>

        <div className="border-t border-slate-100" />

        {/* Tech Stack */}
        <div>
          <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              ◈
            </span>
            Tech Stack
          </h2>

          <ul className="space-y-3">
            {technologies.map((technology) => (
              <li key={technology} className="flex items-start gap-3 text-slate-600">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600" />
                {technology}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-100" />

        {/* Limitations */}
        <div>
          <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold text-slate-900">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              !
            </span>
            Limitations
          </h2>

          <p className="leading-7 text-slate-600">
            All employee records are fictional and stored locally in your
            browser. No backend database or authentication is used, so changes
            are not shared across devices or browsers.
          </p>
        </div>

      </div>

      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
      >
        ← Back to Dashboard
      </Link>

    </section>
  );
}

