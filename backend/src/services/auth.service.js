import bcrypt from "bcrypt";
import User from "../models/user.model.js";

export const registerUser = async ({ name, email, password }) => {
    //Check whether user exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error("Email is already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user"
    });

    return user;
}