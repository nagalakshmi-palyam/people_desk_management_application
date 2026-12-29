import type { Metadata } from "next";
import "./globals.css";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import EmployeeProvider from "@/components/EmployeeProvider";
import { fetchSeedEmployees } from "@/lib/employees";

export const metadata: Metadata = {
  title: "PeopleDesk | Employee Management",
  description: "Employee Management Dashboard",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { employees, error } = await fetchSeedEmployees();

  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <EmployeeProvider initialEmployees={employees} initialError={error}>
          <div className="flex min-h-screen">
            <Sidebar />

            <div className="min-w-0 flex-1">
              <Navbar />

              <main className="mx-auto max-w-6xl p-5 md:p-8">
                {children}
              </main>
            </div>
          </div>
        </EmployeeProvider>
      </body>
    </html>
  );
}
