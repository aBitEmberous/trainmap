


import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import { transit_realtime } from 'gtfs-realtime-bindings';
import { Icon } from 'leaflet';
import { useRouter } from 'next/router';
import { Marker } from 'react-leaflet';


export interface TrainMarkerProps extends ComponentProps {
    e: transit_realtime.IFeedEntity
}

export function TrainMarker({restyle, e}:TrainMarkerProps) {

    const router = useRouter();
    console.log(e)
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
                    iconSize: [24, 24],
                    iconAnchor: [12, 12],
                })
            }
        >
        </Marker>
    )
}

