/**
 * Security utilities for static portfolio rendering.
 * Ensures external and user-configured links only use safe protocols.
 */

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

/**
 * Validates that a link href uses a safe protocol or relative/anchor path.
 * Blocks dangerous schemes such as javascript:, data:, or vbscript:.
 */
export function isSafeHref(href: string | undefined | null): boolean {
  if (!href || typeof href !== "string") return false;
  const trimmed = href.trim();
  if (!trimmed) return false;

  // Allow safe in-page hash anchors and root-relative paths (but not protocol-relative //)
  if (trimmed.startsWith("#")) return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;

  try {
    const parsed = new URL(trimmed);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

/**
 * Returns a sanitized href or "#" if the URL fails validation.
 */
export function sanitizeHref(href: string | undefined | null): string {
  return isSafeHref(href) ? (href as string).trim() : "#";
}

/**
 * Returns true if the link points to an external HTTP(S) origin.
 */
export function isExternalHttpUrl(href: string | undefined | null): boolean {
  if (!href || typeof href !== "string") return false;
  try {
    const parsed = new URL(href.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
