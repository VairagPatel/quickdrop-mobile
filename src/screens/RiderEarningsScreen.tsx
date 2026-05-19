import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';
import { COLORS, SPACING, FONTS } from '../constants/theme';

interface Delivery {
  id: string;
  orderId: string;
  area: string;
  amountEarned: number;
  completedAt: string;
}

export default function RiderEarningsScreen() {
  // Mock data for today's deliveries
  const [deliveries] = useState<Delivery[]>([
    {
      id: '1',
      orderId: 'ORD7X9K2M',
      area: 'Koramangala',
      amountEarned: 45,
      completedAt: '10:30 AM',
    },
    {
      id: '2',
      orderId: 'ORD3P8L5N',
      area: 'Indiranagar',
      amountEarned: 60,
      completedAt: '11:45 AM',
    },
    {
      id: '3',
      orderId: 'ORD9M4K7Q',
      area: 'HSR Layout',
      amountEarned: 50,
      completedAt: '1:15 PM',
    },
    {
      id: '4',
      orderId: 'ORD2N6P8R',
      area: 'Whitefield',
      amountEarned: 75,
      completedAt: '2:30 PM',
    },
    {
      id: '5',
      orderId: 'ORD5K9M3T',
      area: 'Jayanagar',
      amountEarned: 55,
      completedAt: '3:45 PM',
    },
  ]);

  const totalOrders = deliveries.length;
  const totalEarnings = deliveries.reduce((sum, d) => sum + d.amountEarned, 0);

  const renderDelivery = ({ item }: { item: Delivery }) => (
    <View style={styles.deliveryRow}>
      <View style={styles.deliveryLeft}>
        <Text style={styles.orderId}>{item.orderId}</Text>
        <Text style={styles.area}>{item.area}</Text>
        <Text style={styles.time}>{item.completedAt}</Text>
      </View>
      <View style={styles.deliveryRight}>
        <Text style={styles.amount}>₹{item.amountEarned}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Today's Summary */}
      <View style={styles.summarySection}>
        <Text style={styles.summaryTitle}>Today's Performance</Text>
        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Orders</Text>
            <Text style={styles.summaryValue}>{totalOrders}</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Earnings</Text>
            <Text style={styles.summaryValueAccent}>₹{totalEarnings}</Text>
          </View>
        </View>
        <View style={styles.avgCard}>
          <Text style={styles.avgLabel}>Average per Delivery</Text>
          <Text style={styles.avgValue}>
            ₹{totalOrders > 0 ? Math.round(totalEarnings / totalOrders) : 0}
          </Text>
        </View>
      </View>

      {/* Deliveries List */}
      <View style={styles.listSection}>
        <Text style={styles.listTitle}>Completed Deliveries</Text>
        <FlatList
          data={deliveries}
          renderItem={renderDelivery}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>📦</Text>
              <Text style={styles.emptyText}>No deliveries yet</Text>
              <Text style={styles.emptySubtext}>
                Complete deliveries to see them here
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  summarySection: {
    padding: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  summaryTitle: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
    letterSpacing: 0.5,
  },
  summaryCards: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  summaryLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  summaryValue: {
    color: COLORS.text,
    fontSize: FONTS.xxl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  summaryValueAccent: {
    color: COLORS.accent,
    fontSize: FONTS.xxl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  avgCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avgLabel: {
    color: COLORS.muted,
    fontSize: FONTS.md,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  avgValue: {
    color: COLORS.green,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  listSection: {
    flex: 1,
    padding: SPACING.md,
  },
  listTitle: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '800',
    marginBottom: SPACING.md,
    letterSpacing: 0.5,
  },
  listContent: {
    paddingBottom: SPACING.xl,
  },
  deliveryRow: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryLeft: {
    flex: 1,
  },
  orderId: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '800',
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
  },
  area: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    marginBottom: SPACING.xs,
  },
  time: {
    color: COLORS.muted,
    fontSize: FONTS.xs,
    fontWeight: '600',
  },
  deliveryRight: {
    alignItems: 'flex-end',
  },
  amount: {
    color: COLORS.accent,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SPACING.xl * 2,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: SPACING.md,
  },
  emptyText: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
  },
  emptySubtext: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    textAlign: 'center',
    fontWeight: '600',
  },
});
