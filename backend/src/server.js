const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const notesRouter = require('./routes/notes');

dotenv.config();
const app = express();

connectDB();

// Support either ALLOWED_ORIGIN (singular) or ALLOWED_ORIGINS (comma-separated list) from .env
const allowedOrigins = (process.env.ALLOWED_ORIGINS || process.env.ALLOWED_ORIGIN || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

app.use(cors({
        origin: allowedOrigins.length ? allowedOrigins : true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());

app.get('/', (req, res) => res.send('Notes API is up and running...'));
app.use('/api/notes', notesRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`API is on http://localhost:${PORT}`));