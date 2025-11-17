import { Airport } from "@/src/domain/entities/Airport";
import { AirportRepository } from "@/src/domain/repository/AirportRepository";

export class GetAirportByIdUseCase {
  constructor(private repository: AirportRepository) {}

  async execute(id: string): Promise<Airport | null> {
    return await this.repository.getByIata(id);
  }
}

