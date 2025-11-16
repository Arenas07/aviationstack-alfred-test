import { AirportRepositoryImpl } from "@/src/infrastructure/repositories/AirportRepositoryImpl";
import { GetAirportByIdUseCase } from "@/src/application/useCases/GetAirportByIdUseCase";
import { GetAirportByIataUsecase } from "@/src/application/useCases/GetAirportByIataUseCase";

export default async function AirportDetailPage({ params }: { params: { id: string } }) {

  const { id } = params;

  const repo = new AirportRepositoryImpl();
  const useCase = new GetAirportByIataUsecase(repo);
  const airport = await useCase.execute(id);

  if (!airport) {
    return <div className="p-10 text-white">No se encontró información del aeropuerto.</div>;
  }

  return (
    <div className="p-10 text-white space-y-2">
      <h1 className="text-4xl font-bold mb-4">{airport.name}</h1>

      <p><strong>IATA:</strong> {airport.iata}</p>
      <p><strong>ICAO:</strong> {airport.icao}</p>
      <p><strong>Ciudad (IATA):</strong> {airport.cityIata}</p>
      <p><strong>País:</strong> {airport.countryName}</p>
      <p><strong>GMT:</strong> {airport.gmt}</p>
      <p><strong>Latitud:</strong> {airport.latitude}</p>
      <p><strong>Longitud:</strong> {airport.longitude}</p>
      <p><strong>Timezone:</strong> {airport.timezone}</p>
    </div>
  );
}
