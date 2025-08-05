#!/bin/bash

# FarmSuraksha 360 Development Setup Script

echo "🌾 FarmSuraksha 360 Development Setup"
echo "======================================"

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
echo "✅ Backend dependencies installed"

# Install frontend dependencies  
echo "📱 Installing frontend dependencies..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"

echo ""
echo "🚀 Setup complete! To start development:"
echo ""
echo "Backend (Terminal 1):"
echo "  cd backend && npm run dev"
echo ""
echo "Frontend (Terminal 2):"
echo "  cd frontend && npm start"
echo ""
echo "📋 API Health check: http://localhost:3000/api/health"
echo "📱 Frontend will be available via Expo Go app"
echo ""
echo "🎉 Happy coding!"