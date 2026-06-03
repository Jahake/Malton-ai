@echo off
title MALTON AI COMPLETE INSTALLER

echo ==========================================
echo MALTON AI COMPLETE INSTALLATION
echo ==========================================
echo.

:: Python Backend
echo Installing Python Packages...
pip install --upgrade pip

pip install ^
fastapi ^
uvicorn ^
websockets ^
websocket-client ^
requests ^
numpy ^
pandas ^
MetaTrader5 ^
yfinance ^
schedule ^
rich ^
beautifulsoup4 ^
curl_cffi ^
python-dotenv ^
pydantic ^
sqlalchemy ^
peewee

echo.
echo Backend Packages Installed.
echo.

:: Frontend Packages
echo Installing Frontend Packages...

npm install

npm install ^
react ^
react-dom ^
zustand ^
axios ^
socket.io-client ^
lightweight-charts ^
framer-motion ^
lucide-react ^
recharts ^
date-fns ^
clsx

echo.
echo Frontend Packages Installed.
echo.

:: Build Frontend
echo Building Frontend...
npm run build

echo.
echo ==========================================
echo INSTALLATION COMPLETE
echo ==========================================
echo.

echo NEXT STEPS:
echo.
echo 1. Open MT5
echo 2. Login MT5 Account
echo 3. Start Backend:
echo.
echo python bridge_server.py
echo.
echo 4. Start Frontend:
echo.
echo npm run dev
echo.
pause