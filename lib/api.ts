const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

type ShortenResponse = {
  shortCode?: unknown;
  code?: unknown;
  shortUrl?: unknown;
  shortenedUrl?: unknown;
  url?: unknown;
};

function getCode(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;

  const candidate = value.trim();
  try {
    const url = new URL(candidate, "https://go.akarshmi.dev");
    const lastSegment = url.pathname.split("/").filter(Boolean).at(-1);
    if (lastSegment) return decodeURIComponent(lastSegment);
  } catch {
    return candidate;
  }

  return null;
}

function readCode(payload: unknown): string | null {
  if (typeof payload !== "object" || payload === null) return null;

  const result = payload as ShortenResponse;
  return (
    getCode(result.shortCode) ??
    getCode(result.code) ??
    getCode(result.shortUrl) ??
    getCode(result.shortenedUrl) ??
    getCode(result.url)
  );
}

export async function shortenUrl(longUrl: string): Promise<string> {
  const baseUrl = API_BASE_URL?.replace(/\/+$/, "");
  if (!baseUrl) throw new Error("couldn't connect to the server");

  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/shortener`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ longUrl }),
    });
  } catch {
    throw new Error("couldn't connect to the server");
  }

  if (!response.ok) throw new Error("couldn't shorten that link");

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("couldn't shorten that link");
  }

  const code = readCode(payload);
  if (!code) throw new Error("couldn't shorten that link");
  return code;
}
