import AirportCard, { AirportCardProps } from "./AirportCard";

export default function AirportList({ airports }: { airports: AirportCardProps[] }) {
  return (
    <div className="flex flex-wrap gap-6 mt-10">
      {airports.map((a, i) => (
        <div 
          key={i}
          className="w-full md:w-[48%]" 
        >
          <AirportCard {...a} />
        </div>
      ))}
      
    </div>
  );
}
