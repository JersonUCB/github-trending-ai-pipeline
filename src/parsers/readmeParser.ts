import * as cheerio from 'cheerio';
import { Repository, EnrichedRepository } from '../models/repository.js';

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

    // En GitHub, el contenido del README se encuentra habitualmente dentro de un container como .markdown-body o article
    let readmeMarkdown: string | null = null;
    const readmeElement = $('article.markdown-body');

    if (readmeElement.length > 0) {
        // Extraemos el texto estructurado o HTML interno
        readmeMarkdown = readmeElement.text().trim() || null;
    }

    return {
        ...repository,
        readmeMarkdown,
        scrapedAt: new Date(),
        ...(actorRunId ? { actorRunId } : {}),
    };
}
