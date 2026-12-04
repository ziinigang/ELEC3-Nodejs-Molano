# ELEC3-Nodejs-Molano

**Name:** Zheena Collene V. Molano  
**Section:** IV-BSIT-B  
**Course:** ELEC 3 - Node.js

# Set 1 Activities

## N1 - Project Setup and Package Management

Demonstrates Node.js project setup, npm package installation, and package management.

**Folder:** [n1-setup](set1/n1-setup/)

**Run commands:**
```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshot:**

![N1 Project Setup](set1/n1-setup/screenshots/n1_npm_start.png)

## N2 - Modular Calculator

Demonstrates a modular calculator using separate JavaScript files for operations and result formatting.

**Folder:** [n2-calculator](set1/n2-calculator/)

**Run commands:**
```bash
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8
```

**Screenshot:**

![N2 Calculator Operations](set1/n2-calculator/screenshots/n2_calculator_operations.png)

## N3 - File Manager

Demonstrates creating, reading, updating, deleting, and listing text files using Node.js.

**Folder:** [n3-file-manager](set1/n3-file-manager/)

**Run commands:**
```bash
cd set1/n3-file-manager
node index.js create notes.txt "Hello Node.js"
node index.js read notes.txt
node index.js update notes.txt " Updated content"
node index.js delete notes.txt
node index.js list
```

**Screenshot:**

![N3 File Manager](set1/n3-file-manager/screenshots/n3_list-file.png)

# Set 2 Activities

## N4 - Basic HTTP Server

Demonstrates creating a basic HTTP server using Node.js built-in HTTP module. The server handles different routes, including the home, about, and contact pages, and displays a 404 page for unknown routes.

**Folder:** [n4-server](set2/n4-server/)

**Run commands:**
```bash
cd set2/n4-server
node server.js
```

**Screenshots:**

![N4 Home Page](set2/n4-server/screenshots/n4_home.png)

## N5 - REST-style API

Demonstrates creating a Student REST API using Node.js. It supports viewing all students, viewing one student, adding, updating, and deleting student records using HTTP methods and JSON responses.

**Folder:** [n5-api](set2/n5-api/)

**Run commands:**
```bash
cd set2/n5-api
node server.js
```

**Base URL:** `http://localhost:8001/api/students`

**Screenshots:**

![N5 Get All Students](set2/n5-api/screenshots/n5_get_all.png)

## N6 - Middleware and API Testing

Demonstrates using middleware in a Student REST API. The logger middleware records the request method, URL, and date and time, while the JSON middleware sets the response Content-Type header to application/json. The API endpoints are tested using Postman.

**Folder:** [n6-middleware](set2/n6-middleware/)

**Run commands:**
```bash
cd set2/n6-middleware
node server.js
```

**Base URL:** `http://localhost:8002/api/students`

**Screenshots:**

![N6 Get All Students](set2/n6-middleware/screenshots/n6_get_all.png)

# Repository Structure

```text
ELEC3-Nodejs-Molano/
├── README.md
├── .gitignore
├── set1/
│   ├── n1-setup/
│   ├── n2-calculator/
│   └── n3-file-manager/
└── set2/
    ├── n4-server/
    ├── n5-api/
    └── n6-middleware/
```