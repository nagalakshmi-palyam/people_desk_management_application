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
- **Actual Result:** Employee Karthi was added successfully and appeared in the employee directory with the entered details.
- **Status:** Pass
- **Screenshot:** `screenshots/TC02-add-employee.png`

### TC03 – Invalid Email Validation (Failure Test)
- **Steps:** Open the Add Employee form, enter the name "Pooja", provide an invalid email address (pooja@com), fill in the remaining required fields and attempt to submit.
- **Expected Result:** Validation message appears and employee is not added.
- **Actual Result:** The application correctly detected the invalid email address and displayed the error message "Please enter a valid email address." The form remained open and the employee was not submitted.
- **Status:** Pass
- **Screenshot:** `screenshots/TC03-invalid-email.png`

### TC04 – Edit Employee
- **Steps:** Open an employee record, change details and save.
- **Expected Result:** Updated details appear correctly.
- **Actual Result:** Employee's status was successfully updated from Active to Inactive, and the designation was changed from Software Engineer to Front-End Engineer. The updated details were displayed correctly on the employee profile.
- **Status:** Pass
- **Screenshot:** `screenshots/TC04-edit-employee.png`

### TC05 – Delete Employee
- **Steps:** Select delete for an employee.
- **Expected Result:** Confirmation is requested before deletion.
- **Actual Result:** The application displayed a delete confirmation dialog before removing the employee. After confirming the deletion, the selected employee was successfully removed from the employee directory.
- **Status:** Pass
- **Screenshot:** `screenshots/TC05-delete-confirmation.png`
- **Screenshot:** `screenshots/TC05-delete-results.png`

### TC06 – Search and Filter
- **Steps:** Search by employee name and apply department/status filters.
- **Expected Result:** Only matching employees are displayed.
- **Actual Result:** The application successfully applied the search keyword and both filters. It displayed one matching employee, Clementine Bauch, whose department is Design and status is Active. The directory correctly showed "Showing 1 of 8 employees".
- **Status:** Pass
- **Screenshot:** `screenshots/TC06-search-filter.png`

### TC07 – Local Storage Persistence
- **Steps:** Add an employee and refresh the browser.
- **Expected Result:** Added employee remains available after refresh.
- **Actual Result:**  The newly added employee details should be saved in the browser's Local Storage and remain available in the employee directory even after refreshing the browser. All employee information, including name, email, department, designation and status, should remain unchanged.
- **Status:** Pass
- **Screenshot:** `screenshots/TC07-before-refresh.png`
- **Screenshot:** `screenshots/TC07-after-refresh.png`
- **Screenshot:** `screenshots/TC07-local-storage.png`


### TC08 – Invalid Employee ID
- **Steps:** Open an employee URL with a non-existing ID.
- **Expected Result:** A helpful missing-record message is displayed.
- **Actual Result:** The application successfully detected the invalid employee ID and displayed a custom "Employee not found" message with the explanation "No employee exists with ID 19." The page also provided Back to Directory and Dashboard navigation buttons. The application handled the invalid request gracefully without crashing.
- **Status:** Pass
- **Screenshot:** `screenshots/TC08-invalid-employee.png`

## Build Verification

- ESLint: PASS
- TypeScript: PASS
- Production Build: PASS

## Known Issues

None