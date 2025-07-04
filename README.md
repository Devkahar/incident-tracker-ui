# Incident Management System

A React-based incident management application with Material Design UI that integrates with an external incident API for creating, viewing, and managing IT incidents with AI-powered severity classification.

## Features

- **Incident Form**: Create new incidents with title, description, and affected service selection
- **Incident List**: Browse all incidents with search functionality and color-coded severity indicators
- **Incident Detail**: View detailed incident information including AI analysis, severity, and status
- **Material Design UI**: Clean, professional interface with shadcn/ui components
- **Real-time Updates**: Automatic cache invalidation and optimistic updates
- **Responsive Design**: Mobile-friendly interface with floating action buttons

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Wouter** for client-side routing
- **TanStack React Query** for server state management
- **Radix UI + shadcn/ui** for accessible components
- **Tailwind CSS** for styling
- **Vite** for development and build

### Backend
- **Express.js** with TypeScript
- **Proxy layer** to external incident API
- **Drizzle ORM** (configured for future PostgreSQL use)
- **In-memory storage** for user management

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## External API Integration

The application requires an external incident management API running on `localhost:8088` with the following endpoints:

- `GET /v1/incidents` - List all incidents
- `POST /v1/incidents` - Create new incident

### API Request Format
```json
{
    "title": "Server is down",
    "description": "The main web server is not responding to pings.",
    "affected_service": "Web Server"
}
```

### API Response Format
```json
{
    "data": {
        "ID": 3,
        "Title": "Server is down",
        "Description": "The main web server is not responding to pings.",
        "AffectedService": "Web Server",
        "RequestStatus": "PENDING",
        "AIModel": "OPENAI",
        "AISeverity": "High",
        "AICategory": "Network",
        "CreatedAt": "2025-07-04T12:41:00.824+05:30",
        "UpdatedAt": "2025-07-04T12:41:00.824+05:30"
    }
}
```

## Project Structure

```
├── client/               # React frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── lib/          # Utilities and query client
│   │   └── hooks/        # Custom React hooks
├── server/               # Express backend
│   ├── index.ts          # Server entry point
│   ├── routes.ts         # API route definitions
│   ├── storage.ts        # Storage interface
│   └── vite.ts           # Vite integration
├── shared/               # Shared types and schemas
│   └── schema.ts         # TypeScript interfaces and Zod schemas
└── components.json       # shadcn/ui configuration
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Requirements

- Node.js 18+ with ES module support
- External incident API service on localhost:8088

## UI Components

The application uses a comprehensive set of Material Design-inspired components:

- **Forms**: Input fields, textareas, select dropdowns with validation
- **Navigation**: Header with tabs, responsive mobile navigation
- **Cards**: Incident cards with severity color coding
- **Badges**: Status and severity indicators
- **Buttons**: Material Design floating action buttons
- **Alerts**: Success and error message displays

## Severity Color Coding

- **Critical**: Red (`#DC3545`)
- **High**: Orange (`#FD7E14`)
- **Medium**: Yellow (`#FFC107`)
- **Low**: Green (`#28A745`)

## Contributing

1. Follow the existing TypeScript and React patterns
2. Use the established component structure
3. Maintain Material Design consistency
4. Add proper type definitions for new features
5. Update this README for significant changes

## License

MIT License - see LICENSE file for details