import type { APIRoute } from "astro";
import { get } from "@vercel/blob";
import { Zip, ZipPassThrough } from "fflate";
import { getGallery, photoNumbers } from "../../../data/photo-galleries";
import { UPLOAD_ID, listUploads, uploadFullPath, uploadThumbPath } from "../../../lib/gallery-uploads";

export const prerender = false;

// The photos live in a private Blob store, so this is the only way to reach the files.
// It sits under /photos, so the password gate in src/middleware.ts protects it.
//   /photos/file/<gallery>/<full|thumb|original>/NN.jpg
//   /photos/file/<gallery>/zip
//   /photos/file/<gallery>/u/<full|thumb>/<id>.jpg   (photos added through /upload)
// Add ?download=1 to get a "save as" download instead of showing the file in the browser.
export const GET: APIRoute = async ({ params, request, url }) => {
	const parts = (params.path ?? "").split("/");
	const gallery = getGallery(parts[0]);
	if (!gallery) return new Response("Not found", { status: 404 });

	// Galleries filled through /upload have no prebuilt zip, so build one on the fly from every uploaded photo.
	if (parts.length === 2 && parts[1] === "zip" && gallery.acceptsUploads && gallery.zipBytes === 0) {
		return zipOfUploads(gallery);
	}

	let blobPath: string;
	let contentType = "image/jpeg";
	let downloadName: string;

	if (parts.length === 2 && parts[1] === "zip") {
		blobPath = `${gallery.blobPrefix}/${gallery.zipName}`;
		contentType = "application/zip";
		downloadName = gallery.zipName;
	} else if (parts.length === 3 && ["full", "thumb", "original"].includes(parts[1])) {
		const n = /^(\d{2})\.jpg$/.exec(parts[2])?.[1];
		if (!n || !photoNumbers(gallery).includes(n)) return new Response("Not found", { status: 404 });
		const name = parts[1] === "original" ? `${gallery.filePrefix}-${n}.jpg` : `${n}.jpg`;
		blobPath = `${gallery.blobPrefix}/${parts[1]}/${name}`;
		downloadName = `${gallery.filePrefix}-${n}.jpg`;
	} else if (parts.length === 4 && parts[1] === "u" && gallery.acceptsUploads && ["full", "thumb"].includes(parts[2])) {
		const id = /^(.+)\.jpg$/.exec(parts[3])?.[1];
		if (!id || !UPLOAD_ID.test(id)) return new Response("Not found", { status: 404 });
		blobPath = parts[2] === "full" ? uploadFullPath(gallery, id) : uploadThumbPath(gallery, id);
		downloadName = `${gallery.filePrefix}-${id}.jpg`;
	} else {
		return new Response("Not found", { status: 404 });
	}

	try {
		const result = await get(blobPath, {
			access: "private",
			ifNoneMatch: request.headers.get("if-none-match") ?? undefined,
		});
		if (!result) return new Response("Not found", { status: 404 });

		const headers: Record<string, string> = {
			"Content-Type": contentType,
			"Cache-Control": "private, max-age=86400",
			"X-Content-Type-Options": "nosniff",
			"X-Robots-Tag": "noindex, nofollow",
			ETag: result.blob.etag,
		};
		if (url.searchParams.has("download")) headers["Content-Disposition"] = `attachment; filename="${downloadName}"`;
		if (result.statusCode === 304) return new Response(null, { status: 304, headers });
		if (typeof result.blob.size === "number") headers["Content-Length"] = String(result.blob.size);
		return new Response(result.stream, { headers });
	} catch (error) {
		console.error("[photos] could not read file:", error);
		return new Response("Not found", { status: 404 });
	}
};

// Streams a zip of every uploaded photo, one photo at a time, so memory stays small.
// JPEGs are already compressed, so the files are stored rather than deflated.
async function zipOfUploads(gallery: NonNullable<ReturnType<typeof getGallery>>) {
	const ids = await listUploads(gallery);
	if (ids.length === 0) return new Response("No photos yet", { status: 404 });

	const zip = new Zip();
	let controllerRef: ReadableStreamDefaultController<Uint8Array>;
	zip.ondata = (err, chunk, final) => {
		if (err) controllerRef.error(err);
		else {
			controllerRef.enqueue(chunk);
			if (final) controllerRef.close();
		}
	};

	let next = 0;
	const width = Math.max(3, String(ids.length).length);
	const stream = new ReadableStream<Uint8Array>({
		start(controller) {
			controllerRef = controller;
		},
		async pull() {
			if (next >= ids.length) return;
			const id = ids[next];
			const name = `${gallery.filePrefix}-${String(next + 1).padStart(width, "0")}.jpg`;
			next += 1;
			try {
				const result = await get(uploadFullPath(gallery, id), { access: "private" });
				if (result && result.statusCode === 200) {
					const file = new ZipPassThrough(name);
					zip.add(file);
					file.push(new Uint8Array(await new Response(result.stream).arrayBuffer()), true);
				}
			} catch (error) {
				console.error("[photos] could not add photo to zip:", error);
			}
			if (next >= ids.length) zip.end();
		},
	});

	return new Response(stream, {
		headers: {
			"Content-Type": "application/zip",
			"Content-Disposition": `attachment; filename="${gallery.zipName}"`,
			"Cache-Control": "private, no-store",
			"X-Content-Type-Options": "nosniff",
			"X-Robots-Tag": "noindex, nofollow",
		},
	});
}
