import { SummaryProvider } from './summaryProvider.js';

export class MockSummaryProvider implements SummaryProvider {
    public async summarize(text: string): Promise<string> {
        if (!text || text.trim().length === 0) {
            return 'No content available to summarize.';
        }

        const sampleSnippet = text.slice(0, 120).replace(/\n/g, ' ');
        return `[AI Mock Summary]: ${sampleSnippet}... (Automated summary prepared for downstream ingestion)`;
    }
}
