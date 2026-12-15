# Collaborative To-Do List REST API Backend

A production-ready, modular RESTful API service built with **Node.js**, **Express**, and **MongoDB (Mongoose ODM)** for managing task collections.

---

## 🛠️ Tech Stack & Architecture

- **Runtime:** Node.js (v18+)
- **Framework:** Express.js (v4)
- **Database:** MongoDB & Mongoose ODM
- **Environment:** dotenv & CORS configuration

---

## 📁 Project Directory Layout

```
todo-api-express-mongodb/
├── config/
│   └── db.js                 # Database connection logic
├── controllers/
│   └── taskController.js     # Asynchronous CRUD route handlers
├── models/
│   └── Task.js               # Mongoose schema definition & validation
├── routes/
│   └── taskRoutes.js         # Endpoint path mapping
├── .env.example              # Environment variable template
├── api.http                  # REST Client test file for VS Code
├── package.json              # Project dependencies & scripts
├── postman_collection.json   # Exported Postman collection
├── README.md                 # Setup & testing documentation
└── server.js                 # Application entry point & middleware
```

---

## 🚀 Setup & Installation Guide

1. **Clone or Extract Repository:**
   ```bash
   cd todo-api-express-mongodb
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   - Create a `.env` file in the root folder based on `.env.example`:
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/todo_db
     NODE_ENV=development
     ```
   - Ensure MongoDB is running locally (`mongod`), or replace `MONGO_URI` with a MongoDB Atlas cloud connection string.

4. **Start Server:**
   - **Production Mode:**
     ```bash
     npm start
     ```
   - **Development Mode (with auto-reload):**
     ```bash
     npm run dev
     ```

---

## 📡 REST API Endpoint Reference

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/tasks` | Create a new task resource | `201 Created` / `400 Bad Request` |
| **GET** | `/api/tasks` | Get all tasks (Supports `?completed=true`) | `200 OK` |
| **GET** | `/api/tasks/:id` | Get individual task by ID | `200 OK` / `404 Not Found` |
| **PUT/PATCH**| `/api/tasks/:id` | Update existing task details | `200 OK` / `400 Bad Request` / `404 Not Found` |
| **DELETE** | `/api/tasks/:id` | Delete task resource from DB | `200 OK` / `404 Not Found` |

---

## 🧪 Testing the API

1. **VS Code REST Client:** Open `api.http` in VS Code with the *REST Client extension* and click `Send Request`.
2. **Postman:** Import `postman_collection.json` into Postman and execute the pre-configured request suite.
