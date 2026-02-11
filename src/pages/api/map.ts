import { cache } from "@/lib/cache";
import { addHours, addMinutes, format, getSeconds, getUnixTime, setSeconds, startOfDay } from "date-fns";
import GtfsRealtimeBindings, { transit_realtime } from "gtfs-realtime-bindings";
import { NextApiRequest, NextApiResponse } from "next";

import points from "@/static_data/points.json"
import station_to_station from "@/static_data/station_to_station.json"
import config from "@/gtfs.json"
import { closeDb, getRoutes, getStops, getStoptimes, getTrips, openDb } from "gtfs";

export default async function Map(req: NextApiRequest, res: NextApiResponse) {
    const feed = cache.tryGetCachedEntry()
    if(feed) {
        return res.status(200).json({ ...feed.feed });
    }

    const response = await fetch(
        "https://data.gtfs.be/sncb/gtfs/tripUpdates.pb",
    );
    const buffer = await response.arrayBuffer();
    let data = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
        new Uint8Array(buffer),
    );

    const now = new Date();
    const nowInSeconds = ((now.getHours() * 60 * 60) + (now.getMinutes() * 60) + now.getSeconds()) - (3600*0)

    const gtfsDb = openDb(config)
    const mappedData = data.entity.map(e => {
        if(!e.tripUpdate) return;

        const {tripId} = e.tripUpdate.trip
        if(!tripId) return;

        const trip = getTrips({
            trip_id: tripId
        })[0]

        const route = getRoutes({
            route_id: trip.route_id
        })[0]

        const stopTimes = getStoptimes({
            trip_id: tripId
        })

        const stops = stopTimes.map(s => {
            const stop = getStops({
                stop_id: s.stop_id
            })[0]

            return {
                ...s,
                stop_info: {
                    ...stop
                }
            }
        })

        //TODO: implement better handling for delays..

        let prevStop = stops.filter(s => s.departure_timestamp as number < nowInSeconds).pop();

        let nextStop = stops.filter(s => s.arrival_timestamp as number > nowInSeconds)[0]

        // trip has not started
        if(!prevStop) return;
        // trip has likely ended
        if(!nextStop) return;

        const prevStopPointData = points.find(p => p.commerciallongnamefrench == prevStop.stop_info.stop_name?.split(" ")[0]);
        const nextStopPointData = points.find(p => p.commerciallongnamefrench == nextStop.stop_info.stop_name?.split(" ")[0]);

        if(!prevStopPointData || !nextStopPointData) {
            // there is likely a mistake in how data is formatted, fix it later..
            console.log(prevStop.stop_info.stop_name, prevStop.stop_id, prevStopPointData?.shortnamedutch, nextStop.stop_info.stop_name, prevStop.stop_id, nextStopPointData?.shortnamedutch);
            return;
        }


        // @ts-ignore
        const shapeData:StationToStationData = station_to_station.find(st => st.stationfrom_id == prevStopPointData.ptcarid && st.stationto_id == nextStopPointData.ptcarid)
        if(!shapeData) {
            // route is not in dataset, needs to be custom-made.... (kill me)
            return;
        }

        const shapePointsLength = shapeData.geo_shape.geometry.coordinates.length - 1;
        
        const prevDepartureTime = e.tripUpdate.stopTimeUpdate?.find(su => su.stopId == prevStop.stop_id)?.arrival?.time as number || prevStop.departure_timestamp as number;
        const nextArrivalTime = e.tripUpdate.stopTimeUpdate?.find(su => su.stopId == nextStop.stop_id)?.arrival?.time as number || nextStop.arrival_timestamp as number;

        const difference = nextArrivalTime - prevDepartureTime;
        const currentDifference = nextArrivalTime - nowInSeconds;

        const multiplier = (difference - currentDifference) / difference;
        const index = Math.floor(shapePointsLength * (multiplier > 0 ? multiplier : 1));

        return {
            id: e.tripUpdate.trip.tripId,
            tripUpdate: {
                ...e.tripUpdate
            },
            vehicle: {
                trip: {
                    tripId: e.tripUpdate.trip.tripId,
                },
                position: {
                    latitude: shapeData.geo_shape.geometry.coordinates[index][1] || shapeData.geo_shape.geometry.coordinates[shapePointsLength][1] ,
                    longitude: shapeData.geo_shape.geometry.coordinates[index][0] || shapeData.geo_shape.geometry.coordinates[shapePointsLength][0]
                }
            },
            route: {
                ...route
            },
            trip_short_name: trip.trip_short_name
        }
    })

    closeDb(gtfsDb)

    const responseData = { feed: {
        entity: mappedData.filter(m => m != undefined)
    }, }

    //@ts-ignore
    cache.setCachedEntry(responseData);


    res.status(200).json(responseData);
    return;
}
