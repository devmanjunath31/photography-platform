import { Request, Response, NextFunction } from "express";
import { CatchAsyncError } from "./catchAsyncError";
import ErrorHandler from "../utils/ErrorHandler";
import jwt, { JwtPayload } from 'jsonwebtoken';
import userModel from "../models/user.model";

interface DecodedToken {
    id: string;
}

// Reusable function to verify token and fetch user
const verifyTokenAndGetUser = async (req: Request, next: NextFunction) => {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
        return next(new ErrorHandler('Unauthorized', 400));
    }
    const tokenString = authorizationHeader.split(' ')[1];

    try {
        const decodedToken = jwt.verify(tokenString, process.env.JWT_SECRET_KEY!) as DecodedToken;
        const user = await userModel.findById(decodedToken.id);
        if (!user) {
            return next(new ErrorHandler('User not found', 404));
        }
        return user;
    } catch (error) {
        return next(new ErrorHandler('Unauthorized', 400));
    }
};

export const verifyAuthorization = async (req: Request, next: NextFunction) => {
    return await verifyTokenAndGetUser(req, next);
};
