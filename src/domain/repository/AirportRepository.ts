import { Airport } from "../entities/Airport";

export interface AirportRepository {


  getAll(): Promise<Airport[]>;

  getByIata(iata: string): Promise<Airport>;
}