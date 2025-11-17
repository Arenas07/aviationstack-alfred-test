"use client";

import Image from "next/image";

export default function TabUbicacion({ airport }: { airport: any }) {
  return (
    <div className="flex flex-col items-center w-full gap-6">

      <div
        className="
          w-[90%]
          bg-linear-to-r from-[#3F495F] to-[#0E1934]
          rounded-xl shadow-lg
          flex
          overflow-hidden
          min-h-[200px]
        "
      >

        <div className="w-1/2 p-6 text-gray-200 z-10 flex flex-col justify-center">
          <div className="flex flex-row items-center mb-4 gap-2.5">
          <Image
              src="/icons/Info-Circle.png"
              width={30}
              height={30}
              alt="Información"
            />

            <h2
              className="text-2xl font-bold leading-none"
              style={{
                background: "linear-gradient(90deg, #00c6fb, #00e6af)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Ubicación
            </h2>
          </div>
          <div className="flex flex-col gap-2 text-base">
            <div><span className="font-semibold w-40 inline-block">Latitud:</span> {airport.latitude}</div>
            <div><span className="font-semibold w-40 inline-block">Longitud:</span> {airport.longitude}</div>
            <div><span className="font-semibold w-40 inline-block">GeoName ID:</span> {airport.geonameId ?? "No disponible"}</div>
          </div>

        </div>

        <div className="w-1/2 relative">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
            style={{
              backgroundImage:
                "url('/airport/55c23a4e7c78e1d0156f4699377860d98f71475d.jpg')",
            }}
          />
        </div>

      </div>

      <div
        className="
          w-[90%]
          bg-linear-to-r from-[#3F495F] to-[#0E1934]
          rounded-xl shadow-lg
          p-4
          overflow-hidden
        "
      >
        <div className="w-full h-[400px] rounded-xl overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${airport.latitude},${airport.longitude}&hl=es&z=13&output=embed`}
          ></iframe>
        </div>
      </div>

    </div>
  );
}
