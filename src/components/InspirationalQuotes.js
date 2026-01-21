import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const inspirationalQuotes = [
  {
    text: "Be the change you wish to see in the world",
    author: "Mahatma Gandhi",
    emoji: "🌍"
  },
  {
    text: "Small actions, when multiplied by millions of people, can transform the world",
    author: "Howard Zinn",
    emoji: "⭐"
  },
  {
    text: "The best way to find yourself is to lose yourself in the service of others",
    author: "Mahatma Gandhi",
    emoji: "💫"
  },
  {
    text: "Never doubt that a small group of thoughtful, committed citizens can change the world",
    author: "Margaret Mead",
    emoji: "🚀"
  },
  {
    text: "We make a living by what we get, but we make a life by what we give",
    author: "Winston Churchill",
    emoji: "💝"
  },
  {
    text: "The greatest revolution of our generation is the discovery that human beings can alter their lives",
    author: "William James",
    emoji: "🌟"
  },
  {
    text: "Your community needs you. Every voice matters, every action counts",
    author: "CivicIssues",
    emoji: "🏙️"
  },
  {
    text: "Progress is impossible without change, and those who cannot change their minds cannot change anything",
    author: "George Bernard Shaw",
    emoji: "🔄"
  },
  {
    text: "The power of community to create health is far greater than any physician, clinic, or hospital",
    author: "Mark Hyman",
    emoji: "🤝"
  },
  {
    text: "Together we can do so much; alone we can do so little",
    author: "Helen Keller",
    emoji: "🌈"
  }
];

const InspirationalQuotes = ({ style, variant = 'card', autoRotate = false, duration = 10000 }) => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (autoRotate) {
      const interval = setInterval(() => {
        rotateQuote();
      }, duration);

      return () => clearInterval(interval);
    }
  }, [autoRotate, duration, currentQuoteIndex]);

  const rotateQuote = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentQuoteIndex((prevIndex) => 
        prevIndex === inspirationalQuotes.length - 1 ? 0 : prevIndex + 1
      );
      setIsAnimating(false);
    }, 300);
  };

  const currentQuote = inspirationalQuotes[currentQuoteIndex];

  const handleNextQuote = () => {
    rotateQuote();
  };

  const renderCard = () => (
    <LinearGradient
      colors={theme.gradients.glass}
      style={[styles.quoteCard, style]}
    >
      <View style={styles.quoteHeader}>
        <Text style={styles.quoteEmoji}>{currentQuote.emoji}</Text>
        <TouchableOpacity onPress={handleNextQuote} style={styles.refreshButton}>
          <Ionicons 
            name="refresh" 
            size={20} 
            color={theme.colors.primaryLight} 
            style={[styles.refreshIcon, isAnimating && styles.rotating]}
          />
        </TouchableOpacity>
      </View>
      
      <Text style={[styles.quoteText, isAnimating && styles.fading]}>
        "{currentQuote.text}"
      </Text>
      
      <View style={styles.quoteIndicators}>
        {inspirationalQuotes.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              index === currentQuoteIndex && styles.activeIndicator
            ]}
          />
        ))}
      </View>
    </LinearGradient>
  );

  const renderBanner = () => (
    <View style={[styles.quoteBanner, style]}>
      <Text style={styles.bannerEmoji}>{currentQuote.emoji}</Text>
      <View style={styles.bannerTextContainer}>
        <Text style={[styles.bannerText, isAnimating && styles.fading]} numberOfLines={2}>
          "{currentQuote.text}"
        </Text>
      </View>
      <TouchableOpacity onPress={handleNextQuote} style={styles.bannerButton}>
        <Ionicons 
          name="chevron-forward" 
          size={16} 
          color={theme.colors.primaryLight}
          style={[isAnimating && styles.rotating]}
        />
      </TouchableOpacity>
    </View>
  );

  const renderMinimal = () => (
    <TouchableOpacity onPress={handleNextQuote} style={[styles.minimalQuote, style]}>
      <Text style={[styles.minimalText, isAnimating && styles.fading]}>
        {currentQuote.emoji} "{currentQuote.text}"
      </Text>
    </TouchableOpacity>
  );

  switch (variant) {
    case 'banner':
      return renderBanner();
    case 'minimal':
      return renderMinimal();
    default:
      return renderCard();
  }
};

const styles = StyleSheet.create({
  quoteCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    marginVertical: theme.spacing.md,
  },

  quoteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },

  quoteEmoji: {
    fontSize: 32,
  },

  refreshButton: {
    padding: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.surface + '60',
  },

  refreshIcon: {
    transform: [{ rotate: '0deg' }],
  },

  rotating: {
    transform: [{ rotate: '360deg' }],
  },

  quoteText: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
    marginBottom: theme.spacing.lg,
    opacity: 1,
  },

  fading: {
    opacity: 0.5,
  },



  quoteIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: theme.spacing.xs,
  },

  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.border,
  },

  activeIndicator: {
    backgroundColor: theme.colors.primaryLight,
  },

  // Banner variant styles
  quoteBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface + '40',
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border + '40',
  },

  bannerEmoji: {
    fontSize: 24,
    marginRight: theme.spacing.md,
  },

  bannerTextContainer: {
    flex: 1,
  },

  bannerText: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontSize: 14,
    lineHeight: 18,
    opacity: 1,
  },

  bannerButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.sm,
  },

  // Minimal variant styles
  minimalQuote: {
    padding: theme.spacing.md,
  },

  minimalText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 20,
    opacity: 1,
  },
});

export default InspirationalQuotes;