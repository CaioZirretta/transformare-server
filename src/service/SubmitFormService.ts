import { MailAdapter } from "../adapter/NodeMailAdapter";

export interface SubmitFormServiceRequest {
    name: string,
    lastName: string,
    email: string,
    phone: string,
    subject: string,
    message: string
}

export class SubmitFormService {
    constructor(private mailAdapter: MailAdapter){}

    async execute(request: SubmitFormServiceRequest): Promise<void>{
        const { name, lastName, email, phone, subject, message} = request;

        for (const [key, value] of Object.entries(request)){
            if(!value || !key) {
                throw new Error("key or value missing")
            }
        }

        await this.mailAdapter.sendMail({
            subject: "Novo contato",
            body: [
                `<p>${name}</p>`,
                `<p>${lastName}</p>`,
                `<p>${email}</p>`,
                `<p>${phone}</p>`,
                `<p>${subject}</p>`,
                `<p>${message}</p>`,
            ].join("")
        })
    }
}
