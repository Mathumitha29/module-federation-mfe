# Module Federation Project with Next.js and React

This project demonstrates Module Federation with:
- **host-app**: Next.js host application (port 3000)
- **mfe-rjs**: React remote application (port 3001)
- **mfe-njs**: Next.js remote application (port 3002)

## Project Structure

```
PROJECT-TEST-1/
├── host-app/          # Next.js host app with TypeScript
├── mfe-rjs/           # React remote app (Module Federation)
└── mfe-njs/           # Next.js remote app (Module Federation)
```

## Setup Instructions

### 1. Install Dependencies

Install dependencies for all three applications:

```bash
# Install host-app dependencies
cd host-app && npm install && cd ..

# Install mfe-rjs dependencies
cd mfe-rjs && npm install && cd ..

# Install mfe-njs dependencies
cd mfe-njs && npm install && cd ..
```

### 2. Start All Applications

**Option A: Using the convenience script (Recommended)**

```bash
./start-all.sh
```

This will start all three applications automatically.

**Option B: Manual startup**

You need to start all three applications in separate terminals:

**Terminal 1 - Start MFE-RJS (React Remote):**
```bash
cd mfe-rjs
npm run dev
```
This will start on http://localhost:3001

**Terminal 2 - Start MFE-NJS (Next.js Remote):**
```bash
cd mfe-njs
npm run dev
```
This will start on http://localhost:3002

**Terminal 3 - Start Host App:**
```bash
cd host-app
npm run dev
```
This will start on http://localhost:3000

### 3. Stop All Applications

To stop all running servers:

```bash
./stop-all.sh
```

### 4. Access the Application

Open your browser and navigate to:
- **Host App**: http://localhost:3000
- **MFE-RJS** (standalone): http://localhost:3001
- **MFE-NJS** (standalone): http://localhost:3002

The host app will display buttons from both remote applications via Module Federation.

## Features

- **Module Federation**: Remote components loaded dynamically
- **TypeScript**: Full TypeScript support across all apps
- **React 19**: Latest React version
- **Next.js 15**: Latest Next.js version for host and one remote
- **Webpack 5**: Module Federation for React remote

## Technical Details

### Host App (host-app)
- Consumes Button components from both remotes
- Uses dynamic imports with Suspense for loading remote components
- Configured with @module-federation/nextjs-mf

### MFE-RJS (React Remote)
- Exposes Button component via Module Federation
- Built with Webpack 5 and Module Federation Plugin
- Standalone React application

### MFE-NJS (Next.js Remote)
- Exposes Button component via Module Federation
- Built with Next.js and @module-federation/nextjs-mf
- Can run as standalone Next.js application

## Ports

- **3000**: Host application
- **3001**: React remote (MFE-RJS)
- **3002**: Next.js remote (MFE-NJS)
