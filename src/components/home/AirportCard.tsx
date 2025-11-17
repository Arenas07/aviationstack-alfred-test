import Image from "next/image";
import Link from "next/link";

export interface AirportCardProps {
  iata: string;
  name: string;        
  timezone: string;          
  country: string;     
}


export default function AirportCard({ iata, name, timezone, country }: AirportCardProps) {
  return (
    <Link href={`/airports/${iata}`} className="block w-full">
      <div className="relative overflow-hidden rounded-xl border border-white/20 backdrop-blur-md p-5 flex items-center justify-between w-full cursor-pointer hover:scale-[1.02] transition">
        
        <Image
          src="/airport/55c23a4e7c78e1d0156f4699377860d98f71475d.jpg"
          alt="Airport Background"
          fill
          className="object-cover opacity-40 absolute inset-0 z-0"
        />

        <div className="absolute inset-0 bg-black/40 z-0" />

        <div className="relative z-10">
          <h3 className="text-white font-semibold">{name}</h3>
          <p className="text-gray-300">
            {timezone}
            </p>
          <p className="text-3xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-2">
            {country}
          </p>
        </div>

        <div className="relative z-10 text-blue-400 text-4xl">
          <Image
            src="/icons/f1b82fbcf2d6b958cd92f681ffdaaa011ab6fd6a.png"
            alt="plane icon"
            width={40}
            height={40}
          />
        </div>
      </div>
    </Link>
  );
}
