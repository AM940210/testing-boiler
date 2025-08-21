# WeatherApp

WeatherApp är en enkel webbapplikation byggd med React och Vite. Applikationen visar väderinformation för en stad och demonstrerar enhets och integrationstestning av React-komponeneter med Vitest och Testning Library.

## Funktioner

- Visar väderinformation (stad, temperatur, väderlek)
- Består av två komponenter: WeatherApp och WeatherDisplay
- Enhetstester och integrationstester med hög code coverage

## Installation

Kör följande kommando `npm install` för att installera alla paket.

## Utveckling

Kör `npm run dev` för att starta utvecklingsservern.

## Testning

Kör `npm test` för att köra alla tester. Kan köras utan att utvecklingsservern är igång.

## Coverage

Kör `npm run coverage` för att se hur stor del av kodbasen som testerna täcker.

Observera att det nu finns en mapp [coverage](./coverage) med en massa filer (en hemsida). Du kan starta [index.html](./coverage/index.html) filen med live server för att öppna hemsidan. Där ser du mer detaljer om vad dina tester faktiskt testar och inte.

## Komponenter och tester 

- **WeatherDisplay**: Enhetstestad
- **WeatherApp**: Integrationstestad (props skickas till WeatherDisplay)

## Git & GitHub

Projektet är versionhanterat med Git och finns på Github.

---

WeatherApp är ett exempelprojekt för att visa god testpraxis i React.
