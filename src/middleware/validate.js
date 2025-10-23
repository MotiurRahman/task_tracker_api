// Simple Zod validation middleware (body/params/query)
export const validateBody = (schema) => (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
        return res.status(400).json({
            ok: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid request body",
                details: parsed.error.flatten(),
            },
        });
    }
    req.validatedBody = parsed.data;
    next();
};

export const validateParams = (schema) => (req, res, next) => {
    const parsed = schema.safeParse(req.params);
    if (!parsed.success) {
        return res.status(400).json({
            ok: false,
            error: {
                code: "VALIDATION_ERROR",
                message: "Invalid URL params",
                details: parsed.error.flatten(),
            },
        });
    }
    req.validatedParams = parsed.data;
    next();
};
