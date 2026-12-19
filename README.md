# EE 655/755 Assignment 1 — beginner implementation

1. Install Node.js (version 18 or later) on your computer.
2. Open a terminal in the extracted folder.
3. Run npm install to install Express.
4. Run node server.js 3000 to start Server A.
5. Open Postman and use http://127.0.0.1:3000/employee.
6. For the multiple-server experiment, open a second terminal in the same folder and run node server.js 3001.

The two JavaScript files use ordinary functions, for loops, if statements, arrays and objects.
For POST and PUT in Postman, choose Body > raw > JSON.
POST requires id, name, department and salary. PUT requires name, department and salary; id is taken from the URL and cannot be changed.
DELETE returns 204 with no body.
This is a local teaching example; memory is not shared or persisted. No authentication or production hardening is included.
Malformed JSON is handled by Express's default error handler.
