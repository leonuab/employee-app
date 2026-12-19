// Create the web server using Express
const express = require("express");
const data = require("./employees");
const app = express();

// Allow Express to read JSON request bodies
app.use(express.json());

// Check the employee's name, department and salary.
function validEmployee(employee) {
    if (!employee) {
        return false;
    }
    if (typeof employee.name !== "string" || employee.name.trim() === "") {
        return false;
    }
    if (typeof employee.department !== "string" || employee.department.trim() === "") {
        return false;
    }
    if (typeof employee.salary !== "number" ||
        !Number.isFinite(employee.salary) || employee.salary < 0) {
        return false;
    }
    return true;
}

app.get("/", function(req, res) {

    res.sendFile(__dirname + "/index.html");

});

// GET /employee - Retrieve all employees
app.get("/employee", function(req, res) {
    res.status(200).json(data.getAllEmployees());
});

// GET /employee/:id - Retrieve one employee
app.get("/employee/:id", function(req, res) {
    let id = Number(req.params.id);
    let index = data.findEmployee(id);

    if (index === -1) {
        res.status(404).json({ error: "Employee not found" });
    } else {
        res.status(200).json(data.getAllEmployees()[index]);
    }
});

// POST /employee - Create an employee
app.post("/employee", function(req, res) {
    let employee = req.body;

    if (!validEmployee(employee) || !Number.isInteger(employee.id)
        || employee.id <= 0) {
        res.status(400).json({ error: "Invalid employee information" });
        return;
    }

    if (data.findEmployee(employee.id) !== -1) {
        res.status(409).json({ error: "Employee ID already exists" });
        return;
    }

    let newEmployee = {
        id: employee.id,
        name: employee.name,
        department: employee.department,
        salary: employee.salary
    };

    data.addEmployee(newEmployee);
    res.status(201).json(newEmployee);
});

// PUT /employee/:id - Update an employee
app.put("/employee/:id", function(req, res) {
    let id = Number(req.params.id);
    let index = data.findEmployee(id);

    if (index === -1) {
        res.status(404).json({ error: "Employee not found" });
        return;
    }

    let employee = req.body;

    if (!validEmployee(employee)) {
        res.status(400).json({ error: "Invalid employee information" });
        return;
    }

    if (employee.id !== undefined && employee.id !== id) {
        res.status(400).json({ error: "Employee ID cannot be changed" });
        return;
    }

    let updatedEmployee = {
        id: id,
        name: employee.name,
        department: employee.department,
        salary: employee.salary
    };

    data.updateEmployee(index, updatedEmployee);
    res.status(200).json(updatedEmployee);
});

// DELETE /employee/:id - Delete an employee
app.delete("/employee/:id", function(req, res) {
    let id = Number(req.params.id);
    let index = data.findEmployee(id);

    if (index === -1) {
        res.status(404).json({ error: "Employee not found" });
    } else {
        data.deleteEmployee(index);
        res.status(204).end();
    }
});

// Start the server on port 3000, unless another port is specified
let port = 3000;

if (process.env.PORT) {
    port = Number(process.env.PORT);
} else if (process.argv[2]) {
    port = Number(process.argv[2]);
}

let host = "127.0.0.1";

if (process.env.PORT) {
    host = "0.0.0.0";
}

app.listen(port, host, function() {

    console.log("Server running on port " + port);

});
