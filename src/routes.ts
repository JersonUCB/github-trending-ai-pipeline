import { createCheerioRouter, CheerioCrawlingContext, Dataset } from 'crawlee';
import { Label, PipelineUserData } from './types/pipeline.js';
import { parseTrendingPage } from './parsers/trendingParser.js';
import { parseRepositoryPage } from './parsers/repositoryParser.js';
import { parseReadmePage } from './parsers/readmeParser.js';
import { Repository } from './models/repository.js';
import { metrics } from './utils/metrics.js';

// Capa AI Backend Preparation
import { MarkdownCleaner } from './ai/cleaners/markdownCleaner.js';
import { TextChunker } from './ai/chunkers/textChunker.js';
import { DocumentBuilder } from './ai/metadata/documentBuilder.js';
import { AISummarizer } from './ai/summarizers/aiSummarizer.js';

export type CustomCrawlingContext = CheerioCrawlingContext<PipelineUserData>;

export const router = createCheerioRouter<CustomCrawlingContext>();

const cleaner = new MarkdownCleaner();
const chunker = new TextChunker();
const docBuilder = new DocumentBuilder();
const summarizer = new AISummarizer();

// 1. Handler para TRENDING
router.addHandler(Label.TRENDING, async ({ $, log, crawler }: CustomCrawlingContext) => {
    log.info('[TRENDING] Parsing trending repositories page...');

    try {
        const html = $.html();
        const trendingRepos = parseTrendingPage(html);
        
        metrics.recordDiscovered(trendingRepos.length);
        log.info(`[TRENDING] Discovered ${trendingRepos.length} trending repositories.`);

        const requestsToEnqueue = trendingRepos.map((repo) => ({
            url: repo.url,
            label: Label.REPOSITORY,
            userData: {
                repository: repo,
            },
        }));

        await crawler.addRequests(requestsToEnqueue);
        log.info(`[TRENDING] Enqueued ${requestsToEnqueue.length} repository detail requests.`);
    } catch (error) {
        metrics.recordFailed();
        log.error(`[TRENDING] Failed to parse trending page: ${(error as Error).message}`);
    }
});

// 2. Handler para REPOSITORY
router.addHandler(Label.REPOSITORY, async ({ $, log, crawler, request }: CustomCrawlingContext) => {
    const baseRepo = request.userData.repository;
    log.info(`[REPOSITORY] Processing metadata for: ${baseRepo?.fullName || request.url}`);

    try {
        const enrichedRepo = parseRepositoryPage($.html(), baseRepo);
        metrics.recordProcessed();

        log.info(`[REPOSITORY] Metadata extracted for ${enrichedRepo.fullName}. Topics: ${enrichedRepo.topics.length}`);

        await crawler.addRequests([{
            url: request.url,
            label: Label.README,
            uniqueKey: `${request.url}#README`,
            userData: {
                repository: enrichedRepo,
            },
        }]);
    } catch (error) {
        metrics.recordFailed();
        log.error(`[REPOSITORY] Failed to process ${request.url}: ${(error as Error).message}`);
    }
});

// 3. Handler para README + AI Preparation
router.addHandler(Label.README, async ({ $, log, request }: CustomCrawlingContext) => {
    const repoMetadata = request.userData.repository as Repository;
    
    if (!repoMetadata || !repoMetadata.topics) {
        metrics.recordFailed();
        log.error(`[README] Missing repository metadata for URL: ${request.url}`);
        return;
    }

    log.info(`[README] Processing README content for: ${repoMetadata.fullName}`);

    try {
        const finalEnrichedRepo = parseReadmePage($.html(), repoMetadata);

        const readmeBytes = finalEnrichedRepo.readmeMarkdown
            ? Buffer.byteLength(finalEnrichedRepo.readmeMarkdown, 'utf-8')
            : 0;

        metrics.recordReadmeExtracted(readmeBytes);

        // 🤖 Transformación de datos lista para IA (AI Backend Preparation)
        if (finalEnrichedRepo.readmeMarkdown) {
            const cleanedMarkdown = cleaner.clean(finalEnrichedRepo.readmeMarkdown);
            const rawChunks = chunker.chunk(cleanedMarkdown);
            const chunks = docBuilder.buildChunks(rawChunks, finalEnrichedRepo.fullName);
            const summary = await summarizer.generateSummary(cleanedMarkdown);

            finalEnrichedRepo.aiData = {
                cleanedMarkdown,
                summary,
                chunks,
            };

            log.info(`[AI-PREP] Processed ${chunks.length} RAG chunks for ${finalEnrichedRepo.fullName}`);
        }

        log.info(`[README] Extracted README for ${finalEnrichedRepo.fullName} (${readmeBytes} bytes)`);

        await Dataset.pushData(finalEnrichedRepo);
    } catch (error) {
        metrics.recordFailed();
        log.error(`[README] Failed to extract README for ${request.url}: ${(error as Error).message}`);
    }
});

// Handler por defecto
router.addDefaultHandler(async ({ log }: CustomCrawlingContext) => {
    log.warning('[ROUTER] Default handler invoked, no matching label found.');
});
