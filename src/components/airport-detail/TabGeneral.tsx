"use client";

import { Airport } from "@/src/domain/entities/Airport";
import Image from "next/image";

export default function TabGeneral({ airport }: { airport: Airport }) {
  return (
    <div className="flex justify-center">

      <div
        className="
          w-[90%]
          bg-linear-to-r from-[#3F495F] to-[#0E1934]
          rounded-xl shadow-lg
          flex
          overflow-hidden
          min-h-[80]
        "
      >

        <div className="w-1/2 p-6 text-gray-200 z-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Image
              src="/icons/Info-Circle.png"
              width={30}
              height={30}
              alt="Información"
            />

            <h2
              className="text-2xl font-bold"
              style={{
                background: "linear-gradient(90deg, #00c6fb, #00e6af)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Información General
            </h2>
          </div>

          <div className="flex flex-col gap-2 text-base">
            <div className="flex"><span className="font-semibold w-40">Código IATA:</span> {airport.iata}</div>
            <div className="flex"><span className="font-semibold w-40">Código ICAO:</span> {airport.icao}</div>
            <div className="flex">
              <span className="font-semibold w-40">País:</span>
              {airport.countryName} ({airport.countryIso2})
            </div>
            <div className="flex"><span className="font-semibold w-40">Ciudad IATA:</span> {airport.cityIata}</div>
            <div className="flex"><span className="font-semibold w-40">Teléfono:</span> No disponible</div>
          </div>
        </div>

        <div className="w-1/2 relative">

          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
            style={{
              backgroundImage: "url('/airport/55c23a4e7c78e1d0156f4699377860d98f71475d.jpg')",
            }}
          />

        </div>

      </div>
    </div>
  );
}
