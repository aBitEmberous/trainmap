import NoSSR from "@/components/noSSR/noSSR";
import Head from "next/head";
import { useIntl } from "react-intl";
import { Map } from "@/components/map";
import { ReactNode, useEffect } from "react";
import { MapLayout } from "@/components/layout/mapLayout/mapLayout";
import { useMapContext } from "@/contexts/mapContext";
import { useOnce } from "@/hooks/useOnce";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { MapTrainInfo } from "@/components/mapTrainInfo";
import GtfsRealtimeBindings, { transit_realtime } from "gtfs-realtime-bindings";

export default function TrainId({trip, route, stops}: InferGetServerSidePropsType<typeof getServerSideProps>) {
    const { formatMessage } = useIntl();

    return (
        <>
            <Head>
                <title>{formatMessage({ id: "seo.home.title" })}</title>
                <meta
                    name="description"
                    content={formatMessage({ id: "seo.home.description" })}
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <MapTrainInfo trip={trip} route={route} stops={stops}/>
        </>
    );
}

export const getServerSideProps = (async (context) => {

    if(!context?.params?.id) return {
        notFound: true
    }

    const response = await fetch(
        "https://data.gtfs.be/sncb/gtfs/tripUpdates.pb",
    );
    const buffer = await response.arrayBuffer();
    let data = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
        new Uint8Array(buffer),
    );

    const tripUpdate = data.entity.find(e => e.tripUpdate?.trip.tripId == context?.params?.id);

    const config = await import("@/gtfs.json");
    const gtfsLib = await import("gtfs");
    
    const db = gtfsLib.openDb(config);
    const trips = gtfsLib.getTrips({
        trip_id: context.params.id
    })

    const routes = gtfsLib.getRoutes({
        route_id: trips[0].route_id
    })

    const stops = gtfsLib.getStoptimes({
        trip_id: context.params.id
    })

    const mappedStops = stops.map((s, ind) => {
        if(s.arrival_timestamp == s.departure_timestamp && ind != 0 && ind != (stops.length-1)) return;

        const stop = gtfsLib.getStops({
            stop_id: s.stop_id
        })[0]

        let delayTime:number|undefined = undefined;

        const update = tripUpdate?.tripUpdate?.stopTimeUpdate?.find(su => su.stopId == s.stop_id)
        if(update) {
            console.log(update.departure)
            //@ts-ignore
            delayTime = update.departure?.delay + s.departure_timestamp;
        }
        return {
            ...s,
            stop_headsign: stop.stop_name,
            departure_timestamp_delay: delayTime || s.departure_timestamp
        }
    })

    gtfsLib.closeDb(db);

    return {
        props: {
            trip: trips[0],
            route: routes[0],
            stops: mappedStops.filter(s => s != null)
        }
    }
}) satisfies GetServerSideProps<{}>