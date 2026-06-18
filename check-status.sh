#!/bin/bash

echo "==============================================="
echo "🎉 BookLibrary Admin User Management - Status"
echo "==============================================="
echo ""

# Check if services are running
echo "📊 SERVICE STATUS:"
echo "---"

if nc -zv localhost 5049 >/dev/null 2>&1; then
  echo "✅ Backend API: http://localhost:5049 (running)"
else
  echo "❌ Backend API: http://localhost:5049 (NOT running)"
fi

if nc -zv localhost 3000 >/dev/null 2>&1; then
  echo "✅ Frontend: http://localhost:3000 (running)"
else
  echo "❌ Frontend: http://localhost:3000 (NOT running)"
fi

echo ""
echo "📁 NEW FILES CREATED:"
echo "---"

FILES=(
  "book-library-frontend/src/api/userApi.ts"
  "book-library-frontend/src/components/UserManagement.tsx"
  "book-library-frontend/src/styles/UserManagement.css"
)

for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    size=$(stat -f%z "$file" 2>/dev/null || stat -c%s "$file" 2>/dev/null)
    echo "✅ $file ($size bytes)"
  else
    echo "❌ $file (MISSING)"
  fi
done

echo ""
echo "🔧 MODIFIED FILES:"
echo "---"

MODIFIED=(
  "book-library-frontend/src/App.tsx"
)

for file in "${MODIFIED[@]}"; do
  if [ -f "$file" ]; then
    echo "✅ $file"
    grep -n "UserManagement\|showAdminPanel" "$file" | head -3
  fi
done

echo ""
echo "🧪 API ENDPOINTS AVAILABLE:"
echo "---"
echo "GET  /api/users (requires admin role)"
echo "PUT  /api/users/{id}/role (requires admin role)"
echo ""

echo "👤 TEST ACCOUNTS:"
echo "---"
echo "Username: admindemo"
echo "Password: AdminPass123"
echo "Role:     admin ✅"
echo ""

