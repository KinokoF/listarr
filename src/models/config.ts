import { CountryISO3166_1, DiscoverMovieSortBy, DiscoverTVSortBy } from "@lorenzopant/tmdb";

interface Env {
    tmdbToken: string;
    region: CountryISO3166_1;
}

interface DiscoverParams {
    enabled: boolean;
    voteAvgGte?: number;
    voteCountGte?: number;
    limit?: number;
}

export interface DiscoverMoviesParams extends DiscoverParams {
    sortBy?: DiscoverMovieSortBy;
}

export interface DiscoverTvsParams extends DiscoverParams {
    sortBy?: DiscoverTVSortBy;
}

export interface Discover {
    movies?: DiscoverMoviesParams;
    miniseries?: DiscoverTvsParams;
    tvs?: DiscoverTvsParams;
}

interface OutputParams {
    enabled: boolean;
}

export interface TmdbListParams extends OutputParams {
    id: number;
}

export interface DirParams extends OutputParams {
    dir: string;
}

export interface Output {
    tmdbList?: TmdbListParams;
    stevenluCustom?: DirParams;
    customList?: DirParams;
}

export interface Config {
    env: Env;
    discover: Discover;
    output: Output;
}