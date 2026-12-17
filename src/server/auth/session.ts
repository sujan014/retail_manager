import '@tanstack/react-start/server-only';
import {
  getCookie,
  setCookie,
  deleteCookie,
} from '@tanstack/react-start/server';
import { createHash, randomBytes } from 'node:crypto';
import {
  createSessionRecord,
  deleteSessionRecord,
  findSessionByToken,
} from './auth.service';
import { prisma } from '#/db';

const COOKIE_NAME = 'app_session';

const hashToken = (token: string) =>
  createHash('sha256').update(token).digest('hex');

export async function createSession(userId: number) {
  const token = randomBytes(32).toString('hex');

  const tokenHash = hashToken(token);

  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  // Insert your Prisma Session table.
  await createSessionRecord({ userId, tokenHash, expiresAt });
  setCookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt,
  });
}

export async function getSession() {
  const token = getCookie(COOKIE_NAME);

  if (!token) return null;

  const tokenHash = hashToken(token);

  // Find the session by tokenHash in PostgreSQL.
  const session = await findSessionByToken(tokenHash);

  if (!session || session.expiresAt < new Date()) {
    return null;
  }

  return session;
}

export async function destroySession() {
  const token = getCookie(COOKIE_NAME);

  if (token) {
    await deleteSessionRecord(hashToken(token));
  }

  deleteCookie(COOKIE_NAME, {
    path: '/',
  });
}

// createSessionRecord, findSessionByToken, and deleteSessionRecord are database repository functions you'll implement using your existing Prisma 8 database client.
// The cookie is intentionally inaccessible to JavaScript.

export async function getSessionFromRequest(request: Request) {
  // 1. Get cookies from incoming request
  const cookieHeader = request.headers.get('cookie');
  console.log('cookie:', cookieHeader);
  if (!cookieHeader) {
    return null;
  }

  // 2. Extract session token
  const cookies = cookieHeader.split(';');
  const sessionCookie = cookies.find((cookie) =>
    cookie.trim().startsWith(`${COOKIE_NAME}`),
  );
  if (!sessionCookie) {
    return null;
  }

  const token = sessionCookie.trim().slice(COOKIE_NAME.length + 1);

  if (!token) {
    return null;
  }

  // 3. Hash the raw token
  const tokenHash = hashToken(token);

  // 4. Find session in PostgreSQL
  const session = await prisma.session.findUnique({
    where: {
      tokenHash,
    },
    include: {
      user: true,
    },
  });

  // 5. Check whether session exists
  if (!session) {
    return null;
  }

  // 6. Check expiration
  if (session.expiresAt <= new Date()) {
    return null;
  }

  // 7. Return session and user
  return session;
}
