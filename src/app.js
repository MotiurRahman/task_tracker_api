import express from "express";
import tasksRouter from "./routes/tasks.routes.js";
import cors from "cors";
import { notFoundHandler, errorHandler } from "./middleware/error.js";

const app = express();

app.use(express.json());

// ✅ Enable CORS for all origins (you can restrict later)
app.use(cors());

// Health
app.get("/api/health", (_req, res) => {
    res.status(200).json({ ok: true, data: { status: "healthy" } });
});

// Tasks routes
app.use("/api/tasks", tasksRouter);

// 404 + Errors
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
