export const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
    console.error(`[Error] ${err.name || "AppError"}: ${err.message}`);

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({ error: messages.join(", ") });
    }

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const field = Object.keys(err.keyPattern || {})[0] || "field";
        return res.status(409).json({ error: `An entry with this ${field} already exists.` });
    }

    // Cast error (e.g. invalid ObjectId)
    if (err.name === "CastError") {
        return res.status(400).json({ error: `Invalid ${err.path}: ${err.value}` });
    }

    const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);
    res.status(statusCode).json({
        error: err.message || "An unexpected internal server error occurred."
    });
};
