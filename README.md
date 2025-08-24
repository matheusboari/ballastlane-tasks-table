# Tasks CRUD Example - Generative AI Usage

This module demonstrates a complete CRUD of tasks implemented using generative AI, following the prompt specifications.

## Prompts Used

### 1. Main Prompt for Tasks CRUD

```
Implement a complete tasks CRUD with:
- Complete REST API (POST, GET, PUT, DELETE)
- Validations with Zod
- Authentication via x-user-id header
- React frontend with editable table
- Tests for API and components
- Edge cases handling
```

### 2. Prompt for Validations

```
Implement validations for:
- title: required, 1-120 characters
- status: enum (todo, in_progress, done)
- due_date: ISO date, not too far in the past
- user_id: required for operations
```

### 3. Prompt for Error Handling

```
Implement handling for:
- Invalid status → 400
- Non-existent ID → 404
- Cross-user access → 403
- Input validations → 400
```

## How I Validated AI Suggestions

### Architecture Validation

- ✅ Verified that folder structure followed project patterns
- ✅ Confirmed that dependencies were correct
- ✅ Validated Prisma and SQLite configuration

### Code Validation

- ✅ Ran `pnpm typecheck` to verify TypeScript types
- ✅ Ran `pnpm lint` to verify code quality
- ✅ Ran `pnpm test` to verify test coverage

### Functionality Validation

- ✅ Tested all CRUD operations via API
- ✅ Verified input validations
- ✅ Tested error handling and edge cases
- ✅ Validated user interface

## Corrections and Improvements Implemented

### Backend

- **Status Validation**: Added strict enum for status
- **Error Handling**: Improved error messages to be more descriptive
- **Performance Indexes**: Added indexes on `user_id` and `due_date`
- **Date Validation**: Implemented validation for dates not too far in the past

### Frontend

- **Optimistic Updates**: Added optimistic updates for status changes
- **Real-time Validation**: Implemented client-side validation with visual feedback
- **State Handling**: Improved loading states and error handling
- **Accessibility**: Added ARIA labels and keyboard navigation

## Edge Cases Handled

### Authentication and Authorization

- **x-user-id Header**: Required validation for sensitive operations
- **Cross-user Access**: Blocking access to other users' tasks
- **User Validation**: Verification of user existence

### Data Validations

- **Invalid Status**: Rejection of non-allowed statuses
- **Past Dates**: Warning for very old dates (allowing 1 day in the past)
- **Required Fields**: Validation of title and user_id
- **Field Sizes**: 120 character limit for title

### Error Handling

- **404 for Non-existent IDs**: Appropriate response for resources not found
- **400 for Invalid Data**: Detailed validation with specific messages
- **403 for Access Denied**: Protection against unauthorized access
- **500 for Internal Errors**: Fallback for unexpected errors

## Performance and Idiomatic Code

### Backend

- **Database Indexes**: Indexes on `user_id` and `due_date` for fast queries
- **Pagination**: Efficient implementation with `limit` and `offset`
- **Structured Validation**: Use of Zod for robust validation
- **Error Handling**: Centralized middleware for consistency

### Frontend

- **React Query**: Intelligent cache and state synchronization
- **Optimistic Updates**: Responsive interface for status changes
- **Debounced Search**: Optimized search with delay
- **Reusable Components**: Modular and testable structure

### Tests

- **Complete Coverage**: Tests for all endpoints and components
- **Realistic Mocks**: MSW for API simulation
- **Edge Cases**: Tests for error and validation scenarios
- **Integration**: End-to-end tests for complete flows

## Project Structure

```
examples/tasks-table/
├── backend/           # Node.js API + Prisma + SQLite
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   └── tests/
│   └── prisma/
├── frontend/          # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── tests/
│   └── package.json
└── README.md
```

## How to Run

```bash
# Clone the repository
git clone <repository-url>
cd ballastlane-tasks-table

# Install dependencies
cd server && pnpm install
cd ../client && pnpm install

# Run with Docker (recommended)
docker-compose up --build

# Or run individually:

# Backend (port 3001)
cd server
pnpm dev

# Frontend (port 5173)
cd client
pnpm dev

# Run tests
cd server && pnpm test
cd ../client && pnpm test
```

**Access the application:**

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Test Credentials

- **User**: Any valid string in the `x-user-id` header
- **Example**: `x-user-id: user123`

## API Endpoints

- `POST /api/tasks` - Create task
- `GET /api/tasks?userId=<id>` - List user tasks
- `GET /api/tasks/:id` - Get specific task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Technologies Used

- **Backend**: Node.js, Express, Prisma, SQLite, Zod
- **Frontend**: React, TypeScript, Vite, React Query, Tailwind CSS
- **Tests**: Jest, Supertest, Vitest, Testing Library, MSW
- **Validation**: Zod for runtime validation
- **Database**: SQLite with Prisma ORM
