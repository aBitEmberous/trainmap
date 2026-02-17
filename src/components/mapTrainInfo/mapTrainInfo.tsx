import { useIntl } from "react-intl";

import { ComponentProps, Restyle } from "@violetweb/ui/lib/restyler";
import classes from "./mapTrainInfo.module.scss";
import { Route, StopTime, Trip } from "gtfs";
import { TrainComposition } from "../trainComposition";
import { TrainSchedule } from "../trainSchedule";
import { Text } from "@violetweb/ui";

export interface MapTrainInfoProps extends ComponentProps {
	trip: Trip;
	route: Route;
	stops: StopTime[];
}

export function MapTrainInfo({
	restyle,
	trip,
	route,
	stops,
}: MapTrainInfoProps) {
	const styles = Restyle(classes, restyle);
	const { formatMessage } = useIntl();

	return (
		<div className={styles.root}>
			<div>
				<div className={styles.preTitle}>{route.agency_id}</div>
				<h1>
					{route.route_short_name} {trip.trip_short_name}{" "}
					{formatMessage({ id: "traininfo.to" })}{" "}
					<Text>{trip.trip_headsign}</Text>
				</h1>
			</div>

			<TrainComposition trip={trip} route={route} />
			<TrainSchedule stops={stops} />
		</div>
	);
}
