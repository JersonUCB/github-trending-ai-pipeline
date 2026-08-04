import { describe, it, expect } from 'vitest';
import { MarkdownCleaner } from '../../src/ai/cleaners/markdownCleaner.js';

describe('MarkdownCleaner', () => {
    const cleaner = new MarkdownCleaner();

    it('should strip badges, HTML images, and HTML comments from raw markdown', () => {
        const rawMarkdown = `
# Project Title
[![Build Status](https://img.shields.io/badge/build-passing-green)](https://example.com)
<img src="https://example.com/logo.png" width="100" />

<!-- This is a hidden comment -->

## Overview
This is a high-performance repository.
        `;

        const cleaned = cleaner.clean(rawMarkdown);

        expect(cleaned).not.toContain('Build Status');
        expect(cleaned).not.toContain('<img');
        expect(cleaned).not.toContain('hidden comment');
        expect(cleaned).toContain('# Project Title');
        expect(cleaned).toContain('## Overview');
        expect(cleaned).toContain('This is a high-performance repository.');
    });

    it('should handle empty or undefined input gracefully', () => {
        expect(cleaner.clean('')).toBe('');
        expect(cleaner.clean(undefined as unknown as string)).toBe('');
    });
});
