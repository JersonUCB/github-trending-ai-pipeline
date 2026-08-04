export interface SummaryProvider {
    /**
     * Generates an executive summary and key highlights for a given text content.
     */
    // eslint-disable-next-line no-unused-vars
    summarize(text: string): Promise<string>;
}
