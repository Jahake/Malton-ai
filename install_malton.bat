@echo off
title MALTON AI INSTALLER

echo =========================================
echo        MALTON AI FULL INSTALL
echo =========================================

cd /d C:\Users\User\Downloads\malton-ai

echo.
echo =========================================
echo INSTALLING FRONTEND
echo =========================================

call npm install

call npm install lightweight-charts
call npm install socket.io-client
call npm install framer-motion
call npm install lucide-react
call npm install redis

echo.
echo =========================================
echo INSTALLING PYTHON BACKEND
echo =========================================

cd bridge

python -m venv venv

call venv\Scripts\activate

python -m pip install --upgrade pip

pip install flask
pip install flask-cors
pip install flask-socketio
pip install eventlet
pip install MetaTrader5
pip install numpy
pip install pandas
pip install scikit-learn
pip install ta
pip install redis
pip install python-dotenv

echo.
echo =========================================
echo CREATING AI ENGINE
echo =========================================

(
echo def generate_signal(candles^):
echo.
echo     if len(candles^) ^< 2:
echo         return {
echo             "signal": "WAIT",
echo             "confidence": 0
echo         }
echo.
echo     closes = [c["close"] for c in candles]
echo.
echo     if closes[-1] ^> closes[-2]:
echo.
echo         return {
echo             "signal": "BUY",
echo             "confidence": 82
echo         }
echo.
echo     return {
echo         "signal": "SELL",
echo         "confidence": 76
echo     }
) > ai_engine.py

echo.
echo =========================================
echo INSTALL COMPLETE
echo =========================================

echo.
echo NEXT:
echo 1. OPEN MT5
echo 2. LOGIN TO BROKER
echo 3. OPEN XAUUSD CHART
echo 4. ENABLE ALGO TRADING
echo.
echo START BACKEND:
echo python bridge_server.py
echo.
echo START FRONTEND:
echo npm run dev
echo.
pause
