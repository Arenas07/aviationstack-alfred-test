"use client";

import { useAirportSearch } from "@/src/store/useAirportSearch";
import { AirportCardProps } from "./AirportCard";
import { useAirportPagination } from "@/src/store/useAirportPagination";

export default function SearchBar({ data }: { data: AirportCardProps[] }) {
  const { search, setSearch, setResults } = useAirportSearch();
  const { setPage } = useAirportPagination();

  const onChange = (value: string) => {

    setPage(1);

    setSearch(value);
    const query = value.toLowerCase().trim();

    if (!query) {
      setResults([]);
      return;
    }

    const filtered = data.filter((a) =>
      a.name.toLowerCase().includes(query) ||
      a.iata.toLowerCase().includes(query) ||
      a.country.toLowerCase().includes(query)
    );

    setResults(filtered);
  };

  return (
    <input
      type="text"
      value={search}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none backdrop-blur-md"
      placeholder="Busca un aeropuerto por nombre, país o código IATA..."
    />
  );
}
