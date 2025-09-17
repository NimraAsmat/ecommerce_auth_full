// D:/ecommerce_auth_full/ecommerce-auth-backend/server.js
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory stores (demo only)
const users = []; // { id, username, email, password(hashed) }
const resetTokens = new Map(); // token -> { userId, expiresAt }

// Root
app.get('/', (req, res) => res.send('✅ Backend server is running'));

// ========================= Signup =========================
app.post('/signup', async (req, res) => {
  try {
    console.log("Signup request:", req.body);
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'username, email and password required' });
    }

    if (users.find(u => u.username === username || u.email === email)) {
      return res.status(400).json({ message: 'User with same username or email already exists' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = { id: Date.now(), username, email, password: hashed };
    users.push(user);

    return res.json({
      message: 'User registered',
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ========================= Login =========================
app.post('/login', async (req, res) => {
  try {
    console.log("Login request:", req.body);
    const { identifier, password, username } = req.body;
    const idValue = identifier || username;

    if (!idValue || !password) {
      return res.status(400).json({
        message: 'identifier (username/email) and password required',
      });
    }

    const user = users.find(
      (u) => u.username === idValue || u.email === idValue
    );
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.json({
      token,
      user: { id: user.id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ========================= Forgot Password =========================
app.post('/forgot-password', (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const user = users.find((u) => u.email === email);
    if (!user)
      return res.status(400).json({ message: 'No account found for this email' });

    const token = crypto.randomBytes(24).toString('hex');
    const expiresAt = Date.now() + 1000 * 60 * 60;
    resetTokens.set(token, { userId: user.id, expiresAt });

    const resetLink = `http://localhost:5173/reset-password/${token}`;
    console.log(`🔑 Password reset link (DEV): ${resetLink}`);

    return res.json({
      message: 'Reset link generated (check backend console).',
      resetTokenForDemo: token,
    });
  } catch (err) {
    console.error('Forgot-password error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ========================= Reset Password =========================
app.post('/reset-password/:token', async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!token) return res.status(400).json({ message: 'Token required' });
    if (!password) return res.status(400).json({ message: 'Password required' });

    const entry = resetTokens.get(token);
    if (!entry) return res.status(400).json({ message: 'Invalid or expired token' });

    if (Date.now() > entry.expiresAt) {
      resetTokens.delete(token);
      return res.status(400).json({ message: 'Token expired' });
    }

    const user = users.find((u) => u.id === entry.userId);
    if (!user) return res.status(400).json({ message: 'User not found' });

    user.password = await bcrypt.hash(password, 10);
    resetTokens.delete(token);

    return res.json({
      message: 'Password has been reset. You can now login with the new password.',
    });
  } catch (err) {
    console.error('Reset-password error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// ========================= Protected Dashboard =========================
app.get('/dashboard', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token provided' });

  const token = auth.split(' ')[1];
  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid or expired token' });

    return res.json({
      message: 'Welcome',
      user: { id: decoded.id, username: decoded.username, email: decoded.email },
    });
  });
});

// ========================= Debug =========================
app.get('/_debug/users', (req, res) => {
  const list = users.map((u) => ({
    id: u.id,
    username: u.username,
    email: u.email,
  }));
  res.json(list);
});

// ========================= Server =========================
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);

