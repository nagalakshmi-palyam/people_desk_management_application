"use client";

import { useRouter } from "next/navigation";
import EmployeeForm from "@/components/EmployeeForm";
import {
  useEmployees,
  type NewEmployeeInput,
} from "@/components/EmployeeProvider";

export default function NewEmployeePage() {
  const router = useRouter();
  const { addEmployee } = useEmployees();

  const handleCreate = (values: NewEmployeeInput) => {
    const created = addEmployee(values);
    router.push(`/employees/${created.id}`);
  };

  return (
    <section className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Add Employee
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Create a new fictional employee record. All fields are required.
        </p>
      </div>

      <EmployeeForm
        submitLabel="Add Employee"
        cancelHref="/employees"
        onSubmit={handleCreate}
      />
    </section>
  );
}
