"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEmployees } from "@/components/EmployeeProvider";

export default function EmployeeProfilePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { isInitialized, getEmployeeById, deleteEmployee } = useEmployees();

  const id = params.id;
  const employee = getEmployeeById(id);

  if (!isInitialized) {
    return (
      <p className="py-12 text-center text-sm text-slate-500">
        Loading employee profile...
      </p>
    );
  }

  if (!employee) {
    return (
      <section className="mx-auto max-w-lg py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
          Missing Record
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Employee not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          No employee exists with ID &ldquo;{id}&rdquo;. They may have been
          deleted or the link may be incorrect.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/employees"
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Back to Directory
          </Link>
          <Link
            href="/"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Dashboard
          </Link>
        </div>
      </section>
    );
  }

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${employee.name}?`)) {
      deleteEmployee(employee.id);
      router.push("/employees");
    }
  };

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <Link
        href="/employees"
        className="inline-flex text-sm font-medium text-slate-600 hover:text-teal-600"
      >
        ← Back to Directory
      </Link>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              {employee.name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {employee.designation} · {employee.department}
            </p>
          </div>
          <span
            className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium ${
              employee.status === "Active"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-amber-50 text-amber-700"
            }`}
          >
            {employee.status}
          </span>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Employee ID
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {employee.id}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Email Address
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {employee.email}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Department
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {employee.department}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Designation
            </dt>
            <dd className="mt-1 text-sm font-medium text-slate-900">
              {employee.designation}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
          <Link
            href={`/employees/${employee.id}/edit`}
            className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
          >
            Edit Employee
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete Employee
          </button>
        </div>
      </div>
    </section>
  );
}
