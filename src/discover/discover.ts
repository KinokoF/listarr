import { Discover } from "../models/config.js";
import { Media } from "../models/media.js";
import { discoverMiniseries } from "./miniseries.js";
import { discoverMovies } from "./movies.js";
import { discoverTvs } from "./tvs.js";

export async function discover(discover: Discover): Promise<Media[]> {
    console.log('[DISCOVER] Start');

    const medias = [];

    if (discover.movies?.enabled) {
        medias.push(...await discoverMovies(discover.movies));
    }

    if (discover.miniseries?.enabled) {
        medias.push(...await discoverMiniseries(discover.miniseries));
    }

    if (discover.tvs?.enabled) {
        medias.push(...await discoverTvs(discover.tvs));
    }

    console.log('[DISCOVER] End');

    return medias;
}