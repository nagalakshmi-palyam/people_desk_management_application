# AI Usage Log — PeopleDesk

This log records how **Antigravity** was used as an AI assistant during the development of **PeopleDesk (Employee Management Dashboard)**, including files changed, concepts learned, fixes made, and verification performed.

---

## Module 0: Assignment Review & Planning
- **Prompt / Goal:** Review the 9-page PeopleDesk assignment PDF and break it into a step-by-step build plan.
- **Files Changed:** None (planning only).
- **What I Understood:** The 8 mandatory modules, required App Router routes, Server/Client Component boundaries, and why `localStorage` must initialize before writing.
- **Verification:** Approved the module-by-module plan before coding.

---

## Module 1: Types & Layout Shell
- **Prompt / Goal:** Create TypeScript models, responsive navigation (`Sidebar`, `Navbar`), shared `layout.tsx`, `about/page.tsx`, and `not-found.tsx`.
- **Files Changed:**
  - `types/employee.ts`
  - `components/Sidebar.tsx`
  - `components/Navbar.tsx`
  - `app/layout.tsx`
  - `app/about/page.tsx`
  - `app/not-found.tsx`
- **What I Understood:** Why `Sidebar` and `Navbar` require `"use client"` (for `usePathname()`), while `about/page.tsx` and `not-found.tsx` remain Server Components.
- **Fixes / Corrections:**
  - Restored `Sidebar.tsx`, `Navbar.tsx`, `about/page.tsx`, and `types/employee.ts` when they were empty (`TS2306: File is not a module`).
  - Added missing `import Image from "next/image"` in `app/not-found.tsx`.
  - Aligned `Sidebar.tsx` theme from dark/blue to match `Navbar.tsx` light/teal theme and hid it on mobile (`hidden md:flex`).
- **Verification:** Ran `npx tsc --noEmit` (0 errors) and verified navigation in the browser.

---

## Module 2: External API Fetch & Normalization
- **Prompt / Goal:** Fetch initial seed data from JSONPlaceholder in a Server Component, normalize it, and add loading/error UI.
- **Files Changed:**
  - `lib/employees.ts`
  - `app/loading.tsx`
  - `app/error.tsx`
- **What I Understood:** Server Components can fetch data directly and pass serializable props to Client Components. Always check `response.ok` before parsing JSON and handle root-layout fetch errors explicitly.
- **Fixes / Corrections:**
  - Changed `cache: "no-store"` to `cache: "force-cache"` in `lib/employees.ts` to fix the Next.js 16 **Blocking Route** prerendering error.
- **Verification:** Ran `npx tsc --noEmit` (0 errors).

---

## Module 3: React Context & Local Storage
- **Prompt / Goal:** Share employee state across routes using React Context and persist changes in `localStorage`.
- **Files Changed:**
  - `components/EmployeeProvider.tsx`
  - `app/layout.tsx`
- **What I Understood:** How `createContext` / `useContext` shares state without prop-drilling, why `localStorage` is only accessed in `useEffect` (browser-only), and why we use two `useEffect` hooks so saved data isn't overwritten before initialization.
- **Fixes / Corrections:**
  - Restored `<EmployeeProvider>` wrapper in `app/layout.tsx` to fix `useEmployees must be used inside an EmployeeProvider`.
  - Wrapped `<Sidebar />` and `<Navbar />` in `<Suspense>` to fix the Next.js 16 `usePathname()` Blocking Route error.
  - Wrapped the `localStorage` read inside `setTimeout(..., 0)` in `EmployeeProvider.tsx` to satisfy ESLint's `react-hooks/set-state-in-effect` rule.
- **Verification:** Ran `npx tsc --noEmit` (0 errors).

---

## Module 4: Dashboard & Live Statistics
- **Prompt / Goal:** Build a reusable `StatCard` component and dashboard page showing derived totals.
- **Files Changed:**
  - `components/StatCard.tsx`
  - `app/page.tsx`
- **What I Understood:** Derived state (`total`, `active`, `inactive`, `uniqueDepartments`) should be computed directly from `employees` instead of stored separately in `useState`.
- **Verification:** Checked `/` in browser and ran `npx tsc --noEmit` (0 errors).

---

## Module 5: Employee Directory & Search/Filter
- **Prompt / Goal:** Build the employee directory with combined search, department, and status filters plus an empty state.
- **Files Changed:**
  - `components/EmployeeCard.tsx`
  - `components/SearchFilter.tsx`
  - `app/employees/page.tsx`
- **What I Understood:** Combining multiple filter conditions inside `.filter()` and using stable `key={emp.id}` props when rendering lists.
- **Fixes / Corrections:**
  - Removed unused `Link` import in `app/employees/page.tsx` flagged by ESLint.
- **Verification:** Ran `npx tsc --noEmit` (0 errors) and tested combined filters and empty state.

---

## Module 6: Add & Edit Controlled Forms
- **Prompt / Goal:** Create a reusable controlled form with validation for adding and editing employees.
- **Files Changed:**
  - `components/EmployeeForm.tsx`
  - `app/employees/new/page.tsx`
  - `app/employees/[id]/edit/page.tsx`
- **What I Understood:** Controlled inputs bind `value` and `onChange` to React state, and immutable updates (`map`, `filter`, spread) prevent direct state mutation.
- **Verification:** Tested empty form submission and invalid email validation, plus `npx tsc --noEmit` (0 errors).

---

## Module 7: Employee Profile (Dynamic Route)
- **Prompt / Goal:** Build `/employees/[id]` with profile details, edit/delete/back actions, and missing-record UI.
- **Files Changed:**
  - `app/employees/[id]/page.tsx`
- **What I Understood:** Checking `if (!isInitialized)` before `if (!employee)` ensures local-only records aren't falsely treated as missing on page refresh.
- **Verification:** Tested valid profiles, browser refresh, and invalid ID (`/employees/does-not-exist`).

---

## Module 8: Verification, Documentation & Deployment Prep
- **Prompt / Goal:** Run lint and TypeScript checks, write `README.md`, and prepare for GitHub and Vercel deployment.
- **Files Changed:**
  - `README.md`
  - `AI_LOG.md`
- **Verification:**
  - `npm run lint` — **0 errors, 0 warnings**
  - `npx tsc --noEmit` — **0 errors**
