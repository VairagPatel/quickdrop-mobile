import React from 'react';
import { Text } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { COLORS, FONTS } from '../constants/theme';
import { RootStackParamList, TabParamList, RiderTabParamList } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';
import TrackingScreen from '../screens/TrackingScreen';
import RiderHomeScreen from '../screens/RiderHomeScreen';
import RiderDeliveryScreen from '../screens/RiderDeliveryScreen';
import RiderEarningsScreen from '../screens/RiderEarningsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();
const RiderTab = createBottomTabNavigator<RiderTabParamList>();

function TabIcon({ icon }: { icon: string }) {
  return <Text style={{ fontSize: FONTS.xl }}>{icon}</Text>;
}

function CustomerTabNavigator() {
  const { getItemCount } = useCart();
  const cartCount = getItemCount();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarLabelStyle: {
          fontSize: FONTS.xs,
          fontWeight: '700',
          letterSpacing: 0.5,
        },
        headerStyle: {
          backgroundColor: COLORS.surface,
          borderBottomColor: COLORS.border,
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          color: COLORS.text,
          fontSize: FONTS.lg,
          fontWeight: '800',
          letterSpacing: 0.5,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="🏠" />,
          title: 'QuickDrop',
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="🛒" />,
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.accent,
            color: COLORS.white,
            fontSize: FONTS.xs,
            fontWeight: '700',
          },
        }}
      />
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="📦" />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="👤" />,
        }}
      />
    </Tab.Navigator>
  );
}

function RiderTabNavigator() {
  return (
    <RiderTab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: COLORS.accent,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarLabelStyle: {
          fontSize: FONTS.xs,
          fontWeight: '700',
          letterSpacing: 0.5,
        },
        headerStyle: {
          backgroundColor: COLORS.surface,
          borderBottomColor: COLORS.border,
          borderBottomWidth: 1,
        },
        headerTitleStyle: {
          color: COLORS.text,
          fontSize: FONTS.lg,
          fontWeight: '800',
          letterSpacing: 0.5,
        },
      }}
    >
      <RiderTab.Screen
        name="RiderHome"
        component={RiderHomeScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="🏍️" />,
          title: 'QuickDrop Rider',
          tabBarLabel: 'Home',
        }}
      />
      <RiderTab.Screen
        name="RiderEarnings"
        component={RiderEarningsScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="💰" />,
          title: 'Earnings',
          tabBarLabel: 'Earnings',
        }}
      />
      <RiderTab.Screen
        name="RiderProfile"
        component={ProfileScreen}
        options={{
          tabBarIcon: () => <TabIcon icon="👤" />,
          title: 'Profile',
          tabBarLabel: 'Profile',
        }}
      />
    </RiderTab.Navigator>
  );
}

export default function AppNavigator() {
  const { user } = useAuth();
  const isRider = user?.role === 'rider';

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.surface,
        },
        headerTitleStyle: {
          color: COLORS.text,
          fontSize: FONTS.lg,
          fontWeight: '800',
          letterSpacing: 0.5,
        },
        headerTintColor: COLORS.accent,
        contentStyle: {
          backgroundColor: COLORS.background,
        },
      }}
    >
      {isRider ? (
        <>
          <Stack.Screen
            name="RiderTabs"
            component={RiderTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="RiderDelivery"
            component={RiderDeliveryScreen}
            options={{ title: 'Active Delivery' }}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="MainTabs"
            component={CustomerTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Tracking"
            component={TrackingScreen}
            options={{ title: 'Track Order' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}
