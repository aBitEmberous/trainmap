
import {useIntl} from 'react-intl'

import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import classes from './trainComposition.module.scss'
import useSWR from 'swr';
import { fetcher } from '@/lib/fetcher';
import { Route, Trip } from 'gtfs';

import composition from "@/static_data/composition.json"
import { TrainCompositionData } from '../../../types';
import { ReactNode } from 'react';
import { Loading } from '@violetweb/ui';

export interface TrainCompositionProps extends ComponentProps {
        trip: Trip;
    route: Route;
}

export function TrainComposition({restyle, route, trip}:TrainCompositionProps) {

    const {data, isLoading} = useSWR<TrainCompositionData>(`https://api.irail.be/v1/composition/?format=json&id=${route.route_short_name}${trip.trip_short_name}`, fetcher, {
        revalidateOnFocus: false
    })

	const styles = Restyle(classes,restyle)
    const {formatMessage} = useIntl();

    const images:ReactNode[] = [];

    if(isLoading) return <div className={styles.loading}><Loading mode="fill"/></div>
    if(!data?.composition.segments.segment) return 

    const mapped = data.composition.segments.segment.forEach(s => {
        const mappedUnits = s.composition.units.unit.forEach((u,i) => {
            
            //@ts-ignore
            const test = composition[u.materialType.parent_type];
            if(!test) return;

            //@ts-ignore
            let src = composition[u.materialType.parent_type].middle
            if(u.seatsFirstClass != "0") {
                //@ts-ignore
                src = composition[u.materialType.parent_type].firstclass
            }
            if(i == 0) {
                //@ts-ignore
                src = composition[u.materialType.parent_type].front
            }
            if(i == s.composition.units.unit.length-1) {
                //@ts-ignore
                src = composition[u.materialType.parent_type].back
            }
            if(!src) {
                console.log(u.materialType.parent_type, "nothing")
            }

            images.push(<img src={src}/>)
        })
    })

    if(images.length == 0) return <div className={styles.failed}>
        {formatMessage({id: "traincomposition.failed"})}
    </div>


    return <div className={styles.root} >
        {images}
    </div>
}

