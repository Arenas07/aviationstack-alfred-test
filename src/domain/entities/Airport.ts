export interface AirportData {
  id: string | null;
  gmt: string | number | null;
  airport_id: string | null;
  iata_code: string | null;
  city_iata_code: string | null;
  icao_code: string | null;
  country_iso2: string | null;
  geoname_id: string | null;
  latitude: string | number | null;
  longitude: string | number | null;
  airport_name: string | null;
  country_name: string | null;
  phone_number: string | null;
  timezone: string | null;
}


export class Airport {
  id: string | null;
  airportId: string | null;
  iata: string | null;
  cityIata: string | null;
  icao: string | null;
  countryIso2: string | null;
  geonameId: string | null;
  latitude: number | null;
  longitude: number | null;
  name: string | null;
  countryName: string | null;
  phoneNumber: string | null;
  timezone: string | null;
  gmt: string | number | null;

  constructor(data: AirportData) {
      this.id = data.id;
      this.airportId = data.airport_id;
      this.iata = data.iata_code;
      this.cityIata = data.city_iata_code;
      this.icao = data.icao_code;
      this.countryIso2 = data.country_iso2;
      this.geonameId = data.geoname_id;

      this.latitude = data.latitude ? Number(data.latitude) : null;
      this.longitude = data.longitude ? Number(data.longitude) : null;

      this.name = data.airport_name;
      this.countryName = data.country_name;
      this.phoneNumber = data.phone_number;
      this.timezone = data.timezone;
      this.gmt = data.gmt;
  }
}
