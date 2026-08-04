import { describe, it, expect } from 'vitest';
import { AISummarizer } from '../../src/ai/summarizers/aiSummarizer.js';
import { SummaryProvider } from '../../src/ai/providers/summaryProvider.js';

class CustomMockProvider implements SummaryProvider {
    public async summarize(): Promise<string> {
        return 'Custom mocked summary response';
    }
}

describe('AISummarizer', () => {
    it('should use default MockSummaryProvider if no provider is passed', async () => {
        const summarizer = new AISummarizer();
        const summary = await summarizer.generateSummary('Sample README content for AI summary');

        expect(summary).toContain('[AI Mock Summary]:');
    });

    it('should respect custom provider implementation via dependency injection', async () => {
        const customProvider = new CustomMockProvider();
        const summarizer = new AISummarizer(customProvider);
        const summary = await summarizer.generateSummary('Sample README');

        expect(summary).toBe('Custom mocked summary response');
    });
});
