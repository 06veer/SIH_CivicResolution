import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const ImpactDashboard = ({ style, data = null }) => {
  // Sample data - in real app, this would come from props or API
  const impactData = data || [
    {
      id: 1,
      title: 'Issues Resolved',
      value: '1,247',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'checkmark-circle',
      gradient: ['#10B981', '#059669'],
      bgGradient: ['rgba(16, 185, 129, 0.1)', 'rgba(5, 150, 105, 0.05)'],
    },
    {
      id: 2,
      title: 'Active Citizens',
      value: '3,892',
      change: '+8.2%',
      changeType: 'positive',
      icon: 'people',
      gradient: ['#6366F1', '#4F46E5'],
      bgGradient: theme.gradients.glass,
    },
    {
      id: 3,
      title: 'Community Impact',
      value: '98.4%',
      change: '+2.1%',
      changeType: 'positive',
      icon: 'trending-up',
      gradient: ['#F59E0B', '#D97706'],
      bgGradient: ['rgba(245, 158, 11, 0.1)', 'rgba(217, 119, 6, 0.05)'],
    },
    {
      id: 4,
      title: 'Response Time',
      value: '2.3h',
      change: '-15.4%',
      changeType: 'positive', // Negative change is positive for response time
      icon: 'time',
      gradient: ['#EF4444', '#DC2626'],
      bgGradient: ['rgba(239, 68, 68, 0.1)', 'rgba(220, 38, 38, 0.05)'],
    },
  ];

  const renderImpactCard = (item) => (
    <LinearGradient
      key={item.id}
      colors={item.bgGradient}
      style={styles.impactCard}
    >
      <View style={styles.cardHeader}>
        <LinearGradient
          colors={item.gradient}
          style={styles.iconContainer}
        >
          <Ionicons 
            name={item.icon} 
            size={24} 
            color="white" 
          />
        </LinearGradient>
        
        <View style={[
          styles.changeContainer,
          item.changeType === 'positive' ? styles.positiveChange : styles.negativeChange
        ]}>
          <Ionicons 
            name={item.changeType === 'positive' ? 'arrow-up' : 'arrow-down'} 
            size={12} 
            color={item.changeType === 'positive' ? '#10B981' : '#EF4444'} 
          />
          <Text style={[
            styles.changeText,
            item.changeType === 'positive' ? styles.positiveText : styles.negativeText
          ]}>
            {item.change}
          </Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.impactValue}>{item.value}</Text>
        <Text style={styles.impactTitle}>{item.title}</Text>
      </View>

      <View style={styles.cardFooter}>
        <View style={styles.progressBar}>
          <LinearGradient
            colors={item.gradient}
            style={[styles.progressFill, { width: '75%' }]}
          />
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <Text style={styles.title}>Community Impact</Text>
        <Text style={styles.subtitle}>Real-time statistics of your community engagement</Text>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cardsContainer}
      >
        {impactData.map(renderImpactCard)}
      </ScrollView>

      <LinearGradient
        colors={theme.gradients.glass}
        style={styles.summaryCard}
      >
        <View style={styles.summaryHeader}>
          <Ionicons name="analytics" size={28} color={theme.colors.primaryLight} />
          <Text style={styles.summaryTitle}>Your Impact Summary</Text>
        </View>
        
        <Text style={styles.summaryText}>
          🎉 Amazing work! Your community engagement has improved by{' '}
          <Text style={styles.highlightText}>23% this month</Text>. Keep making a difference!
        </Text>

        <View style={styles.achievementBadges}>
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>🏆</Text>
            <Text style={styles.badgeText}>Top Contributor</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>⚡</Text>
            <Text style={styles.badgeText}>Quick Responder</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeEmoji}>💫</Text>
            <Text style={styles.badgeText}>Change Maker</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.lg,
  },

  header: {
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },

  title: {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },

  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },

  cardsContainer: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },

  impactCard: {
    width: 160,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },

  changeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    gap: 4,
  },

  positiveChange: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },

  negativeChange: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
  },

  changeText: {
    ...theme.typography.caption,
    fontWeight: '600',
  },

  positiveText: {
    color: '#10B981',
  },

  negativeText: {
    color: '#EF4444',
  },

  cardBody: {
    marginBottom: theme.spacing.lg,
  },

  impactValue: {
    ...theme.typography.h1,
    color: theme.colors.text,
    fontSize: 28,
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },

  impactTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },

  cardFooter: {
    marginTop: 'auto',
  },

  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 2,
  },

  summaryCard: {
    margin: theme.spacing.md,
    marginTop: theme.spacing.xl,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
  },

  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },

  summaryTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
  },

  summaryText: {
    ...theme.typography.body,
    color: theme.colors.text,
    lineHeight: 22,
    marginBottom: theme.spacing.lg,
  },

  highlightText: {
    color: theme.colors.primaryLight,
    fontWeight: '600',
  },

  achievementBadges: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },

  badge: {
    flex: 1,
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },

  badgeEmoji: {
    fontSize: 24,
    marginBottom: theme.spacing.xs,
  },

  badgeText: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
});

export default ImpactDashboard;