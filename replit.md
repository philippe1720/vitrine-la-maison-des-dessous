# Replit Agent Guide — Les Portes du Temps 888

## Overview

This is a full-stack web application for **Philippe Niard**, a French coach specializing in conjugal and family relationships through humanistic numerology. The brand is called **"Les Portes du Temps 888"** (The Gates of Time 888).

The app serves as a professional website with:
- A mystical/elegant themed landing page with animated hero section
- Services listing (numerology, cartomancy, coaching)
- A life path number calculator (numerology tool)
- Testimonials display
- Contact/inquiry form
- About page for the practitioner

The site is entirely in **French**.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router) — pages: Home, Services, Booking, About, Contact, NotFound
- **Styling**: Tailwind CSS with a custom dark mystical theme (deep indigo background, gold/amber accents) using CSS variables and HSL color system
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives — extensive component library already installed
- **Animations**: Framer Motion for page transitions and scroll-reveal effects
- **Icons**: Lucide React
- **Typography**: Cormorant Garamond (serif, headings) + Montserrat (sans, body) via Google Fonts
- **Data Fetching**: TanStack React Query v5 with custom hooks per resource (`use-services`, `use-testimonials`, `use-inquiries`)
- **Forms**: React Hook Form with Zod resolver for validation
- **Build Tool**: Vite with React plugin, path aliases (`@/` → `client/src/`, `@shared/` → `shared/`)

### Backend

- **Runtime**: Node.js with TypeScript (tsx for dev, esbuild for production)
- **Framework**: Express 5
- **API Structure**: RESTful JSON API at `/api/*` — routes defined in `shared/routes.ts` as a typed route map with Zod schemas for request/response validation
- **Endpoints**:
  - `GET /api/services` — list all services
  - `GET /api/services/:id` — get single service
  - `GET /api/testimonials` — list testimonials
  - `POST /api/inquiries` — submit contact form
  - `GET /api/availability?date=YYYY-MM-DD&serviceId=X` — get available time slots for a date/service
  - `POST /api/bookings` — create a booking (with double-booking prevention)
  - `POST /api/tarot/draw` — draw 3 tarot cards (limited to 3 per email)
  - `GET /api/tarot/count/:email` — get tarot draw count for an email
- **Storage Layer**: `IStorage` interface in `server/storage.ts` with `DatabaseStorage` implementation — abstraction allows swapping storage backends
- **Database seeding**: The server seeds the database on startup with initial services and testimonials data

### Shared Code

- `shared/schema.ts` — Drizzle ORM table definitions and Zod insert schemas (source of truth for types)
- `shared/routes.ts` — API route definitions with paths, methods, and Zod response schemas (used by both client and server)

### Database

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Database**: PostgreSQL via `node-postgres` (pg) Pool
- **Connection**: `DATABASE_URL` environment variable (required)
- **Schema Management**: `drizzle-kit push` for schema migrations
- **Tables**:
  - `services` — id, title, description, price, duration, category, imageUrl, stripePaymentLink
  - `testimonials` — id, name, content, rating, role
  - `inquiries` — id, name, email, message, serviceInterest, createdAt
  - `tarot_readings` — id, email, question, cards, interpretation, createdAt
  - `availability_rules` — id, dayOfWeek, startTime, endTime, slotDurationMinutes, isActive (weekly recurring schedule)
  - `bookings` — id, serviceId, clientName, clientEmail, bookingDate, startTime, endTime, status, createdAt

### Build & Dev

- **Dev**: `tsx server/index.ts` with Vite dev server middleware (HMR via websocket at `/vite-hmr`)
- **Production Build**: Vite builds client to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **Static Serving**: In production, Express serves the built client files with SPA fallback to `index.html`

### Design Decisions

1. **Shared route definitions**: Both client and server import from `shared/routes.ts`, ensuring type-safe API contracts and eliminating URL string duplication.
2. **Dark-first mystical theme**: The entire color system uses CSS custom properties with an indigo/gold palette — no light mode toggle exists currently.
3. **Storage interface pattern**: The `IStorage` interface decouples business logic from database implementation, making it easy to add caching or swap backends.
4. **Zod validation everywhere**: Insert schemas are auto-generated from Drizzle table definitions via `drizzle-zod`, then used for both client-side form validation and server-side request validation.

## External Dependencies

- **PostgreSQL**: Required database, connected via `DATABASE_URL` environment variable. Uses `connect-pg-simple` for session storage capability.
- **Google Fonts**: Cormorant Garamond and Montserrat loaded via CSS import and HTML link tags.
- **Unsplash Images**: Hero background and profile images currently use Unsplash URLs as placeholders.
- **Replit Plugins**: Development-only Vite plugins for Replit integration (`@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner`).