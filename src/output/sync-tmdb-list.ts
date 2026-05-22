import { V4ListItemInput } from "@lorenzopant/tmdb";
import { tmdb } from "../clients/tmdb.js";
import { TmdbListParams } from "../models/config.js";
import { Media } from "../models/media.js";
import { TmdbMedia } from "../models/tmdb-media.js";
import { splitIntoChunks } from "../utils/utils.js";

async function fetchTmdbList(id: number): Promise<TmdbMedia[]> {
    console.log("[OUTPUT.SYNC-TMDB-LIST] Getting list items...");

    const list: TmdbMedia[] = [];
    let lastRes;

    for (
        let page = 1;
        !lastRes || page <= lastRes.total_pages;
        page++
    ) {
        lastRes = await tmdb.v4.lists.details({ list_id: id, page });

        const items = lastRes
            .results
            .map(r => ({ type: r.media_type, id: r.id }));
        list.push(...items);
    }

    console.log(`[OUTPUT.SYNC-TMDB-LIST] Got ${list.length} items`);

    return list;
}

async function updateTmdbList(id: number, toDel: TmdbMedia[], toAdd: TmdbMedia[]): Promise<void> {
    console.log(`[OUTPUT.SYNC-TMDB-LIST] Deleting ${toDel.length} items...`);

    for (const chunk of splitIntoChunks(toDel)) {
        const items = chunk.map(m => toV4ListItemInput(m));

        await tmdb.v4.lists.remove_items(id, { items });
    }

    console.log(`[OUTPUT.SYNC-TMDB-LIST] Deleted ${toDel.length} items`);

    console.log(`[OUTPUT.SYNC-TMDB-LIST] Adding ${toAdd.length} items...`);

    for (const chunk of splitIntoChunks(toAdd)) {
        const items = chunk.map(m => toV4ListItemInput(m));

        await tmdb.v4.lists.add_items(id, { items });
    }

    console.log(`[OUTPUT.SYNC-TMDB-LIST] Added ${toAdd.length} items`);
}

function subtract(a: TmdbMedia[], b: TmdbMedia[]): TmdbMedia[] {
    return a.filter(i => !b.some(m => m.type === i.type && m.id == i.id));
}

function toTmdbMedia(media: Media): TmdbMedia {
    return { id: media.id, type: media.type === 'movie' ? 'movie' : 'tv' };
}

function toV4ListItemInput(media: TmdbMedia): V4ListItemInput {
    return { media_type: media.type, media_id: media.id };
}

export async function syncTmdbList(medias: Media[], tmdbListParams: TmdbListParams): Promise<void> {
    console.log("[OUTPUT.SYNC-TMDB-LIST] Start");

    const oldList = await fetchTmdbList(tmdbListParams.id);
    const newList = medias.map(m => toTmdbMedia(m));

    const toDel = subtract(oldList, newList);
    const toAdd = subtract(newList, oldList);

    await updateTmdbList(tmdbListParams.id, toDel, toAdd);

    console.log("[OUTPUT.SYNC-TMDB-LIST] End");
}
