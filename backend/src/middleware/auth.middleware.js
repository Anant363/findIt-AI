import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { env } from "../config/env.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("Authentication required");
      error.statusCode = 401;
      throw error;
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        const error = new Error("Authentication required");
        error.statusCode = 401;
        throw error;
    }

    let decoded;

    try {
        decoded = jwt.verify(token, env.JWT_SECRET);

        const user = await User.findById(decoded.userId);

        if (!user || !user.isActive) {
            const error = new Error("Account is unavailable");
            error.statusCode = 401;
            throw error;
        }

        req.user = user;

        next();
    } catch {
        const error = new Error("Invalid or expired token");
        error.statusCode = 401;
        throw error;
    }

    

  } catch (error) {
    next(error);
  }
};

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      const error = new Error("You do not have permission to perform this action");
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};