import type { APIRoute } from "astro";
import { TL_HEADERS, TL_LOGIN, clearedCookie } from "../../../lib/trail-life-auth";

export const prerender = false;

/** Signs this browser out of the Trail Life preview. Not linked from the Trail Life pages. */
export const GET: APIRoute = () =>
	new Response(null, { status: 303, headers: { ...TL_HEADERS, Location: TL_LOGIN, "Set-Cookie": clearedCookie } });
