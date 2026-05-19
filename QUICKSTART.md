# 🚀 QuickDrop Mobile - Quick Start Guide

## ✅ What's Been Built

A complete React Native (Expo) customer app with:

### 📱 Screens
1. **Home** - Product browsing with categories and search
2. **Cart** - Shopping cart with quantity controls
3. **Orders** - Past orders history
4. **Profile** - User profile and settings
5. **Tracking** - Real-time order tracking with countdown

### 🎨 Features
- ✅ Exact color scheme matching web dashboard
- ✅ Bold fonts with letter-spacing
- ✅ 2-column product grid
- ✅ Category filtering (All, Dairy, Eggs, Bakery, Beverages)
- ✅ Search functionality
- ✅ Cart badge with item count
- ✅ Animated countdown timer (10:00)
- ✅ Pulsing map dot animation
- ✅ Order status progression
- ✅ Empty states

## 🏃 How to Run

### 1. Start the API Server (if not running)
```bash
cd ../quickdrop-api
npm run dev
```

### 2. Start the Mobile App
```bash
npm start
```

### 3. Open on Device
- **Scan QR code** with Expo Go app (iOS/Android)
- **Press 'a'** for Android emulator
- **Press 'i'** for iOS simulator
- **Press 'w'** for web browser

## 📂 Project Structure

```
src/
├── screens/          # All 5 screens
├── navigation/       # Tab + Stack navigation
├── context/          # Cart state management
├── services/         # API calls
├── constants/        # Colors, spacing, fonts
└── types/            # TypeScript interfaces
```

## 🎯 Key Files

- **App.tsx** - Main entry point with providers
- **src/navigation/AppNavigator.tsx** - Navigation setup
- **src/context/CartContext.tsx** - Cart state
- **src/services/api.ts** - API integration
- **src/constants/colors.ts** - Color scheme

## 🔧 Configuration

The API URL is set in `.env`:
```
EXPO_PUBLIC_API_URL=http://192.168.29.28:3000
```

Update this to match your API server address.

## 📱 Navigation

**Bottom Tabs:**
- 🏠 Home
- 🛒 Cart (with badge)
- 📦 Orders
- 👤 Profile

**Stack Screens:**
- 🚴 Tracking (after placing order)

## 🛒 User Flow

1. Browse products on **Home** screen
2. Add items to cart with **+** button
3. View cart with **Cart** tab (badge shows count)
4. Adjust quantities with **+/-** buttons
5. Tap **Place Order** button
6. Navigate to **Tracking** screen
7. Watch order progress with countdown timer
8. See rider info and live map

## 🎨 Color Scheme

```typescript
Background: #080810
Surface:    #0e0e1c
Cards:      #12121f
Borders:    #1c1c2e
Accent:     #FF5C28 (orange)
Green:      #00D97E
Text:       #E8E8F5
Muted:      #6B6B8A
```

## 📦 Dependencies (Already Installed)

- React Navigation (Bottom Tabs + Stack)
- Axios (API calls)
- Expo Status Bar
- React Native Safe Area Context
- React Native Screens

## 🔥 Ready to Go!

Everything is set up and ready. Just run `npm start` and scan the QR code!

## 💡 Tips

- Make sure your phone and computer are on the same network
- Update the API URL in `.env` if needed
- Use Expo Go app for quick testing
- Check the console for any errors

## 🐛 Troubleshooting

**Can't connect to API?**
- Check API is running
- Update EXPO_PUBLIC_API_URL in .env
- Make sure devices are on same network

**App won't start?**
- Run `npm install` to ensure dependencies
- Clear cache: `expo start -c`
- Restart Metro bundler

**Navigation not working?**
- All navigation is set up correctly
- Check console for errors

---

**Built with ❤️ for QuickDrop - 10-minute delivery!**
