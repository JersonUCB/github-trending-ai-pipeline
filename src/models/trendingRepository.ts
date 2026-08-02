/**
 * Represents the raw entity extracted directly from the GitHub Trending page.
 * Acts as an intermediate DTO before full repository page enrichment.
 */
export interface TrendingRepository {
    rank: number;
    owner: string;
    name: string;
    fullName: string;
    url: string;
    description: string | null;
    primaryLanguage: string | null;
    stars: number;
    forks: number;
    starsToday: number | null;
}
