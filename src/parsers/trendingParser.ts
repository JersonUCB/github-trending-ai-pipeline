import * as cheerio from 'cheerio';
import { TrendingRepository } from '../models/trendingRepository.js';

/**
 * Parses the HTML content of the GitHub Trending page and extracts
 * identity and metadata available on the list view.
 */
export function parseTrendingPage(html: string): TrendingRepository[] {
    const $ = cheerio.load(html);
    const repositories: TrendingRepository[] = [];

    $('article.Box-row').each((index, element) => {
        const $row = $(element);
        const relativeUrl = $row.find('h2.h3 a').attr('href')?.trim() || '';

        if (!relativeUrl) return;

        // 1. Identity & Order
        const rank = index + 1;
        const url = `https://github.com${relativeUrl}`;
        const fullName = relativeUrl.replace(/^\//, '');
        const [owner = '', name = ''] = fullName.split('/');

        // 2. Metadata
        const description = $row.find('p').text().trim() || null;
        const primaryLanguage = $row.find('[itemprop="programmingLanguage"]').text().trim() || null;

        // 3. Stats (Footer)
        const $metaRow = $row.find('div.f6');

        // Extract total stars (e.g. "10,013")
        const starsText = $metaRow.find('a[href$="/stargazers"]').text().trim();
        const stars = parseInt(starsText.replace(/,/g, ''), 10) || 0;

        // Extract total forks (e.g. "1,551")
        const forksText = $metaRow.find('a[href$="/forks"]').text().trim();
        const forks = parseInt(forksText.replace(/,/g, ''), 10) || 0;

        // Extract stars gained today (e.g. "612 stars today")
        const starsTodayText = $metaRow.find('span.float-sm-right').text().trim();
        const starsTodayMatch = starsTodayText.match(/([\d,]+)\s+stars/i);
        const starsToday = starsTodayMatch
            ? parseInt(starsTodayMatch[1].replace(/,/g, ''), 10)
            : null;

        repositories.push({
            rank,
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
