import { Response } from "express";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModel from "../models/user.model"
import { generateRandomPassword } from "../utils/randpassword";
import sendMail from "../utils/sendMail";
import ErrorHandler from "../utils/ErrorHandler";

// get user by id
export const getUserById = async (id: string, res: Response) => {
    const user = await userModel.findById(id);
    res.status(200).json({
        user
    })
}

export const login = async (username: string, password: string) => {
    if (!username || !password) {
        return new Error('Plase enter email and password');
    }

    console.log("username", username);
    console.log("password", password);

    const user = await userModel.findOne({ email:username }).select('+password');

    console.log("user", user);
    if (!user) throw new Error("Invalid email or password");

    //const isPasswordMatch = await bcrypt.compare(password, user.password);
    const isPasswordMatch = await user.comparePassword(password);
    console.log("ismatch", isPasswordMatch);
    if (!isPasswordMatch) throw new Error("Invalid email or password");

    const tokenPayload = { id: user._id };
    const token = jwt.sign(tokenPayload, process.env.JWT_SECRET_KEY!, { expiresIn: '60d' });

    return { id: user._id, token };
};


export const forgotPassword = async (email: string) => {
    const user = await userModel.findOne({ email });
    if (!user) throw new Error("User not found");

    const newPassword = generateRandomPassword();
    if (newPassword.length < 6) throw new Error("Generated password does not meet requirements");

    user.password = newPassword;
    await user.save();
    await sendMail({
        email: user.email,
        subject: "new Password",
        template: "new-password.ejs",
        data: {
            user: user,
            newPassword: newPassword
        },
        cc: [],
        bcc: []
    });

    return {};
};

export const resetPassword = async (userId: string, currentPassword: string, newPassword: string) => {
    const user = await userModel.findById(userId).select('+password');
    if (!user) throw new Error("User not found");

    //const isPasswordMatch = await bcrypt.compare(currentPassword, user.password);
    const isPasswordMatch = await user.comparePassword(currentPassword);
    if (!isPasswordMatch) throw new Error("Incorrect current password");

    if (!newPassword) throw new Error("New password cannot be empty");

    user.password = newPassword;
    await user.save();
};



export const createUserService = async (name: string, email: string, avatar: string): Promise<any> => {
    const password = generateRandomPassword();
    const newUser = new userModel({
        name: name,
        email: email,
        avatar: avatar,
        password,
    });
    const result = await newUser.save();
    try {
        await sendMail({
            email: email,
            subject: "Account credentials",
            template: "mailcredentials.ejs",
            data: {
                newUser: result,
                UserId: `User Id: ${email}`,
                Password: `Password: ${password}`
            },
            cc: [],
            bcc: []
        });
    } catch (e: any) {
        throw new ErrorHandler(e.message, 500);
    }
    return result;
}