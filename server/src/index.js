// Samaagum backend server (Fastify, ES modules)
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';
import dotenv from 'dotenv';
import { registerAuth } from './plugins/auth.js';
import { authRoutes } from './routes/auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.resolve(__dirname, '../.env');

// Load configuration strictly from server/.env
dotenv.config({ path: envPath });

const EXAMPLE_JWT_SECRET = 'supersecretjwtkey_change_in_production';
const MIN_JWT_SECRET_LENGTH = 32;
const jwtSecret = process.env.JWT_SECRET?.trim();

// Refuse to start if JWT_SECRET is missing, still the example value, or under 32 characters
if (!jwtSecret || jwtSecret === EXAMPLE_JWT_SECRET || jwtSecret.length < MIN_JWT_SECRET_LENGTH) {
  console.error(
    `FATAL: JWT_SECRET in server/.env must be set, at least ${MIN_JWT_SECRET_LENGTH} characters long, and not the example value.`
  );
  process.exit(1);
}

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

function parseTrustProxy(value) {
  const raw = value?.trim().toLowerCase();
  if (!raw || raw === 'false' || raw === '0') return false;
  if (raw === 'true') return true;
  const hops = Number(raw);
  if (Number.isInteger(hops) && hops > 0) {
    // Fastify 5 ignores numeric trustProxy values, so trust exactly `hops` proxy hops
    return (_addr, index) => index < hops;
  }
  console.error(
    `FATAL: Invalid TRUST_PROXY value "${value}". Use false, true, or a non-negative integer.`
  );
  process.exit(1);
}

const TRUST_PROXY = parseTrustProxy(process.env.TRUST_PROXY);

const fastify = Fastify({
  logger: true,
  trustProxy: TRUST_PROXY,
});

// Enable CORS for client origin with cookies allowed
await fastify.register(cors, {
  origin: CLIENT_ORIGIN,
  credentials: true,
});

// Register rate-limit plugin (disabled globally; enabled per-route where needed)
await fastify.register(rateLimit, {
  global: false,
});

// Register cookie + JWT authentication and role/suspension guards
await registerAuth(fastify, { jwtSecret });

// Health check route: GET /health returns {"status":"ok"}
fastify.get('/health', async () => {
  return { status: 'ok' };
});

// Also support /api/health for Vite dev proxy convenience
fastify.get('/api/health', async () => {
  return { status: 'ok' };
});

// Auth routes: /api/auth/register, /api/auth/login, /api/auth/logout, /api/auth/me
await fastify.register(authRoutes, { prefix: '/api/auth' });

// Start Fastify server
const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: '0.0.0.0' });
    console.log(`Server is running at http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
