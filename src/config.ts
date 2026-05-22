import { readFileSync } from "fs";
import { Config } from "./models/config.js";

const json = readFileSync("config.json", "utf8");

export const config: Config = JSON.parse(json);
