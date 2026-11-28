import express from "express";
import cors from "cors";
import { PORT } from "./src/config/env.js";
import { connectDB } from "./src/config/db.js";
import apiRoutes from "./src/routes/index.js";
import { errorHandler } from "./src/middleware/error.middleware.js";

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// API Routes
app.use("/api", apiRoutes);

// Central Error Handler
app.use(errorHandler);

// Bootstrap Server after DB connection
let server;
(async () => {
  try {
    await connectDB();
    server = app.listen(PORT, () => {
      console.log(`[Server] NexaChat backend running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server due to DB connection error.");
    process.exit(1);
  }
})();
export default server;
