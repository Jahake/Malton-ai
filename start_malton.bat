@echo off

start "Bridge" cmd /k "cd /d C:\Users\User\Downloads\malton-ai\bridge && venv\Scripts\activate && python bridge_server.py"

timeout /t 5 >nul

start "Frontend" cmd /k "cd /d C:\Users\User\Downloads\malton-ai && npm run dev"