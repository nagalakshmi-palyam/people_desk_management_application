"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

const navigation = [
  {
    name: "Dashboard",
    href: "/",
    icon: "⌂",
  },
  {
    name: "Employees",
    href: "/employees",
    icon: "♙",
  },
  {
    name: "About",
    href: "/about",
    icon: "ⓘ",
  },
];

function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 space-y-1 px-4 py-6">
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Main Menu
      </p>

      {navigation.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-teal-50 text-teal-700"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}

// Sidebar wrapped inside Suspense for usePathname()
export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-slate-200 bg-white text-slate-900 md:flex">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-lg font-bold text-white">
          P
        </div>

        <div>
          <h1 className="text-lg font-bold text-slate-900">
            People<span className="text-teal-600">Desk</span>
          </h1>
          <p className="text-xs text-slate-500">
            Employee Management
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex-1 px-4 py-6 text-sm text-slate-500">
            Loading navigation...
          </div>
        }
      >
        <SidebarNav />
      </Suspense>

      <div className="border-t border-slate-200 p-5">
        <p className="text-xs text-slate-500">
          PeopleDesk Dashboard
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Version 1.0.0
        </p>
      </div>
    </aside>
  );
}
