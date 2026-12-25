const { Request, Response } = require('express');
const express = require('express');
const app = express();

app.use('/', (_req:Request, res:Response) => {
    res.send('Hello World!');
})

app.Listen(process.env.PORT || 3000, () => {
    console.log(`server is running on port ${process.env.PORT || 3000}`);
})