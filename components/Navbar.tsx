"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/employees", label: "Employees" },
  { href: "/employees/new", label: "Add" },
  { href: "/about", label: "About" },
];



export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="flex h-20 items-center border-b border-slate-200 bg-white px-6">
          <p className="text-sm text-slate-500">
            Loading navigation...
          </p>
        </header>
      }
    >
      <NavbarContent />
    </Suspense>
  );
}

function NavbarContent() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/employees") {
      return pathname.startsWith("/employees") && pathname !== "/employees/new";
    }
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-slate-900 md:hidden"
        >
          People<span className="text-teal-600">Desk</span>
        </Link>
        <p className="hidden text-sm font-medium text-slate-600 md:block">
          Employee Management Dashboard
        </p>
        <Link
          href="/employees/new"
          className="rounded-lg bg-teal-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-teal-700"
        >
          + Add Employee
        </Link>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-2 md:hidden"
      >
        {navItems.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${active
                  ? "bg-teal-50 text-teal-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
