# Tic Tac Toe - Multiplayer Real-Time

A real-time collaborative Tic Tac Toe game built with React, TypeScript, and Convex. Play with friends by simply sharing a URL - no login required!

![Tic Tac Toe Demo](https://img.shields.io/badge/Status-Live-success)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19-blue)
![Convex](https://img.shields.io/badge/Convex-1.28-purple)

## Features

- **Real-time multiplayer** - Changes sync instantly across all connected players
- **No authentication required** - Just share the URL to play with friends
- **Persistent games** - Games are stored in the database and can be resumed
- **Responsive design** - Works on desktop and mobile
- **Winner detection** - Automatically detects wins and draws
- **Reset functionality** - Start a new game anytime

## Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/nathanjacas/tic-tac-toe.git
cd tic-tac-toe
npm install
```

### 2. Set up Convex (First time only)

```bash
npx convex dev
```

This will:
- Ask you to sign in with GitHub (free)
- Create a free Convex project
- Generate the `convex/_generated/` files
- Create a `.env.local` file with your Convex URL

### 3. Start the Development Server

In a separate terminal:

```bash
npm run dev
```

### 4. Test Real-Time Sync

Open `http://localhost:5173` in **two different browser tabs** to see the real-time synchronization in action!

## How It Works

When you click a cell in one tab, all other tabs watching the same game update instantly thanks to Convex's real-time subscriptions.

## Architecture

```
tic-tac-toe/
├── convex/                    # Convex backend
│   ├── schema.ts             # Database schema definition
│   ├── game.ts               # Game logic (queries & mutations)
│   └── _generated/           # Auto-generated Convex files
├── src/
│   ├── App.tsx               # Main game UI component
│   ├── App.css               # Game styles
│   └── main.tsx              # Convex provider setup
└── package.json
```

### Backend (`convex/`)

**`schema.ts`** - Defines the database structure:
- `board`: Array of 9 cells (X, O, or null)
- `currentPlayer`: Which player's turn it is
- `winner`: Who won (or null if game in progress)
- `isGameOver`: Boolean to lock the board

**`game.ts`** - Backend functions:
- `getGame`: Query to fetch game state (real-time)
- `createGame`: Mutation to create a new game
- `makeMove`: Mutation to play a move
- `resetGame`: Mutation to reset the board
- `checkWinner`: Helper function to detect winners

### Frontend (`src/`)

**`main.tsx`** - Sets up Convex:
- Creates the Convex client
- Wraps the app with ConvexProvider

**`App.tsx`** - React UI:
- `useQuery` to subscribe to real-time game updates
- `useMutation` to send moves to the backend
- 3x3 grid with click handlers
- Game state display (current player, winner)

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: Convex (serverless + real-time database)
- **Styling**: CSS3
- **Deployment**: Can be deployed to Vercel, Netlify, or self-hosted with Coolify/Dokploy

## Deployment

### Deploy with Vercel/Netlify

1. Connect your GitHub repository
2. Add your Convex deployment URL as an environment variable
3. Deploy!

### Self-Hosted with Coolify/Dokploy

This project is perfect for testing self-hosted PaaS platforms like Coolify or Dokploy:

1. Push to GitHub
2. Connect your repo to Coolify/Dokploy
3. Set environment variables
4. Deploy with one click!

## Environment Variables

Create a `.env.local` file:

```env
VITE_CONVEX_URL=https://your-project.convex.cloud
```

## Development Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Cost

**100% Free** with Convex's Starter plan (sufficient for this project):
- 1 GB storage
- 1M function calls/month
- Real-time subscriptions included

## Contributing

Feel free to open issues or submit pull requests!

## License

MIT

---

Built with Convex - The reactive backend for modern web apps.
