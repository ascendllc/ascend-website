import type { APIRoute } from "astro";
import { createHash } from "node:crypto";
import { put, BlobError } from "@vercel/blob";
import { checkBotId } from "botid/server";
import sharp from "sharp";
import { galleries } from "../../../data/photo-galleries";
import { listUploads, uploadFullPath, uploadThumbPath } from "../../../lib/gallery-uploads";

export const prerender = false;

// Public upload endpoint behind the /upload page. Photos go into the PRIVATE Blob store, inside
// the gallery the visitor picked, and show up on that gallery page (which is password protected).

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel rejects request bodies over ~4.5MB
const MAX_INPUT_PIXELS = 80_000_000;
const FULL_EDGE = 2000;
const THUMB_EDGE = 480;

const IP_LIMIT = 100; // photos per IP per window
const IP_WINDOW_MS = 10 * 60_000;
const GALLERY_CAP = 600; // hard backstop on photos stored per gallery

const ipHits = new Map<string, { count: number; windowStart: number }>();
const countCache = new Map<string, { count: number; at: number }>();

function json(body: Record<string, unknown>, status = 200) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
	});
}

function ipLimited(ip: string) {
	const now = Date.now();
	const entry = ipHits.get(ip);
	if (!entry || now - entry.windowStart > IP_WINDOW_MS) {
		ipHits.set(ip, { count: 1, windowStart: now });
		return false;
	}
	entry.count += 1;
	return entry.count > IP_LIMIT;
}

// Only real raster photos get through; SVG, HTML, scripts, etc. fail here.
function looksLikeImage(buf: Buffer) {
	const jpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
	const png = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
	const webp = buf.subarray(0, 4).toString("ascii") === "RIFF" && buf.subarray(8, 12).toString("ascii") === "WEBP";
	return jpeg || png || webp;
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
	const verification = await checkBotId();
	if (verification.isBot) {
		return json({ error: "Access denied." }, 403);
	}

	let ip = "unknown";
	try {
		ip = clientAddress ?? "unknown";
	} catch {
		// clientAddress can be unavailable in some runtimes.
	}
	if (ipLimited(ip)) {
		return json({ error: "You're uploading a lot of photos. Please wait a few minutes and try again." }, 429);
	}

	const declaredLength = Number(request.headers.get("content-length") ?? 0);
	if (declaredLength > MAX_UPLOAD_BYTES + 64 * 1024) {
		return json({ error: "That photo is too large." }, 413);
	}

	let form: FormData;
	try {
		form = await request.formData();
	} catch {
		return json({ error: "Invalid upload." }, 400);
	}

	// Hidden field real people never fill in; bots that auto-fill every input do.
	if (String(form.get("website") ?? "") !== "") {
		return json({ error: "Access denied." }, 403);
	}
	if (form.get("consent") !== "yes") {
		return json({ error: "Please confirm you have the rights to the photos you're uploading." }, 400);
	}

	// The gallery must be one of the galleries that accepts uploads; anything else is rejected.
	const gallerySlug = String(form.get("gallery") ?? "");
	const gallery = galleries.find((g) => g.acceptsUploads && g.slug === gallerySlug);
	if (!gallery) {
		return json({ error: "Please choose which gallery these photos belong to." }, 400);
	}

	const file = form.get("photo");
	if (!(file instanceof File) || file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
		return json({ error: "That photo is missing or too large." }, 400);
	}

	const input = Buffer.from(await file.arrayBuffer());
	if (!looksLikeImage(input)) {
		return json({ error: "That file isn't a supported photo (use JPG, PNG, or WebP)." }, 415);
	}

	let full: Buffer;
	let thumb: Buffer;
	try {
		const image = sharp(input, { limitInputPixels: MAX_INPUT_PIXELS, failOn: "error" }).rotate();
		full = await image
			.clone()
			.resize({ width: FULL_EDGE, height: FULL_EDGE, fit: "inside", withoutEnlargement: true })
			.jpeg({ quality: 82, mozjpeg: true })
			.toBuffer();
		thumb = await image
			.clone()
			.resize({ width: THUMB_EDGE, height: THUMB_EDGE, fit: "inside", withoutEnlargement: true })
			.jpeg({ quality: 75, mozjpeg: true })
			.toBuffer();
	} catch {
		return json({ error: "We couldn't read that photo. Try a different file." }, 415);
	}

	const cached = countCache.get(gallery.slug);
	let stored: number;
	if (cached && Date.now() - cached.at < 30_000) {
		stored = cached.count;
	} else {
		stored = (await listUploads(gallery)).length;
		countCache.set(gallery.slug, { count: stored, at: Date.now() });
	}
	if (stored >= GALLERY_CAP) {
		return json({ error: "This gallery has reached its photo limit." }, 503);
	}

	const id = createHash("sha256").update(full).digest("base64url").slice(0, 16);

	try {
		await put(uploadThumbPath(gallery, id), thumb, {
			access: "private",
			contentType: "image/jpeg",
			addRandomSuffix: false,
			allowOverwrite: true,
		});
		await put(uploadFullPath(gallery, id), full, {
			access: "private",
			contentType: "image/jpeg",
			addRandomSuffix: false,
			allowOverwrite: false,
		});
	} catch (error) {
		// The identical photo was already uploaded to this gallery: treat as success.
		if (error instanceof BlobError && /already exists/i.test(error.message)) {
			return json({ ok: true, duplicate: true });
		}
		console.error("[photos] upload failed:", error);
		return json({ error: "Something went wrong saving that photo. Please try again." }, 500);
	}

	const entry = countCache.get(gallery.slug);
	if (entry) entry.count += 1;

	return json({ ok: true });
};
