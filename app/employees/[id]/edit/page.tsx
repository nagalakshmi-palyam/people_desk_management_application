"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import EmployeeForm from "@/components/EmployeeForm";
import {
  useEmployees,
  type NewEmployeeInput,
} from "@/components/EmployeeProvider";

export default function EditEmployeePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { isInitialized, getEmployeeById, updateEmployee } = useEmployees();

  const id = params.id;
  const employee = getEmployeeById(id);

  if (!isInitialized) {
    return (
      <p className="py-12 text-center text-sm text-slate-500">
        Loading employee record...
      </p>
    );
  }

  if (!employee) {
    return (
      <section className="mx-auto max-w-lg py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">
          Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Employee record not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          We could not find an employee with ID &ldquo;{id}&rdquo;.
        </p>
        <Link
          href="/employees"
          className="mt-6 inline-flex rounded-lg bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
        >
          Back to Directory
        </Link>
      </section>
    );
  }

  const handleUpdate = (values: NewEmployeeInput) => {
    updateEmployee(employee.id, values);
    router.push(`/employees/${employee.id}`);
  };

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Edit Employee
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Update details for {employee.name}.
        </p>
      </div>

      <EmployeeForm
        initialValues={{
          name: employee.name,
          email: employee.email,
          department: employee.department,
          designation: employee.designation,
          status: employee.status,
        }}
        submitLabel="Save Changes"
        cancelHref={`/employees/${employee.id}`}
        onSubmit={handleUpdate}
      />
    </section>
  );
}
