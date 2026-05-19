# 🏍️ Quick Start: Rider Mode

## Switch to Rider Mode in 2 Steps

### Step 1: Change the Role
Open `src/context/AuthContext.tsx` and find line 23:

```typescript
const [user, setUser] = useState<User | null>({
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'customer', // ← Change this to 'rider'
});
```

Change it to:

```typescript
const [user, setUser] = useState<User | null>({
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'rider', // ← Now it's rider mode!
});
```

### Step 2: Reload the App
- Press `r` in the terminal where Expo is running
- Or shake your device and tap "Reload"

---

## 🎮 Test the Rider Experience

### 1. Go Online
- Tap the **Availability Status** button
- It turns green when you're available

### 2. Receive an Order
- Wait ~3 seconds
- An order alert appears with a 15-second countdown
- Tap **ACCEPT** (green button)

### 3. Complete the Delivery
- Check all items in the checklist
- Tap **MARK AS PICKED UP**
- Tap **MARK AS DELIVERED**

### 4. View Your Earnings
- Tap the **💰 Earnings** tab at the bottom
- See your completed deliveries and total earnings

---

## 🔄 Switch Back to Customer Mode

Change `role: 'rider'` back to `role: 'customer'` in `AuthContext.tsx` and reload.

---

## 📱 Rider Screens Overview

| Screen | Icon | Purpose |
|--------|------|---------|
| **Home** | 🏍️ | Toggle availability, accept orders |
| **Earnings** | 💰 | View earnings and delivery history |
| **Profile** | 👤 | Rider profile settings |

---

## 🎨 Color Scheme

- **Background**: Dark (`#080810`)
- **Accent**: Orange (`#FF5C28`)
- **Available**: Green (`#00D97E`)
- **Offline**: Gray (`#6B6B8A`)

---

That's it! You're ready to test the rider experience. 🚀
