"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto max-w-lg py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
        Something went wrong
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        Could not load this page
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        {error.message || "An unexpected error occurred while loading data."}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
      >
        Try again
      </button>
    </section>
  );
}
