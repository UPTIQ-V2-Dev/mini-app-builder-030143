# Tiny React App Implementation Plan

## Tech Stack
- React 19, Vite, shadcn/ui, Tailwind v4
- React Router DOM, Tanstack Query, React Hook Form + Zod

## App Structure: Simple Task Manager with Authentication

### 0. Authentication Pages
**Login Page (`/login`):**
- `LoginForm` - email/password form with validation using React Hook Form + Zod
- Form validation with proper error handling
- Integration with existing auth service
- Redirect to home page after successful login
- Link to registration page (future implementation)

**Protected Route Logic:**
- Check authentication status using existing `isAuthenticated()` helper
- Redirect unauthenticated users to login page
- Redirect authenticated users away from login page

### 1. Home Page (`/`) - Protected Route
**Components:**
- `TaskList` - displays tasks with status filters
- `TaskItem` - individual task card with actions
- `AddTaskForm` - modal/drawer for creating tasks

**Utils & Hooks:**
- `useTasks()` - custom hook for task operations
- `taskUtils.ts` - task filtering, sorting helpers

**API Endpoints:**
- `GET /api/tasks` - fetch all tasks
- `POST /api/tasks` - create new task

### 2. Task Detail Page (`/task/:id`)
**Components:**
- `TaskDetail` - full task view with edit capabilities
- `TaskEditForm` - inline editing form

**Utils:**
- `taskValidation.ts` - Zod schemas for task data

**API Endpoints:**
- `GET /api/tasks/:id` - fetch single task
- `PUT /api/tasks/:id` - update task
- `DELETE /api/tasks/:id` - delete task

### 3. Common Components
**Layout:**
- `Layout` - main app wrapper with navigation
- `Header` - app title and quick actions
- `Navigation` - simple nav with active states

**Reusable:**
- `ConfirmDialog` - delete confirmation (using existing alert-dialog)
- `LoadingSpinner` - loading states (using existing skeleton)
- `EmptyState` - no tasks placeholder

### 4. Global State & Services
**Types:**
- `types/task.ts` - Task interface, status enums
- Extend `types/api.ts` - API response types

**Services:**
- Update `lib/api.ts` - task API client methods
- `services/taskService.ts` - business logic layer

**Data:**
- Update `data/mockData.ts` - sample task data

### 5. Implementation Order
1. **Implement Authentication UI (CURRENT STEP):**
   - Create LoginPage component with form validation
   - Add protected route logic
   - Update routing to include login page
   - Implement login redirect functionality in api.ts
2. Define task types and API service layer
3. Build TaskList and TaskItem components on home page
4. Add task creation form with validation
5. Implement task detail page with editing
6. Add navigation and layout components
7. Polish with loading states and empty states

**Key Features:**
- Create, read, update, delete tasks
- Filter by completion status
- Simple form validation
- Responsive design using Tailwind v4
- Loading and error states with Tanstack Query