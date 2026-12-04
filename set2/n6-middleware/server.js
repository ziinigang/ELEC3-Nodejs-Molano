
const http = require("http");

const students = [
    { id: 1, name: "Joseph Molina", course: "BSIT" },
    { id: 2, name: "Estifanie Fernando", course: "BSCS" },
    { id: 3, name: "Danica Cabuay", course: "BSIT" }
];

// Middleware 1: Logs each request
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();
    console.log(`[${dateTime}] ${req.method} ${req.url}`);
    next();
}

// Middleware 2: Sets JSON content type
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Runs middleware in order
function runMiddleware(req, res, middlewares, done, index = 0) {
    if (index === middlewares.length) {
        return done();
    }

    middlewares[index](req, res, () => {
        runMiddleware(req, res, middlewares, done, index + 1);
    });
}

// Creates the HTTP server
const server = http.createServer((req, res) => {
    runMiddleware(
        req,
        res,
        [loggerMiddleware, jsonMiddleware],
        () => handleRequest(req, res)
    );
});

// Handles API requests
function handleRequest(req, res) {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const parts = url.pathname.split("/").filter(Boolean);

    if (parts[0] !== "api" || parts[1] !== "students") {
        return sendJSON(res, 404, { message: "Endpoint not found" });
    }

    const id = parts[2] ? Number(parts[2]) : null;

    // GET all students
    if (req.method === "GET" && id === null) {
        return sendJSON(res, 200, students);
    }

    // GET one student
    if (req.method === "GET" && id !== null) {
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendJSON(res, 404, { message: "Student not found" });
        }

        return sendJSON(res, 200, student);
    }

    // POST a new student
    if (req.method === "POST" && id === null) {
        return readBody(req, res, body => {
            if (!body.name || !body.course) {
                return sendJSON(res, 400, {
                    message: "Name and course are required"
                });
            }

            const newStudent = {
                id: students.length
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1,
                name: body.name,
                course: body.course
            };

            students.push(newStudent);
            sendJSON(res, 201, newStudent);
        });
    }

    // PUT to update a student
    if (req.method === "PUT" && id !== null) {
        const student = students.find(s => s.id === id);

        if (!student) {
            return sendJSON(res, 404, { message: "Student not found" });
        }

        return readBody(req, res, body => {
            student.name = body.name ?? student.name;
            student.course = body.course ?? student.course;

            sendJSON(res, 200, student);
        });
    }

    // DELETE a student
    if (req.method === "DELETE" && id !== null) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendJSON(res, 404, { message: "Student not found" });
        }

        const deletedStudent = students.splice(index, 1)[0];

        return sendJSON(res, 200, {
            message: "Student deleted successfully",
            student: deletedStudent
        });
    }

    return sendJSON(res, 404, { message: "Endpoint not found" });
}

// Reads JSON request body
function readBody(req, res, callback) {
    let data = "";

    req.on("data", chunk => {
        data += chunk;
    });

    req.on("end", () => {
        try {
            const body = JSON.parse(data);
            callback(body);
        } catch (error) {
            sendJSON(res, 400, { message: "Invalid JSON body" });
        }
    });
}

// Sends JSON response
function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode);
    res.end(JSON.stringify(data));
}

// Starts the server
server.listen(8002, () => {
    console.log("N6 Student API running at http://localhost:8002");
});
