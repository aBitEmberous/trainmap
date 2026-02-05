import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import NoSSR from "../noSSR/noSSR";
import dynamic from "next/dynamic";
import useSWR from "swr";
import { transit_realtime } from "gtfs-realtime-bindings";
import { useEffect, useState } from "react";

export interface MapProps extends ComponentProps {}

export function Map({ restyle }: MapProps) {
	// const { data, isLoading, error } =
	// 	useSWR<transit_realtime.FeedMessage>("/api/test");

	const LazyMap = dynamic(
		() => import("@/components/mapInner").then((v) => v.MapInner),
		{
			ssr: false,
			loading: () => <p>Loading...</p>,
		},
	);
	return (
		<NoSSR>
			<LazyMap />
		</NoSSR>
	);
}
