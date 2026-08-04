import { describe, it, expect } from 'vitest';
import { metrics } from '../../src/utils/metrics.js';

describe('MetricsTracker', () => {
    it('should track and format execution summary correctly', () => {
        metrics.recordDiscovered(5);
        metrics.recordProcessed();
        metrics.recordReadmeExtracted(2048); // 2 KB
        metrics.finish();

        const summary = metrics.getSummary();

        expect(summary).toContain('PIPELINE EXECUTION SUMMARY');
        expect(summary).toContain('Discovered Repositories : 5');
        expect(summary).toContain('Processed Repositories  : 1');
        expect(summary).toContain('READMEs Extracted       : 1');
        expect(summary).toContain('Average README Size     : 2.00 KB');
    });
});
