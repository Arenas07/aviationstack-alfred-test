import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AirportCardProps } from "../components/home/AirportCard";

interface AirportSearchState {
  search: string;
  results: AirportCardProps[];
  setSearch: (v: string) => void;
  setResults: (r: AirportCardProps[]) => void;
  clear: () => void;
}

export const useAirportSearch = create(
  persist<AirportSearchState>(
    (set) => ({
      search: "",
      results: [],
      setSearch: (v) => set({ search: v }),
      setResults: (r) => set({ results: r }),
      clear: () => set({ search: "", results: [] }),
    }),
    { name: "airport-search" }
  )
);
