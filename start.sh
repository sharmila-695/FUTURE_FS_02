#!/bin/bash

# Quick Start Script for Mini CRM v2.0
# Run this script to start the entire application

echo "========================================"
echo "🚀 Mini CRM v2.0 - Quick Start"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14+"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo ""

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! command -v mongosh &> /dev/null && ! command -v mongo &> /dev/null; then
    echo "⚠️  MongoDB CLI not found. Make sure MongoDB is running on localhost:27017"
else
    echo "✓ MongoDB CLI found"
fi

echo ""
echo "========================================"
echo "📦 Installing Dependencies"
echo "========================================"
echo ""

# Install backend dependencies
echo "Installing backend dependencies..."
cd server
npm install > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✓ Backend dependencies installed"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd client
npm install > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo "✓ Frontend dependencies installed"
else
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "========================================"
echo "🚀 Starting Mini CRM"
echo "========================================"
echo ""
echo "Backend will start on: http://localhost:5000"
echo "Frontend will start on: http://localhost:3000"
echo ""
echo "Starting backend server..."
cd server
npm run dev &
BACKEND_PID=$!
echo "✓ Backend started (PID: $BACKEND_PID)"

sleep 2

cd ../client
echo "Starting frontend server..."
npm start &
FRONTEND_PID=$!
echo "✓ Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "========================================"
echo "✅ Mini CRM is running!"
echo "========================================"
echo ""
echo "📍 Open in browser: http://localhost:3000"
echo ""
echo "📝 Default test credentials:"
echo "   Email: test@example.com"
echo "   Password: Test123456"
echo ""
echo "Press Ctrl+C to stop the application"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
