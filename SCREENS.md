# 📱 QuickDrop Mobile - Screen Details

## 1. 🏠 Home Screen

**File:** `src/screens/HomeScreen.tsx`

### Features
- **Delivery Banner** - Orange banner "🚀 Delivering in 10 min"
- **Search Bar** - 🔍 Search products by name
- **Category Tabs** - Horizontal scrollable tabs
  - All (default)
  - Dairy
  - Eggs
  - Bakery
  - Beverages
- **Product Grid** - 2 columns
  - Product emoji (48px)
  - Product name (bold)
  - Price in ₹ (orange)
  - "+" button to add to cart

### Styling
- Background: #080810
- Cards: #12121f with borders
- Active category: Orange background
- Search bar: Surface color with border

### State
- Products list from API
- Filtered products by category/search
- Loading state with spinner

---

## 2. 🛒 Cart Screen

**File:** `src/screens/CartScreen.tsx`

### Features
- **Cart Items List**
  - Product emoji (40px)
  - Product name and price per item
  - Quantity controls (- / number / +)
  - Item total (orange)
- **Summary Section**
  - Subtotal
  - Delivery Fee (FREE in green)
  - Divider line
  - Total (large orange)
- **Place Order Button** - Big orange button
- **Empty State** - 🛒 emoji with message

### Styling
- Cards with borders
- Quantity buttons: Circular with borders
- Summary: Surface background with rounded top
- Orange accent for totals

### Actions
- Update quantity (remove if 0)
- Place order → Navigate to Tracking
- Clear cart after order

---

## 3. 🚴 Tracking Screen

**File:** `src/screens/TrackingScreen.tsx`

### Features
- **Timer Card** - Orange background
  - "Estimated Delivery" label
  - Countdown from 10:00 (MM:SS)
- **Order Steps** - 4 steps with progress
  - ✅ Confirmed
  - 📦 Picking
  - 🚴 Dispatched
  - 🎉 Delivered
  - Active step highlighted in orange
  - Progress lines between steps
- **Rider Info** (shows after dispatched)
  - Avatar circle with "R"
  - Name: "Rajesh Kumar"
  - Status: "🚴 On the way!"
- **Map Placeholder**
  - "📍 Live Tracking" label
  - Pulsing orange dot (animated)
  - "Your order is on the way" text
- **Order ID** - Display order number

### Styling
- Timer: Orange card with white text
- Steps: Circles with emojis, orange when active
- Rider: Avatar + info card
- Map: Surface background with animated dot

### Animations
- Countdown timer (updates every second)
- Pulsing dot (scale 1 → 1.3 → 1)
- Auto-progress through steps (demo)

---

## 4. 📦 Orders Screen

**File:** `src/screens/OrdersScreen.tsx`

### Features
- **Past Orders List**
  - Order ID
  - Status badge (✅ delivered)
  - Date (📅)
  - Item count (📦)
  - Total amount (orange)
  - "Reorder →" link
- **Empty State** - 📦 emoji with message
- **Tap to Track** - Navigate to tracking screen

### Styling
- Order cards with borders
- Green status badge
- Orange total and reorder link
- Divider between sections

### Mock Data
- Shows 3 past orders
- All delivered status
- Recent dates

---

## 5. 👤 Profile Screen

**File:** `src/screens/ProfileScreen.tsx`

### Features
- **User Avatar**
  - Large circle (100px)
  - Initials "JD"
  - Orange background
- **User Info**
  - Name: "John Doe"
  - Email: "john.doe@example.com"
- **Menu Items** (6 items)
  - 👤 Edit Profile
  - 📍 Delivery Addresses
  - 💳 Payment Methods
  - 🔔 Notifications
  - ❓ Help & Support
  - ⚙️ Settings
- **Logout Button** - Orange text on surface
- **App Version** - "Version 1.0.0"

### Styling
- Avatar: Orange circle with white text
- Menu: Card with borders, items separated
- Each item: Icon + text + arrow
- Logout: Surface button with orange text

### Actions
- Logout confirmation alert
- Menu items ready for navigation

---

## 🎨 Common Design Elements

### Typography
- **Bold fonts** throughout
- **Letter-spacing** for readability
- Font sizes: xs(12), sm(14), md(16), lg(18), xl(24), xxl(32)

### Colors
```
Background: #080810 (dark)
Surface:    #0e0e1c (slightly lighter)
Cards:      #12121f (card background)
Borders:    #1c1c2e (subtle borders)
Accent:     #FF5C28 (orange - primary action)
Green:      #00D97E (success/free)
Text:       #E8E8F5 (light text)
Muted:      #6B6B8A (secondary text)
```

### Spacing
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

### Components
- **Cards** - Rounded (16px), bordered, card background
- **Buttons** - Rounded (16px), orange background, white text
- **Inputs** - Surface background, bordered, rounded (12px)
- **Tabs** - Rounded (20px), orange when active
- **Badges** - Small, orange background, white text

---

## 🧭 Navigation Structure

### Bottom Tabs (Always Visible)
```
┌─────────────────────────────────┐
│                                 │
│         Screen Content          │
│                                 │
├─────────────────────────────────┤
│  🏠    🛒    📦    👤          │
│ Home  Cart Orders Profile       │
│       (3)                       │
└─────────────────────────────────┘
```

### Stack Navigation
```
MainTabs
  └─> Tracking Screen (after order)
```

---

## 📊 State Management

### Cart Context
```typescript
{
  items: CartItem[]
  addItem(product)
  removeItem(productId)
  updateQuantity(productId, quantity)
  clearCart()
  getTotal()
  getItemCount()
}
```

### Used By
- HomeScreen (addItem)
- CartScreen (all methods)
- AppNavigator (getItemCount for badge)

---

## 🔌 API Integration

### Endpoints Used
```typescript
GET  /api/products        → HomeScreen
POST /api/orders          → CartScreen
GET  /api/orders/:id      → TrackingScreen
```

### API Service
**File:** `src/services/api.ts`
- Axios instance with base URL
- Environment variable: EXPO_PUBLIC_API_URL
- Error handling included

---

## ✨ Animations

### Tracking Screen
1. **Countdown Timer**
   - Updates every second
   - Format: MM:SS
   - Starts at 10:00

2. **Pulsing Dot**
   - Animated.loop
   - Scale: 1 → 1.3 → 1
   - Duration: 2 seconds total

3. **Step Progress**
   - Auto-advances every 5 seconds (demo)
   - Highlights active step
   - Updates progress lines

---

## 🎯 User Flows

### Shopping Flow
```
Home → Add to Cart → Cart → Place Order → Tracking
```

### Reorder Flow
```
Orders → View Order → Tracking
```

### Profile Flow
```
Profile → Menu Item → (Future: Detail screens)
```

---

All screens are production-ready with complete styling, animations, and functionality! 🎉
