@echo off
REM StyleCart E-Commerce - Quick Start Script for Windows

echo.
echo ╔════════════════════════════════════════════╗
echo ║          🛍️  STYLECART ECOMMERCE 🛍️         ║
echo ║           Quick Setup & Run Script         ║
echo ╚════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js is not installed!
    echo.
    echo Please download and install Node.js from:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js found!
echo.

REM Check if npm modules are installed
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    echo.
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ Error installing dependencies
        pause
        exit /b 1
    )
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed!
    echo.
)

REM Start the server
echo 🚀 Starting StyleCart Server...
echo.
call npm start

pause
