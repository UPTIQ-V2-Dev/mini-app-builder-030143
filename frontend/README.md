# Task Manager App

A simple and efficient task management application built with React 19, TypeScript, and modern web technologies.

## 🚀 Features

- ✅ Create, edit, and delete tasks
- 🔍 Search and filter tasks by status
- ✅ Mark tasks as complete/incomplete
- 📱 Responsive design for all devices
- 🎨 Light/dark theme support
- 📊 Task statistics and progress tracking
- 🔗 Deep linking to individual tasks

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Routing**: React Router DOM v7
- **State Management**: TanStack Query v5
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or pnpm package manager

### Option 1: Using npm
```bash
npm install
npm run build
npm run dev
```

### Option 2: Using pnpm (recommended)
```bash
pnpm install
pnpm build  
pnpm dev
```

### If pnpm permission issues occur:
```bash
# Install pnpm globally
npm install -g pnpm

# Or use npm instead
rm -f pnpm-lock.yaml
npm install
npm run build
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build
- `npm run eslint` - Run ESLint
- `npm run prettier` - Format code
- `npm test` - Run tests

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── TaskList.tsx    # Main task listing component
│   ├── TaskItem.tsx    # Individual task card
│   ├── AddTaskForm.tsx # Task creation modal
│   └── ...
├── pages/              # Route components
│   ├── HomePage.tsx    # Main task management page
│   └── TaskDetailPage.tsx # Individual task details
├── hooks/              # Custom React hooks
│   └── useTasks.ts     # Task management hooks
├── services/           # API service layer
│   └── taskService.ts  # Task CRUD operations
├── types/              # TypeScript type definitions
│   └── task.ts         # Task-related types
├── utils/              # Utility functions
│   └── taskUtils.ts    # Task filtering/sorting
└── data/               # Mock data
    └── mockData.ts     # Sample task data
```

## 🎯 Usage

### Task Management
- **View Tasks**: Browse all tasks on the home page with filtering options
- **Create Task**: Click "Add Task" to create a new task with title and description
- **Edit Task**: Use the dropdown menu on any task or visit the detail page
- **Complete Task**: Check the checkbox to mark tasks as complete
- **Delete Task**: Use the dropdown menu to delete tasks (with confirmation)
- **Search**: Use the search bar to find tasks by title or description
- **Filter**: Switch between All/Pending/Completed task views

### Navigation  
- **Home Page** (`/`): Main task listing and management interface
- **Task Details** (`/task/:id`): Detailed view and editing for individual tasks

## 🌍 Environment Variables

The app supports mock data mode for development:

```bash
VITE_USE_MOCK_DATA=true  # Use mock data instead of API calls
```

## 🔄 API Integration

The app is designed to work with a REST API or mock data:

**Endpoints:**
- `GET /api/tasks` - Fetch all tasks
- `GET /api/tasks/:id` - Fetch single task  
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

When `VITE_USE_MOCK_DATA=true`, all API calls return mock data for development.

## 📱 Responsive Design

The app is fully responsive with breakpoints for:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px  
- **Desktop**: > 1024px

## 🎨 Theming

Supports automatic light/dark theme switching based on system preferences, with manual toggle available.

## 🧪 Testing

Run the test suite:
```bash
npm test          # Run all tests
npm run test:ui   # Run tests with UI
npm run test:ci   # Run tests for CI
```

## 📄 License

This project is open source and available under the MIT License.