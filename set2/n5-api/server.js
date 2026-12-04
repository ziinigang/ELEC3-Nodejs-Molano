
/*
Name: Zheena Collene V. Molano
Section: IV-BSIT-B
Activity: N5 - REST-style API
Date: December 4, 2026
*/

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Joseph Molina", course: "BSIT" },
    { id: 2, name: "Estifanie Fernando", course: "BSCS" },
    { id: 3, name: "Danica Cabuay", course: "BSIT" }
];

const server = http.createServer((req, res) => {
    const urlParts = req.url.split("/");
    const id = Number(urlParts[3]);

    // Temporary request log for testing
    console.log("Request:", req.method, req.url);

    // GET all students
    if (req.method === "GET" && req.url === "/api/students") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(students));
    }

    // GET one student
    else if (
        req.method === "GET" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        const student = students.find(s => s.id === id);

        if (student) {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                message: "Student not found"
            }));
        }
    }

    // POST a new student
    else if (req.method === "POST" && req.url === "/api/students") {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newStudent = JSON.parse(body);

                if (!newStudent.name || !newStudent.course) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                }

                newStudent.id = students.length
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1;

                students.push(newStudent);

                res.writeHead(201, { "Content-Type": "application/json" });
                res.end(JSON.stringify(newStudent));

            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    message: "Invalid JSON body"
                }));
            }
        });
    }

    // PUT update a student
    else if (
        req.method === "PUT" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                }

                const updatedData = JSON.parse(body);

                if (!updatedData.name || !updatedData.course) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    return res.end(JSON.stringify({
                        message: "Name and course are required"
                    }));
                }

                student.name = updatedData.name;
                student.course = updatedData.course;

                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(student));

            } catch (error) {
                res.writeHead(400, { "Content-Type": "application/json" });
                res.end(JSON.stringify({
                    message: "Invalid JSON body"
                }));
            }
        });
    }

    // DELETE a student
    else if (
        req.method === "DELETE" &&
        urlParts[1] === "api" &&
        urlParts[2] === "students" &&
        urlParts[3]
    ) {
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                message: "Student not found"
            }));
        } else {
            const deletedStudent = students.splice(index, 1)[0];

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                message: "Student deleted successfully",
                student: deletedStudent
            }));
        }
    }

    // Unknown endpoint
    else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            message: "Endpoint not found"
        }));
    }
});

server.listen(8001, () => {
    console.log("N5 Student API running at http://localhost:8001");
});
