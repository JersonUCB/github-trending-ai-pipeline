import * as cheerio from 'cheerio';
import { Repository, EnrichedRepository } from '../models/repository.js';
import { GITHUB_CONFIG } from '../config/constants.js';

/**
 * Extracts README content from GitHub repository page HTML string
 * and builds the final EnrichedRepository entity.
 */
export function parseReadmePage(
    html: string,
    repository: Repository,
    actorRunId?: string
): EnrichedRepository {
    const $ = cheerio.load(html);
    
    let readmeMarkdown: string | null = null;
    const readmeElement = $(GITHUB_CONFIG.SELECTORS.README_BODY);

    if (readmeElement.length > 0) {
        readmeMarkdown = readmeElement.text().trim() || null;
    }

    return {
        ...repository,
        readmeMarkdown,
        scrapedAt: new Date(),
        ...(actorRunId ? { actorRunId } : {}),
    };
}