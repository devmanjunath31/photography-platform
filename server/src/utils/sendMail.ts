import nodemailer, { Transporter } from 'nodemailer';
import ejs from 'ejs';
import path from 'path';
import { EmailOptions } from '../controllers/mail/mail.controller';

const transporter: Transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT!),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
        user: process.env.SMTP_MAIL,
        pass: process.env.SMTP_PASSWORD
    }
});

export const sendMail = async (options: EmailOptions): Promise<void> => {
    try {
        const { email, subject, template, data, cc, bcc } = options;

        // Get the path to the template
        const templatePath = path.join(__dirname, '../template/mails', template);
    
        // Render the HTML using EJS
        const html: string = await ejs.renderFile(templatePath, data);
        const mailOptions = {
            from: process.env.SMTP_EMAIL,
            to: email,
            cc: cc,
            bcc: bcc,
            subject,
            html
        };
        // Send the email
        await transporter.sendMail(mailOptions);
    }catch(e:any){
        throw new Error(`Error sending email: ${e.message}`);
    }
};

export default sendMail;