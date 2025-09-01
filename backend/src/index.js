import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cors from 'cors';


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


const PORT = process.env.PORT || 3001;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/devopsdemo';


// Modelo simple
const todoSchema = new mongoose.Schema({
title: { type: String, required: true },
done: { type: Boolean, default: false }
}, { timestamps: true });
const Todo = mongoose.model('Todo', todoSchema);


// Health
app.get('/health', (_req, res) => {
res.json({ status: 'ok', uptime: process.uptime() });
});


// CRUD mínimo
app.get('/todos', async (_req, res) => {
const todos = await Todo.find().sort({ createdAt: -1 });
res.json(todos);
});


app.post('/todos', async (req, res) => {
const { title } = req.body;
if (!title) return res.status(400).json({ error: 'title required' });
const todo = await Todo.create({ title });
res.status(201).json(todo);
});


app.delete('/todos/:id', async (req, res) => {
const { id } = req.params;
await Todo.findByIdAndDelete(id);
res.status(204).end();
});


async function start() {
try {
await mongoose.connect(MONGO_URL, { dbName: 'devopsdemo' });
console.log('Mongo connected');
app.listen(PORT, () => console.log(`API listening on :${PORT}`));
} catch (err) {
console.error('Startup error', err);
process.exit(1);
}
}


start();