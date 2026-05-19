# 🔧 QuickDrop Mobile - Setup Instructions

## ⚠️ Expo SDK Version Issue - FIXED

The project has been downgraded from **Expo SDK 55** to **Expo SDK 52** (stable version) to ensure compatibility with Expo Go.

## 🚀 Setup Steps

### 1. Clean Install Dependencies

```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Or on Windows:
rmdir /s /q node_modules
del package-lock.json

# Install fresh dependencies
npm install
```

### 2. Clear Expo Cache

```bash
npx expo start -c
```

### 3. Update Expo Go App

Make sure you have the **latest Expo Go** app installed:
- **Android**: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)

### 4. Start the App

```bash
npm start
```

Then scan the QR code with Expo Go.

## 📦 What Changed

### Before (SDK 55 - Too New)
```json
"expo": "~55.0.25"
"react": "19.2.0"
"react-native": "0.83.6"
```

### After (SDK 52 - Stable)
```json
"expo": "~52.0.0"
"react": "18.3.1"
"react-native": "0.76.5"
```

## ✅ Verification

After running `npm install`, you should see:
- No errors during installation
- Expo Go app can scan and open the project
- App loads without compatibility errors

## 🐛 If Still Having Issues

### Option 1: Use Development Build (Recommended for Production)
```bash
npx expo install expo-dev-client
npx expo run:android
# or
npx expo run:ios
```

### Option 2: Use Web Version (Quick Testing)
```bash
npm run web
```

### Option 3: Check Expo Go Version
- Open Expo Go app
- Go to Settings
- Check version (should be 2.32.0 or higher)

## 📱 Alternative: Use Expo Dev Client

If you want to use the latest features, create a development build:

```bash
# Install dev client
npx expo install expo-dev-client

# Build for Android
npx expo run:android

# Build for iOS
npx expo run:ios
```

This creates a custom version of Expo Go with your exact SDK version.

## 🎯 Expected Result

After following these steps:
1. ✅ `npm install` completes successfully
2. ✅ `npm start` launches Metro bundler
3. ✅ QR code appears
4. ✅ Expo Go scans and opens the app
5. ✅ App loads with QuickDrop home screen

## 💡 Quick Commands

```bash
# Clean install
rm -rf node_modules package-lock.json && npm install

# Start with cache clear
npx expo start -c

# Run on Android emulator
npm run android

# Run on iOS simulator
npm run ios

# Run in web browser
npm run web
```

## 🔍 Troubleshooting

### Error: "Project is incompatible with Expo Go"
**Solution**: Follow steps 1-3 above to reinstall with SDK 52

### Error: "Metro bundler failed to start"
**Solution**: 
```bash
npx expo start -c --clear
```

### Error: "Cannot find module"
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Network error"
**Solution**: Make sure your phone and computer are on the same WiFi network

---

**Ready to go!** Run the commands above and your app will work perfectly. 🎉
