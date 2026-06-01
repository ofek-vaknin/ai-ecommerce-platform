# Engineering Guidelines & Constraints

## Language & Runtime

- TypeScript for both frontend and backend.
- Frontend: React 18+ with Vite.
- Backend: Node.js 18 LTS with Express.js.
- Database: MySQL 8.0 with mysql2 driver (raw SQL with connection pooling).
- Package manager: npm.

## Project Structure

```
ai-ecommerce-platform/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Route-level page components
│   │   ├── context/          # React Context providers (Auth, Cart)
│   │   ├── services/         # API client functions (axios)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Helper functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── Dockerfile
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route handlers (thin, delegate to services)
│   │   ├── services/         # Business logic layer
│   │   ├── routes/           # Express route definitions
│   │   ├── middleware/       # Auth, error handler, validation
│   │   ├── config/           # DB connection, environment loader
│   │   ├── utils/            # Helpers (token generation, hashing)
│   │   └── server.js         # Entry point
│   ├── Dockerfile
│   └── package.json
├── mysql/
│   └── init/
│       ├── 01-schema.sql     # Table creation
│       └── 02-seed.sql       # Seed data
├── docker-compose.yml
├── .env.example
├── ai-blueprint/
│   ├── initial.md
│   ├── engineering-guidelines.md
│   └── capabilities.md
├── ai-interactions/
│   ├── prompts.md
│   ├── models-used.md
│   └── manual-fixes.md
└── README.md
```

## Naming Conventions

- Files and folders: kebab-case (`product-card.tsx`, `auth-service.ts`).
- React components: PascalCase (`ProductCard`, `CheckoutPage`).
- Functions and variables: camelCase (`getProductById`, `isAuthenticated`).
- Database tables: snake_case plural (`products`, `order_items`).
- Database columns: snake_case (`created_at`, `unit_price`).
- API routes: plural nouns (`/api/products`, `/api/orders`).
- Environment variables: UPPER_SNAKE_CASE (`DB_HOST`, `JWT_SECRET`).

## Architectural Patterns

### Backend — Layered Architecture

```
Route → Controller → Service → Database
```

- Controllers: parse request, call service, send response. No business logic.
- Services: all business logic. Controllers call services only.
- Middleware: auth guard, error handler, input validation.

### Frontend — Feature-Based

- Pages composed of reusable components.
- Global state via React Context (AuthContext, CartContext).
- API calls in `services/` only — components never call axios directly.
- Custom hooks encapsulate reusable logic (`useAuth`, `useCart`).

## Coding Standards

- Every async route handler wrapped in try-catch or asyncHandler middleware.
- Consistent API response envelope:
  - Success: `{ "success": true, "data": { ... } }`
  - Error: `{ "success": false, "error": { "message": "...", "code": "VALIDATION_ERROR" } }`
- Correct HTTP status codes: 201 for creation, 400 for bad input, 401 for unauthorized, 404 for not found.
- No hardcoded secrets — everything from `.env`.
- Passwords hashed with bcrypt (12 rounds minimum).
- JWT tokens expire in 24 hours.

## Styling Guidelines

- Tailwind CSS as the primary styling solution.
- Design must look premium and modern — clean, professional eCommerce aesthetic.
- Responsive: mobile-first (375px → 768px → 1280px+).
- Consistent color palette: deep indigo primary, warm accent, slate neutrals.
- Inter or system sans-serif font stack.
- Hover effects on interactive elements (cards, buttons).
- Loading skeletons for all async data.
- Toast notifications for user feedback.

## Error Handling

- Backend: centralized error-handling middleware catches all errors and returns consistent JSON.
- Frontend: toast notifications for API errors. Empty states for missing data.
- Never expose stack traces to the client.

## Security

- JWT authentication on all protected routes.
- bcrypt password hashing (12 rounds).
- SQL injection prevention via parameterized queries.
- Helmet.js for security headers.
- CORS configured for frontend origin.
- Rate limiting on auth endpoints.
- Input validation on all endpoints.

## Docker Requirements

- Three services: `mysql`, `backend`, `frontend`.
- MySQL uses a volume for data persistence and mounts `mysql/init/` for automatic schema + seed.
- Backend waits for MySQL healthcheck before starting.
- Single `docker compose up` builds and starts everything.
- `.env.example` with sensible defaults — no manual configuration needed.
- No manual steps between `git clone` and a working application.

## Git Conventions

- `.gitignore` covers `node_modules/`, `.env`, `dist/`, `build/`.
- Meaningful commit messages.
