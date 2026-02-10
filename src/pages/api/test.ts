import { cache } from "@/lib/cache";
import { addHours, addMinutes, getUnixTime } from "date-fns";
import GtfsRealtimeBindings, { transit_realtime } from "gtfs-realtime-bindings";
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

	// console.log(Math.floor(getUnixTime(new Date(Date.now()+3600))))
	console.log(getUnixTime(new Date()))

	const realtimePositionsResponse = await fetch(
		`https://api.mobilitytwin.brussels/sncb/vehicle-position?timestamp=${getUnixTime(new Date())}`,
		{
			headers: {
				Authorization: "Bearer " + process.env.TOKEN,
			},
		},
	);
	const realtimePositionData =
		(await realtimePositionsResponse.json()) as RealtimePositionData;

	console.log(realtimePositionData)
	// const positionMappedData = data.entity.map((e) => {
	// 	const rlPos = realtimePositionData.features.find(
	// 		(f) =>
	// 			f.properties.trip_id == e.id && f.geometry.coordinates[1] != 0,
	// 	);
	// 	return {
	// 		...e,
	// 		vehicle: {
	// 			position: {
	// 				latitude: rlPos?.geometry.coordinates[1] || 0,
	// 				longitude: rlPos?.geometry.coordinates[0] || 0,
	// 			},
	// 		},
	// 	};
	// });

	const positionMappedData = realtimePositionData.features.map((e) => {
		return {
			id: e.properties.trip_id,
			vehicle: {
				trip: {
					tripId: e.properties.trip_id,
				},
				position: {
					latitude: e.geometry.coordinates[1] || 0,
					longitude: e.geometry.coordinates[0] || 0,
				},
			},
		} satisfies transit_realtime.IFeedEntity;
	});

	data.entity = positionMappedData;
	//@ts-ignore
	// data.vehicles = realtimePositionData

	cache.setCachedEntry(data);

	res.status(200).json({ ...data, });
	return;
}
