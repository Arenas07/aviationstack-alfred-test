import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://api.aviationstack.com/v1",
  params: {
    access_key: process.env.NEXT_PUBLIC_API_TOKEN,
  },
});

