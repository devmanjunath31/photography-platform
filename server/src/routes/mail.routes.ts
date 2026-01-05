import { Router } from 'express';
import { getMails, mailSend } from '../controllers/mail/mail.controller';

const mailRouter = Router();

mailRouter.get("/get-mails", getMails);
mailRouter.post("/send-mail", mailSend);

export default mailRouter;