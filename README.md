# NEXUS — Task Manager

> A full-stack task management application with role-based access control, built with Spring Boot, React, MySQL, and JWT authentication.

## ✨ Features

- **JWT Authentication** — Stateless, secure token-based login
- **Role-Based Access Control** — ADMIN and USER roles with different permissions
- **Task Management** — Create, assign, update, filter, and track tasks
- **Priority & Status Tracking** — LOW / MEDIUM / HIGH / CRITICAL priorities
- **Admin Dashboard** — User management, system stats, task oversight
- **Unique UI** — Dark command-center aesthetic (not your average task app)

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Spring Boot 3.2, Spring Security 6, Spring Data JPA |
| Frontend | React 18, Vite, Axios, React Router v6 |
| Database | MySQL 8 |
| Auth | JWT (jjwt 0.12) |
| Build | Maven (backend), npm (frontend) |

## 📁 Project Structure

```
nexus-task-manager/
├── backend/              # Spring Boot application
│   └── src/main/java/com/nexus/taskmanager/
│       ├── config/       # Security, CORS config
│       ├── controller/   # REST endpoints
│       ├── dto/          # Request/Response objects
│       ├── entity/       # JPA entities
│       ├── exception/    # Global error handling
│       ├── repository/   # Spring Data JPA repos
│       ├── security/     # JWT filter, UserDetails
│       └── service/      # Business logic
└── frontend/             # React + Vite application
    └── src/
        ├── api/          # Axios instance + endpoints
        ├── components/   # Reusable UI components
        ├── context/      # Auth context
        ├── hooks/        # Custom hooks
        └── pages/        # Route-level pages
```

## 🚀 Setup & Run

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven 3.8+

### Backend

```bash
cd backend

# Create MySQL database
mysql -u root -p
CREATE DATABASE nexus_db;
EXIT;

# Update application.properties with your DB credentials
# then run:
mvn spring-boot:run
```

Backend runs at `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

## 🔑 Default Admin Account

After first run, register with:
- Email: `admin@nexus.com`
- The first user gets ADMIN role automatically (or seed via SQL)

## 📌 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, receive JWT |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (filtered by role) |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{id}` | Update task |
| DELETE | `/api/tasks/{id}` | Delete task (ADMIN only) |
| PATCH | `/api/tasks/{id}/status` | Update status |
| GET | `/api/tasks/my` | Get current user's tasks |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/users` | List all users |
| PUT | `/api/admin/users/{id}/role` | Change user role |
| GET | `/api/admin/stats` | Dashboard stats |

## 🌐 GitHub Push Steps

```bash
git init
git add .
git commit -m "feat: initial commit — NEXUS Task Manager"
git remote add origin https://github.com/YOUR_USERNAME/nexus-task-manager.git
git push -u origin main
```
