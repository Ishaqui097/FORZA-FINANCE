import crypto from 'node:crypto';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'forza_admin_session';

const ROLE_PERMISSIONS = {
  SUPER_ADMIN: [
    'ENQUIRIES_READ',
    'ENQUIRIES_MANAGE',
    'SERVICES_MANAGE',
    'INDUSTRIES_MANAGE',
    'INSIGHTS_MANAGE',
    'MEDIA_MANAGE',
    'SEO_MANAGE',
    'SETTINGS_MANAGE',
    'USERS_MANAGE',
  ],
  ADVISOR: ['ENQUIRIES_READ', 'ENQUIRIES_MANAGE'],
  CONTENT_EDITOR: [
    'SERVICES_MANAGE',
    'INDUSTRIES_MANAGE',
    'INSIGHTS_MANAGE',
    'MEDIA_MANAGE',
    'SEO_MANAGE',
  ],
};

function getAuthSecret() {
  return process.env.AUTH_SECRET || 'forza-dev-auth-secret-change-in-production';
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, originalHex] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

export function signSessionToken(payload) {
  const data = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 24, // 24 hours
  };
  const encoded = Buffer.from(JSON.stringify(data)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getPermissionsForRole(role) {
  return ROLE_PERMISSIONS[role] || [];
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  const session = verifySessionToken(token);
  if (!session) return null;
  return {
    ...session,
    permissions: getPermissionsForRole(session.role),
  };
}

export async function requireAdminPermission(permission) {
  const session = await getAdminSession();
  if (!session) {
    return { error: 'Unauthorized', status: 401, session: null };
  }
  if (permission && !session.permissions.includes(permission)) {
    return { error: 'Forbidden', status: 403, session: null };
  }
  return { error: null, status: 200, session };
}
