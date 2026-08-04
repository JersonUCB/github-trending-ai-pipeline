import { SummaryProvider } from '../providers/summaryProvider.js';
import { MockSummaryProvider } from '../providers/mockSummaryProvider.js';

export class AISummarizer {
    private provider: SummaryProvider;

    constructor(provider?: SummaryProvider) {
        this.provider = provider ?? new MockSummaryProvider();
    }

    public async generateSummary(cleanedMarkdown: string): Promise<string> {
        return this.provider.summarize(cleanedMarkdown);
    }
}
