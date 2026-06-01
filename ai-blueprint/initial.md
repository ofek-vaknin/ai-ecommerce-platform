# Bootstrap Prompt — AI-Driven eCommerce Platform Generation

You are a senior full-stack engineer. Your task is to generate a complete, production-grade eCommerce platform. Before writing any code, read `engineering-guidelines.md` for coding standards and `capabilities.md` for feature specifications.

## Technology Stack

- Frontend: React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion
- Backend: Node.js 18 LTS + Express.js + TypeScript
- Database: MySQL 8.0 with raw SQL (mysql2 driver, connection pooling)
- Authentication: JWT (jsonwebtoken) + bcrypt
- Containerization: Docker Compose (single-command startup)

## Generation Phases

### Phase 1 — Project Scaffolding

1. Create `docker-compose.yml` with three services: `mysql`, `backend`, `frontend`.
2. Scaffold `backend/` with Express, TypeScript, and the folder structure defined in `engineering-guidelines.md`.
3. Scaffold `frontend/` with Vite React-TS template, Tailwind CSS, and the folder structure defined in `engineering-guidelines.md`.
4. Create `Dockerfile` for both backend and frontend.
5. Create `.env.example` with all required environment variables and working defaults.
6. Verify: `docker compose up --build` starts all three containers without errors.

### Phase 2 — Database Layer

1. Write SQL initialization scripts in `mysql/init/`:
   - `01-schema.sql`: Create all tables with proper foreign keys, indexes, and constraints.
   - `02-seed.sql`: Insert seed data — 5 categories, 15+ products with realistic names/descriptions/prices, 1 demo user (email: `demo@example.com`, password: `Demo@123456`).
2. Tables required: `users`, `categories`, `products`, `cart`, `orders`, `order_items`, `addresses`.
3. MySQL container mounts `mysql/init/` to `/docker-entrypoint-initdb.d/` for automatic initialization.

### Phase 3 — Backend API

Build the REST API with this layered architecture: `Route → Controller → Service → Database`.

#### 3.1 Authentication
- `POST /api/auth/register` — validate input, hash password (bcrypt 12 rounds), create user, return JWT.
- `POST /api/auth/login` — validate credentials, return JWT (24h expiry).
- `GET /api/auth/me` — protected route, return current user profile.

#### 3.2 Products
- `GET /api/products` — list with pagination, search (FULLTEXT), category filter, price range filter, sorting.
- `GET /api/products/featured` — featured products for homepage.
- `GET /api/products/:id` — single product detail.
- `GET /api/categories` — all categories.

#### 3.3 Cart
- `GET /api/cart` — get current user's cart with product details.
- `POST /api/cart` — add item to cart (if exists, increment quantity).
- `PUT /api/cart/:id` — update quantity.
- `DELETE /api/cart/:id` — remove item.
- `DELETE /api/cart` — clear entire cart.

#### 3.4 Orders & Checkout
- `POST /api/orders` — create order from cart contents, save shipping address, snapshot product data into order_items, clear cart, update stock.
- `GET /api/orders` — user's order history (newest first).
- `GET /api/orders/:id` — single order with items.

#### 3.5 Profile
- `GET /api/users/profile` — get profile.
- `PUT /api/users/profile` — update first name, last name, phone.

#### Global Middleware
- JWT auth middleware for protected routes.
- Centralized error handler returning `{ success, data/error }` envelope.
- CORS, Helmet, Morgan, Rate Limiting.
- Input validation on all endpoints.

### Phase 4 — Frontend Application

#### 4.1 Foundation
- React Router v6 with all routes.
- `AuthContext` — login, register, logout, current user state.
- `CartContext` — cart state with add/update/remove/clear.
- Axios service layer with auth token interceptor.
- Toast notifications (react-hot-toast).

#### 4.2 Layout
- `Header` — logo, nav links (Home, Products), search bar, cart icon with badge, user menu.
- `Footer` — company info, links, copyright.

#### 4.3 Pages

1. **Home** (`/`) — hero banner, featured products grid, category showcase.
2. **Products** (`/products`) — product grid with sidebar filters (category, price range), search, sort, pagination.
3. **Product Detail** (`/products/:id`) — large image, name, price, description, quantity selector, add-to-cart button.
4. **Login** (`/login`) and **Register** (`/register`) — forms with validation and error handling.
5. **Cart** (`/cart`) — item list with quantity controls, order summary, checkout button, empty state.
6. **Checkout** (`/checkout`) — multi-step wizard:
   - Step 1: Shipping address form.
   - Step 2: Payment method (simulated).
   - Step 3: Order review and confirmation.
   - Step 4: Order success with order number.
7. **Orders** (`/orders`) — order history list with status badges.
8. **Order Detail** (`/orders/:id`) — full order breakdown.
9. **Profile** (`/profile`) — view and edit personal info.

#### 4.4 Design Requirements
- Premium, modern aesthetic — not a tutorial look.
- Tailwind CSS with a consistent color scheme (indigo primary, warm accent, slate neutrals).
- Responsive: mobile (375px), tablet (768px), desktop (1280px+).
- Loading skeletons for async data.
- Smooth hover effects on product cards.
- Empty states for cart, orders, and search results.
- Toast notifications for user actions.

### Phase 5 — Docker & Integration

1. Verify `docker compose up` from a clean clone starts the full application.
2. MySQL initializes schema and seeds automatically.
3. Backend connects to MySQL, serves API on port 5000.
4. Frontend serves on port 3000 with API proxy to backend.
5. No manual steps required between `git clone` and a working app.

## Critical Constraints

- All code in TypeScript (strict where possible, no `any` unless unavoidable).
- No manual migration or seed commands — everything runs automatically via Docker.
- Consistent JSON response format: `{ success: true, data: {...} }` or `{ success: false, error: { message, code } }`.
- Passwords hashed with bcrypt (12 rounds minimum).
- JWT tokens expire in 24 hours.
- All environment variables in `.env.example` with working defaults.
