export interface PipelineMetrics {
    startTime: number;
    endTime?: number;
    discoveredCount: number;
    processedCount: number;
    readmeExtractedCount: number;
    failedCount: number;
    totalReadmeBytes: number;
}

class MetricsTracker {
    private metrics: PipelineMetrics = {
        startTime: Date.now(),
        discoveredCount: 0,
        processedCount: 0,
        readmeExtractedCount: 0,
        failedCount: 0,
        totalReadmeBytes: 0,
    };

    public recordDiscovered(count: number): void {
        this.metrics.discoveredCount += count;
    }

    public recordProcessed(): void {
        this.metrics.processedCount += 1;
    }

    public recordReadmeExtracted(contentLengthBytes: number): void {
        this.metrics.readmeExtractedCount += 1;
        this.metrics.totalReadmeBytes += contentLengthBytes;
    }

    public recordFailed(): void {
        this.metrics.failedCount += 1;
    }

    public finish(): void {
        this.metrics.endTime = Date.now();
    }

    public getSummary(): string {
        const elapsedSeconds = ((this.metrics.endTime || Date.now()) - this.metrics.startTime) / 1000;
        const avgReadmeKb = this.metrics.readmeExtractedCount > 0
            ? (this.metrics.totalReadmeBytes / this.metrics.readmeExtractedCount / 1024).toFixed(2)
            : '0.00';

        return `
========================================
       PIPELINE EXECUTION SUMMARY
========================================
Discovered Repositories : ${this.metrics.discoveredCount}
Processed Repositories  : ${this.metrics.processedCount}
READMEs Extracted       : ${this.metrics.readmeExtractedCount}
Failed Operations       : ${this.metrics.failedCount}
Average README Size     : ${avgReadmeKb} KB
Elapsed Time            : ${elapsedSeconds.toFixed(2)}s
========================================`;
    }
}

export const metrics = new MetricsTracker();
