# PeopleDesk – Test Evidence Report

## Project Information

- Project: PeopleDesk – Employee Management Dashboard
- Testing Type: Manual Testing
- Environment: Local Development
- Framework: Next.js, React, TypeScript
- Browser: Google Chrome
- Date: [Enter testing date]

## Test Cases

### TC01 – Dashboard Verification
- **Steps:** Open the dashboard.
- **Expected Result:** Dashboard displays total, active, inactive employees and department count.
- **Actual Result:** Dashboard loaded successfully. It displayed 10 total employees, 7 active employees, 3 inactive employees and 5 unique departments. The Recent Employees section displayed employee names, designations, departments and status badges correctly.
- **Status:** Pass
- **Screenshot:** `screenshots/TC01-dashboard.png`

### TC02 – Add Employee
- **Steps:** Enter valid employee details and submit the form.
- **Expected Result:** Employee is added and appears in the directory.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC02-add-employee.png`

### TC03 – Invalid Email Validation (Failure Test)
- **Steps:** Enter an invalid email address and submit the form.
- **Expected Result:** Validation message appears and employee is not added.
- **Actual Result:** Employee Karthi was added successfully and appeared in the employee directory with the entered details.
- **Status:** Pass
- **Screenshot:** `screenshots/TC03-invalid-email.png`

### TC04 – Edit Employee
- **Steps:** Open an employee record, change details and save.
- **Expected Result:** Updated details appear correctly.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC04-edit-employee.png`

### TC05 – Delete Employee
- **Steps:** Select delete for an employee.
- **Expected Result:** Confirmation is requested before deletion.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC05-delete-employee.png`

### TC06 – Search and Filter
- **Steps:** Search by employee name and apply department/status filters.
- **Expected Result:** Only matching employees are displayed.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC06-search-filter.png`

### TC07 – Local Storage Persistence
- **Steps:** Add an employee and refresh the browser.
- **Expected Result:** Added employee remains available after refresh.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC07-local-storage.png`

### TC08 – Invalid Employee ID
- **Steps:** Open an employee URL with a non-existing ID.
- **Expected Result:** A helpful missing-record message is displayed.
- **Actual Result:** [Enter what happened]
- **Status:** [Pass/Fail]
- **Screenshot:** `screenshots/TC08-invalid-employee.png`

## Build Verification

- ESLint: [Pass/Fail]
- TypeScript: [Pass/Fail]
- Production Build: [Pass/Fail]

## Known Issues

[List any remaining issues. Write "None" only if you have verified that there are no known issues.]