"use client";

import { useState } from "react";
import Link from "next/link";
import EmployeeCard from "@/components/EmployeeCard";
import SearchFilter from "@/components/SearchFilter";
import { useEmployees } from "@/components/EmployeeProvider";
import type { EmployeeStatus } from "@/types/employee";

export default function EmployeesPage() {
  const { employees, isInitialized, apiError, deleteEmployee } = useEmployees();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [status, setStatus] = useState<EmployeeStatus | "All">("All");

  const departments = Array.from(
    new Set(employees.map((emp) => emp.department))
  ).sort();

  const query = search.trim().toLowerCase();

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      query === "" ||
      emp.name.toLowerCase().includes(query) ||
      emp.email.toLowerCase().includes(query);
    const matchesDepartment =
      department === "All" || emp.department === department;
    const matchesStatus = status === "All" || emp.status === status;

    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const handleReset = () => {
    setSearch("");
    setDepartment("All");
    setStatus("All");
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteEmployee(id);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Employee Directory
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isInitialized
              ? `Showing ${filteredEmployees.length} of ${employees.length} employees`
              : "Loading employees..."}
          </p>
        </div>
        <Link
          href="/employees/new"
          className="inline-flex w-fit rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
        >
          + Add Employee
        </Link>
      </div>

      {apiError && employees.length === 0 ? (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {apiError}
        </div>
      ) : null}

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        department={department}
        onDepartmentChange={setDepartment}
        status={status}
        onStatusChange={setStatus}
        departments={departments}
        onReset={handleReset}
      />

      {!isInitialized ? (
        <p className="py-12 text-center text-sm text-slate-500">
          Loading directory...
        </p>
      ) : filteredEmployees.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <h2 className="text-base font-semibold text-slate-900">
            No matching employees
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Try adjusting your search or filter criteria, or add a new employee.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset filters
            </button>
            <Link
              href="/employees/new"
              className="rounded-lg bg-teal-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-teal-700"
            >
              + Add Employee
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEmployees.map((emp) => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
