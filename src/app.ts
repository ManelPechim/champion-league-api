import express, { Request, Response } from 'express';
import { clubRoute, playerRoute } from './routes';
import cors from 'cors';

const app = express();
app.use(express.json())
app.use(cors({ origin: "*" }))

app.use('/', playerRoute);
app.use('/', clubRoute)

export default app;