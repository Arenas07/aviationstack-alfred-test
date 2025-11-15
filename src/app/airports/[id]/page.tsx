export default async function AirportDetailPage({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params; 

  return (
    <div className="text-white">
      <h1>Detalle del vuelo {id}</h1>
    </div>
  );
}
