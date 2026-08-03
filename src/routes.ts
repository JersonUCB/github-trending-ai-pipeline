import { createCheerioRouter, CheerioCrawlingContext } from 'crawlee';
import { Label, PipelineUserData } from './types/pipeline.js';
import { parseTrendingPage } from './parsers/trendingParser.js';
import { parseRepositoryPage } from './parsers/repositoryParser.js';

export type CustomCrawlingContext = CheerioCrawlingContext<PipelineUserData>;

export const router = createCheerioRouter<CustomCrawlingContext>();

// 1. Handler para TRENDING: Descubre repositorios y los encola
router.addHandler(Label.TRENDING, async ({ $, log, crawler }: CustomCrawlingContext) => {
    log.info('Parsing TRENDING page...');
    
    // Obtenemos el HTML como string usando $.html()
    const html = $.html();
    const trendingRepos = parseTrendingPage(html);
    log.info(`Found ${trendingRepos.length} trending repositories.`);

    // Preparamos las requests para la cola
    const requestsToEnqueue = trendingRepos.map((repo) => ({
        url: repo.url,
        label: Label.REPOSITORY,
        userData: {
            repository: repo,
        },
    }));

    // Encolamos todas las solicitudes de repositorios
    await crawler.addRequests(requestsToEnqueue);
    log.info(`Enqueued ${requestsToEnqueue.length} repository requests.`);
});


// 2. Handler para REPOSITORY (Placeholder para el Commit siguiente)
router.addHandler(Label.REPOSITORY, async ({ $, log, request }: CustomCrawlingContext) => {
    log.info(`[REPOSITORY Handler] Processing: ${request.url}`);
    
    // Tomamos el objeto acumulado que viene de la etapa TRENDING
    const baseRepo = request.userData.repository;

    // Enriquecemos con los metadatos de la página del repositorio
    const enrichedRepo = parseRepositoryPage($.html(), baseRepo);
    
    log.info(`Extracted metadata for ${enrichedRepo.fullName}. Topics: ${enrichedRepo.topics.length}`);
});

// 3. Handler para README (Placeholder para el Commit subsiguiente)
router.addHandler(Label.README, async ({ log, request }: CustomCrawlingContext) => {
    log.info(`[README Handler] Processing: ${request.url}`);
});

router.addDefaultHandler(async ({ log }: CustomCrawlingContext) => {
    log.info('Default handler invoked, routing to TRENDING...');
});
