import { Router } from 'express';
import Record from '../models/MenuItem.js';
const router = Router();

router.get('/', async (req, res) => {
  const records = await Record.find().sort({ createdAt: -1 });
  res.json(records);
});

router.post('/', async (req, res) => {
  if (!req.body.title?.trim()) return res.status(400).json({ message: 'A title is required.' });
  const record = await Record.create(req.body);
  res.status(201).json(record);
});

router.delete('/:id', async (req, res) => {
  const record = await Record.findByIdAndDelete(req.params.id);
  if (!record) return res.status(404).json({ message: 'Record not found.' });
  res.json({ message: 'Record deleted.' });
});

export default router;
