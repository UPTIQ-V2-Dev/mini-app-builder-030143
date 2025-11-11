# API Specification

## Database Models

```prisma
model User {
  id              Int      @id @default(autoincrement())
  email           String   @unique
  name            String?
  password        String
  role            String   @default("USER")
  isEmailVerified Boolean  @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  Token           Token[]
  tasks           Task[]
}

model Token {
  id          Int       @id @default(autoincrement())
  token       String
  type        String
  expires     DateTime
  blacklisted Boolean
  createdAt   DateTime  @default(now())
  user        User      @relation(fields: [userId], references: [id])
  userId      Int
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  user        User     @relation(fields: [userId], references: [id])
  userId      Int
}
```

## Authentication Endpoints

### User Registration
EP: POST /auth/register
DESC: Register a new user account.
IN: body:{name:str!, email:str!, password:str!}
OUT: 201:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing required fields", "409":"Email already exists", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/register -H "Content-Type: application/json" -d '{"name":"John Doe","email":"user@example.com","password":"Password123!"}'
EX_RES_201: {"user":{"id":1,"email":"user@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-11-11T10:30:45Z","updatedAt":"2025-11-11T10:30:45Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-11T11:30:45Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-18T10:30:45Z"}}}

---

### User Login
EP: POST /auth/login
DESC: Authenticate user and return access tokens.
IN: body:{email:str!, password:str!}
OUT: 200:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing required fields", "401":"Invalid credentials", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/login -H "Content-Type: application/json" -d '{"email":"user@example.com","password":"Password123!"}'
EX_RES_200: {"user":{"id":1,"email":"user@example.com","name":"John Doe","role":"USER","isEmailVerified":true,"createdAt":"2025-11-11T10:30:45Z","updatedAt":"2025-11-11T10:30:45Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-11T11:30:45Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-18T10:30:45Z"}}}

---

### Refresh Token
EP: POST /auth/refresh
DESC: Generate new access token using refresh token.
IN: body:{refreshToken:str!}
OUT: 200:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Invalid input, missing refresh token", "401":"Invalid or expired refresh token", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/refresh -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_200: {"user":{"id":1,"email":"user@example.com","name":"John Doe","role":"USER","isEmailVerified":true,"createdAt":"2025-11-11T10:30:45Z","updatedAt":"2025-11-11T10:30:45Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-11T11:30:45Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-18T10:30:45Z"}}}

---

### User Logout
EP: POST /auth/logout
DESC: Logout user and invalidate refresh token.
IN: body:{refreshToken:str!}
OUT: 204:{}
ERR: {"400":"Invalid input, missing refresh token", "401":"Invalid refresh token", "500":"Internal server error"}
EX_REQ: curl -X POST /auth/logout -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_204: {}

---

## Task Management Endpoints

### Get All Tasks
EP: GET /api/tasks
DESC: Retrieve all tasks for the authenticated user.
IN: headers:{Authorization:str!}
OUT: 200:{tasks:arr[{id:str, title:str, description:str, completed:bool, createdAt:str, updatedAt:str}], total:int}
ERR: {"401":"Unauthorized, missing or invalid token", "500":"Internal server error"}
EX_REQ: curl -X GET /api/tasks -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {"tasks":[{"id":"cm3oxp4qz0000123abc","title":"Complete project documentation","description":"Write comprehensive documentation for the new task management feature","completed":false,"createdAt":"2025-11-09T10:30:45Z","updatedAt":"2025-11-09T10:30:45Z"},{"id":"cm3oxp4qz0001123abc","title":"Review pull requests","description":"Review and merge pending pull requests from team members","completed":true,"createdAt":"2025-11-08T10:30:45Z","updatedAt":"2025-11-10T10:30:45Z"}],"total":2}

---

### Get Task by ID
EP: GET /api/tasks/:id
DESC: Retrieve a specific task by its ID.
IN: params:{id:str!}, headers:{Authorization:str!}
OUT: 200:{task:{id:str, title:str, description:str, completed:bool, createdAt:str, updatedAt:str}}
ERR: {"400":"Invalid task ID", "401":"Unauthorized, missing or invalid token", "404":"Task not found", "500":"Internal server error"}
EX_REQ: curl -X GET /api/tasks/cm3oxp4qz0000123abc -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {"task":{"id":"cm3oxp4qz0000123abc","title":"Complete project documentation","description":"Write comprehensive documentation for the new task management feature","completed":false,"createdAt":"2025-11-09T10:30:45Z","updatedAt":"2025-11-09T10:30:45Z"}}

---

### Create New Task
EP: POST /api/tasks
DESC: Create a new task for the authenticated user.
IN: body:{title:str!, description:str}, headers:{Authorization:str!}
OUT: 201:{task:{id:str, title:str, description:str, completed:bool, createdAt:str, updatedAt:str}}
ERR: {"400":"Invalid input, missing required fields", "401":"Unauthorized, missing or invalid token", "500":"Internal server error"}
EX_REQ: curl -X POST /api/tasks -H "Content-Type: application/json" -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -d '{"title":"New task","description":"Task description"}'
EX_RES_201: {"task":{"id":"cm3oxp4qz0002123abc","title":"New task","description":"Task description","completed":false,"createdAt":"2025-11-11T10:30:45Z","updatedAt":"2025-11-11T10:30:45Z"}}

---

### Update Task
EP: PUT /api/tasks/:id
DESC: Update an existing task.
IN: params:{id:str!}, body:{title:str, description:str, completed:bool}, headers:{Authorization:str!}
OUT: 200:{task:{id:str, title:str, description:str, completed:bool, createdAt:str, updatedAt:str}}
ERR: {"400":"Invalid input or task ID", "401":"Unauthorized, missing or invalid token", "404":"Task not found", "500":"Internal server error"}
EX_REQ: curl -X PUT /api/tasks/cm3oxp4qz0000123abc -H "Content-Type: application/json" -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -d '{"title":"Updated task title","completed":true}'
EX_RES_200: {"task":{"id":"cm3oxp4qz0000123abc","title":"Updated task title","description":"Write comprehensive documentation for the new task management feature","completed":true,"createdAt":"2025-11-09T10:30:45Z","updatedAt":"2025-11-11T10:30:45Z"}}

---

### Delete Task
EP: DELETE /api/tasks/:id
DESC: Delete a specific task.
IN: params:{id:str!}, headers:{Authorization:str!}
OUT: 204:{}
ERR: {"400":"Invalid task ID", "401":"Unauthorized, missing or invalid token", "404":"Task not found", "500":"Internal server error"}
EX_REQ: curl -X DELETE /api/tasks/cm3oxp4qz0000123abc -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_204: {}