@echo off
echo ================================
echo 🚀 Starting Full Application...
echo ================================

REM --- Start MongoDB ---
echo [1/3] Starting MongoDB...
start "MongoDB" cmd /k ""C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath C:\temp\mongodb-data\"

REM Small delay to give MongoDB time to boot
timeout /t 5 >nul

REM --- Start Backend ---
echo [2/3] Starting Backend (npm start)...
cd /d "C:\Users\WALID\Desktop\my-app\back-end"
start "Backend" cmd /k "npm start"

REM Small delay before frontend
timeout /t 5 >nul

REM --- Start Frontend ---
echo [3/3] Starting Frontend (npm run dev)...
cd /d "C:\Users\WALID\Desktop\my-app\front-end"
start "Frontend" cmd /k "npm run dev"

echo ================================
echo ✅ All services launched!
echo Frontend should be available at: http://localhost:5173/
echo ================================
pause
