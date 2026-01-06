# BabySteps - Infant Tracking Application

## Overview

BabySteps is a baby tracking application designed to help parents monitor their infant's feeding, sleep, growth, and developmental milestones. The app provides a friendly, pastel-themed interface for logging milk intake, sleep sessions, height/weight measurements, viewing weekly trends via charts, and exploring age-appropriate developmental milestones with transition guides.

The application uses a local-first architecture where data is primarily stored in the browser's localStorage, with an Express backend that supports both in-memory storage and PostgreSQL for future scaling.

## Recent Changes

- **Growth Tracking**: Added height/weight measurement tracking with WHO growth chart visualization
- **WHO Percentiles**: Baby measurements are plotted against WHO 2006 Child Growth Standards (0-24 months)
- **Sex Selection**: Added baby's sex field during onboarding for accurate growth curve display
- **Hypothetical Data**: Shows sample growth data when no measurements exist to preview the chart
- **24-Hour Summaries**: Homepage displays milk intake and sleep totals for past 24 hours with trend insights

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: Custom `useStore` hook using localStorage for persistence
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for smooth transitions and entry animations
- **Charts**: Recharts for visualizing milk intake trends
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Date Handling**: date-fns for age calculations and date formatting

### Backend Architecture
- **Runtime**: Node.js with Express
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **API Structure**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas
- **Storage Interface**: `IStorage` interface in `server/storage.ts` allowing swap between MemStorage and database

### Data Storage Solutions
- **Primary (MVP)**: Browser localStorage via custom React hooks
- **Backend Storage**: In-memory storage (MemStorage class) for API compatibility
- **Database Ready**: Drizzle ORM configured with PostgreSQL schemas in `shared/schema.ts`

### Key Design Patterns
- **Shared Schema**: Zod schemas in `shared/schema.ts` used for both frontend validation and backend type safety
- **Route Definitions**: API routes defined declaratively in `shared/routes.ts` with input/output schemas
- **Protected Routes**: PrivateRoute component redirects to onboarding if no profile exists
- **Component Library**: shadcn/ui components in `client/src/components/ui/` with custom pastel theme

### Build Configuration
- **Development**: `npm run dev` runs tsx for hot-reload server with Vite middleware
- **Production**: `npm run build` compiles client with Vite and server with esbuild
- **Database**: `npm run db:push` pushes Drizzle schema to PostgreSQL

## External Dependencies

### Database
- **PostgreSQL**: Configured via `DATABASE_URL` environment variable
- **Drizzle ORM**: Schema definitions and migrations in `shared/schema.ts` and `migrations/`
- **connect-pg-simple**: Session storage for Express (available but not actively used in local-first mode)

### UI Libraries
- **Radix UI**: Full suite of accessible primitives for dialogs, dropdowns, forms, etc.
- **Embla Carousel**: Carousel component support
- **Vaul**: Drawer component for mobile interfaces
- **cmdk**: Command menu component

### Fonts
- **Google Fonts**: Inter (body), Poppins (display), loaded via client/index.html
- **Custom CSS Variables**: `--font-display` and `--font-body` for consistent typography

### Development Tools
- **Replit Plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner for enhanced Replit experience