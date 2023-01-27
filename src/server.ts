import express, { json, Request, Response } from 'express';
import cors from 'cors';
import { SubmitFormService } from "./service/SubmitFormService";
import { NodemailerMailAdapter } from "./adapter/NodeMailAdapter";

const server = express();

server.use(cors());
server.use(json());

const port = 3000 || process.env.PORT;

server.post('/', async (req: Request, res: Response) => {
    console.log("Recieved request in route '/' method GET\nbody:" + req.body);

    const nodemailerMailAdapter = new NodemailerMailAdapter();
    const submitFormService = new SubmitFormService(nodemailerMailAdapter);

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

