import { describe, it, expect } from 'vitest';
import { DocumentBuilder } from '../../src/ai/metadata/documentBuilder.js';

describe('DocumentBuilder', () => {
    const builder = new DocumentBuilder();

    it('should build structured document chunks with rich RAG metadata', () => {
        const rawChunks = ['First chunk content.', 'Second chunk content with more details.'];
        const repoName = 'owner/cool-ai-repo';

        const result = builder.buildChunks(rawChunks, repoName);

        expect(result).toHaveLength(2);
        expect(result[0].id).toBe('owner_cool_ai_repo_chunk_0');
        expect(result[0].metadata.repositoryFullName).toBe(repoName);
        expect(result[0].metadata.sectionIndex).toBe(0);
        expect(result[0].metadata.totalSections).toBe(2);
        expect(result[0].metadata.estimatedTokens).toBeGreaterThan(0);
    });

    it('should return an empty array if rawChunks is empty', () => {
        expect(builder.buildChunks([], 'owner/repo')).toEqual([]);
    });
});
