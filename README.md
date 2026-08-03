# 📚 BookLibrary

A full-stack personal library manager: browse a shared catalog of books, keep your own shelf, manage publishers, and discover new books with an AI assistant. Built with **ASP.NET Core 8** on the backend and **React 19 + TypeScript** on the frontend, with role-based access control (reader / editor / admin) throughout.

## Features

- **Authentication & authorization** — JWT bearer auth, BCrypt password hashing, three roles (`reader`, `editor`, `admin`) enforced both server-side (`[Authorize(Roles=...)]`) and client-side (UI gating based on the decoded JWT)
- **Book catalog** — global catalog and a personal "My Shelf" view, search, sort, filter by publisher, favorites, and pagination
- **CRUD for books & publishers** — available to `editor` and `admin` roles
- **Admin panel** — user list, role management, user deletion
- **AI Book Finder** — natural-language search for free books and books to buy, powered by [Groq](https://groq.com/)'s `llama-3.3-70b-versatile`, with cover art pulled from the Open Library API; results can be added straight to your library or opened at a retailer
- **Consistent error handling** — a custom exception middleware maps domain exceptions to [RFC 7807 ProblemDetails](https://datatracker.ietf.org/doc/html/rfc7807) responses
- **Structured logging** — Serilog writing to console and a rolling daily log file
- **Automated tests** — xUnit unit and integration tests (controllers, services) with BDD-style naming (`Method_ShouldX_WhenY`)

## Tech stack

**Backend**
- ASP.NET Core 8 Web API, layered into `BookLibrary` (API), `BookLibrary.Core` (domain), `BookLibrary.Infrastructure` (EF Core, repositories, services)
- Entity Framework Core + [Pomelo MySQL provider](https://github.com/PomeloFoundation/Pomelo.EntityFrameworkCore.MySql) (falls back to an EF Core in-memory database automatically if no connection string is configured — handy for a quick local run)
- JWT authentication, BCrypt.Net-Next password hashing
- Serilog, Swashbuckle (Swagger UI)
- xUnit, Moq, FluentAssertions, `Microsoft.AspNetCore.Mvc.Testing`

**Frontend**
- React 19 + TypeScript (Create React App)
- Tailwind CSS with a small shadcn/ui-style component layer (Radix primitives, `class-variance-authority`)
- Axios with interceptors for auth headers and automatic logout on 401
- React Context + `useReducer` for app state, `react-toastify` for notifications

## Architecture

```
BookLibrary (API layer)
├── Controllers/             → Auth, Books, Publishers, Users, Ai
├── Middleware/              → ExceptionMiddleware → ProblemDetails
BookLibrary.Core             → domain models, interfaces, custom exceptions
BookLibrary.Infrastructure   → EF Core DbContext, repositories, services, migrations
BookLibrary.Tests            → xUnit unit & integration tests
```

## API overview

| Endpoint | Auth | Description |
|---|---|---|
| `POST /api/auth/register` / `login` | — | Register / log in, returns a JWT |
| `GET/POST/PUT/DELETE /api/Books` | reader+ | Book CRUD, search/sort/filter/paginate |
| `PATCH /api/Books/{id}/favorite` | reader+ | Toggle favorite |
| `GET/POST/PUT/DELETE /api/Publishers` | reader+ / editor+ for writes | Publisher CRUD |
| `GET /api/users`, `PUT /api/users/{id}/role`, `DELETE /api/users/{id}` | admin | User management |
| `GET /api/ai/free-books?query=`, `GET /api/ai/buy-books?query=` | — | AI-powered book discovery via Groq |

Full interactive docs are available via Swagger UI at `/swagger` once the API is running.

## Getting started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) 18+
- MySQL 8 (optional — the API falls back to an in-memory database if no connection string is set)

### Backend

```bash
cd book-library-backend
cp appsettings.json.example appsettings.json
cp appsettings.Development.json.example appsettings.Development.json
# edit appsettings.json: set your own MySQL connection string and a long random Jwt:Key
# (or leave the connection string as CHANGE_ME to run against the in-memory database)
./run.sh
```

The API starts at `http://localhost:5049`, with Swagger UI at `http://localhost:5049/swagger`.

To enable the AI Book Finder, set a Groq API key (get one at [console.groq.com](https://console.groq.com/)) via the `Groq:ApiKey` config value or the `GROQ_API_KEY` environment variable, and wire it into `AiController.GetApiKey()`.

### Frontend

```bash
cd book-library-frontend
npm install
npm start
```

The app starts at `http://localhost:3000` and talks to the API via `REACT_APP_API_BASE_URL` (see `.env`).

### Running tests

```bash
cd book-library-backend
dotnet test
```

## Known limitations

- The AI Book Finder requires a Groq API key to be configured — without one it returns a clear error rather than results.
- `react-router-dom` and `i18next` are included as dependencies but not currently wired up; the app is a single conditionally-rendered view, and there's no multi-language support yet.

## License

No license file is included yet — all rights reserved by default until one is added.
