import { Airport } from "@/src/domain/entities/Airport";
import { AirportRepository } from "@/src/domain/repository/AirportRepository";


export class GetAirportByIataUseCase {

  constructor(private readonly repository: AirportRepository) {}

  async execute(iata: string): Promise<Airport> {
    return await this.repository.getByIata(iata);
  }
}
