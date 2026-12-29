"use client";

import Link from "next/link";
import type { Employee } from "@/types/employee";

interface EmployeeCardProps {
  employee: Employee;
  onDelete: (id: string, name: string) => void;
}

export default function EmployeeCard({
  employee,
  onDelete,
}: EmployeeCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/employees/${employee.id}`}
              className="block truncate text-base font-semibold text-slate-900 hover:text-teal-600"
            >
              {employee.name}
            </Link>
            <p className="truncate text-sm text-slate-500">
              {employee.designation}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              employee.status === "Active"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {employee.status}
          </span>
        </div>

        <dl className="mt-4 space-y-1.5 text-sm">
          <div className="flex items-center gap-2">
            <dt className="font-medium text-slate-500">Dept:</dt>
            <dd className="truncate text-slate-700">{employee.department}</dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="font-medium text-slate-500">Email:</dt>
            <dd className="truncate text-slate-700">{employee.email}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-3">
        <Link
          href={`/employees/${employee.id}`}
          className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200"
        >
          View
        </Link>
        <Link
          href={`/employees/${employee.id}/edit`}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={() => onDelete(employee.id, employee.name)}
          className="ml-auto rounded-md px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
