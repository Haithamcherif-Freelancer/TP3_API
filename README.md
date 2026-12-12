# TP3_API — Garage Vehicle Management

A full-stack vehicle inventory ("Garage") application built with an **ASP.NET Core 10 Web API** backend (using Entity Framework Core and SQL Server) and a **React + TypeScript + Vite** frontend.

## Tech Stack

### Backend
- **.NET 10** (`net10.0`) / ASP.NET Core Web API
- **Entity Framework Core 10** with **SQL Server** (`Microsoft.EntityFrameworkCore.SqlServer`)
- **Repository Pattern** (`IVoitureRepository` / `VoitureRepository`)
- **Swagger / OpenAPI** (`Swashbuckle.AspNetCore`) for interactive API documentation in development

### Frontend (`Front/`)
- **React 19** + **TypeScript**
- **Vite 8**
- **Oxlint** for linting

## Project Structure

```text
TP3_API/
├── Controllers/
│   └── VoitureController.cs      # REST API endpoints for vehicles
├── Data/
│   └── AppDbContext.cs           # EF Core DbContext
├── Models/
│   └── Voiture.cs                # Vehicle entity (ID, Name, Model)
├── Repositories/
│   ├── IVoitureRepository.cs     # Repository interface
│   └── VoitureRepository.cs      # EF Core repository implementation
├── Properties/
│   └── launchSettings.json       # Local development URLs/ports
├── Front/                        # React + TypeScript + Vite frontend
│   ├── src/
│   │   ├── components/           # VoitureForm, VoitureList
│   │   ├── services/             # voitureService.ts (API client)
│   │   ├── types/                # voiture.ts (TypeScript interfaces)
│   │   └── App.tsx               # Main application UI
│   └── package.json
├── Program.cs                    # Service registration, CORS, DB migration, middleware
├── appsettings.json              # Database connection string and logging config
└── TP3_API.csproj                # .NET project file
```

## Getting Started

### Prerequisites
- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- SQL Server / LocalDB (`(localdb)\MSSQLLocalDB` by default)
- [Node.js](https://nodejs.org/) (v18+ recommended) and npm

### 1. Run the Backend API
From the repository root:

```bash
dotnet restore
dotnet run --launch-profile https
```

- On startup, `Program.cs` automatically applies pending EF Core migrations (`dbContext.Database.MigrateAsync()`).
- The API listens on:
  - HTTPS: `https://localhost:7012`
  - HTTP: `http://localhost:5097`
- In `Development`, Swagger UI is available at `https://localhost:7012/swagger`.
- CORS is configured with the `"Frontend"` policy allowing `http://localhost:5173`.

> **Database Configuration:** The default connection string in `appsettings.json` targets `(localdb)\MSSQLLocalDB` with database `TP3_API`. Update `ConnectionStrings:DefaultConnection` if you use a different SQL Server instance.

### 2. Run the Frontend
In a separate terminal:

```bash
cd Front
npm install
npm run dev
```

- The Vite dev server runs at `http://localhost:5173`.
- The frontend communicates with `https://localhost:7012/api/Voiture` (configured in `Front/src/services/voitureService.ts`).

#### Frontend Scripts
- `npm run dev` — Start Vite development server
- `npm run build` — Type-check with `tsc -b` and build for production
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the production build

## API Endpoints

Base route: `/api/Voiture`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/Voiture/GetVoitures` | Get all vehicles |
| `GET` | `/api/Voiture/GetVoitureById/{id}` | Get a vehicle by ID |
| `POST` | `/api/Voiture/AddVoiture` | Create a new vehicle (`Name` is required) |
| `PUT` | `/api/Voiture/UpdateVoiture/{id}` | Update an existing vehicle |
| `DELETE` | `/api/Voiture/DeleteVoiture/{id}` | Delete a vehicle by ID |

### `Voiture` Model
```json
{
  "id": 1,
  "name": "Toyota",
  "model": "Corolla"
}
```
