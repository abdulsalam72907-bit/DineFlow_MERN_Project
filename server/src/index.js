import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import records from './routes/menu.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'DineFlow API is running' }));
app.use('/api/menu', records);

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log('DineFlow API listening on ' + port)))
  .catch(error => { console.error(error.message); process.exit(1); });
