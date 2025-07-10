# LabSync Pro - Diagnostic Laboratory Management System

## Overview
LabSync Pro is a comprehensive diagnostic laboratory management system built with a modern full-stack architecture. It's designed to streamline laboratory operations, patient management, test processing, and reporting while providing offline capabilities and real-time synchronization.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
This is a full-stack web application using a monorepo structure with shared code between client and server. The architecture follows a modern React SPA pattern with an Express.js backend and PostgreSQL database.

### Technology Stack
- **Frontend**: React 18 with TypeScript, Vite as build tool
- **Backend**: Node.js with Express.js and TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **UI Framework**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state
- **Routing**: Wouter for client-side routing

## Key Components

### Frontend Architecture
- **Component Structure**: Uses shadcn/ui component library for consistent UI
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Responsive Design**: Mobile-first approach with dedicated mobile navigation
- **Offline Support**: Service worker implementation with background sync
- **State Management**: TanStack Query for API state, local React state for UI

### Backend Architecture
- **API Design**: RESTful API with Express.js
- **Database Layer**: Drizzle ORM with PostgreSQL
- **Connection Pool**: Uses Neon serverless PostgreSQL with connection pooling
- **Development Setup**: Vite middleware for development, static file serving for production

### Database Schema
The schema includes comprehensive tables for:
- Users (with role-based access)
- Patients (with full medical information)
- Test Types and Tests
- Samples and Sample tracking
- Reports and Results
- Tasks and Workflow management
- Offline sync operations

## Data Flow
1. **Client Requests**: React components make API calls through TanStack Query
2. **API Processing**: Express routes handle business logic and database operations
3. **Database Operations**: Drizzle ORM manages PostgreSQL interactions
4. **Response Flow**: JSON responses flow back through the query layer to React components
5. **Offline Handling**: Failed requests are stored locally and synced when connection is restored

## External Dependencies
- **Database**: PostgreSQL (configured for Neon serverless)
- **UI Components**: Radix UI primitives via shadcn/ui
- **Icons**: Lucide React icons
- **Styling**: Tailwind CSS with PostCSS processing
- **Build Tools**: Vite for frontend, esbuild for backend bundling

## Deployment Strategy
- **Development**: Vite dev server with Express backend
- **Production**: Static files served by Express with bundled backend
- **Database**: Requires DATABASE_URL environment variable for PostgreSQL connection
- **PWA Features**: Service worker for offline functionality and app-like experience

### Key Features
- **Offline-First**: Full offline support with automatic sync
- **Real-time Updates**: Live data synchronization across users
- **Role-Based Access**: Different user roles (lab director, technician, admin, etc.)
- **Mobile Responsive**: Works seamlessly on desktop and mobile devices
- **Progressive Web App**: Installable with native app-like experience
- **Test Management**: Complete laboratory test workflow management
- **Patient Management**: Comprehensive patient information system
- **Report Generation**: Automated report creation and distribution

### Project Structure
```
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── pages/       # Route components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and configuration
├── server/          # Express backend
│   ├── index.ts     # Main server file
│   ├── routes.ts    # API routes
│   ├── db.ts        # Database configuration
│   └── storage.ts   # Data access layer
├── shared/          # Shared code between client/server
│   └── schema.ts    # Database schema and types
└── migrations/      # Database migrations
```