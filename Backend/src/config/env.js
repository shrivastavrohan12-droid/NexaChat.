import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const PORT = process.env.PORT || 8080;
export const MONGODB_URI = (process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/nexachat").trim();
if (process.env.NODE_ENV === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is required in production");
}
export const JWT_SECRET = process.env.JWT_SECRET || "nexachat_default_jwt_secret_key";
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";
export const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || "").trim();
export const GEMINI_MODEL = (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();
