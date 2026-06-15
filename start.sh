#!/bin/bash

# StyleCart E-Commerce - Quick Start Script for Linux/Mac

echo ""
echo "╔════════════════════════════════════════════╗"
echo "║          🛍️  STYLECART ECOMMERCE 🛍️         ║"
echo "║           Quick Setup & Run Script         ║"
echo "╚════════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed!"
    echo ""
    echo "Please download and install Node.js from:"
    echo "https://nodejs.org/"
    echo ""
    exit 1
fi

echo "✅ Node.js found! ($(node --version))"
echo ""

# Check if npm modules are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    echo ""
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Error installing dependencies"
        exit 1
    fi
    echo ""
    echo "✅ Dependencies installed successfully!"
    echo ""
else
    echo "✅ Dependencies already installed!"
    echo ""
fi

# Start the server
echo "🚀 Starting StyleCart Server..."
echo ""
npm start
