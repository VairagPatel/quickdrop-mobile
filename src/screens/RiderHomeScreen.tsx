import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { COLORS, SPACING, FONTS } from '../constants/theme';

interface IncomingOrder {
  id: string;
  storeAddress: string;
  customerAddress: string;
  itemsCount: number;
  total: number;
}

export default function RiderHomeScreen({ navigation }: any) {
  const [isAvailable, setIsAvailable] = useState(false);
  const [incomingOrder, setIncomingOrder] = useState<IncomingOrder | null>(null);
  const [countdown, setCountdown] = useState(15);
  const [todayEarnings, setTodayEarnings] = useState(0);
  const [todayOrders, setTodayOrders] = useState(0);

  useEffect(() => {
    // Simulate incoming order when available
    if (isAvailable && !incomingOrder) {
      const timer = setTimeout(() => {
        setIncomingOrder({
          id: 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          storeAddress: '123 Main St, Store Plaza',
          customerAddress: '456 Oak Avenue, Apt 2B',
          itemsCount: 5,
          total: 450,
        });
        setCountdown(15);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isAvailable, incomingOrder]);

  useEffect(() => {
    if (incomingOrder && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (incomingOrder && countdown === 0) {
      handleReject();
    }
  }, [countdown, incomingOrder]);

  const toggleAvailability = () => {
    setIsAvailable(!isAvailable);
    if (isAvailable) {
      setIncomingOrder(null);
    }
  };

  const handleAccept = () => {
    if (incomingOrder) {
      navigation.navigate('RiderDelivery', { order: incomingOrder });
      setIncomingOrder(null);
      setTodayOrders(todayOrders + 1);
    }
  };

  const handleReject = () => {
    Alert.alert('Order Rejected', 'The order has been rejected.');
    setIncomingOrder(null);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Availability Toggle */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Availability Status</Text>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            isAvailable ? styles.toggleActive : styles.toggleInactive,
          ]}
          onPress={toggleAvailability}
        >
          <View style={styles.toggleContent}>
            <View
              style={[
                styles.statusDot,
                isAvailable ? styles.statusDotGreen : styles.statusDotGray,
              ]}
            />
            <Text style={styles.toggleText}>
              {isAvailable ? 'AVAILABLE' : 'OFFLINE'}
            </Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Incoming Order Alert */}
      {incomingOrder && (
        <View style={styles.orderAlert}>
          <View style={styles.alertHeader}>
            <Text style={styles.alertTitle}>🚨 NEW ORDER</Text>
            <View style={styles.countdownBadge}>
              <Text style={styles.countdownText}>{countdown}s</Text>
            </View>
          </View>

          <View style={styles.alertBody}>
            <View style={styles.addressBlock}>
              <Text style={styles.addressLabel}>📍 Store Address</Text>
              <Text style={styles.addressText}>{incomingOrder.storeAddress}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.addressBlock}>
              <Text style={styles.addressLabel}>🏠 Customer Address</Text>
              <Text style={styles.addressText}>{incomingOrder.customerAddress}</Text>
            </View>

            <View style={styles.orderInfo}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Items</Text>
                <Text style={styles.infoValue}>{incomingOrder.itemsCount}</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Total</Text>
                <Text style={styles.infoValue}>₹{incomingOrder.total}</Text>
              </View>
            </View>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionBtn, styles.rejectBtn]}
              onPress={handleReject}
            >
              <Text style={styles.actionBtnText}>REJECT</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, styles.acceptBtn]}
              onPress={handleAccept}
            >
              <Text style={styles.actionBtnText}>ACCEPT</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Waiting State */}
      {isAvailable && !incomingOrder && (
        <View style={styles.waitingCard}>
          <Text style={styles.waitingEmoji}>⏳</Text>
          <Text style={styles.waitingText}>Waiting for orders...</Text>
          <Text style={styles.waitingSubtext}>
            You'll be notified when a new order arrives
          </Text>
        </View>
      )}

      {/* Offline State */}
      {!isAvailable && (
        <View style={styles.offlineCard}>
          <Text style={styles.offlineEmoji}>😴</Text>
          <Text style={styles.offlineText}>You're Offline</Text>
          <Text style={styles.offlineSubtext}>
            Toggle availability to start receiving orders
          </Text>
        </View>
      )}

      {/* Today's Earnings Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Summary</Text>
        <View style={styles.earningsCard}>
          <View style={styles.earningsStat}>
            <Text style={styles.statsLabel}>Orders Completed</Text>
            <Text style={styles.statsValue}>{todayOrders}</Text>
          </View>
          <View style={styles.statsDivider} />
          <View style={styles.earningsStat}>
            <Text style={styles.statsLabel}>Total Earnings</Text>
            <Text style={styles.statsValueAccent}>₹{todayEarnings}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.md,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
    letterSpacing: 0.5,
  },
  toggleButton: {
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 2,
  },
  toggleActive: {
    backgroundColor: COLORS.green + '20',
    borderColor: COLORS.green,
  },
  toggleInactive: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: SPACING.sm,
  },
  statusDotGreen: {
    backgroundColor: COLORS.green,
  },
  statusDotGray: {
    backgroundColor: COLORS.muted,
  },
  toggleText: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 1,
  },
  orderAlert: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginBottom: SPACING.lg,
    overflow: 'hidden',
  },
  alertHeader: {
    backgroundColor: COLORS.accent,
    padding: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  alertTitle: {
    color: COLORS.white,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  countdownBadge: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  countdownText: {
    color: COLORS.accent,
    fontSize: FONTS.md,
    fontWeight: '800',
  },
  alertBody: {
    padding: SPACING.md,
  },
  addressBlock: {
    marginBottom: SPACING.md,
  },
  addressLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  addressText: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '600',
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  orderInfo: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.md,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  infoValue: {
    color: COLORS.accent,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: SPACING.md,
    gap: SPACING.md,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  rejectBtn: {
    backgroundColor: '#DC2626',
  },
  acceptBtn: {
    backgroundColor: COLORS.green,
  },
  actionBtnText: {
    color: COLORS.white,
    fontSize: FONTS.md,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  waitingCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  waitingEmoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  waitingText: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
  },
  waitingSubtext: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    textAlign: 'center',
    fontWeight: '600',
  },
  offlineCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },
  offlineEmoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  offlineText: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
  },
  offlineSubtext: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    textAlign: 'center',
    fontWeight: '600',
  },
  earningsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.lg,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  earningsStat: {
    flex: 1,
    alignItems: 'center',
  },
  statsDivider: {
    width: 1,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.md,
  },
  statsLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  statsValue: {
    color: COLORS.text,
    fontSize: FONTS.xxl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  statsValueAccent: {
    color: COLORS.accent,
    fontSize: FONTS.xxl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
