# Shared API and database contract

Base URL: `http://localhost:8000`. All application routes are under `/api`. Authenticated requests use `Authorization: Bearer <Supabase access token>` and JSON bodies. IDs are UUIDs; money is a decimal amount in rupees.

## Profile and foundation routes (Khizar)

| Method | Route | Request | Purpose |
| --- | --- | --- | --- |
| GET | `/api/me` | — | Current user's profile |
| PUT | `/api/me` | `{ "full_name": "A User", "phone": null, "role": "customer" }` | Create/update own profile (role immutable after creation) |
| POST | `/api/businesses` | `{ "name": "ABC General Store", "category": "General Store" }` | Create one shop for current shopkeeper; owner comes from token |
| GET | `/api/businesses/current` | — | Current shopkeeper's shop |

## Business and customer routes (Bashir)

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/businesses/{business_id}/customers` | Active customers, owner only |
| POST | `/api/businesses/{business_id}/join-requests` | Customer requests membership using `{ "join_code": "ABC123" }` |
| GET | `/api/businesses/{business_id}/join-requests` | Owner lists pending requests |
| PATCH | `/api/join-requests/{request_id}` | Owner approves/rejects with `{ "status": "active" }` or `rejected` |
| GET | `/api/businesses/{business_id}/dashboard-summary` | Shop totals, active customer count, recent credit |
| GET | `/api/customers/me/dashboard-summary` | Customer outstanding total and active shops |

## Credit and payment routes (Alisha)

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/businesses/{business_id}/transactions` | Add credit: `{ "customer_id": "UUID", "description": "Groceries", "amount": 1200.00, "due_date": "2026-12-20" }` |
| GET | `/api/businesses/{business_id}/transactions` | Owner lists shop transactions |
| GET | `/api/customers/me/transactions` | Active customer lists own transactions |
| POST | `/api/transactions/{transaction_id}/payments` | Record payment: `{ "amount": 500.00 }` |
| GET | `/api/transactions/{transaction_id}/payments` | Payment history after access check |

Reject credit for a non-active member and reject zero, negative, or over-balance payments. Keep the original credit unchanged; remaining balance is `amount - sum(payments)`.

## Inventory routes (Rabail, optional)

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/businesses/{business_id}/products` | List products, owner only |
| POST | `/api/businesses/{business_id}/products` | Add `{ "name": "Rice 5kg", "price": 1800.00, "quantity": 12, "low_stock_level": 3 }` |
| PATCH | `/api/products/{product_id}` | Edit own shop's product |

## Shared database tables

`profiles(id, full_name, phone, role, created_at)`; `businesses(id, owner_id, name, category, join_code, created_at)`; `business_memberships(id, business_id, customer_id, status, created_at)`; `credit_transactions(id, business_id, customer_id, created_by, description, amount, due_date, created_at)`; `payments(id, transaction_id, business_id, customer_id, amount, created_by, created_at)`; `products(id, business_id, name, price, quantity, low_stock_level, created_at)`. See the SQL file for constraints and indexes.

## Authorization requirements

- Derive the acting user ID from the verified bearer token, never from request JSON.
- Shop routes require that user to own the requested shop.
- Customer transaction routes only return the signed-in customer’s own records, and only for active memberships.
- Pending memberships grant no transaction access.
- Payment and product routes verify shop ownership and object-to-shop relationships before reads/writes.
- Keep service-role key in backend only. It bypasses RLS, so application authorization checks are mandatory.
