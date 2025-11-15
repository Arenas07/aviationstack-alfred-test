import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  setPage: (page: number) => void;
  reset: () => void;
}

export const useAirportPagination = create(
  persist<PaginationState>(
    (set) => ({
      currentPage: 1,
      itemsPerPage: 6,

      setPage: (page) => set({ currentPage: page }),

      reset: () => set({ currentPage: 1 }),
    }),
    {
      name: "airport-pagination-storage", 
      skipHydration: true,
    }
  )
);
