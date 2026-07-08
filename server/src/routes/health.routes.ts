import express, { type Router, type Express, type Request, type Response } from 'express';

const health: Router = express.Router();

health.get('/health', (req: Request, res: Response) => {
    res.send({'status' : 'ok'});
});

export {health};