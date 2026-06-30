import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
import authRoutes from "./auth.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

const TMDB_KEY = process.env.TMDB_KEY; // create .env in server

// Proxy trending (example)
app.get('/api/tmdb/trending', async (req, res) => {
  const resp = await axios.get(`https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_KEY}`);
  res.json(resp.data);
});

// Watchlist endpoints (in-memory for demo)
let watchlist = [];
app.get('/api/watchlist', (req, res) => res.json(watchlist));
app.post('/api/watchlist', (req, res) => {
  watchlist.push(req.body);
  res.status(201).json({ message: 'Added' });
});
app.delete('/api/watchlist/:id', (req, res) => {
  watchlist = watchlist.filter(m => m.id !== Number(req.params.id));
  res.json({ message: 'Removed' });
});

app.listen(5000, () => console.log('Server running on 5000'));