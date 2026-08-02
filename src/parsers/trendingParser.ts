import * as cheerio from 'cheerio';
import { Repository } from '../models/repository.js';

/**
 * Extracts basic repository identity from the GitHub Trending HTML page.
 * Strictly focuses on identity and order (rank, owner, name, url).
 */
export function parseTrendingPage(html: string): Partial<Repository>[] {
    const $ = cheerio.load(html);
    const repositories: Partial<Repository>[] = [];

    // Iteramos unicamente sobre los article semánticos que contienen el enlace de repositorio
    $('article.Box-row').each((index, element) => {
        const $row = $(element);
        const relativeUrl = $row.find('h2.h3 a').attr('href')?.trim() || '';

        // Si por alguna razon la fila no tiene un enlace de repo (ej. un anuncio), la ignoramos
        if (!relativeUrl) return;

        const rank = index + 1;
        const url = `https://github.com${relativeUrl}`;
        const fullName = relativeUrl.replace(/^\//, ''); // Quita el '/' inicial -> "owner/name"
        const [owner = '', name = ''] = fullName.split('/');

        repositories.push({
            rank,
            owner,
            name,
            fullName,
            url,
        });
    });

    return repositories;
}
