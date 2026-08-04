export interface ChunkOptions {
    maxChunkSize?: number; // Caracteres máximos por fragmento
    overlap?: number;      // Solapamiento de caracteres entre fragmentos
}

export class TextChunker {
    private readonly defaultMaxChunkSize: number;
    private readonly defaultOverlap: number;

    constructor(defaultMaxChunkSize = 1000, defaultOverlap = 150) {
        this.defaultMaxChunkSize = defaultMaxChunkSize;
        this.defaultOverlap = defaultOverlap;
    }

    public chunk(text: string, options?: ChunkOptions): string[] {
        if (!text || text.trim().length === 0) {
            return [];
        }

        const maxSize = options?.maxChunkSize ?? this.defaultMaxChunkSize;
        const overlap = options?.overlap ?? this.defaultOverlap;

        if (text.length <= maxSize) {
            return [text];
        }

        const chunks: string[] = [];
        let startIndex = 0;

        while (startIndex < text.length) {
            let endIndex = startIndex + maxSize;

            // Intentar cortar por el último salto de línea o punto para no romper oraciones
            if (endIndex < text.length) {
                const preferredCut = text.lastIndexOf('\n', endIndex);
                if (preferredCut > startIndex) {
                    endIndex = preferredCut;
                }
            }

            const chunkText = text.slice(startIndex, endIndex).trim();
            if (chunkText.length > 0) {
                chunks.push(chunkText);
            }

            // Calcular el siguiente índice
            const nextIndex = endIndex - overlap;

            // 🛡️ Aserción defensiva: Si nextIndex no avanza con respecto a startIndex,
            // forzamos a avanzar al menos 1 carácter para evitar bucles infinitos.
            if (nextIndex <= startIndex) {
                startIndex = endIndex;
            } else {
                startIndex = nextIndex;
            }

            if (endIndex >= text.length) {
                break;
            }
        }

        return chunks;
    }
}
