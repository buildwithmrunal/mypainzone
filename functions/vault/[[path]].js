/**
 * Cloudflare Pages Function protecting /vault/* media payloads.
 * Rejects direct browser URL navigation (pasting URL in address bar)
 * and any cross-site / external referer embed requests with 403 Forbidden.
 */
export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const fetchSite = request.headers.get("sec-fetch-site");
  const fetchDest = request.headers.get("sec-fetch-dest");
  const fetchMode = request.headers.get("sec-fetch-mode");
  const referer = request.headers.get("referer");

  // Block direct navigation (user pasting URL into a tab) or cross-site embeds
  if (
    fetchMode === "navigate" ||
    fetchDest === "document" ||
    (fetchSite && fetchSite !== "same-origin")
  ) {
    return new Response("Forbidden: Direct or cross-site media access is disabled.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Vary: "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Referer",
      },
    });
  }

  // Require matching same-origin Referer
  if (!referer) {
    return new Response("Forbidden: Missing same-origin referer.", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Vary: "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Referer",
      },
    });
  }

  try {
    const refUrl = new URL(referer);
    if (refUrl.origin !== url.origin) {
      return new Response("Forbidden: Origin mismatch.", {
        status: 403,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  } catch {
    return new Response("Forbidden", { status: 403 });
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("X-Robots-Tag", "noindex, noimageindex");
  headers.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Referer");
  headers.set("Cache-Control", "private, max-age=300");

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
