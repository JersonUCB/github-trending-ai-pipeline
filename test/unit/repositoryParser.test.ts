import { describe, it, expect } from 'vitest';
import * as cheerio from 'cheerio';
import { parseRepositoryPage } from '../../src/parsers/repositoryParser.js';
import { TrendingRepository } from '../../src/models/trendingRepository.js';

describe('parseRepositoryPage', () => {
    const mockBaseRepo: TrendingRepository = {
        rank: 1,
        owner: 'octocat',
        name: 'Hello-World',
        fullName: 'octocat/Hello-World',
        url: 'https://github.com/octocat/Hello-World',
        description: 'My first repository',
        primaryLanguage: 'TypeScript',
        stars: 1200,
        forks: 300,
        starsToday: 50,
    };

    it('should extract topics, license, and website correctly', () => {
        const sampleHtml = `
            <html>
                <body>
                    <div class="BorderGrid">
                        <a class="topic-tag">typescript</a>
                        <a class="topic-tag">crawlee</a>
                        <a href="/octocat/Hello-World/blob/main/LICENSE">MIT License</a>
                        <span class="flex-auto">
                            <a href="https://octocat.github.io">https://octocat.github.io</a>
                        </span>
                    </div>
                </body>
            </html>
        `;

        const result = parseRepositoryPage(sampleHtml, mockBaseRepo);

        expect(result.topics).toEqual(['typescript', 'crawlee']);
        expect(result.license).toBe('MIT License');
        expect(result.website).toBe('https://octocat.github.io');
        expect(result.fullName).toBe('octocat/Hello-World');
    });
});
