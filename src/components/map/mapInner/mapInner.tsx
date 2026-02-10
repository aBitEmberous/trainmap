import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import classes from "./mapInner.module.scss";

import "leaflet/dist/leaflet.css";
import "leaflet/dist/leaflet.js";
import "leaflet/dist/leaflet-src.js";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Icon } from "leaflet";
import { GeoJSON } from "react-leaflet/GeoJSON";
import useSWR from "swr";
import { transit_realtime } from "gtfs-realtime-bindings";
import { fetcher } from "@/lib/fetcher";
import { TrainMarker } from "../trainMarker/trainMarker";

export interface MapProps extends ComponentProps {}

export function MapInner({ restyle }: MapProps) {
	const styles = Restyle(classes, restyle);
	const { data: feed, isLoading } = useSWR<transit_realtime.FeedMessage>(
		"/api/test",
		fetcher,
		{
			refreshInterval: 30000,
		},
	);

	const mapped = feed?.entity?.map((e) => {
		if (e.vehicle) {
			if (
				e.vehicle.position?.latitude == 0 &&
				e.vehicle.position.longitude == 0
			)
				return;
			return (
				<TrainMarker e={e}/>
			);
		}

		return;
	});

	if(isLoading) return

	return (
		<MapContainer
			id="map"
			className={styles.root}
			center={[50.496484489502656, 4.575533698773026]}
			zoom={8}
		>
			<GeoJSON data={feed?.vehicles}/>
			<TileLayer
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
				url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
			/>
			{mapped}
		</MapContainer>
	);
}
