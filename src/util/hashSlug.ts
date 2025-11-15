export function createSlugFromFlight(item: any) {
  const base = JSON.stringify({
    depIata: item.departure?.iata ?? item.departure?.airport ?? "",
    arrIata: item.arrival?.iata ?? item.arrival?.airport ?? "",
    airline: item.airline?.name ?? item.airline?.iata ?? "",
    flightNumber: item.flight?.number ?? item.flight?.iata ?? ""
  });


  if (typeof window !== "undefined") {
    return btoa(unescape(encodeURIComponent(base))).replace(/=/g, "");
  }

  return Buffer.from(encodeURIComponent(base)).toString("base64").replace(/=/g, "");
}
