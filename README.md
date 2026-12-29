# PeopleDesk — Employee Management Dashboard

A responsive, browser-local employee directory and management dashboard built with **Next.js App Router**, **React**, **TypeScript**, and **Tailwind CSS** for the **FSD + FDE Holiday Build Challenge**.

## Features

- **Dashboard (`/`)**: Live derived metrics for Total, Active, Inactive employees, and Unique Departments, plus a Recent Employees list.
- **Employee Directory (`/employees`)**: Responsive card grid with combined search (name or email), department filter, status filter, and empty state.
- **Add Employee (`/employees/new`)**: Controlled form with required-field and email validation.
- **Employee Profile (`/employees/[id]`)**: Dynamic route displaying employee details with Back, Edit, and Delete actions, plus a friendly missing-record screen for invalid/deleted IDs.
- **Edit Employee (`/employees/[id]/edit`)**: Pre-filled controlled form with immutable state updates.
- **Delete Confirmation**: Confirmation dialog before removing any employee record.
- **API Integration**: Initial seed data fetched server-side from [JSONPlaceholder Users API](https://jsonplaceholder.typicode.com/users) and normalized into typed `Employee` records.
- **Local Storage Persistence**: All additions, edits, and deletions persist in browser `localStorage` across refreshes.
- **Error, Loading & 404 UI**: Dedicated `loading.tsx`, `error.tsx`, and `not-found.tsx` boundaries.
- **About Page (`/about`)**: Project overview, tech stack, and limitations.

## Tech Stack

- Next.js (App Router) & React
- TypeScript
- Tailwind CSS
- JSONPlaceholder public Users API (initial seed data)
- Browser Local Storage (client-side persistence)

## Architecture

```text
JSONPlaceholder Users API (GET /users)
        ↓ async fetch (cache: "force-cache")
Server Component (app/layout.tsx + lib/employees.ts)
        ↓ serializable typed props (initialEmployees, initialError)
Client EmployeeProvider (components/EmployeeProvider.tsx)
        ↓ shared React Context state + CRUD actions
Pages & Components (Dashboard, Directory, Profile, Add/Edit Forms)
        ↓ read on mount / write after initialization
Browser Local Storage ("peopledesk_employees")
```

## Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Dashboard overview |
| `/employees` | Employee directory with search & filters |
| `/employees/new` | Add new employee |
| `/employees/[id]` | Employee profile & missing-record UI |
| `/employees/[id]/edit` | Edit employee |
| `/about` | Project information |

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Verification Commands

```bash
# Lint check
npm run lint

# TypeScript type check
npx tsc --noEmit

# Production build
npm run build
```

## Test Evidence

| Case | Scenario | Expected Result | Actual Result |
| :--- | :--- | :--- | :--- |
| Normal | Add a new employee with valid details and refresh the page | Record appears on `/employees/[id]`, `/employees`, and persists after refresh; dashboard totals increment | *Pass — verified locally* |
| Failure | Submit `/employees/new` with empty fields or invalid email (`abc`) | Form blocks submission and displays inline validation error messages | *Pass — verified locally* |
| Edge | Visit `/employees/does-not-exist` | Displays friendly "Employee not found" screen with navigation links | *Pass — verified locally* |

## Limitations

- All employee records are **fictional**; no real personal data is collected.
- Data is stored locally in the browser (`localStorage`), so there is no backend database, authentication, or cross-device sync.
- Clearing browser storage resets the directory to the initial JSONPlaceholder seed data.

## AI Contribution & Verification

- Used **Antigravity** as an AI coding assistant, building one module at a time:
  1. Types & layout shell (`types/employee.ts`, `Sidebar.tsx`, `Navbar.tsx`, `about`, `not-found`)
  2. Server API fetch & normalization (`lib/employees.ts`, `loading.tsx`, `error.tsx`)
  3. React Context & Local Storage provider (`EmployeeProvider.tsx`, `app/layout.tsx`)
  4. Dashboard & stats (`StatCard.tsx`, `app/page.tsx`)
  5. Directory & search/filter (`EmployeeCard.tsx`, `SearchFilter.tsx`, `app/employees/page.tsx`)
  6. Controlled Add/Edit forms with validation (`EmployeeForm.tsx`, `new/page.tsx`, `edit/page.tsx`)
  7. Employee profile dynamic route (`[id]/page.tsx`)
- Fixed Next.js 16 prerendering issues (`cache: "force-cache"` in `lib/employees.ts` and `<Suspense>` around `usePathname()` in `Navbar.tsx` / `Sidebar.tsx`).
- Verified types with `npx tsc --noEmit` and matched the `Sidebar` light + teal theme to `Navbar`.
