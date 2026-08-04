import { describe, it, expect } from 'vitest';
import { parseReadmePage } from '../../src/parsers/readmeParser.js';
import { Repository } from '../../src/models/repository.js';

describe('parseReadmePage', () => {
    const mockRepo: Repository = {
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
        topics: ['typescript', 'crawlee'],
        license: 'MIT License',
        website: 'https://octocat.github.io',
    };

    it('should extract README markdown content correctly', () => {
        const sampleHtml = `
            <html>
                <body>
                    <article class="markdown-body">
                        <h1>Hello World</h1>
                        <p>This is a test readme content.</p>
                    </article>
                </body>
            </html>
        `;

        const result = parseReadmePage(sampleHtml, mockRepo, 'run-123');

        expect(result.readmeMarkdown).toContain('Hello World');
        expect(result.readmeMarkdown).toContain('This is a test readme content.');
        expect(result.actorRunId).toBe('run-123');
        expect(result.scrapedAt).toBeInstanceOf(Date);
        expect(result.fullName).toBe('octocat/Hello-World');
    });
});
