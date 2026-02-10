import { cache } from "@/lib/cache";
import { addHours, addMinutes, getUnixTime } from "date-fns";
import GtfsRealtimeBindings, { transit_realtime } from "gtfs-realtime-bindings";
import { NextApiRequest, NextApiResponse } from "next";

import points from "@/static_data/points.json"
import station_to_station from "@/static_data/station_to_station.json"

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

export default async function Map(req: NextApiRequest, res: NextApiResponse) {
    const response = await fetch(
        "https://data.gtfs.be/sncb/gtfs/tripUpdates.pb",
    );
    const buffer = await response.arrayBuffer();
    let data = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
        new Uint8Array(buffer),
    );

    const mappedData = data.entity.map(e => {

    })


    res.status(200).json({ ...data, });
    return;
}
