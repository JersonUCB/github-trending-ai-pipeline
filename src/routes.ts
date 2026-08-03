import { createCheerioRouter, CheerioCrawlingContext } from 'crawlee';
import { Label, PipelineUserData } from './types/pipeline.js';

export type CustomCrawlingContext = CheerioCrawlingContext<PipelineUserData>;

export const router = createCheerioRouter<CustomCrawlingContext>();

// 1. Handler para TRENDING
router.addHandler(Label.TRENDING, async ({ log }: CustomCrawlingContext) => {
    log.info('Processing TRENDING page...');
});

// 2. Handler para REPOSITORY
router.addHandler(Label.REPOSITORY, async ({ log, request }: CustomCrawlingContext) => {
    log.info(`Processing REPOSITORY page: ${request.url}`);
    // request.userData.repository
});

// 3. Handler para README
router.addHandler(Label.README, async ({ log, request }: CustomCrawlingContext) => {
    log.info(`Processing README page for: ${request.url}`);
});

router.addDefaultHandler(async ({ log }: CustomCrawlingContext) => {
    log.info('Default handler invoked, routing to TRENDING...');
});
