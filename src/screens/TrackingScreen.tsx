import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { COLORS, SPACING, FONTS } from '../constants/theme';
import { RootStackParamList } from '../types';

type TrackingRouteProp = RouteProp<RootStackParamList, 'Tracking'>;

const STEPS = [
  { key: 'confirmed', label: 'Confirmed', emoji: '✅' },
  { key: 'picking', label: 'Picking', emoji: '📦' },
  { key: 'dispatched', label: 'Dispatched', emoji: '🚴' },
  { key: 'delivered', label: 'Delivered', emoji: '🎉' },
];

export default function TrackingScreen() {
  const route = useRoute<TrackingRouteProp>();
  const { orderId } = route.params;
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(600);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        clearInterval(stepInterval);
        return prev;
      });
    }, 5000);

    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev > 0) return prev - 1;
        clearInterval(timerInterval);
        return 0;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, []);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.timer}>
        <Text style={styles.timerLabel}>Estimated Delivery</Text>
        <Text style={styles.timerValue}>{formatTime(timeRemaining)}</Text>
      </View>

      <View style={styles.steps}>
        {STEPS.map((step, index) => (
          <View key={step.key} style={styles.stepWrapper}>
            <View style={styles.stepRow}>
              <View
                style={[
                  styles.stepCircle,
                  index <= currentStep && styles.stepCircleActive,
                ]}
              >
                <Text style={styles.stepEmoji}>{step.emoji}</Text>
              </View>
              <View style={styles.stepTextContainer}>
                <Text
                  style={[
                    styles.stepLabel,
                    index <= currentStep && styles.stepLabelActive,
                  ]}
                >
                  {step.label}
                </Text>
                {index === currentStep && (
                  <Text style={styles.stepSubtext}>In progress...</Text>
                )}
              </View>
            </View>
            {index < STEPS.length - 1 && (
              <View
                style={[
                  styles.stepLine,
                  index < currentStep && styles.stepLineActive,
                ]}
              />
            )}
          </View>
        ))}
      </View>

      {currentStep >= 2 && (
        <View style={styles.rider}>
          <View style={styles.riderAvatar}>
            <Text style={styles.riderAvatarText}>R</Text>
          </View>
          <View style={styles.riderInfo}>
            <Text style={styles.riderName}>Rajesh Kumar</Text>
            <Text style={styles.riderStatus}>🚴 On the way!</Text>
          </View>
        </View>
      )}

      <View style={styles.map}>
        <Text style={styles.mapLabel}>📍 Live Tracking</Text>
        <View style={styles.mapPlaceholder}>
          <Animated.View
            style={[styles.mapDot, { transform: [{ scale: pulseAnim }] }]}
          />
          <Text style={styles.mapText}>Your order is on the way</Text>
        </View>
      </View>

      <View style={styles.orderId}>
        <Text style={styles.orderIdLabel}>Order ID</Text>
        <Text style={styles.orderIdValue}>
          #{orderId.slice(0, 8).toUpperCase()}
        </Text>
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
    padding: SPACING.lg,
  },
  timer: {
    backgroundColor: COLORS.accent,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  timerLabel: {
    color: COLORS.white,
    fontSize: FONTS.sm,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.5,
    opacity: 0.9,
  },
  timerValue: {
    color: COLORS.white,
    fontSize: FONTS.xxl,
    fontWeight: '800',
    letterSpacing: 1,
  },
  steps: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  stepWrapper: {
    marginBottom: SPACING.md,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  stepEmoji: {
    fontSize: FONTS.lg,
  },
  stepTextContainer: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  stepLabel: {
    color: COLORS.muted,
    fontSize: FONTS.md,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  stepLabelActive: {
    color: COLORS.text,
  },
  stepSubtext: {
    color: COLORS.accent,
    fontSize: FONTS.sm,
    fontWeight: '600',
    marginTop: SPACING.xs,
    letterSpacing: 0.3,
  },
  stepLine: {
    width: 2,
    height: 24,
    backgroundColor: COLORS.border,
    marginLeft: 23,
    marginTop: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  stepLineActive: {
    backgroundColor: COLORS.accent,
  },
  rider: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  riderAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  riderAvatarText: {
    color: COLORS.white,
    fontSize: FONTS.xl,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  riderInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  riderName: {
    color: COLORS.text,
    fontSize: FONTS.lg,
    fontWeight: '700',
    marginBottom: SPACING.xs,
    letterSpacing: 0.3,
  },
  riderStatus: {
    color: COLORS.green,
    fontSize: FONTS.md,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  map: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  mapLabel: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    marginBottom: SPACING.md,
    letterSpacing: 0.3,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    marginBottom: SPACING.md,
  },
  mapText: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  orderId: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  orderIdLabel: {
    color: COLORS.muted,
    fontSize: FONTS.sm,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  orderIdValue: {
    color: COLORS.text,
    fontSize: FONTS.md,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
