import { createCheerioRouter, CheerioCrawlingContext, Dataset } from 'crawlee';
import { Label, PipelineUserData } from './types/pipeline.js';
import { parseTrendingPage } from './parsers/trendingParser.js';
import { parseRepositoryPage } from './parsers/repositoryParser.js';
import { parseReadmePage } from './parsers/readmeParser.js';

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


// 2. Handler para REPOSITORY : Encola la vista del README o extrae directo
router.addHandler(Label.REPOSITORY, async ({ $, log, crawler, request }: CustomCrawlingContext) => {
    log.info(`[REPOSITORY Handler] Processing: ${request.url}`);
    
    // Tomamos el objeto acumulado que viene de la etapa TRENDING
    const baseRepo = request.userData.repository;

    // Enriquecemos con los metadatos de la página del repositorio
    const enrichedRepo = parseRepositoryPage($.html(), baseRepo);
    
    log.info(`Extracted metadata for ${enrichedRepo.fullName}. Topics: ${enrichedRepo.topics.length}`);

    // Encolamos el README (usualmente la misma URL del repo o el raw del readme)
    await crawler.addRequests([{
        url: request.url,
        label: Label.README,
        userData: {
            repository: enrichedRepo,
        },
    }]);
});

// 3. Handler para README: Parsea el README y guarda los resultados en el Dataset
router.addHandler(Label.README, async ({ $, log, request }: CustomCrawlingContext) => {
    log.info(`[README Handler] Processing README for: ${request.url}`);

    const repoMetadata = request.userData.repository as any;
    const finalEnrichedRepo = parseReadmePage($.html(), repoMetadata);

    log.info(`Successfully parsed README for ${finalEnrichedRepo.fullName}`);
    
    // Guardamos la entidad final en el Dataset
    await Dataset.pushData(finalEnrichedRepo);
});

router.addDefaultHandler(async ({ log }: CustomCrawlingContext) => {
    log.info('Default handler invoked, routing to TRENDING...');
});
