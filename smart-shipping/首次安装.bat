@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js v24.14.0 first. & pause & exit /b 1)
for /f "tokens=*" %%v in ('node --version') do set NODE_VERSION=%%v
if not "%NODE_VERSION%"=="v24.14.0" (echo Expected Node v24.14.0, found %NODE_VERSION%. & pause & exit /b 1)
for /f "tokens=*" %%v in ('npm --version') do set NPM_VERSION=%%v
if not "%NPM_VERSION%"=="11.9.0" (echo Expected npm 11.9.0, found %NPM_VERSION%. & pause & exit /b 1)
call npm ci
if errorlevel 1 (echo Dependency installation failed. & pause & exit /b 1)
echo Dependencies installed.
pause
