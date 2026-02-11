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

interface TrainCompositionData {
    composition: Segments
}

export interface Origin {
  "@id": string
  id: string
  name: string
  locationX: string
  locationY: string
  standardname: string
}

export interface Destination {
  "@id": string
  id: string
  name: string
  locationX: string
  locationY: string
  standardname: string
}

export interface MaterialType {
  parent_type: string
  sub_type: string
  orientation: string
}

export interface UnitItem {
  id: string
  materialType: MaterialType
  hasToilets: string
  hasSecondClassOutlets: string
  hasFirstClassOutlets: string
  hasHeating: string
  hasAirco: string
  materialNumber: string
  tractionType: string
  canPassToNextUnit: string
  seatsFirstClass: string
  seatsCoupeFirstClass: string
  standingPlacesFirstClass: string
  seatsSecondClass: string
  seatsCoupeSecondClass: string
  standingPlacesSecondClass: string
  lengthInMeter: string
  hasSemiAutomaticInteriorDoors: string
  materialSubTypeName: string
  tractionPosition: string
  hasPrmSection: string
  hasPriorityPlaces: string
  hasBikeSection: string
}

export interface Units {
  number: string
  unit: UnitItem[]
}

export interface Composition1 {
  source: string
  units: Units
}

export interface SegmentItem {
  id: string
  origin: Origin
  destination: Destination
  composition: Composition1
}

export interface Segments {
  number: string
  segments: {
    segment:  SegmentItem[]
  }
}

export interface Composition {
  segments: Segments
}

export interface Root {
  version: string
  timestamp: string
  composition: Composition
}