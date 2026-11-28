import { GEMINI_API_KEY, GEMINI_MODEL } from "../config/env.js";

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";
const REQUEST_TIMEOUT_MS = 30000;

const SYSTEM_INSTRUCTION =
    "You are NexaChat, a helpful, intelligent, and reliable AI assistant. Think smarter. Create faster. Provide clear, accurate answers and format code blocks using Markdown.";

const formatHistoryForGemini = (messagesHistory, singleMessage) => {
    if (Array.isArray(messagesHistory) && messagesHistory.length > 0) {
        return messagesHistory
            .filter((msg) => msg && typeof msg.content === "string" && msg.content.trim().length > 0)
            .map((msg) => ({
                role: msg.role === "assistant" ? "model" : "user",
                parts: [{ text: msg.content.trim() }]
            }));
    }

    if (typeof singleMessage === "string" && singleMessage.trim().length > 0) {
        return [{ role: "user", parts: [{ text: singleMessage.trim() }] }];
    }

    const error = new Error("Message prompt cannot be empty.");
    error.statusCode = 400;
    throw error;
};

const createServiceError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

export const generateAIResponse = async (messagesHistory, singleMessage) => {
    if (!GEMINI_API_KEY) {
        throw createServiceError(
            "Gemini API key is not configured. Please add GEMINI_API_KEY to Backend/.env.",
            503
        );
    }

    const contents = formatHistoryForGemini(messagesHistory, singleMessage);
    if (contents.length === 0) {
        throw createServiceError("Message prompt cannot be empty.", 400);
    }

    const endpoint = `${GEMINI_API_BASE}/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${GEMINI_API_KEY}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
                contents
            }),
            signal: controller.signal
        });


        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                throw createServiceError(
                    "Gemini API authentication failed. Please check GEMINI_API_KEY on the server.",
                    502
                );
            }
            if (response.status === 429) {
                throw createServiceError(
                    "Gemini API rate limit or quota exceeded. Please wait a moment and try again.",
                    429
                );
            }
            if (response.status === 404) {
                throw createServiceError(
                    `Configured Gemini model "${GEMINI_MODEL}" was not found. Check GEMINI_MODEL in Backend/.env.`,
                    502
                );
            }
            const apiMsg = data?.error?.message || "Gemini API request failed.";
            throw createServiceError(apiMsg, response.status >= 500 ? 502 : 400);
        }

        const candidate = data?.candidates?.[0];
        if (candidate?.finishReason === "SAFETY") {
            throw createServiceError(
                "Response was blocked by Gemini safety filters. Try rephrasing your prompt.",
                400
            );
        }

        const replyText = candidate?.content?.parts
            ?.map((part) => part.text || "")
            .join("")
            .trim();

        if (!replyText) {
            throw createServiceError("No response content was returned by Gemini.", 502);
        }

        return replyText;
    } catch (err) {
        if (err.name === "AbortError") {
            throw createServiceError("Gemini API request timed out. Please try again.", 504);
        }
        if (err.statusCode) {
            throw err;
        }
        throw createServiceError(
            "Unable to reach the Gemini API service. Please check your network connection.",
            502
        );
    } finally {
        clearTimeout(timeoutId);
    }
};

export default generateAIResponse;
