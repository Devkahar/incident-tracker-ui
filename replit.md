# Incident Management System

## Overview

This is a full-stack incident management application built with React frontend and Express backend. The system allows users to create and manage IT incidents with AI-powered categorization and severity assessment. The application follows a modern tech stack with TypeScript, Material UI design principles, and integrates with an external incident API.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Library**: Radix UI components with shadcn/ui styling
- **Styling**: Tailwind CSS with custom Material Design-inspired themes
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with ES modules
- **Proxy Layer**: Acts as a proxy to external incident API at localhost:8088
- **Development**: Hot reload with Vite integration

### Database Strategy
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in shared schema with user management capabilities
- **Current State**: Uses in-memory storage for user data, with PostgreSQL configuration ready for future implementation

## Key Components

### Frontend Components
1. **IncidentForm**: Material UI-styled form for creating incidents with validation
2. **IncidentList**: Displays incidents with search functionality and loading states
3. **IncidentCard**: Individual incident cards with severity indicators and status badges
4. **IncidentDetailPage**: Detailed view of individual incidents

### Backend Components
1. **Proxy Routes**: `/api/incidents` endpoints that forward requests to external API
2. **Storage Layer**: Abstract storage interface with in-memory implementation
3. **Error Handling**: Centralized error handling middleware

### Shared Components
1. **Schema Definitions**: TypeScript interfaces for incidents and API responses
2. **Validation**: Zod schemas for form validation
3. **Type Safety**: Shared types between frontend and backend

## Data Flow

1. **Incident Creation**: 
   - User fills form → Frontend validates → POST to `/api/incidents` → Proxy to external API → Response back to frontend
   - Form includes title, description, and affected service selection

2. **Incident Listing**:
   - Component mounts → GET `/api/incidents` → Proxy to external API → Display with Material Design cards

3. **Real-time Updates**:
   - React Query handles cache invalidation after mutations
   - Optimistic updates for better user experience

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL driver for future database implementation
- **@tanstack/react-query**: Server state management and caching
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight routing solution

### UI Dependencies
- **@radix-ui/***: Accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **lucide-react**: Icon library

### External API Integration
- External incident management API running on `localhost:8088`
- Endpoints: `/v1/incidents` for CRUD operations
- Response includes AI-powered severity and category classification

## Deployment Strategy

### Development
- Vite dev server for frontend with HMR
- Express server with tsx for TypeScript execution
- Concurrent development setup with proxy configuration

### Production Build
- Frontend: Vite build to `dist/public`
- Backend: esbuild compilation to `dist/index.js`
- Single artifact deployment with static file serving

### Environment Requirements
- Node.js with ES module support
- PostgreSQL database (for future implementation)
- External incident API service

## Changelog
- July 04, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.