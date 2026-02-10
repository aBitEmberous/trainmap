    interface StationToStationData {
        geo_shape: {
            type:string;
            geometry: {
                coordinates: [number,number][]
                type: string
            };
        }
        stationfrom_id: string;
        stationfrom_name: string;
        stationto_id: string;
        stationto_name: string;
        length: number;
        geo_point_2d: {
            lon: number;
            lat: number;
        }
    }