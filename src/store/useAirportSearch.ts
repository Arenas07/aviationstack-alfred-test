import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AirportCardProps } from "../components/AirportCard";


interface AirportSearchState {
  search: string;
  results: AirportCardProps[];
  setSearch: (v: string) => void;
  setResults: (r: AirportCardProps[]) => void;
}

export const useAirportSearch = create(
  persist<AirportSearchState>(
    (set) => ({
      search: "",
      results: [],
      setSearch: (v) => set({ search: v }),
      setResults: (r) => set({ results: r }),
    }),
    {
      name: "airport-search", 
    }
  )
);
