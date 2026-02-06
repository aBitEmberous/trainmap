import { cache } from "@/lib/cache";
import GtfsRealtimeBindings from "gtfs-realtime-bindings";
import { NextApiRequest, NextApiResponse } from "next";

interface RealtimePositionData {
	features: {
		geometry: {
			coordinates: Array<number>;
			type: string;
		};
		id: string;
		properties: {
			name_end: string;
			name_start: string;
			ptcarid_end: string;
			ptcarid_start: string;
			trip_headsign: string;
			trip_id: string;
		};
		type: string;
	}[];
	type: string;
}

export default async function Test(req: NextApiRequest, res: NextApiResponse) {
	let feed = cache.tryGetCachedEntry();
	if (feed) {
		res.status(200).json({ ...feed.feed });
		return;
	}

	// https://data.gtfs.be/sncb/gtfs/tripUpdates.pb
	// https://api.mobilitytwin.brussels/sncb/gtfs-realtime

	const response = await fetch(
		"https://data.gtfs.be/sncb/gtfs/tripUpdates.pb",
	);
	const buffer = await response.arrayBuffer();
	let data = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
		new Uint8Array(buffer),
	);

	const realtimePositionsResponse = await fetch(
		"https://api.mobilitytwin.brussels/sncb/vehicle-position",
		{
			headers: {
				Authorization: "Bearer " + process.env.TOKEN,
			},
		},
	);
	const realtimePositionData =
		(await realtimePositionsResponse.json()) as RealtimePositionData;

	const positionMappedData = data.entity.map((e) => {
		const rlPos = realtimePositionData.features.find(
			(f) =>
				f.properties.trip_id == e.id && f.geometry.coordinates[1] != 0,
		);
		return {
			...e,
			vehicle: {
				position: {
					latitude: rlPos?.geometry.coordinates[1] || 0,
					longitude: rlPos?.geometry.coordinates[0] || 0,
				},
			},
		};
	});

	data.entity = positionMappedData;

	cache.setCachedEntry(data);

	res.status(200).json({ ...data });
	return;
}
