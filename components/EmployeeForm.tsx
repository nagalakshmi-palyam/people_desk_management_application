"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import type { EmployeeStatus } from "@/types/employee";
import type { NewEmployeeInput } from "@/components/EmployeeProvider";

interface EmployeeFormProps {
  initialValues?: NewEmployeeInput;
  submitLabel: string;
  cancelHref: string;
  onSubmit: (values: NewEmployeeInput) => void;
}

type FormErrors = Partial<Record<keyof NewEmployeeInput, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEPARTMENT_SUGGESTIONS = [
  "Engineering",
  "Product",
  "Design",
  "Human Resources",
  "Marketing",
  "Sales",
  "Finance",
];

export default function EmployeeForm({
  initialValues,
  submitLabel,
  cancelHref,
  onSubmit,
}: EmployeeFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [email, setEmail] = useState(initialValues?.email ?? "");
  const [department, setDepartment] = useState(initialValues?.department ?? "");
  const [designation, setDesignation] = useState(
    initialValues?.designation ?? ""
  );
  const [status, setStatus] = useState<EmployeeStatus>(
    initialValues?.status ?? "Active"
  );
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Full name is required.";
    }

    if (!email.trim()) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!department.trim()) {
      nextErrors.department = "Department is required.";
    }

    if (!designation.trim()) {
      nextErrors.designation = "Designation is required.";
    }

    if (status !== "Active" && status !== "Inactive") {
      nextErrors.status = "Please select a valid status.";
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      department: department.trim(),
      designation: designation.trim(),
      status,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label
          htmlFor="emp-name"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Full Name
        </label>
        <input
          id="emp-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={Boolean(errors.name)}
          placeholder="e.g. Priya Sharma"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
        {errors.name ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="emp-email"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Email Address
        </label>
        <input
          id="emp-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          placeholder="e.g. priya.sharma@example.com"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        />
        {errors.email ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="emp-department"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Department
          </label>
          <input
            id="emp-department"
            type="text"
            list="department-options"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            aria-invalid={Boolean(errors.department)}
            placeholder="e.g. Engineering"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          <datalist id="department-options">
            {DEPARTMENT_SUGGESTIONS.map((dept) => (
              <option key={dept} value={dept} />
            ))}
          </datalist>
          {errors.department ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.department}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="emp-designation"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Designation
          </label>
          <input
            id="emp-designation"
            type="text"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            aria-invalid={Boolean(errors.designation)}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
          />
          {errors.designation ? (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.designation}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="emp-status"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Status
        </label>
        <select
          id="emp-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as EmployeeStatus)}
          aria-invalid={Boolean(errors.status)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        {errors.status ? (
          <p role="alert" className="mt-1 text-xs text-red-600">
            {errors.status}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
        <Link
          href={cancelHref}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
