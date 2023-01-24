import express from 'express';

const server = express();

const port = 3000 || process.env.PORT;

server.listen(port, () => {
    console.log(`server listening on port ${port}`);
});

server.get('/', (req, res) => {
    res.status(200).send({  });
});