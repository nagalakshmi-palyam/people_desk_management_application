"use client";

import Link from "next/link";
import StatCard from "@/components/StatCard";
import { useEmployees } from "@/components/EmployeeProvider";

export default function DashboardPage() {
  const { employees, isInitialized, apiError } = useEmployees();

  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(
    (emp) => emp.status === "Active"
  ).length;
  const inactiveEmployees = employees.filter(
    (emp) => emp.status === "Inactive"
  ).length;
  const uniqueDepartments = new Set(employees.map((emp) => emp.department)).size;

  const recentEmployees = employees.slice(0, 5);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Live overview of your fictional team directory.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/employees"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            View Directory
          </Link>
          <Link
            href="/employees/new"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            + Add Employee
          </Link>
        </div>
      </div>

      {apiError && employees.length === 0 ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {apiError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Employees"
          value={isInitialized ? totalEmployees : 0}
          description="All records in directory"
          accent="teal"
        />
        <StatCard
          label="Active Employees"
          value={isInitialized ? activeEmployees : 0}
          description="Currently active"
          accent="green"
        />
        <StatCard
          label="Inactive Employees"
          value={isInitialized ? inactiveEmployees : 0}
          description="On leave or inactive"
          accent="amber"
        />
        <StatCard
          label="Departments"
          value={isInitialized ? uniqueDepartments : 0}
          description="Unique departments"
          accent="slate"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Recent Employees
          </h2>
          <Link
            href="/employees"
            className="text-sm font-medium text-teal-600 hover:text-teal-700"
          >
            View all →
          </Link>
        </div>

        {!isInitialized ? (
          <p className="p-5 text-sm text-slate-500">Loading employees...</p>
        ) : recentEmployees.length === 0 ? (
          <p className="p-5 text-sm text-slate-500">
            No employees found yet.{" "}
            <Link href="/employees/new" className="text-teal-600 underline">
              Add your first employee
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {recentEmployees.map((emp) => (
              <li
                key={emp.id}
                className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <Link
                    href={`/employees/${emp.id}`}
                    className="text-sm font-medium text-slate-900 hover:text-teal-600"
                  >
                    {emp.name}
                  </Link>
                  <p className="text-xs text-slate-500">
                    {emp.designation} · {emp.department}
                  </p>
                </div>
                <span
                  className={`inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    emp.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {emp.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
