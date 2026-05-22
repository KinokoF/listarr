import { writeFileSync } from "fs";
import { tmdb } from "../clients/tmdb.js";
import { DirParams } from "../models/config.js";
import { Media } from "../models/media.js";
import { TYPE_TO_FILENAME } from "../utils/constants.js";

async function tmdbToImdb(tmdbIds: number[]): Promise<string[]> {
    console.log(`[OUTPUT.WRITE-STEVENLU-CUSTOM] Converting ${tmdbIds.length} TMDB ids to IMDb ids...`);

    const imdbIds = [];

    for (const tmdbId of tmdbIds) {
        const extIds = await tmdb.movies.external_ids({ movie_id: tmdbId });

        if (extIds.imdb_id) {
            imdbIds.push(extIds.imdb_id);
        }
    }

    return imdbIds;
}

export async function writeStevenluCustom(medias: Media[], dirParams: DirParams): Promise<void> {
    console.log("[OUTPUT.WRITE-STEVENLU-CUSTOM] Start");

    for (const [type, filename] of Object.entries(TYPE_TO_FILENAME)) {
        const path = dirParams.dir + filename;
        const tmdbIds = medias
            .filter(m => m.type === type)
            .map(m => m.id);
        const imdbIds = await tmdbToImdb(tmdbIds);
        const items = imdbIds.map(id => ({ imdb_id: id }));

        writeFileSync(path, JSON.stringify(items));

        console.log(`[OUTPUT.WRITE-STEVENLU-CUSTOM] Wrote ${path}`);
    }

    console.log("[OUTPUT.WRITE-STEVENLU-CUSTOM] End");
}
