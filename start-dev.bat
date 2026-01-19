@echo off
echo Starting SnapGallery Development Server...
echo.
echo Frontend (React + Vite):
cd /d "d:\Vaibhav\MY Projects\SnapGallery"
start cmd /k "npm run dev"

echo.
echo Backend (Node.js + Express):
cd /d "d:\Vaibhav\MY Projects\SnapGallery\server"
start cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Frontend: http://localhost:5173
echo Backend: http://localhost:5000
pause