import mongoose from "mongoose";
import * as chatService from "../services/chat.service.js";
import { GEMINI_API_KEY, GEMINI_MODEL } from "../config/env.js";

export const healthCheck = (req, res) => {
    const isDbConnected = mongoose.connection.readyState === 1;
    res.status(200).json({
        status: isDbConnected ? "ok" : "degraded",
        app: "NexaChat",
        database: isDbConnected ? "connected" : "disconnected",
        aiConfigured: Boolean(GEMINI_API_KEY),
        model: GEMINI_MODEL,
        message: isDbConnected
            ? "NexaChat API is healthy"
            : "NexaChat API running; database connection is not active. Check MONGODB_URI in Backend/.env",
        timestamp: new Date().toISOString()
    });
};

export const sendMessage = async (req, res, next) => {
    try {
        const { threadId, message } = req.body;
        const result = await chatService.processChatMessage({
            userId: req.user.id,
            threadId,
            message
        });
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

export const getThreads = async (req, res, next) => {
    try {
        const threads = await chatService.listUserThreads(req.user.id);
        res.status(200).json(threads);
    } catch (err) {
        next(err);
    }
};

export const getThreadById = async (req, res, next) => {
    try {
        const { threadId } = req.params;
        const messages = await chatService.getThreadMessages(req.user.id, threadId);
        res.status(200).json(messages);
    } catch (err) {
        next(err);
    }
};

export const deleteThread = async (req, res, next) => {
    try {
        const { threadId } = req.params;
        const result = await chatService.deleteThreadById(req.user.id, threadId);
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};
