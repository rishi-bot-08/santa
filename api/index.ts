
import express from 'express';
import { councilRouter } from '../server/routes/council.ts';

const app = express();

app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));

app.use('/api', councilRouter);

export default app;
