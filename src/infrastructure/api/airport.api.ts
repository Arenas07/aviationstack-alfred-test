import { apiClient } from "./client";

export const AirportAPI = {
  

  async getAll() {
    const response = await apiClient.get("/flights");
    return response.data;
  },

  async getByIata(iata: string) {
    const response = await apiClient.get("/flights", {
      params: {
        flight_iata: iata,
      },
    });
    return response.data;
  }

};
