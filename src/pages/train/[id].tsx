import NoSSR from "@/components/noSSR/noSSR";
import Head from "next/head";
import { useIntl } from "react-intl";
import { Map } from "@/components/map";
import { ReactNode, useEffect } from "react";
import { MapLayout } from "@/components/layout/mapLayout/mapLayout";
import { useMapContext } from "@/contexts/mapContext";
import { useOnce } from "@/hooks/useOnce";
import { GetServerSideProps, InferGetServerSidePropsType } from "next";

export default function TrainId({trip, route}: InferGetServerSidePropsType<typeof getServerSideProps>) {
    const { formatMessage } = useIntl();
    const {setShowSidebar} = useMapContext();
    console.log(trip)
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

            <pre>
                {JSON.stringify(trip,null,2)}
                {JSON.stringify(route,null,2)}
            </pre>
        </>
    );
}

export const getServerSideProps = (async (context) => {

    if(!context?.params?.id) return {
        notFound: true
    }


    const config = await import("@/gtfs.json");
    const gtfsLib = await import("gtfs");
    
    const db = gtfsLib.openDb(config);
    const trips = gtfsLib.getTrips({
        trip_id: context.params.id
    })

    const routes = gtfsLib.getRoutes({
        route_id: trips[0].route_id
    })
    gtfsLib.closeDb(db);

    return {
        props: {
            trip: trips[0],
            route: routes[0]
        }
    }
}) satisfies GetServerSideProps<{}>