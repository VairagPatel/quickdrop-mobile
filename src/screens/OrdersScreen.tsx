import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, SPACING, FONTS } from '../constants/theme';
import { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

const PAST_ORDERS = [
  { id: '1', date: '2026-05-19', items: 3, total: 245, status: 'delivered' },
  { id: '2', date: '2026-05-18', items: 5, total: 420, status: 'delivered' },
  { id: '3', date: '2026-05-17', items: 2, total: 180, status: 'delivered' },
];

export default function OrdersScreen() {
  const navigation = useNavigation<NavProp>();

  const renderOrder = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Tracking', { orderId: item.id })}
    >
      <View style={styles.header}>
        <Text style={styles.orderId}>Order #{item.id}</Text>
        <Text style={styles.status}>✅ {item.status}</Text>
      </View>
      <View style={styles.details}>
        <Text style={styles.date}>📅 {item.date}</Text>
        <Text style={styles.items}>📦 {item.items} items</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.total}>₹{item.total}</Text>
        <Text style={styles.reorder}>Reorder →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={PAST_ORDERS}
        renderItem={renderOrder}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>📦</Text>
            <Text style={styles.emptyText}>No orders yet</Text>
            <Text style={styles.emptySubtext}>
              Start shopping to see your orders here
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  orderId: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  status: {
    color: COLORS.green,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
    textTransform: 'capitalize',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  date: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  items: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  total: {
    color: COLORS.accent,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  reorder: {
    color: COLORS.accent,
    fontSize: FONTS.sm,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: SPACING.xl * 3,
  },
  emptyEmoji: {
    fontSize: 80,
    marginBottom: SPACING.md,
  },
  emptyText: {
    color: COLORS.text,
    fontSize: FONTS.xl,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    letterSpacing: 0.5,
  },
  emptySubtext: {
    color: COLORS.muted,
    fontSize: FONTS.md,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
