# Overview

Thoughtscape is a mental health and emotional wellness application that transforms users' thoughts and emotions into visual artwork. The app analyzes text input for sentiment and mood, then generates corresponding abstract artwork while providing a supportive community gallery where users can view and appreciate others' emotional expressions. The application serves as both a creative outlet and a supportive platform for emotional processing.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design system variables and CSS custom properties
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Canvas Graphics**: HTML5 Canvas API for procedural artwork generation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful API with sentiment analysis and artwork generation endpoints
- **Development Server**: Vite integration for development with HMR support

## Database Schema
- **Artworks Table**: Stores sentiment analysis results, mood classifications, color palettes, intensity scores, creation timestamps, and like counts
- **Primary Key**: UUID generation using PostgreSQL's gen_random_uuid()
- **Indexing**: Optimized for queries by mood and creation date

## Sentiment Analysis Engine
- **Text Processing**: Custom sentiment analysis using keyword matching algorithms
- **Mood Classification**: Maps emotional content to specific mood categories (peaceful, contemplative, hopeful, etc.)
- **Color Generation**: HSL color palette generation based on emotional intensity and sentiment type
- **Artwork Generation**: Procedural canvas-based artwork using sentiment data to influence visual patterns

## Authentication & Privacy
- **Session Management**: Connect-pg-simple for PostgreSQL session storage
- **Privacy Focus**: Anonymous artwork sharing with no personal data collection
- **Support Integration**: Crisis support widget with external resource linking

## External Dependencies

- **Database**: Neon Database (PostgreSQL serverless)
- **UI Framework**: Radix UI primitives for accessible components
- **Form Handling**: React Hook Form with Zod validation
- **Date Utilities**: date-fns for timestamp formatting
- **Canvas Carousel**: Embla Carousel for gallery navigation
- **Development Tools**: Replit-specific plugins for development environment integration
- **Font Loading**: Google Fonts (Inter, Crimson Text, DM Sans, Fira Code, Geist Mono)
- **Crisis Support**: External crisis hotline and chat support integrations (placeholder implementation)