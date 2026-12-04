
# N5 - REST-style API

**Name:** Zheena Collene V. Molano  
**Section:** IV-BSIT-B  
**Course:** ELEC 3 - Node.js Programming

## Description

This project is a simple Student REST-style API built using Node.js and its built-in HTTP module. It allows users to view, add, update, and delete student records. The student data is stored in an array without using a database.

## How to Run

1. Open the terminal in the `n5-api` folder.
2. Run the following command:

```bash
node server.js
```

3. Open Postman and use:

`http://localhost:8001`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves one student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

## Functions

- **GET:** Displays all student records or a specific student.
- **POST:** Adds a new student using JSON data.
- **PUT:** Updates a student's name and course.
- **DELETE:** Removes a student record.
- **404 Handling:** Returns an error message when a student or endpoint does not exist.

## Sample Student Records

1. Joseph Molina - BSIT
2. Estifanie Fernando - BSCS
3. Danica Cabuay - BSIT

## Screenshots

The `screenshots` folder contains Postman test results for all five API operations, including the not-found response.
