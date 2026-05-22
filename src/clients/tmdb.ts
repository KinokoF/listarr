import { TMDB } from "@lorenzopant/tmdb";
import { config } from "../config.js";

export const tmdb = new TMDB(
    config.env.tmdbToken,
    {
        rate_limit: true,
        region: config.env.region,
        retry: true,
    }
);
