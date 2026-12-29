interface StatCardProps {
  label: string;
  value: number;
  description?: string;
  accent?: "teal" | "green" | "amber" | "slate";
}

const accentStyles: Record<NonNullable<StatCardProps["accent"]>, string> = {
  teal: "border-t-teal-500",
  green: "border-t-emerald-500",
  amber: "border-t-amber-500",
  slate: "border-t-slate-500",
};

export default function StatCard({
  label,
  value,
  description,
  accent = "teal",
}: StatCardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 border-t-4 bg-white p-5 shadow-sm ${accentStyles[accent]}`}
    >
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      {description ? (
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      ) : null}
    </div>
  );
}
