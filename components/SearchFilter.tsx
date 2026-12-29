"use client";

import type { EmployeeStatus } from "@/types/employee";

interface SearchFilterProps {
  search: string;
  onSearchChange: (value: string) => void;
  department: string;
  onDepartmentChange: (value: string) => void;
  status: EmployeeStatus | "All";
  onStatusChange: (value: EmployeeStatus | "All") => void;
  departments: string[];
  onReset: () => void;
}

export default function SearchFilter({
  search,
  onSearchChange,
  department,
  onDepartmentChange,
  status,
  onStatusChange,
  departments,
  onReset,
}: SearchFilterProps) {
  const hasActiveFilters =
    search.trim() !== "" || department !== "All" || status !== "All";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="md:col-span-2">
          <label
            htmlFor="employee-search"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Search by name or email
          </label>
          <input
            id="employee-search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="e.g. Leanne or @april.biz"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
        </div>

        <div>
          <label
            htmlFor="department-filter"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Department
          </label>
          <select
            id="department-filter"
            value={department}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            <option value="All">All departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="status-filter"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Status
          </label>
          <select
            id="status-filter"
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value as EmployeeStatus | "All")
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          >
            <option value="All">All statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {hasActiveFilters ? (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-teal-600 hover:text-teal-700"
          >
            Clear all filters
          </button>
        </div>
      ) : null}
    </div>
  );
}
