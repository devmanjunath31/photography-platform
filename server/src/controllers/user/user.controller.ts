require('dotenv').config();
import { Request, Response, NextFunction } from "express";
import userModel, { IUSer } from "../../models/user.model";
import ErrorHandler from "../../utils/ErrorHandler";
import { CatchAsyncError } from "../../middleware/catchAsyncError";
import { sendToken } from "../../utils/jwt";
import { createUserService, getUserById } from "../../services/user.service";
import { verifyAuthorization } from "../../middleware/auth";
import { sendApiResponse } from "../../middleware/response";
import { IRegistrationBody } from "../../utils/interface/interface";

//get user info
export const getUserInfo = CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await verifyAuthorization(req, next);
        const userId = req.user?._id;
        getUserById(userId, res);
    } catch (e: any) {
        return next(new ErrorHandler(e.message, 400))
    }
});


//Controller function for creating Lami-User
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, avatar }: IRegistrationBody = req.body;

        const UserData = await createUserService(name, email, avatar);
        if (!UserData) {
            return next(new ErrorHandler("User account not found", 404));
        }
        sendApiResponse(res, { status: true, data: {}, message: 'user_created_successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};