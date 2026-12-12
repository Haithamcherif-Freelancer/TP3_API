# Garage vehicle inventory

This React app manages vehicles through the ASP.NET API. The API URL is set in
`src/services/voitureService.ts` as `https://localhost:7012/api/Voiture`; it does
not use environment variables.

## Run locally

1. Start the API from the repository root with its HTTPS profile:

   ```powershell
   dotnet run --launch-profile https
   ```

2. In `Front`, install dependencies and start Vite:

   ```powershell
   npm install
   npm run dev
   ```

3. Open the Vite URL, normally `http://localhost:5173`.

The API allows browser requests from `http://localhost:5173` in its CORS policy.
