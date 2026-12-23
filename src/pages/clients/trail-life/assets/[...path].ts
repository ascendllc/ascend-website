import type { APIRoute } from "astro";
import { open, stat } from "node:fs/promises";
import path from "node:path";

export const prerender = false;

/**
 * Serves the Trail Life preview's files (photos, fonts, videos, tl.css, tl.js) from private/trail-life/assets.
 * They live outside public/ on purpose: Vercel serves public/ files directly, before the login in
 * src/middleware.ts runs, so these go through this route instead and the login covers them.
 * astro.config.mjs ships the folder with the function (includeFiles).
 */
const ROOT = path.join(process.cwd(), "private", "trail-life", "assets");

const TYPES: Record<string, string> = {
	".jpg": "image/jpeg",
	".png": "image/png",
	".woff2": "font/woff2",
	".mp4": "video/mp4",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
};

// A Vercel Function response is capped at about 4.5 MB, so large files (the videos) go out in parts.
// Video players ask for byte ranges anyway, which also makes seeking work.
const MAX_PART = 4 * 1024 * 1024;

const notFound = () => new Response(null, { status: 404 });

export const GET: APIRoute = async ({ params, request }) => {
	const rel = params.path ?? "";
	const type = TYPES[path.extname(rel).toLowerCase()];
	const file = path.resolve(ROOT, rel);
	if (!type || !file.startsWith(ROOT + path.sep) || rel.split("/").some((p) => p.startsWith("."))) return notFound();

	let size: number;
	try {
		const info = await stat(file);
		if (!info.isFile()) return notFound();
		size = info.size;
	} catch {
		return notFound();
	}

	let start = 0;
	let end = size - 1;
	const range = request.headers.get("range");
	const partial = !!range || size > MAX_PART;
	if (range) {
		const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
		if (!m || (!m[1] && !m[2])) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
		if (m[1]) {
			start = Number(m[1]);
			if (m[2]) end = Math.min(Number(m[2]), size - 1);
		} else {
			start = Math.max(0, size - Number(m[2]));
		}
		if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
	}
	if (partial) end = Math.min(end, start + MAX_PART - 1);

	const length = end - start + 1;
	const handle = await open(file, "r");
	const body = Buffer.alloc(length);
	try {
		await handle.read(body, 0, length, start);
	} finally {
		await handle.close();
	}
	const headers: Record<string, string> = { "Content-Type": type, "Content-Length": String(length), "Accept-Ranges": "bytes" };
	if (partial) headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
	return new Response(body, { status: partial ? 206 : 200, headers });
};
