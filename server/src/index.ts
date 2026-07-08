import express, { type Express, type Request, type Response } from "express";
import {health} from './routes/health.routes';

const app: Express = express();

app.use('/', health);

app.listen(process.env.PORT ?? 3000);