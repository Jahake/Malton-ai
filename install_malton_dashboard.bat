@echo off
title MALTON AI DASHBOARD INSTALL

cd /d C:\Users\User\Downloads\malton-ai

echo Installing dashboard packages...

call npm install

call npm install axios
call npm install socket.io-client
call npm install react-router-dom
call npm install lucide-react
call npm install lightweight-charts
call npm install recharts
call npm install framer-motion
call npm install date-fns

echo.
echo Dashboard Packages Installed
echo.

echo Starting Vite...
npm run dev

pause