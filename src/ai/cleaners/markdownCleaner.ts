/**
 * Removes non-semantic noise from raw Markdown (badges, HTML images, tracking links)
 * to produce high-density text optimized for LLM consumption and RAG indexing.
 */
export class MarkdownCleaner {
    public clean(rawMarkdown: string): string {
        if (!rawMarkdown) {
            return '';
        }

        return rawMarkdown
            // 1. Eliminar imágenes en HTML (<img ... /> o <img>...</img>)
            .replace(/<img[^>]*>/gi, '')
            // 2. Eliminar badges e imágenes en Markdown (![alt](url))
            .replace(/!\[.*?\]\(.*?\)/g, '')
            // 3. Eliminar enlaces que rodeaban badges [<img ...>](url)
            .replace(/\[\s*\]\(.*?\)/g, '')
            // 4. Eliminar comentarios HTML (<!-- comment -->)
            .replace(/<!--[\s\S]*?-->/g, '')
            // 5. Normalizar líneas en blanco consecutivas (máximo 2 saltos de línea)
            .replace(/\n{3,}/g, '\n\n')
            .trim();
    }
}
