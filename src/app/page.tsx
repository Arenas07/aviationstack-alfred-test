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
import { useAirportSearch } from "../store/useAirportSearch";

export default function Home() {

  const [airports, setAirports] = useState<Airport[]>([]);
  const [cards, setCards] = useState<AirportCardProps[]>([]);
  const [showSplash, setShowSplash] = useState(true);

  // zustand
  const { currentPage, itemsPerPage, setPage, reset } = useAirportPagination();
  const { search, results } = useAirportSearch();

  // fetch
  useEffect(() => {
    async function fetchData() {
      const repo = new AirportRepositoryImpl();
      const useCase = new GetAllAirportsUseCase(repo);

      const data = await useCase.execute();
      setAirports(data);

      const mapped = data
        .filter((item) => item.iata && item.iata.trim() !== "")
        .map((item: Airport): AirportCardProps => ({
          iata: item.iata ?? "N/A",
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

  const source = search.length > 0 ? results : cards;

  // paginación calculada sobre la fuente actual
  const totalPages = Math.max(1, Math.ceil(source.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const paginated = source.slice(start, start + itemsPerPage);

  // asegurar que currentPage esté dentro del rango
  useEffect(() => {
    if (currentPage > totalPages) setPage(totalPages);
    if (currentPage < 1) setPage(1);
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

      {!showSplash && (
        <div className="relative z-10 flex flex-col items-center py-5 w-full">
          <h1 className="text-6xl md:text-8xl font-bold drop-shadow-lg text-center bg-clip-text text-transparent bg-linear-to-r from-[#006AFF] to-[#00F9FF]">
            Skyconnect Explorer
          </h1>

          <div className="w-full max-w-2xl mt-8">
            <SearchBar data={cards} />
          </div>

          
          <AirportList airports={paginated} />

          {totalPages > 1 && (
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
          )}
        </div>
      )}
    </main>
  );
}
