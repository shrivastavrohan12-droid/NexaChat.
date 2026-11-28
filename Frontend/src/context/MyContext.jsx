import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import { MyContext } from "./chatContext.js";
import { api } from "../services/api.js";
import { useAuth } from "../hooks/useAuth.js";

export const ChatProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();

  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(() => uuidv4());
  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLoadingThread, setIsLoadingThread] = useState(false);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [modelName, setModelName] = useState("gemini-2.5-flash");
  const [aiConfigured, setAiConfigured] = useState(true);

  const fetchThreads = useCallback(async () => {
    if (!isAuthenticated) {
      setAllThreads([]);
      return;
    }
    try {
      const data = await api.chat.getThreads();
      const mapped = data.map((t) => ({
        threadId: t.threadId,
        title: t.title,
        updatedAt: t.updatedAt,
      }));
      setAllThreads(mapped);
    } catch (err) {
      console.error("Failed to load thread history:", err.message);
    }
  }, [isAuthenticated]);

  const fetchStatus = useCallback(async () => {
    try {
      const health = await api.chat.checkHealth();
      if (health?.model) setModelName(health.model);
      if (typeof health?.aiConfigured === "boolean") {
        setAiConfigured(health.aiConfigured);
      }
    } catch {
      // Keep defaults if health endpoint is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchThreads();
      fetchStatus();
    } else {
      setAllThreads([]);
      setPrevChats([]);
      setPrompt("");
      setReply(null);
      setNewChat(true);
      setError(null);
    }
  }, [isAuthenticated, fetchThreads, fetchStatus]);

  const startNewChat = useCallback(() => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv4());
    setPrevChats([]);
    setError(null);
    setIsSidebarOpen(false);
  }, []);

  const loadThread = useCallback(async (threadId) => {
    setCurrThreadId(threadId);
    setIsLoadingThread(true);
    setError(null);
    setReply(null);
    try {
      const messages = await api.chat.getThreadMessages(threadId);
      setPrevChats(messages || []);
      setNewChat(false);
      setIsSidebarOpen(false);
    } catch (err) {
      setError(`Failed to load thread: ${err.message}`);
    } finally {
      setIsLoadingThread(false);
    }
  }, []);

  const deleteThread = useCallback(
    async (threadId) => {
      try {
        await api.chat.deleteThread(threadId);
        setAllThreads((prev) => prev.filter((t) => t.threadId !== threadId));
        if (threadId === currThreadId) {
          startNewChat();
        }
      } catch (err) {
        setError(`Failed to delete thread: ${err.message}`);
      }
    },
    [currThreadId, startNewChat]
  );

  const sendMessage = useCallback(
    async (explicitPrompt) => {
      const text = (explicitPrompt ?? prompt).trim();
      if (!text || loading) return;

      const userMsg = { role: "user", content: text };
      setPrevChats((prev) => [...prev, userMsg]);
      if (!explicitPrompt) {
        setPrompt("");
      }
      setNewChat(false);
      setLoading(true);
      setError(null);

      try {
        const res = await api.chat.sendMessage(currThreadId, text);
        setReply(res.reply);
        setPrevChats((prev) => [...prev, { role: "assistant", content: res.reply }]);
        await fetchThreads();
      } catch (err) {
        const errorMsg = err.message || "Failed to get response from NexaChat.";
        setError(errorMsg);
        // Remove the unsaved optimistic message so UI stays consistent with backend state
        setPrevChats((prev) => prev.slice(0, -1));
        if (!explicitPrompt) {
          setPrompt(text);
        }
      } finally {
        setLoading(false);
      }
    },
    [prompt, loading, currThreadId, fetchThreads]
  );

  const value = {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setCurrThreadId,
    newChat,
    setNewChat,
    prevChats,
    setPrevChats,
    allThreads,
    setAllThreads,
    loading,
    isLoadingThread,
    error,
    setError,
    isSidebarOpen,
    setIsSidebarOpen,
    modelName,
    aiConfigured,
    fetchThreads,
    startNewChat,
    loadThread,
    deleteThread,
    sendMessage,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};

export default ChatProvider;
