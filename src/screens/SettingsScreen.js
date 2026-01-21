import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme/theme';

const SettingsScreen = ({ navigation }) => {
  const [settings, setSettings] = useState({
    notifications: true,
    pushNotifications: true,
    emailUpdates: false,
    locationAccess: true,
    darkMode: true,
    biometricAuth: false,
    autoSync: true,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const showComingSoon = () => {
    Alert.alert(
      'Coming Soon',
      'This feature will be available in the next update!',
      [{ text: 'OK' }]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    value, 
    onToggle, 
    type = 'switch',
    onPress,
    gradientColors = theme.gradients.glass
  }) => (
    <TouchableOpacity 
      onPress={type === 'button' ? onPress : undefined}
      style={styles.settingItem}
    >
      <LinearGradient
        colors={gradientColors}
        style={styles.settingItemGradient}
      >
        <View style={styles.settingIcon}>
          <Ionicons name={icon} size={24} color={theme.colors.primaryLight} />
        </View>
        
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>

        <View style={styles.settingControl}>
          {type === 'switch' ? (
            <Switch
              value={value}
              onValueChange={onToggle}
              trackColor={{ 
                false: theme.colors.border, 
                true: theme.colors.primaryLight 
              }}
              thumbColor={value ? 'white' : theme.colors.textSecondary}
            />
          ) : (
            <Ionicons 
              name="chevron-forward" 
              size={20} 
              color={theme.colors.textSecondary} 
            />
          )}
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const SectionHeader = ({ title, subtitle }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );

  return (
    <LinearGradient
      colors={theme.gradients.background}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Settings</Text>
            <Text style={styles.headerSubtitle}>Customize your experience</Text>
          </View>
        </View>

        {/* Notifications Section */}
        <SectionHeader 
          title="🔔 Notifications" 
          subtitle="Stay informed about community updates"
        />
        
        <SettingItem
          icon="notifications-outline"
          title="Push Notifications"
          subtitle="Get notified about new issues and updates"
          value={settings.pushNotifications}
          onToggle={() => toggleSetting('pushNotifications')}
        />
        
        <SettingItem
          icon="mail-outline"
          title="Email Updates"
          subtitle="Receive weekly community summaries"
          value={settings.emailUpdates}
          onToggle={() => toggleSetting('emailUpdates')}
        />

        <SettingItem
          icon="location-outline"
          title="Location-based Alerts"
          subtitle="Get notified about issues near you"
          value={settings.locationAccess}
          onToggle={() => toggleSetting('locationAccess')}
        />

        {/* Privacy & Security Section */}
        <SectionHeader 
          title="🔒 Privacy & Security" 
          subtitle="Keep your account safe and secure"
        />
        
        <SettingItem
          icon="finger-print-outline"
          title="Biometric Authentication"
          subtitle="Use fingerprint or face ID to login"
          value={settings.biometricAuth}
          onToggle={() => toggleSetting('biometricAuth')}
          gradientColors={['rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.05)']}
        />
        
        <SettingItem
          icon="shield-checkmark-outline"
          title="Privacy Policy"
          subtitle="Review our privacy practices"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.05)']}
        />

        <SettingItem
          icon="lock-closed-outline"
          title="Data & Storage"
          subtitle="Manage your data and storage preferences"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(16, 185, 129, 0.1)', 'rgba(16, 185, 129, 0.05)']}
        />

        {/* App Preferences Section */}
        <SectionHeader 
          title="⚙️ App Preferences" 
          subtitle="Personalize your app experience"
        />
        
        <SettingItem
          icon="moon-outline"
          title="Dark Mode"
          subtitle="Use dark theme for better viewing"
          value={settings.darkMode}
          onToggle={() => toggleSetting('darkMode')}
          gradientColors={['rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.05)']}
        />
        
        <SettingItem
          icon="sync-outline"
          title="Auto Sync"
          subtitle="Automatically sync data when online"
          value={settings.autoSync}
          onToggle={() => toggleSetting('autoSync')}
          gradientColors={['rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.05)']}
        />

        <SettingItem
          icon="language-outline"
          title="Language"
          subtitle="English (US)"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(245, 158, 11, 0.1)', 'rgba(245, 158, 11, 0.05)']}
        />

        {/* Support Section */}
        <SectionHeader 
          title="💬 Support & Feedback" 
          subtitle="Get help and share your thoughts"
        />
        
        <SettingItem
          icon="help-circle-outline"
          title="Help Center"
          subtitle="Find answers to common questions"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.05)']}
        />
        
        <SettingItem
          icon="chatbubble-outline"
          title="Contact Support"
          subtitle="Get in touch with our support team"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.05)']}
        />

        <SettingItem
          icon="star-outline"
          title="Rate the App"
          subtitle="Share your experience on the app store"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(139, 92, 246, 0.1)', 'rgba(139, 92, 246, 0.05)']}
        />

        {/* About Section */}
        <SectionHeader 
          title="ℹ️ About" 
          subtitle="App information and credits"
        />
        
        <SettingItem
          icon="information-circle-outline"
          title="About CivicIssues"
          subtitle="Learn how we're making communities better"
          type="button"
          onPress={() => navigation.navigate('AboutApp')}
          gradientColors={['rgba(99, 102, 241, 0.1)', 'rgba(99, 102, 241, 0.05)']}
        />

        <SettingItem
          icon="document-text-outline"
          title="Terms of Service"
          subtitle="Review our terms and conditions"
          type="button"
          onPress={showComingSoon}
          gradientColors={['rgba(239, 68, 68, 0.1)', 'rgba(239, 68, 68, 0.05)']}
        />

        {/* Inspirational Footer */}
        <LinearGradient
          colors={theme.gradients.glass}
          style={styles.footerCard}
        >
          <Text style={styles.footerEmoji}>🌟</Text>
          <Text style={styles.footerText}>
            Your voice matters in building a better community!
          </Text>
          <Text style={styles.footerSubtext}>
            Keep making a difference, one issue at a time.
          </Text>
        </LinearGradient>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    paddingBottom: theme.spacing.xl,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.lg,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: theme.spacing.xl,
  },
  backButton: {
    padding: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing.md,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...theme.typography.h1,
    color: 'white',
    fontWeight: '700',
    marginBottom: theme.spacing.xs,
  },
  headerSubtitle: {
    ...theme.typography.body,
    color: 'rgba(255, 255, 255, 0.8)',
  },

  // Section Styles
  sectionHeader: {
    paddingHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  sectionSubtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },

  // Setting Item Styles
  settingItem: {
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  settingItemGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.borderRadius.lg,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.surface + '60',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    lineHeight: 16,
  },
  settingControl: {
    marginLeft: theme.spacing.md,
  },

  // Footer Styles
  footerCard: {
    margin: theme.spacing.lg,
    marginTop: theme.spacing.xl,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border + '60',
    alignItems: 'center',
  },
  footerEmoji: {
    fontSize: 32,
    marginBottom: theme.spacing.md,
  },
  footerText: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: theme.spacing.sm,
  },
  footerSubtext: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default SettingsScreen;