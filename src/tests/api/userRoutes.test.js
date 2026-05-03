import dotenv from 'dotenv';
import request from 'supertest';
import app from '../../app.js';
import pool from '../../db.js';

dotenv.config();


beforeAll(async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
});

afterEach(async () => {
  await pool.query('DELETE FROM users WHERE email LIKE $1', ['%@test.com']);
});

afterAll(async () => {
  await pool.end();
});

describe('POST /users', () => {
  const validUser = {
    name: 'Ali',
    email: 'ali@test.com',
    password: 'ali1234',
  };

  test('201 - successfully creates a user', async () => {
    const res = await request(app).post('/users').send(validUser);
    expect(res.statusCode).toBe(201);
    expect(res.body.user).toMatchObject({
      name: validUser.name,
      email: validUser.email,
    });

  });

  test('400 - returns error when fields are missing', async () => {
    const res = await request(app).post('/users').send({ name: 'No Email' });
    expect(res.statusCode).toBe(400);
  });
});