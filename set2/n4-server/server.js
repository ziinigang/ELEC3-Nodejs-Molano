
/*
Name: Zheena Collene V. Molano
Section: IV-BSIT-B
Activity: N4 - Basic HTTP Server
Date: December 4, 2026
*/

const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    // Home page
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Welcome to My Home Page!</h1>
            <p>Name: Zheena Collene V. Molano</p>
            <p>Section: IV-BSIT-B</p>
        `);
    }

    // About page
    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>About Me</h1>
            <p>I am an Information Technology student who finds programming challenging but continues to learn and improve.</p>
        `);
    }

    // Contact page
    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
            <h1>Contact</h1>
            <p>Thank you for visiting my website!</p>
            <p>For inquiries, please contact me through my school email.</p>
            <p>Email: 23ln5721_ms@psu.edu.ph</p>
        `);
    }

    // Page not found
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
