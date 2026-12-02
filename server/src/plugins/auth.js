import cookie from '@fastify/cookie';
import jwt from '@fastify/jwt';
import { prisma } from '../lib/prisma.js';

export const AUTH_COOKIE_NAME = 'samaagum_token';

// Cookie flags shared when setting and clearing the auth cookie
export const AUTH_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: 60 * 60 * 24 * 7, // 7 days in seconds
};

// Public/safe user fields (never select passwordHash)
export const SAFE_USER_SELECT = {
  id: true,
  email: true,
  name: true,
  role: true,
  status: true,
  bio: true,
  avatarUrl: true,
  createdAt: true,
};

/**
 * Clears the auth cookie using matching path/httpOnly/sameSite/secure flags.
 */
export function clearAuthCookie(reply) {
  const { maxAge: _maxAge, ...clearOptions } = AUTH_COOKIE_OPTIONS;
  reply.clearCookie(AUTH_COOKIE_NAME, clearOptions);
}

/**
 * Registers cookie + JWT auth and decorates Fastify with:
 * - fastify.authenticate: verifies the httpOnly JWT cookie, loads the fresh user
 *   from PostgreSQL, and rejects SUSPENDED accounts immediately.
 * - fastify.requireRole(...roles): checks request.user.role against allowed roles.
 */
export async function registerAuth(fastify, { jwtSecret }) {
  await fastify.register(cookie);

  await fastify.register(jwt, {
    secret: jwtSecret,
    cookie: {
      cookieName: AUTH_COOKIE_NAME,
      signed: false, // JWT itself is already signed
    },
    sign: {
      expiresIn: '7d',
    },
    verify: {
      onlyCookie: true,
    },
  });

  fastify.decorate('authenticate', async function authenticate(request, reply) {
    let payload;
    try {
      payload = await request.jwtVerify({ onlyCookie: true });
    } catch {
      return reply.code(401).send({ error: 'Authentication required' });
    }

    if (!payload || typeof payload.sub !== 'string') {
      return reply.code(401).send({ error: 'Invalid authentication token' });
    }

    // Always load the user from the database so suspensions and role updates apply immediately
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: SAFE_USER_SELECT,
    });

    if (!user) {
      return reply.code(401).send({ error: 'Authentication required' });
    }

    if (user.status === 'SUSPENDED') {
      clearAuthCookie(reply);
      return reply.code(403).send({ error: 'Account is suspended' });
    }

    request.user = user;
  });

  fastify.decorate('requireRole', function requireRole(...allowedRoles) {
    return async function checkRole(request, reply) {
      if (!request.user) {
        return reply.code(401).send({ error: 'Authentication required' });
      }

      if (!allowedRoles.includes(request.user.role)) {
        return reply.code(403).send({ error: 'Insufficient permissions' });
      }
    };
  });
}
