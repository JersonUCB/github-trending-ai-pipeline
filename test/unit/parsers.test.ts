import { describe, it, expect } from 'vitest';
import { cleanText, parseGitHubCount, normalizeWhitespace } from '../../src/utils/parsers.js';


describe('Parser Utilities', () => {
    describe('parseGitHubCount', () => {
        it('should parse formatted counts with commas into numbers', () => {
            expect(parseGitHubCount('10,013')).toBe(10013);
            expect(parseGitHubCount('1,551')).toBe(1551);
            expect(parseGitHubCount('612')).toBe(612);
        });

        it('should handle zero or empty values gracefully', () => {
            expect(parseGitHubCount('')).toBe(0);
            expect(parseGitHubCount(null)).toBe(0);
            expect(parseGitHubCount(undefined)).toBe(0);
        });
    });

    describe('cleanText & normalizeWhitespace', () => {
        it('should remove excessive newlines and whitespace', () => {
            const rawText = '   12 Weeks,   24 Lessons,\n  AI for All!   ';
            expect(cleanText(rawText)).toBe('12 Weeks, 24 Lessons, AI for All!');
        });

        it('should return null for empty or whitespace-only strings', () => {
            expect(cleanText('   ')).toBeNull();
            expect(cleanText(null)).toBeNull();
        });
    });
});
