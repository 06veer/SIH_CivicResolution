import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Text,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../utils/AuthContext';
import { ModernButton, ModernInput, ModernCard } from '../components/ModernComponents';
import { theme } from '../theme/theme';

const LoginScreen = ({ navigation }) => {
  const { login, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;
    
    const result = await login(formData.email, formData.password);
    
    if (!result.success) {
      Alert.alert('Login Failed', result.message);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      
      <LinearGradient
        colors={[theme.colors.background, '#1a1a2e', theme.colors.background]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            {/* Inspirational Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.primaryLight, theme.colors.accent]}
                  style={styles.logoGradient}
                >
                  <Ionicons name="rocket" size={40} color="#fff" />
                </LinearGradient>
              </View>
              
              <Text style={styles.motivationalQuote}>
                "Be the change you want to see in your community"
              </Text>
              
              <Text style={styles.title}>Welcome Back, Changemaker! 🌟</Text>
              <Text style={styles.subtitle}>
                Your voice matters. Every issue reported is a step towards a better tomorrow.
                Ready to make an impact?
              </Text>
            </View>

            {/* Login Form */}
                        <ModernCard style={[styles.formCard, styles.glassMorphCard]}>
              <View style={styles.cardHeader}>
                <Text style={styles.formTitle}>🔐 Secure Access Portal</Text>
                <Text style={styles.cardSubtitle}>Every login brings you closer to creating positive change</Text>
              </View>
              <ModernInput
                label="Email Address"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="projectmayhem@fc.com"
                error={errors.email}
                icon={<Ionicons name="mail-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernInput
                label="Password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                secureTextEntry
                placeholder="••••••••"
                error={errors.password}
                icon={<Ionicons name="lock-closed-outline" size={20} color={theme.colors.textMuted} />}
              />

              <ModernButton
                title="Sign In →"
                onPress={handleLogin}
                loading={loading}
                style={styles.loginButton}
              />

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <ModernButton
                title="Create Account"
                variant="outline"
                onPress={() => navigation.navigate('Register')}
                disabled={loading}
              />
            </ModernCard>

            {/* Motivational Footer */}
            <View style={styles.motivationalFooter}>
              <LinearGradient
                colors={['rgba(99, 102, 241, 0.1)', 'rgba(16, 185, 129, 0.1)']}
                style={styles.impactCard}
              >
                <Text style={styles.impactQuote}>💡 "Small actions, when multiplied by millions of people, can transform the world"</Text>
              </LinearGradient>
              
              <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>10K+</Text>
                  <Text style={styles.statLabel}>Issues Resolved</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>95%</Text>
                  <Text style={styles.statLabel}>User Satisfaction</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statNumber}>24/7</Text>
                  <Text style={styles.statLabel}>Community Support</Text>
                </View>
              </View>
              
              <Text style={styles.footerText}>
                By signing in, you agree to our Terms of Service and Privacy Policy
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  gradient: {
    flex: 1,
  },
  
  keyboardAvoidingView: {
    flex: 1,
  },
  
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.xxl,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.xxl,
  },
  
  logoContainer: {
    marginBottom: theme.spacing.lg,
  },
  
  logoGradient: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.lg,
  },
  
  title: {
    ...theme.typography.h1,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.md,
    lineHeight: 24,
  },
  
  card: {
    marginBottom: theme.spacing.lg,
  },
  
  loginButton: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  
  dividerText: {
    color: theme.colors.textMuted,
    paddingHorizontal: theme.spacing.md,
    fontSize: 14,
  },
  
  footer: {
    alignItems: 'center',
    paddingTop: theme.spacing.xl,
  },
  
  glassMorphCard: {
    backgroundColor: 'rgba(26, 26, 27, 0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  
  cardHeader: {
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  },
  
  formTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  
  cardSubtitle: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  
  motivationalQuote: {
    ...theme.typography.h4,
    color: theme.colors.primaryLight,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  
  motivationalFooter: {
    alignItems: 'center',
    paddingTop: theme.spacing.xl,
    gap: theme.spacing.lg,
  },
  
  impactCard: {
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  
  impactQuote: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    fontWeight: '600',
    lineHeight: 22,
  },
  
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 26, 27, 0.8)',
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: theme.spacing.md,
  },
  
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  
  statNumber: {
    ...theme.typography.h3,
    color: theme.colors.primaryLight,
    fontWeight: '700',
  },
  
  statLabel: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
  
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: theme.colors.border,
    marginHorizontal: theme.spacing.md,
  },
  
  footerText: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
});

export default LoginScreen;