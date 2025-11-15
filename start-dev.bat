@echo off
echo 🚀 Starting Wedding Card Maker...

echo 📦 Make sure MongoDB is running!
echo.

echo 🔧 Starting Backend...
start cmd /k "cd backend && npm run dev"

timeout /t 3

echo 🎨 Starting Frontend...
start cmd /k "cd frontend && npm start"

echo.
echo ✅ Application started!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend: http://localhost:5000
echo.
pause