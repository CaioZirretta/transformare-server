import nodemailer, { Transporter } from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

export interface SendMailData {
    subject: string;
    body: string;
}

export interface MailAdapter {
    sendMail: (data: SendMailData) => Promise<void>;
}

const transporter: Transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    service: "gmail",
    secure: true,
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_SECRET,
    }
});

export class NodemailerMailAdapter implements MailAdapter {
    async sendMail({subject, body}: SendMailData): Promise<void>{
        await transporter.sendMail({
            from: process.env.MAIL_USER,
            to: process.env.MAIL_USER,
            subject,
            html: body,
        })
    }
}
