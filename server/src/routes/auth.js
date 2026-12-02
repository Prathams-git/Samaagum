import argon2 from 'argon2';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import {
  AUTH_COOKIE_NAME,
  AUTH_COOKIE_OPTIONS,
  SAFE_USER_SELECT,
  clearAuthCookie,
} from '../plugins/auth.js';

// Pre-computed at startup so missing-email logins run argon2.verify with identical parameters/timing
const DUMMY_PASSWORD_HASH = await argon2.hash('samaagum_dummy_timing_protection_value');

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email('Please enter a valid email address')
  .max(255, 'Email is too long');

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be at most 100 characters'),
  email: emailSchema,
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password must be at most 128 characters'),
});

const loginSchema = z.object({
  email: emailSchema,
  // Allow 1-128 chars on login so seeded demo accounts (e.g. demo123) can still sign in
  password: z
    .string()
    .min(1, 'Password is required')
    .max(128, 'Password must be at most 128 characters'),
});

/**
 * Validates request.body with a Zod schema and sends a clear 400 error if invalid.
 */
function parseBody(schema, body, reply) {
  const result = schema.safeParse(body ?? {});
  if (!result.success) {
    const firstMessage = result.error.issues[0]?.message || 'Invalid request body';
    reply.code(400).send({
      error: firstMessage,
      details: result.error.flatten().fieldErrors,
    });
    return null;
  }
  return result.data;
}

/**
 * Signs a minimal JWT containing only the user ID and stores it in an httpOnly cookie.
 */
function setSessionCookie(fastify, reply, userId) {
  const token = fastify.jwt.sign({ sub: userId });
  reply.setCookie(AUTH_COOKIE_NAME, token, AUTH_COOKIE_OPTIONS);
}

/**
 * Extracts and normalizes the email from request.body for rate-limit keys.
 */
function getNormalizedEmail(request) {
  const rawEmail = typeof request.body?.email === 'string' ? request.body.email : '';
  return rawEmail.trim().toLowerCase();
}

export async function authRoutes(fastify) {
  // Second login limit keyed ONLY by lowercased email (10 failed attempts per 15 minutes)
  const emailLoginRateLimit = fastify.createRateLimit({
    max: 10,
    timeWindow: '15 minutes',
    keyGenerator: (request) => getNormalizedEmail(request),
  });
  // POST /api/auth/register — creates a MEMBER account only
  fastify.post('/register', async (request, reply) => {
    const data = parseBody(registerSchema, request.body, reply);
    if (!data) return;

    const existing = await prisma.user.findUnique({
      where: { email: data.email },
      select: { id: true },
    });

    if (existing) {
      return reply.code(409).send({ error: 'An account with this email already exists' });
    }

    const passwordHash = await argon2.hash(data.password);

    try {
      const user = await prisma.user.create({
        data: {
          name: data.name,
          email: data.email,
          passwordHash,
          role: 'MEMBER', // Registration always creates MEMBER
        },
        select: SAFE_USER_SELECT,
      });

      setSessionCookie(fastify, reply, user.id);
      return reply.code(201).send({ user });
    } catch (err) {
      if (err?.code === 'P2002') {
        return reply.code(409).send({ error: 'An account with this email already exists' });
      }
      throw err;
    }
  });

  // POST /api/auth/login — rate-limited by IP + lowercased email, plus email-only failed attempts
  fastify.post(
    '/login',
    {
      config: {
        rateLimit: {
          hook: 'preHandler',
          max: 5,
          timeWindow: '15 minutes',
          keyGenerator: (request) => `${request.ip}:${getNormalizedEmail(request)}`,
          errorResponseBuilder: (_request, context) => {
            const err = new Error(`Too many login attempts. Please try again in ${context.after}.`);
            err.statusCode = context.statusCode;
            return err;
          },
        },
      },
    },
    async (request, reply) => {
      const data = parseBody(loginSchema, request.body, reply);
      if (!data) return;

      // Consume an email-only slot before DB/argon2 work; refund below if login succeeds
      const emailLimit = await emailLoginRateLimit(request);
      if (emailLimit.isExceeded) {
        reply.header('retry-after', emailLimit.ttlInSeconds);
        return reply.code(429).send({
          error: `Too many failed login attempts for this account. Please try again in ${emailLimit.ttlInSeconds}s.`,
        });
      }

      const user = await prisma.user.findUnique({
        where: { email: data.email },
        select: {
          ...SAFE_USER_SELECT,
          passwordHash: true,
        },
      });

      // Always verify with argon2 (against dummy hash if missing) to prevent timing leaks
      const hashToVerify = user ? user.passwordHash : DUMMY_PASSWORD_HASH;
      const isPasswordValid = await argon2.verify(hashToVerify, data.password);

      if (!user || !isPasswordValid) {
        return reply.code(401).send({ error: 'Invalid email or password' });
      }

      if (user.status === 'SUSPENDED') {
        return reply.code(403).send({ error: 'Account is suspended' });
      }

      await emailLoginRateLimit(request, { refund: true });

      const { passwordHash: _passwordHash, ...safeUser } = user;
      setSessionCookie(fastify, reply, safeUser.id);
      return reply.code(200).send({ user: safeUser });
    }
  );

  // POST /api/auth/logout — clears the auth cookie
  fastify.post('/logout', async (_request, reply) => {
    clearAuthCookie(reply);
    return reply.code(200).send({ ok: true });
  });

  // GET /api/auth/me — returns the fresh user record from PostgreSQL
  fastify.get(
    '/me',
    { preHandler: [fastify.authenticate] },
    async (request) => {
      return { user: request.user };
    }
  );
}
