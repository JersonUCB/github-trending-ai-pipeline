import { describe, it, expect } from 'vitest';
import { TextChunker } from '../../src/ai/chunkers/textChunker.js';

describe('TextChunker', () => {
    const chunker = new TextChunker(100, 20);

    it('should return a single chunk if text is smaller than maxChunkSize', () => {
        const text = 'Short text under limit.';
        const result = chunker.chunk(text);

        expect(result).toHaveLength(1);
        expect(result[0]).toBe(text);
    });

    it('should split long text into multiple chunks with overlap', () => {
        const longText = 'Paragraph one with sufficient length to trigger chunking.\nParagraph two which continues the explanation in depth.\nParagraph three with concluding notes.';
        const result = chunker.chunk(longText, { maxChunkSize: 60, overlap: 15 });

        expect(result.length).toBeGreaterThan(1);
        expect(result[0]).toContain('Paragraph one');
    });

    it('should return empty array for empty string', () => {
        expect(chunker.chunk('')).toEqual([]);
    });
});
