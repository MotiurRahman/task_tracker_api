## Run App

-   Just extract the app then run `npm install` to the root directory for installing necessary package

-   Then run using `npm start`

Perfect 👌 — here are **all the `curl` commands** for your full **Task Tracker API** (Express + Zod + in-memory store).

You can copy and paste these directly into your terminal to test every endpoint.
Each command includes realistic JSON examples and expected status codes.

---

## 🩺 1️⃣ Health Check

**GET /api/health**

```bash
curl -s http://localhost:3000/api/health | jq
```

✅ **200 OK**

```json
{
    "ok": true,
    "data": { "status": "healthy" }
}
```

---

## 🆕 2️⃣ Create a Task

**POST /api/tasks**

```bash
curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Finish MVP backend",
    "description": "Implement task tracker API and test all endpoints",
    "dueDate": "2025-10-25"
  }' | jq
```

✅ **201 Created**
Returns:

```json
{
    "ok": true,
    "data": {
        "id": "a1b2c3d4-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "title": "Finish MVP backend",
        "description": "Implement task tracker API and test all endpoints",
        "dueDate": "2025-10-25",
        "completed": false,
        "createdAt": "2025-10-21T09:00:00.000Z",
        "updatedAt": "2025-10-21T09:00:00.000Z"
    }
}
```

---

## 📋 3️⃣ List All Tasks

**GET /api/tasks**

```bash
curl -s http://localhost:3000/api/tasks | jq
```

✅ **200 OK**
Returns:

```json
{
    "ok": true,
    "data": [
        {
            "id": "a1b2c3d4-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
            "title": "Finish MVP backend",
            "description": "Implement task tracker API and test all endpoints",
            "dueDate": "2025-10-25",
            "completed": false,
            "createdAt": "2025-10-21T09:00:00.000Z",
            "updatedAt": "2025-10-21T09:00:00.000Z"
        }
    ]
}
```

---

## 🔍 4️⃣ Get a Specific Task

**GET /api/tasks/:id**

Replace `<TASK_ID>` with the actual ID from your create/list response.

```bash
curl -s http://localhost:3000/api/tasks/<TASK_ID> | jq
```

✅ **200 OK**

```json
{
    "ok": true,
    "data": {
        "id": "<TASK_ID>",
        "title": "Finish MVP backend",
        "description": "Implement task tracker API and test all endpoints",
        "dueDate": "2025-10-25",
        "completed": false,
        "createdAt": "...",
        "updatedAt": "..."
    }
}
```

❌ **404 Not Found**

```bash
curl -s http://localhost:3000/api/tasks/123e4567-e89b-12d3-a456-426614174000 | jq
```

Returns:

```json
{
    "ok": false,
    "error": { "code": "TASK_NOT_FOUND", "message": "Task not found" }
}
```

---

## ✅ 5️⃣ Mark Task as Complete

**PATCH /api/tasks/:id/complete**

```bash
curl -s -X PATCH http://localhost:3000/api/tasks/<TASK_ID>/complete | jq
```

✅ **200 OK**

```json
{
    "ok": true,
    "data": {
        "id": "<TASK_ID>",
        "title": "Finish MVP backend",
        "completed": true,
        "updatedAt": "..."
    }
}
```

---

## 🗑️ 6️⃣ Delete a Task

**DELETE /api/tasks/:id**

```bash
curl -s -X DELETE http://localhost:3000/api/tasks/<TASK_ID> | jq
```

✅ **200 OK**

```json
{
    "ok": true,
    "data": {
        "message": "Task deleted",
        "id": "<TASK_ID>"
    }
}
```

❌ **404 Not Found**

```bash
curl -s -X DELETE http://localhost:3000/api/tasks/<FAKE_ID> | jq
```

---

## 💡 Tip — jq Not Installed?

If your terminal doesn’t have `jq` (a JSON pretty printer), remove it:

```bash
curl -s http://localhost:3000/api/tasks
```

---
