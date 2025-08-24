# Tasks CRUD Project - Complete Implementation Prompt

Create a complete tasks CRUD application with the following specifications:

## Backend (Node.js + Express + Prisma + SQLite)

- REST API with endpoints: POST, GET, PUT, DELETE for tasks
- Authentication via `x-user-id` header
- Zod validation for all inputs
- Prisma ORM with SQLite database
- Task model: id, title, description, status (TODO/IN_PROGRESS/DONE), dueDate, userId
- User model: id, email
- Validation rules: title required (1-120 chars), status enum, dueDate ISO format (max 1 day in past)
- Error handling: 400 for validation, 401 for auth, 403 for access denied, 404 for not found
- Pagination support for task listing
- Docker setup with port 3001

## Frontend (React + TypeScript + Vite + Tailwind)

- Modern UI with gradient backgrounds and glassmorphism effects
- Editable table for tasks with inline status updates
- Form for creating/editing tasks
- React Query for state management
- Responsive design with mobile support
- Toast notifications for errors
- User ID input field in header
- Docker setup with port 5173

## Key Features

- Real-time status updates with optimistic UI
- Form validation matching backend rules
- Pagination controls
- Search and filtering capabilities
- Overdue task highlighting
- Cross-user access protection

## Project Structure

```
/
├── server/          # Backend API
├── client/          # React frontend
├── docker-compose.yml
└── README.md
```

## Technologies

- Backend: Node.js, Express, Prisma, SQLite, Zod, Jest
- Frontend: React 18, TypeScript, Vite, Tailwind CSS, React Query, Axios
- Database: SQLite with Prisma migrations
- Testing: Jest (backend), Vitest (frontend)
- Package Manager: pnpm

The application should handle all CRUD operations, have proper error handling, validation, and a polished user interface that matches the modern design patterns shown in the reference.
