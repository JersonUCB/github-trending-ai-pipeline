import * as cheerio from 'cheerio';
import { TrendingRepository } from '../models/trendingRepository.js';
import { GITHUB_BASE_URL, STARS_TODAY_REGEX  } from '../constants/github.js';
import { cleanText, parseGitHubCount } from '../utils/parsers.js';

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
        const url = `${GITHUB_BASE_URL}${relativeUrl}`;
        const fullName = relativeUrl.replace(/^\//, '');
        const [owner = '', name = ''] = fullName.split('/');

        // 2. Metadata with targeted selectors and utility functions
        const descriptionRaw = $row.find('p.col-9').text();
        const description = cleanText(descriptionRaw);

        const languageRaw = $row.find('[itemprop="programmingLanguage"]').text();
        const primaryLanguage = cleanText(languageRaw);

        // 3. Stats (Footer)
        const $metaRow = $row.find('div.f6'); 

        const starsText = $metaRow.find('a[href$="/stargazers"]').text();
        const stars = parseGitHubCount(starsText);

        const forksText = $metaRow.find('a[href$="/forks"]').text();
        const forks = parseGitHubCount(forksText);

        const starsTodayText = $metaRow.find('span.float-sm-right').text();
        const starsTodayMatch = starsTodayText.match(STARS_TODAY_REGEX);
        const starsToday = starsTodayMatch
            ? parseGitHubCount(starsTodayMatch[1])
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
