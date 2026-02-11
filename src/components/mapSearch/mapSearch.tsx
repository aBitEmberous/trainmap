
import {useIntl} from 'react-intl'

import {ComponentProps, Restyle} from '@violetweb/ui/lib/restyler';
import classes from './mapSearch.module.scss'
import Icon from '@violetweb/ui/components/icon/icon';
import { Form } from '@violetweb/ui';
import { useMap } from 'react-leaflet';
import { useRouter } from 'next/router';

export interface MapSearchProps extends ComponentProps {}

export function MapSearch({restyle}:MapSearchProps) {
	const styles = Restyle(classes,restyle)
    const {formatMessage} = useIntl();

    const map = useMap();
    const router = useRouter();

    const onSubmit = (e:FormData) => {
        const search = e.get("search") as string;
        if(!search) return;

        const el = document.querySelector(`[data-trip-short="${search}"]`)
        if(!el) return;

        const lat = Number(el.getAttribute("data-lat"));
        const long = Number(el.getAttribute("data-long"));
        const id  = el.getAttribute("data-trip")
        
        map.setView([lat,long])
        router.push("/train/"+id)
    }
	

    return <div className={styles.root} >
        <Form id="search-form" restyle={{root: styles.form}} hideSubmit={true} onSubmit={onSubmit}>
            <input type="number" name="search" className={styles.input}/>
            <button type="submit"><Icon name="bx-search"/></button>
        </Form>
    </div>
}

