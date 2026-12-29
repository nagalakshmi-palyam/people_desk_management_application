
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
    <nav className="flex-1 space-y-2 px-4 py-6">
      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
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
            className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${isActive
              ? "bg-blue-600 text-white"
              : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}

// Sidebar wrapinside the suspence
export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-col bg-slate-900 text-white md:flex">
      <div className="flex h-20 items-center gap-3 border-b border-slate-700 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
          P
        </div>

        <div>
          <h1 className="text-xl font-bold">PeopleDesk</h1>
          <p className="text-xs text-slate-400">
            Employee Management
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="flex-1 px-4 py-6 text-sm text-slate-400">
            Loading navigation...
          </div>
        }
      >
        <SidebarNav />
      </Suspense>

      <div className="border-t border-slate-700 p-5">
        <p className="text-xs text-slate-400">
          PeopleDesk Dashboard
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Version 1.0.0
        </p>
      </div>
    </aside>
  );
}