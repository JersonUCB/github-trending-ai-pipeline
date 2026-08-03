import * as cheerio from 'cheerio';
import { Repository} from '../models/repository.js';
import { TrendingRepository } from '../models/trendingRepository.js';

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
    $('a.topic-tag').each((_, element) => {
        const topic = $(element).text().trim();
        if (topic) {  
            topics.push(topic);
        }
    });

    // 2. Extraer Licencia (sección BorderGrid/sidebar)
    let license: string | null = null;
    const licenseElement = $('a[href*="/LICENSE"]');
    if (licenseElement.length > 0) {
        license = licenseElement.text().trim();
    }

    // 3. Extraer Website oficial
    let website: string | null = null;
    const websiteElement = $('span.flex-auto a[href^="http"]');
    if (websiteElement.length > 0) {
        website = websiteElement.attr('href')?.trim() || null;
    }

    // Enriquecemos el modelo base de TrendingRepository a Repository
    return {
        ...baseRepo,
        topics,
        license,
        website,
    };
}
