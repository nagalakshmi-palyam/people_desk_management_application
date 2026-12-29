"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Employee } from "@/types/employee";

const STORAGE_KEY = "peopledesk_employees";

export type NewEmployeeInput = Omit<Employee, "id">;

interface EmployeeContextValue {
  employees: Employee[];
  isInitialized: boolean;
  apiError: string | null;
  addEmployee: (input: NewEmployeeInput) => Employee;
  updateEmployee: (id: string, input: NewEmployeeInput) => void;
  deleteEmployee: (id: string) => void;
  getEmployeeById: (id: string) => Employee | undefined;
}

const EmployeeContext = createContext<EmployeeContextValue | undefined>(
  undefined
);

interface EmployeeProviderProps {
  initialEmployees: Employee[];
  initialError: string | null;
  children: ReactNode;
}

export default function EmployeeProvider({
  initialEmployees,
  initialError,
  children,
}: EmployeeProviderProps) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [isInitialized, setIsInitialized] = useState(false);

  // 1. Read saved employees from localStorage AFTER mounting in the browser.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setEmployees(parsed as Employee[]);
          }
        }
      } catch {
        // Ignore corrupt localStorage data and keep server-fetched seed data.
      } finally {
        setIsInitialized(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // 2. Persist changes to localStorage ONLY AFTER initialization completes.
  useEffect(() => {
    if (!isInitialized) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }, [employees, isInitialized]);

  const addEmployee = (input: NewEmployeeInput): Employee => {
    const newEmployee: Employee = {
      id: `${Date.now()}`,
      ...input,
    };
    setEmployees((prev) => [newEmployee, ...prev]);
    return newEmployee;
  };

  const updateEmployee = (id: string, input: NewEmployeeInput) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === id ? { ...emp, ...input } : emp))
    );
  };

  const deleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
  };

  const getEmployeeById = (id: string) => {
    return employees.find((emp) => emp.id === id);
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        isInitialized,
        apiError: initialError,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        getEmployeeById,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees(): EmployeeContextValue {
  const context = useContext(EmployeeContext);
  if (!context) {
    throw new Error("useEmployees must be used inside an EmployeeProvider");
  }
  return context;
}
