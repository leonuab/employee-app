// Employee information stored in memory
let employees = [
    { id: 2322, name: "John Smith", department: "Design", salary: 85250 },
    { id: 5091, name: "Jane Mitchell", department: "Accounting", salary: 72968 },
    { id: 1017, name: "Kate Stuart", department: "Sales", salary: 68225 },
    { id: 7804, name: "Pat Johnson", department: "Manufacturing", salary: 79000 }
];

// Return all employees
function getAllEmployees() {
    return employees;
}

// Search for an employee and return the position in the array
function findEmployee(id) {
    for (let i = 0; i < employees.length; i++) {
        if (employees[i].id === id) {
            return i;
        }
    }
    return -1;
}

// Create an employee
function addEmployee(employee) {
    employees.push(employee);
}

// Update an employee
function updateEmployee(index, employee) {
    employees[index] = employee;
}

// Delete an employee
function deleteEmployee(index) {
    employees.splice(index, 1);
}

module.exports = {
    getAllEmployees: getAllEmployees,
    findEmployee: findEmployee,
    addEmployee: addEmployee,
    updateEmployee: updateEmployee,
    deleteEmployee: deleteEmployee
};
