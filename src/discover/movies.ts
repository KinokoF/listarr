import moment from "moment";
import { tmdb } from "../clients/tmdb.js";
import { DiscoverMoviesParams } from "../models/config.js";
import { Media } from "../models/media.js";

export async function discoverMovies(discoverParams: DiscoverMoviesParams): Promise<Media[]> {
    console.log("[DISCOVER.DISCOVER-MOVIES] Start");

    const movies: Media[] = [];
    const releaseDate = moment().format('YYYY-MM-DD');
    let lastDiscover;

    for (
        let page = 1;
        (!lastDiscover || page <= lastDiscover.total_pages) &&
        (!discoverParams.limit || movies.length < discoverParams.limit);
        page++
    ) {
        console.log(`[DISCOVER.DISCOVER-MOVIES] Processing page ${page}...`);

        lastDiscover = await tmdb.discover.movie({
            "release_date.lte": releaseDate,
            "vote_average.gte": discoverParams.voteAvgGte,
            "vote_count.gte": discoverParams.voteCountGte,
            page,
            sort_by: discoverParams.sortBy,
            // with_release_type: "4,5,6",
        });

        for (const result of lastDiscover.results) {
            if (movies.some(m => m.id === result.id)) {
                continue;
            }

            const movie = await tmdb.movies.details({ movie_id: result.id });
            let ids: number[];

            if (movie.belongs_to_collection) {
                const collection = await tmdb.collections.details({ collection_id: movie.belongs_to_collection.id });

                ids = collection.parts
                    .filter(p => p.release_date !== '' && p.release_date <= releaseDate)
                    .map(p => p.id);
            } else {
                ids = [result.id];
            }

            if (!discoverParams.limit || movies.length + ids.length <= discoverParams.limit) {
                const toAdd = ids.map<Media>(id => ({ id, type: 'movie' }));

                movies.push(...toAdd);

                if (movies.length === discoverParams.limit) {
                    break;
                }
            }
        }
    }

    console.log("[DISCOVER.DISCOVER-MOVIES] End");

    return movies;
}
