import express from 'express';
import { forgotPassword, loginUser, logout, resetPassword } from '../controllers/auth/auth.controller';
import { createUser, getUserInfo } from '../controllers/user/user.controller';

const userRouter = express.Router();

//Authentication routes
userRouter.post('/login', loginUser);
userRouter.get('/logout', logout);
userRouter.post('/forget-password', forgotPassword);
userRouter.post('/reset-password', resetPassword);

//Create user
userRouter.post('/create-user', createUser);
userRouter.get('/get-user-data', getUserInfo);

export default userRouter;