# 🔧 Installation Commands - QuickDrop Mobile

## ⚡ Quick Fix (Run These Commands)

### Option 1: Automated Script (Easiest)
```bash
install-all.bat
```

### Option 2: Manual Commands (Copy & Paste)
```bash
# Clean old installation
rmdir /s /q node_modules
del package-lock.json

# Install all dependencies
npm install

# Install missing Expo packages
npx expo install expo-asset expo-constants expo-font expo-linking expo-splash-screen react-native-gesture-handler

# Start with clean cache
npx expo start -c
```

### Option 3: One-Line Command
```bash
rmdir /s /q node_modules & del package-lock.json & npm install & npx expo install expo-asset expo-constants expo-font expo-linking expo-splash-screen react-native-gesture-handler & npx expo start -c
```

## 📦 Missing Packages Added

The following packages were missing and have been added to `package.json`:

- ✅ `expo-asset` - Asset management
- ✅ `expo-constants` - App constants
- ✅ `expo-font` - Custom fonts
- ✅ `expo-linking` - Deep linking
- ✅ `expo-splash-screen` - Splash screen
- ✅ `react-native-gesture-handler` - Touch gestures

## 🎯 Expected Result

After running the commands:

```
✅ node_modules installed
✅ All Expo packages installed
✅ Metro bundler starts
✅ QR code appears
✅ No errors!
```

## 🚀 Quick Start

```bash
# Just run this:
install-all.bat
```

Then scan the QR code with Expo Go!

## 🔍 Verify Installation

Check if packages are installed:
```bash
npm list expo-asset
npm list react-native-gesture-handler
```

Should show the installed versions without errors.

## 💡 Why These Packages?

- **expo-asset**: Required by Metro bundler for asset handling
- **expo-constants**: Provides app configuration constants
- **expo-font**: Font loading (even if not using custom fonts)
- **expo-linking**: URL handling and deep links
- **expo-splash-screen**: Splash screen management
- **react-native-gesture-handler**: Required by React Navigation

## ✅ Complete Package List

After installation, you'll have:

```json
{
  "expo": "~52.0.0",
  "expo-asset": "~11.0.1",
  "expo-constants": "~17.0.3",
  "expo-font": "~13.0.1",
  "expo-linking": "~7.0.3",
  "expo-location": "~18.0.4",
  "expo-notifications": "~0.29.9",
  "expo-splash-screen": "~0.29.16",
  "expo-status-bar": "~2.0.0",
  "react": "18.3.1",
  "react-native": "0.76.5",
  "react-native-gesture-handler": "~2.20.2",
  "react-native-safe-area-context": "4.12.0",
  "react-native-screens": "~4.2.0",
  "@react-navigation/bottom-tabs": "^6.5.20",
  "@react-navigation/native": "^6.1.17",
  "@react-navigation/stack": "^6.3.29"
}
```

## 🆘 Troubleshooting

### Error: "Cannot find package"
**Solution**: Run `npm install` again

### Error: "Metro bundler fails"
**Solution**: 
```bash
npx expo start -c --clear
```

### Error: "Version mismatch"
**Solution**:
```bash
npx expo install --fix
```

### Error: "Network timeout"
**Solution**:
```bash
npm config set registry https://registry.npmjs.org/
npm install
```

---

**Just run `install-all.bat` and you're good to go!** 🚀
