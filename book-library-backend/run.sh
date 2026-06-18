#!/bin/bash
# BookLibrary Backend Runner
# Usage: ./run.sh [clean]

set -e

cd "$(dirname "$0")"

if [ "$1" = "clean" ]; then
    echo "🧹 Cleaning build artifacts..."
    rm -rf bin obj BookLibrary.Core/bin BookLibrary.Core/obj BookLibrary.Infrastructure/bin BookLibrary.Infrastructure/obj
    echo "✅ Clean complete"
fi

echo "🔨 Building BookLibrary.csproj..."
dotnet build BookLibrary.csproj -q

echo "🚀 Starting API..."
dotnet run --no-build
