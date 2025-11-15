"use client";

import { useAirportSearch } from "../store/useAirportSearch";



export default function SearchBar() {
  const search = useAirportSearch((s) => s.search);
  const setSearch = useAirportSearch((s) => s.setSearch);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Buscar aeropuertos..."
      className="w-full p-3 rounded-full bg-white/10 text-white border border-white/20 outline-none"
    />
  );
}
