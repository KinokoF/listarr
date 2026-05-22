import moment from "moment";
import { tmdb } from "../clients/tmdb.js";
import { DiscoverTvsParams } from "../models/config.js";
import { Media } from "../models/media.js";

export async function discoverTvs(discoverParams: DiscoverTvsParams): Promise<Media[]> {
    console.log("[DISCOVER.DISCOVER-TVS] Start");

    const tvs: Media[] = [];
    const releaseDate = moment().format('YYYY-MM-DD');
    let lastDiscover;

    for (
        let page = 1;
        (!lastDiscover || page <= lastDiscover.total_pages) &&
        (!discoverParams.limit || tvs.length < discoverParams.limit);
        page++
    ) {
        console.log(`[DISCOVER.DISCOVER-TVS] Processing page ${page}...`);

        lastDiscover = await tmdb.discover.tv({
            "first_air_date.lte": releaseDate,
            "vote_average.gte": discoverParams.voteAvgGte,
            "vote_count.gte": discoverParams.voteCountGte,
            page,
            sort_by: discoverParams.sortBy,
            with_type: 4,
            with_status: 3
        });

        const toAdd = lastDiscover
            .results
            .slice(0, discoverParams.limit && discoverParams.limit - tvs.length)
            .map<Media>(r => ({ id: r.id, type: 'tv' }));

        tvs.push(...toAdd);
    }

    console.log("[DISCOVER.DISCOVER-TVS] End");

    return tvs;
}
