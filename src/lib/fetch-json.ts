/**
 * The Quran and Hadith texts do not change, so responses are cached for a year.
 * Next does not cache fetch by default, so this has to be explicit.
 */
const FOREVER = { next: { revalidate: 31536000 } } as const;

const RETRY_STATUSES = new Set([429, 500, 502, 503, 504]);

/**
 * Fetches JSON, retrying briefly on rate limiting.
 *
 * The upstream APIs are free and do throttle under load, so a transient 429
 * should not surface as a broken page. Backoff is short and bounded, since a
 * reader is waiting.
 */
export async function fetchJson<T>(url: string, attempt = 0): Promise<T> {
  const res = await fetch(url, FOREVER);

  if (!res.ok) {
    if (RETRY_STATUSES.has(res.status) && attempt < 3) {
      await new Promise((resolve) => setTimeout(resolve, 400 * 2 ** attempt));
      return fetchJson<T>(url, attempt + 1);
    }
    throw new Error(`Request failed with ${res.status}: ${url}`);
  }

  return (await res.json()) as T;
}
