# AviationStack Airport Viewer

Aplicación web desarrollada con Next.js, TypeScript, Zustand,
TailwindCSS y Axios. El objetivo del proyecto es consumir la API pública
de AviationStack para mostrar información detallada de aeropuertos
alrededor del mundo, siguiendo una arquitectura modular basada en los
principios de Clean Architecture.

## Tecnologías utilizadas

-   Next.js\
-   TypeScript\
-   Zustand\
-   TailwindCSS\
-   Axios\
-   Node.js v20+

## Arquitectura

El proyecto implementa una estructura inspirada en Clean Architecture,
con separación clara entre capas de dominio, aplicación, infraestructura
y presentación.

Flujo general:

    DOMAIN ENTITIES → DOMAIN REPOSITORY → APPLICATION USE CASES
    → INFRASTRUCTURE API CLIENT → INFRASTRUCTURE API AIRPORT
    → INFRASTRUCTURE REPOSITORY IMPLEMENTATION → UI

El diagrama utilizado como referencia se encuentra en el archivo

[Arquitectura](./public/Architecture.png)

## API utilizada

El proyecto hace uso de la API pública de AviationStack:

    GET https://api.aviationstack.com/v1/airports

Campos relevantes utilizados:

``` json
{
  "id": "5545127",
  "gmt": "-10",
  "airport_id": "1",
  "iata_code": "AAA",
  "city_iata_code": "AAA",
  "icao_code": "NTGA",
  "country_iso2": "PF",
  "geoname_id": "6947726",
  "latitude": "-17.05",
  "longitude": "-145.41667",
  "airport_name": "Anaa",
  "country_name": "French Polynesia",
  "phone_number": null,
  "timezone": "Pacific/Tahiti"
}
```

## Variables de entorno

El archivo `.env` debe contener la siguiente variable:

    NEXT_PUBLIC_API_TOKEN=bfd90ad6b35141c5c0578b9b9e9df2d9

Puede copiarse directamente desde `.env.example`.

En caso de fallar se debe de actualizar desde la pagina oficial https://aviationstack.com/

## Instalación y ejecución

1.  Instalar dependencias:

```{=html}
<!-- -->
```
    npm install

2.  Ejecutar el servidor de desarrollo:

```{=html}
<!-- -->
```
    npm run dev

La aplicación estará disponible en `http://localhost:3000`.

## Funcionalidades principales

### 1. Listado de aeropuertos

Los aeropuertos se muestran mediante tarjetas con información básica
obtenida de la API.

### 2. Paginación

El listado está paginado con un límite de 6 elementos por página. La
paginación se mantiene funcional incluso durante la búsqueda.

### 3. Buscador por código IATA

El usuario puede buscar aeropuertos en tiempo real utilizando el código
IATA.

### 4. Rutas dinámicas

Cada aeropuerto cuenta con una vista individual accesible mediante su
código IATA:

    /airports/[iata_code]

### 5. Visualización de mapa

Cada aeropuerto muestra un mapa incrustado de Google Maps utilizando sus
coordenadas.

## Estructura del proyecto

    src/
     ├── domain/
     │    ├── entities/
     │    └── repository/
     ├── application/
     │    └── useCases/
     ├── infrastructure/
     │    ├── api/
     │    │    ├── client.ts
     │    │    └── airport.api.ts
     │    └── repository/
     │         └── AirportRepositoryImpl.ts
     ├── app/
     │    ├── airports/
     │  
     └── store/

## Flujo interno

1.  Las entidades definen la estructura básica de los datos.\
2.  Los repositorios de dominio declaran las operaciones permitidas.\
3.  Los casos de uso encapsulan la lógica de aplicación.\
4.  El cliente API configura Axios con la clave de acceso.\
5.  AirportAPI realiza el consumo real del endpoint.\
6.  AirportRepositoryImpl convierte los datos crudos en entidades de
    dominio.\
7.  La interfaz de usuario consume los casos de uso para renderizar
    resultados.


