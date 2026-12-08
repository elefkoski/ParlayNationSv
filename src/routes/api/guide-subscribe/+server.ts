// POST /api/guide-subscribe
//
// Adds a signed-in member to the MailerLite Member Guide group.
// The member download button in the sidebar (Htpc) fires this in
// the background when clicked: the login already proved the email
// is theirs, so the click itself is the opt-in. No double opt-in,
// and this endpoint never blocks or delays the PDF download; the
// client ignores the result either way.
//
// The caller proves who they are with a Firebase ID token in the
// Authorization header. The token is verified by hand against
// Google's securetoken JWKS (RS256 signature, expiry, issuer and
// audience) so the site needs no Firebase Admin SDK and no extra
// dependency, and the MailerLite API key never leaves the server.
//
// Environment:
//   ML_API_KEY          MailerLite API token (required; without
//                       it this endpoint answers 503 and the site
//                       behaves exactly as before).
//   ML_MEMBER_GROUP_ID  Member Guide group ID (optional; defaults
//                       to the group created Dec 5, 2026).
//   VITE_FIREBASE_PROJECT_ID  Same project ID the client config
//                       uses, needed to check token iss/aud.

import { json } from '@sveltejs/kit';
import { createPublicKey, verify as cryptoVerify } from 'node:crypto';

const JWKS_URL =
	'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const MAILERLITE_SUBSCRIBERS_URL = 'https://connect.mailerlite.com/api/subscribers';
const DEFAULT_MEMBER_GROUP_ID = '206013684493845579';
const JWKS_CACHE_MS = 60 * 60 * 1000;

interface Jwk {
	kid?: string;
	[key: string]: unknown;
}

let jwksCache: { keys: Jwk[]; fetchedAt: number } | null = null;

async function fetchJwks(): Promise<Jwk[]> {
	const res = await fetch(JWKS_URL);
	if (!res.ok) throw new Error('JWKS fetch failed: ' + res.status);
	const data = (await res.json()) as { keys?: Jwk[] };
	return data.keys ?? [];
}

async function getJwk(kid: string): Promise<Jwk | null> {
	if (!jwksCache || Date.now() - jwksCache.fetchedAt > JWKS_CACHE_MS) {
		jwksCache = { keys: await fetchJwks(), fetchedAt: Date.now() };
	}
	let match = jwksCache.keys.find((k) => k.kid === kid) ?? null;
	if (!match) {
		// Keys rotate; one fresh fetch before giving up.
		jwksCache = { keys: await fetchJwks(), fetchedAt: Date.now() };
		match = jwksCache.keys.find((k) => k.kid === kid) ?? null;
	}
	return match;
}

function base64UrlJson(part: string): Record<string, unknown> {
	return JSON.parse(Buffer.from(part, 'base64url').toString('utf8')) as Record<string, unknown>;
}

// Returns the verified token claims, or null when anything about
// the token does not check out.
async function verifyFirebaseToken(
	token: string,
	projectId: string
): Promise<Record<string, unknown> | null> {
	const parts = token.split('.');
	if (parts.length !== 3) return null;
	const [headerPart, payloadPart, signaturePart] = parts;

	let header: Record<string, unknown>;
	let payload: Record<string, unknown>;
	try {
		header = base64UrlJson(headerPart);
		payload = base64UrlJson(payloadPart);
	} catch {
		return null;
	}

	if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null;

	const jwk = await getJwk(header.kid);
	if (!jwk) return null;

	let signatureOk = false;
	try {
		const publicKey = createPublicKey({ key: jwk, format: 'jwk' });
		signatureOk = cryptoVerify(
			'RSA-SHA256',
			Buffer.from(headerPart + '.' + payloadPart),
			publicKey,
			Buffer.from(signaturePart, 'base64url')
		);
	} catch {
		return null;
	}
	if (!signatureOk) return null;

	const nowSeconds = Math.floor(Date.now() / 1000);
	if (typeof payload.exp !== 'number' || payload.exp <= nowSeconds) return null;
	if (payload.iss !== 'https://securetoken.google.com/' + projectId) return null;
	if (payload.aud !== projectId) return null;

	return payload;
}

export async function POST({ request }: { request: Request }) {
	const apiKey = process.env.ML_API_KEY;
	const projectId = process.env.VITE_FIREBASE_PROJECT_ID;
	if (!apiKey || !projectId) {
		return json({ ok: false, reason: 'not_configured' }, { status: 503 });
	}

	const authHeader = request.headers.get('authorization') ?? '';
	const token = authHeader.startsWith('Bearer ') ? authHeader.slice('Bearer '.length) : '';
	if (!token) {
		return json({ ok: false, reason: 'unauthorized' }, { status: 401 });
	}

	let claims: Record<string, unknown> | null = null;
	try {
		claims = await verifyFirebaseToken(token, projectId);
	} catch {
		claims = null;
	}
	if (!claims) {
		return json({ ok: false, reason: 'unauthorized' }, { status: 401 });
	}

	const email = typeof claims.email === 'string' ? claims.email : '';
	if (!email) {
		return json({ ok: false, reason: 'no_email' }, { status: 403 });
	}
	if (claims.email_verified !== true) {
		return json({ ok: false, reason: 'email_unverified' }, { status: 403 });
	}

	const groupId = process.env.ML_MEMBER_GROUP_ID || DEFAULT_MEMBER_GROUP_ID;
	try {
		const res = await fetch(MAILERLITE_SUBSCRIBERS_URL, {
			method: 'POST',
			headers: {
				Authorization: 'Bearer ' + apiKey,
				'Content-Type': 'application/json',
				Accept: 'application/json'
			},
			body: JSON.stringify({ email: email, groups: [groupId], status: 'active' })
		});
		if (res.status === 200 || res.status === 201) {
			return json({ ok: true });
		}
		console.error('guide-subscribe: MailerLite answered status', res.status);
		return json({ ok: false, reason: 'mailerlite_error' }, { status: 502 });
	} catch (err) {
		console.error('guide-subscribe: MailerLite request failed', err);
		return json({ ok: false, reason: 'mailerlite_error' }, { status: 502 });
	}
}
