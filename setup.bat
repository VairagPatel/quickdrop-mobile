@echo off
echo ========================================
echo QuickDrop Mobile - Clean Setup
echo ========================================
echo.

echo [1/4] Removing old node_modules...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo Done!
echo.

echo [2/4] Installing dependencies...
call npm install
echo Done!
echo.

echo [3/4] Clearing Expo cache...
call npx expo start -c --clear
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Scan the QR code with Expo Go app
echo 2. Make sure your phone and PC are on same WiFi
echo 3. Enjoy QuickDrop!
echo.
pause
