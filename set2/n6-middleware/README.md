# N6 - Middleware and API Testing

**Name:** Zheena Collene V. Molano  
**Section:** IV-BSIT-B  
**Course:** ELEC 3 - Node.js Programming

## Project Description

This project is a Student REST API with two middleware functions. The logger middleware records the request method, URL, and date and time in the terminal. The JSON middleware sets the response Content-Type header to application/json.

## How to Run

1. Open the project folder in the terminal.
2. Run the following command:

```bash
node server.js
```

3. Open Postman and use this base URL:

```text
http://localhost:8002/api/students
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Display all students |
| GET | `/api/students/:id` | Display one student |
| POST | `/api/students` | Add a new student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

## Middleware Functions

1. **loggerMiddleware** - Records the request method, URL, and date and time in the terminal.
2. **jsonMiddleware** - Sets the response Content-Type header to application/json.

Both middleware functions call `next()` to continue processing the request.

## Testing

All API endpoints were tested using Postman. Screenshots of the API responses and middleware functions are included in the `screenshots` folder.

## Screenshots

- `n6_get_all.png`
- `n6_get_one.png`
- `n6_get_not_found.png`
- `n6_post.png`
- `n6_put.png`
- `n6_delete.png`
- `n6_logger_middleware.png`
- `n6_json_middleware.png`

## Written Answer

The `N6_answers.docx` file contains the explanation of middleware and its role in the request-response cycle.