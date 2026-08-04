import { DocumentChunk } from '../models/documentChunk.js';

export class DocumentBuilder {
    /**
     * Estimates token count based on standard OpenAI average (1 token ≈ 4 characters)
     */
    private estimateTokens(text: string): number {
        return Math.ceil(text.length / 4);
    }

    public buildChunks(rawChunks: string[], repositoryFullName: string): DocumentChunk[] {
        const totalSections = rawChunks.length;
        const sanitizedRepoId = repositoryFullName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();

        return rawChunks.map((content, index) => ({
            id: `${sanitizedRepoId}_chunk_${index}`,
            content,
            metadata: {
                repositoryFullName,
                sectionIndex: index,
                totalSections,
                estimatedTokens: this.estimateTokens(content),
                characterCount: content.length,
            },
        }));
    }
}
