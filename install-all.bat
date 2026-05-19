@echo off
echo ========================================
echo QuickDrop Mobile - Complete Setup
echo ========================================
echo.

echo [1/5] Cleaning old installation...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo Done!
echo.

echo [2/5] Installing dependencies...
call npm install
echo Done!
echo.

echo [3/5] Installing Expo packages...
call npx expo install expo-asset expo-constants expo-font expo-linking expo-splash-screen
echo Done!
echo.

echo [4/5] Installing React Native packages...
call npx expo install react-native-gesture-handler
echo Done!
echo.

echo [5/5] Starting Expo with clean cache...
echo.
call npx expo start -c
echo.

echo ========================================
echo Setup Complete!
echo ========================================
pause
