// Not found route handler
export function notFoundHandler(req, res, _next) {
    res.status(404).json({
        ok: false,
        error: {
            code: "NOT_FOUND",
            message: `Route not found: ${req.method} ${req.originalUrl}`,
        },
    });
}

// Centralized error handler strategy (AI-suggested)
// - Never leak stack traces in production
// - Always return consistent JSON envelope
export function errorHandler(err, _req, res, _next) {
    const status = err.status || 500;
    const isProd = process.env.NODE_ENV === "production";

    res.status(status).json({
        ok: false,
        error: {
            code:
                err.code ||
                (status === 500 ? "INTERNAL_SERVER_ERROR" : "UNKNOWN_ERROR"),
            message: err.message || "Something went wrong",
            ...(isProd ? {} : { stack: err.stack }),
        },
    });
}
