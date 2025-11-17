"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Airport } from "@/src/domain/entities/Airport";

export default function TabTimezone({ airport }: { airport: Airport }) {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {

    const updateTime = () => {
      if (!airport?.timezone) return;

      const now = new Date();
      const formatted = now.toLocaleString("en-US", {
      timeZone: airport.timezone,
  });

  setLocalTime(formatted);
};


    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [airport.gmt]);

  return (
    <div className="flex flex-col items-center w-full gap-10">

      <div
        className="
          w-[90%]
          bg-linear-to-r from-[#3F495F] to-[#0E1934]
          rounded-xl shadow-lg
          flex
          overflow-hidden
          min-h-[200]
        "
      >

        <div className="w-1/2 p-6 text-gray-200 z-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Image src="/icons/Global.png" width={30} height={30} alt="Zona Horaria" />

            <h2
              className="text-2xl font-bold"
              style={{
                background: "linear-gradient(90deg, #00c6fb, #00e6af)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Zona Horaria
            </h2>
          </div>

          <div className="flex flex-col gap-2 text-base">
            <div className="flex">
              <span className="font-semibold w-40">Zona Horaria:</span> {airport.timezone}
            </div>

            <div className="flex">
              <span className="font-semibold w-40">GMT:</span> {airport.gmt || "No disponible"}
            </div>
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

      <div
        className="
          w-[90%]
          bg-linear-to-r from-[#3F495F] to-[#0E1934]
          rounded-xl shadow-lg
          flex
          overflow-hidden
          min-h-[200]
        "
      >

        <div className="w-1/2 p-6 text-gray-200 z-10 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Image src="/icons/Clock-Circle.png" width={30} height={30} alt="Hora Local" />

            <h2
              className="text-2xl font-bold"
              style={{
                background: "linear-gradient(90deg, #00c6fb, #00e6af)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Hora Local
            </h2>
          </div>

          <div className="text-xl font-semibold">{localTime}</div>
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
