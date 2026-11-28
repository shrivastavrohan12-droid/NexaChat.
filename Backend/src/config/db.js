import mongoose from "mongoose";
import { MONGODB_URI } from "./env.js";

export const connectDB = async () => {
    try {
        console.log(`[MongoDB] Connecting to database...`);
        const conn = await mongoose.connect(MONGODB_URI, {
            serverSelectionTimeoutMS: 5000,
        });
        console.log(`[MongoDB] Connected successfully to host: ${conn.connection.host}`);
        return true;
    } catch (err) {
        console.error(`[MongoDB] Connection failed: ${err.message}`);
        // Re‑throw to abort server startup
        throw err;
    }
};

mongoose.connection.on("disconnected", () => {
    console.warn("[MongoDB] Database connection disconnected.");
});

mongoose.connection.on("reconnected", () => {
    console.log("[MongoDB] Database connection restored.");
});
