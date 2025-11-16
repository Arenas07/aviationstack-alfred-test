import { apiClient } from "./client";

export const AirportAPI = {
  

  async getAll() {
    const response = await apiClient.get("/airports");
    return response.data;
  },

  async getByIata(iata: string) {
    const response = await apiClient.get("/airports", {
      params: {
        iata_code: iata,
      },
    });
    return response.data;
  }

};
