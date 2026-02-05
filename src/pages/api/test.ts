import { cache } from "@/lib/cache";
import GtfsRealtimeBindings from "gtfs-realtime-bindings";
import { NextApiRequest, NextApiResponse } from "next";

export default async function Test(req: NextApiRequest, res: NextApiResponse) {
	let feed = cache.tryGetCachedEntry();
	if (feed) {
		res.status(200).json({ ...feed.feed });
		return;
	}

	const response = await fetch(
		"https://gtfs.ovapi.nl/nl/vehiclePositions.pb",
	);
	const buffer = await response.arrayBuffer();
	const data = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
		new Uint8Array(buffer),
	);

	cache.setCachedEntry(data);

	res.status(200).json({ ...data });
	return;
}
