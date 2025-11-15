
import { AirportRepository } from "@/src/domain/repository/AirportRepository";
import { Airport } from "@/src/domain/entities/Airport";
import { AirportAPI } from "../api/airport.api";

export class AirportRepositoryImpl implements AirportRepository {

  async getAll(): Promise<Airport[]> {
    const data = await AirportAPI.getAll();

    const list = data.data || [];

    return list.map((flightData: any) => new Airport(flightData));
  }

  async getByIata(iata: string): Promise<Airport> {
    const data = await AirportAPI.getByIata(iata);

    const item = data.data?.[0];

    if (!item) {
      throw new Error(`No se encontró un vuelo/aeropuerto con IATA: ${iata}`);
    }

    return new Airport(item);
  }
}
