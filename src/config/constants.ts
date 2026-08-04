/**
 * Pipeline Configuration & Constants
 * Centralizes all magic strings, URLs, selectors, and runtime defaults.
 */

export const GITHUB_CONFIG = {
    BASE_URL: 'https://github.com',
    TRENDING_URL: 'https://github.com/trending',
    SELECTORS: {
        TRENDING_ROW: 'article.Box-row',
        REPOSITORY_TITLE: 'h2.h3 a',
        REPOSITORY_DESCRIPTION: 'p',
        PROGRAMMING_LANGUAGE: '[itemprop="programmingLanguage"]',
        STARS_TOTAL: 'a[href$="/stargazers"]',
        FORKS_TOTAL: 'a[href$="/forks"]',
        STARS_TODAY: 'span.float-sm-right, span.d-inline-block.float-sm-right',
        TOPIC_TAG: 'a.topic-tag',
        LICENSE_LINK: 'a[href*="/LICENSE"]',
        WEBSITE_LINK: 'span.flex-auto a[href^="http"]',
        README_BODY: 'article.markdown-body',
    },
} as const;

export const PIPELINE_DEFAULTS = {
    MAX_ITEMS: 15,
    DEFAULT_LANGUAGE: 'typescript',
    DEFAULT_SINCE: 'daily',
} as const;
