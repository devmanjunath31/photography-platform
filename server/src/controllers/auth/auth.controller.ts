import { CatchAsyncError } from "../../middleware/catchAsyncError";
import { Request, Response, NextFunction } from "express";
import ErrorHandler from "../../utils/ErrorHandler";
import { sendApiResponse } from "../../middleware/response";
import { verifyAuthorization } from "../../middleware/auth";
import * as authService from "../../services/user.service";

interface ILoginRequest {
    username: string,
    password: string
}

//Controller function for user login
export const loginUser = CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, password } = req.body as ILoginRequest;
        const result = await authService.login(username, password);
        sendApiResponse(res, { status: true, data: result, message: "Login successful" });
    } catch (e: any) {
        return next(new ErrorHandler(e.message, 500))
    }
});


//Controller function for user logout
export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await verifyAuthorization(req, next);
        res.clearCookie('accessToken');
        sendApiResponse(res, {
            status: true,
            data: {},
            message: "Logout successful"
        });
    } catch (e: any) {
        return next(new ErrorHandler(e.message, 500))
    }
};


// Controller function for forgot password
export const forgotPassword = CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body;
        const result = await authService.forgotPassword(email);
        sendApiResponse(res, { status: true, data: result, message: "New password sent to email" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, 500));
    }
});


// Controller function for password reset
interface IResetBody {
    currentPassword: string;
    newPassword: string;
}

export const resetPassword = CatchAsyncError(async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await verifyAuthorization(req, next);
        const { currentPassword, newPassword }:IResetBody = req.body;
        await authService.resetPassword(user?._id, currentPassword, newPassword);
        sendApiResponse(res, { status: true, data: {}, message: "Password reset successful" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, 500));
    }
});