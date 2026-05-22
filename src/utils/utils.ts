export function splitIntoChunks<T>(array: T[], chunkSize = 200): T[][] {
    const chunks: T[][] = [];

    for (let i = 0; i < array.length; i += chunkSize) {
        const chunk = array.slice(i, i + chunkSize);

        chunks.push(chunk);
    }

    return chunks;
}
