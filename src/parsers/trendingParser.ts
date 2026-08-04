import * as cheerio from 'cheerio';
import { TrendingRepository } from '../models/trendingRepository.js';
import { GITHUB_CONFIG } from '../config/constants.js';

/**
 * Extracts a list of trending repositories from GitHub Trending page HTML string.
 */
export function parseTrendingPage(html: string): TrendingRepository[] {
    const $ = cheerio.load(html);
    const repositories: TrendingRepository[] = [];

    $(GITHUB_CONFIG.SELECTORS.TRENDING_ROW).each((index, element) => {
        const row = $(element);

        // 1. Owner & Name
        const titleElement = row.find(GITHUB_CONFIG.SELECTORS.REPOSITORY_TITLE);
        const relativeUrl = titleElement.attr('href')?.trim() || '';
        const cleanPath = relativeUrl.replace(/^\//, '');
        const [owner, name] = cleanPath.split('/');

        if (!owner || !name) {
            return;
        }

        const fullName = `${owner}/${name}`;
        const url = `${GITHUB_CONFIG.BASE_URL}/${fullName}`;

        // 2. Description
        const description = row.find(GITHUB_CONFIG.SELECTORS.REPOSITORY_DESCRIPTION).text().trim() || null;

        // 3. Primary Language
        const primaryLanguage = row.find(GITHUB_CONFIG.SELECTORS.PROGRAMMING_LANGUAGE).text().trim() || null;

        // 4. Stars & Forks total
        const starsText = row.find(GITHUB_CONFIG.SELECTORS.STARS_TOTAL).text().replace(/,/g, '').trim();
        const stars = parseInt(starsText, 10) || 0;

        const forksText = row.find(GITHUB_CONFIG.SELECTORS.FORKS_TOTAL).text().replace(/,/g, '').trim();
        const forks = parseInt(forksText, 10) || 0;

        // 5. Stars Today
        const starsTodayElement = row.find(GITHUB_CONFIG.SELECTORS.STARS_TODAY);
        const starsTodayText = starsTodayElement.text().replace(/,/g, '').trim();
        const starsTodayMatch = starsTodayText.match(/(\d+)\s+stars\s+today/i) || starsTodayText.match(/\d+/);
        const starsToday = starsTodayMatch ? parseInt(starsTodayMatch[1] || starsTodayMatch[0], 10) : 0;

        repositories.push({
            rank: index + 1,
            owner,
            name,
            fullName,
            url,
            description,
            primaryLanguage,
            stars,
            forks,
            starsToday,
        });
    });

    return repositories;
}
