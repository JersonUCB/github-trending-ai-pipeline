import { CheerioCrawler } from '@crawlee/cheerio';
import { Actor } from 'apify';
import { router } from './routes.js';
import { GITHUB_CONFIG } from './config/index.js';
import { metrics } from './utils/metrics.js';

interface Input {
    startUrls?: string[] | { url: string }[];
    maxRequestsPerCrawl?: number;
}

// Inicializar el SDK de Apify
await Actor.init();

// Estructura de input del Actor
const input = (await Actor.getInput<Input>()) ?? {};

// Fallback por defecto a la página de Trending si no hay input configurado
const startUrls = input.startUrls && input.startUrls.length > 0
    ? input.startUrls 
    : [GITHUB_CONFIG.TRENDING_URL];

const maxRequestsPerCrawl = input.maxRequestsPerCrawl ?? 100;

// Configuración opcional de proxies de Apify (comentado para desarrollo local rápido)
// const proxyConfiguration = await Actor.createProxyConfiguration();

const crawler = new CheerioCrawler({
    // proxyConfiguration,
    maxRequestsPerCrawl,
    requestHandler: router,
    // 🛡️ Forma nativa de Crawlee para inyectar headers HTTP de un navegador real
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

// Ejecutar el crawler con la URL inicial de GitHub Trending
await crawler.run(startUrls);

// Finalizar métricas e imprimir resumen del pipeline
metrics.finish();
console.log(metrics.getSummary());

await Actor.exit();
