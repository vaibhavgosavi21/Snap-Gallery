import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(cors({
    origin: process.env.NODE_ENV === 'production' 
        ? ['https://your-frontend-domain.vercel.app', 'https://your-frontend-domain.netlify.app']
        : 'http://localhost:5173',
    credentials: true
}));

import authRoutes from './routes/authRoutes.js';
import photoRoutes from './routes/photoRoutes.js';

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/photos', photoRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Photography Portfolio API is running!', version: '1.0.0' });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
