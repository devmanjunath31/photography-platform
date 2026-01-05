import { Request, Response, NextFunction } from "express";
import { sendApiResponse } from "../../middleware/response";
import ErrorHandler from "../../utils/ErrorHandler";
import sendMail from "../../utils/sendMail";
import ContactMessage, { IContactMessage } from "../../models/mail.model";


export interface EmailOptions {
    email: string;
    subject: string;
    template: string;
    data: { [key: string]: any };
    cc: string[];
    bcc: string[];
}

export const mailSend = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { fullName, email, subject, message, service } = req.body;

        // Define the email options
        const mailOptions: EmailOptions = {
            email,
            subject,
            template: 'contact-us.ejs',
            data: { fullName, message, service },
            cc: [],
            bcc: []
        };
        await sendMail(mailOptions);
        const newMessage: IContactMessage = new ContactMessage({ fullName, email, message, service });
        await newMessage.save();
        res.json({ status: true, data: {}, message: 'Mail sent successfully' });
    } catch (error:any) {
        next(new Error(error.message));
    }
};

export const getMails = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const message = await ContactMessage.find();
        sendApiResponse(res, { status: true, data: { message }, message: 'mails fetched' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};