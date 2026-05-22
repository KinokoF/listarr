import moment from "moment";
import { tmdb } from "../clients/tmdb.js";
import { Media } from "../models/media.js";
import { DiscoverTvsParams } from "../models/config.js";

export async function discoverMiniseries(discoverParams: DiscoverTvsParams): Promise<Media[]> {
    console.log("[DISCOVER.DISCOVER-MINISERIES] Start");

    const miniseries: Media[] = [];
    const releaseDate = moment().format('YYYY-MM-DD');
    let lastDiscover;

    for (
        let page = 1;
        (!lastDiscover || page <= lastDiscover.total_pages) &&
        (!discoverParams.limit || miniseries.length < discoverParams.limit);
        page++
    ) {
        console.log(`[DISCOVER.DISCOVER-MINISERIES] Processing page ${page}...`);

        lastDiscover = await tmdb.discover.tv({
            "first_air_date.lte": releaseDate,
            "vote_average.gte": discoverParams.voteAvgGte,
            "vote_count.gte": discoverParams.voteCountGte,
            page,
            sort_by: discoverParams.sortBy,
            with_type: 2,
            with_status: 3
        });

        const toAdd = lastDiscover
            .results
            .slice(0, discoverParams.limit && discoverParams.limit - miniseries.length)
            .map<Media>(r => ({ id: r.id, type: 'miniseries' }));

        miniseries.push(...toAdd);
    }

    console.log("[DISCOVER.DISCOVER-MINISERIES] End");

    return miniseries;
}
