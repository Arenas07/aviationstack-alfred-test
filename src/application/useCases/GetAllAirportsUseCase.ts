import { Airport } from "@/src/domain/entities/Airport";
import { AirportRepository } from "@/src/domain/repository/AirportRepository";

export class GetAllAirportsUseCase {

  constructor(private readonly repository: AirportRepository) {}

  async execute(): Promise<Airport[]> {
    return await this.repository.getAll();
  }
}