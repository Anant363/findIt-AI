import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const registerUser = async ({ name, email, password }) => {
    //Check whether user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email is already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    let user;

    try {
        user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "user"
        });
    } catch (error) {
        if (error.code === 11000) {
            const duplicateError = new Error("Email is already registered");
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        throw error;
    }

    return user;
};

//Login Functionality
export const loginUser = async ({ email, password })=>{
    const user = await User.findOne({ email }).select("+password");

    if(!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if(!isPasswordCorrect) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    if(!user.isActive) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const token = jwt.sign(
        {
            userId: user._id,
            role: user.role
        },
        env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

    return { user, token };
};