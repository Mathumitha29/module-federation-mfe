#!/bin/bash

# Script to start all Module Federation applications

echo "Starting Module Federation applications..."
echo ""

# Start MFE-RJS (React Remote) on port 3001
echo "🚀 Starting MFE-RJS (React Remote) on port 3001..."
cd mfe-rjs
npm run dev &
MFE_RJS_PID=$!
cd ..

# Wait a bit for mfe-rjs to start
sleep 3

# Start MFE-NJS (Next.js Remote) on port 3002
echo "🚀 Starting MFE-NJS (Next.js Remote) on port 3002..."
cd mfe-njs
npm run dev &
MFE_NJS_PID=$!
cd ..

# Wait for mfe-njs to start
sleep 5

# Start Host App on port 3000
echo "🚀 Starting Host App on port 3000..."
cd host-app
npm run dev &
HOST_PID=$!
cd ..

echo ""
echo "✅ All applications started!"
echo ""
echo "📍 URLs:"
echo "  - Host App:   http://localhost:3000"
echo "  - MFE-RJS:    http://localhost:3001"
echo "  - MFE-NJS:    http://localhost:3002"
echo ""
echo "To stop all servers, run: ./stop-all.sh"
echo ""

# Save PIDs to file for stop script
echo "$MFE_RJS_PID $MFE_NJS_PID $HOST_PID" > .pids

# Wait for all processes
wait
