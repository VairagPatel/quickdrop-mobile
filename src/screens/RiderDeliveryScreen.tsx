import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { COLORS, SPACING, FONTS } from '../constants/theme';

interface OrderItem {
  name: string;
  quantity: number;
}

export default function RiderDeliveryScreen({ route, navigation }: any) {
  const { order } = route.params;
  const [currentStep, setCurrentStep] = useState<'store' | 'customer'>('store');
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  // Mock order items
  const orderItems: OrderItem[] = [
    { name: 'Milk 1L', quantity: 2 },
    { name: 'Bread Loaf', quantity: 1 },
    { name: 'Eggs (12 pack)', quantity: 1 },
    { name: 'Orange Juice', quantity: 1 },
  ];

  const toggleItemCheck = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const handlePickedUp = () => {
    if (checkedItems.size !== orderItems.length) {
      Alert.alert(
        'Incomplete Checklist',
        'Please verify all items before marking as picked up.',
        [{ text: 'OK' }]
      );
      return;
    }
    Alert.alert('Items Picked Up', 'Now heading to customer location.');
    setCurrentStep('customer');
  };

  const handleDelivered = () => {
    Alert.alert(
      'Delivery Complete',
      'Order has been delivered successfully!',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('RiderHome'),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Order ID */}
      <View style={styles.orderHeader}>
        <Text style={styles.orderIdLabel}>Order ID</Text>
        <Text style={styles.orderIdValue}>{order.id}</Text>
      </View>

      {/* Step Cards */}
      <View style={styles.stepsContainer}>
        {/* Step 1: Go to Store */}
        <View
          style={[
            styles.stepCard,
            currentStep === 'store' && styles.stepCardActive,
          ]}
        >
          <View style={styles.stepHeader}>
            <View
              style={[
                styles.stepNumber,
                currentStep === 'store' && styles.stepNumberActive,
              ]}
            >
              <Text
                style={[
                  styles.stepNumberText,
                  currentStep === 'store' && styles.stepNumberTextActive,
                ]}
              >
                1
              </Text>
            </View>
            <Text
              style={[
                styles.stepTitle,
                currentStep === 'store' && styles.stepTitleActive,
              ]}
            >
              Go to Store
            </Text>
          </View>
          {currentStep === 'store' && (
            <View style={styles.stepBody}>
              <Text style={styles.addressLabel}>📍 Store Location</Text>
              <Text style={styles.addressLarge}>{order.storeAddress}</Text>
            </View>
          )}
        </View>

        {/* Step 2: Deliver to Customer */}
        <View
          style={[
            styles.stepCard,
            currentStep === 'customer' && styles.stepCardActive,
          ]}
        >
          <View style={styles.stepHeader}>
            <View
              style={[
                styles.stepNumber,
                currentStep === 'customer' && styles.stepNumberActive,
              ]}
            >
              <Text
                style={[
                  styles.stepNumberText,
                  currentStep === 'customer' && styles.stepNumberTextActive,
                ]}
              >
                2
              </Text>
            </View>
            <Text
              style={[
                styles.stepTitle,
                currentStep === 'customer' && styles.stepTitleActive,
              ]}
            >
              Deliver to Customer
            </Text>
          </View>
          {currentStep === 'customer' && (
            <View style={styles.stepBody}>
              <Text style={styles.addressLabel}>🏠 Customer Location</Text>
              <Text style={styles.addressLarge}>{order.customerAddress}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Order Items Checklist */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Items ({orderItems.length})</Text>
        <View style={styles.checklistCard}>
          {orderItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.checklistItem}
              onPress={() => toggleItemCheck(index)}
            >
              <View
                style={[
                  styles.checkbox,
                  checkedItems.has(index) && styles.checkboxChecked,
                ]}
              >
                {checkedItems.has(index) && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Action Button */}
      <View style={styles.actionContainer}>
        {currentStep === 'store' ? (
          <TouchableOpacity style={styles.actionButton} onPress={handlePickedUp}>
            <Text style={styles.actionButtonText}>✓ MARK AS PICKED UP</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonDelivered]}
            onPress={handleDelivered}
          >
            <Text style={styles.actionButtonText}>✓ MARK AS DELIVERED</Text>
          </TouchableOpacity>
        )}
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
  orderHeader: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  orderIdLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  orderIdValue: {
    color: COLORS.text,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 1,
  },
  stepsContainer: {
    marginBottom: SPACING.lg,
  },
  stepCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  stepCardActive: {
    backgroundColor: COLORS.card,
    borderColor: COLORS.accent,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  stepNumberActive: {
    backgroundColor: COLORS.accent,
  },
  stepNumberText: {
    color: COLORS.muted,
    fontSize: FONTS.md,
    fontWeight: '800',
  },
  stepNumberTextActive: {
    color: COLORS.white,
  },
  stepTitle: {
    color: COLORS.muted,
    fontSize: FONTS.lg,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  stepTitleActive: {
    color: COLORS.text,
  },
  stepBody: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  addressLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    letterSpacing: 0.3,
  },
  addressLarge: {
    color: COLORS.text,
    fontSize: FONTS.xl,
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: 0.3,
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
  checklistCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.border,
    marginRight: SPACING.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.green,
    borderColor: COLORS.green,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: FONTS.md,
    fontWeight: '800',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  itemQuantity: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
  },
  actionContainer: {
    marginBottom: SPACING.xl,
  },
  actionButton: {
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
  },
  actionButtonDelivered: {
    backgroundColor: COLORS.green,
  },
  actionButtonText: {
    color: COLORS.white,
    fontSize: FONTS.lg,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
