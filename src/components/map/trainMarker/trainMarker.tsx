


import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import { Route } from 'gtfs';
import { transit_realtime } from 'gtfs-realtime-bindings';
import { DivIcon, Icon } from 'leaflet';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { Marker, useMap } from 'react-leaflet';
import classes from './trainMarker.module.scss'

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
    const styles = Restyle(classes,restyle)

    const [isActive, setIsActive] = useState(false)
    const map = useMap();

    const router = useRouter();

    useEffect(() => {
        setIsActive(router.asPath.includes(e.id as string))
    }, [router.asPath])

    return(
        <Marker
            key={e.id}
            eventHandlers={{
                click: () => {
                    map.setView([                
                        e.vehicle?.position?.latitude || 0,
                        e.vehicle?.position?.longitude || 0,]
                    )
                    router.push("/train/"+e.id)
                },
            }}
            position={[
                e.vehicle?.position?.latitude || 0,
                e.vehicle?.position?.longitude || 0,
            ]}
            icon={
                // new Icon({
                //     iconUrl: "/icons/train.png",
                //     iconSize:  isActive ? [48,48] : [24, 24],
                //     iconAnchor: isActive ? [24,24] : [12, 12],
                // })
                new DivIcon({
                    className: styles.icon,
                    html: `<div>${e.route.route_short_name}</div>`
                })
            }
        >

        </Marker>
    )
}

