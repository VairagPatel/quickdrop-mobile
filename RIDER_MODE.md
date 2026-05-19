# QuickDrop Rider Mode

## Overview
The QuickDrop app now supports both **Customer** and **Rider** modes with role-based navigation.

## Features Added

### 1. **RiderHomeScreen** 🏍️
- **Availability Toggle**: Switch between Available (green) and Offline (gray)
- **Incoming Order Alerts**: 
  - Shows store and customer addresses
  - Displays items count and order total
  - 15-second countdown timer with auto-reject
  - ACCEPT (green) and REJECT (red) buttons
- **Today's Earnings Summary**: Shows completed orders and total earnings

### 2. **RiderDeliveryScreen** 📦
- **Two-Step Process**:
  - Step 1: Go to Store (highlighted in orange when active)
  - Step 2: Deliver to Customer
- **Order Items Checklist**: Verify all items before pickup
- **Action Buttons**:
  - "Mark as Picked Up" (validates checklist completion)
  - "Mark as Delivered" (completes the delivery)

### 3. **RiderEarningsScreen** 💰
- **Today's Performance**: Total orders and earnings summary
- **Average per Delivery**: Calculated automatically
- **Completed Deliveries List**: Shows order ID, area, amount earned, and time

## How to Switch Between Modes

### To Test Rider Mode:
Open `src/context/AuthContext.tsx` and change the default role:

```typescript
const [user, setUser] = useState<User | null>({
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'rider', // Change this to 'rider'
});
```

### To Test Customer Mode:
```typescript
const [user, setUser] = useState<User | null>({
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'customer', // Change this to 'customer'
});
```

## Design Consistency
All rider screens follow the same design system as customer screens:
- **Background**: `#080810`
- **Accent Color**: `#FF5C28` (orange)
- **Green**: `#00D97E` (for availability and earnings)
- **Typography**: Same font weights and spacing
- **Card Style**: Consistent rounded corners and borders

## Navigation Structure

### Customer Navigation:
```
MainTabs (Bottom Tabs)
├── Home 🏠
├── Cart 🛒
├── Orders 📦
└── Profile 👤

Stack Screens:
└── Tracking
```

### Rider Navigation:
```
RiderTabs (Bottom Tabs)
├── RiderHome 🏍️
├── RiderEarnings 💰
└── RiderProfile 👤

Stack Screens:
└── RiderDelivery
```

## Future Enhancements
- Implement real authentication with login screen
- Connect to backend API for real-time order assignments
- Add GPS tracking and navigation
- Implement push notifications for new orders
- Add delivery history with date filters
- Include weekly/monthly earnings reports

## Testing
1. Start the app: `npm start` or `npx expo start`
2. Change the role in `AuthContext.tsx`
3. Reload the app to see the corresponding interface
4. Test the rider flow:
   - Toggle availability to "Available"
   - Wait for incoming order (simulated after 3 seconds)
   - Accept the order
   - Complete the checklist
   - Mark as picked up
   - Mark as delivered
   - Check earnings screen
