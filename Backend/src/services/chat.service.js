import Thread from "../models/Thread.js";
import { generateAIResponse } from "./gemini.service.js";

const MAX_MESSAGE_LENGTH = 16000;

const generateCleanTitle = (message) => {
    const singleLine = message.replace(/\s+/g, " ").trim();
    if (singleLine.length <= 40) return singleLine;
    return singleLine.slice(0, 37) + "...";
};

export const processChatMessage = async ({ userId, threadId, message }) => {
    if (typeof threadId !== "string" || !threadId.trim() || typeof message !== "string" || !message.trim()) {
        const error = new Error("Both threadId and message are required.");
        error.statusCode = 400;
        throw error;
    }

    const trimmedMsg = message.trim();
    if (trimmedMsg.length > MAX_MESSAGE_LENGTH) {
        const error = new Error(`Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`);
        error.statusCode = 400;
        throw error;
    }

    const cleanThreadId = threadId.trim();
    let thread = await Thread.findOne({ threadId: cleanThreadId, userId });

    if (!thread) {
        thread = new Thread({
            threadId: cleanThreadId,
            userId,
            title: generateCleanTitle(trimmedMsg),
            messages: [{ role: "user", content: trimmedMsg }]
        });
    } else {
        thread.messages.push({ role: "user", content: trimmedMsg });
    }

    // Call Gemini with full conversation history
    const assistantReply = await generateAIResponse(thread.messages);

    thread.messages.push({ role: "assistant", content: assistantReply });
    await thread.save();

    return {
        reply: assistantReply,
        threadId: thread.threadId,
        title: thread.title
    };
};

export const listUserThreads = async (userId) => {
    return Thread.find({ userId })
        .select("threadId title createdAt updatedAt")
        .sort({ updatedAt: -1 });
};

export const getThreadMessages = async (userId, threadId) => {
    const thread = await Thread.findOne({ threadId, userId });
    if (!thread) {
        const error = new Error("Thread not found.");
        error.statusCode = 404;
        throw error;
    }
    return thread.messages;
};

export const deleteThreadById = async (userId, threadId) => {
    const thread = await Thread.findOneAndDelete({ threadId, userId });
    if (!thread) {
        const error = new Error("Thread not found or unauthorized.");
        error.statusCode = 404;
        throw error;
    }
    return { success: true, message: "Thread deleted successfully" };
};
