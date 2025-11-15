import { createSlugFromFlight } from "@/src/util/hashSlug";

export interface DepartureInfo {
  airport: string | null;
  timezone: string | null;
  iata: string | null;
  icao: string | null;
}

export interface ArrivalInfo {
  airport: string | null;
  timezone: string | null;
  iata: string | null;
  icao: string | null;
}

export interface AirlineInfo {
  name: string | null;
  iata: string | null;
  icao: string | null;
}

export interface CodeSharedInfo {
  airline_name: string | null;
  airline_iata: string | null;
  airline_icao: string | null;
  flight_number: string | null;
  flight_iata: string | null;
  flight_icao: string | null;
}

export interface FlightInfo {
  number: string | null;
  iata: string | null;
  icao: string | null;
  codeshared: CodeSharedInfo | null;
}

export interface FlightData {
  flight_date: string;
  flight_status: string;
  departure: DepartureInfo;
  arrival: ArrivalInfo;
  airline: AirlineInfo;
  flight: FlightInfo;
}

export class Airport {
  id: string;

  flight_date: string;
  flight_status: string;

  departure: DepartureInfo;
  arrival: ArrivalInfo;
  airline: AirlineInfo;
  flight: FlightInfo;

  constructor(data: FlightData) {
    this.flight_date = data.flight_date;
    this.flight_status = data.flight_status;
    this.departure = data.departure;
    this.arrival = data.arrival;
    this.airline = data.airline;
    this.flight = data.flight;

    this.id = createSlugFromFlight(data);
  }
}
