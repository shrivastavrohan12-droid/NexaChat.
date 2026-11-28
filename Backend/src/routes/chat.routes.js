import express from "express";
import * as chatController from "../controllers/chat.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// Health check (public)
router.get("/test", chatController.healthCheck);

// Protected chat and thread routes
router.post("/chat", authenticateToken, chatController.sendMessage);
router.get("/thread", authenticateToken, chatController.getThreads);
router.get("/thread/:threadId", authenticateToken, chatController.getThreadById);
router.delete("/thread/:threadId", authenticateToken, chatController.deleteThread);

export default router;
