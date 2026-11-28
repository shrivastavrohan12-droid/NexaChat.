import { useContext } from "react";
import { MyContext } from "../context/chatContext.js";

export const useChat = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};

export default useChat;
