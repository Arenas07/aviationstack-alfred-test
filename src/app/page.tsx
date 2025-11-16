"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AirportRepositoryImpl } from "../infrastructure/repositories/AirportRepositoryImpl";
import { GetAllAirportsUseCase } from "../application/useCases/GetAllAirportsUseCase";
import { Airport } from "../domain/entities/Airport";
import { AirportCardProps } from "../components/home/AirportCard";
import AirportList from "../components/home/AirportList";
import SearchBar from "../components/home/SearchBar";
import { useAirportPagination } from "../store/useAirportPagination";

export default function Home() {
  const [airports, setAirports] = useState<Airport[]>([]);
  const [cards, setCards] = useState<AirportCardProps[]>([]);
  const [showSplash, setShowSplash] = useState(true);


  const { currentPage, itemsPerPage, setPage, reset } = useAirportPagination();

  // Fetch de datos
  useEffect(() => {
    async function fetchData() {
      const repo = new AirportRepositoryImpl();
      const useCase = new GetAllAirportsUseCase(repo);

      const data = await useCase.execute();
      setAirports(data);

      const mapped = data.map((item: Airport): AirportCardProps => ({
        id: item.id ?? "N/A",
        name: item.name ?? "Unknown Airport",
        timezone: item.timezone ?? "Unknown Timezone",
        country: item.countryIso2 ?? "--",
      }));


      setCards(mapped);

      reset();

      const timer = setTimeout(() => setShowSplash(false), 2000);
      return () => clearTimeout(timer);
    }

    fetchData();
  }, [reset]);

  // PAGINACION: calcular el total de paginas
  const totalPages = Math.max(1, Math.ceil(cards.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedCards = cards.slice(start, start + itemsPerPage);

  useEffect(() => {
    if (currentPage > totalPages) {
      setPage(totalPages);
    }
    if (currentPage < 1) {
      setPage(1);
    }
  }, [currentPage, totalPages, setPage]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden">

      <Image
        src="/airport/bea113027c09640324de5127b79e9be39ddf4e5a.jpg"
        alt="Background Airport"
        fill
        className="object-cover opacity-30 -z-10"
        priority
      />

      <div className="absolute inset-0 bg-black/40 -z-10" />

      {showSplash && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur">
          <h1 className="text-9xl splash-text bg-clip-text text-transparent bg-linear-to-r from-[#006AFF] to-[#00F9FF]">Skyconnect Explorer</h1>
        </div>
      )}

      {!showSplash && (
        <div className="relative z-10 flex flex-col items-center py-5 w-full">
          <h1 className="text-6xl md:text-8xl font-bold drop-shadow-lg text-center bg-clip-text text-transparent bg-linear-to-r from-[#006AFF] to-[#00F9FF]">
            Skyconnect Explorer
          </h1>

          <div className="w-full max-w-2xl mt-8">
            <SearchBar />
          </div>

          <AirportList airports={paginatedCards} />

          <div className="flex gap-4 mt-10 items-center">
            <button
              disabled={currentPage === 1}
              onClick={() => setPage(currentPage - 1)}
              className="px-5 py-2 bg-white/10 text-white rounded-lg disabled:opacity-30 cursor-pointer"
            >
              ← Anterior
            </button>

            <span className="text-white text-lg">
              Página {currentPage} / {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setPage(currentPage + 1)}
              className="px-5 py-2 bg-white/10 text-white rounded-lg disabled:opacity-30 cursor-pointer"
            >
              Siguiente →
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
