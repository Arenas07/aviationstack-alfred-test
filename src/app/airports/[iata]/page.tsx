import { GetAirportByIataUsecase } from "@/src/application/useCases/GetAirportByIataUseCase";
import AirportDetailLayout from "@/src/components/airport-detail/AirportDetailLayout";
import { AirportRepositoryImpl } from "@/src/infrastructure/repositories/AirportRepositoryImpl";

export default async function AirportDetailPage(props: any) {

  const { iata } = await props.params;


  const repo = new AirportRepositoryImpl();
  const getAirport = new GetAirportByIataUsecase(repo);

  const airportEntity = await getAirport.execute(iata);

  if (!airportEntity) {
    return (
      <div className="w-full text-center text-red-400 mt-10">
        Aeropuerto no encontrado.
      </div>
    );
  }

  const airportPlain = JSON.parse(JSON.stringify(airportEntity));

  return <AirportDetailLayout airport={airportPlain} />;
}
