import express from 'express';
import pool from './db.js';
import { createUserRouter } from './routes/userRoutes.js';
import UserService from './services/userService.js';


const app = express();
app.use(express.json());

// POST /users - Register a new user
app.post('/users', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'name, email, and password are required' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, created_at',
      [name, email, password]
    );

    return res.status(201).json({ user: result.rows[0] });

  } catch (err) {
    if (err.code === '23505') {
      // Unique violation - email already exists
      return res.status(409).json({ error: 'Email already in use' });
    }

    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export const setupRoutes = (userRepository) => {
  const userService = new UserService(userRepository);
  app.use('/users', createUserRouter(userService));
};



export default app;