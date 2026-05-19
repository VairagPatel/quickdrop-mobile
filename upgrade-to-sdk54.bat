@echo off
echo ========================================
echo QuickDrop Mobile - Upgrade to SDK 54
echo ========================================
echo.

echo [1/4] Cleaning old installation...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo Done!
echo.

echo [2/4] Installing dependencies with SDK 54...
call npm install
echo Done!
echo.

echo [3/4] Verifying Expo packages...
call npx expo install --check
echo Done!
echo.

echo [4/4] Starting Expo with clean cache...
echo.
call npx expo start -c
echo.

echo ========================================
echo Upgrade Complete!
echo ========================================
echo Your project is now using SDK 54
echo Compatible with your Expo Go app!
echo.
pause
