import { CheerioCrawler } from '@crawlee/cheerio';
import { Actor } from 'apify';
import { router } from './routes.js';
import { GITHUB_CONFIG } from './config/index.js';
import { metrics } from './utils/metrics.js';
import { Label } from './types/pipeline.js';

interface Input {
    startUrls?: string[] | { url: string; label?: string }[];
    maxRequestsPerCrawl?: number;
}

// Inicializar el SDK de Apify
await Actor.init();

// Estructura de input del Actor
const input = (await Actor.getInput<Input>()) ?? {};

/// Aseguramos que la solicitud inicial tenga explícitamente el label TRENDING
const startUrls = input.startUrls && input.startUrls.length > 0
    ? input.startUrls 
    : [{ url: GITHUB_CONFIG.TRENDING_URL, label: Label.TRENDING }];

const maxRequestsPerCrawl = input.maxRequestsPerCrawl ?? 100;

const crawler = new CheerioCrawler({
    maxRequestsPerCrawl,
    requestHandler: router,
    preNavigationHooks: [
        async (_crawlingContext, requestOptions) => {
            requestOptions.headers = {
                ...requestOptions.headers,
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36',
                'Accept-Language': 'en-US,en;q=0.9',
            };
        },
    ],
});

await crawler.run(startUrls);

// Finalizar métricas e imprimir resumen del pipeline
metrics.finish();
console.log(metrics.getSummary());

await Actor.exit();