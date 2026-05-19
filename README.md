# QuickDrop Mobile - Customer App

A React Native (Expo) customer app for QuickDrop, a 10-minute delivery service.

## Features

- 🏠 **Home Screen**: Browse products by category with search functionality
- 🛒 **Cart Screen**: Manage cart items with quantity controls
- 📦 **Orders Screen**: View past orders and reorder
- 👤 **Profile Screen**: User profile and settings
- 🚴 **Tracking Screen**: Real-time order tracking with countdown timer

## Color Scheme

- Background: `#080810`
- Surface: `#0e0e1c`
- Cards: `#12121f`
- Borders: `#1c1c2e`
- Accent: `#FF5C28` (orange)
- Green: `#00D97E`
- Text: `#E8E8F5`
- Muted: `#6B6B8A`

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure API URL**:
   Update `.env` file with your API URL:
   ```
   EXPO_PUBLIC_API_URL=http://192.168.29.28:3000
   ```

3. **Start the app**:
   ```bash
   npm start
   ```

4. **Run on device**:
   - iOS: `npm run ios`
   - Android: `npm run android`
   - Web: `npm run web`

## Project Structure

```
quickdrop-mobile/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx       # Product listing with categories
│   │   ├── CartScreen.tsx       # Shopping cart
│   │   ├── OrdersScreen.tsx     # Past orders
│   │   ├── ProfileScreen.tsx    # User profile
│   │   └── TrackingScreen.tsx   # Order tracking
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Navigation setup
│   ├── context/
│   │   └── CartContext.tsx      # Cart state management
│   ├── services/
│   │   └── api.ts               # API calls
│   ├── constants/
│   │   └── colors.ts            # Color scheme
│   └── types/
│       └── index.ts             # TypeScript types
├── App.tsx                      # App entry point
└── package.json
```

## API Endpoints

- `GET /api/products` - Fetch all products
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details

## Technologies

- React Native (Expo)
- TypeScript
- React Navigation (Stack + Bottom Tabs)
- React Context API (State Management)
- Axios (HTTP Client)

## Development

The app uses:
- **Context API** for cart state management
- **React Navigation** for routing
- **StyleSheet** for styling (no external UI libraries)
- **Expo** for easy development and deployment

## Notes

- All screens are fully styled with the exact color scheme
- Bold system fonts with letter-spacing for better readability
- Responsive 2-column product grid
- Animated countdown timer and pulsing map dot
- Cart badge shows item count
- Free delivery for all orders
