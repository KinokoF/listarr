import { Output } from "../models/config.js";
import { Media } from "../models/media.js";
import { syncTmdbList } from "./sync-tmdb-list.js";
import { writeCustomList } from "./write-custom-list.js";
import { writeStevenluCustom } from "./write-stevenlu-custom.js";

export async function output(medias: Media[], output: Output) {
    console.log('[OUTPUT] Start');

    if (output.tmdbList?.enabled) {
        await syncTmdbList(medias, output.tmdbList);
    }

    if (output.stevenluCustom?.enabled) {
        await writeStevenluCustom(medias, output.stevenluCustom);
    }

    if (output.customList?.enabled) {
        writeCustomList(medias, output.customList);
    }

    console.log('[OUTPUT] End');
}