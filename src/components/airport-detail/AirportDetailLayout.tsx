import { Airport } from "@/src/domain/entities/Airport";
import AirportTabs from "./AirportTabs";
import TabGeneral from "./TabGeneral";
import TabUbicacion from "./TabUbicacion";
import TabTimezone from "./TabTimezone";
import TabEstadisticas from "./TabEstadisticas";

interface Props {
  airport: Airport;
}

export default function AirportDetailLayout({ airport }: Props) {

  const tabs = [
  { id: "general", label: "General", content: <TabGeneral airport={airport} /> },
  { id: "ubicacion", label: "Ubicación", content: <TabUbicacion airport={airport} /> },
  { id: "zona", label: "Zona Horaria", content: <TabTimezone airport={airport} /> },
  { id: "stats", label: "Estadísticas", content: <TabEstadisticas airport={airport} /> },
];


  return (
    <>
    <div
      className="w-full bg-cover bg-center bg-no-repeat bg-fixed min-h-screen"
      style={{
        backgroundImage: `url('/airport/bea113027c09640324de5127b79e9be39ddf4e5a.jpg')`,
      }}
    >
      <div className="backdrop-blur-sm bg-black/20 min-h-screen">
        <h1 className="text-5xl text-center font-bold mb-8 pt-16 text-white drop-shadow-xl">
          {airport.name}
        </h1>

        <AirportTabs tabs={tabs} />
      </div>
    </div>
    </>
  );
}
