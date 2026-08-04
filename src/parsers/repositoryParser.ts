import * as cheerio from 'cheerio';
import { Repository} from '../models/repository.js';
import { TrendingRepository } from '../models/trendingRepository.js';
import { GITHUB_CONFIG } from '../config/constants.js';

/**
 * Extracts repository metadata from a GitHub repository page HTML.
 */
export function parseRepositoryPage(
    html: string,
    baseRepo: TrendingRepository
): Repository {
    const $ = cheerio.load(html);

    // 1. Extraer Topics
    const topics: string[] = [];   
    $(GITHUB_CONFIG.SELECTORS.TOPIC_TAG).each((_, element) => {
        const topic = $(element).text().trim();
        if (topic) {
            topics.push(topic);
        }
    });

    // 2. Extraer Licencia
    let license: string | null = null;
    const licenseElement = $(GITHUB_CONFIG.SELECTORS.LICENSE_LINK);
    if (licenseElement.length > 0) {
        license = licenseElement.text().trim();
    }

    // 3. Extraer Website oficial
    let website: string | null = null;
    const websiteElement = $(GITHUB_CONFIG.SELECTORS.WEBSITE_LINK);
    if (websiteElement.length > 0) {
        website = websiteElement.attr('href')?.trim() || null;
    }

    return {
        ...baseRepo,
        topics,
        license,
        website,
    };
}