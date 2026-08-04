export interface DocumentChunkMetadata {
    repositoryFullName: string;
    sectionIndex: number;
    totalSections: number;
    estimatedTokens: number;
    characterCount: number;
}

export interface DocumentChunk {
    id: string; // ID único para indexación vectorial (ej. repo_name_chunk_0)
    content: string;
    metadata: DocumentChunkMetadata;
}
