import type { Employee, EmployeeStatus } from "@/types/employee";

interface JsonPlaceholderUser {
  id: number;
  name: string;
  email: string;
}

const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Human Resources",
  "Marketing",
];

const DESIGNATIONS = [
  "Software Engineer",
  "Product Manager",
  "UI/UX Designer",
  "HR Specialist",
  "Marketing Analyst",
];

const API_URL = "https://jsonplaceholder.typicode.com/users";

export interface FetchEmployeesResult {
  employees: Employee[];
  error: string | null;
}

function normalizeUser(user: JsonPlaceholderUser, index: number): Employee {
  const status: EmployeeStatus = index % 4 === 3 ? "Inactive" : "Active";

  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    department: DEPARTMENTS[index % DEPARTMENTS.length],
    designation: DESIGNATIONS[index % DESIGNATIONS.length],
    status,
  };
}

/**
 * Fetches seed employees from JSONPlaceholder on the server.
 * Always checks response.ok before parsing JSON and returns a safe result
 * so the root layout can handle network errors gracefully.
 */
export async function fetchSeedEmployees(): Promise<FetchEmployeesResult> {
  try {
    const response = await fetch(API_URL, {
      cache: "force-cache",
    });

    if (!response.ok) {
      return {
        employees: [],
        error: `Failed to load initial employees (HTTP ${response.status}).`,
      };
    }

    const users: JsonPlaceholderUser[] = await response.json();
    const employees = users.map(normalizeUser);

    return { employees, error: null };
  } catch {
    return {
      employees: [],
      error: "Unable to reach the employee API. Please check your connection and try again.",
    };
  }
}
