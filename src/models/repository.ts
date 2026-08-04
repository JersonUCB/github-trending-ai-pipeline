import { TrendingRepository } from './trendingRepository.js';
import { DocumentChunk } from '../ai/models/documentChunk.js';

/**
 * Represents a GitHub repository enriched with details
 * extracted directly from the repository's main page.
 */
export interface Repository extends TrendingRepository {
    topics: string[];
    license?: string | null;
    website?: string | null;
}

/**
 * Final consolidated domain entity, ready for AI pipeline consumption,
 * vector databases, or storage datasets.
 */
export interface EnrichedRepository extends Repository {
    readmeMarkdown: string | null;
    scrapedAt: Date;
    actorRunId?: string;
    aiData?: {
        cleanedMarkdown: string;
        summary: string;
        chunks: DocumentChunk[];
    };
}