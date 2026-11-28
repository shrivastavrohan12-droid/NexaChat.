import { API_BASE_URL } from "../config.js";

const TOKEN_KEY = "nexachat_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const removeToken = () => localStorage.removeItem(TOKEN_KEY);

const request = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    const netError = new Error("Unable to reach NexaChat server. Please check your connection.");
    netError.status = 0;
    throw netError;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && token) {
      removeToken();
      window.dispatchEvent(new Event("nexachat:auth_expired"));
    }
    const message = data.error || data.message || `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
};

export const api = {
  auth: {
    register: (name, email, password) =>
      request("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      }),
    login: (email, password) =>
      request("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      }),
    getMe: () => request("/api/auth/me"),
  },
  chat: {
    checkHealth: () => request("/api/test"),
    sendMessage: (threadId, message) =>
      request("/api/chat", {
        method: "POST",
        body: JSON.stringify({ threadId, message }),
      }),
    getThreads: () => request("/api/thread"),
    getThreadMessages: (threadId) => request(`/api/thread/${threadId}`),
    deleteThread: (threadId) =>
      request(`/api/thread/${threadId}`, {
        method: "DELETE",
      }),
  },
};

export default api;
