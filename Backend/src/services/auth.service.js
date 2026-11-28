import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env.js";

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, email: user.email, name: user.name },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
};

export const register = async ({ name, email, password }) => {
    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string" || !name.trim() || !email.trim() || !password) {
        const error = new Error("Name, email, and password are required.");
        error.statusCode = 400;
        throw error;
    }

    if (password.length < 6) {
        const error = new Error("Password must be at least 6 characters long.");
        error.statusCode = 400;
        throw error;
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
        const error = new Error("An account with this email address already exists.");
        error.statusCode = 409;
        throw error;
    }

    const user = new User({
        name: name.trim(),
        email: normalizedEmail,
        password
    });
    await user.save();

    const token = generateToken(user);
    return {
        user: { id: user._id, name: user.name, email: user.email },
        token
    };
};

export const login = async ({ email, password }) => {
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        const error = new Error("Email and password are required.");
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
        const error = new Error("Invalid email or password.");
        error.statusCode = 401;
        throw error;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        const error = new Error("Invalid email or password.");
        error.statusCode = 401;
        throw error;
    }

    const token = generateToken(user);
    return {
        user: { id: user._id, name: user.name, email: user.email },
        token
    };
};

export const getProfile = async (userId) => {
    const user = await User.findById(userId).select("-password");
    if (!user) {
        const error = new Error("User not found.");
        error.statusCode = 404;
        throw error;
    }
    return { id: user._id, name: user.name, email: user.email };
};
