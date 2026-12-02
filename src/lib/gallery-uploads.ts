import { list } from "@vercel/blob";
import type { Gallery } from "../data/photo-galleries";

// Photos that visitors add through /upload live in the private Blob store, next to the gallery's
// own files:  <blobPrefix>/uploads/full/<id>.jpg  and  <blobPrefix>/uploads/thumb/<id>.jpg
// The id is a 16-character content hash, so the same photo can never be stored twice.

export const UPLOAD_ID = /^[A-Za-z0-9_-]{16}$/;

export const uploadFullPath = (g: Gallery, id: string) => `${g.blobPrefix}/uploads/full/${id}.jpg`;
export const uploadThumbPath = (g: Gallery, id: string) => `${g.blobPrefix}/uploads/thumb/${id}.jpg`;

export const uploadUrl = (g: Gallery, kind: "full" | "thumb", id: string) => `/photos/file/${g.slug}/u/${kind}/${id}.jpg`;

/** Uploaded photo ids for a gallery, oldest first. Returns [] if the store can't be reached. */
export async function listUploads(g: Gallery): Promise<string[]> {
	if (!g.acceptsUploads) return [];
	try {
		const found: { id: string; at: number }[] = [];
		let cursor: string | undefined;
		for (let page = 0; page < 10; page++) {
			const result = await list({ prefix: `${g.blobPrefix}/uploads/full/`, limit: 1000, cursor });
			for (const blob of result.blobs) {
				const id = /\/([A-Za-z0-9_-]{16})\.jpg$/.exec(blob.pathname)?.[1];
				if (id) found.push({ id, at: new Date(blob.uploadedAt).getTime() });
			}
			if (!result.hasMore) break;
			cursor = result.cursor;
		}
		return found.sort((a, b) => a.at - b.at || a.id.localeCompare(b.id)).map((f) => f.id);
	} catch (error) {
		console.error("[photos] could not list uploads:", error);
		return [];
	}
}
