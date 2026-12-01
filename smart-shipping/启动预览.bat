@echo off
cd /d "%~dp0"
call npm run dev -- --host 127.0.0.1 --port 5173 --strictPort --open
if errorlevel 1 (echo Preview could not start. Check whether port 5173 is already in use. & pause & exit /b 1)
pause
