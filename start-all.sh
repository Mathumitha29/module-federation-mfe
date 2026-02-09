#!/bin/bash

# Script to start all Module Federation applications on same origin (localhost:3000)
# MFEs run on their own ports but are accessible through host-app via rewrites

echo "🚀 Starting Module Federation applications (Same Origin Setup)..."
echo ""

# Clean up any existing processes
echo "📌 Cleaning up ports 3000, 3001, 3002..."
lsof -ti:3000 | xargs kill -9 2>/dev/null || true
lsof -ti:3001 | xargs kill -9 2>/dev/null || true
lsof -ti:3002 | xargs kill -9 2>/dev/null || true
sleep 1

# Start MFE-RJS (React Remote) on port 3001
echo "📦 Starting MFE-RJS on port 3001..."
cd mfe-rjs
npm run dev > ../logs-mfe-rjs.log 2>&1 &
MFE_RJS_PID=$!
cd ..

# Wait a bit for mfe-rjs to start
sleep 3

# Start MFE-NJS (Next.js Remote) on port 3002
echo "📦 Starting MFE-NJS on port 3002..."
cd mfe-njs
npm run dev > ../logs-mfe-njs.log 2>&1 &
MFE_NJS_PID=$!
cd ..

# Wait for mfe-njs to start
sleep 5

# Start Host App on port 3000
echo "🏠 Starting Host App on port 3000..."
cd host-app
npm run dev &
HOST_PID=$!
cd ..

echo ""
echo "✅ All applications started!"
echo ""
echo "📍 Access everything through:"
echo "  🌐 Host App: http://localhost:3000"
echo ""
echo "⚡ Same-Origin Setup:"
echo "  - MFE-RJS proxied through: http://localhost:3000/mfe-rjs/"
echo "  - MFE-NJS proxied through: http://localhost:3000/mfe-njs/"
echo ""
echo "🔧 Backend servers (auto-proxied):"
echo "  - MFE-RJS runs on port 3001 (see logs-mfe-rjs.log)"
echo "  - MFE-NJS runs on port 3002 (see logs-mfe-njs.log)"
echo ""
echo "To stop all servers, run: ./stop-all.sh or press Ctrl+C"
echo ""

# Save PIDs to file for stop script
echo "$MFE_RJS_PID $MFE_NJS_PID $HOST_PID" > .pids

# Wait for all processes
wait
