import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, SPACING, FONTS } from '../constants/theme';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/api';
import { RootStackParamList } from '../types';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function CartScreen() {
  const { items, updateQuantity, getTotal, clearCart } = useCart();
  const navigation = useNavigation<NavProp>();
  const [loading, setLoading] = useState(false);

  const subtotal = getTotal();
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      Alert.alert('Empty Cart', 'Please add items to your cart first.');
      return;
    }

    try {
      setLoading(true);
      const order = await createOrder(items);
      clearCart();
      navigation.navigate('Tracking', { orderId: order.id });
    } catch (error) {
      console.error('Failed to place order:', error);
      Alert.alert('Error', 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.item}>
      <Text style={styles.emoji}>{item.product.emoji}</Text>
      <View style={styles.details}>
        <Text style={styles.name}>{item.product.name}</Text>
        <Text style={styles.price}>₹{item.product.price} each</Text>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
        >
          <Text style={styles.btnText}>−</Text>
        </TouchableOpacity>
        <Text style={styles.qty}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
        >
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.itemTotal}>₹{item.product.price * item.quantity}</Text>
    </View>
  );

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Text style={styles.emptySubtext}>Add some products to get started</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

      <View style={styles.summary}>
        <View style={styles.row}>
          <Text style={styles.label}>Subtotal</Text>
          <Text style={styles.value}>₹{subtotal}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Delivery Fee</Text>
          <Text style={[styles.value, styles.free]}>FREE</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{total}</Text>
        </View>

        <TouchableOpacity
          style={[styles.orderBtn, loading && styles.orderBtnDisabled]}
          onPress={handlePlaceOrder}
          disabled={loading}
        >
          <Text style={styles.orderText}>
            {loading ? 'Placing Order...' : 'Place Order'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  empty: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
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
  list: {
    padding: SPACING.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emoji: {
    fontSize: 40,
    marginRight: SPACING.md,
  },
  details: {
    flex: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  price: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  btn: {
    backgroundColor: COLORS.surface,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  btnText: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '700',
  },
  qty: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    marginHorizontal: SPACING.md,
    minWidth: 24,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  itemTotal: {
    color: COLORS.accent,
    fontSize: FONTS.lg,
    fontWeight: '800',
    minWidth: 60,
    textAlign: 'right',
    letterSpacing: 0.5,
  },
  summary: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  label: {
    color: COLORS.muted,
    fontSize: FONTS.md,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  value: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  free: {
    color: COLORS.green,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.sm,
  },
  totalLabel: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  totalValue: {
    color: COLORS.accent,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  orderBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    paddingVertical: SPACING.lg,
    marginTop: SPACING.md,
    alignItems: 'center',
  },
  orderBtnDisabled: {
    opacity: 0.6,
  },
  orderText: {
    color: COLORS.white,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
