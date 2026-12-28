
import type { Metadata } from "next";
import "./globals.css";

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "PeopleDesk | Employee Management",
  description: "Employee Management Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <div className="flex min-h-screen">
          <Sidebar />

          <div className="min-w-0 flex-1">
            <Navbar />

            <main className="p-5 md:p-8">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
