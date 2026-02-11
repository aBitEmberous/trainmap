
import {useIntl} from 'react-intl'

import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import classes from './trainSchedule.module.scss'
import { StopTime } from 'gtfs';

export interface TrainScheduleProps extends ComponentProps {
    stops: StopTime[];
}

export function TrainSchedule({restyle, stops}:TrainScheduleProps) {
	const styles = Restyle(classes,restyle)
    const {formatMessage} = useIntl();

    const now = new Date();
    const nowInSeconds = ((now.getHours() * 60 * 60) + (now.getMinutes() * 60) + now.getSeconds()) - (3600*0)

    const mapped = stops.map(s => {
        //@ts-ignore
        const delayTimestamp = s.departure_timestamp_delay as number
        //@ts-ignore
        const delay = Math.round((delayTimestamp - s.departure_timestamp as number)) / 60
        let splitTime = s.arrival_time?.split(":00") || [];
        
        if(splitTime[0].length == 2) {
            splitTime[1] = "00";
            splitTime[2] = "00"
        }
        splitTime.pop();

        
        return <div className={styles.stop}>
            <div className={s.departure_timestamp as number < nowInSeconds ? styles.stopTitlePast: styles.stopTitle}>
                <span>{splitTime.join(":")}</span>
                <span>{delay > 0? "+" : delay < 0? "-" : ""}{delay != 0 && delay}</span>
                <span>{s.stop_headsign}</span>

            </div>
        </div>
    })
	

    return <div className={styles.root} >
        {mapped}
    </div>
}

