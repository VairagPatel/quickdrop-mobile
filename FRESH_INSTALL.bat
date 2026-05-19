@echo off
echo ========================================
echo QuickDrop Mobile - Fresh Install
echo ========================================
echo.

echo [1/3] Cleaning old installation...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo Done!
echo.

echo [2/3] Installing dependencies...
call npm install
echo Done!
echo.

echo [3/3] Starting Expo...
echo.
call npx expo start
echo.

pause
