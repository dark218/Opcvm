# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Fundafrique - African OPCVM (Mutual Funds) analysis and portfolio management platform built with Next.js 14 (App Router).

## Development Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build with JS obfuscation
npm start        # Start production server
npm run lint     # Run ESLint
npm run clean    # Remove .next and node_modules
```

## Architecture

### Tech Stack
- **Framework:** Next.js 14.2.3 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS + Bootstrap + custom CSS
- **Charts:** Highcharts and Chart.js
- **Auth:** Magic SDK (passwordless) + NextAuth.js
- **Web3:** Ethers.js (Moonbeam testnet integration)

### API Configuration
Constants are in `src/app/constants.tsx`:
- `urlconstant`: Backend API (localhost:3005 dev / api.funds.chainsolutions.fr prod)
- `urlsite`: Frontend URL
- `urlconstantimage`: Image upload endpoint
- `urlstableconstant`: Stablecoin API

### Project Structure

```
src/app/
├── accueil/              # Home page
├── Opcvm/                # Fund management pages
│   └── [fondId]/         # Dynamic fund routes (detail, performance, documents)
├── Fundmanager/          # Fund manager views
├── panel/
│   ├── admin/            # Admin panel (users, validation, fees)
│   └── portefeuille/     # User portfolio management
├── auth/                 # Authentication routes
├── api/                  # API route handlers
├── constants.tsx         # API endpoints configuration
├── Header.tsx            # Global header
├── sidebar*.tsx          # Sidebar variants (public, admin, portfolio)
└── style/css/            # Global stylesheets
```

### Page Pattern
Each route typically has:
- `page.tsx` - Client component with "use client" directive
- `page.server.ts` - Server-side metadata for SEO
- `*View.tsx` - Main view component with business logic

### State & Data
- React hooks for local state (useState, useEffect)
- localStorage for session management (isLoggedIn, userId)
- Client-side fetching with fetch() and Axios

## Key Files

- `src/app/constants.tsx` - All API endpoint URLs
- `src/models/Fund.ts` - TypeScript interfaces for fund data
- `next.config.js` - Next.js config with URL rewrites
- `server.js` - Custom server with root redirect to /accueil

## Build Notes

Production build runs JavaScript obfuscation (outputs to `.next-obfuscated/`).
