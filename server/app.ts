require('dotenv').config();
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import userRouter from './src/routes/user.routes';
import { ErrorMiddleware } from './src/middleware/error';
import resourceRouter from './src/routes/resource.routes';
import opinionRouter from './src/routes/opinion.routes';
import mailRouter from './src/routes/mail.routes';
import serviceRouter from './src/routes/service.routes';
import clientAlbumRouter from './src/routes/clientalbum.routes';

export const app = express();

//  body parser
app.use(express.json({ limit: '50mb' }));

//  cookie parser
app.use(cookieParser());

// cors
app.use(
    cors({
        origin: '*',
        credentials: true,
    })
);


// router
app.use('/api/v1', userRouter);
app.use('/api/v1', resourceRouter);
app.use('/api/v1', serviceRouter);
app.use('/api/v1', clientAlbumRouter);
app.use('/api/v1', opinionRouter);
app.use('/api/v1', mailRouter);

app.get('/test', (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({
        success: true,
        message: "API is working"
    })
})

app.all("*", (req: Request, res: Response, next: NextFunction) => {
    const e = new Error(`Not Found: 400`) as any;
    e.statusCode = 404;
    next(e);
})

app.use(ErrorMiddleware);