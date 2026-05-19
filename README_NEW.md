# QuickDrop Mobile - Fresh Build

## ✅ Complete React Native Expo App

Built from scratch with **Expo SDK 51** (stable and widely supported).

### 🎯 Features

- 🏠 **Home Screen** - Product browsing with categories and search
- 🛒 **Cart Screen** - Shopping cart with quantity controls
- 🚴 **Tracking Screen** - Real-time order tracking with countdown
- 📦 **Orders Screen** - Past orders history
- 👤 **Profile Screen** - User profile and settings

### 🎨 Exact Color Scheme

```
Background: #080810
Surface:    #0e0e1c
Cards:      #12121f
Borders:    #1c1c2e
Accent:     #FF5C28 (orange)
Green:      #00D97E
Text:       #E8E8F5
Muted:      #6B6B8A
```

## 🚀 Installation

### Option 1: Automated (Easiest)
```bash
FRESH_INSTALL.bat
```

### Option 2: Manual
```bash
# Clean install
rmdir /s /q node_modules
del package-lock.json

# Install dependencies
npm install

# Start Expo
npx expo start
```

## 📦 Dependencies

- **Expo SDK 51** (stable)
- **React 18.2.0**
- **React Native 0.74.5**
- **React Navigation 6.x**
- **Axios** for API calls

## 🔧 Configuration

Update `.env` with your API URL:
```
EXPO_PUBLIC_API_URL=http://192.168.29.28:3000
```

## 📱 Running the App

After `npm install`:

1. Run `npx expo start`
2. Scan QR code with **Expo Go** app
3. App will load on your device

### Alternative Methods

- **Android**: `npm run android`
- **iOS**: `npm run ios`
- **Web**: `npm run web`

## 📂 Project Structure

```
src/
├── screens/
│   ├── HomeScreen.tsx
│   ├── CartScreen.tsx
│   ├── TrackingScreen.tsx
│   ├── OrdersScreen.tsx
│   └── ProfileScreen.tsx
├── navigation/
│   └── AppNavigator.tsx
├── context/
│   └── CartContext.tsx
├── services/
│   └── api.ts
├── constants/
│   └── theme.ts
└── types/
    └── index.ts
```

## ✨ Key Features

✅ Bottom tab navigation with cart badge
✅ Stack navigation for tracking
✅ React Context for cart state
✅ Category filtering
✅ Product search
✅ Animated countdown timer
✅ Pulsing map dot
✅ Order status progression
✅ Bold fonts with letter-spacing
✅ Exact color matching

## 🎯 Why This Works

- **Expo SDK 51**: Stable, widely supported
- **Simple dependencies**: Only what's needed
- **Native Stack Navigator**: Better performance
- **Clean code**: No unnecessary complexity
- **TypeScript**: Full type safety

## 🆘 Troubleshooting

### "Cannot find module"
```bash
npm install
```

### "Metro bundler fails"
```bash
npx expo start -c
```

### "Expo Go shows error"
1. Update Expo Go app
2. Clear cache: `npx expo start -c`
3. Restart Metro bundler

## ✅ Verification

After installation:
- [ ] `npm install` completes without errors
- [ ] `npx expo start` launches Metro
- [ ] QR code appears
- [ ] Expo Go scans successfully
- [ ] App loads with home screen
- [ ] All navigation works
- [ ] Can add items to cart
- [ ] Cart badge updates

## 🎉 Ready to Go!

Just run:
```bash
FRESH_INSTALL.bat
```

Then scan and enjoy! 🚀
