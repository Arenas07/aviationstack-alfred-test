import { AirportRepository } from "@/src/domain/repository/AirportRepository";
import { Airport, AirportData } from "@/src/domain/entities/Airport";
import { AirportAPI } from "../api/airport.api";

export class AirportRepositoryImpl implements AirportRepository {

  async getAll(): Promise<Airport[]> {
    const raw = await AirportAPI.getAll();
    const list = raw.data || [];
    return list.map((item: AirportData) => new Airport(item));
  }

  async getByIata(iata: string): Promise<Airport | null> {
    const raw = await AirportAPI.getByIata(iata);
    const list = raw.data || [];
    if (!list.length) return null;
    return new Airport(list[0]);
  }


}
