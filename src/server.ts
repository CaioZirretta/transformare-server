import express, { json, Request, Response } from 'express';
import cors from 'cors';
import { SubmitFormService } from "./service/SubmitFormService";
import { NodemailerMailAdapter } from "./adapter/NodeMailAdapter";

const server = express();

server.use(cors({ origin: process.env.FRONT_URL }));
server.use(json());

const port = process.env.PORT || 3000;

server.get("/", async (req: Request, res: Response) => {
    return res.json("Transformare Server");
});

server.post('/', async (req: Request, res: Response) => {
    const nodemailerMailAdapter = new NodemailerMailAdapter();
    const submitFormService = new SubmitFormService(nodemailerMailAdapter);

    if(Object.keys(req.body).length === 0) return res.status(418);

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

