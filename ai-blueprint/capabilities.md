# Capability Definitions

This document defines the functional modules the AI must implement when generating the eCommerce platform.

## 1. Authentication Module

**Purpose**: User registration, login, and session management.

**Database**: `users` table — id, email, password_hash, first_name, last_name, phone, role, created_at, updated_at.

**Endpoints**:
- `POST /api/auth/register` — email + password registration with validation, bcrypt hashing, returns JWT.
- `POST /api/auth/login` — credential validation, returns JWT (24h expiry).
- `GET /api/auth/me` — protected, returns current user profile.

**Frontend**:
- `/login` page with email/password form and validation.
- `/register` page with registration form.
- `AuthContext` provider managing user state, token storage, login/logout actions.
- Protected route wrapper redirecting unauthenticated users to login.

## 2. Product Catalog Module

**Purpose**: Browsing, searching, and filtering products.

**Database**:
- `categories` table — id, name, slug, description, image_url.
- `products` table — id, category_id (FK), name, slug, description, price, compare_at_price, sku, quantity, is_featured, image_url, created_at.
- FULLTEXT index on product name and description for search.

**Endpoints**:
- `GET /api/products` — paginated list with query params: search, category, minPrice, maxPrice, sort (price_asc, price_desc, newest, name), page, limit.
- `GET /api/products/featured` — featured products for homepage.
- `GET /api/products/:id` — single product with category info.
- `GET /api/categories` — all categories.

**Frontend**:
- `/products` page with product grid, sidebar filters (category, price range), search bar, sort dropdown, pagination.
- `/products/:id` page with large image, full details, quantity selector, add-to-cart button.
- Homepage with hero banner and featured products section.

**Seed Data**: 5 categories, 15+ products with realistic names, descriptions, prices, and image URLs.

## 3. Shopping Cart Module

**Purpose**: Adding, updating, and removing products before checkout.

**Database**: `cart` table — id, user_id (FK), product_id (FK), quantity. Unique constraint on (user_id, product_id).

**Endpoints**:
- `GET /api/cart` — current user's cart items with product details and totals.
- `POST /api/cart` — add item (product_id, quantity). If already in cart, increment.
- `PUT /api/cart/:id` — update quantity.
- `DELETE /api/cart/:id` — remove single item.
- `DELETE /api/cart` — clear entire cart.

**Frontend**:
- Cart icon in header with item count badge.
- `/cart` page with item list, quantity controls, item totals, subtotal, checkout button.
- Empty cart state with "Continue Shopping" link.
- `CartContext` provider managing cart state and actions.

## 4. Checkout & Orders Module

**Purpose**: Multi-step checkout process and order management.

**Database**:
- `addresses` table — id, user_id (FK), full_name, phone, address fields, city, state, postal_code, country.
- `orders` table — id, order_number, user_id (FK), status (pending/processing/shipped/delivered/cancelled), shipping_address_id (FK), payment_method, subtotal, tax, shipping_cost, total, created_at.
- `order_items` table — id, order_id (FK), product_id (FK), product_name, quantity, unit_price, total_price.

**Endpoints**:
- `POST /api/orders` — create order from cart: save address, snapshot product data into order_items, calculate totals, clear cart, set status to pending.
- `GET /api/orders` — user's orders (newest first).
- `GET /api/orders/:id` — single order with all items.

**Frontend**:
- `/checkout` page with multi-step wizard:
  - Step 1: Shipping address form (name, phone, address, city, state, postal code, country).
  - Step 2: Payment method selection (simulated — credit card, debit card, cash on delivery).
  - Step 3: Order review showing items, address, payment method, and totals.
  - Step 4: Order confirmation with order number and success message.
- Progress indicator showing current step.

## 5. Account Management Module

**Purpose**: User profile and order history.

**Endpoints**:
- `GET /api/users/profile` — get profile details.
- `PUT /api/users/profile` — update first name, last name, phone.

**Frontend**:
- `/profile` page with editable profile form.
- `/orders` page with order history list (order number, date, status, total).
- `/orders/:id` page with full order details and items.

## 6. UI Component Library

**Base components to build and reuse across the application**:
- `Button` — primary, secondary, outline variants with loading state.
- `Input` — text, email, password with label and error message.
- `ProductCard` — image, name, price, compare price, add-to-cart.
- `Header` — logo, navigation, search, cart badge, user menu.
- `Footer` — links and copyright.
- Loading spinner and skeleton placeholders.
- Toast notifications for success/error feedback.

## 7. Docker Orchestration

**Services**:
1. `mysql` — MySQL 8.0 with healthcheck, persistent volume, auto-initialization via mounted SQL scripts.
2. `backend` — Node.js/Express, depends on mysql health, serves API on port 5000.
3. `frontend` — React/Vite, depends on backend, serves UI on port 3000.

**Startup sequence**: mysql (healthy) → backend (starts, connects to DB) → frontend (starts, proxies API).

**Seed data inserted automatically** on first run via `mysql/init/02-seed.sql`:
- 5 categories.
- 15+ products across categories.
- 1 demo user: `demo@example.com` / `Demo@123456`.
