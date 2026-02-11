


import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import { Route } from 'gtfs';
import { transit_realtime } from 'gtfs-realtime-bindings';
import { Icon } from 'leaflet';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Marker } from 'react-leaflet';

const IconMap: {[key:string]: Icon} = {
    "IC":   new Icon({
                iconUrl: "/icons/ic.png",
                iconSize: [32,32],
                iconAnchor: [16, 16],
            })
}


interface EntityData extends transit_realtime.IFeedEntity {
    route: Route
}

export interface TrainMarkerProps extends ComponentProps {
    e: EntityData
}

export function TrainMarker({restyle, e}:TrainMarkerProps) {
    const [isActive, setIsActive] = useState(false)

    const router = useRouter();

    useEffect(() => {
        setIsActive(router.asPath.includes(e.id as string))
    }, [router.pathname])

    return(
        <Marker
            key={e.id}
            eventHandlers={{
                click: () => router.push("/train/"+e.id),
            }}
            position={[
                e.vehicle?.position?.latitude || 0,
                e.vehicle?.position?.longitude || 0,
            ]}
            icon={
                new Icon({
                    iconUrl: "/icons/train.png",
                    iconSize:  isActive ? [48,48] : [24, 24],
                    iconAnchor: isActive ? [24,24] : [12, 12],
                })
            }
        >
        </Marker>
    )
}

