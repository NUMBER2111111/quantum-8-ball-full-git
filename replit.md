# Quantum Eight Ball - Full-Stack Application

## Overview

This is a full-stack TypeScript application featuring a quantum-themed magic eight ball with a freemium subscription model. The application uses React for the frontend, Express.js for the backend, and includes a complete UI component library powered by shadcn/ui and Radix UI primitives.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component system
- **State Management**: React hooks with TanStack Query for server state
- **Routing**: Wouter for client-side routing
- **Build System**: Vite with custom development setup

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM (DatabaseStorage implementation)
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **API Structure**: RESTful endpoints for subscription and usage management
- **Storage Layer**: Database-backed storage using Neon PostgreSQL

### Database Design
- **ORM**: Drizzle with PostgreSQL dialect
- **Schema Management**: Type-safe schema definitions with Zod validation
- **Migration System**: Drizzle Kit for database migrations

## Key Components

### Frontend Components
1. **Quantum Eight Ball Interface**: Interactive magic eight ball with animations and particle effects
2. **Freemium System**: Modal-based upgrade flow with subscription plan selection
3. **UI Component Library**: Complete set of reusable components from shadcn/ui
4. **Responsive Design**: Mobile-first approach with Tailwind CSS

### Backend Services
1. **Subscription Management**: Create and manage user subscriptions with Square integration support
2. **Usage Tracking**: Monitor daily question usage for freemium limits
3. **Database Storage**: PostgreSQL-backed persistent storage for production use
4. **API Routes**: RESTful endpoints for subscription and usage operations

### Database Schema
1. **Users Table**: User authentication and profile data
2. **Subscriptions Table**: Subscription plans, status, and Square integration
3. **Usage Tracking Table**: Daily usage monitoring for freemium enforcement

## Data Flow

1. **User Interaction**: User asks a question through the quantum eight ball interface
2. **Usage Validation**: System checks current usage against subscription limits
3. **Answer Generation**: Appropriate answer set (free vs premium) is selected
4. **Usage Recording**: Question usage is tracked in the database
5. **Subscription Management**: Users can upgrade through integrated payment flow

## External Dependencies

### UI and Styling
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe variant handling

### Database and Backend
- **Neon Database**: Serverless PostgreSQL provider
- **Drizzle ORM**: Type-safe database toolkit
- **Zod**: Runtime type validation
- **Express**: Web application framework

### Development Tools
- **Vite**: Fast build tool with HMR
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with Express backend
- **Hot Module Replacement**: Instant updates during development
- **Type Checking**: Continuous TypeScript validation

### Production Build
- **Frontend**: Vite build with static asset optimization
- **Backend**: ESBuild compilation to Node.js compatible bundle
- **Database**: Drizzle migrations for schema updates

### Environment Configuration
- **Database URL**: Required environment variable for PostgreSQL connection
- **Session Management**: PostgreSQL-backed session storage
- **Static Assets**: Served from Express in production

## Changelog

- July 01, 2025. Initial setup
- July 01, 2025. Enhanced freemium model: Added premium preview feature (20% chance for free users to get premium answers), updated splash text to more casual tone
- July 01, 2025. Database integration: Migrated from MemStorage to DatabaseStorage with PostgreSQL backend for persistent data storage

## User Preferences

Preferred communication style: Simple, everyday language.