import * as authService from './auth.service.js';

export async function login(req, res) {
  try {
    const result = await authService.login(req.body || {});
    return res.status(200).json(result);
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ message: err.message || 'Internal server error' });
  }
}

export async function register(req, res) {
  try {
    const user = await authService.register(req.body || {});
    return res.status(200).json(user);
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ message: err.message || 'Internal server error' });
  }
}

export function validate(req, res) {
  const { token } = req.query;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({ message: 'Missing required parameter: token' });
  }
  return res.status(200).json({ valid: authService.validateToken(token) });
}

export function health(req, res) {
  return res.status(200).json({ status: 'UP', service: 'auth-service' });
}