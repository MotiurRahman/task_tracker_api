function ok(data) {
    return { success: true, data };
}

function err(code, message, details) {
    const payload = { success: false, error: { code, message } };
    if (details !== undefined) payload.error.details = details;
    return payload;
}

module.exports = { ok, err };
