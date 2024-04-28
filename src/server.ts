import express, { json, Request, Response } from 'express';
import cors from 'cors';
import { SubmitFormService } from "./service/SubmitFormService";
import { NodemailerMailAdapter } from "./adapter/NodeMailAdapter";
import { rateLimit } from 'express-rate-limit';

const server = express();

const rateLimitConfig = rateLimit({
    windowMs: 10 * 60000,
    limit: 3,
    message: { error: "Número máximo de formulários recebidos, tente novamente mais tarde" }
})

server.use(cors({
    origin: 'https://transformare.netlify.app',
    methods: 'POST'
}));

server.use(json());

server.use(rateLimitConfig);

const port = process.env.PORT || 3000;

server.post('/', async (req: Request, res: Response) => {
    const nodemailerMailAdapter = new NodemailerMailAdapter();
    const submitFormService = new SubmitFormService(nodemailerMailAdapter);

    if(Object.keys(req.body).length === 0) return res.status(400);

    try {
        await submitFormService.execute(req.body);
    } catch (err) {
        return res.status(400).send(err);
    }

    return res.status(201).send();
});

server.listen(port, () => {
    console.log(`server listening on port ${port}`);
});

