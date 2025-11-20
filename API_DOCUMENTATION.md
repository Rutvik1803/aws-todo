# 📚 API Documentation

## Base URL
```
https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev
```

## Authentication
This API does not require authentication for demo purposes. In production, consider implementing AWS IAM authentication or API keys.

---

## Endpoints

### 1. Create Task
Creates a new todo task.

**Endpoint:** `POST /tasks`

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "status": "pending"
}
```

**Field Descriptions:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | Yes | Task title (max 255 characters) |
| description | string | No | Detailed task description |
| status | string | No | Task status: `pending`, `in-progress`, or `completed`. Default: `pending` |

**Success Response:** `201 Created`
```json
{
  "message": "Task created successfully",
  "task": {
    "taskId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "status": "pending",
    "createdAt": "2025-11-20T12:30:00.000Z",
    "updatedAt": "2025-11-20T12:30:00.000Z"
  }
}
```

**Error Responses:**
- `400 Bad Request` - Missing required fields or invalid data
```json
{
  "error": "Title is required"
}
```

**cURL Example:**
```bash
curl -X POST https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "status": "pending"
  }'
```

---

### 2. Get All Tasks
Retrieves all todo tasks, sorted by creation date (newest first).

**Endpoint:** `GET /tasks`

**Query Parameters:** None

**Success Response:** `200 OK`
```json
{
  "message": "Tasks retrieved successfully",
  "tasks": [
    {
      "taskId": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Complete project documentation",
      "description": "Write comprehensive README and API docs",
      "status": "in-progress",
      "createdAt": "2025-11-20T12:30:00.000Z",
      "updatedAt": "2025-11-20T14:45:00.000Z"
    },
    {
      "taskId": "660e8400-e29b-41d4-a716-446655440111",
      "title": "Deploy to production",
      "description": "Deploy the serverless app to prod environment",
      "status": "pending",
      "createdAt": "2025-11-20T10:15:00.000Z",
      "updatedAt": "2025-11-20T10:15:00.000Z"
    }
  ],
  "count": 2
}
```

**Empty Response:** `200 OK`
```json
{
  "message": "Tasks retrieved successfully",
  "tasks": [],
  "count": 0
}
```

**cURL Example:**
```bash
curl https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks
```

---

### 3. Get Single Task
Retrieves a specific task by its ID.

**Endpoint:** `GET /tasks/{taskId}`

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| taskId | string (UUID) | Unique identifier of the task |

**Success Response:** `200 OK`
```json
{
  "message": "Task retrieved successfully",
  "task": {
    "taskId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "status": "in-progress",
    "createdAt": "2025-11-20T12:30:00.000Z",
    "updatedAt": "2025-11-20T14:45:00.000Z"
  }
}
```

**Error Responses:**
- `404 Not Found` - Task does not exist
```json
{
  "error": "Task not found"
}
```

**cURL Example:**
```bash
curl https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/550e8400-e29b-41d4-a716-446655440000
```

---

### 4. Update Task
Updates an existing task (partial updates supported).

**Endpoint:** `PUT /tasks/{taskId}`

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| taskId | string (UUID) | Unique identifier of the task |

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project documentation (Updated)",
  "status": "completed"
}
```

**Field Descriptions:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | No | Updated task title |
| description | string | No | Updated task description |
| status | string | No | Updated status: `pending`, `in-progress`, or `completed` |

**Success Response:** `200 OK`
```json
{
  "message": "Task updated successfully",
  "task": {
    "taskId": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation (Updated)",
    "description": "Write comprehensive README and API docs",
    "status": "completed",
    "createdAt": "2025-11-20T12:30:00.000Z",
    "updatedAt": "2025-11-20T16:20:00.000Z"
  }
}
```

**Error Responses:**
- `404 Not Found` - Task does not exist
```json
{
  "error": "Task not found"
}
```
- `400 Bad Request` - Invalid status value
```json
{
  "error": "Invalid status. Must be one of: pending, in-progress, completed"
}
```

**cURL Example:**
```bash
curl -X PUT https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation (Updated)",
    "status": "completed"
  }'
```

---

### 5. Delete Task
Permanently deletes a task.

**Endpoint:** `DELETE /tasks/{taskId}`

**Path Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| taskId | string (UUID) | Unique identifier of the task |

**Success Response:** `200 OK`
```json
{
  "message": "Task deleted successfully"
}
```

**Error Responses:**
- `404 Not Found` - Task does not exist
```json
{
  "error": "Task not found"
}
```

**cURL Example:**
```bash
curl -X DELETE https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/550e8400-e29b-41d4-a716-446655440000
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200 | Success - Request completed successfully |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request parameters or body |
| 404 | Not Found - Resource does not exist |
| 500 | Internal Server Error - Server-side error occurred |

---

## Data Models

### Task Object
```typescript
{
  taskId: string;        // UUID v4 format
  title: string;         // Required, max 255 characters
  description?: string;  // Optional
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;     // ISO 8601 datetime
  updatedAt: string;     // ISO 8601 datetime
}
```

---

## Rate Limiting
Currently, no rate limiting is implemented. For production use, consider implementing API throttling using AWS API Gateway usage plans.

---

## Error Handling
All error responses follow this format:
```json
{
  "error": "Error message describing what went wrong"
}
```

---

## CORS Configuration
The API is configured to accept requests from any origin (`*`). In production, restrict this to your specific domain(s).

**Allowed Origins:** `*`  
**Allowed Methods:** `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`  
**Allowed Headers:** `Content-Type`, `X-Amz-Date`, `Authorization`, `X-Api-Key`

---

## Testing the API

### Using cURL
```bash
# Create a task
curl -X POST https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Task","status":"pending"}'

# Get all tasks
curl https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks

# Get single task
curl https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/{taskId}

# Update task
curl -X PUT https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/{taskId} \
  -H "Content-Type: application/json" \
  -d '{"status":"completed"}'

# Delete task
curl -X DELETE https://hj8ww30qt5.execute-api.ap-south-1.amazonaws.com/dev/tasks/{taskId}
```

### Using Postman
1. Import the collection from the API documentation
2. Set the base URL as an environment variable
3. Test each endpoint individually

### Using the Frontend Application
The React frontend provides a user-friendly interface to interact with all API endpoints. Simply run the application and use the UI to create, read, update, and delete tasks.

---

## AWS Architecture

### Services Used:
- **API Gateway**: REST API endpoint management
- **Lambda Functions**: Serverless compute for business logic
- **DynamoDB**: NoSQL database for data persistence
- **CloudWatch**: Logging and monitoring
- **IAM**: Security and permissions management

### Lambda Functions:
| Function | Purpose | Handler |
|----------|---------|---------|
| createTask | Create new tasks | `POST /tasks` |
| listTasks | List all tasks | `GET /tasks` |
| getTask | Get single task | `GET /tasks/{taskId}` |
| updateTask | Update task | `PUT /tasks/{taskId}` |
| deleteTask | Delete task | `DELETE /tasks/{taskId}` |

---

## Support & Contributing
For issues, questions, or contributions, please open an issue on GitHub.

---

## License
MIT License - Feel free to use this API for learning and personal projects.
