import { createCheerioRouter } from '@crawlee/cheerio';
import { parseTrendingPage } from './parsers/trendingParser.js';

export const router = createCheerioRouter();


router.addDefaultHandler(async ({$, body, log, pushData }) => {
    log.info('Parsing GitHub Trending page...');

   // 1. Extraer identidad básica y ranking usando el parser
    const repositories = parseTrendingPage(body.toString());
    log.info(`Successfully extracted ${repositories.length} repositories from trending list.`);

    // 2. Guardar en el Dataset
    if (repositories.length > 0) {
        await pushData(repositories);
    }
});
