/**
 * Represents the main entity of a GitHub repository extracted
 * and structured for AI pipelines consumption and vector database.
 */
export interface Repository {
    // Identification
    rank: number;
    fullName: string;
    name: string;
    owner: string;
    url: string;

    // Repository metadata
    description: string | null;
    primaryLanguage: string | null;
    topics: string[];

    // Popularity
    stars: number;
    forks: number;
    starsToday: number | null;

    // Content
    readmeMarkdown: string | null;

    // Audit
    scrapedAt: Date;
    actorRunId?: string;

}
