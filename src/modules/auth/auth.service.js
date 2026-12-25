import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as authRepo from './auth.repository.js';

const VALID_ROLES = new Set([
  'ADMIN',
  'PHARMACIST',
  'MANUFACTURER',
  'QC_ANALYST',
  'SUPPLIER',
  'DISTRIBUTOR',
  'VIEWER',
]);

function getJwtSecret() {
  return process.env.JWT_SECRET || 'default-dev-secret-key-must-be-32-chars';
}

function getJwtExpirationMs() {
  return Number(process.env.JWT_EXPIRATION_MS) || 86400000;
}

export function generateToken(username, role) {
  const expiresInMs = getJwtExpirationMs();
  return jwt.sign(
    { role },
    getJwtSecret(),
    {
      algorithm: 'HS256',
      subject: username,
      expiresIn: Math.floor(expiresInMs / 1000),
    }
  );
}

export function validateToken(token) {
  try {
    jwt.verify(token, getJwtSecret(), { algorithms: ['HS256'] });
    return true;
  } catch {
    return false;
  }
}

export async function login({ username, password }) {
  if (!username || !password) {
    const err = new Error('Invalid username or password');
    err.status = 401;
    throw err;
  }

  const user = await authRepo.findByUsername(username);
  if (!user) {
    const err = new Error('Invalid username or password');
    err.status = 401;
    throw err;
  }

  const matches = await bcrypt.compare(password, user.password);
  if (!matches) {
    const err = new Error('Invalid username or password');
    err.status = 401;
    throw err;
  }

  const expiresIn = getJwtExpirationMs();
  const token = generateToken(user.username, user.role);

  return {
    token,
    tokenType: 'Bearer',
    username: user.username,
    role: user.role,
    expiresIn,
  };
}

export async function register({ username, email, password, role }) {
  if (!username || username.trim().length < 3 || username.trim().length > 50) {
    const err = new Error('Username must be between 3 and 50 characters');
    err.status = 400;
    throw err;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    const err = new Error('A valid email is required');
    err.status = 400;
    throw err;
  }

  if (!password || password.length < 8) {
    const err = new Error('Password must be at least 8 characters');
    err.status = 400;
    throw err;
  }

  const chosenRole = role || 'VIEWER';
  if (!VALID_ROLES.has(chosenRole)) {
    const err = new Error(`Invalid role: ${chosenRole}`);
    err.status = 400;
    throw err;
  }

  if (await authRepo.existsByUsername(username)) {
    const err = new Error('Username already taken');
    err.status = 400;
    throw err;
  }

  if (await authRepo.existsByEmail(email)) {
    const err = new Error('Email already registered');
    err.status = 400;
    throw err;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  return authRepo.createUser({
    username: username.trim(),
    email: email.trim(),
    passwordHash,
    role: chosenRole,
  });
}