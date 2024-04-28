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
        await this.mailAdapter.sendMail({
            subject: "Novo contato",
            body: [
                `<div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 16px; font-size: larger;">`,
                `<h1 style="font-weight: 500">Novo contato recebido!</h1>`,
                `<ul style="list-style: none; padding-left: 0;">`,
                `<li><strong>Nome:</strong> ${request.name} ${request.lastName}</li>`,
                `<li><strong>E-mail:</strong> <a href=\`mailto:${request.email}\`>${request.email}</a></li>`,
                `<li><strong>Telefone:</strong> <a href=\`tel:${request.phone}\`>${request.phone}</a></li>`,
                `<li><strong>Assunto:</strong> ${request.subject}</li>`,
                `<li><strong>Mensagem:</strong> ${request.message}</li>`,
                `</ul>`,
                `</div>`
            ].join("")
        });
    }
}
