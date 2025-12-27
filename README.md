# SSE Countdown Timer

A simple demonstration of Server-Sent Events (SSE) using Express and TypeScript. The server streams a countdown timer from 60 to 0 seconds to connected clients in real-time.

## Features

- Real-time countdown updates using Server-Sent Events
- TypeScript server with Express
- Clean, responsive UI with connection status
- Automatic reconnection handling
- Countdown automatically restarts after reaching 0

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Usage

### Development Mode

Run the server with auto-reload on file changes:

```bash
npm run dev
```

### Production Mode

Build and run the compiled server:

```bash
npm run build
npm start
```

The server will start at `http://localhost:3000`

## Project Structure

```
sse/
├── src/
│   └── server.ts       # Express server with SSE endpoint
├── public/
│   └── index.html      # Client-side countdown UI
├── dist/               # Compiled JavaScript (generated)
├── package.json
└── tsconfig.json
```

## How It Works

1. The server exposes an `/events` endpoint that sends SSE messages
2. The client connects using the browser's `EventSource` API
3. Server sends countdown updates every second as JSON: `{ time: countdown }`
4. Client updates the UI in real-time with the countdown value

## API Endpoints

- `GET /` - Serves the HTML client interface
- `GET /events` - SSE endpoint streaming countdown updates

## Technologies

- **Express** - Web framework
- **TypeScript** - Type-safe JavaScript
- **Server-Sent Events** - Real-time server-to-client streaming
- **Nodemon** - Development auto-reload
