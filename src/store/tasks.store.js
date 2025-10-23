// In-memory store using Map<string, Task>
const tasks = new Map(); // id -> task

export function createTask(task) {
    tasks.set(task.id, task);
    return task;
}

export function listTasks() {
    return Array.from(tasks.values());
}

export function getTask(id) {
    return tasks.get(id) || null;
}

export function updateTask(id, updater) {
    const existing = tasks.get(id);
    if (!existing) return null;
    const updated = {
        ...existing,
        ...updater,
        updatedAt: new Date().toISOString(),
    };
    tasks.set(id, updated);
    return updated;
}

export function deleteTask(id) {
    const had = tasks.has(id);
    const deleted = had ? tasks.get(id) : null;
    tasks.delete(id);
    return deleted;
}
