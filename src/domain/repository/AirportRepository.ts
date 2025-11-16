import { Airport } from "../entities/Airport";

export interface AirportRepository {
  getByIata(iata: string): Promise<Airport | null>;
  getAll(): Promise<Airport[]>;
}
