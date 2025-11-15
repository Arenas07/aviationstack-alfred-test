"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AirportRepositoryImpl } from "../infrastructure/repositories/AirportRepositoryImpl";
import { GetAllAirportsUseCase } from "../application/useCases/GetAllAirportsUseCase";


export default function Home() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    console.log("TOKEN:", process.env.NEXT_PUBLIC_API_TOKEN);

    // 🔥 Prueba directa SIN server action
    async function fetchData() {
      try {
        const repo = new AirportRepositoryImpl();
        const useCase = new GetAllAirportsUseCase(repo);

        const data = await useCase.execute();
        console.log("✈️ DATOS RECIBIDOS:", data);
      } catch (error) {
        console.error("❌ ERROR:", error);
      }
    }

    fetchData();

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center">
      <Image
        src="/airport/bea113027c09640324de5127b79e9be39ddf4e5a.jpg"
        alt="Hola"
        fill
        className="object-cover opacity-30"
        priority
      />

      <h1 className="text-9xl splash-text">
        Skyconnect Explorer
      </h1>
    </main>
  );
}
