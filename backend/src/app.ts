import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import appRouter from './routes/index.js';
import {config} from 'dotenv';

config();
const app = express();
app.use(express.json());

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true // If you're using cookies or authentication headers
}));


// remove it in production
app.use(morgan("dev"));


import cookieParser from 'cookie-parser';
app.use(cookieParser(process.env.COOKIE_SECRET));
app.use("/api/v1", appRouter);
//middleware


export default app;