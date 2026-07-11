# User Management Project

A capstone project focused on user management with features covering CRUD operations and more advanced functionality.

## Project Information
- **Project Name:** usermgt
- **Description:** Capstone project for user management
- **Author:** Sandeep S Kunwar
- **License:** ISC
- **Stack:** Node.js, Express.js, EJS

---

## Current Status

The project has been scaffolded and the Express application is configured with:

- Express server
- EJS View Engine
- Static assets
- URL-encoded body parsing
- MVC architecture
- Authentication routes
- Login & Signup flow using controllers and services

---

# Milestones Tracker

| Milestone | Status | Notes |
|-----------|--------|------|
| 1. Scaffolding | ✅ Completed | Created the base project structure, including folders for configuration, controllers, services, routes, middleware, views, public assets, and entities. |
| 2. Express Server Setup | ✅ Completed | Configured the Express application, view engine, static assets, middleware, routing, and verified server startup. |
| 2.1 EJS Test | ✅ Completed | Verified EJS rendering with a sample index route and template. |
| 3. Authentication Module (Login & Signup) | ✅ Completed | Implemented Login and Signup pages using EJS. Built authentication flow using Routes → Controllers → Services. Added form handling, request body parsing, basic validation using hardcoded credentials, success/error responses, and MVC separation of concerns. |

---

# Project Structure

```
src
│
├── config
├── controller
├── middleware
├── routes
├── services
├── entities
├── public
├── views
│   ├── index.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── dashboard.ejs
│
├── app.js
└── server.js
```

---

# Authentication Flow

### Login

- Display Login page
- Accept Email & Password
- Controller receives request
- Service validates credentials
- Successful login redirects to Dashboard
- Failed login renders Login page with an error message

### Signup

- Display Signup page
- Accept Name, Email & Password
- Controller receives form data
- Service performs basic validation
- Displays success or validation error

---

# Run the Project

```bash
npm install
npm start
```

---

# Verification

The server starts successfully with:

```bash
npm start
```

Expected Output:

```bash
Server running on http://localhost:3000
```

---

# Upcoming Goals

- Database Integration (MySQL)
- User CRUD Operations
- Session Management
- Password Hashing (bcrypt)
- Authentication Middleware
- Input Validation
- Flash Messages
- Error Handling
- User Dashboard