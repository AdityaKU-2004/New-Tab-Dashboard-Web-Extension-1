/**
 * Validates that a URL uses an explicit safe web protocol (`http:` or `https:`).
 * Returns the normalized URL string, or `undefined` if the input is empty or uses
 * an unsafe scheme such as `javascript:`, `data:`, or `vbscript:`.
 */
export function sanitizeHttpUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

/**
 * Normalizes user-entered URLs (automatically prepending `https://` when no scheme
 * is present) and validates that the resulting URL uses `http:` or `https:`.
 */
export function normalizeUserHttpUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  const hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;
  return sanitizeHttpUrl(candidate);
}

/**
 * Validates media/image URLs for `<img>` / `<video>` sources, permitting safe web URLs,
 * local relative asset paths, and uploaded `data:image/` or `data:video/` URIs.
 */
export function sanitizeMediaUrl(rawUrl?: string | null): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  if (trimmed.startsWith('./') || trimmed.startsWith('assets/') || trimmed.startsWith('/assets/')) {
    return trimmed;
  }

  if (/^data:(image|video)\/[a-zA-Z0-9.+-]+;base64,/i.test(trimmed)) {
    return trimmed;
  }

  return sanitizeHttpUrl(trimmed);
}
