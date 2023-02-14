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
    constructor(private mailAdapter: MailAdapter) {
    }

    async execute(request: SubmitFormServiceRequest): Promise<void> {
        const { name, lastName, email, phone, subject, message } = request;

        for (const [key, value] of Object.entries(request)) {
            if (!value || !key) {
                throw new Error("key or value missing");
            }
        }

        await this.mailAdapter.sendMail({
            subject: "Novo contato",
            body: [
                `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 16; font-size: larger;">`,
                `<h1 style="font-weight: 500">Novo contato recebido!</h1>`,
                `<ul style="list-style: none; padding-left: 0;">`,
                `<li><strong>Nome:</strong> ${name} ${lastName}</li>`,
                `<li><strong>E-mail:</strong> <a href=\`mailto:${email}\`>${email}</a></li>`,
                `<li><strong>Telefone:</strong> <a href=\`tel:${phone}\`>${phone}</a></li>`,
                `<li><strong>Assunto:</strong> ${subject}</li>`,
                `<li><strong>Mensagem:</strong> ${message}</li>`,
                `</ul>`,
                `</div>`
            ].join("")
        });
    }
}
