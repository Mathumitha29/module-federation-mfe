#!/bin/bash

# Script to stop all Module Federation applications

echo "Stopping all Module Federation applications..."

# Stop by ports
lsof -ti:3000 | xargs kill -9 2>/dev/null
lsof -ti:3001 | xargs kill -9 2>/dev/null
lsof -ti:3002 | xargs kill -9 2>/dev/null

# Clean up PID file
rm -f .pids

echo "✅ All applications stopped!"
