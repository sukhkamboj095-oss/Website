import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';

// Initialize SQLite Database (Used as a local SQL alternative to MySQL)
const db = new Database('kapurthala.db');

// Create necessary tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT
  );
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Endpoints ---

  // Contact Form Submission
  app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)');
      stmt.run(name, email, message);
      res.json({ success: true, message: 'Message sent successfully!' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, error: 'Database error occurred while saving message.' });
    }
  });

  // User Registration
  app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;
    try {
      const hashedPassword = bcrypt.hashSync(password, 10);
      const stmt = db.prepare('INSERT INTO users (name, email, password) VALUES (?, ?, ?)');
      stmt.run(name, email, hashedPassword);
      res.json({ success: true, message: 'Registration successful! You can now log in.' });
    } catch (error: any) {
      if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        res.status(400).json({ success: false, error: 'Email already exists.' });
      } else {
        res.status(500).json({ success: false, error: 'Registration failed.' });
      }
    }
  });

  // User Login
  app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    try {
      const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
      const user = stmt.get(email) as any;
      
      if (user && bcrypt.compareSync(password, user.password)) {
        res.json({ 
          success: true, 
          message: 'Login successful!', 
          user: { name: user.name, email: user.email } 
        });
      } else {
        res.status(401).json({ success: false, error: 'Invalid email or password.' });
      }
    } catch (error) {
      res.status(500).json({ success: false, error: 'Login failed due to server error.' });
    }
  });

  // --- Vite Middleware for Development ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
