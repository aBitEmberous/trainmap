import points from "@/static_data/points.json";
import { writeFileSync } from "node:fs";
import path from "node:path";

const map: { [key: string]: string } = {};

points.forEach((point) => {
	if (point.classification != "Station") return;
	map[point.commerciallongnamefrench] = point.commerciallongnamedutch;
});

writeFileSync(path.join(__dirname, `./nl.json`), JSON.stringify(map, null, 2), {
	encoding: "utf8",
});
