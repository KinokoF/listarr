import { auth } from "./auth/auth.js";
import { config } from "./config.js";
import { discover } from "./discover/discover.js";
import { output } from "./output/output.js";

if (process.argv.includes("auth")) {
    await auth();
} else {
    console.log("[MAIN] Start");

    const medias = await discover(config.discover);

    await output(medias, config.output);

    console.log("[MAIN] End");
}
