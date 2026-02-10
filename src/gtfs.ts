import { importGtfs } from "gtfs";
import { readFile } from "fs/promises";
import path from "node:path";
import dotenv from "dotenv";
import { isSameDay } from "date-fns";
import { writeFile } from "node:fs/promises";

dotenv.config();

async function main() {
	try {
		const lastUpdated = JSON.parse(
			await readFile(
				path.join(process.cwd(), "gtfs_updated.json"),
				"utf-8",
			),
		);
		if (isSameDay(new Date(lastUpdated?.date || 0), new Date())) {
			return;
		}
	} catch {}

	const config = JSON.parse(
		await readFile(path.join(import.meta.dirname, "gtfs.json"), "utf-8"),
	);

	config.agencies[0].headers["Authorization"] = `Bearer ${process.env.TOKEN}`;
	console.log(config.agencies);

	await importGtfs(config);

	await writeFile(
		path.join(process.cwd(), "gtfs_updated.json"),
		JSON.stringify({ date: new Date().toString() }),
	);
}

await main();
