import { describe, it, expect } from 'vitest';
import { parseTrendingPage } from '../../src/parsers/trendingParser.js';

describe('parseTrendingPage', () => {
    it('should correctly parse a repository row from HTML', () => {
        const mockHtml = `
            <article class="Box-row">
                <h2 class="h3 font-normal">
                    <a href="/owner/repo-name">owner / repo-name</a>
                </h2>
                <p class="col-9 color-fg-muted my-1 pr-4">An awesome open source project</p>
                <div class="f6 color-fg-muted mt-2">
                    <span itemprop="programmingLanguage">TypeScript</span>
                    <a href="/owner/repo-name/stargazers">1,234</a>
                    <a href="/owner/repo-name/forks">56</a>
                    <span class="float-sm-right">78 stars today</span>
                </div>
            </article>
        `;

        const results = parseTrendingPage(mockHtml);

        expect(results).toHaveLength(1);
        expect(results[0]).toEqual({
            rank: 1,
            owner: 'owner',
            name: 'repo-name',
            fullName: 'owner/repo-name',
            url: 'https://github.com/owner/repo-name',
            description: 'An awesome open source project',
            primaryLanguage: 'TypeScript',
            stars: 1234,
            forks: 56,
            starsToday: 78,
        });
    });
});
