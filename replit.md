# TechRewa Digital Marketing & IT Company

## Overview

TechRewa is a digital marketing and IT company website built as a full-stack application. The project showcases a modern, responsive web presence for a technology services company based in Rewa, featuring comprehensive sections for services, portfolio, testimonials, and client engagement. The application includes both frontend and backend components with a PostgreSQL database for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript for consistent type safety across the entire stack
- **Development Server**: Custom Vite integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Logging**: Custom request/response logging with performance timing

### Data Storage Solutions
- **Database**: PostgreSQL configured for production deployment
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Development Storage**: In-memory storage implementation for rapid prototyping
- **Schema**: User management system with username/password authentication structure
- **Migrations**: Drizzle Kit for database schema versioning and deployment

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **User Model**: Basic user entity with ID, username, and password fields
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations
- **Security**: Prepared for password hashing and session-based authentication

### Frontend Features
- **Theme System**: Multiple visual themes (classic light/dark, animated variants) with persistent user preferences
- **Responsive Design**: Mobile-first approach with adaptive layouts for all screen sizes
- **Interactive Components**: Carousels, accordions, forms, and smooth scrolling navigation
- **Performance**: Optimized images, lazy loading, and efficient component rendering
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support

## External Dependencies

### Development Tools
- **Neon Database**: Serverless PostgreSQL hosting with `@neondatabase/serverless` driver
- **Replit Integration**: Development environment plugins for cartographer and runtime error handling
- **TypeScript**: Full-stack type safety with shared type definitions
- **ESBuild**: Fast JavaScript bundling for production builds

### UI and Styling
- **Radix UI**: Comprehensive primitive component library for accessibility
- **Lucide React**: Modern icon library with tree-shaking support
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Class Variance Authority**: Type-safe component variant management

### Data and State Management
- **TanStack React Query**: Async state management with caching and background updates
- **React Hook Form**: Performant form library with validation
- **Drizzle Zod**: Schema validation integration between database and forms
- **Date-fns**: Lightweight date manipulation utilities

### Development Experience
- **Vite**: Fast build tool with hot module replacement
- **PostCSS**: CSS processing with Tailwind integration
- **TSX**: TypeScript execution for development server
- **React DevTools**: Browser extension support for debugging