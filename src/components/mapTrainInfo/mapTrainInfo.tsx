
import {useIntl} from 'react-intl'

import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import classes from './mapTrainInfo.module.scss'
import { Route, Trip } from 'gtfs';

export interface MapTrainInfoProps extends ComponentProps {
    trip: Trip;
    route: Route;
}

export function MapTrainInfo({restyle, trip, route}:MapTrainInfoProps) {
	const styles = Restyle(classes,restyle)
    const {formatMessage} = useIntl();
	

    return <div className={styles.root} >
        <div className={styles.preTitle}>
            {route.agency_id}
        </div> 
        <h1>{route.route_short_name} {trip.trip_short_name} {formatMessage({id: "traininfo.to"})} {trip.trip_headsign}</h1>
    </div>
}

