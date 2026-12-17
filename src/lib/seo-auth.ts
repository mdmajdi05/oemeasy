import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

export const SEO_AUDIT_COOKIE_NAME = 'oemeasy_seo_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

export type SeoAuditRole = 'seo-admin';

export interface SeoAuditSession {
  email: string;
  role: SeoAuditRole;
  exp: number;
}

const globalForSecret = globalThis as typeof globalThis & {
  __oemeasySeoSessionSecret?: string;
};

function getSessionSecret(): string {
  const configured = process.env.SEO_AUDIT_SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!globalForSecret.__oemeasySeoSessionSecret) {
    globalForSecret.__oemeasySeoSessionSecret = randomBytes(32).toString('hex');
  }
  return globalForSecret.__oemeasySeoSessionSecret;
}

export function isSeoAuthConfigured(): boolean {
  return Boolean(process.env.SEO_AUDIT_ACCESS_KEY?.trim());
}

export function isAuthorizedSeoEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  if (!normalized || !normalized.includes('@')) return false;

  const allowlistRaw = process.env.SEO_AUDIT_ADMIN_EMAILS?.trim();
  if (allowlistRaw) {
    const allowed = allowlistRaw
      .split(',')
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean);
    return allowed.includes(normalized);
  }

  return normalized.endsWith('@oemeasy.com');
}

function sha256Digest(value: string): Buffer {
  return createHash('sha256').update(value, 'utf8').digest();
}

export function verifySeoPasscode(inputKey: string): boolean {
  const expectedKey = process.env.SEO_AUDIT_ACCESS_KEY?.trim();
  const candidate = inputKey.trim();
  if (!expectedKey || !candidate) return false;

  return timingSafeEqual(sha256Digest(candidate), sha256Digest(expectedKey));
}

function signPayload(encodedPayload: string): string {
  return createHmac('sha256', getSessionSecret())
    .update(encodedPayload, 'utf8')
    .digest('base64url');
}

export function createSignedSeoToken(email: string): string {
  const payload: SeoAuditSession = {
    email: email.trim().toLowerCase(),
    role: 'seo-admin',
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(encodedPayload);
  return `${encodedPayload}.${signature}`;
}

export function verifySignedSeoToken(token: string | undefined): SeoAuditSession | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  if (!encodedPayload || !signature) return null;

  const expectedSig = signPayload(encodedPayload);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<SeoAuditSession>;

    if (
      !decoded.email ||
      decoded.role !== 'seo-admin' ||
      typeof decoded.exp !== 'number' ||
      decoded.exp <= Date.now()
    ) {
      return null;
    }

    if (!isAuthorizedSeoEmail(decoded.email)) {
      return null;
    }

    return {
      email: decoded.email,
      role: decoded.role,
      exp: decoded.exp,
    };
  } catch {
    return null;
  }
}

export async function getAuthorizedSeoSession(): Promise<SeoAuditSession | null> {
  if (!isSeoAuthConfigured()) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get(SEO_AUDIT_COOKIE_NAME)?.value;
  return verifySignedSeoToken(token);
}

export async function setSeoSessionCookie(email: string): Promise<void> {
  const cookieStore = await cookies();
  const token = createSignedSeoToken(email);
  cookieStore.set(SEO_AUDIT_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/seo-details',
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
}

export async function clearSeoSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete({
    name: SEO_AUDIT_COOKIE_NAME,
    path: '/seo-details',
  });
}
