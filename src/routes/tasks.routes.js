import { Router } from "express";
import crypto from "crypto";
import {
    createTask,
    listTasks,
    getTask,
    updateTask,
    deleteTask,
} from "../store/tasks.store.js";
import { validateBody, validateParams } from "../middleware/validate.js";
import {
    TaskCreateInput,
    TaskIdParam,
    TaskOutput,
    ApiSuccess,
    ApiError,
} from "../schemas/task.schema.js";

const router = Router();

/**
 * POST /api/tasks — create task
 * Status: 201
 */
router.post("/", validateBody(TaskCreateInput), (req, res) => {
    // === AI-generated handler #1 ===
    const now = new Date().toISOString();
    const task = {
        id: crypto.randomUUID(),
        title: req.validatedBody.title,
        description: req.validatedBody.description,
        dueDate: req.validatedBody.dueDate,
        completed: false,
        createdAt: now,
        updatedAt: now,
    };

    const saved = createTask(task);
    // Validate output model (optional but nice)
    const out = TaskOutput.parse(saved);
    return res.status(201).json(ApiSuccess(out));
});

/**
 * GET /api/tasks — list all tasks
 * Status: 200
 */
router.get("/", (_req, res) => {
    const tasks = listTasks().map((t) => TaskOutput.parse(t));
    return res.status(200).json(ApiSuccess(tasks));
});

/** GET /api/tasks/:id — get specific task by id */
router.get("/:id", validateParams(TaskIdParam), (req, res) => {
    const { id } = req.validatedParams;

    const task = getTask(id);
    if (!task) {
        return res
            .status(404)
            .json(ApiError("Task not found", "TASK_NOT_FOUND"));
    }

    const out = TaskOutput.parse(task);
    return res.status(200).json(ApiSuccess(out));
});

/**
 * PATCH /api/tasks/:id/complete — mark as complete
 * Status: 200, 404
 */
router.patch("/:id/complete", validateParams(TaskIdParam), (req, res) => {
    // === AI-generated handler #2 ===
    const { id } = req.validatedParams;
    const existing = getTask(id);
    if (!existing) {
        return res
            .status(404)
            .json(ApiError("Task not found", "TASK_NOT_FOUND"));
    }

    const updated = updateTask(id, { completed: true });
    const out = TaskOutput.parse(updated);
    return res.status(200).json(ApiSuccess(out));
});

/**
 * DELETE /api/tasks/:id — delete task
 * Status: 200, 404
 */
router.delete("/:id", validateParams(TaskIdParam), (req, res) => {
    const { id } = req.validatedParams;
    const deleted = deleteTask(id);
    if (!deleted) {
        return res
            .status(404)
            .json(ApiError("Task not found", "TASK_NOT_FOUND"));
    }
    // Return deleted entity for clarity (or a message)
    return res.status(200).json(ApiSuccess({ message: "Task deleted", id }));
});

export default router;
