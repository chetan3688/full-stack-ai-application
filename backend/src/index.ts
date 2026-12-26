import express, { type Request, type Response } from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.use('/', ( _req: Request, res: Response) => {
    res.send(`Hellow world backend running success with post ${port} lets connect frontend`);
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`)
});