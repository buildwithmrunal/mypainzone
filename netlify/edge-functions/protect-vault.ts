export default async (request: Request, context: { next: () => Promise<Response> }) => {
  const url = new URL(request.url);
  const fetchSite = request.headers.get("sec-fetch-site");
  const fetchDest = request.headers.get("sec-fetch-dest");
  const fetchMode = request.headers.get("sec-fetch-mode");
  const referer = request.headers.get("referer");

  if (
    fetchMode === "navigate" ||
    fetchDest === "document" ||
    (fetchSite && fetchSite !== "same-origin")
  ) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    if (!referer || new URL(referer).origin !== url.origin) {
      return new Response("Forbidden", { status: 403 });
    }
  } catch {
    return new Response("Forbidden", { status: 403 });
  }

  const res = await context.next();
  res.headers.set("Cross-Origin-Resource-Policy", "same-origin");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Vary", "Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site, Referer");
  res.headers.set("X-Robots-Tag", "noindex, noimageindex");
  return res;
};
