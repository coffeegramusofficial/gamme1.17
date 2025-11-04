# Tower Tactics - Mythological Card Battle

## Overview

Tower Tactics is a turn-based card battle game featuring Slavic and Norse mythology characters. Players build custom decks of unit and bonus cards to battle against an AI opponent. The objective is to destroy the opponent's main tower while defending their own. The game features strategic deck building, a progression system with lootboxes, and immersive mythology-themed artwork and lore.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server, configured for Replit environment with custom host/port settings
- Tailwind CSS for utility-first styling with custom theming variables
- Framer Motion for animations and transitions

**State Management**
- Zustand stores for centralized state management:
  - `useCardGame`: Manages game state, turns, battlefield, towers, and combat logic
  - `useDeckBuilder`: Handles deck construction, card unlocking, and lootbox system
  - `useAudio`: Controls background music and sound effects with mute functionality

**UI Component Library**
- Radix UI primitives for accessible, unstyled components (dialogs, accordions, dropdowns, etc.)
- Custom shadcn/ui components built on top of Radix primitives
- Responsive design with mobile-specific sizing (using `useIsMobile` hook at 768px breakpoint)

**3D Rendering Capabilities**
- React Three Fiber and @react-three/drei for potential 3D graphics
- GLSL shader support via vite-plugin-glsl
- Post-processing effects available through @react-three/postprocessing

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Development and production modes with conditional Vite middleware
- Basic route registration system in `server/routes.ts`
- Request/response logging middleware with timing

**Storage Layer**
- In-memory storage implementation (`MemStorage`) for development
- Interface-based design (`IStorage`) allows easy swapping to persistent storage
- Currently implements basic user CRUD operations
- Note: The application uses Drizzle ORM configured for PostgreSQL, but database integration is not yet implemented in the routes

### Data Models

**Card System**
- Two card types: `UnitCard` (combat units) and `BonusCard` (stat modifiers)
- Rarity system: common, rare, epic, legendary
- Unit cards have attack, defense, health, and building damage stats
- Bonus cards provide targeted stat boosts (single unit or all units)
- Card database in `shared/cardDatabase.ts` with 16+ pre-defined cards featuring mythology-based lore

**Game State**
- Turn-based combat with player and AI turns
- Battlefield system supporting multiple units per side
- Tower system with main tower (30 HP) and side towers (15 HP each)
- Supply resource system that increases +4 per turn (max 12)
- Combat log tracking all game events

**Deck Building**
- Standard deck size: 16 cards (12 units, 4 bonus cards)
- Deck validation ensures proper composition
- Lootbox progression system for unlocking new cards
- Local storage persistence for player collection and custom decks

### External Dependencies

**UI & Styling**
- Radix UI component library (@radix-ui/*) for accessible primitives
- Tailwind CSS with PostCSS and Autoprefixer
- Custom font families: Cinzel (titles), Marcellus SC (menus), IM Fell English (body)
- class-variance-authority and clsx for dynamic class management

**Animation & Graphics**
- Framer Motion for UI animations
- React Three Fiber ecosystem for 3D rendering capabilities
- Lucide React for icon system

**Data Management**
- TanStack Query for server state management (configured but not actively used)
- Zustand for client-side state management
- React Hook Form with Zod validation (available but not implemented)

**Database & ORM**
- Drizzle ORM configured for PostgreSQL dialect
- Neon Database serverless driver (@neondatabase/serverless)
- Migration system configured with output to `./migrations`
- Schema defined in `shared/schema.ts` (currently only users table)

**Development Tools**
- tsx for TypeScript execution in development
- esbuild for production server bundling
- Vite runtime error overlay for development debugging
- ESM module format throughout the application

**Audio**
- HTML5 Audio API for background music and sound effects
- Audio files stored in `public/sounds/` directory
- Sound effects: background music (looped), hit, success, and lootbox sounds

**Session & Storage**
- connect-pg-simple for PostgreSQL session storage (configured but not used)
- Local browser storage for deck persistence and game state