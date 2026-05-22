import { writeFileSync } from "fs";
import { DirParams } from "../models/config.js";
import { Media } from "../models/media.js";
import { TYPE_TO_FILENAME } from "../utils/constants.js";

export function writeCustomList(medias: Media[], dirParams: DirParams): void {
    console.log("[OUTPUT.WRITE-CUSTOM-LIST] Start");

    for (const [type, filename] of Object.entries(TYPE_TO_FILENAME)) {
        const path = dirParams.dir + filename;
        const items = medias
            .filter(m => m.type === type)
            .map(m => ({ id: m.id }));

        writeFileSync(path, JSON.stringify(items));

        console.log(`[OUTPUT.WRITE-CUSTOM-LIST] Wrote ${path}`);
    }

    console.log("[OUTPUT.WRITE-CUSTOM-LIST] End");
}
