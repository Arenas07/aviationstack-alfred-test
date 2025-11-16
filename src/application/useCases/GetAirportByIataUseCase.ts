import { Airport } from "@/src/domain/entities/Airport";
import { AirportRepository } from "@/src/domain/repository/AirportRepository";


export class GetAirportByIataUsecase {
  constructor(private repository: AirportRepository) {}

  async execute(iata: string): Promise<Airport | null> {
    const result = await this.repository.getByIata(iata);
    return result;
  }
}
