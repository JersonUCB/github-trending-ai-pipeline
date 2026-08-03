/**
 * Removes leading/trailing spaces and normalizes internal whitespace.
 */
export function normalizeWhitespace(text: string): string {
    return text.replace(/\s+/g, ' ').trim();
}

/**
 * Cleans raw string text, returning null if empty after trimming.
 */
export function cleanText(text: string | null | undefined): string | null {
    if (!text) return null;
    const cleaned = normalizeWhitespace(text);
    return cleaned.length > 0 ? cleaned : null;
}

/**
 * Parses GitHub count strings (e.g. "10,013" or "1,551") into raw integers.
* TODO: 
 * Support abbreviated GitHub counters.
 * Examples:
 * - 1.2k
 * - 14k
 * - 3.4M
 */
export function parseGitHubCount(text: string | null | undefined): number {
    if (!text) return 0;
    const cleaned = text.replace(/,/g, '').trim();
    const parsed = parseInt(cleaned, 10);
    return isNaN(parsed) ? 0 : parsed;
}