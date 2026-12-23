/**
 * Login for the Trail Life client preview at /clients/trail-life.
 *
 * The username, password and signing secret come only from the environment variables
 * TL_PREVIEW_USER, TL_PREVIEW_PASS and TL_PREVIEW_SECRET (this repo is public). If any is missing,
 * nobody gets in. Uses Web Crypto (crypto.subtle) so it runs on Node and Edge alike.
 */

export const TL_BASE = "/clients/trail-life";
export const TL_LOGIN = `${TL_BASE}/login`;
export const TL_LOGOUT = `${TL_BASE}/logout`;
export const TL_COOKIE = "tl_preview";
export const TL_SESSION_SECONDS = 7 * 24 * 60 * 60;

/** Sent with every response under /clients/trail-life, the login page included. */
export const TL_HEADERS = {
	"X-Robots-Tag": "noindex, nofollow, noarchive",
	"Cache-Control": "private, no-store",
};

export const inTrailLife = (path: string) => path === TL_BASE || path.startsWith(`${TL_BASE}/`);

type Config = { user: string; pass: string; secret: string };

/** Read at request time, never at build time. Null when anything is missing, which locks everyone out. */
export function tlConfig(): Config | null {
	const user = process.env.TL_PREVIEW_USER;
	const pass = process.env.TL_PREVIEW_PASS;
	const secret = process.env.TL_PREVIEW_SECRET;
	return user && pass && secret ? { user, pass, secret } : null;
}

const encoder = new TextEncoder();

function toBase64Url(bytes: ArrayBuffer) {
	let binary = "";
	for (const b of new Uint8Array(bytes)) binary += String.fromCharCode(b);
	return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(secret: string, message: string) {
	const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
	return toBase64Url(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

/** Compares two strings without the time taken depending on where they differ (both are hashed to equal length first). */
async function sameText(a: string, b: string) {
	const [x, y] = await Promise.all([crypto.subtle.digest("SHA-256", encoder.encode(a)), crypto.subtle.digest("SHA-256", encoder.encode(b))]);
	const p = new Uint8Array(x);
	const q = new Uint8Array(y);
	let diff = 0;
	for (let i = 0; i < p.length; i++) diff |= p[i] ^ q[i];
	return diff === 0;
}

/** Username: trimmed, any case. Password: exact. Both are always checked. */
export async function checkCredentials(config: Config, user: string, pass: string) {
	const [userOk, passOk] = await Promise.all([sameText(user.trim().toLowerCase(), config.user.trim().toLowerCase()), sameText(pass, config.pass)]);
	return userOk && passOk;
}

/** Cookie value: "<expiry epoch seconds>.<HMAC-SHA256 of the expiry, base64url>". */
export async function sessionCookie(config: Config, now = Date.now()) {
	const expires = String(Math.floor(now / 1000) + TL_SESSION_SECONDS);
	const value = `${expires}.${await hmac(config.secret, expires)}`;
	return `${TL_COOKIE}=${value}; HttpOnly; Secure; SameSite=Lax; Path=${TL_BASE}; Max-Age=${TL_SESSION_SECONDS}`;
}

export const clearedCookie = `${TL_COOKIE}=; HttpOnly; Secure; SameSite=Lax; Path=${TL_BASE}; Max-Age=0`;

export async function hasValidSession(cookieHeader: string | null, config: Config | null, now = Date.now()) {
	if (!config || !cookieHeader) return false;
	const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${TL_COOKIE}=([^;]+)`));
	const [expires, signature, extra] = (match?.[1] ?? "").split(".");
	if (!expires || !signature || extra !== undefined || !/^\d{1,12}$/.test(expires)) return false;
	if (Number(expires) * 1000 <= now) return false;
	return sameText(signature, await hmac(config.secret, expires));
}

/** Where to go after signing in: only somewhere inside the preview, never another site. */
export function safeNext(value: unknown) {
	if (typeof value !== "string" || value.includes("//") || value.includes("\\")) return TL_BASE;
	if (value !== TL_BASE && !value.startsWith(`${TL_BASE}/`) && !value.startsWith(`${TL_BASE}?`)) return TL_BASE;
	if (value.startsWith(TL_LOGIN) || value.startsWith(TL_LOGOUT)) return TL_BASE;
	return value;
}
