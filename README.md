JWT Authentication Practice
A Node.js practice project demonstrating JWT (JSON Web Token) authentication with Express.js. 
This project implements secure user authentication, token generation, and role-based access control.

Features
User Login: Authenticate users with username/password and receive JWT tokens
Token Verification: Custom middleware to validate and verify JWT tokens from Bearer headers
Role-Based Access Control: Protect endpoints based on user roles (admin/student)
Express Server: RESTful API built with Express.js running on port 3000
CORS Support: Cross-origin resource sharing enabled for API access

Tech Stack
Express.js - Web framework
JWT (jsonwebtoken) - Token authentication
Body-parser - Request body parsing
CORS - Cross-origin requests
Nodemon - Development server auto-refresh

Endpoints
POST /login - User login (generates JWT token)
GET /students-data - Protected route (requires admin JWT token)
GET / - Health check
Demo Users
omkar (admin) - password: omkar
gowtham (student) - password: gowtham
