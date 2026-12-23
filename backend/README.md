# Stage 2 — PHP/MySQL Backend Plan (documentation only)

Nothing in this folder runs on GitHub Pages. Build this only on PHP 8.2+ / MySQL 8+
hosting (locally first with XAMPP; no domain/hosting purchase needed for development).

## Architecture
- PHP pages/controllers separate from the static frontend; PDO with prepared statements.
- Private PDF storage **outside** the public web root; downloads only through an
  authorised endpoint that checks order/payment status and logs the download.
- Secrets in environment variables — never in JS, localStorage or the repo.

## Database tables
`admins`, `users`, `books`, `book_previews`, `orders`, `payments`, `payment_methods`,
`downloads`, `settings`, `languages`, `translations`, `contact_messages`,
`audit_logs`, `password_reset_tokens` — primary/foreign keys, indexes, timestamps.

## Admin dashboard
Book upload/replace, cover, title/description, preview content; regular/promo price;
free & paid download ON/OFF independently; payment method toggles; manual transaction
review (approve/reject); orders & download history; homepage/FAQ/contact/WhatsApp
editing; SEO settings; languages & translations.

## Payments
- **Manual:** customer submits TrxID → admin verifies independently → approve/reject.
  A TrxID alone is never proof of payment.
- **Automatic:** official provider APIs only (bKash/Nagad/Rocket/card gateways),
  server-side verification, webhook signature validation, idempotent processing.
  Never invent endpoints/credentials; mark integrations pending until merchant
  credentials + testing exist. Never collect/store raw card numbers or CVV —
  use hosted/tokenised checkout.

## Security checklist
Password hashing, secure sessions, role-based access, CSRF tokens, XSS escaping,
SQL-injection prevention (prepared statements), server-side validation, secure upload
validation, rate limiting, audit logs, proper error handling, SSL in production.

## Deployment (when ready)
PHP hosting → MySQL database → domain + SSL → environment variables → payment
credentials → test callbacks, secure downloads, admin, email, all languages →
final security checks. GitHub Pages remains only the static demo.
